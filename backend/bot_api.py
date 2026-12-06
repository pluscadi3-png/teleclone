import asyncio
import html
import json
import re
import secrets
import time
from typing import Any, List, Optional

import httpx
from fastapi import APIRouter, HTTPException, Query, Request
from pydantic import BaseModel

from backend.chats import UPLOAD_DIR, ensure_member, safe_json, serialize_message
from backend.database import get_conn
from backend.ws_manager import ws_manager

router = APIRouter(tags=["bot_api"])

# @BotFather multi-step state (user_id -> session dict)
_bf_sessions: dict[int, dict[str, Any]] = {}

BOT_AVATAR_COLORS = [
    "linear-gradient(135deg, #6c5ce7, #a29bfe)",
    "linear-gradient(135deg, #00b894, #55efc4)",
    "linear-gradient(135deg, #0984e3, #74b9ff)",
    "linear-gradient(135deg, #e84393, #fd79a8)",
    "linear-gradient(135deg, #f39c12, #f1c40f)",
]


# ==================== REQUEST SCHEMAS (TELEGRAM-COMPATIBLE) ====================
class BotSendMessageReq(BaseModel):
    chat_id: int
    text: str
    reply_to_message_id: Optional[int] = None
    reply_markup: Optional[dict] = None
    disable_notification: bool = False


class BotEditMessageReq(BaseModel):
    chat_id: int
    message_id: int
    text: str
    reply_markup: Optional[dict] = None


class BotDeleteMessageReq(BaseModel):
    chat_id: int
    message_id: int


class BotSetWebhookReq(BaseModel):
    url: str
    secret_token: Optional[str] = ""


class BotCommandItem(BaseModel):
    command: str
    description: str


class BotSetCommandsReq(BaseModel):
    commands: List[BotCommandItem]


# ==================== INTERNAL HELPERS ====================
def generate_bot_token(bot_user_id: int) -> str:
    secret = "AA" + secrets.token_urlsafe(24)
    return f"{bot_user_id}:{secret}"


def get_bot_by_token(token: str):
    if not token or token == "SYSTEM_BOTFATHER_INTERNAL":
        raise HTTPException(status_code=401, detail="Invalid bot token")
    conn = get_conn()
    try:
        bot = conn.execute(
            "SELECT * FROM users WHERE bot_token = ? AND is_bot = 1", (token,)
        ).fetchone()
        if not bot:
            raise HTTPException(status_code=401, detail="Unauthorized: Invalid bot token")
        return dict(bot)
    finally:
        conn.close()


def extract_inline_keyboard(reply_markup: Optional[dict]) -> Optional[list]:
    if not isinstance(reply_markup, dict):
        return None
    kb = reply_markup.get("inline_keyboard")
    return kb if isinstance(kb, list) else None


async def post_message_as_bot(
    bot_id: int,
    chat_id: int,
    text: str,
    inline_keyboard: Optional[list] = None,
    reply_to_id: Optional[int] = None,
    silent: bool = False,
    attachment: Optional[dict] = None,
) -> dict:
    now = int(time.time())
    conn = get_conn()
    try:
        cur = conn.cursor()
        cur.execute(
            """
            INSERT INTO messages (
                chat_id, sender_id, text, reply_to_id,
                attachment_json, inline_keyboard_json, status, silent, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, 'sent', ?, ?)
            """,
            (
                chat_id,
                bot_id,
                text,
                reply_to_id,
                json.dumps(attachment) if attachment else None,
                json.dumps(inline_keyboard) if inline_keyboard else None,
                1 if silent else 0,
                now,
            ),
        )
        msg_id = cur.lastrowid
        conn.execute(
            "UPDATE chat_members SET unread_count = unread_count + 1 WHERE chat_id = ? AND user_id != ?",
            (chat_id, bot_id),
        )
        conn.commit()
        row = conn.execute("SELECT * FROM messages WHERE id = ?", (msg_id,)).fetchone()
        msg_payload = serialize_message(conn, row, None)
    finally:
        conn.close()

    await ws_manager.broadcast_to_chat(
        chat_id, {"type": "new_message", "chatId": chat_id, "message": msg_payload}
    )
    return msg_payload


async def edit_message_as_bot(
    bot_id: int,
    chat_id: int,
    msg_id: int,
    text: str,
    inline_keyboard: Any = "__KEEP__",
) -> dict:
    conn = get_conn()
    try:
        row = conn.execute(
            "SELECT * FROM messages WHERE id = ? AND chat_id = ? AND sender_id = ?",
            (msg_id, chat_id, bot_id),
        ).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Bot message not found")

        if inline_keyboard == "__KEEP__":
            conn.execute("UPDATE messages SET text = ?, edited = 1 WHERE id = ?", (text, msg_id))
        else:
            conn.execute(
                "UPDATE messages SET text = ?, inline_keyboard_json = ?, edited = 1 WHERE id = ?",
                (text, json.dumps(inline_keyboard) if inline_keyboard else None, msg_id),
            )
        conn.commit()
        updated = conn.execute("SELECT * FROM messages WHERE id = ?", (msg_id,)).fetchone()
        msg_payload = serialize_message(conn, updated, None)
    finally:
        conn.close()

    await ws_manager.broadcast_to_chat(
        chat_id, {"type": "message_updated", "chatId": chat_id, "message": msg_payload}
    )
    return msg_payload


