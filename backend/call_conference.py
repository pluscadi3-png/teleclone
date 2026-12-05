import asyncio
import time
import uuid
from typing import Dict, List, Optional, Set

from fastapi import WebSocket

from backend.database import get_conn
from backend.push import notify_incoming_call
from backend.ws_manager import ws_manager

MAX_CONF_PARTICIPANTS = 6

# room_id -> { roomId, chatId, title, hostId, createdAt, participants: {uid: info}, invited: set(uid) }
ROOMS: Dict[str, dict] = {}
# group chat_id -> room_id
GROUP_ROOMS: Dict[int, str] = {}


def _fetch_user_profile(user_id: int) -> dict:
    conn = get_conn()
    try:
        u = conn.execute(
            "SELECT id, name, username, avatar_color, avatar_url FROM users WHERE id = ?",
            (int(user_id),),
        ).fetchone()
        if not u:
            return {
                "id": int(user_id),
                "name": f"User {user_id}",
                "username": "",
                "avatarColor": "linear-gradient(135deg,#334155,#1e293b)",
                "avatarUrl": "",
            }
        keys = u.keys()
        return {
            "id": int(u["id"]),
            "name": u["name"] or f"User {user_id}",
            "username": (u["username"] or "") if "username" in keys else "",
            "avatarColor": (u["avatar_color"] or "linear-gradient(135deg,#334155,#1e293b)")
            if "avatar_color" in keys
            else "linear-gradient(135deg,#334155,#1e293b)",
            "avatarUrl": (u["avatar_url"] or "") if "avatar_url" in keys else "",
        }
    finally:
        conn.close()


def _room_summary(room: dict) -> dict:
    return {
        "roomId": room["roomId"],
        "chatId": room["chatId"],
        "title": room["title"],
        "hostId": room["hostId"],
        "participantCount": len(room["participants"]),
        "participants": list(room["participants"].values()),
    }


async def _broadcast_group_status(chat_id: Optional[int], room: Optional[dict]):
    if not chat_id:
        return
    if room and len(room["participants"]) > 0:
        host_p = room["participants"].get(room["hostId"])
        event = {
            "type": "call_group_status",
            "chatId": int(chat_id),
            "active": True,
            "roomId": room["roomId"],
            "title": room["title"],
            "participantCount": len(room["participants"]),
            "hostName": host_p["name"] if host_p else "Member",
        }
    else:
        event = {
            "type": "call_group_status",
            "chatId": int(chat_id),
            "active": False,
            "roomId": None,
            "participantCount": 0,
        }
    await ws_manager.broadcast_to_chat(int(chat_id), event)


async def send_user_active_group_calls(user_id: int):
    if not GROUP_ROOMS:
        return
    conn = get_conn()
    try:
        rows = conn.execute(
            "SELECT chat_id FROM chat_members WHERE user_id = ?", (int(user_id),)
        ).fetchall()
        user_chats = {int(r["chat_id"]) for r in rows}
    finally:
        conn.close()

    for cid, rid in list(GROUP_ROOMS.items()):
        if cid in user_chats and rid in ROOMS:
            room = ROOMS[rid]
            if room["participants"]:
                host_p = room["participants"].get(room["hostId"])
                await ws_manager.send_to_user(
                    int(user_id),
                    {
                        "type": "call_group_status",
                        "chatId": cid,
                        "active": True,
                        "roomId": rid,
                        "title": room["title"],
                        "participantCount": len(room["participants"]),
                        "hostName": host_p["name"] if host_p else "Member",
                    },
                )


def _get_user_contacts(user_id: int) -> List[dict]:
    conn = get_conn()
    try:
        rows = conn.execute(
            """
            SELECT DISTINCT u.id, u.name, u.username, u.avatar_color, u.avatar_url
            FROM chat_members cm1
            JOIN chat_members cm2 ON cm1.chat_id = cm2.chat_id
            JOIN users u ON u.id = cm2.user_id
            WHERE cm1.user_id = ? AND cm2.user_id != ?
            ORDER BY u.name ASC
            """,
            (int(user_id), int(user_id)),
        ).fetchall()
    finally:
        conn.close()

    out = []
    for r in rows:
        uid = int(r["id"])
        uname = (r["username"] or "").lower()
        if uname.endswith("bot") or uname == "botfather":
            continue
        keys = r.keys()
        out.append(
            {
                "id": uid,
                "name": r["name"] or f"User {uid}",
                "username": r["username"] or "",
                "avatarColor": (r["avatar_color"] or "linear-gradient(135deg,#334155,#1e293b)")
                if "avatar_color" in keys
                else "linear-gradient(135deg,#334155,#1e293b)",
                "avatarUrl": (r["avatar_url"] or "") if "avatar_url" in keys else "",
                "online": ws_manager.is_online(uid),
            }
        )
    out.sort(key=lambda x: (not x["online"], x["name"].lower()))
    return out


