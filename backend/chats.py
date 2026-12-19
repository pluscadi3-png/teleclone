import asyncio
import json
import os
import re
import secrets
import time
from datetime import datetime
from pathlib import Path
from typing import Any, Callable, List, Optional
from urllib.parse import unquote
from fastapi import APIRouter, Depends, File, HTTPException, Query, Request, UploadFile
from pydantic import BaseModel

from backend.auth import get_current_user, make_initials
from .auth import get_current_user, can_view_phone, can_view_privacy_field, get_privacy_flags_for_viewer 
from backend.database import get_conn
from backend.ws_manager import ws_manager
from backend.push import notify_chat_message
import mimetypes

mimetypes.add_type("audio/wav", ".wav")
mimetypes.add_type("audio/webm", ".webm")
mimetypes.add_type("audio/ogg", ".ogg")
mimetypes.add_type("audio/mp4", ".m4a")

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = Path(os.getenv("DATA_DIR", str(BASE_DIR)))
UPLOAD_DIR = DATA_DIR / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

def _gen_channel_invite_code() -> str:
    return "ch_" + secrets.token_urlsafe(8).replace("-", "").replace("_", "")[:10]


router = APIRouter(prefix="/api", tags=["chats"])

MAX_UPLOAD_BYTES = 25 * 1024 * 1024  # 25 MB limit

# Bot Engine Hooks (Step 3 mein bot_api.py khud register karega)
_bot_message_hook: Optional[Callable] = None
_bot_callback_hook: Optional[Callable] = None


def register_bot_hooks(on_message: Callable, on_callback: Callable):
    global _bot_message_hook, _bot_callback_hook
    _bot_message_hook = on_message
    _bot_callback_hook = on_callback


# ==================== REQUEST SCHEMAS ====================
class DirectChatRequest(BaseModel):
    targetUserId: Optional[int] = None
    username: Optional[str] = None


class CreateGroupRequest(BaseModel):
    name: str
    description: str = ""
    memberIds: List[int] = []

    username: Optional[str] = ""
    avatarUrl: Optional[str] = ""
    isPublic: Optional[bool] = False
    slowModeSeconds: Optional[int] = 0
    permissions: Optional[dict] = None
    autoDeleteSeconds: Optional[int] = None
    welcomeMessage: Optional[str] = None
    welcomeAttachment: Optional[dict] = None
    allowedReactions: Optional[list] = None
    maxReactions: Optional[int] = None
    paidReactionsEnabled: Optional[bool] = None
    discussionChatId: Optional[int] = None
    discussionMembersOnly: Optional[bool] = None

class CreateChannelRequest(BaseModel):
    name: str
    username: Optional[str] = None
    description: str = ""

    avatarUrl: Optional[str] = ""
    isPublic: Optional[bool] = True
    commentsEnabled: Optional[bool] = True
    signMessages: Optional[bool] = False
    protectContent: Optional[bool] = False
    reactionsEnabled: Optional[bool] = True

class AddMemberRequest(BaseModel):
    userId: Optional[int] = None
    username: Optional[str] = None


class ChatStateUpdate(BaseModel):
    pinned: Optional[bool] = None
    muted: Optional[bool] = None
    archived: Optional[bool] = None
    unreadCount: Optional[int] = None

class SendMessageRequest(BaseModel):
    text: str = ""
    replyToId: Optional[int] = None
    attachment: Optional[dict] = None
    poll: Optional[dict] = None
    silent: bool = False
    ttlSeconds: Optional[int] = None


class EditMessageRequest(BaseModel):
    text: str


class ReactionRequest(BaseModel):
    emoji: str


class CallbackQueryRequest(BaseModel):
    callbackData: str


# ==================== HELPERS ====================
def fmt_time(ts: int) -> str:
    return datetime.fromtimestamp(ts).strftime("%-I:%M %p") if os.name != "nt" else datetime.fromtimestamp(ts).strftime("%I:%M %p").lstrip("0")


def safe_json(raw: Optional[str], fallback: Any):
    if not raw:
        return fallback
    try:
        return json.loads(raw)
    except Exception:
        return fallback


def ensure_member(conn, chat_id: int, user_id: int):
    row = conn.execute(
        "SELECT * FROM chat_members WHERE chat_id = ? AND user_id = ?",
        (chat_id, user_id),
    ).fetchone()
    if not row:
        raise HTTPException(status_code=403, detail="You are not a member of this chat")
    return row


def serialize_message(conn, row, viewer_user_id: Optional[int] = None) -> dict:
    sender = conn.execute(
        "SELECT * FROM users WHERE id = ?", (row["sender_id"],)
    ).fetchone()
    _skeys = set(sender.keys()) if sender else set()
    _s_avatar = (sender["avatar_url"] if "avatar_url" in _skeys else (sender["avatar"] if "avatar" in _skeys else "")) if sender else ""
    _s_color = (sender["avatar_color"] if "avatar_color" in _skeys else "") if sender else ""

    reply_obj = None
    if row["reply_to_id"]:
        r_msg = conn.execute(
            """
            SELECT m.id, m.text, u.name AS sender_name
            FROM messages m
            JOIN users u ON u.id = m.sender_id
            WHERE m.id = ?
            """,
            (row["reply_to_id"],),
        ).fetchone()
        if r_msg:
            reply_obj = {
                "id": r_msg["id"],
                "author": r_msg["sender_name"],
                "text": (r_msg["text"] or "Attachment")[:80],
            }

    raw_reactions = safe_json(row["reactions_json"], {})
    formatted_reactions = {}
    for emoji, user_ids in raw_reactions.items():
        if isinstance(user_ids, list) and len(user_ids) > 0:
            formatted_reactions[emoji] = {
                "count": len(user_ids),
                "mine": viewer_user_id in user_ids if viewer_user_id else False,
            }

    v_row = conn.execute("SELECT COUNT(*) FROM message_views WHERE message_id = ?", (row["id"],)).fetchone()
    c_row = conn.execute("SELECT COUNT(*) FROM channel_comments WHERE message_id = ?", (row["id"],)).fetchone()
    views_count = max(1, int(v_row[0])) if v_row else 1
    comments_count = int(c_row[0]) if c_row else 0

    return {
        "id": row["id"],
        "chatId": row["chat_id"],
        "senderId": row["sender_id"],
        "sender": "me" if (viewer_user_id and row["sender_id"] == viewer_user_id) else "them",
        "senderName": sender["name"] if sender else "Unknown",
        "senderUsername": ("@" + sender["username"]) if sender else "",
        "senderAvatar": _s_avatar or "",
        "senderAvatarColor": _s_color or "",
        "text": row["text"] or "",
        "time": fmt_time(row["created_at"]),
        "timestamp": row["created_at"] * 1000,
        "expiresAt": (row["expires_at"] * 1000) if ("expires_at" in row.keys() and row["expires_at"]) else None,
        "ttlSeconds": int(row["ttl_seconds"]) if ("ttl_seconds" in row.keys() and row["ttl_seconds"]) else None,
        "status": row["status"] or "sent",
        "edited": bool(row["edited"]),
        "silent": bool(row["silent"]),
        "replyTo": reply_obj,
        "attachment": safe_json(row["attachment_json"], None),
        "poll": safe_json(row["poll_json"], None),
        "inlineKeyboard": safe_json(row["inline_keyboard_json"], None),
        "reactions": formatted_reactions,
        "viewsCount": views_count,
        "commentsCount": comments_count,
    }


def serialize_chat_for_user(conn, chat_id: int, user_id: int) -> Optional[dict]:
    chat = conn.execute("SELECT * FROM chats WHERE id = ?", (chat_id,)).fetchone()
    mem = conn.execute(
        "SELECT * FROM chat_members WHERE chat_id = ? AND user_id = ?", (chat_id, user_id)
    ).fetchone()
    if not chat or not mem:
        return None

    chat_type = chat["type"]
    name = chat["title"] or "Chat"
    username = ("@" + chat["username"].lstrip("@")) if chat["username"] else ""
    avatar_color = chat["avatar_color"]
    avatar_url = ""
    description = chat["description"] or ""
    is_bot = False
    verified = False
    online = False
    status_text = ""
    bot_commands = []
    bot_token = None
    peer_user_id = None
    members_list = []
    blocked_by_me = False
    blocked_me = False

    if chat_type == "saved":
        name = "Saved Messages"
        username = "@saved"
        status_text = "Personal cloud storage"
    elif chat_type in ("personal", "bot", "secret"):
        peer = conn.execute(
            """
            SELECT u.* FROM chat_members cm
            JOIN users u ON u.id = cm.user_id
            WHERE cm.chat_id = ? AND cm.user_id != ?
            LIMIT 1
            """,
            (chat_id, user_id),
        ).fetchone()
        if peer:
            peer_user_id = peer["id"]
            name = f"🔒 {peer['name']}" if chat_type == "secret" else peer["name"]
            username = "@" + peer["username"].lstrip("@")
            avatar_color = peer["avatar_color"]
            is_bot = bool(peer["is_bot"])
            verified = bool(peer["verified"])
            pflags = get_privacy_flags_for_viewer(conn, peer["id"], user_id, is_bot=is_bot)
            avatar_url = (peer["avatar_url"] if "avatar_url" in peer.keys() and peer["avatar_url"] else "") if pflags["profilePhoto"] else ""
            description = (peer["bio"] or "") if pflags["bio"] else ""
            online = ws_manager.is_online(peer["id"]) if pflags["lastSeen"] else False
            if is_bot:
                status_text = "bot"
                bot_commands = safe_json(peer["bot_commands_json"], [])
                if peer["bot_owner_id"] == user_id:
                    bot_token = peer["bot_token"]
            else:
                blocked_by_me = bool(conn.execute("SELECT 1 FROM blocked_users WHERE blocker_id = ? AND blocked_id = ?", (user_id, peer["id"])).fetchone())
                blocked_me = bool(conn.execute("SELECT 1 FROM blocked_users WHERE blocker_id = ? AND blocked_id = ?", (peer["id"], user_id)).fetchone())
                if blocked_by_me:
                    online = False
                    status_text = "blocked"
                elif blocked_me:
                    online = False
                    avatar_url = ""
                    description = ""
                    status_text = "last seen a long time ago"
                else:
                    status_text = ("online" if online else "last seen recently") if pflags["lastSeen"] else "last seen recently"
    else:
        # Group or Channel
        avatar_url = chat["avatar_url"] if "avatar_url" in chat.keys() and chat["avatar_url"] else ""
        m_rows = conn.execute(
            """
            SELECT u.id, u.name, u.username, u.avatar_color, u.avatar_url, u.is_bot, cm.role
            FROM chat_members cm
            JOIN users u ON u.id = cm.user_id
            WHERE cm.chat_id = ?
            """,
            


            (chat_id,),
        ).fetchall()
        online_count = sum(1 for r in m_rows if ws_manager.is_online(r["id"]))
        if chat_type == "group":
            status_text = f"{len(m_rows)} members, {online_count} online"
        else:
            status_text = f"{len(m_rows)} subscriber{'s' if len(m_rows) != 1 else ''}"

        members_list = [
            {

                "id": r["id"],
                "name": r["name"],
                "username": "@" + r["username"].lstrip("@"),
                "initials": make_initials(r["name"]),
                "color": r["avatar_color"],
                "role": r["role"].capitalize(),
                "isBot": bool(r["is_bot"]),
                "avatarUrl": (r["avatar_url"] or "") if can_view_privacy_field(conn, r["id"], user_id, "profilePhotoPrivacy", is_bot=bool(r["is_bot"])) else "",
            }
            for r in m_rows
        ]

    cleared_before = int(mem["cleared_before_id"] or 0) if (mem and "cleared_before_id" in mem.keys()) else 0
    last_msg = conn.execute(
        """
        SELECT m.*, u.name AS sender_name
        FROM messages m
        JOIN users u ON u.id = m.sender_id
        WHERE m.chat_id = ? AND m.id > ?
        ORDER BY m.id DESC LIMIT 1
        """,
        (chat_id, cleared_before),
    ).fetchone()

    if last_msg:
        att = safe_json(last_msg["attachment_json"], None)
        poll = safe_json(last_msg["poll_json"], None)
        preview = (
            last_msg["text"]
            or (f"📎 {att.get('label') or att.get('name', 'Media')}" if att else "")
            or (f"📊 Poll: {poll.get('question', '')}" if poll else "Message")
        )
        last_text = preview.replace("\n", " ")[:70]
        last_sender = "You" if last_msg["sender_id"] == user_id else (last_msg["sender_name"] if chat_type == "group" else "")
        last_time = fmt_time(last_msg["created_at"])
        last_ts = last_msg["created_at"] * 1000
    else:
        last_text = "No messages yet"
        last_sender = ""
        last_time = fmt_time(chat["created_at"])
        last_ts = chat["created_at"] * 1000

    initials = "🔖" if chat_type == "saved" else ("🤖" if username.lower() == "@botfather" else make_initials(name.replace("🔒 ", "")))

    return {
        "id": chat["id"],
        "type": chat_type,
        "isSecret": chat_type == "secret",
        "name": name,
        "username": username,
        "initials": initials,
        "avatarColor": avatar_color,
        "avatarUrl": avatar_url,
        "description": description,
        "verified": verified,
        "isBot": is_bot,
        "peerUserId": peer_user_id,
        "botToken": bot_token,
        "botCommands": bot_commands,
        "online": online,
        "statusText": status_text,
        "pinned": bool(mem["pinned"]),
        "muted": bool(mem["muted"]),
        "archived": bool(mem["archived"]),
        "unreadCount": mem["unread_count"],
        "pinnedMessageId": chat["pinned_message_id"],
        "lastMessage": last_text,
        "lastSender": last_sender,
        "lastTime": last_time,
        "lastTimestamp": last_ts,
        "members": members_list,
        "blockedByMe": blocked_by_me,
        "blockedMe": blocked_me,
        "myRole": mem["role"] if "role" in mem.keys() and mem["role"] else "member",
        "commentsEnabled": bool(chat["comments_enabled"]) if ("comments_enabled" in chat.keys() and chat["comments_enabled"] is not None) else True,
        "signMessages": bool(chat["sign_messages"]) if ("sign_messages" in chat.keys() and chat["sign_messages"] is not None) else False,
        "inviteCode": (chat["invite_code"] or "") if "invite_code" in chat.keys() else "",
        "isPublic": bool(chat["is_public"]) if ("is_public" in chat.keys() and chat["is_public"] is not None) else bool(chat["username"]),
        "protectContent": bool(chat["protect_content"]) if ("protect_content" in chat.keys() and chat["protect_content"] is not None) else False,
        "reactionsEnabled": bool(chat["reactions_enabled"]) if ("reactions_enabled" in chat.keys() and chat["reactions_enabled"] is not None) else True,
        "slowModeSeconds": int(chat["slow_mode_seconds"]) if ("slow_mode_seconds" in chat.keys() and chat["slow_mode_seconds"] is not None) else 0,
        "permissions": json.loads(chat["permissions_json"]) if ("permissions_json" in chat.keys() and chat["permissions_json"]) else {"sendMessages": True, "sendMedia": True, "addMembers": True},
    }


# ==================== CHAT & SEARCH ENDPOINTS ====================
_PERF_INDEXES_READY = False


def _ensure_perf_indexes(conn):
    global _PERF_INDEXES_READY
    if _PERF_INDEXES_READY:
        return
    try:
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("PRAGMA synchronous=NORMAL")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_chat_members_user ON chat_members(user_id, chat_id)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_chat_members_chat ON chat_members(chat_id, user_id)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_messages_chat_id ON messages(chat_id, id DESC)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_messages_chat_status ON messages(chat_id, sender_id, status)")
        conn.commit()
    except Exception:
        pass
    _PERF_INDEXES_READY = True