async def dispatch_webhook(url: str, secret: str, update_payload: dict):
    headers = {"Content-Type": "application/json"}
    if secret:
        headers["X-TeleClone-Bot-Api-Secret-Token"] = secret
    try:
        async with httpx.AsyncClient(timeout=15.0) as client:
            await client.post(url, json=update_payload, headers=headers)
    except Exception as err:
        print(f"[Webhook Failed] {url}: {err}")


async def enqueue_bot_update(bot_row, payload: dict):
    now = int(time.time())
    conn = get_conn()
    try:
        cur = conn.cursor()
        cur.execute(
            "INSERT INTO bot_updates (bot_id, payload_json, delivered, created_at) VALUES (?, ?, 0, ?)",
            (bot_row["id"], json.dumps(payload), now),
        )
        update_id = cur.lastrowid
        conn.commit()
    finally:
        conn.close()

    full_update = {"update_id": update_id, **payload}
    webhook_url = (bot_row["webhook_url"] or "").strip()
    if webhook_url:
        asyncio.create_task(dispatch_webhook(webhook_url, bot_row["webhook_secret"] or "", full_update))


# ==================== OFFICIAL SERVER-SIDE @BotFather ====================
async def handle_botfather_message(bf_id: int, chat_id: int, user: dict, text: str, attachment: Optional[dict] = None):
    uid = user["id"]
    trimmed = (text or "").strip()
    lower = trimmed.lower()
    sess = _bf_sessions.get(uid, {})

    if lower == "/setuserpic":
        _bf_sessions.pop(uid, None)
        conn = get_conn()
        try:
            bots = conn.execute(
                "SELECT id, name, username FROM users WHERE bot_owner_id = ? AND is_bot = 1 ORDER BY id DESC",
                (uid,),
            ).fetchall()
        finally:
            conn.close()
        if not bots:
            await post_message_as_bot(bf_id, chat_id, "You don't have any bots yet. Send /newbot first.")
            return
        kb = [[{"text": f"\U0001f5bc\ufe0f {b['name']} (@{b['username']})", "callback_data": f"bf:setpic:{b['id']}"}] for b in bots]
        await post_message_as_bot(bf_id, chat_id, "Choose a bot to change its profile photo:", kb)
        return

    if sess.get("step") == "await_botpic":
        bot_id = sess["bot_id"]
        if lower in ("/cancel", "cancel"):
            _bf_sessions.pop(uid, None)
            await post_message_as_bot(bf_id, chat_id, "Cancelled.")
            return
        new_pic = None
        if lower == "clear":
            new_pic = ""
        elif isinstance(attachment, dict) and attachment.get("src"):
            att_type = str(attachment.get("type") or "").lower()
            src_str = str(attachment.get("src") or "")
            if att_type in ("photo", "image") or re.search(r"\.(jpg|jpeg|png|webp|gif)(\?|$)", src_str, re.I):
                new_pic = src_str
        if new_pic is None:
            await post_message_as_bot(bf_id, chat_id, "Please send a **photo** for your bot's profile picture (or type `clear` to remove, `cancel` to stop).")
            return
        conn = get_conn()
        try:
            cols = {r[1] for r in conn.execute("PRAGMA table_info(users)").fetchall()}
            pic_col = "avatar_url" if "avatar_url" in cols else ("avatar" if "avatar" in cols else None)
            if pic_col:
                conn.execute(f"UPDATE users SET {pic_col} = ? WHERE id = ? AND bot_owner_id = ?", (new_pic, bot_id, uid))
                conn.commit()
        finally:
            conn.close()
        _bf_sessions.pop(uid, None)
        await post_message_as_bot(
            bf_id,
            chat_id,
            "\u2705 Success! Bot profile photo removed." if new_pic == "" else "\u2705 Success! Bot profile photo updated.",
        )
        return

    if lower == "/cancel":
        _bf_sessions.pop(uid, None)
        await post_message_as_bot(bf_id, chat_id, "Operation cancelled. Send /newbot or /mybots.")
        return

    if lower in ("/start", "/help"):
        _bf_sessions.pop(uid, None)
        await post_message_as_bot(
            bf_id,
            chat_id,
            "I am **@BotFather** — create and manage real **TeleClone Bots**.\n\n"
            "Commands:\n"
            "/newbot - Create a new bot & HTTP API token\n"
            "/mybots - View your bots, tokens & webhooks\n"
            "/cancel - Cancel current step",
            inline_keyboard=[
                [
                    {"text": "➕ Create New Bot", "callback_data": "bf:newbot"},
                    {"text": "🤖 My Bots", "callback_data": "bf:mybots"},
                ]
            ],
        )
        return

    if lower == "/newbot":
        _bf_sessions[uid] = {"step": "await_name"}
        await post_message_as_bot(
            bf_id,
            chat_id,
            "Alright, a new bot! How are we going to call it?\nPlease send a **name** for your bot (e.g. `My Support Bot`).",
        )
        return

    if lower == "/mybots":
        _bf_sessions.pop(uid, None)
        await send_mybots_menu(bf_id, chat_id, uid)
        return

    # Step 1: Display Name
    if sess.get("step") == "await_name":
        if len(trimmed) < 2:
            await post_message_as_bot(bf_id, chat_id, "Name must be at least 2 characters long.")
            return
        _bf_sessions[uid] = {"step": "await_username", "name": trimmed[:64]}
        await post_message_as_bot(
            bf_id,
            chat_id,
            f"Good! Now choose a **username** for **{trimmed[:64]}**.\n"
            "It must end in `bot` (e.g. `MyHelperBot` or `shop_alert_bot`).",
        )
        return

    # Step 2: Username -> Create Real Bot User + Token + Direct Chat
    if sess.get("step") == "await_username":
        clean = trimmed.lstrip("@")
        if not re.match(r"^[a-zA-Z][a-zA-Z0-9_]{3,31}$", clean) or not clean.lower().endswith("bot"):
            await post_message_as_bot(
                bf_id,
                chat_id,
                "❌ Invalid username. Use only letters, numbers, and underscores, and it must end with `bot`.",
            )
            return

        now = int(time.time())
        conn = get_conn()
        try:
            taken = conn.execute(
                "SELECT id FROM users WHERE LOWER(username) = LOWER(?)", (clean,)
            ).fetchone()
            if taken:
                await post_message_as_bot(bf_id, chat_id, "This username is already taken. Please try another one.")
                return

            cur = conn.cursor()
            color = BOT_AVATAR_COLORS[secrets.randbelow(len(BOT_AVATAR_COLORS))]
            default_cmds = json.dumps([
                {"command": "/start", "description": "Start this bot"},
                {"command": "/help", "description": "Show help"},
            ])
            cur.execute(
                """
                INSERT INTO users (
                    phone, username, name, bio, avatar_color,
                    is_bot, verified, bot_owner_id, bot_token,
                    bot_commands_json, last_seen, created_at
                ) VALUES (NULL, ?, ?, ?, ?, 1, 0, ?, ?, ?, ?, ?)
                """,
                (
                    clean,
                    sess["name"],
                    f"Bot created by {user['username']}",
                    color,
                    uid,
                    "TEMP_" + secrets.token_hex(12),
                    default_cmds,
                    now,
                    now,
                ),
            )
            bot_user_id = cur.lastrowid
            token = generate_bot_token(bot_user_id)
            cur.execute("UPDATE users SET bot_token = ? WHERE id = ?", (token, bot_user_id))

            # Owner ke liye naye bot ki chat bhi create kar dein
            cur.execute(
                "INSERT INTO chats (type, title, created_by, created_at) VALUES ('bot', ?, ?, ?)",
                (sess["name"], uid, now),
            )
            bot_chat_id = cur.lastrowid
            cur.execute(
                "INSERT INTO chat_members (chat_id, user_id, role, joined_at) VALUES (?, ?, 'member', ?)",
                (bot_chat_id, uid, now),
            )
            cur.execute(
                "INSERT INTO chat_members (chat_id, user_id, role, joined_at) VALUES (?, ?, 'owner', ?)",
                (bot_chat_id, bot_user_id, now),
            )
            conn.commit()
        finally:
            conn.close()

        _bf_sessions.pop(uid, None)
        await ws_manager.send_to_user(uid, {"type": "chat_created", "chatId": bot_chat_id})

        await post_message_as_bot(
            bf_id,
            chat_id,
            f"✅ Done! Congratulations on your new bot **{sess['name']}** (@{clean}).\n\n"
            f"Use this HTTP API Token (tap to copy):\n`{token}`\n\n"
            f"API Base URL: `/bot{token}/sendMessage`\n"
            f"Chat ID for testing: `{bot_chat_id}`",
            inline_keyboard=[
                [{"text": f"💬 Open @{clean}", "callback_data": f"bf:open:{bot_chat_id}"}],
                [{"text": "⚙️ Manage My Bots", "callback_data": "bf:mybots"}],
            ],
        )
        return

    # Step 3: Set Webhook URL
    if sess.get("step") == "await_webhook":
        bot_id = sess["bot_id"]
        url = "" if lower == "clear" else trimmed
        if url and not (url.startswith("http://") or url.startswith("https://")):
            await post_message_as_bot(bf_id, chat_id, "Please send a valid `https://` URL (or type `clear` to remove the webhook).")
            return

        conn = get_conn()
        try:
            conn.execute("UPDATE users SET webhook_url = ? WHERE id = ? AND bot_owner_id = ?", (url, bot_id, uid))
            conn.commit()
        finally:
            conn.close()

        _bf_sessions.pop(uid, None)
        await post_message_as_bot(
            bf_id,
            chat_id,
            f"✅ Webhook updated: `{url or 'Disabled (Long Polling Mode)'}`",
        )
        return

    await post_message_as_bot(bf_id, chat_id, "Send /newbot to create a bot, or /mybots to manage your bots.")


