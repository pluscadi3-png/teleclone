import mimetypes
import re as _re
from fastapi import Request as _FastApiRequest
from fastapi.responses import Response as _RawResponse, StreamingResponse as _StreamingResponse
import os 
import asyncio
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, Query, WebSocket, WebSocketDisconnect,  Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from backend.auth import can_view_privacy_field, decode_token, router as auth_router
from backend.bot_api import (
    on_callback_query_hook,
    on_user_message_hook,
    router as bot_api_router,
)
from backend.chats import register_bot_hooks, router as chats_router, run_expiry_watcher,  UPLOAD_DIR
from backend.stories import router as stories_router
from backend.social_api import router as social_router, upsert_call_log
from backend.call_conference import handle_conference_signal, cleanup_user_conference_rooms, send_user_active_group_calls
from backend.translate_api import router as translate_router
from backend.push import notify_incoming_call, router as push_router
from backend.tg_storage import (
    backup_db_to_telegram,
    ensure_local_media,
    ensure_tg_media_table,
    is_tg_storage_enabled,
    restore_db_from_telegram_if_needed,
    router as tg_storage_router,
    run_tg_db_backup_watcher,
)
from backend.database import get_conn, init_db
from backend.ws_manager import ws_manager

ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = Path(os.getenv("DATA_DIR", Path(__file__).resolve().parent / "data"))
UPLOAD_DIR = DATA_DIR / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)


@asynccontextmanager
async def lifespan(app: FastAPI):
    await restore_db_from_telegram_if_needed()
    init_db()
    ensure_tg_media_table()
    register_bot_hooks(on_user_message_hook, on_callback_query_hook)
    watcher_task = asyncio.create_task(run_expiry_watcher())
    tg_backup_task = asyncio.create_task(run_tg_db_backup_watcher())
    print("TeleClone Server & Bot Engine Ready!")
    try:
        yield
    finally:
        watcher_task.cancel()
        tg_backup_task.cancel()
        try:
            await backup_db_to_telegram(force=True, reason="shutdown")
        except Exception as _tg_err:
            print(f"[tg_storage] shutdown backup skipped: {_tg_err}")
app = FastAPI(title="TeleClone Live Server", version="1.0.0", lifespan=lifespan)

class SmartGZipMiddleware(GZipMiddleware):
    async def __call__(self, scope, receive, send):
        if scope.get("type") == "http":
            path = (scope.get("path") or "").lower()
            if path.startswith(("/uploads/", "/media/", "/api/media")):
                await self.app(scope, receive, send)
                return
        await super().__call__(scope, receive, send)


@app.middleware("http")
async def no_cache_frontend_assets(request: Request, call_next):
    response = await call_next(request)
    path = request.url.path.lower()
    if path.endswith((".js", ".css")) and path != "/sw.js" and request.query_params.get("v"):
        response.headers["Cache-Control"] = "public, max-age=31536000, immutable"
    elif path in ("/", "/index.html", "/sw.js", "/api/app-version", "/version.json") or path.endswith((".html", ".js", ".css")):
        response.headers["Cache-Control"] = "no-store, no-cache, must-revalidate, max-age=0"
        response.headers["Pragma"] = "no-cache"
        response.headers["Expires"] = "0"
    return response


app.add_middleware(SmartGZipMiddleware, minimum_size=500)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API & Bot Routers
app.include_router(auth_router)
app.include_router(chats_router)
app.include_router(bot_api_router)
app.include_router(stories_router)
app.include_router(social_router)
app.include_router(translate_router)
app.include_router(push_router)
app.include_router(tg_storage_router)

@app.get("/api/health")
def health_check():
    return {"ok": True, "status": "online", "service": "teleclone", "tgStorage": is_tg_storage_enabled()}


