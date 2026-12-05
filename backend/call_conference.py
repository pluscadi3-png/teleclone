import asyncio
import time
import uuid
from typing import Dict, List, Optional

from fastapi import WebSocket

from backend.database import get_conn
from backend.push import notify_incoming_call
from backend.ws_manager import ws_manager

MAX_CONF_PARTICIPANTS = 6
INVITE_TIMEOUT_SEC = 36

ROOMS: Dict[str, dict] = {}
GROUP_ROOMS: Dict[int, str] = {}


def _norm_call_type(val) -> str:
    return "video" if str(val or "").lower() == "video" else "voice"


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
        "callType": room.get("callType", "voice"),
        "hostId": room["hostId"],
        "participantCount": len(room["participants"]),
        "participants": list(room["participants"].values()),
    }


def _prune_expired_invites(room: dict):
    now = time.time()
    inv = room.get("invited")
    if not isinstance(inv, dict):
        room["invited"] = {}
        return
    expired = [tid for tid, ts in inv.items() if now - ts > INVITE_TIMEOUT_SEC]
    for tid in expired:
        inv.pop(tid, None)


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
            "callType": room.get("callType", "voice"),
            "participantCount": len(room["participants"]),
            "hostName": host_p["name"] if host_p else "Member",
        }
    else:
        event = {
            "type": "call_group_status",
            "chatId": int(chat_id),
            "active": False,
            "roomId": None,
            "callType": "voice",
            "participantCount": 0,
        }
    await ws_manager.broadcast_to_chat(int(chat_id), event)


async def _end_room_for_all(room_id: str, reason: str = "Call ended"):
    room = ROOMS.pop(room_id, None)
    if not room:
        return
    cid = room.get("chatId")
    if cid and GROUP_ROOMS.get(cid) == room_id:
        GROUP_ROOMS.pop(cid, None)

    notify_ids = set(room["participants"].keys()) | set((room.get("invited") or {}).keys())
    for pid in notify_ids:
        await ws_manager.send_to_user(
            int(pid),
            {
                "type": "call_conf_ended",
                "roomId": room_id,
                "reason": reason,
            },
        )
    await _broadcast_group_status(cid, None)