async def send_mybots_menu(bf_id: int, chat_id: int, owner_id: int, edit_msg_id: Optional[int] = None):
    conn = get_conn()
    try:
        bots = conn.execute(
            "SELECT id, name, username FROM users WHERE bot_owner_id = ? AND is_bot = 1 ORDER BY id DESC",
            (owner_id,),
        ).fetchall()
    finally:
        conn.close()

    if not bots:
        txt = "You don't have any bots yet. Send /newbot to create your first bot!"
        kb = [[{"text": "➕ Create New Bot", "callback_data": "bf:newbot"}]]
    else:
        txt = "Select a bot to view its **API Token**, revoke it, or configure its **Webhook URL**:"
        kb = [[{"text": f"🤖 {b['name']} (@{b['username']})", "callback_data": f"bf:manage:{b['id']}"}] for b in bots]
        kb.append([{"text": "➕ Create New Bot", "callback_data": "bf:newbot"}])

    if edit_msg_id:
        await edit_message_as_bot(bf_id, chat_id, edit_msg_id, txt, kb)
    else:
        await post_message_as_bot(bf_id, chat_id, txt, kb)


async def handle_botfather_callback(bf_id: int, chat_id: int, msg_id: int, user: dict, data: str) -> str:
    uid = user["id"]

    if data == "bf:newbot":
        await handle_botfather_message(bf_id, chat_id, user, "/newbot")
        return "Send your new bot name"

    if data == "bf:mybots":
        await send_mybots_menu(bf_id, chat_id, uid, edit_msg_id=msg_id)
        return ""

    if data.startswith("bf:manage:"):
        bot_id = int(data.split(":")[2])
        conn = get_conn()
        try:
            bot = conn.execute(
                "SELECT * FROM users WHERE id = ? AND bot_owner_id = ?", (bot_id, uid)
            ).fetchone()
            chat_row = conn.execute(
                """
                SELECT c.id FROM chats c
                JOIN chat_members m1 ON c.id = m1.chat_id AND m1.user_id = ?
                JOIN chat_members m2 ON c.id = m2.chat_id AND m2.user_id = ?
                WHERE c.type = 'bot' LIMIT 1
                """,
                (uid, bot_id),
            ).fetchone()
        finally:
            conn.close()

        if not bot:
            return "Bot not found"

        kb = [
            [
                {"text": "🔄 Revoke Token", "callback_data": f"bf:revoke:{bot_id}"},
                {"text": "🌐 Set Webhook", "callback_data": f"bf:webhook:{bot_id}"},
            ]
        ]
        if chat_row:
            kb.append([{"text": f"💬 Open @{bot['username']}", "callback_data": f"bf:open:{chat_row['id']}"}])
        kb.append([{"text": "« Back to My Bots", "callback_data": "bf:mybots"}])

        await edit_message_as_bot(
            bf_id,
            chat_id,
            msg_id,
            f"⚙️ **Manage {bot['name']}** (@{bot['username']})\n\n"
            f"🔑 API Token (tap to copy):\n`{bot['bot_token']}`\n\n"
            f"🌐 Webhook: `{bot['webhook_url'] or 'Not set (Use /getUpdates)'}`",
            kb,
        )
        return ""

    if data.startswith("bf:revoke:"):
        bot_id = int(data.split(":")[2])
        new_token = generate_bot_token(bot_id)
        conn = get_conn()
        try:
            conn.execute(
                "UPDATE users SET bot_token = ? WHERE id = ? AND bot_owner_id = ?",
                (new_token, bot_id, uid),
            )
            conn.commit()
        finally:
            conn.close()
        await handle_botfather_callback(bf_id, chat_id, msg_id, user, f"bf:manage:{bot_id}")
        return "New API token generated!"

    if data.startswith("bf:webhook:"):
        bot_id = int(data.split(":")[2])
        _bf_sessions[uid] = {"step": "await_webhook", "bot_id": bot_id}
        await post_message_as_bot(
            bf_id,
            chat_id,
            "Send your bot server's `https://...` Webhook URL (or type `clear` to switch to Long Polling).",
        )
        return "Send Webhook URL"

    return ""