@app.get("/api/calls/ice")
def get_call_ice_servers():
    servers = [
        {"urls": "stun:stun.l.google.com:19302"},
        {"urls": "stun:stun1.l.google.com:19302"},
        {"urls": "stun:stun2.l.google.com:19302"},
        {"urls": "stun:stun.cloudflare.com:3478"},
    ]
    turn_url = os.getenv("TURN_URL", "").strip()
    if turn_url:
        entry = {"urls": turn_url}
        if os.getenv("TURN_USERNAME", "").strip():
            entry["username"] = os.getenv("TURN_USERNAME", "").strip()
        if os.getenv("TURN_CREDENTIAL", "").strip():
            entry["credential"] = os.getenv("TURN_CREDENTIAL", "").strip()
        servers.append(entry)
    return {"ok": True, "iceServers": servers}


# ==================== REAL-TIME WEBSOCKET ENDPOINT ====================
@app.websocket("/ws")
async def websocket_endpoint(ws: WebSocket, token: str = Query(default="")):
    user_id = decode_token(token)
    if not user_id:
        await ws.close(code=4001)
        return

    await ws_manager.connect(user_id, ws)
    await send_user_active_group_calls(user_id)
    try:
        while True:
            data = await ws.receive_json()
            ev_type = data.get("type")

            if ev_type == "typing":
                chat_id = data.get("chatId")
                if chat_id:
                    await ws_manager.broadcast_to_chat(
                        int(chat_id),
                        {"type": "typing", "chatId": int(chat_id), "userId": user_id},
                        exclude_user_id=user_id,
                    )
            elif ev_type == "ping":
                await ws.send_json({"type": "pong"})
            elif ev_type in {
                "call_offer",
                "call_answer",
                "call_ice",
                "call_ringing",
                "call_reject",
                "call_end",
                "call_busy",
                "call_hold",
            }:
                target_id = data.get("targetUserId")
                chat_id = data.get("chatId")

                if not target_id and chat_id:
                    conn = get_conn()
                    try:
                        row = conn.execute(
                            "SELECT user_id FROM chat_members WHERE chat_id = ? AND user_id != ? LIMIT 1",
                            (int(chat_id), user_id),
                        ).fetchone()
                        if row:
                            target_id = row["user_id"]
                    finally:
                        conn.close()

                if not target_id:
                    if ev_type == "call_offer":
                        await ws.send_json({"type": "call_offline", "callId": data.get("callId")})
                    continue

                target_id = int(target_id)
                if ev_type == "call_offer":
                    conn = get_conn()
                    call_blocked_reason = ""
                    try:
                        blk_row = conn.execute(
                            "SELECT 1 FROM blocked_users WHERE blocker_id = ? AND blocked_id = ?",
                            (target_id, user_id),
                        ).fetchone()
                        if blk_row:
                            call_blocked_reason = "This user has blocked you"
                        elif not can_view_privacy_field(conn, target_id, user_id, "callsPrivacy"):
                            call_blocked_reason = "This user's privacy settings do not allow calls"
                    finally:
                        conn.close()

                    if call_blocked_reason:
                        await ws.send_json(
                            {
                                "type": "call_reject",
                                "callId": data.get("callId"),
                                "targetUserId": target_id,
                                "reason": "privacy",
                                "message": call_blocked_reason,
                            }
                        )
                        continue

                    conn = get_conn()
                    try:
                        upsert_call_log(
                            conn,
                            caller_id=user_id,
                            callee_id=target_id,
                            call_type=data.get("callType", "voice"),
                            status="missed",
                            duration="00:00",
                            call_key=str(data.get("callId") or ""),
                        )
                    finally:
                        conn.close()
                elif ev_type == "call_answer":
                    conn = get_conn()
                    try:
                        upsert_call_log(
                            conn,
                            caller_id=target_id,
                            callee_id=user_id,
                            call_type=data.get("callType", "voice"),
                            status="completed",
                            duration="00:01",
                            call_key=str(data.get("callId") or ""),
                        )
                    finally:
                        conn.close()
                if ev_type == "call_offer" and not ws_manager.is_online(target_id):
                    conn = get_conn()
                    try:
                        u_off = conn.execute("SELECT name FROM users WHERE id = ?", (user_id,)).fetchone()
                        c_name = u_off["name"] if u_off else "Someone"
                    finally:
                        conn.close()
                    asyncio.create_task(
                        notify_incoming_call(target_id, c_name, data.get("callType", "voice"), chat_id)
                    )
                    await ws.send_json(
                        {
                            "type": "call_offline",
                            "callId": data.get("callId"),
                            "targetUserId": target_id,
                        }
                    )
                    continue

                relay = dict(data)
                relay["fromUserId"] = user_id
                relay["targetUserId"] = target_id

                if ev_type == "call_offer":
                    conn = get_conn()
                    try:
                        u = conn.execute(
                            "SELECT id, name, username, avatar_color, avatar_url FROM users WHERE id = ?",
                            (user_id,),
                        ).fetchone()
                        if u:
                            relay["caller"] = {
                                "id": u["id"],
                                "name": u["name"],
                                "username": u["username"] or "",
                                "avatarColor": u["avatar_color"] or "linear-gradient(135deg,#334155,#1e293b)",
                                "avatarUrl": u["avatar_url"] if "avatar_url" in u.keys() and u["avatar_url"] else "",
                            }
                    finally:
                        conn.close()

                await ws_manager.send_to_user(target_id, relay)
                if ev_type == "call_offer":
                    c_name = (relay.get("caller") or {}).get("name", "Someone")
                    asyncio.create_task(
                        notify_incoming_call(target_id, c_name, data.get("callType", "voice"), chat_id)
                    )
            elif isinstance(ev_type, str) and (ev_type.startswith("call_conf_") or ev_type.startswith("call_group_")):
                await handle_conference_signal(user_id, ws, data)
    except WebSocketDisconnect:
        await ws_manager.disconnect(user_id, ws)
        if not ws_manager.is_online(user_id):
            await cleanup_user_conference_rooms(user_id)
    except Exception:
        await ws_manager.disconnect(user_id, ws)
        if not ws_manager.is_online(user_id):
            await cleanup_user_conference_rooms(user_id)


