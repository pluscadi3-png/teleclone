import asyncio
import gzip
import hashlib
import os
import sqlite3
import tempfile
import time
from pathlib import Path
from typing import Optional

import httpx
from fastapi import APIRouter, Depends

from backend.auth import get_current_user
from backend.database import DB_PATH, get_conn

router = APIRouter(prefix="/api/storage", tags=["storage"])

UPLOAD_DIR = DB_PATH.parent / "uploads"
TG_MAX_MEDIA_BYTES = 19 * 1024 * 1024 + 512 * 1024  # ~19.5 MB (Telegram Bot API getFile limit is 20 MB)

_download_locks: dict[str, asyncio.Lock] = {}
_backup_lock = asyncio.Lock()
_last_db_hash = ""
_last_backup_ts = 0
_last_backup_error = ""


def _get_bot_token() -> str:
    return (
        os.environ.get("TG_STORAGE_BOT_TOKEN")
        or os.environ.get("TELEGRAM_STORAGE_BOT_TOKEN")
        or ""
    ).strip()


def _get_channel_id() -> str:
    return (
        os.environ.get("TG_STORAGE_CHANNEL_ID")
        or os.environ.get("TELEGRAM_STORAGE_CHANNEL_ID")
        or ""
    ).strip()


def is_tg_storage_enabled() -> bool:
    return bool(_get_bot_token() and _get_channel_id())


def _api_url(method: str) -> str:
    return f"https://api.telegram.org/bot{_get_bot_token()}/{method}"


def ensure_tg_media_table() -> None:
    try:
        conn = get_conn()
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS tg_media_map (
                filename TEXT PRIMARY KEY,
                file_id TEXT NOT NULL,
                message_id INTEGER,
                content_type TEXT,
                orig_name TEXT,
                size_bytes INTEGER DEFAULT 0,
                created_at INTEGER DEFAULT 0
            )
            """
        )
        conn.commit()
        conn.close()
    except Exception as e:
        print(f"[tg_storage] ensure table error: {e}")


def _save_media_record(
    filename: str,
    file_id: str,
    message_id: int,
    content_type: str,
    orig_name: str,
    size_bytes: int,
) -> None:
    ensure_tg_media_table()
    conn = get_conn()
    try:
        conn.execute(
            """
            INSERT OR REPLACE INTO tg_media_map
            (filename, file_id, message_id, content_type, orig_name, size_bytes, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            (filename, file_id, message_id, content_type, orig_name, size_bytes, int(time.time())),
        )
        conn.commit()
    finally:
        conn.close()


def _lookup_media_file_id(filename: str) -> Optional[str]:
    ensure_tg_media_table()
    conn = get_conn()
    try:
        row = conn.execute(
            "SELECT file_id FROM tg_media_map WHERE filename = ?",
            (filename,),
        ).fetchone()
        return row[0] if row else None
    finally:
        conn.close()


async def _tg_send_document(
    filename: str,
    content: bytes,
    content_type: str = "application/octet-stream",
    caption: str = "",
) -> tuple[str, int]:
    token = _get_bot_token()
    channel_id = _get_channel_id()
    if not token or not channel_id:
        return ("", 0)

    files = {"document": (filename, content, content_type or "application/octet-stream")}
    data = {"chat_id": channel_id, "disable_notification": "true"}
    if caption:
        data["caption"] = caption[:1000]

    async with httpx.AsyncClient(timeout=60.0) as client:
        resp = await client.post(_api_url("sendDocument"), data=data, files=files)
        payload = resp.json()
        if not payload.get("ok"):
            raise RuntimeError(f"Telegram sendDocument failed: {payload}")
        msg = payload.get("result") or {}
        doc = msg.get("document") or {}
        file_id = doc.get("file_id") or ""
        msg_id = int(msg.get("message_id") or 0)
        return (file_id, msg_id)


async def _tg_download_by_file_id(file_id: str) -> bytes:
    token = _get_bot_token()
    if not token or not file_id:
        raise RuntimeError("Missing token or file_id")

    async with httpx.AsyncClient(timeout=60.0) as client:
        r = await client.get(_api_url("getFile"), params={"file_id": file_id})
        payload = r.json()
        if not payload.get("ok"):
            raise RuntimeError(f"Telegram getFile failed: {payload}")
        file_path = (payload.get("result") or {}).get("file_path") or ""
        if not file_path:
            raise RuntimeError("Telegram getFile returned empty file_path")

        dl_url = f"https://api.telegram.org/file/bot{token}/{file_path}"
        dl = await client.get(dl_url)
        dl.raise_for_status()
        return dl.content