def serialize_chats_bulk(conn, user_id: int) -> list:
    """Loads all visible chats for user_id in 4 constant SQL queries (eliminates N+1)."""
    chat_rows = conn.execute(
        """
        SELECT c.*,
               cm.role AS _my_role,
               cm.pinned AS _my_pinned,
               cm.muted AS _my_muted,
               cm.archived AS _my_archived,
               cm.unread_count AS _my_unread_count
        FROM chat_members cm
        JOIN chats c ON c.id = cm.chat_id
        WHERE cm.user_id = ? AND COALESCE(cm.hidden, 0) = 0
        """,
        (user_id,),
    ).fetchall()
    if not chat_rows:
        return []

    chat_ids = [r["id"] for r in chat_rows]

    # Query 2: All members for all chats (chunked for SQLite parameter limit)
    members_by_chat = {}
    for i in range(0, len(chat_ids), 400):
        chunk = chat_ids[i : i + 400]
        ph = ",".join("?" * len(chunk))
        m_rows = conn.execute(
            f"""
            SELECT cm.chat_id AS _cm_chat_id, cm.role AS _cm_role, u.*
            FROM chat_members cm
            JOIN users u ON u.id = cm.user_id
            WHERE cm.chat_id IN ({ph})
            """,
            chunk,
        ).fetchall()
        for mr in m_rows:
            members_by_chat.setdefault(mr["_cm_chat_id"], []).append(mr)

    # Query 3: All block relations involving current user
    blocked_by_me_set = set()
    blocked_me_set = set()
    for br in conn.execute(
        "SELECT blocker_id, blocked_id FROM blocked_users WHERE blocker_id = ? OR blocked_id = ?",
        (user_id, user_id),
    ).fetchall():
        if br["blocker_id"] == user_id:
            blocked_by_me_set.add(br["blocked_id"])
        if br["blocked_id"] == user_id:
            blocked_me_set.add(br["blocker_id"])

    # Query 4: Latest visible message per chat
    last_msg_by_chat = {}
    for lm in conn.execute(
        """
        SELECT m.*, u.name AS sender_name
        FROM messages m
        JOIN users u ON u.id = m.sender_id
        JOIN (
            SELECT m2.chat_id, MAX(m2.id) AS max_id
            FROM messages m2
            JOIN chat_members cm2 ON cm2.chat_id = m2.chat_id AND cm2.user_id = ?
            WHERE COALESCE(cm2.hidden, 0) = 0
              AND m2.id > COALESCE(cm2.cleared_before_id, 0)
            GROUP BY m2.chat_id
        ) latest ON latest.max_id = m.id
        """,
        (user_id,),
    ).fetchall():
        last_msg_by_chat[lm["chat_id"]] = lm

    chats = []
    for chat in chat_rows:
        cid = chat["id"]
        chat_keys = chat.keys()
        chat_type = chat["type"]
        name = chat["title"] or "Chat"
        username = ("@" + chat["username"].lstrip("@")) if chat["username"] else ""
        avatar_color = chat["avatar_color"]
        avatar_url = ""
        description = chat["description"] or ""
        is_bot = False
        verified = False
        online = False
        status_text = ""
        bot_commands = []
        bot_token = None
        peer_user_id = None
        members_list = []
        blocked_by_me = False
        blocked_me = False

        c_members = members_by_chat.get(cid, [])

        if chat_type == "saved":
            name = "Saved Messages"
            username = "@saved"
            status_text = "Personal cloud storage"
        elif chat_type in ("personal", "bot", "secret"):
            peer = next((m for m in c_members if m["id"] != user_id), None)
            if peer:
                p_keys = peer.keys()
                peer_user_id = peer["id"]
                name = f"\U0001F512 {peer['name']}" if chat_type == "secret" else peer["name"]
                username = "@" + peer["username"].lstrip("@")
                avatar_color = peer["avatar_color"]
                is_bot = bool(peer["is_bot"])
                verified = bool(peer["verified"])
                pflags = get_privacy_flags_for_viewer(conn, peer["id"], user_id, is_bot=is_bot)
                avatar_url = (peer["avatar_url"] if "avatar_url" in p_keys and peer["avatar_url"] else "") if pflags["profilePhoto"] else ""
                description = (peer["bio"] or "") if pflags["bio"] else ""
                online = ws_manager.is_online(peer["id"]) if pflags["lastSeen"] else False
                if is_bot:
                    status_text = "bot"
                    bot_commands = safe_json(peer["bot_commands_json"], [])
                    if peer["bot_owner_id"] == user_id:
                        bot_token = peer["bot_token"]
                else:
                    blocked_by_me = peer["id"] in blocked_by_me_set
                    blocked_me = peer["id"] in blocked_me_set
                    if blocked_by_me:
                        online = False
                        status_text = "blocked"
                    elif blocked_me:
                        online = False
                        avatar_url = ""
                        description = ""
                        status_text = "last seen a long time ago"
                    else:
                        status_text = ("online" if online else "last seen recently") if pflags["lastSeen"] else "last seen recently"
        else:
            avatar_url = chat["avatar_url"] if "avatar_url" in chat_keys and chat["avatar_url"] else ""
            online_count = sum(1 for r in c_members if ws_manager.is_online(r["id"]))
            if chat_type == "group":
                status_text = f"{len(c_members)} members, {online_count} online"
            else:
                status_text = f"{len(c_members)} subscriber{'s' if len(c_members) != 1 else ''}"

            members_list = [
                {
                    "id": r["id"],
                    "name": r["name"],
                    "username": "@" + r["username"].lstrip("@"),
                    "initials": make_initials(r["name"]),
                    "color": r["avatar_color"],
                    "role": (r["_cm_role"] or "member").capitalize(),
                    "isBot": bool(r["is_bot"]),
                    "avatarUrl": (r["avatar_url"] if "avatar_url" in r.keys() and r["avatar_url"] else "") if can_view_privacy_field(conn, r["id"], user_id, "profilePhotoPrivacy", is_bot=bool(r["is_bot"])) else "",
                }
                for r in c_members
            ]

        last_msg = last_msg_by_chat.get(cid)
        if last_msg:
            att = safe_json(last_msg["attachment_json"], None)
            poll = safe_json(last_msg["poll_json"], None)
            preview = (
                last_msg["text"]
                or (f"\U0001F4CE {att.get('label') or att.get('name', 'Media')}" if att else "")
                or (f"\U0001F4CA Poll: {poll.get('question', '')}" if poll else "Message")
            )
            last_text = preview.replace("\n", " ")[:70]
            last_sender = "You" if last_msg["sender_id"] == user_id else (last_msg["sender_name"] if chat_type == "group" else "")
            last_time = fmt_time(last_msg["created_at"])
            last_ts = last_msg["created_at"] * 1000
        else:
            last_text = "No messages yet"
            last_sender = ""
            last_time = fmt_time(chat["created_at"])
            last_ts = chat["created_at"] * 1000

        initials = (
            "\U0001F516"
            if chat_type == "saved"
            else ("\U0001F916" if username.lower() == "@botfather" else make_initials(name.replace("\U0001F512 ", "")))
        )

        chats.append(
            {
                "id": cid,
                "type": chat_type,
                "isSecret": chat_type == "secret",
                "name": name,
                "username": username,
                "initials": initials,
                "avatarColor": avatar_color,
                "avatarUrl": avatar_url,
                "description": description,
                "verified": verified,
                "isBot": is_bot,
                "peerUserId": peer_user_id,
                "botToken": bot_token,
                "botCommands": bot_commands,
                "online": online,
                "statusText": status_text,
                "pinned": bool(chat["_my_pinned"]),
                "muted": bool(chat["_my_muted"]),
                "archived": bool(chat["_my_archived"]),
                "unreadCount": chat["_my_unread_count"],
                "pinnedMessageId": chat["pinned_message_id"],
                "lastMessage": last_text,
                "lastSender": last_sender,
                "lastTime": last_time,
                "lastTimestamp": last_ts,
                "members": members_list,
                "blockedByMe": blocked_by_me,
                "blockedMe": blocked_me,
                "myRole": chat["_my_role"] if chat["_my_role"] else "member",
                "commentsEnabled": bool(chat["comments_enabled"]) if ("comments_enabled" in chat_keys and chat["comments_enabled"] is not None) else True,
                "signMessages": bool(chat["sign_messages"]) if ("sign_messages" in chat_keys and chat["sign_messages"] is not None) else False,
                "inviteCode": (chat["invite_code"] or "") if "invite_code" in chat.keys() else "",
                "isPublic": bool(chat["is_public"]) if ("is_public" in chat.keys() and chat["is_public"] is not None) else bool(chat["username"]),
                "protectContent": bool(chat["protect_content"]) if ("protect_content" in chat.keys() and chat["protect_content"] is not None) else False,
                "reactionsEnabled": bool(chat["reactions_enabled"]) if ("reactions_enabled" in chat.keys() and chat["reactions_enabled"] is not None) else True,
                "slowModeSeconds": int(chat["slow_mode_seconds"]) if ("slow_mode_seconds" in chat.keys() and chat["slow_mode_seconds"] is not None) else 0,
                "permissions": json.loads(chat["permissions_json"]) if ("permissions_json" in chat.keys() and chat["permissions_json"]) else {"sendMessages": True, "sendMedia": True, "addMembers": True},
            }
        )

    chats.sort(key=lambda c: (not c["pinned"], -c["lastTimestamp"]))
    return chats


@router.get("/chats")
def list_chats(user: dict = Depends(get_current_user)):
    conn = get_conn()
    try:
        _ensure_perf_indexes(conn)
        chats = serialize_chats_bulk(conn, user["id"])
        return {"ok": True, "chats": chats}
    finally:
        conn.close()


@router.get("/search")
def global_search(q: str = Query(default="", min_length=1), user: dict = Depends(get_current_user)):
    """Searches registered users, bots, and public groups/channels."""
    term = f"%{q.strip().lstrip('@')}%"
    conn = get_conn()
    try:
        ucols_s = {r[1] for r in conn.execute("PRAGMA table_info(users)").fetchall()}
        av_col_s = ", avatar_url" if "avatar_url" in ucols_s else ""
        u_rows = conn.execute(
            f"""
            SELECT id, name, username, bio, avatar_color, is_bot, verified{av_col_s}
            FROM users
            WHERE id != ? AND (username LIKE ? OR name LIKE ? OR phone LIKE ?)
            LIMIT 20
            """,
            (user["id"], term, term, term),
        ).fetchall()

        c_rows = conn.execute(
            """
            SELECT id, type, title, username, description, avatar_color
            FROM chats
            WHERE type IN ('group', 'channel') AND (title LIKE ? OR username LIKE ?)
            LIMIT 15
            """,
            (term, term),
        ).fetchall()

        users = []
        for u in u_rows:
            pf_s = get_privacy_flags_for_viewer(conn, u["id"], user["id"], is_bot=bool(u["is_bot"]))
            u_av = (u["avatar_url"] if "avatar_url" in u.keys() and u["avatar_url"] else "") if pf_s["profilePhoto"] else ""
            users.append({
                "id": u["id"],
                "name": u["name"],
                "username": "@" + u["username"].lstrip("@"),
                "initials": "🤖" if u["username"].lower() == "botfather" else make_initials(u["name"]),
                "bio": (u["bio"] or "") if pf_s["bio"] else "",
                "avatarColor": u["avatar_color"],
                "avatarUrl": u_av,
                "isBot": bool(u["is_bot"]),
                "verified": bool(u["verified"]),
                "online": ws_manager.is_online(u["id"]) if pf_s["lastSeen"] else False,
            })
        channels = [
            {
                "id": c["id"],
                "type": c["type"],
                "name": c["title"],
                "username": ("@" + c["username"]) if c["username"] else "",
                "initials": make_initials(c["title"]),
                "description": c["description"] or "",
                "avatarColor": c["avatar_color"],
            }
            for c in c_rows
        ]
        return {"ok": True, "users": users, "chats": channels}
    finally:
        conn.close()


@router.post("/chats/direct")
async def open_or_create_direct(body: DirectChatRequest, user: dict = Depends(get_current_user)):
    conn = get_conn()
    try:
        if body.targetUserId:
            target = conn.execute("SELECT * FROM users WHERE id = ?", (body.targetUserId,)).fetchone()
        elif body.username:
            uname = body.username.strip().lstrip("@")
            target = conn.execute("SELECT * FROM users WHERE LOWER(username) = LOWER(?)", (uname,)).fetchone()
        else:
            raise HTTPException(status_code=400, detail="Please provide targetUserId or username")

        if not target:
            raise HTTPException(status_code=404, detail="User or bot not found")
        if target["id"] == user["id"]:
            raise HTTPException(status_code=400, detail="Use Saved Messages to message yourself")

        chat_type = "bot" if target["is_bot"] else "personal"
        existing = conn.execute(
            """
            SELECT c.id FROM chats c
            JOIN chat_members m1 ON c.id = m1.chat_id AND m1.user_id = ?
            JOIN chat_members m2 ON c.id = m2.chat_id AND m2.user_id = ?
            WHERE c.type = ?
            LIMIT 1
            """,
            (user["id"], target["id"], chat_type),
        ).fetchone()

        if existing:
            conn.execute("UPDATE chat_members SET hidden = 0 WHERE chat_id = ? AND user_id = ?", (existing["id"], user["id"]))
            conn.commit()
            return {"ok": True, "chat": serialize_chat_for_user(conn, existing["id"], user["id"])}

        now = int(time.time())
        cur = conn.cursor()
        cur.execute(
            "INSERT INTO chats (type, title, created_by, created_at) VALUES (?, ?, ?, ?)",
            (chat_type, target["name"], user["id"], now),
        )
        new_id = cur.lastrowid
        cur.execute(
            "INSERT INTO chat_members (chat_id, user_id, role, joined_at) VALUES (?, ?, 'member', ?)",
            (new_id, user["id"], now),
        )
        cur.execute(
            "INSERT INTO chat_members (chat_id, user_id, role, joined_at) VALUES (?, ?, 'member', ?)",
            (new_id, target["id"], now),
        )
        conn.commit()
        chat_data = serialize_chat_for_user(conn, new_id, user["id"])
        return {"ok": True, "chat": chat_data}
    finally:
        conn.close()


@router.post("/chats/group")
async def create_group(body: CreateGroupRequest, user: dict = Depends(get_current_user)):
    name = body.name.strip()[:80]
    if not name:
        raise HTTPException(status_code=400, detail="Group name is required")

    now = int(time.time())
    conn = get_conn()
    try:
        cur = conn.cursor()
        is_pub = 1 if body.isPublic else 0
        uname = None
        if is_pub and body.username and body.username.strip():
            uname = re.sub(r"[^a-zA-Z0-9_]", "", body.username.strip().lstrip("@"))
            if uname:
                taken = conn.execute("SELECT id FROM chats WHERE LOWER(username) = LOWER(?)", (uname,)).fetchone()
                if taken:
                    raise HTTPException(status_code=409, detail="Group @username is already taken")
        inv_code = "grp_" + secrets.token_urlsafe(8).replace("-", "").replace("_", "")[:10]
        av_url = (body.avatarUrl or "").strip()
        slow_sec = max(0, min(3600, int(body.slowModeSeconds or 0)))
        perms = {"sendMessages": True, "sendMedia": True, "addMembers": True}
        if isinstance(body.permissions, dict):
            perms.update({k: bool(v) for k, v in body.permissions.items() if k in perms})
        cur.execute(
            """
            INSERT INTO chats (
                type, title, username, description, avatar_color, avatar_url,
                invite_code, is_public, slow_mode_seconds, permissions_json, created_by, created_at
            )
            VALUES ('group', ?, ?, ?, 'linear-gradient(135deg, #f093fb, #f5576c)', ?, ?, ?, ?, ?, ?, ?)
            """,
            (name, uname, body.description.strip()[:250], av_url, inv_code, is_pub, slow_sec, json.dumps(perms), user["id"], now),
        )
        chat_id = cur.lastrowid
        cur.execute(
            "INSERT INTO chat_members (chat_id, user_id, role, joined_at) VALUES (?, ?, 'owner', ?)",
            (chat_id, user["id"], now),
        )
        for mid in set(body.memberIds):
            if mid == user["id"]:
                continue
            u = conn.execute("SELECT id, is_bot FROM users WHERE id = ?", (mid,)).fetchone()
            if u:
                if not u["is_bot"]:
                    is_blk = conn.execute("SELECT 1 FROM blocked_users WHERE blocker_id = ? AND blocked_id = ?", (mid, user["id"])).fetchone()
                    if is_blk or not can_view_privacy_field(conn, mid, user["id"], "invitesPrivacy"):
                        continue
                role = "admin" if u["is_bot"] else "member"
                cur.execute(
                    "INSERT OR IGNORE INTO chat_members (chat_id, user_id, role, joined_at) VALUES (?, ?, ?, ?)",
                    (chat_id, mid, role, now),
                )
        conn.commit()
        chat_data = serialize_chat_for_user(conn, chat_id, user["id"])
    finally:
        conn.close()

    await ws_manager.broadcast_to_chat(chat_id, {"type": "chat_created", "chatId": chat_id})
    return {"ok": True, "chat": chat_data}