# ==================== STATIC MEDIA & FRONTEND SERVING ====================
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
MEDIA_MIME_MAP = {
    ".mp4": "video/mp4",
    ".m4v": "video/mp4",
    ".mov": "video/mp4",
    ".webm": "video/webm",
    ".mkv": "video/x-matroska",
    ".3gp": "video/3gpp",
    ".ogv": "video/ogg",
    ".avi": "video/x-msvideo",
    ".mp3": "audio/mpeg",
    ".ogg": "audio/ogg",
    ".opus": "audio/ogg",
    ".m4a": "audio/mp4",
    ".wav": "audio/wav",
    ".aac": "audio/aac",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".jfif": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
    ".gif": "image/gif",
}


def _guess_media_mime(path: Path) -> str:
    ext = path.suffix.lower()
    if ext in MEDIA_MIME_MAP:
        return MEDIA_MIME_MAP[ext]
    guessed, _ = mimetypes.guess_type(str(path))
    return guessed or "application/octet-stream"


def _iter_file_range(path: Path, start: int, length: int, chunk_size: int = 524288):
    with open(path, "rb") as f:
        f.seek(start)
        remaining = length
        while remaining > 0:
            data = f.read(min(chunk_size, remaining))
            if not data:
                break
            remaining -= len(data)
            yield data