# ==================== HOOKS CALLED BY chats.py ====================
def _format_bot_text(text: str, parse_mode: str = "") -> str:
    txt = str(text or "")
    pm = str(parse_mode or "").strip().lower()
    if pm == "html":
        txt = re.sub(r"<br\s*/?>", "\n", txt, flags=re.I)
        txt = re.sub(r"</?(?:b|strong)\b[^>]*>", "**", txt, flags=re.I)
        txt = re.sub(r"</?code\b[^>]*>", "`", txt, flags=re.I)
        txt = re.sub(r"<[^>]+>", "", txt)
        txt = html.unescape(txt)
    return txt


def _tg_chat_type(raw_type: str) -> str:
    t = str(raw_type or "bot").lower()
    if t in ("bot", "personal", "secret", "saved"):
        return "private"
    if t == "channel":
        return "channel"
    return "group"


def _to_tg_message(msg_payload: dict, chat_id: int, bot_row: dict, raw_chat_type: str = "bot") -> dict:
    mid = int(msg_payload.get("id") or 0)
    res = {
        "message_id": mid,
        "id": mid,
        "date": int(time.time()),
        "from": {
            "id": int(bot_row["id"]),
            "is_bot": True,
            "first_name": bot_row.get("name") or "Bot",
            "username": str(bot_row.get("username") or "").lstrip("@"),
        },
        "chat": {
            "id": int(chat_id),
            "type": _tg_chat_type(raw_chat_type),
        },
        "text": msg_payload.get("text") or "",
    }
    att = msg_payload.get("attachment")
    if isinstance(att, dict) and att.get("src"):
        src = str(att["src"])
        if att.get("type") == "photo":
            res["photo"] = [{"file_id": src, "file_unique_id": src, "width": 1280, "height": 720}]
            if msg_payload.get("text"):
                res["caption"] = msg_payload["text"]
        elif att.get("type") == "video":
            res["video"] = {"file_id": src, "file_unique_id": src, "width": 1280, "height": 720, "duration": 1}
            if msg_payload.get("text"):
                res["caption"] = msg_payload["text"]
    return res


