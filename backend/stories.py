import json
import re
import time
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel

from backend.auth import get_current_user, make_initials
from backend.database import get_conn
from backend.ws_manager import ws_manager

router = APIRouter(prefix="/api/stories", tags=["stories"])

STORY_TTL_SECONDS = 60 * 60 * 24  # 24 hours
VIDEO_EXT_RE = re.compile(r"\.(mp4|webm|mov|m4v|ogv)(\?.*)?$", re.IGNORECASE)


class CreateStoryReq(BaseModel):
    text: str = ""
    mediaUrl: str = ""
    bg: str = "linear-gradient(155deg, #667eea, #764ba2)"


def safe_list(raw: Optional[str]) -> list:
    if not raw:
        return []
    try:
        val = json.loads(raw)
        return val if isinstance(val, list) else []
    except Exception:
        return []


def time_ago(ts: int) -> str:
    diff = max(0, int(time.time()) - int(ts or 0))
    if diff < 60:
        return "Just now"
    if diff < 3600:
        return f"{diff // 60}m ago"
    return f"{diff // 3600}h ago"


def detect_media_type(media_url: str) -> str:
    if not media_url:
        return "text"
    if VIDEO_EXT_RE.search(media_url):
        return "video"
    return "photo"


@router.get("")
def list_stories(user: dict = Depends(get_current_user)):
    now = int(time.time())
    conn = get_conn()
    try:
        rows = conn.execute(
            """
            SELECT s.*, u.name, u.username, u.avatar_color, u.avatar_url
            FROM stories s
            JOIN users u ON u.id = s.user_id
            WHERE s.expires_at > ?
            ORDER BY s.created_at ASC, s.id ASC
            """,
            (now,),
        ).fetchall()

        grouped = {}
        for r in rows:
            uid = r["user_id"]
            likes = safe_list(r["likes_json"])
            views = safe_list(r["views_json"])
            is_mine = uid == user["id"]
            media_url = r["media_url"] or ""
            item = {
                "id": str(r["id"]),
                "dbId": r["id"],
                "text": r["text"] or "",
                "mediaUrl": media_url,
                "mediaType": detect_media_type(media_url),
                "bg": r["bg_color"],
                "createdAt": r["created_at"],
                "expiresAt": r["expires_at"],
                "time": time_ago(r["created_at"]),
                "seen": (user["id"] in views) and not is_mine,
                "liked": user["id"] in likes,
                "likesCount": len(likes),
                "viewsCount": len(views),
            }
            if uid not in grouped:
                grouped[uid] = {
                    "userId": uid,
                    "name": "My Story" if is_mine else r["name"],
                    "realName": r["name"],
                    "username": "@" + r["username"].lstrip("@"),
                    "initials": make_initials(r["name"]),
                    "color": r["avatar_color"],
                    "avatarUrl": r["avatar_url"] or "",
                    "isMine": is_mine,
                    "hasLiveStory": True,
                    "items": [],
                }
            grouped[uid]["items"].append(item)

        results = []
        for entry in grouped.values():
            items = entry["items"]
            latest = items[-1]
            unseen_count = 0 if entry["isMine"] else sum(1 for it in items if not it["seen"])
            all_seen = (unseen_count == 0) and not entry["isMine"]
            results.append(
                {
                    **entry,
                    "id": latest["id"],
                    "dbId": latest["dbId"],
                    "text": latest["text"],
                    "mediaUrl": latest["mediaUrl"],
                    "mediaType": latest["mediaType"],
                    "bg": latest["bg"],
                    "time": latest["time"],
                    "seen": all_seen,
                    "liked": latest["liked"],
                    "likesCount": latest["likesCount"],
                    "viewsCount": latest["viewsCount"],
                    "totalCount": len(items),
                    "unseenCount": unseen_count,
                    "latestTs": latest["createdAt"],
                }
            )

        results.sort(
            key=lambda x: (
                0 if x["isMine"] else (1 if x["unseenCount"] > 0 else 2),
                -int(x.get("latestTs") or 0),
            )
        )
        return {"ok": True, "stories": results}
    finally:
        conn.close()