async def _remove_user_from_room(room_id: str, user_id: int):
    room = ROOMS.get(room_id)
    if not room:
        return
    uid = int(user_id)
    if uid not in room["participants"]:
        return

    del room["participants"][uid]
    remaining = list(room["participants"].keys())

    for pid in remaining:
        await ws_manager.send_to_user(
            pid,
            {
                "type": "call_conf_peer_left",
                "roomId": room_id,
                "userId": uid,
                "participantCount": len(remaining),
            },
        )

    if len(remaining) == 0:
        cid = room.get("chatId")
        ROOMS.pop(room_id, None)
        if cid and GROUP_ROOMS.get(cid) == room_id:
            GROUP_ROOMS.pop(cid, None)
        await _broadcast_group_status(cid, None)
    else:
        if room["hostId"] == uid:
            room["hostId"] = remaining[0]
        await _broadcast_group_status(room.get("chatId"), room)


async def cleanup_user_conference_rooms(user_id: int):
    uid = int(user_id)
    for rid in list(ROOMS.keys()):
        if uid in ROOMS.get(rid, {}).get("participants", {}):
            await _remove_user_from_room(rid, uid)


async def handle_conference_signal(user_id: int, ws: WebSocket, data: dict):
    ev_type = data.get("type")
    uid = int(user_id)

    if ev_type == "call_group_check":
        await send_user_active_group_calls(uid)
        return

    if ev_type == "call_conf_contacts_req":
        contacts = _get_user_contacts(uid)
        await ws.send_json({"type": "call_conf_contacts_res", "contacts": contacts})
        return

    if ev_type == "call_conf_create":
        title = str(data.get("title") or "Conference Call").strip()[:60]
        existing_peer_id = data.get("existingPeerId")
        invite_ids = data.get("inviteUserIds") or []
        from_call_id = str(data.get("fromCallId") or "")

        room_id = f"conf_{uuid.uuid4().hex[:12]}"
        me = _fetch_user_profile(uid)
        me["muted"] = bool(data.get("muted", False))
        me["onHold"] = False

        room = {
            "roomId": room_id,
            "chatId": None,
            "title": title,
            "hostId": uid,
            "createdAt": time.time(),
            "participants": {uid: me},
            "invited": set(),
        }
        ROOMS[room_id] = room

        await ws.send_json(
            {
                "type": "call_conf_joined",
                "room": _room_summary(room),
                "peers": [],
                "selfUserId": uid,
            }
        )

        # Seamlessly move existing 1-on-1 peer into this conference room
        if existing_peer_id:
            ep_id = int(existing_peer_id)
            if ep_id != uid:
                room["invited"].add(ep_id)
                await ws_manager.send_to_user(
                    ep_id,
                    {
                        "type": "call_conf_upgraded",
                        "room": _room_summary(room),
                        "fromCallId": from_call_id,
                        "host": me,
                    },
                )

        # Ring newly added participants
        for raw_tid in invite_ids:
            try:
                tid = int(raw_tid)
            except Exception:
                continue
            if tid == uid or (existing_peer_id and tid == int(existing_peer_id)):
                continue
            room["invited"].add(tid)
            if ws_manager.is_online(tid):
                await ws_manager.send_to_user(
                    tid,
                    {
                        "type": "call_conf_invite",
                        "room": _room_summary(room),
                        "inviter": me,
                        "isGroup": False,
                    },
                )
            asyncio.create_task(notify_incoming_call(tid, f"{me['name']} (Conference)", "voice", None))
        return

    if ev_type == "call_conf_group_start":
        chat_id = data.get("chatId")
        if not chat_id:
            return
        cid = int(chat_id)
        title = str(data.get("title") or "Group Voice Call").strip()[:60]
        me = _fetch_user_profile(uid)
        me["muted"] = False
        me["onHold"] = False

        existing_rid = GROUP_ROOMS.get(cid)
        if existing_rid and existing_rid in ROOMS:
            room = ROOMS[existing_rid]
            if uid not in room["participants"] and len(room["participants"]) >= MAX_CONF_PARTICIPANTS:
                await ws.send_json(
                    {
                        "type": "call_conf_error",
                        "message": f"Group call is full (max {MAX_CONF_PARTICIPANTS} participants)",
                    }
                )
                return
            existing_peers = [p for pid, p in room["participants"].items() if pid != uid]
            room["participants"][uid] = me
            await ws.send_json(
                {
                    "type": "call_conf_joined",
                    "room": _room_summary(room),
                    "peers": existing_peers,
                    "selfUserId": uid,
                }
            )
            for p in existing_peers:
                await ws_manager.send_to_user(
                    p["id"],
                    {
                        "type": "call_conf_peer_joined",
                        "roomId": existing_rid,
                        "peer": me,
                        "participantCount": len(room["participants"]),
                    },
                )
            await _broadcast_group_status(cid, room)
            return

        room_id = f"grp_{cid}_{uuid.uuid4().hex[:8]}"
        room = {
            "roomId": room_id,
            "chatId": cid,
            "title": title,
            "hostId": uid,
            "createdAt": time.time(),
            "participants": {uid: me},
            "invited": set(),
        }
        ROOMS[room_id] = room
        GROUP_ROOMS[cid] = room_id

        await ws.send_json(
            {
                "type": "call_conf_joined",
                "room": _room_summary(room),
                "peers": [],
                "selfUserId": uid,
            }
        )
        await _broadcast_group_status(cid, room)

        # Ring online group members
        conn = get_conn()
        try:
            rows = conn.execute(
                "SELECT user_id FROM chat_members WHERE chat_id = ? AND user_id != ?",
                (cid, uid),
            ).fetchall()
        finally:
            conn.close()

        for r in rows:
            mid = int(r["user_id"])
            room["invited"].add(mid)
            if ws_manager.is_online(mid):
                await ws_manager.send_to_user(
                    mid,
                    {
                        "type": "call_conf_invite",
                        "room": _room_summary(room),
                        "inviter": me,
                        "isGroup": True,
                        "chatId": cid,
                    },
                )
            asyncio.create_task(notify_incoming_call(mid, f"{title} (Group Call)", "voice", cid))
        return

    if ev_type == "call_conf_invite":
        room_id = str(data.get("roomId") or "")
        room = ROOMS.get(room_id)
        if not room or uid not in room["participants"]:
            return
        invite_ids = data.get("inviteUserIds") or []
        me = room["participants"][uid]
        for raw_tid in invite_ids:
            try:
                tid = int(raw_tid)
            except Exception:
                continue
            if tid == uid or tid in room["participants"]:
                continue
            if len(room["participants"]) >= MAX_CONF_PARTICIPANTS:
                break
            room["invited"].add(tid)
            if ws_manager.is_online(tid):
                await ws_manager.send_to_user(
                    tid,
                    {
                        "type": "call_conf_invite",
                        "room": _room_summary(room),
                        "inviter": me,
                        "isGroup": bool(room.get("chatId")),
                        "chatId": room.get("chatId"),
                    },
                )
            asyncio.create_task(notify_incoming_call(tid, f"{me['name']} ({room['title']})", "voice", room.get("chatId")))
        return

    if ev_type == "call_conf_join":
        room_id = str(data.get("roomId") or "")
        room = ROOMS.get(room_id)
        if not room:
            await ws.send_json({"type": "call_conf_error", "message": "This call has already ended"})
            return
        if uid not in room["participants"] and len(room["participants"]) >= MAX_CONF_PARTICIPANTS:
            await ws.send_json(
                {"type": "call_conf_error", "message": f"Call is full (max {MAX_CONF_PARTICIPANTS} participants)"}
            )
            return

        me = _fetch_user_profile(uid)
        me["muted"] = bool(data.get("muted", False))
        me["onHold"] = False

        existing_peers = [p for pid, p in room["participants"].items() if pid != uid]
        room["participants"][uid] = me
        room["invited"].discard(uid)

        await ws.send_json(
            {
                "type": "call_conf_joined",
                "room": _room_summary(room),
                "peers": existing_peers,
                "selfUserId": uid,
            }
        )
        for p in existing_peers:
            await ws_manager.send_to_user(
                p["id"],
                {
                    "type": "call_conf_peer_joined",
                    "roomId": room_id,
                    "peer": me,
                    "participantCount": len(room["participants"]),
                },
            )
        await _broadcast_group_status(room.get("chatId"), room)
        return

    if ev_type == "call_conf_leave":
        room_id = str(data.get("roomId") or "")
        await _remove_user_from_room(room_id, uid)
        return

    if ev_type == "call_conf_reject":
        room_id = str(data.get("roomId") or "")
        room = ROOMS.get(room_id)
        if room:
            room["invited"].discard(uid)
            me = _fetch_user_profile(uid)
            await ws_manager.send_to_user(
                room["hostId"],
                {
                    "type": "call_conf_declined",
                    "roomId": room_id,
                    "userId": uid,
                    "name": me["name"],
                },
            )
        return

    if ev_type == "call_conf_state":
        room_id = str(data.get("roomId") or "")
        room = ROOMS.get(room_id)
        if not room or uid not in room["participants"]:
            return
        if "muted" in data:
            room["participants"][uid]["muted"] = bool(data["muted"])
        if "onHold" in data:
            room["participants"][uid]["onHold"] = bool(data["onHold"])
        for pid in list(room["participants"].keys()):
            if pid != uid:
                await ws_manager.send_to_user(
                    pid,
                    {
                        "type": "call_conf_state",
                        "roomId": room_id,
                        "userId": uid,
                        "muted": room["participants"][uid]["muted"],
                        "onHold": room["participants"][uid]["onHold"],
                    },
                )
        return

    if ev_type in {"call_conf_offer", "call_conf_answer", "call_conf_ice"}:
        room_id = str(data.get("roomId") or "")
        target_id = data.get("targetUserId")
        room = ROOMS.get(room_id)
        if not room or not target_id or uid not in room["participants"]:
            return
        tid = int(target_id)
        if tid not in room["participants"]:
            return
        relay = dict(data)
        relay["fromUserId"] = uid
        relay["targetUserId"] = tid
        await ws_manager.send_to_user(tid, relay)
        return