def _resolve_bot_chat_id(conn, bot_id: int, raw_target: Any, msg_id: Optional[int] = None) -> tuple[int, str]:
    if msg_id:
        mrow = conn.execute(
            "SELECT m.chat_id, c.type FROM messages m JOIN chats c ON c.id = m.chat_id WHERE m.id = ? AND m.sender_id = ?",
            (int(msg_id), bot_id),
        ).fetchone()
        if mrow:
            return int(mrow["chat_id"]), str(mrow["type"] or "bot")

    tid = int(raw_target)
    direct = conn.execute(
        """
        SELECT c.id, c.type FROM chats c
        JOIN chat_members cm ON cm.chat_id = c.id
        WHERE c.id = ? AND cm.user_id = ?
        """,
        (tid, bot_id),
    ).fetchone()
    if direct:
        return int(direct["id"]), str(direct["type"] or "bot")

    shared = conn.execute(
        """
        SELECT c.id, c.type FROM chats c
        JOIN chat_members m1 ON c.id = m1.chat_id AND m1.user_id = ?
        JOIN chat_members m2 ON c.id = m2.chat_id AND m2.user_id = ?
        WHERE c.type = 'bot' LIMIT 1
        """,
        (tid, bot_id),
    ).fetchone()
    if shared:
        return int(shared["id"]), str(shared["type"] or "bot")

    raise HTTPException(status_code=400, detail=f"Chat not found for chat_id={tid}")


async def _parse_bot_request(request: Request) -> tuple[dict, dict]:
    params: dict[str, Any] = dict(request.query_params)
    files: dict[str, Any] = {}
    ctype = (request.headers.get("content-type") or "").lower()

    if "application/json" in ctype:
        try:
            body = await request.json()
            if isinstance(body, dict):
                params.update(body)
        except Exception:
            pass
    elif "multipart/form-data" in ctype or "application/x-www-form-urlencoded" in ctype:
        try:
            form = await request.form()
            for k, v in form.multi_items():
                if hasattr(v, "read") and hasattr(v, "filename"):
                    files[k] = v
                else:
                    params[k] = v
        except Exception:
            pass
    else:
        raw = await request.body()
        if raw:
            try:
                body = json.loads(raw.decode("utf-8"))
                if isinstance(body, dict):
                    params.update(body)
            except Exception:
                pass

    for json_field in ("reply_markup", "commands", "reply_parameters"):
        val = params.get(json_field)
        if isinstance(val, str) and val.strip():
            try:
                params[json_field] = json.loads(val)
            except Exception:
                pass
    return params, files


async def _save_bot_upload(up_file, fallback_ext: str) -> str:
    orig_name = getattr(up_file, "filename", "") or f"bot_media{fallback_ext}"
    ext = ("." + orig_name.rsplit(".", 1)[-1].lower()) if "." in orig_name else fallback_ext
    if not re.match(r"^\.[a-z0-9]{1,6}$", ext):
        ext = fallback_ext
    fname = f"bot_{int(time.time())}_{secrets.token_hex(6)}{ext}"
    data = await up_file.read()
    (UPLOAD_DIR / fname).write_bytes(data)
    return f"/uploads/{fname}"