@router.post("")
async def create_story(body: CreateStoryReq, user: dict = Depends(get_current_user)):
    text = (body.text or "").strip()[:500]
    media_url = (body.mediaUrl or "").strip()
    if not text and not media_url:
        raise HTTPException(status_code=400, detail="Please provide text, photo, or video for your story")

    now = int(time.time())
    conn = get_conn()
    try:
        cur = conn.cursor()
        cur.execute(
            """
            INSERT INTO stories (user_id, text, media_url, bg_color, likes_json, views_json, created_at, expires_at)
            VALUES (?, ?, ?, ?, '[]', '[]', ?, ?)
            """,
            (user["id"], text, media_url, body.bg, now, now + STORY_TTL_SECONDS),
        )
        story_id = cur.lastrowid
        conn.commit()
    finally:
        conn.close()

    for uid in list(ws_manager.active.keys()):
        await ws_manager.send_to_user(uid, {"type": "story_posted", "storyId": story_id})

    return {"ok": True, "storyId": story_id}


@router.post("/{story_id}/view")
def view_story(story_id: int, user: dict = Depends(get_current_user)):
    conn = get_conn()
    try:
        row = conn.execute("SELECT user_id, views_json FROM stories WHERE id = ?", (story_id,)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Story not found")
        views = safe_list(row["views_json"])
        if row["user_id"] != user["id"] and user["id"] not in views:
            views.append(user["id"])
            conn.execute("UPDATE stories SET views_json = ? WHERE id = ?", (json.dumps(views), story_id))
            conn.commit()
        return {"ok": True, "viewsCount": len(views)}
    finally:
        conn.close()


@router.get("/{story_id}/viewers")
def get_story_viewers(story_id: int, user: dict = Depends(get_current_user)):
    conn = get_conn()
    try:
        row = conn.execute(
            "SELECT user_id, views_json, likes_json FROM stories WHERE id = ?",
            (story_id,),
        ).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Story not found")
        if row["user_id"] != user["id"]:
            raise HTTPException(status_code=403, detail="Only story author can view viewers")

        views = safe_list(row["views_json"])
        likes_set = set(safe_list(row["likes_json"]))
        ordered_ids = [int(v) for v in reversed(views) if isinstance(v, (int, str)) and str(v).isdigit()]

        viewers = []
        if ordered_ids:
            placeholders = ",".join("?" for _ in ordered_ids)
            u_rows = conn.execute(
                f"SELECT id, name, username, avatar_color, avatar_url FROM users WHERE id IN ({placeholders})",
                ordered_ids,
            ).fetchall()
            u_map = {r["id"]: r for r in u_rows}
            for uid in ordered_ids:
                u = u_map.get(uid)
                if not u:
                    continue
                viewers.append(
                    {
                        "id": u["id"],
                        "name": u["name"],
                        "username": "@" + u["username"].lstrip("@"),
                        "initials": make_initials(u["name"]),
                        "color": u["avatar_color"],
                        "avatarUrl": u["avatar_url"] or "",
                        "liked": uid in likes_set,
                    }
                )
        return {
            "ok": True,
            "viewsCount": len(views),
            "likesCount": len(likes_set),
            "viewers": viewers,
        }
    finally:
        conn.close()


@router.post("/{story_id}/like")
def toggle_story_like(story_id: int, user: dict = Depends(get_current_user)):
    conn = get_conn()
    try:
        row = conn.execute("SELECT likes_json FROM stories WHERE id = ?", (story_id,)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Story not found")
        likes = safe_list(row["likes_json"])
        if user["id"] in likes:
            likes.remove(user["id"])
            liked = False
        else:
            likes.append(user["id"])
            liked = True
        conn.execute("UPDATE stories SET likes_json = ? WHERE id = ?", (json.dumps(likes), story_id))
        conn.commit()
        return {"ok": True, "liked": liked, "likesCount": len(likes)}
    finally:
        conn.close()


@router.delete("/{story_id}")
async def delete_story(story_id: int, user: dict = Depends(get_current_user)):
    conn = get_conn()
    try:
        cur = conn.execute("DELETE FROM stories WHERE id = ? AND user_id = ?", (story_id, user["id"]))
        conn.commit()
        if cur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Story not found")
    finally:
        conn.close()

    for uid in list(ws_manager.active.keys()):
        await ws_manager.send_to_user(uid, {"type": "story_posted"})
    return {"ok": True}