async def upload_media_to_telegram(
    saved_name: str,
    content: bytes,
    content_type: str = "application/octet-stream",
    orig_name: str = "",
) -> bool:
    if not is_tg_storage_enabled():
        return False
    if not content or len(content) > TG_MAX_MEDIA_BYTES:
        print(f"[tg_storage] Skipping Telegram mirror for {saved_name} (size={len(content)} bytes)")
        return False
    try:
        caption = f"MEDIA | {saved_name}" + (f" | {orig_name}" if orig_name else "")
        file_id, msg_id = await _tg_send_document(
            saved_name,
            content,
            content_type="application/octet-stream",
            caption=caption,
        )
        if file_id:
            await asyncio.to_thread(
                _save_media_record,
                saved_name,
                file_id,
                msg_id,
                content_type or "application/octet-stream",
                orig_name or saved_name,
                len(content),
            )
            return True
    except Exception as e:
        print(f"[tg_storage] upload_media_to_telegram error ({saved_name}): {e}")
    return False


async def ensure_local_media(filename: str) -> Optional[Path]:
    safe_name = Path(filename).name
    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    target = UPLOAD_DIR / safe_name
    if target.exists() and target.is_file():
        return target

    if not is_tg_storage_enabled():
        return None

    lock = _download_locks.setdefault(safe_name, asyncio.Lock())
    async with lock:
        if target.exists() and target.is_file():
            return target
        file_id = await asyncio.to_thread(_lookup_media_file_id, safe_name)
        if not file_id:
            return None
        try:
            raw = await _tg_download_by_file_id(file_id)
            if not raw:
                return None
            tmp_path = target.with_suffix(target.suffix + ".tmp")
            await asyncio.to_thread(tmp_path.write_bytes, raw)
            os.replace(tmp_path, target)
            return target
        except Exception as e:
            print(f"[tg_storage] restore media error ({safe_name}): {e}")
            return None


def _db_has_real_data(path: Path) -> bool:
    if not path.exists() or path.stat().st_size < 4096:
        return False
    try:
        conn = sqlite3.connect(str(path))
        try:
            row = conn.execute(
                "SELECT name FROM sqlite_master WHERE type='table' AND name='users'"
            ).fetchone()
            if not row:
                return False
            cnt = conn.execute("SELECT COUNT(*) FROM users").fetchone()[0]
            return cnt > 0
        finally:
            conn.close()
    except Exception:
        return False


async def restore_db_from_telegram_if_needed() -> bool:
    global _last_db_hash
    if not is_tg_storage_enabled():
        return False
    if _db_has_real_data(DB_PATH):
        print("[tg_storage] Local database already has data; skipping startup restore.")
        return False

    try:
        async with httpx.AsyncClient(timeout=30.0) as client:
            r = await client.get(_api_url("getChat"), params={"chat_id": _get_channel_id()})
            payload = r.json()
            if not payload.get("ok"):
                print(f"[tg_storage] getChat failed during restore: {payload}")
                return False

            pinned = (payload.get("result") or {}).get("pinned_message") or {}
            doc = pinned.get("document") or {}
            file_id = doc.get("file_id") or ""
            fname = doc.get("file_name") or ""
            if not file_id or not fname.startswith("teleclone_db_backup_"):
                print("[tg_storage] No pinned DB backup found in Telegram channel yet.")
                return False

        raw_dl = await _tg_download_by_file_id(file_id)
        db_bytes = gzip.decompress(raw_dl) if fname.endswith(".gz") else raw_dl
        if not db_bytes.startswith(b"SQLite format 3" + bytes([0])):
            print("[tg_storage] Pinned backup is not a valid SQLite file; skipping restore.")
            return False

        DB_PATH.parent.mkdir(parents=True, exist_ok=True)
        for suffix in ("-wal", "-shm"):
            side = Path(str(DB_PATH) + suffix)
            if side.exists():
                try:
                    side.unlink()
                except Exception:
                    pass

        tmp_db = DB_PATH.with_suffix(".db.restore_tmp")
        tmp_db.write_bytes(db_bytes)
        os.replace(tmp_db, DB_PATH)
        _last_db_hash = hashlib.sha256(db_bytes).hexdigest()
        print(f"[tg_storage] Restored SQLite DB from Telegram backup ({fname}, {len(db_bytes)} bytes)!")
        return True
    except Exception as e:
        print(f"[tg_storage] Startup DB restore error: {e}")
        return False


def _create_db_snapshot_sync() -> tuple[bytes, bytes, dict]:
    fd, tmp_name = tempfile.mkstemp(prefix="tc_snap_", suffix=".db")
    os.close(fd)
    tmp_path = Path(tmp_name)
    stats = {"users": 0, "messages": 0, "media": 0}
    try:
        src = sqlite3.connect(str(DB_PATH), timeout=15)
        dst = sqlite3.connect(str(tmp_path))
        try:
            src.backup(dst)
        finally:
            dst.close()
            src.close()

        chk = sqlite3.connect(str(tmp_path))
        try:
            for tbl, key in (("users", "users"), ("messages", "messages"), ("tg_media_map", "media")):
                try:
                    stats[key] = chk.execute(f"SELECT COUNT(*) FROM {tbl}").fetchone()[0]
                except Exception:
                    pass
        finally:
            chk.close()

        raw_bytes = tmp_path.read_bytes()
        gz_bytes = gzip.compress(raw_bytes, compresslevel=6)
        return (raw_bytes, gz_bytes, stats)
    finally:
        try:
            tmp_path.unlink(missing_ok=True)
        except Exception:
            pass