async def on_user_message_hook(
    chat_id: int,
    msg_id: int,
    user: dict,
    text: str,
    attachment: Optional[dict] = None,
):
    """Checks each message to see if @BotFather or a custom bot is in the chat."""
    conn = get_conn()
    try:
        bots = conn.execute(
            """
            SELECT u.* FROM chat_members cm
            JOIN users u ON u.id = cm.user_id
            WHERE cm.chat_id = ? AND u.is_bot = 1 AND u.id != ?
            """,
            (chat_id, user["id"]),
        ).fetchall()
        chat = conn.execute("SELECT id, type, title FROM chats WHERE id = ?", (chat_id,)).fetchone()
    finally:
        conn.close()

    if not bots:
        return

    raw_chat_type = chat["type"] if chat else "bot"
    tg_type = _tg_chat_type(raw_chat_type)
    clean_text = text or ""

    for bot in bots:
        if bot["username"].lower() == "botfather":
            await handle_botfather_message(bot["id"], chat_id, user, clean_text, attachment)
        else:
            msg_obj: dict[str, Any] = {
                "message_id": int(msg_id),
                "from": {
                    "id": int(user["id"]),
                    "is_bot": False,
                    "first_name": user.get("name") or "User",
                    "name": user.get("name") or "User",
                    "username": str(user.get("username") or "").lstrip("@"),
                },
                "chat": {
                    "id": int(chat_id),
                    "type": tg_type,
                    "title": (chat["title"] if chat else "") or "",
                    "first_name": user.get("name") or "User",
                },
                "date": int(time.time()),
            }

            att_type = str((attachment or {}).get("type") or "").lower()
            att_src = str((attachment or {}).get("src") or "")
            if att_src and (att_type in ("photo", "image") or re.search(r"\.(jpg|jpeg|png|webp|gif)(\?|$)", att_src, re.I)):
                msg_obj["photo"] = [
                    {"file_id": att_src, "file_unique_id": att_src, "width": 1280, "height": 720}
                ]
                if clean_text:
                    msg_obj["caption"] = clean_text
            elif att_src and (att_type == "video" or re.search(r"\.(mp4|mov|webm|mkv|m4v)(\?|$)", att_src, re.I)):
                msg_obj["video"] = {
                    "file_id": att_src,
                    "file_unique_id": att_src,
                    "width": 1280,
                    "height": 720,
                    "duration": 1,
                }
                if clean_text:
                    msg_obj["caption"] = clean_text
            else:
                msg_obj["text"] = clean_text
                cmd_m = re.match(r"^/[a-zA-Z0-9_@]+", clean_text)
                if cmd_m:
                    msg_obj["entities"] = [
                        {"type": "bot_command", "offset": 0, "length": len(cmd_m.group(0))}
                    ]

            await enqueue_bot_update(bot, {"message": msg_obj})


async def on_callback_query_hook(chat_id: int, msg_id: int, user: dict, callback_data: str) -> str:
    conn = get_conn()
    try:
        msg = conn.execute("SELECT sender_id, text FROM messages WHERE id = ? AND chat_id = ?", (msg_id, chat_id)).fetchone()
        if not msg:
            return ""
        bot = conn.execute("SELECT * FROM users WHERE id = ? AND is_bot = 1", (msg["sender_id"],)).fetchone()
        chat = conn.execute("SELECT type FROM chats WHERE id = ?", (chat_id,)).fetchone()
    finally:
        conn.close()

    if not bot:
        return ""

    if bot["username"].lower() == "botfather":
        return await handle_botfather_callback(bot["id"], chat_id, msg_id, user, callback_data)

    payload = {
        "callback_query": {
            "id": secrets.token_hex(8),
            "from": {
                "id": int(user["id"]),
                "is_bot": False,
                "first_name": user.get("name") or "User",
                "name": user.get("name") or "User",
                "username": str(user.get("username") or "").lstrip("@"),
            },
            "chat_instance": str(chat_id),
            "message": {
                "message_id": int(msg_id),
                "date": int(time.time()),
                "from": {
                    "id": int(bot["id"]),
                    "is_bot": True,
                    "first_name": bot["name"] or "Bot",
                    "username": str(bot["username"] or "").lstrip("@"),
                },
                "chat": {
                    "id": int(chat_id),
                    "type": _tg_chat_type(chat["type"] if chat else "bot"),
                },
                "text": msg["text"] or "",
            },
            "data": callback_data,
        }
    }
    await enqueue_bot_update(bot, payload)
    return ""


# ==================== EXTERNAL TELEGRAM & PTB-COMPATIBLE HTTP BOT API ====================
@router.api_route("/bot{token}/getMe", methods=["GET", "POST"])
def bot_get_me(token: str):
    bot = get_bot_by_token(token)
    return {
        "ok": True,
        "result": {
            "id": int(bot["id"]),
            "is_bot": True,
            "first_name": bot["name"] or "Bot",
            "name": bot["name"] or "Bot",
            "username": str(bot["username"] or "").lstrip("@"),
            "can_join_groups": True,
            "can_read_all_group_messages": True,
            "supports_inline_queries": False,
            "webhook_url": bot["webhook_url"] or "",
        },
    }