def _schedule_no_answer_check(room_id: str, delay: float = 38.0):
    async def _check():
        await asyncio.sleep(delay)
        room = ROOMS.get(room_id)
        if not room:
            return
        _prune_expired_invites(room)
        if len(room["participants"]) <= 1 and len(room["invited"]) == 0:
            reason = (
                "All other participants left the call"
                if room.get("everHadPeer")
                else "No one answered the call"
            )
            await _end_room_for_all(room_id, reason)

    asyncio.create_task(_check())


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
                        "callType": room.get("callType", "voice"),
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
              AND NOT EXISTS (
                SELECT 1 FROM blocked_users b
                WHERE (b.blocker_id = ? AND b.blocked_id = u.id)
                   OR (b.blocker_id = u.id AND b.blocked_id = ?)
              )
            ORDER BY u.name ASC
            """,
            (int(user_id), int(user_id), int(user_id), int(user_id)),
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
    _prune_expired_invites(room)
    remaining = list(room["participants"].keys())

    if len(remaining) == 0:
        await _end_room_for_all(room_id, "Call ended")
        return

    if len(remaining) == 1 and len(room["invited"]) == 0:
        await _end_room_for_all(room_id, "All other participants left the call")
        return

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

    if room["hostId"] == uid:
        room["hostId"] = remaining[0]
    await _broadcast_group_status(room.get("chatId"), room)


async def cleanup_user_conference_rooms(user_id: int):
    uid = int(user_id)
    for rid in list(ROOMS.keys()):
        room = ROOMS.get(rid)
        if not room:
            continue
        if uid in room.get("participants", {}):
            await _remove_user_from_room(rid, uid)
        elif uid in room.get("invited", {}):
            room["invited"].pop(uid, None)
            _prune_expired_invites(room)
            if len(room["participants"]) <= 1 and len(room["invited"]) == 0:
                await _end_room_for_all(rid, "Call ended")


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
        call_type = _norm_call_type(data.get("callType"))
        default_title = "Video Conference" if call_type == "video" else "Conference Call"
        title = str(data.get("title") or default_title).strip()[:60]
        existing_peer_id = data.get("existingPeerId")
        invite_ids = data.get("inviteUserIds") or []
        from_call_id = str(data.get("fromCallId") or "")

        room_id = f"conf_{uuid.uuid4().hex[:12]}"
        me = _fetch_user_profile(uid)
        me["muted"] = bool(data.get("muted", False))
        me["onHold"] = False
        me["cameraOff"] = bool(data.get("cameraOff", call_type != "video"))

        room = {
            "roomId": room_id,
            "chatId": None,
            "title": title,
            "callType": call_type,
            "hostId": uid,
            "createdAt": time.time(),
            "participants": {uid: me},
            "invited": {},
            "everHadPeer": False,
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

        now = time.time()
        if existing_peer_id:
            ep_id = int(existing_peer_id)
            if ep_id != uid and ws_manager.is_online(ep_id):
                room["invited"][ep_id] = now
                await ws_manager.send_to_user(
                    ep_id,
                    {
                        "type": "call_conf_upgraded",
                        "room": _room_summary(room),
                        "fromCallId": from_call_id,
                        "host": me,
                    },
                )

        for raw_tid in invite_ids:
            try:
                tid = int(raw_tid)
            except Exception:
                continue
            if tid == uid or (existing_peer_id and tid == int(existing_peer_id)):
                continue
            if ws_manager.is_online(tid):
                room["invited"][tid] = now
                await ws_manager.send_to_user(
                    tid,
                    {
                        "type": "call_conf_invite",
                        "room": _room_summary(room),
                        "inviter": me,
                        "isGroup": False,
                        "callType": call_type,
                    },
                )
            label = "Video Conference" if call_type == "video" else "Conference"
            asyncio.create_task(notify_incoming_call(tid, f"{me['name']} ({label})", call_type, None))

        if len(room["invited"]) == 0:
            await _end_room_for_all(room_id, "Invited users are offline")
        else:
            _schedule_no_answer_check(room_id, 38.0)
        return

    if ev_type == "call_conf_group_start":
        chat_id = data.get("chatId")
        if not chat_id:
            return
        cid = int(chat_id)
        call_type = _norm_call_type(data.get("callType"))
        default_title = "Group Video Call" if call_type == "video" else "Group Voice Call"
        title = str(data.get("title") or default_title).strip()[:60]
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
            me["cameraOff"] = room.get("callType") != "video"
            existing_peers = [p for pid, p in room["participants"].items() if pid != uid]
            room["participants"][uid] = me
            room["invited"].pop(uid, None)
            if len(room["participants"]) >= 2:
                room["everHadPeer"] = True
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

        me["cameraOff"] = call_type != "video"
        room_id = f"grp_{cid}_{uuid.uuid4().hex[:8]}"
        room = {
            "roomId": room_id,
            "chatId": cid,
            "title": title,
            "callType": call_type,
            "hostId": uid,
            "createdAt": time.time(),
            "participants": {uid: me},
            "invited": {},
            "everHadPeer": False,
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

        conn = get_conn()
        try:
            rows = conn.execute(
                "SELECT user_id FROM chat_members WHERE chat_id = ? AND user_id != ?",
                (cid, uid),
            ).fetchall()
        finally:
            conn.close()

        now = time.time()
        label = "Group Video Call" if call_type == "video" else "Group Call"
        for r in rows:
            mid = int(r["user_id"])
            if ws_manager.is_online(mid):
                room["invited"][mid] = now
                await ws_manager.send_to_user(
                    mid,
                    {
                        "type": "call_conf_invite",
                        "room": _room_summary(room),
                        "inviter": me,
                        "isGroup": True,
                        "chatId": cid,
                        "callType": call_type,
                    },
                )
            asyncio.create_task(notify_incoming_call(mid, f"{title} ({label})", call_type, cid))

        _schedule_no_answer_check(room_id, 38.0)
        return

    if ev_type == "call_conf_invite":
        room_id = str(data.get("roomId") or "")
        room = ROOMS.get(room_id)
        if not room or uid not in room["participants"]:
            return
        invite_ids = data.get("inviteUserIds") or []
        me = room["participants"][uid]
        call_type = room.get("callType", "voice")
        now = time.time()
        added_any = False
        for raw_tid in invite_ids:
            try:
                tid = int(raw_tid)
            except Exception:
                continue
            if tid == uid or tid in room["participants"]:
                continue
            if len(room["participants"]) >= MAX_CONF_PARTICIPANTS:
                break
            if ws_manager.is_online(tid):
                room["invited"][tid] = now
                added_any = True
                await ws_manager.send_to_user(
                    tid,
                    {
                        "type": "call_conf_invite",
                        "room": _room_summary(room),
                        "inviter": me,
                        "isGroup": bool(room.get("chatId")),
                        "chatId": room.get("chatId"),
                        "callType": call_type,
                    },
                )
            asyncio.create_task(notify_incoming_call(tid, f"{me['name']} ({room['title']})", call_type, room.get("chatId")))
        if added_any:
            _schedule_no_answer_check(room_id, 38.0)
        return

    if ev_type == "call_conf_join":
        room_id = str(data.get("roomId") or "")
        room = ROOMS.get(room_id)
        if not room:
            await ws.send_json({"type": "call_conf_ended", "roomId": room_id, "reason": "This call has already ended"})
            return
        if uid not in room["participants"] and len(room["participants"]) >= MAX_CONF_PARTICIPANTS:
            await ws.send_json(
                {"type": "call_conf_error", "message": f"Call is full (max {MAX_CONF_PARTICIPANTS} participants)"}
            )
            return

        me = _fetch_user_profile(uid)
        me["muted"] = bool(data.get("muted", False))
        me["onHold"] = False
        me["cameraOff"] = bool(data.get("cameraOff", room.get("callType") != "video"))

        existing_peers = [p for pid, p in room["participants"].items() if pid != uid]
        room["participants"][uid] = me
        room["invited"].pop(uid, None)
        if len(room["participants"]) >= 2:
            room["everHadPeer"] = True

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
            room["invited"].pop(uid, None)
            _prune_expired_invites(room)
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
            if len(room["participants"]) <= 1 and len(room["invited"]) == 0:
                await _end_room_for_all(room_id, "Call declined")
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
        if "cameraOff" in data:
            room["participants"][uid]["cameraOff"] = bool(data["cameraOff"])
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
                        "cameraOff": room["participants"][uid].get("cameraOff", False),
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