@router.post("/chats/channel")
def create_channel(body: CreateChannelRequest, user: dict = Depends(get_current_user)):
    name = body.name.strip()[:80]
    if not name:
        raise HTTPException(status_code=400, detail="Channel name is required")

    uname = None
    if body.username and body.username.strip():
        uname = re.sub(r"[^a-zA-Z0-9_]", "", body.username.strip().lstrip("@"))

    now = int(time.time())
    conn = get_conn()
    try:
        if uname:
            taken = conn.execute("SELECT id FROM chats WHERE LOWER(username) = LOWER(?)", (uname,)).fetchone()
            if taken:
                raise HTTPException(status_code=409, detail="Channel @username is already taken")

        cur = conn.cursor()
        is_pub = 1 if (body.isPublic is None or body.isPublic) else 0
        if not is_pub:
            uname = None
        inv_code = _gen_channel_invite_code()
        av_url = (body.avatarUrl or "").strip()
        c_en = 1 if (body.commentsEnabled is None or body.commentsEnabled) else 0
        s_msg = 1 if body.signMessages else 0
        p_cnt = 1 if body.protectContent else 0
        r_en = 1 if (body.reactionsEnabled is None or body.reactionsEnabled) else 0
        cur.execute(
            """
            INSERT INTO chats (
                type, title, username, description, avatar_color, avatar_url,
                comments_enabled, sign_messages, invite_code, is_public,
                protect_content, reactions_enabled, created_by, created_at
            )
            VALUES ('channel', ?, ?, ?, 'linear-gradient(135deg, #3390ec, #5865f2)', ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (name, uname, body.description.strip()[:250], av_url, c_en, s_msg, inv_code, is_pub, p_cnt, r_en, user["id"], now),
        )
        chat_id = cur.lastrowid
        cur.execute(
            "INSERT INTO chat_members (chat_id, user_id, role, joined_at) VALUES (?, ?, 'owner', ?)",
            (chat_id, user["id"], now),
        )
        conn.commit()
        return {"ok": True, "chat": serialize_chat_for_user(conn, chat_id, user["id"])}
    finally:
        conn.close()


@router.get("/chats/{chat_id}/preview")
def preview_public_chat(chat_id: int, user: dict = Depends(get_current_user)):
    conn = get_conn()
    try:
        chat = conn.execute("SELECT * FROM chats WHERE id = ? AND type IN ('group', 'channel')", (chat_id,)).fetchone()
        if not chat:
            raise HTTPException(status_code=404, detail="Group or channel not found")
        mem = conn.execute(
            "SELECT role FROM chat_members WHERE chat_id = ? AND user_id = ?",
            (chat_id, user["id"]),
        ).fetchone()
        if mem:
            return {"ok": True, "isMember": True, "chat": serialize_chat_for_user(conn, chat_id, user["id"])}

        ckeys = set(chat.keys())
        is_pub = bool(chat["is_public"]) if ("is_public" in ckeys and chat["is_public"] is not None) else bool(chat["username"])
        if chat["type"] == "channel" and not is_pub:
            raise HTTPException(status_code=403, detail="This is a private channel. Join via invite link.")

        sub_cnt = int(conn.execute("SELECT COUNT(*) FROM chat_members WHERE chat_id = ?", (chat_id,)).fetchone()[0] or 0)
        title = chat["title"] or "Channel"
        preview_chat = {
            "id": str(chat["id"]),
            "type": chat["type"],
            "name": title,
            "title": title,
            "username": f"@{chat['username']}" if chat["username"] else "",
            "description": chat["description"] or "",
            "bio": chat["description"] or "",
            "initials": make_initials(title),
            "color": chat["avatar_color"] or "linear-gradient(135deg, #3390ec, #5865f2)",
            "avatarColor": chat["avatar_color"] or "linear-gradient(135deg, #3390ec, #5865f2)",
            "avatarUrl": chat["avatar_url"] if "avatar_url" in ckeys and chat["avatar_url"] else "",
            "role": "visitor",
            "isPreview": True,
            "isMember": False,
            "isPublic": is_pub,
            "muted": False,
            "unread": 0,
            "subscriberCount": sub_cnt,
            "membersCount": sub_cnt,
            "statusText": f"{sub_cnt} {'subscriber' if sub_cnt == 1 else 'subscribers'}",
            "commentsEnabled": bool(chat["comments_enabled"]) if "comments_enabled" in ckeys and chat["comments_enabled"] is not None else True,
            "messages": [],
        }
        return {"ok": True, "isMember": False, "chat": preview_chat}
    finally:
        conn.close()


@router.post("/chats/{chat_id}/join")
def join_public_chat(chat_id: int, user: dict = Depends(get_current_user)):
    conn = get_conn()
    try:
        chat = conn.execute("SELECT * FROM chats WHERE id = ? AND type IN ('group', 'channel')", (chat_id,)).fetchone()
        if not chat:
            raise HTTPException(status_code=404, detail="Group or channel not found")
        already = conn.execute(
            "SELECT 1 FROM chat_members WHERE chat_id = ? AND user_id = ?",
            (chat_id, user["id"]),
        ).fetchone()
        now_ts = int(time.time())
        conn.execute(
            "INSERT OR IGNORE INTO chat_members (chat_id, user_id, role, joined_at) VALUES (?, ?, 'member', ?)",
            (chat_id, user["id"], now_ts),
        )
        welcome_payload = None
        if not already and chat["type"] == "channel":
            try:
                conn.execute(
                    "INSERT INTO channel_events (chat_id, user_id, event_type, source, created_at) VALUES (?, ?, 'join', 'search', ?)",
                    (chat_id, user["id"], now_ts),
                )
            except Exception:
                pass
            ck = set(chat.keys())
            w_txt = (chat["welcome_message"] or "").strip() if "welcome_message" in ck else ""
            w_att = safe_json(chat["welcome_attachment_json"], None) if "welcome_attachment_json" in ck and chat["welcome_attachment_json"] else None
            if w_txt or (isinstance(w_att, dict) and w_att.get("src")):
                welcome_payload = {"channelId": chat_id, "channelTitle": chat["title"] or "Channel", "text": w_txt, "attachment": w_att}
        conn.commit()
        return {"ok": True, "chat": serialize_chat_for_user(conn, chat_id, user["id"]), "welcome": welcome_payload}
    finally:
        conn.close()


@router.post("/chats/{chat_id}/members")
async def add_member(chat_id: int, body: AddMemberRequest, user: dict = Depends(get_current_user)):
    conn = get_conn()
    try:
        ensure_member(conn, chat_id, user["id"])
        chat = conn.execute("SELECT * FROM chats WHERE id = ?", (chat_id,)).fetchone()
        if not chat or chat["type"] != "group":
            raise HTTPException(status_code=400, detail="Members can only be added to groups")

        if body.userId:
            target = conn.execute("SELECT * FROM users WHERE id = ?", (body.userId,)).fetchone()
        elif body.username:
            target = conn.execute(
                "SELECT * FROM users WHERE LOWER(username) = LOWER(?)", (body.username.strip().lstrip("@"),)
            ).fetchone()
        else:
            raise HTTPException(status_code=400, detail="Please provide userId or username")

        if not target:
            raise HTTPException(status_code=404, detail="User or bot not found")

        if not target["is_bot"] and int(target["id"]) != int(user["id"]):
            is_blk = conn.execute(
                "SELECT 1 FROM blocked_users WHERE blocker_id = ? AND blocked_id = ?",
                (target["id"], user["id"]),
            ).fetchone()
            if is_blk or not can_view_privacy_field(conn, target["id"], user["id"], "invitesPrivacy"):
                raise HTTPException(
                    status_code=403,
                    detail="This user's privacy settings prevent you from adding them to groups",
                )

        role = "admin" if target["is_bot"] else "member"
        conn.execute(
            "INSERT OR IGNORE INTO chat_members (chat_id, user_id, role, joined_at) VALUES (?, ?, ?, ?)",
            (chat_id, target["id"], role, int(time.time())),
        )
        # TC_PROFILE_SUBSCREENS_V138
        if body.welcomeAttachment is not None:
            try:
                conn.execute("UPDATE chats SET welcome_attachment_json = ? WHERE id = ?", (json.dumps(body.welcomeAttachment) if body.welcomeAttachment else "", chat_id))
            except Exception:
                pass
        if body.allowedReactions is not None:
            try:
                clean_rx = [str(x)[:16] for x in body.allowedReactions[:64] if str(x).strip()]
                conn.execute("UPDATE chats SET allowed_reactions_json = ? WHERE id = ?", (json.dumps(clean_rx), chat_id))
            except Exception:
                pass
        if body.maxReactions is not None:
            try:
                conn.execute("UPDATE chats SET max_reactions = ? WHERE id = ?", (max(1, min(11, int(body.maxReactions))), chat_id))
            except Exception:
                pass
        if body.paidReactionsEnabled is not None:
            try:
                conn.execute("UPDATE chats SET paid_reactions_enabled = ? WHERE id = ?", (1 if body.paidReactionsEnabled else 0, chat_id))
            except Exception:
                pass
        if body.discussionChatId is not None:
            try:
                dcid = max(0, int(body.discussionChatId))
                conn.execute("UPDATE chats SET discussion_chat_id = ?, comments_enabled = ? WHERE id = ?", (dcid, 1 if dcid > 0 else c_en, chat_id))
            except Exception:
                pass
        if body.discussionMembersOnly is not None:
            try:
                conn.execute("UPDATE chats SET discussion_members_only = ? WHERE id = ?", (1 if body.discussionMembersOnly else 0, chat_id))
            except Exception:
                pass
        # TC_PROFILE_EXTRA_V134
        if body.welcomeMessage is not None:
            try:
                conn.execute("UPDATE chats SET welcome_message = ? WHERE id = ?", (body.welcomeMessage.strip()[:500], chat_id))
            except Exception:
                pass
        if body.autoDeleteSeconds is not None:
            try:
                conn.execute("UPDATE chats SET auto_delete_seconds = ? WHERE id = ?", (max(0, int(body.autoDeleteSeconds)), chat_id))
            except Exception:
                pass
        conn.commit()
        updated = serialize_chat_for_user(conn, chat_id, user["id"])
    finally:
        conn.close()

    await ws_manager.broadcast_to_chat(chat_id, {"type": "chat_updated", "chatId": chat_id})
    return {"ok": True, "chat": updated}


@router.put("/chats/{chat_id}/state")
def update_chat_state(chat_id: int, body: ChatStateUpdate, user: dict = Depends(get_current_user)):
    conn = get_conn()
    try:
        ensure_member(conn, chat_id, user["id"])
        updates, params = [], []
        if body.pinned is not None:
            updates.append("pinned = ?")
            params.append(1 if body.pinned else 0)
        if body.muted is not None:
            updates.append("muted = ?")
            params.append(1 if body.muted else 0)
        if body.archived is not None:
            updates.append("archived = ?")
            params.append(1 if body.archived else 0)
        if body.unreadCount is not None:
            updates.append("unread_count = ?")
            params.append(max(0, body.unreadCount))

        if updates:
            params.extend([chat_id, user["id"]])
            conn.execute(
                f"UPDATE chat_members SET {', '.join(updates)} WHERE chat_id = ? AND user_id = ?",
                params,
            )
            conn.commit()
        return {"ok": True}
    finally:
        conn.close()


class ClearChatRequest(BaseModel):
    forBoth: bool = False


@router.post("/chats/{chat_id}/clear")
async def clear_chat_history(
    chat_id: int,
    body: Optional[ClearChatRequest] = None,
    user: dict = Depends(get_current_user),
):
    for_both = bool(body.forBoth) if body else False
    conn = get_conn()
    broadcast_both = False
    try:
        ensure_member(conn, chat_id, user["id"])
        chat = conn.execute("SELECT * FROM chats WHERE id = ?", (chat_id,)).fetchone()
        if for_both and chat and chat["type"] in ("personal", "secret", "saved"):
            conn.execute("DELETE FROM messages WHERE chat_id = ?", (chat_id,))
            conn.execute("UPDATE chats SET pinned_message_id = NULL WHERE id = ?", (chat_id,))
            conn.execute("UPDATE chat_members SET unread_count = 0, cleared_before_id = 0 WHERE chat_id = ?", (chat_id,))
            conn.commit()
            broadcast_both = True
        else:
            row = conn.execute("SELECT COALESCE(MAX(id), 0) AS mid FROM messages WHERE chat_id = ?", (chat_id,)).fetchone()
            max_id = int(row["mid"]) if row else 0
            conn.execute(
                "UPDATE chat_members SET cleared_before_id = MAX(COALESCE(cleared_before_id, 0), ?), unread_count = 0 WHERE chat_id = ? AND user_id = ?",
                (max_id, chat_id, user["id"]),
            )
            conn.commit()
    finally:
        conn.close()

    if broadcast_both:
        await ws_manager.broadcast_to_chat(chat_id, {"type": "chat_cleared", "chatId": chat_id, "forBoth": True})
    return {"ok": True, "forBoth": broadcast_both}


@router.delete("/chats/{chat_id}")
async def leave_or_delete_chat(
    chat_id: int,
    forBoth: bool = Query(default=False),
    user: dict = Depends(get_current_user),
):
    conn = get_conn()
    try:
        mem = ensure_member(conn, chat_id, user["id"])
        chat = conn.execute("SELECT * FROM chats WHERE id = ?", (chat_id,)).fetchone()
        if not chat:
            raise HTTPException(status_code=404, detail="Chat not found")
        if chat["type"] == "saved":
            raise HTTPException(status_code=400, detail="Cannot delete Saved Messages")

        if forBoth and (chat["type"] in ("personal", "secret") or (chat["type"] == "channel" and mem["role"] == "owner")):
            await ws_manager.broadcast_to_chat(chat_id, {"type": "chat_deleted", "chatId": chat_id})
            conn.execute("DELETE FROM chats WHERE id = ?", (chat_id,))
            conn.commit()
            return {"ok": True, "forBoth": True}

        if chat["type"] in ("personal", "bot", "secret"):
            row = conn.execute("SELECT COALESCE(MAX(id), 0) AS mid FROM messages WHERE chat_id = ?", (chat_id,)).fetchone()
            max_id = int(row["mid"]) if row else 0
            conn.execute(
                "UPDATE chat_members SET hidden = 1, pinned = 0, archived = 0, unread_count = 0, cleared_before_id = MAX(COALESCE(cleared_before_id, 0), ?) WHERE chat_id = ? AND user_id = ?",
                (max_id, chat_id, user["id"]),
            )
            conn.commit()
            return {"ok": True, "forBoth": False}

        conn.execute("DELETE FROM chat_members WHERE chat_id = ? AND user_id = ?", (chat_id, user["id"]))
        conn.commit()
        return {"ok": True, "forBoth": False}
    finally:
        conn.close()


@router.post("/users/{target_user_id}/block")
async def block_user(target_user_id: int, user: dict = Depends(get_current_user)):
    if target_user_id == user["id"]:
        raise HTTPException(status_code=400, detail="Cannot block yourself")
    conn = get_conn()
    shared_ids = []
    try:
        conn.execute(
            "INSERT OR IGNORE INTO blocked_users (blocker_id, blocked_id, created_at) VALUES (?, ?, ?)",
            (user["id"], target_user_id, int(time.time())),
        )
        rows = conn.execute(
            """
            SELECT c.id FROM chats c
            JOIN chat_members m1 ON c.id = m1.chat_id AND m1.user_id = ?
            JOIN chat_members m2 ON c.id = m2.chat_id AND m2.user_id = ?
            WHERE c.type IN ('personal', 'secret')
            """,
            (user["id"], target_user_id),
        ).fetchall()
        shared_ids = [r["id"] for r in rows]
        conn.commit()
    finally:
        conn.close()

    for cid in shared_ids:
        asyncio.create_task(
            ws_manager.broadcast_to_chat(
                cid, {"type": "block_updated", "chatId": cid, "blockerId": user["id"], "blockedId": target_user_id, "blocked": True}
            )
        )
    return {"ok": True, "blocked": True, "targetUserId": target_user_id}


@router.delete("/users/{target_user_id}/block")
async def unblock_user(target_user_id: int, user: dict = Depends(get_current_user)):
    conn = get_conn()
    shared_ids = []
    try:
        conn.execute("DELETE FROM blocked_users WHERE blocker_id = ? AND blocked_id = ?", (user["id"], target_user_id))
        rows = conn.execute(
            """
            SELECT c.id FROM chats c
            JOIN chat_members m1 ON c.id = m1.chat_id AND m1.user_id = ?
            JOIN chat_members m2 ON c.id = m2.chat_id AND m2.user_id = ?
            WHERE c.type IN ('personal', 'secret')
            """,
            (user["id"], target_user_id),
        ).fetchall()
        shared_ids = [r["id"] for r in rows]
        conn.commit()
    finally:
        conn.close()

    for cid in shared_ids:
        asyncio.create_task(
            ws_manager.broadcast_to_chat(
                cid, {"type": "block_updated", "chatId": cid, "blockerId": user["id"], "blockedId": target_user_id, "blocked": False}
            )
        )
    return {"ok": True, "blocked": False, "targetUserId": target_user_id}


# ==================== MESSAGES ENDPOINTS ====================
@router.get("/chats/{chat_id}/messages")
async def get_messages(
    chat_id: int,
    limit: int = Query(default=60, ge=1, le=200),
    beforeId: Optional[int] = Query(default=None),
    user: dict = Depends(get_current_user),
):
    conn = get_conn()
    marked_read = False
    try:
        _ensure_perf_indexes(conn)
        mem = conn.execute(
            "SELECT * FROM chat_members WHERE chat_id = ? AND user_id = ?",
            (chat_id, user["id"]),
        ).fetchone()
        if not mem:
            _pch = conn.execute("SELECT * FROM chats WHERE id = ?", (chat_id,)).fetchone()
            _pkeys = set(_pch.keys()) if _pch else set()
            _is_pub_ch = bool(
                _pch and _pch["type"] == "channel"
                and (bool(_pch["is_public"]) if ("is_public" in _pkeys and _pch["is_public"] is not None) else bool(_pch["username"]))
            )
            if not _is_pub_ch:
                raise HTTPException(status_code=403, detail="You are not a member of this chat")

        # Only run write transaction when opening latest messages with actual unreads (avoids SQLite locks)
        if beforeId is None and mem:
            has_unread_msgs = conn.execute(
                "SELECT 1 FROM messages WHERE chat_id = ? AND sender_id != ? AND status != 'read' LIMIT 1",
                (chat_id, user["id"]),
            ).fetchone()
            need_reset_cnt = bool(mem and mem["unread_count"])
            if need_reset_cnt or has_unread_msgs:
                if need_reset_cnt:
                    conn.execute(
                        "UPDATE chat_members SET unread_count = 0 WHERE chat_id = ? AND user_id = ?",
                        (chat_id, user["id"]),
                    )
                if has_unread_msgs:
                    cur = conn.execute(
                        "UPDATE messages SET status = 'read' WHERE chat_id = ? AND sender_id != ? AND status != 'read'",
                        (chat_id, user["id"]),
                    )
                    marked_read = cur.rowcount > 0
                conn.commit()

        _ensure_user_deleted_table(conn)
        cleared_before = int(mem["cleared_before_id"] or 0) if "cleared_before_id" in mem.keys() else 0
        now_ts = int(time.time())
        if beforeId is not None:
            rows = conn.execute(
                "SELECT * FROM messages WHERE chat_id = ? AND id > ? AND id < ? AND (expires_at IS NULL OR expires_at > ?) AND id NOT IN (SELECT msg_id FROM deleted_messages_for_user WHERE user_id = ?) ORDER BY id DESC LIMIT ?",
                (chat_id, cleared_before, int(beforeId), now_ts, user["id"], limit + 1),
            ).fetchall()
        else:
            rows = conn.execute(
                "SELECT * FROM messages WHERE chat_id = ? AND id > ? AND (expires_at IS NULL OR expires_at > ?) AND id NOT IN (SELECT msg_id FROM deleted_messages_for_user WHERE user_id = ?) ORDER BY id DESC LIMIT ?",
                (chat_id, cleared_before, now_ts, user["id"], limit + 1),
            ).fetchall()

        has_more = len(rows) > limit
        rows = list(reversed(rows[:limit]))
        ch_row = conn.execute("SELECT type FROM chats WHERE id = ?", (chat_id,)).fetchone()
        if ch_row and ch_row["type"] == "channel" and rows:
            view_pairs = []
            for r in rows:
                view_pairs.append((r["id"], r["sender_id"], r["created_at"]))
                view_pairs.append((r["id"], user["id"], now_ts))
            conn.executemany(
                "INSERT OR IGNORE INTO message_views (message_id, user_id, viewed_at) VALUES (?, ?, ?)",
                view_pairs,
            )
            conn.commit()
        messages = [serialize_message(conn, r, user["id"]) for r in rows]
    finally:
        conn.close()

    if marked_read:
        await ws_manager.broadcast_to_chat(
            chat_id, {"type": "messages_read", "chatId": chat_id, "readerId": user["id"]}, exclude_user_id=user["id"]
        )
    return {"ok": True, "messages": messages, "hasMore": has_more}


@router.post("/chats/{chat_id}/messages")
async def send_message(chat_id: int, body: SendMessageRequest, user: dict = Depends(get_current_user)):
    text = (body.text or "").strip()
    if not text and not body.attachment and not body.poll:
        raise HTTPException(status_code=400, detail="Cannot send an empty message")

    now = int(time.time())
    conn = get_conn()
    try:
        mem = ensure_member(conn, chat_id, user["id"])
        chat = conn.execute("SELECT * FROM chats WHERE id = ?", (chat_id,)).fetchone()
        if chat["type"] == "channel" and mem["role"] not in ("owner", "admin"):
            raise HTTPException(status_code=403, detail="Only channel admins can post")

        if chat["type"] in ("personal", "bot", "secret"):
            peer_row = conn.execute(
                "SELECT user_id FROM chat_members WHERE chat_id = ? AND user_id != ? LIMIT 1",
                (chat_id, user["id"]),
            ).fetchone()
            if peer_row and chat["type"] != "bot":
                pid = peer_row["user_id"]
                blk = conn.execute(
                    "SELECT blocker_id FROM blocked_users WHERE (blocker_id = ? AND blocked_id = ?) OR (blocker_id = ? AND blocked_id = ?) LIMIT 1",
                    (user["id"], pid, pid, user["id"]),
                ).fetchone()
                if blk:
                    if blk["blocker_id"] == user["id"]:
                        raise HTTPException(status_code=403, detail="You blocked this user. Unblock to send messages.")
                    raise HTTPException(status_code=403, detail="You cannot send messages to this user.")
            conn.execute("UPDATE chat_members SET hidden = 0 WHERE chat_id = ?", (chat_id,))

    
        ttl = int(body.ttlSeconds) if (body.ttlSeconds and int(body.ttlSeconds) > 0) else None
        # TC_AUTO_DELETE_APPLY_V134
        if not ttl:
            try:
                _ad_r = conn.execute("SELECT auto_delete_seconds FROM chats WHERE id = ?", (chat_id,)).fetchone()
                if _ad_r and _ad_r["auto_delete_seconds"] and int(_ad_r["auto_delete_seconds"]) > 0:
                    ttl = int(_ad_r["auto_delete_seconds"])
            except Exception:
                pass
        att_obj = body.attachment if isinstance(body.attachment, dict) else None
        att_type = str(att_obj.get("type") or "").lower() if att_obj else ""
        att_src = str(att_obj.get("src") or "").lower() if att_obj else ""
        is_view_timed_media = bool(
            ttl and att_obj and (
                att_type in ("photo", "video")
                or att_src.endswith((".jpg", ".jpeg", ".png", ".webp", ".gif", ".jfif", ".mp4", ".mov", ".m4v", ".mkv", ".3gp", ".avi"))
            )
        )
        # Timed photo/video stays blurred & unopened until recipient clicks to view
        expires_at = None if is_view_timed_media else ((now + ttl) if ttl else None)

        cur = conn.cursor()
        cur.execute(
            """
            INSERT INTO messages (
                chat_id, sender_id, text, reply_to_id,
                attachment_json, poll_json, status, silent, expires_at, ttl_seconds, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, 'sent', ?, ?, ?, ?)
            """,
            (
                chat_id,
                user["id"],
                text,
                body.replyToId,
                json.dumps(body.attachment) if body.attachment else None,
                json.dumps(body.poll) if body.poll else None,
                1 if body.silent else 0,
                expires_at,
                ttl,
                now,
            ),
        )
        msg_id = cur.lastrowid

        # Increment unread count for all other members
        conn.execute(
            "UPDATE chat_members SET unread_count = unread_count + 1 WHERE chat_id = ? AND user_id != ?",
            (chat_id, user["id"]),
        )

        # TC_DISCUSSION_AUTO_FORWARD_V142
        disc_fwd_chat_id = 0
        disc_fwd_msg = None
        is_svc_msg = bool(att_obj and att_obj.get("type") == "service")
        if chat["type"] == "channel" and not is_svc_msg and "discussion_chat_id" in chat.keys():
            dcid = int(chat["discussion_chat_id"] or 0)
            if dcid > 0 and dcid != chat_id:
                dgrp = conn.execute("SELECT id FROM chats WHERE id = ? AND type = 'group'", (dcid,)).fetchone()
                if dgrp:
                    fwd_text = f"?? {chat['title']}\n\n{text}".strip() if text else f"?? {chat['title']}"
                    fcur = conn.cursor()
                    fcur.execute(
                        """
                        INSERT INTO messages (
                            chat_id, sender_id, text, attachment_json, poll_json, status, silent, created_at
                        ) VALUES (?, ?, ?, ?, ?, 'sent', 1, ?)
                        """,
                        (
                            dcid,
                            user["id"],
                            fwd_text,
                            json.dumps(body.attachment) if body.attachment else None,
                            json.dumps(body.poll) if body.poll else None,
                            now,
                        ),
                    )
                    fmid = fcur.lastrowid
                    conn.execute(
                        "UPDATE chat_members SET unread_count = unread_count + 1 WHERE chat_id = ? AND user_id != ?",
                        (dcid, user["id"]),
                    )
                    disc_fwd_chat_id = dcid
                    frow = conn.execute("SELECT * FROM messages WHERE id = ?", (fmid,)).fetchone()
                    if frow:
                        disc_fwd_msg = serialize_message(conn, frow, None)

        conn.commit()

        row = conn.execute("SELECT * FROM messages WHERE id = ?", (msg_id,)).fetchone()
        msg_for_sender = serialize_message(conn, row, user["id"])
        msg_for_others = serialize_message(conn, row, None)
    finally:
        conn.close()

    # Push live over WebSockets
    await ws_manager.send_to_user(user["id"], {"type": "new_message", "chatId": chat_id, "message": msg_for_sender})
    await ws_manager.broadcast_to_chat(
        chat_id,
        {"type": "new_message", "chatId": chat_id, "message": msg_for_others},
        exclude_user_id=user["id"],
    )
    if disc_fwd_chat_id and disc_fwd_msg:
        await ws_manager.broadcast_to_chat(
            disc_fwd_chat_id,
            {"type": "new_message", "chatId": disc_fwd_chat_id, "message": disc_fwd_msg},
        )

    # Send background FCM push notifications to other chat members
    asyncio.create_task(
        notify_chat_message(
            chat_id,
            user["id"],
            user.get("name", "TeleClone"),
            text,
            msg_for_others.get("attachment"),
        )
    )

    # Trigger Bot Engine (BotFather + Custom User Bots) asynchronously
    if _bot_message_hook:
        asyncio.create_task(_bot_message_hook(chat_id, msg_id, user, text))

    return {"ok": True, "message": msg_for_sender}


@router.put("/chats/{chat_id}/messages/{msg_id}")
async def edit_message(chat_id: int, msg_id: int, body: EditMessageRequest, user: dict = Depends(get_current_user)):
    new_text = body.text.strip()
    if not new_text:
        raise HTTPException(status_code=400, detail="Message text cannot be empty")

    conn = get_conn()
    try:
        ensure_member(conn, chat_id, user["id"])
        row = conn.execute("SELECT * FROM messages WHERE id = ? AND chat_id = ?", (msg_id, chat_id)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Message not found")
        if row["sender_id"] != user["id"]:
            raise HTTPException(status_code=403, detail="You can only edit your own messages")

        conn.execute("UPDATE messages SET text = ?, edited = 1 WHERE id = ?", (new_text, msg_id))
        conn.commit()
        updated_row = conn.execute("SELECT * FROM messages WHERE id = ?", (msg_id,)).fetchone()
        msg = serialize_message(conn, updated_row, user["id"])
    finally:
        conn.close()

    await ws_manager.broadcast_to_chat(
        chat_id, {"type": "message_edited", "chatId": chat_id, "msgId": msg_id, "text": new_text}
    )
    return {"ok": True, "message": msg}


_USER_DEL_TABLE_READY = False


def _ensure_user_deleted_table(conn):
    global _USER_DEL_TABLE_READY
    if _USER_DEL_TABLE_READY:
        return
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS deleted_messages_for_user (
            user_id INTEGER NOT NULL,
            msg_id INTEGER NOT NULL,
            PRIMARY KEY (user_id, msg_id)
        )
        """
    )
    conn.commit()
    _USER_DEL_TABLE_READY = True