async def backup_db_to_telegram(force: bool = False, reason: str = "auto") -> dict:
    global _last_db_hash, _last_backup_ts, _last_backup_error
    if not is_tg_storage_enabled():
        return {"ok": False, "skipped": True, "reason": "disabled"}
    if not DB_PATH.exists():
        return {"ok": False, "skipped": True, "reason": "no_db"}

    async with _backup_lock:
        try:
            raw_bytes, gz_bytes, stats = await asyncio.to_thread(_create_db_snapshot_sync)
            snap_hash = hashlib.sha256(raw_bytes).hexdigest()

            if not force and snap_hash == _last_db_hash:
                return {"ok": True, "skipped": True, "reason": "unchanged"}

            if len(gz_bytes) > TG_MAX_MEDIA_BYTES:
                _last_backup_error = f"Compressed DB too large ({len(gz_bytes)} bytes)"
                print(f"[tg_storage] {_last_backup_error}")
                return {"ok": False, "error": _last_backup_error}

            stamp = time.strftime("%Y%m%d_%H%M%S", time.gmtime())
            fname = f"teleclone_db_backup_{stamp}.db.gz"
            caption = (
                f"DB_BACKUP ({reason}) | Users: {stats['users']} | "
                f"Msgs: {stats['messages']} | Media: {stats['media']} | "
                f"Size: {max(1, len(gz_bytes) // 1024)} KB"
            )

            file_id, msg_id = await _tg_send_document(
                fname,
                gz_bytes,
                content_type="application/gzip",
                caption=caption,
            )
            if msg_id:
                async with httpx.AsyncClient(timeout=20.0) as client:
                    await client.post(
                        _api_url("pinChatMessage"),
                        json={
                            "chat_id": _get_channel_id(),
                            "message_id": msg_id,
                            "disable_notification": True,
                        },
                    )

            _last_db_hash = snap_hash
            _last_backup_ts = int(time.time())
            _last_backup_error = ""
            print(f"[tg_storage] DB backed up & pinned to Telegram ({fname}, {len(gz_bytes)} bytes)")
            return {"ok": True, "file": fname, "sizeBytes": len(gz_bytes), "stats": stats}
        except Exception as e:
            _last_backup_error = str(e)
            print(f"[tg_storage] backup_db_to_telegram error: {e}")
            return {"ok": False, "error": str(e)}


async def _mirror_existing_local_uploads_once() -> None:
    if not is_tg_storage_enabled() or not UPLOAD_DIR.exists():
        return
    try:
        ensure_tg_media_table()
        conn = get_conn()
        try:
            existing = {r[0] for r in conn.execute("SELECT filename FROM tg_media_map").fetchall()}
        finally:
            conn.close()

        pending = [
            p for p in UPLOAD_DIR.iterdir()
            if p.is_file() and not p.name.endswith(".tmp") and p.name not in existing
        ]
        for p in pending[:50]:
            try:
                data = await asyncio.to_thread(p.read_bytes)
                if 0 < len(data) <= TG_MAX_MEDIA_BYTES:
                    await upload_media_to_telegram(p.name, data, "application/octet-stream", p.name)
                    await asyncio.sleep(1.5)
            except Exception:
                continue
    except Exception as e:
        print(f"[tg_storage] initial media mirror skipped: {e}")


async def run_tg_db_backup_watcher() -> None:
    if not is_tg_storage_enabled():
        return
    interval = max(60, int(os.environ.get("TG_DB_BACKUP_INTERVAL", "180") or "180"))
    await asyncio.sleep(12)
    await _mirror_existing_local_uploads_once()
    await backup_db_to_telegram(force=False, reason="startup-sync")
    while True:
        await asyncio.sleep(interval)
        await backup_db_to_telegram(force=False, reason="periodic")


@router.get("/status")
async def storage_status(user: dict = Depends(get_current_user)):
    media_count = 0
    try:
        ensure_tg_media_table()
        conn = get_conn()
        try:
            media_count = conn.execute("SELECT COUNT(*) FROM tg_media_map").fetchone()[0]
        finally:
            conn.close()
    except Exception:
        pass
    return {
        "ok": True,
        "enabled": is_tg_storage_enabled(),
        "mediaBackedUp": media_count,
        "lastBackupAt": _last_backup_ts,
        "lastError": _last_backup_error,
        "dbSizeKB": max(1, DB_PATH.stat().st_size // 1024) if DB_PATH.exists() else 0,
    }


@router.post("/backup-now")
async def trigger_backup_now(user: dict = Depends(get_current_user)):
    if not is_tg_storage_enabled():
        return {"ok": False, "error": "Telegram storage env vars not configured"}
    return await backup_db_to_telegram(force=True, reason="manual")