@router.api_route("/bot{token}/sendMessage", methods=["GET", "POST"])
async def bot_send_message(token: str, request: Request):
    bot = get_bot_by_token(token)
    params, _ = await _parse_bot_request(request)
    if "chat_id" not in params or "text" not in params:
        raise HTTPException(status_code=400, detail="chat_id and text are required")

    conn = get_conn()
    try:
        real_chat_id, raw_type = _resolve_bot_chat_id(conn, bot["id"], params["chat_id"])
    finally:
        conn.close()

    reply_to = params.get("reply_to_message_id")
    if not reply_to and isinstance(params.get("reply_parameters"), dict):
        reply_to = params["reply_parameters"].get("message_id")
    reply_to_id = int(reply_to) if reply_to else None

    text = _format_bot_text(params.get("text", ""), params.get("parse_mode", ""))
    kb = extract_inline_keyboard(params.get("reply_markup"))
    silent = str(params.get("disable_notification", "")).lower() in ("true", "1", "yes")

    msg = await post_message_as_bot(
        bot_id=bot["id"],
        chat_id=real_chat_id,
        text=text,
        inline_keyboard=kb,
        reply_to_id=reply_to_id,
        silent=silent,
    )
    return {"ok": True, "result": _to_tg_message(msg, real_chat_id, bot, raw_type)}


@router.api_route("/bot{token}/sendPhoto", methods=["GET", "POST"])
async def bot_send_photo(token: str, request: Request):
    bot = get_bot_by_token(token)
    params, files = await _parse_bot_request(request)
    if "chat_id" not in params:
        raise HTTPException(status_code=400, detail="chat_id is required")

    conn = get_conn()
    try:
        real_chat_id, raw_type = _resolve_bot_chat_id(conn, bot["id"], params["chat_id"])
    finally:
        conn.close()

    if "photo" in files:
        photo_src = await _save_bot_upload(files["photo"], ".jpg")
    else:
        photo_src = str(params.get("photo") or "").strip()
    if not photo_src:
        raise HTTPException(status_code=400, detail="photo is required")

    caption = _format_bot_text(params.get("caption", ""), params.get("parse_mode", ""))
    kb = extract_inline_keyboard(params.get("reply_markup"))
    reply_to = params.get("reply_to_message_id")
    if not reply_to and isinstance(params.get("reply_parameters"), dict):
        reply_to = params["reply_parameters"].get("message_id")

    att = {"type": "photo", "src": photo_src, "name": photo_src.rsplit("/", 1)[-1] or "photo.jpg"}
    msg = await post_message_as_bot(
        bot_id=bot["id"],
        chat_id=real_chat_id,
        text=caption,
        inline_keyboard=kb,
        reply_to_id=int(reply_to) if reply_to else None,
        attachment=att,
    )
    return {"ok": True, "result": _to_tg_message(msg, real_chat_id, bot, raw_type)}


@router.api_route("/bot{token}/sendVideo", methods=["GET", "POST"])
async def bot_send_video(token: str, request: Request):
    bot = get_bot_by_token(token)
    params, files = await _parse_bot_request(request)
    if "chat_id" not in params:
        raise HTTPException(status_code=400, detail="chat_id is required")

    conn = get_conn()
    try:
        real_chat_id, raw_type = _resolve_bot_chat_id(conn, bot["id"], params["chat_id"])
    finally:
        conn.close()

    if "video" in files:
        video_src = await _save_bot_upload(files["video"], ".mp4")
    else:
        video_src = str(params.get("video") or "").strip()
    if not video_src:
        raise HTTPException(status_code=400, detail="video is required")

    caption = _format_bot_text(params.get("caption", ""), params.get("parse_mode", ""))
    kb = extract_inline_keyboard(params.get("reply_markup"))
    reply_to = params.get("reply_to_message_id")
    if not reply_to and isinstance(params.get("reply_parameters"), dict):
        reply_to = params["reply_parameters"].get("message_id")

    att = {"type": "video", "src": video_src, "name": video_src.rsplit("/", 1)[-1] or "video.mp4"}
    msg = await post_message_as_bot(
        bot_id=bot["id"],
        chat_id=real_chat_id,
        text=caption,
        inline_keyboard=kb,
        reply_to_id=int(reply_to) if reply_to else None,
        attachment=att,
    )
    return {"ok": True, "result": _to_tg_message(msg, real_chat_id, bot, raw_type)}


@router.api_route("/bot{token}/editMessageText", methods=["GET", "POST"])
async def bot_edit_message(token: str, request: Request):
    bot = get_bot_by_token(token)
    params, _ = await _parse_bot_request(request)
    if "chat_id" not in params or "message_id" not in params or "text" not in params:
        raise HTTPException(status_code=400, detail="chat_id, message_id, and text are required")

    msg_id = int(params["message_id"])
    conn = get_conn()
    try:
        real_chat_id, raw_type = _resolve_bot_chat_id(conn, bot["id"], params["chat_id"], msg_id=msg_id)
    finally:
        conn.close()

    text = _format_bot_text(params.get("text", ""), params.get("parse_mode", ""))
    kb = extract_inline_keyboard(params.get("reply_markup")) if params.get("reply_markup") is not None else "__KEEP__"
    msg = await edit_message_as_bot(bot["id"], real_chat_id, msg_id, text, kb)
    return {"ok": True, "result": _to_tg_message(msg, real_chat_id, bot, raw_type)}