@app.api_route("/uploads/{filename}", methods=["GET", "HEAD"])
async def serve_uploaded_media(filename: str, request: _FastApiRequest):
    safe_name = Path(filename).name
    target = await ensure_local_media(safe_name)
    if not target or not target.exists() or not target.is_file():
        raise HTTPException(status_code=404, detail="File not found")

    file_size = target.stat().st_size
    mime_type = _guess_media_mime(target)
    base_headers = {
        "Accept-Ranges": "bytes",
        "Cache-Control": "public, max-age=31536000",
    }

    if request.method == "HEAD":
        return _RawResponse(
            status_code=200,
            media_type=mime_type,
            headers={**base_headers, "Content-Length": str(file_size)},
        )

    range_header = request.headers.get("range") or request.headers.get("Range")
    if range_header:
        m = _re.match(r"bytes=(\d*)-(\d*)", range_header.strip())
        if m:
            s_str, e_str = m.group(1), m.group(2)
            if s_str == "" and e_str != "":
                suffix = int(e_str)
                start = max(0, file_size - suffix)
                end = file_size - 1
            else:
                start = int(s_str) if s_str else 0
                end = int(e_str) if e_str else file_size - 1
            end = min(end, file_size - 1)
            if start >= file_size or start > end:
                return _RawResponse(
                    status_code=416,
                    headers={"Content-Range": f"bytes */{file_size}"},
                )
            chunk_len = end - start + 1
            return _StreamingResponse(
                _iter_file_range(target, start, chunk_len),
                status_code=206,
                media_type=mime_type,
                headers={
                    **base_headers,
                    "Content-Range": f"bytes {start}-{end}/{file_size}",
                    "Content-Length": str(chunk_len),
                },
            )

    return _StreamingResponse(
        _iter_file_range(target, 0, file_size),
        status_code=200,
        media_type=mime_type,
        headers={**base_headers, "Content-Length": str(file_size)},
    )

if (ROOT_DIR / "css").exists():
    app.mount("/css", StaticFiles(directory=str(ROOT_DIR / "css")), name="css")
if (ROOT_DIR / "js").exists():
    app.mount("/js", StaticFiles(directory=str(ROOT_DIR / "js")), name="js")
@app.get("/api/app-version")
async def serve_app_version():
    import json as _json
    from fastapi.responses import JSONResponse as _JSONResponse

    data = {"version": "1.0.0"}
    vf = ROOT_DIR / "version.json"
    if vf.exists():
        try:
            data = _json.loads(vf.read_text(encoding="utf-8"))
        except Exception:
            pass
    return _JSONResponse(
        content=data,
        headers={"Cache-Control": "no-store, no-cache, must-revalidate, max-age=0"},
    )


@app.get("/sw.js")
async def serve_service_worker():
    return FileResponse(
        ROOT_DIR / "sw.js",
        media_type="application/javascript",
        headers={
            "Cache-Control": "no-cache, no-store, must-revalidate",
            "Service-Worker-Allowed": "/",
        },
    )
@app.get("/logo.png")
async def serve_logo():
    return FileResponse(ROOT_DIR / "logo.png", media_type="image/png")
@app.get("/api/media/download/{filename}")
async def download_uploaded_media(filename: str):
    safe_name = Path(filename).name
    from backend.database import get_conn
    _conn = get_conn()
    try:
        _prot = _conn.execute(
            "SELECT 1 FROM messages WHERE attachment_json LIKE ? AND ((ttl_seconds IS NOT NULL AND ttl_seconds > 0) OR expires_at IS NOT NULL) LIMIT 1",
            (f"%/uploads/{safe_name}%",),
        ).fetchone()
    finally:
        _conn.close()
    if _prot:
        raise HTTPException(status_code=403, detail="Protected timed media cannot be downloaded")
    target = await ensure_local_media(safe_name)
    if not target or not target.exists() or not target.is_file():
        raise HTTPException(status_code=404, detail="File not found")
    return FileResponse(
        target,
        filename=safe_name,
        media_type="application/octet-stream",
    )
@app.get("/")
def serve_frontend():
    index_file = ROOT_DIR / "index.html"
    if index_file.exists():
        return FileResponse(str(index_file))
    return {"ok": True, "message": "TeleClone Backend is running (index.html not found)"}