@router.delete("/chats/{chat_id}/messages/{msg_id}")
async def delete_message(
    chat_id: int,
    msg_id: int,
    forBoth: bool = Query(default=True),
    user: dict = Depends(get_current_user),
):
    conn = get_conn()
    deleted_for_all = False
    try:
        _ensure_user_deleted_table(conn)
        mem = ensure_member(conn, chat_id, user["id"])
        row = conn.execute("SELECT * FROM messages WHERE id = ? AND chat_id = ?", (msg_id, chat_id)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Message not found")

        ch = conn.execute("SELECT type FROM chats WHERE id = ?", (chat_id,)).fetchone()
        chat_type = ch["type"] if ch else "personal"
        can_delete_all = (
            row["sender_id"] == user["id"]
            or mem["role"] in ("owner", "admin")
            or chat_type in ("personal", "secret", "saved")
        )

        if forBoth and can_delete_all:
            deleted_for_all = True
            conn.execute("DELETE FROM messages WHERE id = ?", (msg_id,))
            conn.execute("DELETE FROM deleted_messages_for_user WHERE msg_id = ?", (msg_id,))
            conn.execute(
                "UPDATE chats SET pinned_message_id = NULL WHERE id = ? AND pinned_message_id = ?",
                (chat_id, msg_id),
            )
        else:
            conn.execute(
                "INSERT OR IGNORE INTO deleted_messages_for_user (user_id, msg_id) VALUES (?, ?)",
                (user["id"], msg_id),
            )
        conn.commit()
    finally:
        conn.close()

    if deleted_for_all:
        asyncio.create_task(
            ws_manager.broadcast_to_chat(chat_id, {"type": "message_deleted", "chatId": chat_id, "msgId": msg_id})
        )
    else:
        asyncio.create_task(
            ws_manager.send_to_user(user["id"], {"type": "message_deleted", "chatId": chat_id, "msgId": msg_id})
        )
    return {"ok": True, "forBoth": deleted_for_all}


@router.post("/chats/{chat_id}/messages/{msg_id}/react")
async def react_message(chat_id: int, msg_id: int, body: ReactionRequest, user: dict = Depends(get_current_user)):
    emoji = (body.emoji or "").strip()[:8]
    if not emoji:
        raise HTTPException(status_code=400, detail="Emoji required")

    conn = get_conn()
    try:
        ensure_member(conn, chat_id, user["id"])
        row = conn.execute("SELECT * FROM messages WHERE id = ? AND chat_id = ?", (msg_id, chat_id)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Message not found")

        reactions = safe_json(row["reactions_json"], {})
        users_list = reactions.get(emoji, [])
        adding_rx = user["id"] not in users_list
        if adding_rx:
            # TC_CHANNEL_REACTIONS_ENFORCE_V142
            rchat = conn.execute("SELECT * FROM chats WHERE id = ?", (chat_id,)).fetchone()
            if rchat and rchat["type"] == "channel":
                rkeys = set(rchat.keys())
                if "reactions_enabled" in rkeys and rchat["reactions_enabled"] == 0:
                    raise HTTPException(status_code=403, detail="Reactions are disabled in this channel")
                if "allowed_reactions_json" in rkeys and rchat["allowed_reactions_json"]:
                    allowed_list = safe_json(rchat["allowed_reactions_json"], None)
                    if isinstance(allowed_list, list) and len(allowed_list) > 0 and emoji not in allowed_list:
                        raise HTTPException(status_code=403, detail="This reaction is not allowed in this channel")
                max_rx = int(rchat["max_reactions"]) if ("max_reactions" in rkeys and rchat["max_reactions"]) else 11
                if emoji not in reactions and len(reactions) >= max_rx:
                    raise HTTPException(status_code=403, detail=f"Maximum {max_rx} different reactions allowed per post")
            users_list.append(user["id"])
        else:
            users_list.remove(user["id"])

        if users_list:
            reactions[emoji] = users_list
        else:
            reactions.pop(emoji, None)

        conn.execute("UPDATE messages SET reactions_json = ? WHERE id = ?", (json.dumps(reactions), msg_id))
        conn.commit()
        updated = conn.execute("SELECT * FROM messages WHERE id = ?", (msg_id,)).fetchone()
        msg_payload = serialize_message(conn, updated, None)
    finally:
        conn.close()

    await ws_manager.broadcast_to_chat(
        chat_id, {"type": "message_updated", "chatId": chat_id, "message": msg_payload}
    )
    return {"ok": True, "reactions": msg_payload["reactions"]}


@router.post("/chats/{chat_id}/messages/{msg_id}/pin")
async def pin_message(chat_id: int, msg_id: int, user: dict = Depends(get_current_user)):
    conn = get_conn()
    pinned_text = ""
    try:
        mem = ensure_member(conn, chat_id, user["id"])
        chat = conn.execute("SELECT type, pinned_message_id FROM chats WHERE id = ?", (chat_id,)).fetchone()
        if not chat:
            raise HTTPException(status_code=404, detail="Chat not found")
        if chat["type"] == "channel" and mem["role"] not in ("owner", "admin"):
            raise HTTPException(status_code=403, detail="Only channel admins can pin messages")

        already_pinned = chat["pinned_message_id"] is not None and int(chat["pinned_message_id"]) == int(msg_id)
        if already_pinned:
            new_pin = None
        else:
            mrow = conn.execute(
                "SELECT id, text, attachment_json FROM messages WHERE id = ? AND chat_id = ?",
                (msg_id, chat_id),
            ).fetchone()
            if not mrow:
                raise HTTPException(status_code=404, detail="Message not found")
            new_pin = int(msg_id)
            att = safe_json(mrow["attachment_json"], None)
            pinned_text = (mrow["text"] or "").strip()[:120] or (
                f"📎 {(att or {}).get('name') or 'Media'}" if isinstance(att, dict) else "Pinned message"
            )

        conn.execute("UPDATE chats SET pinned_message_id = ? WHERE id = ?", (new_pin, chat_id))
        conn.commit()
    finally:
        conn.close()

    await ws_manager.broadcast_to_chat(
        chat_id,
        {
            "type": "chat_pinned",
            "chatId": chat_id,
            "pinnedMessageId": new_pin,
            "pinnedMessageText": pinned_text,
        },
    )
    return {"ok": True, "pinnedMessageId": new_pin, "pinnedMessageText": pinned_text}


@router.post("/chats/{chat_id}/unpin")
async def unpin_message(chat_id: int, user: dict = Depends(get_current_user)):
    conn = get_conn()
    try:
        mem = ensure_member(conn, chat_id, user["id"])
        chat = conn.execute("SELECT type FROM chats WHERE id = ?", (chat_id,)).fetchone()
        if not chat:
            raise HTTPException(status_code=404, detail="Chat not found")
        if chat["type"] == "channel" and mem["role"] not in ("owner", "admin"):
            raise HTTPException(status_code=403, detail="Only channel admins can unpin messages")
        conn.execute("UPDATE chats SET pinned_message_id = NULL WHERE id = ?", (chat_id,))
        conn.commit()
    finally:
        conn.close()

    await ws_manager.broadcast_to_chat(
        chat_id,
        {
            "type": "chat_pinned",
            "chatId": chat_id,
            "pinnedMessageId": None,
            "pinnedMessageText": "",
        },
    )
    return {"ok": True, "pinnedMessageId": None}


@router.post("/chats/{chat_id}/messages/{msg_id}/callback")
async def trigger_inline_callback(
    chat_id: int, msg_id: int, body: CallbackQueryRequest, user: dict = Depends(get_current_user)
):
    conn = get_conn()
    try:
        ensure_member(conn, chat_id, user["id"])
        row = conn.execute("SELECT * FROM messages WHERE id = ? AND chat_id = ?", (msg_id, chat_id)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Message not found")
    finally:
        conn.close()

    if _bot_callback_hook:
        result = await _bot_callback_hook(chat_id, msg_id, user, body.callbackData)
        return {"ok": True, "toast": result or ""}
    return {"ok": True, "toast": ""}
@router.post("/upload")
async def upload_media(request: Request, user: dict = Depends(get_current_user)):
    ctype_header = (request.headers.get("content-type") or "").lower()

    video_edit_raw = request.headers.get("x-video-edit") or request.query_params.get("video_edit") or ""
    if "multipart/form-data" in ctype_header:
        form = await request.form()
        up_file = form.get("file")
        if up_file is None:
            raise HTTPException(status_code=400, detail="File not found")
        content = await up_file.read()
        raw_filename = getattr(up_file, "filename", None) or "upload.bin"
        file_ctype = getattr(up_file, "content_type", None) or "application/octet-stream"
        if not video_edit_raw and form.get("video_edit"):
            video_edit_raw = str(form.get("video_edit"))
    else:
        content = await request.body()
        raw_filename = unquote(request.headers.get("x-filename") or "upload.bin")
        file_ctype = request.headers.get("x-file-type") or "application/octet-stream"

    if not content:
        raise HTTPException(status_code=400, detail="File is empty (0 bytes)")

    max_bytes = 50 * 1024 * 1024  # 50 MB limit
    if len(content) > max_bytes:
        raise HTTPException(status_code=413, detail="File size must not exceed 50 MB")

    orig_name = re.sub(r"[^a-zA-Z0-9._-]", "_", raw_filename)[:80] or "upload.bin"
    ext = Path(orig_name).suffix.lower()

    is_video_up = file_ctype.lower().startswith("video/") or ext in (".mp4", ".mov", ".m4v", ".webm", ".mkv", ".3gp", ".avi", ".ogv")
    if video_edit_raw and is_video_up:
        try:
            from backend.video_editor import process_video_edit
            edited = await process_video_edit(content, ext or ".mp4", video_edit_raw)
            if edited:
                content, ext, file_ctype = edited
                orig_name = Path(orig_name).stem[:70] + ext
        except Exception as _ve_err:
            print(f"[video_editor] upload hook skipped: {_ve_err}")

    saved_name = f"{int(time.time())}_{secrets.token_hex(6)}{ext}"

    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    dest = UPLOAD_DIR / saved_name
    dest.write_bytes(content)
    try:
        from backend.tg_storage import upload_media_to_telegram
        await upload_media_to_telegram(saved_name, content, file_ctype, orig_name)
    except Exception as _tg_err:
        print(f"[tg_storage] upload hook skipped: {_tg_err}")
    file_url = f"/uploads/{saved_name}"

    is_image = file_ctype.lower().startswith("image/") or ext in {
        ".jpg", ".jpeg", ".png", ".gif", ".webp", ".jfif"
    }
    is_video = file_ctype.lower().startswith("video/") or ext in {
        ".mp4", ".mov", ".m4v", ".mkv", ".3gp", ".avi"
    }
    is_audio = (not is_video) and (
        file_ctype.lower().startswith("audio/") or ext in {
            ".webm", ".ogg", ".opus", ".mp3", ".m4a", ".wav", ".aac"
        }
    )
    size_str = (
        f"{len(content) / (1024 * 1024):.1f} MB"
        if len(content) >= 1024 * 1024
        else f"{max(1, len(content) // 1024)} KB"
    )

    att_type = "photo" if is_image else ("video" if is_video else ("voice" if is_audio else "file"))
    att_label = "Photo" if is_image else ("Video" if is_video else ("Voice message" if is_audio else orig_name))

    return {
        "ok": True,
        "url": file_url,
        "attachment": {
            "type": att_type,
            "name": orig_name,
            "size": size_str,
            "src": file_url,
            "label": att_label,
        },
    }
    return {
        "ok": True,
        "attachment": {
            "type": "photo" if is_image else "file",
            "name": orig_name,
            "size": size_str,
            "src": file_url,
            "label": "Photo" if is_image else orig_name,
        },
    }
# ==================== AUTO-DELETE / DISAPPEARING MEDIA WATCHER ====================
async def run_expiry_watcher():
    """Checks every second for expired self-destructing messages and deletes them for both sides."""
    while True:
        try:
            now = int(time.time())
            conn = get_conn()
            expired = []
            try:
                expired = conn.execute(
                    "SELECT id, chat_id, attachment_json FROM messages WHERE expires_at IS NOT NULL AND expires_at <= ?",
                    (now,),
                ).fetchall()
                if expired:
                    ids = [r["id"] for r in expired]
                    placeholders = ",".join("?" for _ in ids)
                    conn.execute(f"DELETE FROM messages WHERE id IN ({placeholders})", ids)
                    conn.commit()
            finally:
                conn.close()

            affected_chats = set()
            for r in expired:
                cid = r["chat_id"]
                mid = r["id"]
                affected_chats.add(cid)

                # Local upload file bhi disk se saaf karein
                att = safe_json(r["attachment_json"], None)
                _srcs = []
                if isinstance(att, dict):
                    if isinstance(att.get("src"), str):
                        _srcs.append(att["src"])
                    if att.get("type") == "album" and isinstance(att.get("items"), list):
                        for _it in att["items"]:
                            if isinstance(_it, dict) and isinstance(_it.get("src"), str):
                                _srcs.append(_it["src"])
                for _s in _srcs:
                    if _s.startswith("/uploads/"):
                        fpath = UPLOAD_DIR / Path(_s).name
                        if fpath.exists():
                            try:
                                fpath.unlink()
                            except Exception:
                                pass

                await ws_manager.broadcast_to_chat(
                    cid, {"type": "message_deleted", "chatId": cid, "msgId": mid}
                )

            for cid in affected_chats:
                await ws_manager.broadcast_to_chat(cid, {"type": "chat_updated", "chatId": cid})
        except asyncio.CancelledError:
            break
        except Exception as err:
            print(f"[Expiry Watcher Error] {err}")

        await asyncio.sleep(1)
        
@router.get("/chats/{chat_id}/info")
def get_chat_info(chat_id: int, user: dict = Depends(get_current_user)):
    import sqlite3

    conn = get_conn()
    conn.row_factory = sqlite3.Row
    cur = conn.cursor()
    try:
        tables = {
            r[0] for r in cur.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall()
        }

        def cols_of(tbl: str) -> set:
            if tbl not in tables:
                return set()
            return {r[1] for r in cur.execute(f"PRAGMA table_info({tbl})").fetchall()}

        my_id = user.get("id") or user.get("user_id")
        chat = {}
        if "chats" in tables:
            row = cur.execute("SELECT * FROM chats WHERE id = ?", (chat_id,)).fetchone()
            if row:
                chat = dict(row)

        other_id = None
        member_count = 0

        # 1. Pehle member tables check karein (column names auto-detect kar ke)
        for tbl in ("chat_members", "chat_participants", "participants", "members"):
            c = cols_of(tbl)
            if "chat_id" in c:
                ucol = next((x for x in ("user_id", "member_id", "account_id") if x in c), None)
                if ucol:
                    rows = cur.execute(
                        f"SELECT {ucol} FROM {tbl} WHERE chat_id = ?", (chat_id,)
                    ).fetchall()
                    ids = [r[0] for r in rows if r[0] is not None]
                    member_count = max(member_count, len(ids))
                    other_id = next((uid for uid in ids if uid != my_id), None)
                    if other_id is not None:
                        break

        # 2. Fallback: chats table ke direct columns (user1_id / user2_id / peer_id)
        if other_id is None and chat:
            for key in ("peer_id", "other_user_id", "target_user_id", "user1_id", "user2_id", "created_by", "owner_id"):
                val = chat.get(key)
                if val is not None and val != my_id:
                    other_id = val
                    break

        # 3. Fallback: messages table mein samne wale sender ko dhoondein
        if other_id is None and "messages" in tables:
            mcols = cols_of("messages")
            scol = next((x for x in ("sender_id", "user_id", "from_user_id") if x in mcols), None)
            if scol and "chat_id" in mcols:
                r = cur.execute(
                    f"SELECT {scol} FROM messages WHERE chat_id = ? AND {scol} != ? ORDER BY id DESC LIMIT 1",
                    (chat_id, my_id or -1),
                ).fetchone()
                if r:
                    other_id = r[0]

        other_user = None
        if "users" in tables:
            u_row = None
            if other_id is not None:
                u_row = cur.execute("SELECT * FROM users WHERE id = ?", (other_id,)).fetchone()
            # 4. Fallback: chat title/name se user match karein
            if not u_row and chat:
                title_guess = (chat.get("title") or chat.get("name") or "").strip().lstrip("@")
                ucols = cols_of("users")
                if title_guess:
                    for col in ("username", "display_name", "name", "full_name"):
                        if col in ucols:
                            u_row = cur.execute(
                                f"SELECT * FROM users WHERE lower({col}) = lower(?) LIMIT 1",
                                (title_guess,),
                            ).fetchone()
                            if u_row:
                                break
            if u_row:
                u = dict(u_row)
                is_bot_u = bool(u.get("is_bot", 0))
                pf = get_privacy_flags_for_viewer(conn, u.get("id"), user["id"], is_bot=is_bot_u)
                blocked_me_u = bool(
                    conn.execute(
                        "SELECT 1 FROM blocked_users WHERE blocker_id = ? AND blocked_id = ?",
                        (u.get("id"), user["id"]),
                    ).fetchone()
                )
                is_on_u = ws_manager.is_online(u.get("id")) if (pf["lastSeen"] and not blocked_me_u) else False
                if blocked_me_u:
                    ls_txt = "last seen a long time ago"
                elif is_bot_u:
                    ls_txt = "bot"
                elif not pf["lastSeen"]:
                    ls_txt = "last seen recently"
                else:
                    ls_txt = "online" if is_on_u else (u.get("last_seen") or u.get("status") or "last seen recently")
                vis_av = (u.get("avatar_url") or u.get("avatar") or "") if (pf["profilePhoto"] and not blocked_me_u) else ""
                other_user = {
                    "id": u.get("id"),
                    "name": u.get("display_name") or u.get("name") or u.get("full_name") or u.get("username") or "User",
                    "username": u.get("username") or "",
                    "phone": (u.get("phone") or "") if (pf["phone"] and not blocked_me_u) else "",
                    "bio": (u.get("bio") or u.get("about") or "") if (pf["bio"] and not blocked_me_u) else "",
                    "avatar": vis_av,
                    "avatarUrl": vis_av,
                    "online": is_on_u,
                    "last_seen": ls_txt,
                    "lastSeen": ls_txt,
                    "birthday": (u.get("birthday") or "") if (pf["birthday"] and not blocked_me_u) else "",
                    "personalChannelId": u.get("personal_channel_id") if not blocked_me_u else None,
                    "personalChannelTitle": (u.get("personal_channel_title") or "") if not blocked_me_u else "",
                    "is_bot": is_bot_u,
                }

        return {
            "ok": True,
            "chat": {
                "id": chat.get("id", chat_id),
                "type": chat.get("type") or chat.get("chat_type") or "private",
                "title": chat.get("title") or chat.get("name") or (other_user["name"] if other_user else "Chat"),
                "avatar": chat.get("avatar_url") or chat.get("avatar") or (other_user["avatar"] if other_user else ""),
                "description": chat.get("description") or chat.get("bio") or "",
                "member_count": member_count or 2,
            },
            "user": other_user,
        }
    except Exception as exc:
        return {
            "ok": False,
            "error": str(exc),
            "chat": {"id": chat_id, "type": "private", "title": "User", "avatar": "", "description": "", "member_count": 2},
            "user": None,
        }
    finally:
        conn.close()


# ==================== REALISTIC CHANNEL MANAGEMENT & COMMENTS ====================
class ChannelProfileUpdate(BaseModel):
    title: Optional[str] = None
    username: Optional[str] = None
    description: Optional[str] = None
    avatarUrl: Optional[str] = None
    commentsEnabled: Optional[bool] = None
    signMessages: Optional[bool] = None

    isPublic: Optional[bool] = None
    protectContent: Optional[bool] = None
    reactionsEnabled: Optional[bool] = None
    slowModeSeconds: Optional[int] = None
    permissions: Optional[dict] = None

class MemberRoleUpdate(BaseModel):
    role: str


class ChannelCommentCreate(BaseModel):
    text: str


@router.put("/chats/{chat_id}/profile")
async def update_channel_profile(
    chat_id: int,
    body: ChannelProfileUpdate,
    user: dict = Depends(get_current_user),
):
    conn = get_conn()
    try:
        mem = ensure_member(conn, chat_id, user["id"])
        chat = conn.execute("SELECT * FROM chats WHERE id = ?", (chat_id,)).fetchone()
        if not chat or chat["type"] not in ("channel", "group"):
            raise HTTPException(status_code=404, detail="Channel or group not found")
        if mem["role"] not in ("owner", "admin"):
            raise HTTPException(status_code=403, detail="Only admins can edit channel settings")

        new_title = body.title.strip()[:80] if body.title is not None else chat["title"]
        if not new_title:
            raise HTTPException(status_code=400, detail="Channel name cannot be empty")

        new_desc = body.description.strip()[:250] if body.description is not None else (chat["description"] or "")
        new_avatar = body.avatarUrl.strip() if body.avatarUrl is not None else (chat["avatar_url"] if "avatar_url" in chat.keys() else "")

        new_uname = chat["username"]
        if body.username is not None:
            cleaned = re.sub(r"[^a-zA-Z0-9_]", "", body.username.strip().lstrip("@"))
            new_uname = cleaned if cleaned else None
            if new_uname:
                taken = conn.execute(
                    "SELECT id FROM chats WHERE LOWER(username) = LOWER(?) AND id != ?",
                    (new_uname, chat_id),
                ).fetchone()
                if taken:
                    raise HTTPException(status_code=409, detail="Channel @username is already taken")

        c_en = (
            (1 if body.commentsEnabled else 0)
            if body.commentsEnabled is not None
            else (int(chat["comments_enabled"]) if "comments_enabled" in chat.keys() and chat["comments_enabled"] is not None else 1)
        )
        s_msg = (
            (1 if body.signMessages else 0)
            if body.signMessages is not None
            else (int(chat["sign_messages"]) if "sign_messages" in chat.keys() and chat["sign_messages"] is not None else 0)
        )

        is_pub = (
            (1 if body.isPublic else 0)
            if body.isPublic is not None
            else (int(chat["is_public"]) if "is_public" in chat.keys() and chat["is_public"] is not None else (1 if new_uname else 0))
        )
        if not is_pub:
            new_uname = None
        p_cnt = (
            (1 if body.protectContent else 0)
            if body.protectContent is not None
            else (int(chat["protect_content"]) if "protect_content" in chat.keys() and chat["protect_content"] is not None else 0)
        )
        r_en = (
            (1 if body.reactionsEnabled else 0)
            if body.reactionsEnabled is not None
            else (int(chat["reactions_enabled"]) if "reactions_enabled" in chat.keys() and chat["reactions_enabled"] is not None else 1)
        )
        inv_code = (chat["invite_code"] if "invite_code" in chat.keys() and chat["invite_code"] else _gen_channel_invite_code())
        conn.execute(
            """
            UPDATE chats
            SET title = ?, username = ?, description = ?, avatar_url = ?, comments_enabled = ?,
                sign_messages = ?, is_public = ?, protect_content = ?, reactions_enabled = ?, invite_code = ?,
                slow_mode_seconds = ?, permissions_json = ?
            WHERE id = ?
            """,
            (
                new_title, new_uname, new_desc, new_avatar, c_en, s_msg, is_pub, p_cnt, r_en, inv_code,
                max(0, min(3600, int(body.slowModeSeconds))) if body.slowModeSeconds is not None else (int(chat["slow_mode_seconds"]) if "slow_mode_seconds" in chat.keys() and chat["slow_mode_seconds"] is not None else 0),
                json.dumps(body.permissions) if isinstance(body.permissions, dict) else (chat["permissions_json"] if "permissions_json" in chat.keys() and chat["permissions_json"] else json.dumps({"sendMessages": True, "sendMedia": True, "addMembers": True})),
                chat_id,
            ),
        )
        conn.commit()
        updated = serialize_chat_for_user(conn, chat_id, user["id"])
    finally:
        conn.close()

    await ws_manager.broadcast_to_chat(chat_id, {"type": "chat_updated", "chatId": chat_id})
    return {"ok": True, "chat": updated}


@router.put("/chats/{chat_id}/members/{target_user_id}/role")
async def update_member_role(
    chat_id: int,
    target_user_id: int,
    body: MemberRoleUpdate,
    user: dict = Depends(get_current_user),
):
    role = (body.role or "").strip().lower()
    if role not in ("admin", "member"):
        raise HTTPException(status_code=400, detail="Role must be admin or member")
    conn = get_conn()
    try:
        mem = ensure_member(conn, chat_id, user["id"])
        if mem["role"] != "owner":
            raise HTTPException(status_code=403, detail="Only the channel owner can manage admins")
        if target_user_id == user["id"]:
            raise HTTPException(status_code=400, detail="Cannot change owner role")
        conn.execute(
            "UPDATE chat_members SET role = ? WHERE chat_id = ? AND user_id = ?",
            (role, chat_id, target_user_id),
        )
        conn.commit()
        updated = serialize_chat_for_user(conn, chat_id, user["id"])
    finally:
        conn.close()

    await ws_manager.broadcast_to_chat(chat_id, {"type": "chat_updated", "chatId": chat_id})
    return {"ok": True, "chat": updated}


@router.delete("/chats/{chat_id}/members/{target_user_id}")
async def remove_chat_member(
    chat_id: int,
    target_user_id: int,
    user: dict = Depends(get_current_user),
):
    conn = get_conn()
    try:
        mem = ensure_member(conn, chat_id, user["id"])
        if mem["role"] not in ("owner", "admin"):
            raise HTTPException(status_code=403, detail="Only admins can remove subscribers")
        target_mem = conn.execute(
            "SELECT role FROM chat_members WHERE chat_id = ? AND user_id = ?",
            (chat_id, target_user_id),
        ).fetchone()
        if not target_mem:
            raise HTTPException(status_code=404, detail="Member not found")
        if target_mem["role"] == "owner":
            raise HTTPException(status_code=403, detail="Cannot remove the channel owner")
        if target_mem["role"] == "admin" and mem["role"] != "owner":
            raise HTTPException(status_code=403, detail="Only owner can remove another admin")

        conn.execute("DELETE FROM chat_members WHERE chat_id = ? AND user_id = ?", (chat_id, target_user_id))
        try:
            conn.execute(
                "INSERT INTO channel_events (chat_id, user_id, event_type, source, created_at) VALUES (?, ?, 'leave', 'removed', ?)",
                (chat_id, target_user_id, int(time.time())),
            )
        except Exception:
            pass
        conn.commit()
        updated = serialize_chat_for_user(conn, chat_id, user["id"])
    finally:
        conn.close()

    await ws_manager.broadcast_to_chat(chat_id, {"type": "chat_updated", "chatId": chat_id})
    return {"ok": True, "chat": updated}


@router.get("/chats/{chat_id}/messages/{msg_id}/comments")
def list_channel_comments(chat_id: int, msg_id: int, user: dict = Depends(get_current_user)):
    conn = get_conn()
    try:
        mem = ensure_member(conn, chat_id, user["id"])
        is_admin = mem["role"] in ("owner", "admin")
        rows = conn.execute(
            """
            SELECT cc.*, u.name, u.username, u.avatar_color, u.avatar_url
            FROM channel_comments cc
            JOIN users u ON u.id = cc.user_id
            WHERE cc.chat_id = ? AND cc.message_id = ?
            ORDER BY cc.id ASC
            """,
            (chat_id, msg_id),
        ).fetchall()
        comments = [
            {
                "id": r["id"],
                "userId": r["user_id"],
                "name": r["name"],
                "username": ("@" + r["username"]) if r["username"] else "",
                "initials": make_initials(r["name"]),
                "avatarColor": r["avatar_color"],
                "avatarUrl": r["avatar_url"] or "",
                "text": r["text"],
                "time": fmt_time(r["created_at"]),
                "timestamp": r["created_at"] * 1000,
                "canDelete": bool(is_admin or r["user_id"] == user["id"]),
            }
            for r in rows
        ]
        return {"ok": True, "comments": comments}
    finally:
        conn.close()


@router.post("/chats/{chat_id}/messages/{msg_id}/comments")
async def add_channel_comment(
    chat_id: int,
    msg_id: int,
    body: ChannelCommentCreate,
    user: dict = Depends(get_current_user),
):
    text = (body.text or "").strip()[:1000]
    if not text:
        raise HTTPException(status_code=400, detail="Comment cannot be empty")
    now = int(time.time())
    conn = get_conn()
    try:
        mem = ensure_member(conn, chat_id, user["id"])
        chat = conn.execute("SELECT * FROM chats WHERE id = ?", (chat_id,)).fetchone()
        if not chat:
            raise HTTPException(status_code=404, detail="Chat not found")
        ckeys = set(chat.keys())
        if "comments_enabled" in ckeys and chat["comments_enabled"] == 0:
            raise HTTPException(status_code=403, detail="Comments are disabled for this channel")
        # TC_DISCUSSION_MEMBERS_ONLY_V142
        if (
            "discussion_members_only" in ckeys and chat["discussion_members_only"] == 1
            and "discussion_chat_id" in ckeys and int(chat["discussion_chat_id"] or 0) > 0
            and mem["role"] not in ("owner", "admin")
        ):
            in_grp = conn.execute(
                "SELECT 1 FROM chat_members WHERE chat_id = ? AND user_id = ?",
                (int(chat["discussion_chat_id"]), user["id"]),
            ).fetchone()
            if not in_grp:
                raise HTTPException(status_code=403, detail="Join the discussion group before leaving a comment")

        cur = conn.cursor()
        cur.execute(
            "INSERT INTO channel_comments (chat_id, message_id, user_id, text, created_at) VALUES (?, ?, ?, ?, ?)",
            (chat_id, msg_id, user["id"], text, now),
        )
        cid = cur.lastrowid
        cnt = conn.execute("SELECT COUNT(*) FROM channel_comments WHERE message_id = ?", (msg_id,)).fetchone()[0]
        u = conn.execute("SELECT name, username, avatar_color, avatar_url FROM users WHERE id = ?", (user["id"],)).fetchone()
        conn.commit()
        comment = {
            "id": cid,
            "userId": user["id"],
            "name": u["name"] if u else user.get("name", "User"),
            "username": ("@" + u["username"]) if (u and u["username"]) else "",
            "initials": make_initials(u["name"] if u else "U"),
            "avatarColor": u["avatar_color"] if u else "#3390ec",
            "avatarUrl": (u["avatar_url"] or "") if u else "",
            "text": text,
            "time": fmt_time(now),
            "timestamp": now * 1000,
            "canDelete": True,
        }
    finally:
        conn.close()

    await ws_manager.broadcast_to_chat(
        chat_id, {"type": "channel_comment", "chatId": chat_id, "msgId": msg_id, "commentsCount": int(cnt)}
    )
    return {"ok": True, "comment": comment, "commentsCount": int(cnt)}


@router.delete("/chats/{chat_id}/messages/{msg_id}/comments/{comment_id}")
async def delete_channel_comment(
    chat_id: int,
    msg_id: int,
    comment_id: int,
    user: dict = Depends(get_current_user),
):
    conn = get_conn()
    try:
        mem = ensure_member(conn, chat_id, user["id"])
        row = conn.execute(
            "SELECT user_id FROM channel_comments WHERE id = ? AND chat_id = ? AND message_id = ?",
            (comment_id, chat_id, msg_id),
        ).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Comment not found")
        if row["user_id"] != user["id"] and mem["role"] not in ("owner", "admin"):
            raise HTTPException(status_code=403, detail="Not allowed to delete this comment")
        conn.execute("DELETE FROM channel_comments WHERE id = ?", (comment_id,))
        cnt = conn.execute("SELECT COUNT(*) FROM channel_comments WHERE message_id = ?", (msg_id,)).fetchone()[0]
        conn.commit()
    finally:
        conn.close()

    await ws_manager.broadcast_to_chat(
        chat_id, {"type": "channel_comment", "chatId": chat_id, "msgId": msg_id, "commentsCount": int(cnt)}
    )
    return {"ok": True, "commentsCount": int(cnt)}


@router.post("/chats/{chat_id}/messages/{msg_id}/view-timed")
async def view_timed_message(chat_id: int, msg_id: int, user: dict = Depends(get_current_user)):
    conn = get_conn()
    started_now = False
    try:
        ensure_member(conn, chat_id, user["id"])
        chat = conn.execute("SELECT type FROM chats WHERE id = ?", (chat_id,)).fetchone()
        row = conn.execute(
            "SELECT * FROM messages WHERE id = ? AND chat_id = ?",
            (msg_id, chat_id),
        ).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Message expired or not found")

        now = int(time.time())
        ttl_sec = int(row["ttl_seconds"]) if ("ttl_seconds" in row.keys() and row["ttl_seconds"]) else 0
        exp_at = row["expires_at"] if "expires_at" in row.keys() else None

        if exp_at and exp_at <= now:
            raise HTTPException(status_code=404, detail="Message already expired")

        chat_type = chat["type"] if chat else "personal"
        if ttl_sec > 0 and not exp_at and (row["sender_id"] != user["id"] or chat_type == "saved"):
            exp_at = now + ttl_sec
            conn.execute(
                "UPDATE messages SET expires_at = ? WHERE id = ? AND expires_at IS NULL",
                (exp_at, msg_id),
            )
            conn.commit()
            started_now = True
            row = conn.execute("SELECT * FROM messages WHERE id = ?", (msg_id,)).fetchone()

        msg_viewer = serialize_message(conn, row, user["id"])
        msg_others = serialize_message(conn, row, None)
    finally:
        conn.close()

    if started_now:
        await ws_manager.broadcast_to_chat(
            chat_id,
            {"type": "message_updated", "chatId": chat_id, "message": msg_others},
            exclude_user_id=user["id"],
        )
        await ws_manager.send_to_user(
            user["id"],
            {"type": "message_updated", "chatId": chat_id, "message": msg_viewer},
        )

    return {
        "ok": True,
        "started": started_now,
        "message": msg_viewer,
        "expiresAt": msg_viewer.get("expiresAt"),
        "ttlSeconds": msg_viewer.get("ttlSeconds"),
    }


# ==================== SYSTEMIC TELEGRAM CHANNEL ROUTES ====================

@router.get("/chats/invite/{code}")
def preview_channel_by_invite(code: str, user: dict = Depends(get_current_user)):
    clean = (code or "").strip().lstrip("@")
    if not clean:
        raise HTTPException(status_code=400, detail="Invalid invite code")
    conn = get_conn()
    try:
        chat = conn.execute(
            """
            SELECT * FROM chats
            WHERE type IN ('channel', 'group')
              AND (LOWER(invite_code) = LOWER(?) OR LOWER(username) = LOWER(?))
            LIMIT 1
            """,
            (clean, clean),
        ).fetchone()
        if not chat:
            raise HTTPException(status_code=404, detail="Channel or invite link not found")
        cid = chat["id"]
        sub_cnt = conn.execute("SELECT COUNT(*) FROM chat_members WHERE chat_id = ?", (cid,)).fetchone()[0]
        mem = conn.execute(
            "SELECT role FROM chat_members WHERE chat_id = ? AND user_id = ?",
            (cid, user["id"]),
        ).fetchone()
        posts = conn.execute(
            """
            SELECT m.id, m.text, m.attachment_json, m.created_at,
                   (SELECT COUNT(*) FROM message_views mv WHERE mv.message_id = m.id) AS views_cnt,
                   (SELECT COUNT(*) FROM channel_comments cc WHERE cc.message_id = m.id) AS comments_cnt
            FROM messages m
            WHERE m.chat_id = ?
            ORDER BY m.created_at DESC
            LIMIT 5
            """,
            (cid,),
        ).fetchall()
        preview_posts = []
        for p in reversed(posts):
            txt = (p["text"] or "").strip()
            if not txt and p["attachment_json"]:
                txt = "[Media Post]"
            preview_posts.append({
                "id": p["id"],
                "text": txt[:260],
                "viewsCount": int(p["views_cnt"] or 0),
                "commentsCount": int(p["comments_cnt"] or 0),
                "createdAt": p["created_at"],
            })
        return {
            "ok": True,
            "channel": {
                "id": cid,
                "name": chat["title"] or "Channel",
                "username": f"@{chat['username']}" if chat["username"] else "",
                "description": chat["description"] or "",
                "avatarUrl": chat["avatar_url"] if "avatar_url" in chat.keys() and chat["avatar_url"] else "",
                "avatarColor": chat["avatar_color"] or "linear-gradient(135deg, #3390ec, #5865f2)",
                "isPublic": bool(chat["is_public"]) if "is_public" in chat.keys() and chat["is_public"] is not None else bool(chat["username"]),
                "subscribersCount": int(sub_cnt),
                "isMember": bool(mem),
                "myRole": mem["role"] if mem else None,
            },
            "previewPosts": preview_posts,
        }
    finally:
        conn.close()


@router.post("/chats/invite/{code}/join")
async def join_channel_by_invite(code: str, user: dict = Depends(get_current_user)):
    clean = (code or "").strip().lstrip("@")
    conn = get_conn()
    try:
        chat = conn.execute(
            """
            SELECT * FROM chats
            WHERE type IN ('channel', 'group')
              AND (LOWER(invite_code) = LOWER(?) OR LOWER(username) = LOWER(?))
            LIMIT 1
            """,
            (clean, clean),
        ).fetchone()
        if not chat:
            raise HTTPException(status_code=404, detail="Invite link expired or invalid")
        cid = chat["id"]
        already = conn.execute("SELECT 1 FROM chat_members WHERE chat_id = ? AND user_id = ?", (cid, user["id"])).fetchone()
        now_ts = int(time.time())
        conn.execute(
            "INSERT OR IGNORE INTO chat_members (chat_id, user_id, role, joined_at) VALUES (?, ?, 'member', ?)",
            (cid, user["id"], now_ts),
        )
        welcome_payload = None
        if not already and chat["type"] == "channel":
            src_kind = "url" if (chat["username"] and chat["username"].lower() == clean.lower()) else "invite"
            try:
                conn.execute(
                    "INSERT INTO channel_events (chat_id, user_id, event_type, source, created_at) VALUES (?, ?, 'join', ?, ?)",
                    (cid, user["id"], src_kind, now_ts),
                )
            except Exception:
                pass
            ck = set(chat.keys())
            w_txt = (chat["welcome_message"] or "").strip() if "welcome_message" in ck else ""
            w_att = safe_json(chat["welcome_attachment_json"], None) if "welcome_attachment_json" in ck and chat["welcome_attachment_json"] else None
            if w_txt or (isinstance(w_att, dict) and w_att.get("src")):
                welcome_payload = {"channelId": cid, "channelTitle": chat["title"] or "Channel", "text": w_txt, "attachment": w_att}
        conn.commit()
        serialized = serialize_chat_for_user(conn, cid, user["id"])
    finally:
        conn.close()
    await ws_manager.broadcast_to_chat(cid, {"type": "chat_updated", "chatId": cid})
    return {"ok": True, "chat": serialized, "welcome": welcome_payload}


@router.post("/chats/{chat_id}/invite/revoke")
async def revoke_channel_invite(chat_id: int, user: dict = Depends(get_current_user)):
    conn = get_conn()
    try:
        mem = ensure_member(conn, chat_id, user["id"])
        if mem["role"] not in ("owner", "admin"):
            raise HTTPException(status_code=403, detail="Only admins can revoke invite links")
        new_code = _gen_channel_invite_code()
        conn.execute("UPDATE chats SET invite_code = ? WHERE id = ?", (new_code, chat_id))
        conn.commit()
    finally:
        conn.close()
    await ws_manager.broadcast_to_chat(chat_id, {"type": "chat_updated", "chatId": chat_id})
    return {"ok": True, "inviteCode": new_code}


@router.post("/chats/{chat_id}/leave")
async def leave_channel_or_group(chat_id: int, user: dict = Depends(get_current_user)):
    conn = get_conn()
    try:
        mem = ensure_member(conn, chat_id, user["id"])
        chat = conn.execute("SELECT type FROM chats WHERE id = ?", (chat_id,)).fetchone()
        if not chat or chat["type"] not in ("channel", "group"):
            raise HTTPException(status_code=400, detail="Not a channel or group")
        if mem["role"] == "owner":
            other_admin = conn.execute(
                "SELECT user_id FROM chat_members WHERE chat_id = ? AND user_id != ? AND role = 'admin' LIMIT 1",
                (chat_id, user["id"]),
            ).fetchone()
            if other_admin:
                conn.execute(
                    "UPDATE chat_members SET role = 'owner' WHERE chat_id = ? AND user_id = ?",
                    (chat_id, other_admin["user_id"]),
                )
            else:
                raise HTTPException(
                    status_code=400,
                    detail="Channel owner must promote an admin or delete the channel instead of leaving",
                )
        conn.execute("DELETE FROM chat_members WHERE chat_id = ? AND user_id = ?", (chat_id, user["id"]))
        if chat["type"] == "channel":
            try:
                conn.execute(
                    "INSERT INTO channel_events (chat_id, user_id, event_type, source, created_at) VALUES (?, ?, 'leave', 'left', ?)",
                    (chat_id, user["id"], int(time.time())),
                )
            except Exception:
                pass
        conn.commit()
    finally:
        conn.close()
    await ws_manager.broadcast_to_chat(chat_id, {"type": "chat_updated", "chatId": chat_id})
    return {"ok": True}


@router.get("/chats/{chat_id}/stats")
def get_channel_stats(chat_id: int, user: dict = Depends(get_current_user)):
    conn = get_conn()
    try:
        mem = ensure_member(conn, chat_id, user["id"])
        chat = conn.execute("SELECT * FROM chats WHERE id = ? AND type = 'channel'", (chat_id,)).fetchone()
        if not chat:
            raise HTTPException(status_code=404, detail="Channel not found")
        if mem["role"] not in ("owner", "admin"):
            raise HTTPException(status_code=403, detail="Only channel admins can view statistics")

        now = int(time.time())
        week_ago = now - 7 * 86400

        subs = conn.execute("SELECT COUNT(*) FROM chat_members WHERE chat_id = ?", (chat_id,)).fetchone()[0]
        admins = conn.execute(
            "SELECT COUNT(*) FROM chat_members WHERE chat_id = ? AND role IN ('owner', 'admin')",
            (chat_id,),
        ).fetchone()[0]
        new_subs_7d = conn.execute(
            "SELECT COUNT(*) FROM chat_members WHERE chat_id = ? AND joined_at >= ?",
            (chat_id, week_ago),
        ).fetchone()[0]
        total_posts = conn.execute("SELECT COUNT(*) FROM messages WHERE chat_id = ?", (chat_id,)).fetchone()[0]
        posts_7d = conn.execute(
            "SELECT COUNT(*) FROM messages WHERE chat_id = ? AND created_at >= ?",
            (chat_id, week_ago),
        ).fetchone()[0]
        total_views = conn.execute(
            """
            SELECT COUNT(*) FROM message_views mv
            JOIN messages m ON m.id = mv.message_id
            WHERE m.chat_id = ?
            """,
            (chat_id,),
        ).fetchone()[0]
        views_7d = conn.execute(
            """
            SELECT COUNT(*) FROM message_views mv
            JOIN messages m ON m.id = mv.message_id
            WHERE m.chat_id = ? AND mv.viewed_at >= ?
            """,
            (chat_id, week_ago),
        ).fetchone()[0]
        total_comments = conn.execute(
            "SELECT COUNT(*) FROM channel_comments WHERE chat_id = ?",
            (chat_id,),
        ).fetchone()[0]

        avg_views = round(total_views / total_posts, 1) if total_posts > 0 else 0
        engagement = round(((total_views + total_comments * 3) / max(1, subs * max(1, total_posts))) * 100, 1)

        # 7-day views bar series
        daily = []
        for d in range(6, -1, -1):
            day_end = now - d * 86400
            day_start = day_end - 86400
            v_cnt = conn.execute(
                """
                SELECT COUNT(*) FROM message_views mv
                JOIN messages m ON m.id = mv.message_id
                WHERE m.chat_id = ? AND mv.viewed_at >= ? AND mv.viewed_at < ?
                """,
                (chat_id, day_start, day_end),
            ).fetchone()[0]
            daily.append({"ts": day_start, "views": int(v_cnt)})

        recent_rows = conn.execute(
            """
            SELECT m.id, m.text, m.attachment_json, m.reactions_json, m.created_at,
                   (SELECT COUNT(*) FROM message_views mv WHERE mv.message_id = m.id) AS views_cnt,
                   (SELECT COUNT(*) FROM channel_comments cc WHERE cc.message_id = m.id) AS comments_cnt
            FROM messages m
            WHERE m.chat_id = ?
            ORDER BY m.created_at DESC
            LIMIT 8
            """,
            (chat_id,),
        ).fetchall()

        recent_posts = []
        for r in recent_rows:
            react_cnt = 0
            try:
                rj = json.loads(r["reactions_json"] or "{}")
                react_cnt = sum(len(v) if isinstance(v, list) else int(v or 0) for v in rj.values())
            except Exception:
                pass
            snippet = (r["text"] or "").strip() or ("[Media Post]" if r["attachment_json"] else "Post")
            recent_posts.append({
                "id": r["id"],
                "snippet": snippet[:70],
                "views": int(r["views_cnt"] or 0),
                "comments": int(r["comments_cnt"] or 0),
                "reactions": react_cnt,
                "createdAt": r["created_at"],
            })

        return {
            "ok": True,
            "stats": {
                "subscribers": int(subs),
                "admins": int(admins),
                "newSubscribers7d": int(new_subs_7d),
                "totalPosts": int(total_posts),
                "posts7d": int(posts_7d),
                "totalViews": int(total_views),
                "views7d": int(views_7d),
                "totalComments": int(total_comments),
                "avgViewsPerPost": avg_views,
                "engagementRate": min(100.0, engagement),
                "dailyViews": daily,
                "recentPosts": recent_posts,
            },
        }
    finally:
        conn.close()


# ==================== TC_NATIVE_CHANNEL_API_V134 ====================
class ChannelAutoDeleteReq(BaseModel):
    seconds: int = 0


def _fmt_auto_delete_label(sec: int) -> str:
    if sec <= 0:
        return "Off"
    if sec == 86400:
        return "1 day"
    if sec == 604800:
        return "1 week"
    if sec == 2592000:
        return "1 month"
    if sec < 3600:
        return f"{max(1, sec // 60)} minutes"
    if sec < 86400:
        h = max(1, sec // 3600)
        return f"{h} hour" if h == 1 else f"{h} hours"
    d = max(1, sec // 86400)
    return f"{d} day" if d == 1 else f"{d} days"


@router.get("/chats/{chat_id}/channel-details")
def get_channel_details(chat_id: int, user: dict = Depends(get_current_user)):
    conn = get_conn()
    try:
        chat = conn.execute("SELECT * FROM chats WHERE id = ?", (chat_id,)).fetchone()
        if not chat:
            raise HTTPException(status_code=404, detail="Channel not found")
        mem = conn.execute(
            "SELECT * FROM chat_members WHERE chat_id = ? AND user_id = ?",
            (chat_id, user["id"]),
        ).fetchone()
        if not mem:
            _ck = set(chat.keys())
            _pub = bool(chat["is_public"]) if ("is_public" in _ck and chat["is_public"] is not None) else bool(chat["username"])
            if not (chat["type"] == "channel" and _pub):
                raise HTTPException(status_code=403, detail="You are not a member of this channel")
            mem = {"role": "visitor", "muted": 0}
        ckeys = set(chat.keys())

        # Detect saved contacts for grouping "Contacts in this channel"
        contact_ids = set()
        for tbl in ("contacts", "user_contacts"):
            try:
                crows = conn.execute(f"SELECT contact_user_id FROM {tbl} WHERE user_id = ?", (user["id"],)).fetchall()
                for cr in crows:
                    contact_ids.add(cr[0])
            except Exception:
                pass

        # Fetch members with join time and online status
        cm_cols = {r[1] for r in conn.execute("PRAGMA table_info(chat_members)").fetchall()}
        j_col = "cm.joined_at" if "joined_at" in cm_cols else "0"
        u_cols = {r[1] for r in conn.execute("PRAGMA table_info(users)").fetchall()}
        ls_col = "u.last_seen" if "last_seen" in u_cols else "0"
        av_col = "u.avatar_url" if "avatar_url" in u_cols else "''"

        mrows = conn.execute(
            f"""
            SELECT u.id, u.name, u.username, u.avatar_color, {av_col} AS avatar_url,
                   {ls_col} AS last_seen, cm.role, {j_col} AS joined_at
            FROM chat_members cm
            JOIN users u ON u.id = cm.user_id
            WHERE cm.chat_id = ?
            ORDER BY CASE cm.role WHEN 'owner' THEN 0 WHEN 'admin' THEN 1 ELSE 2 END, u.name COLLATE NOCASE ASC
            """,
            (chat_id,),
        ).fetchall()

        online_ids = set(ws_manager.active.keys())
        members = []
        admin_cnt = 0
        for r in mrows:
            role = r["role"] or "member"
            if role in ("owner", "admin"):
                admin_cnt += 1
            jts = int(r["joined_at"] or 0) or int(chat["created_at"] or 0)
            members.append({
                "id": r["id"],
                "name": r["name"] or "User",
                "username": ("@" + r["username"]) if r["username"] else "",
                "initials": make_initials(r["name"] or "U"),
                "avatarColor": r["avatar_color"] or "#3390ec",
                "avatarUrl": r["avatar_url"] or "",
                "role": role,
                "online": r["id"] in online_ids,
                "isContact": r["id"] in contact_ids,
                "joinedAt": jts * 1000 if jts else 0,
                "lastSeen": int(r["last_seen"] or 0) * 1000,
            })

        # Shared Media (latest 60 photos/videos in channel)
        media_rows = conn.execute(
            "SELECT id, attachment_json, created_at FROM messages WHERE chat_id = ? AND attachment_json IS NOT NULL ORDER BY id DESC LIMIT 90",
            (chat_id,),
        ).fetchall()
        shared_media = []
        for mr in media_rows:
            att = safe_json(mr["attachment_json"], None)
            if isinstance(att, dict) and att.get("type") in ("photo", "video") and att.get("src"):
                shared_media.append({
                    "id": mr["id"],
                    "type": att.get("type"),
                    "src": att.get("src"),
                    "createdAt": (mr["created_at"] or 0) * 1000,
                })
                if len(shared_media) >= 60:
                    break

        return {
            "ok": True,
            "channel": {
                "id": chat["id"],
                "type": chat["type"],
                "title": chat["title"] or "",
                "username": chat["username"] or "",
                "description": chat["description"] or "",
                "avatarUrl": chat["avatar_url"] if "avatar_url" in ckeys and chat["avatar_url"] else "",
                "avatarColor": chat["avatar_color"] or "#5fa8d3",
                "initials": make_initials(chat["title"] or "CH"),
                "isPublic": bool(chat["is_public"]) if "is_public" in ckeys and chat["is_public"] is not None else True,
                "inviteCode": chat["invite_code"] if "invite_code" in ckeys and chat["invite_code"] else "",
                "commentsEnabled": bool(chat["comments_enabled"]) if "comments_enabled" in ckeys and chat["comments_enabled"] is not None else True,
                "signMessages": bool(chat["sign_messages"]) if "sign_messages" in ckeys and chat["sign_messages"] is not None else False,
                "protectContent": bool(chat["protect_content"]) if "protect_content" in ckeys and chat["protect_content"] is not None else False,
                "reactionsEnabled": bool(chat["reactions_enabled"]) if "reactions_enabled" in ckeys and chat["reactions_enabled"] is not None else True,
                "autoDeleteSeconds": int(chat["auto_delete_seconds"]) if "auto_delete_seconds" in ckeys and chat["auto_delete_seconds"] else 0,
                "welcomeMessage": chat["welcome_message"] if "welcome_message" in ckeys and chat["welcome_message"] else "",
                "role": mem["role"],
                "muted": bool(mem["muted"]) if (mem and "muted" in mem.keys()) else False,
                "subscriberCount": len(members),
                "welcomeAttachment": safe_json(chat["welcome_attachment_json"], None) if "welcome_attachment_json" in ckeys and chat["welcome_attachment_json"] else None,
                "allowedReactions": safe_json(chat["allowed_reactions_json"], None) if "allowed_reactions_json" in ckeys and chat["allowed_reactions_json"] else None,
                "maxReactions": int(chat["max_reactions"]) if "max_reactions" in ckeys and chat["max_reactions"] else 11,
                "paidReactionsEnabled": bool(chat["paid_reactions_enabled"]) if "paid_reactions_enabled" in ckeys and chat["paid_reactions_enabled"] else False,
                "discussionChatId": int(chat["discussion_chat_id"]) if "discussion_chat_id" in ckeys and chat["discussion_chat_id"] else 0,
                "discussionMembersOnly": bool(chat["discussion_members_only"]) if "discussion_members_only" in ckeys and chat["discussion_members_only"] else False,
                "adminCount": admin_cnt,
            },
            "members": members,
            "sharedMedia": shared_media,
        }
    finally:
        conn.close()


@router.post("/chats/{chat_id}/auto-delete")
async def set_channel_auto_delete(
    chat_id: int,
    body: ChannelAutoDeleteReq,
    user: dict = Depends(get_current_user),
):
    sec = max(0, min(31536000, int(body.seconds or 0)))
    now = int(time.time())
    conn = get_conn()
    try:
        mem = ensure_member(conn, chat_id, user["id"])
        if mem["role"] not in ("owner", "admin"):
            raise HTTPException(status_code=403, detail="Only admins can change Auto-Delete settings")
        conn.execute("UPDATE chats SET auto_delete_seconds = ? WHERE id = ?", (sec, chat_id))

        if sec > 0:
            svc_text = f"Messages in this channel will be automatically deleted after {_fmt_auto_delete_label(sec)}"
        else:
            svc_text = "Messages in this channel will no longer be automatically deleted"

        cur = conn.cursor()
        cur.execute(
            """
            INSERT INTO messages (chat_id, sender_id, text, attachment_json, status, silent, created_at)
            VALUES (?, ?, ?, ?, 'sent', 1, ?)
            """,
            (chat_id, user["id"], svc_text, json.dumps({"type": "service", "action": "auto_delete", "seconds": sec}), now),
        )
        msg_id = cur.lastrowid
        conn.commit()
        row = conn.execute("SELECT * FROM messages WHERE id = ?", (msg_id,)).fetchone()
        serialized = serialize_message(conn, row, user["id"])
    finally:
        conn.close()

    await ws_manager.broadcast_to_chat(chat_id, {"type": "new_message", "chatId": chat_id, "message": serialized})
    await ws_manager.broadcast_to_chat(chat_id, {"type": "chat_updated", "chatId": chat_id})
    return {"ok": True, "autoDeleteSeconds": sec, "label": _fmt_auto_delete_label(sec), "message": serialized}


# ==================== TC_CHANNEL_SUBSCREENS_API_V138 ====================
@router.get("/chats/{chat_id}/discussion")
def get_channel_discussion(chat_id: int, user: dict = Depends(get_current_user)):
    conn = get_conn()
    try:
        ensure_member(conn, chat_id, user["id"])
        chat = conn.execute("SELECT * FROM chats WHERE id = ?", (chat_id,)).fetchone()
        if not chat:
            raise HTTPException(status_code=404, detail="Channel not found")
        ckeys = set(chat.keys())
        dcid = int(chat["discussion_chat_id"]) if "discussion_chat_id" in ckeys and chat["discussion_chat_id"] else 0
        members_only = bool(chat["discussion_members_only"]) if "discussion_members_only" in ckeys and chat["discussion_members_only"] else False

        linked_group = None
        if dcid > 0:
            g = conn.execute("SELECT * FROM chats WHERE id = ? AND type = 'group'", (dcid,)).fetchone()
            if g:
                mc = conn.execute("SELECT COUNT(*) FROM chat_members WHERE chat_id = ?", (dcid,)).fetchone()[0]
                gkeys = set(g.keys())
                linked_group = {
                    "id": g["id"],
                    "title": g["title"] or "Discussion Group",
                    "initials": make_initials(g["title"] or "DG"),
                    "avatarColor": g["avatar_color"] or "#ec6b99",
                    "avatarUrl": g["avatar_url"] if "avatar_url" in gkeys and g["avatar_url"] else "",
                    "memberCount": int(mc),
                }

        grows = conn.execute(
            """
            SELECT c.id, c.title, c.avatar_color, c.avatar_url,
                   (SELECT COUNT(*) FROM chat_members WHERE chat_id = c.id) AS mcnt
            FROM chats c
            JOIN chat_members cm ON cm.chat_id = c.id
            WHERE c.type = 'group' AND cm.user_id = ? AND cm.role IN ('owner', 'admin')
            ORDER BY c.id DESC LIMIT 30
            """,
            (user["id"],),
        ).fetchall()
        eligible = [
            {
                "id": r["id"],
                "title": r["title"] or "Group",
                "initials": make_initials(r["title"] or "G"),
                "avatarColor": r["avatar_color"] or "#5fa8d3",
                "avatarUrl": r["avatar_url"] or "",
                "memberCount": int(r["mcnt"] or 0),
            }
            for r in grows
        ]
        return {
            "ok": True,
            "channelTitle": chat["title"] or "Channel",
            "linkedGroup": linked_group,
            "membersOnly": members_only,
            "eligibleGroups": eligible,
        }
    finally:
        conn.close()


@router.post("/chats/{chat_id}/discussion/create")
async def create_and_link_discussion(chat_id: int, user: dict = Depends(get_current_user)):
    now = int(time.time())
    conn = get_conn()
    try:
        mem = ensure_member(conn, chat_id, user["id"])
        if mem["role"] not in ("owner", "admin"):
            raise HTTPException(status_code=403, detail="Only admins can link a discussion group")
        chat = conn.execute("SELECT * FROM chats WHERE id = ?", (chat_id,)).fetchone()
        if not chat:
            raise HTTPException(status_code=404, detail="Channel not found")
        g_title = f"{(chat['title'] or 'Channel').strip()} chat"[:80]
        cur = conn.cursor()
        cur.execute(
            """
            INSERT INTO chats (type, title, description, avatar_color, created_by, created_at)
            VALUES ('group', ?, ?, '#e26a99', ?, ?)
            """,
            (g_title, f"Discussion group for {chat['title']}", user["id"], now),
        )
        gid = cur.lastrowid
        cur.execute(
            "INSERT INTO chat_members (chat_id, user_id, role, joined_at) VALUES (?, ?, 'owner', ?)",
            (gid, user["id"], now),
        )
        conn.execute(
            "UPDATE chats SET discussion_chat_id = ?, comments_enabled = 1 WHERE id = ?",
            (gid, chat_id),
        )
        conn.commit()
    finally:
        conn.close()
    await ws_manager.broadcast_to_chat(chat_id, {"type": "chat_updated", "chatId": chat_id})
    return {"ok": True, "groupId": gid, "title": g_title}


@router.post("/chats/{chat_id}/boost")
async def toggle_channel_boost(chat_id: int, user: dict = Depends(get_current_user)):
    now = int(time.time())
    conn = get_conn()
    try:
        ensure_member(conn, chat_id, user["id"])
        chat = conn.execute("SELECT id, type FROM chats WHERE id = ?", (chat_id,)).fetchone()
        if not chat or chat["type"] != "channel":
            raise HTTPException(status_code=404, detail="Channel not found")
        exists = conn.execute(
            "SELECT 1 FROM channel_boosts WHERE chat_id = ? AND user_id = ?",
            (chat_id, user["id"]),
        ).fetchone()
        if exists:
            conn.execute("DELETE FROM channel_boosts WHERE chat_id = ? AND user_id = ?", (chat_id, user["id"]))
            boosted = False
        else:
            conn.execute(
                "INSERT INTO channel_boosts (chat_id, user_id, created_at) VALUES (?, ?, ?)",
                (chat_id, user["id"], now),
            )
            boosted = True
        conn.commit()
        cnt = int(conn.execute("SELECT COUNT(*) FROM channel_boosts WHERE chat_id = ?", (chat_id,)).fetchone()[0] or 0)
        lvl = cnt // 4
        return {"ok": True, "boosted": boosted, "boostCount": cnt, "level": lvl, "nextLevelAt": (lvl + 1) * 4}
    finally:
        conn.close()


@router.post("/chats/{chat_id}/share-hit")
def record_channel_share(chat_id: int, user: dict = Depends(get_current_user)):
    conn = get_conn()
    try:
        ensure_member(conn, chat_id, user["id"])
        conn.execute(
            "INSERT INTO channel_events (chat_id, user_id, event_type, source, created_at) VALUES (?, ?, 'share', 'link', ?)",
            (chat_id, user["id"], int(time.time())),
        )
        conn.commit()
        return {"ok": True}
    finally:
        conn.close()


@router.get("/chats/{chat_id}/channel-analytics")
def get_channel_analytics(
    chat_id: int,
    days_count: int = Query(default=7, ge=7, le=30),
    user: dict = Depends(get_current_user),
):
    from datetime import datetime, timezone, timedelta

    conn = get_conn()
    try:
        ensure_member(conn, chat_id, user["id"])
        chat = conn.execute("SELECT * FROM chats WHERE id = ?", (chat_id,)).fetchone()
        if not chat:
            raise HTTPException(status_code=404, detail="Channel not found")
        ckeys = set(chat.keys())

        cm_cols = {r[1] for r in conn.execute("PRAGMA table_info(chat_members)").fetchall()}
        j_col = "joined_at" if "joined_at" in cm_cols else "0"
        m_col = "muted" if "muted" in cm_cols else "0"
        mrows = conn.execute(
            f"SELECT user_id, role, {j_col} AS joined_at, {m_col} AS muted FROM chat_members WHERE chat_id = ?",
            (chat_id,),
        ).fetchall()

        total_subs = len(mrows)
        muted_cnt = sum(1 for r in mrows if r["muted"])
        unmuted_cnt = max(0, total_subs - muted_cnt)
        notif_pct = round((unmuted_cnt / total_subs) * 100, 2) if total_subs > 0 else 100.0

        msgs = conn.execute(
            "SELECT id, text, reactions_json, created_at FROM messages WHERE chat_id = ? ORDER BY id DESC LIMIT 300",
            (chat_id,),
        ).fetchall()
        total_posts = len(msgs)
        msg_ids = [m["id"] for m in msgs]

        views_by_msg = {}
        view_timestamps = []
        if msg_ids:
            qmarks = ",".join("?" * len(msg_ids))
            try:
                for vr in conn.execute(f"SELECT message_id, viewed_at FROM message_views WHERE message_id IN ({qmarks})", msg_ids).fetchall():
                    views_by_msg[vr["message_id"]] = views_by_msg.get(vr["message_id"], 0) + 1
                    if vr["viewed_at"]:
                        view_timestamps.append(int(vr["viewed_at"]))
            except Exception:
                pass

        total_views = sum(views_by_msg.values())
        avg_views = round(total_views / total_posts) if total_posts > 0 else 0

        # Real reaction count from messages.reactions_json
        total_rx = 0
        rx_by_msg = {}
        for m in msgs:
            rmap = safe_json(m["reactions_json"], {}) if "reactions_json" in m.keys() else {}
            cnt_m = sum(len(v) for v in rmap.values() if isinstance(v, list)) if isinstance(rmap, dict) else 0
            rx_by_msg[m["id"]] = cnt_m
            total_rx += cnt_m
        avg_rx = round(total_rx / total_posts) if total_posts > 0 else 0

        total_comments = 0
        if msg_ids:
            qmarks = ",".join("?" * len(msg_ids))
            try:
                total_comments = int(conn.execute(f"SELECT COUNT(*) FROM channel_comments WHERE message_id IN ({qmarks})", msg_ids).fetchone()[0] or 0)
            except Exception:
                pass

        # Real channel_events (joins, leaves, shares, sources)
        ev_rows = []
        try:
            ev_rows = conn.execute(
                "SELECT user_id, event_type, source, created_at FROM channel_events WHERE chat_id = ? ORDER BY created_at ASC",
                (chat_id,),
            ).fetchall()
        except Exception:
            ev_rows = []

        total_shares = sum(1 for e in ev_rows if e["event_type"] == "share")
        avg_shares = round(total_shares / total_posts, 1) if total_posts > 0 else 0

        now_dt = datetime.now(timezone.utc)
        days = [(now_dt - timedelta(days=i)).date() for i in range(days_count - 1, -1, -1)]
        ch_created = int(chat["created_at"] or time.time())

        joined_by_day = {d: 0 for d in days}
        left_by_day = {d: 0 for d in days}
        sources = {"URL": 0, "Invite": 0, "Search": 0, "Added": 0}

        has_join_events = any(e["event_type"] == "join" for e in ev_rows)
        for e in ev_rows:
            et = e["event_type"]
            dt_d = datetime.fromtimestamp(int(e["created_at"] or ch_created), timezone.utc).date()
            if et == "join":
                if dt_d in joined_by_day:
                    joined_by_day[dt_d] += 1
                s = (e["source"] or "").lower()
                if s == "url":
                    sources["URL"] += 1
                elif s == "invite":
                    sources["Invite"] += 1
                elif s == "search":
                    sources["Search"] += 1
                else:
                    sources["Added"] += 1
            elif et == "leave":
                if dt_d in left_by_day:
                    left_by_day[dt_d] += 1

        # Backfill joins from chat_members.joined_at for members who joined before channel_events existed
        before_window = 0
        for r in mrows:
            ts = int(r["joined_at"] or 0) or ch_created
            dt_d = datetime.fromtimestamp(ts, timezone.utc).date()
            if dt_d < days[0]:
                before_window += 1
            elif not has_join_events and dt_d in joined_by_day:
                joined_by_day[dt_d] += 1

        if sum(sources.values()) == 0 and total_subs > 0:
            sources["Added"] = total_subs

        growth_series = []
        joined_left = []
        notif_series = []
        running = before_window
        for idx, d in enumerate(days):
            j_cnt = joined_by_day[d]
            l_cnt = left_by_day[d]
            running = max(0, running + j_cnt - l_cnt)
            if idx == len(days) - 1:
                running = total_subs
            label = d.strftime("%b %d").replace(" 0", " ")
            full_lbl = d.strftime("%a, %b %d").replace(" 0", " ")
            growth_series.append({"label": label, "fullDate": full_lbl, "total": running})
            joined_left.append({"label": label, "fullDate": full_lbl, "joined": j_cnt, "left": l_cnt})
            m_step = round(muted_cnt * ((idx + 1) / len(days))) if muted_cnt else 0
            notif_series.append({"label": label, "muted": m_step, "unmuted": max(0, running - m_step)})

        new_in_window = sum(joined_by_day.values())
        growth_pct = round((new_in_window / max(1, before_window)) * 100) if new_in_window > 0 else 0

        # Views by hour (UTC)
        cur_week_start = int((now_dt - timedelta(days=7)).timestamp())
        prev_week_start = int((now_dt - timedelta(days=14)).timestamp())
        h_cur = [0] * 24
        h_prev = [0] * 24
        for ts in view_timestamps:
            hr = datetime.fromtimestamp(ts, timezone.utc).hour
            if ts >= cur_week_start:
                h_cur[hr] += 1
            elif ts >= prev_week_start:
                h_prev[hr] += 1

        # Real Boosts from channel_boosts
        boost_rows = []
        try:
            boost_rows = conn.execute(
                """
                SELECT cb.user_id, cb.created_at, u.name, u.avatar_color, u.avatar_url
                FROM channel_boosts cb
                JOIN users u ON u.id = cb.user_id
                WHERE cb.chat_id = ?
                ORDER BY cb.created_at DESC LIMIT 30
                """,
                (chat_id,),
            ).fetchall()
        except Exception:
            boost_rows = []
        boost_cnt = len(boost_rows)
        boost_lvl = boost_cnt // 4
        boosted_by_me = any(b["user_id"] == user["id"] for b in boost_rows)
        boosters = [
            {
                "id": b["user_id"],
                "name": b["name"] or "User",
                "initials": make_initials(b["name"] or "U"),
                "avatarColor": b["avatar_color"] or "#5fa8d3",
                "avatarUrl": b["avatar_url"] or "",
                "createdAt": int(b["created_at"] or 0) * 1000,
            }
            for b in boost_rows
        ]

        engagement_rate = round(((total_rx + total_comments + total_shares) / max(1, total_views)) * 100, 1) if total_views > 0 else 0.0

        recent_posts = []
        for m in msgs[:10]:
            recent_posts.append({
                "id": m["id"],
                "text": (m["text"] or "Media post")[:64],
                "views": views_by_msg.get(m["id"], 0),
                "reactions": rx_by_msg.get(m["id"], 0),
                "time": datetime.fromtimestamp(int(m["created_at"] or time.time()), timezone.utc).strftime("%b %d"),
            })

        return {
            "ok": True,
            "daysCount": days_count,
            "channel": {
                "id": chat["id"],
                "title": chat["title"] or "Channel",
                "initials": make_initials(chat["title"] or "CH"),
                "avatarColor": chat["avatar_color"] or "#5fa8d3",
                "avatarUrl": chat["avatar_url"] if "avatar_url" in ckeys and chat["avatar_url"] else "",
            },
            "dateRange": f"{days[0].strftime('%d.%m.%y')} ? {days[-1].strftime('%d.%m.%y')}",
            "overview": {
                "followers": total_subs,
                "growthDelta": new_in_window,
                "growthPct": growth_pct,
                "enabledNotificationsPct": notif_pct,
                "viewsPerPost": avg_views,
                "sharesPerPost": avg_shares,
                "reactionsPerPost": avg_rx,
                "totalPosts": total_posts,
                "totalViews": total_views,
                "totalReactions": total_rx,
                "totalComments": total_comments,
                "totalShares": total_shares,
                "engagementRate": engagement_rate,
            },
            "growthSeries": growth_series,
            "joinedLeft": joined_left,
            "notificationsSeries": notif_series,
            "viewsByHour": {
                "currentLabel": f"{(now_dt - timedelta(days=6)).strftime('%b %d')} - {now_dt.strftime('%b %d')}",
                "prevLabel": f"{(now_dt - timedelta(days=13)).strftime('%b %d')} - {(now_dt - timedelta(days=7)).strftime('%b %d')}",
                "current": h_cur,
                "prev": h_prev,
            },
            "sources": sources,
            "boosts": {
                "count": boost_cnt,
                "level": boost_lvl,
                "nextLevelAt": (boost_lvl + 1) * 4,
                "boostedByMe": boosted_by_me,
                "boosters": boosters,
            },
            "recentPosts": recent_posts,
        }
    finally:
        conn.close()