@router.api_route("/bot{token}/answerCallbackQuery", methods=["GET", "POST"])
async def bot_answer_callback(token: str, request: Request):
    get_bot_by_token(token)
    return {"ok": True, "result": True}


@router.api_route("/bot{token}/deleteMessage", methods=["GET", "POST"])
async def bot_delete_message(token: str, request: Request):
    bot = get_bot_by_token(token)
    params, _ = await _parse_bot_request(request)
    if "chat_id" not in params or "message_id" not in params:
        raise HTTPException(status_code=400, detail="chat_id and message_id are required")

    msg_id = int(params["message_id"])
    conn = get_conn()
    try:
        real_chat_id, _ = _resolve_bot_chat_id(conn, bot["id"], params["chat_id"], msg_id=msg_id)
        conn.execute("DELETE FROM messages WHERE id = ? AND chat_id = ?", (msg_id, real_chat_id))
        conn.commit()
    finally:
        conn.close()

    await ws_manager.broadcast_to_chat(
        real_chat_id, {"type": "message_deleted", "chatId": real_chat_id, "msgId": msg_id}
    )
    return {"ok": True, "result": True}


@router.api_route("/bot{token}/setMyCommands", methods=["GET", "POST"])
async def bot_set_commands(token: str, request: Request):
    bot = get_bot_by_token(token)
    params, _ = await _parse_bot_request(request)
    raw_cmds = params.get("commands") or []
    cleaned = []
    if isinstance(raw_cmds, list):
        for c in raw_cmds[:30]:
            if isinstance(c, dict) and c.get("command"):
                cmd_str = str(c["command"]).strip()
                cleaned.append({
                    "command": cmd_str if cmd_str.startswith("/") else "/" + cmd_str,
                    "description": str(c.get("description") or "")[:120],
                })
    conn = get_conn()
    try:
        conn.execute("UPDATE users SET bot_commands_json = ? WHERE id = ?", (json.dumps(cleaned), bot["id"]))
        conn.commit()
    finally:
        conn.close()
    return {"ok": True, "result": True}


@router.api_route("/bot{token}/setWebhook", methods=["GET", "POST"])
async def bot_set_webhook(token: str, request: Request):
    bot = get_bot_by_token(token)
    params, _ = await _parse_bot_request(request)
    url = str(params.get("url") or "").strip()
    secret = str(params.get("secret_token") or "").strip()
    conn = get_conn()
    try:
        conn.execute(
            "UPDATE users SET webhook_url = ?, webhook_secret = ? WHERE id = ?",
            (url, secret, bot["id"]),
        )
        conn.commit()
    finally:
        conn.close()
    return {"ok": True, "result": True, "description": "Webhook was set"}


@router.api_route("/bot{token}/deleteWebhook", methods=["GET", "POST"])
async def bot_delete_webhook(token: str, request: Request):
    bot = get_bot_by_token(token)
    conn = get_conn()
    try:
        conn.execute("UPDATE users SET webhook_url = '', webhook_secret = '' WHERE id = ?", (bot["id"],))
        conn.commit()
    finally:
        conn.close()
    return {"ok": True, "result": True, "description": "Webhook was deleted"}


@router.api_route("/bot{token}/getUpdates", methods=["GET", "POST"])
async def bot_get_updates(token: str, request: Request):
    """Telegram-style Long Polling endpoint for bots without webhooks."""
    bot = get_bot_by_token(token)
    params, _ = await _parse_bot_request(request)
    offset = int(params.get("offset") or 0)
    limit = max(1, min(100, int(params.get("limit") or 50)))
    timeout = max(0, min(25, int(params.get("timeout") or 0)))
    deadline = time.time() + timeout

    while True:
        conn = get_conn()
        try:
            if offset > 0:
                conn.execute(
                    "DELETE FROM bot_updates WHERE bot_id = ? AND update_id < ?",
                    (bot["id"], offset),
                )
                conn.commit()

            rows = conn.execute(
                """
                SELECT update_id, payload_json
                FROM bot_updates
                WHERE bot_id = ? AND update_id >= ?
                ORDER BY update_id ASC
                LIMIT ?
                """,
                (bot["id"], offset, limit),
            ).fetchall()
        finally:
            conn.close()

        if rows or time.time() >= deadline:
            updates = []
            for r in rows:
                try:
                    data = json.loads(r["payload_json"])
                except Exception:
                    data = {}
                updates.append({"update_id": r["update_id"], **data})
            return {"ok": True, "result": updates}

        await asyncio.sleep(0.6)
