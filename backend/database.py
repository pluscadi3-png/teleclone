import secrets
import json
import os
import sqlite3
import time
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = Path(os.getenv("DATA_DIR", str(BASE_DIR)))
DATA_DIR.mkdir(parents=True, exist_ok=True)
DB_PATH = DATA_DIR / "teleclone.db"


def get_conn() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH, timeout=15.0, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA busy_timeout=10000;")
    conn.execute("PRAGMA synchronous=NORMAL;")
    conn.execute("PRAGMA temp_store=MEMORY;")
    conn.execute("PRAGMA cache_size=-16000;")
    try:
        conn.execute("PRAGMA mmap_size=134217728;")
    except Exception:
        pass
    conn.execute("PRAGMA foreign_keys=ON;")
    return conn

def init_db():
    conn = get_conn()
    cur = conn.cursor()

    # 1. Users & Bots Table
    cur.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        phone TEXT UNIQUE,
        username TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        bio TEXT DEFAULT '',
        avatar_color TEXT DEFAULT 'linear-gradient(135deg, #667eea, #764ba2)',
        is_bot INTEGER DEFAULT 0,
        verified INTEGER DEFAULT 0,
        bot_owner_id INTEGER,
        bot_token TEXT UNIQUE,
        webhook_url TEXT DEFAULT '',
        webhook_secret TEXT DEFAULT '',
        bot_commands_json TEXT DEFAULT '[]',
        last_seen INTEGER DEFAULT 0,
        created_at INTEGER NOT NULL,
        FOREIGN KEY (bot_owner_id) REFERENCES users(id) ON DELETE SET NULL
    );
    """)
    # 7. Stories Table (24-hour Text + Photo Stories)
    cur.execute("""
    CREATE TABLE IF NOT EXISTS stories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        text TEXT DEFAULT '',
        media_url TEXT DEFAULT '',
        bg_color TEXT DEFAULT 'linear-gradient(155deg, #667eea, #764ba2)',
        likes_json TEXT DEFAULT '[]',
        views_json TEXT DEFAULT '[]',
        created_at INTEGER NOT NULL,
        expires_at INTEGER NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
    """)
    # 8. Contacts Table (Real Saved Contacts)
    cur.execute("""
    CREATE TABLE IF NOT EXISTS contacts (
        owner_id INTEGER NOT NULL,
        contact_user_id INTEGER NOT NULL,
        custom_name TEXT DEFAULT '',
        created_at INTEGER NOT NULL,
        PRIMARY KEY (owner_id, contact_user_id),
        FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (contact_user_id) REFERENCES users(id) ON DELETE CASCADE
    );
    """)

    # 9. Call Logs Table (Outgoing, Incoming & Missed Calls)
    cur.execute("""
    CREATE TABLE IF NOT EXISTS call_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        caller_id INTEGER NOT NULL,
        callee_id INTEGER NOT NULL,
        call_type TEXT DEFAULT 'voice',
        status TEXT DEFAULT 'completed',
        duration TEXT DEFAULT '0:00',
        created_at INTEGER NOT NULL,
        FOREIGN KEY (caller_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (callee_id) REFERENCES users(id) ON DELETE CASCADE
    );
    """)
    # 10. Users table mein profile photo column add karein (safe migration)
    try:
        cur.execute("ALTER TABLE users ADD COLUMN avatar_url TEXT DEFAULT '';")
    except sqlite3.OperationalError:
        pass

    # 11. Profile Posts & Archived Posts Table
    cur.execute("""
    CREATE TABLE IF NOT EXISTS profile_posts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        caption TEXT DEFAULT '',
        media_url TEXT DEFAULT '',
        bg_color TEXT DEFAULT 'linear-gradient(135deg, #667eea, #764ba2)',
        archived INTEGER DEFAULT 0,
        created_at INTEGER NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
    """)
    # 12. Messages table mein auto-delete expiry column add karein
    try:
        cur.execute("ALTER TABLE messages ADD COLUMN expires_at INTEGER DEFAULT NULL;")
    except sqlite3.OperationalError:
        pass
    try:
        cur.execute("ALTER TABLE messages ADD COLUMN ttl_seconds INTEGER DEFAULT NULL;")
    except sqlite3.OperationalError:
        pass
    
    
    # 2. OTP Verification Codes (Auth Login)
    cur.execute("""
    CREATE TABLE IF NOT EXISTS otp_codes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        phone TEXT NOT NULL,
        code TEXT NOT NULL,
        expires_at INTEGER NOT NULL,
        used INTEGER DEFAULT 0
    );
    """)

    # 3. Chats (personal, group, channel, bot, saved, secret)
    cur.execute("""
    CREATE TABLE IF NOT EXISTS chats (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        type TEXT NOT NULL,
        title TEXT DEFAULT '',
        username TEXT UNIQUE,
        description TEXT DEFAULT '',
        avatar_color TEXT DEFAULT 'linear-gradient(135deg, #3390ec, #6c5ce7)',
        created_by INTEGER,
        pinned_message_id INTEGER,
        created_at INTEGER NOT NULL,
        FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
    );
    """)

    # 4. Chat Members & Per-User State (Pin, Mute, Archive, Admin Role)
    cur.execute("""
    CREATE TABLE IF NOT EXISTS chat_members (
        chat_id INTEGER NOT NULL,
        user_id INTEGER NOT NULL,
        role TEXT DEFAULT 'member',
        muted INTEGER DEFAULT 0,
        pinned INTEGER DEFAULT 0,
        archived INTEGER DEFAULT 0,
        unread_count INTEGER DEFAULT 0,
        joined_at INTEGER NOT NULL,
        PRIMARY KEY (chat_id, user_id),
        FOREIGN KEY (chat_id) REFERENCES chats(id) ON DELETE CASCADE,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
    """)

    # 5. Messages (Text, Attachments, Polls, Reactions, Inline Keyboards)
    cur.execute("""
    CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        chat_id INTEGER NOT NULL,
        sender_id INTEGER NOT NULL,
        text TEXT DEFAULT '',
        reply_to_id INTEGER,
        attachment_json TEXT,
        poll_json TEXT,
        inline_keyboard_json TEXT,
        reactions_json TEXT DEFAULT '{}',
        status TEXT DEFAULT 'sent',
        edited INTEGER DEFAULT 0,
        silent INTEGER DEFAULT 0,
        created_at INTEGER NOT NULL,
        FOREIGN KEY (chat_id) REFERENCES chats(id) ON DELETE CASCADE,
        FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE
    );
    """)

    # 6. Bot Updates Queue (Powers BOTH /getUpdates Long Polling & Webhooks)
    cur.execute("""
    CREATE TABLE IF NOT EXISTS bot_updates (
        update_id INTEGER PRIMARY KEY AUTOINCREMENT,
        bot_id INTEGER NOT NULL,
        payload_json TEXT NOT NULL,
        delivered INTEGER DEFAULT 0,
        created_at INTEGER NOT NULL,
        FOREIGN KEY (bot_id) REFERENCES users(id) ON DELETE CASCADE
    );
    """)

    # Enable WAL once persistently + Performance Indexes
    cur.execute("PRAGMA journal_mode=WAL;")
    cur.execute("CREATE INDEX IF NOT EXISTS idx_messages_chat ON messages(chat_id, id);")
    for _idx_sql in (
        "CREATE INDEX IF NOT EXISTS idx_members_chat_user ON chat_members(chat_id, user_id);",
        "CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone);",
        "CREATE INDEX IF NOT EXISTS idx_users_username_lower ON users(LOWER(username));",
        "CREATE INDEX IF NOT EXISTS idx_users_last_seen ON users(last_seen);",
    ):
        try:
            cur.execute(_idx_sql)
        except Exception:
            pass
    cur.execute("CREATE INDEX IF NOT EXISTS idx_members_user ON chat_members(user_id);")
    cur.execute("CREATE INDEX IF NOT EXISTS idx_bot_updates_bot ON bot_updates(bot_id, update_id);")

    # Safe per-user chat action columns (Clear History / Delete Chat for me)
    cm_cols = {r[1] for r in cur.execute("PRAGMA table_info(chat_members)").fetchall()}
    if "cleared_before_id" not in cm_cols:
        cur.execute("ALTER TABLE chat_members ADD COLUMN cleared_before_id INTEGER DEFAULT 0;")
    if "hidden" not in cm_cols:
        cur.execute("ALTER TABLE chat_members ADD COLUMN hidden INTEGER DEFAULT 0;")

    # Blocked Users table
    cur.execute("""
    CREATE TABLE IF NOT EXISTS blocked_users (
        blocker_id INTEGER NOT NULL,
        blocked_id INTEGER NOT NULL,
        created_at INTEGER NOT NULL,
        PRIMARY KEY (blocker_id, blocked_id),
        FOREIGN KEY (blocker_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (blocked_id) REFERENCES users(id) ON DELETE CASCADE
    );
    """)
    cur.execute("CREATE INDEX IF NOT EXISTS idx_blocked_pair ON blocked_users(blocker_id, blocked_id);")

    # Realistic Channel columns on chats
    ch_cols = {r[1] for r in cur.execute("PRAGMA table_info(chats)").fetchall()}
    if "avatar_url" not in ch_cols:
        cur.execute("ALTER TABLE chats ADD COLUMN avatar_url TEXT DEFAULT '';")
    if "comments_enabled" not in ch_cols:
        cur.execute("ALTER TABLE chats ADD COLUMN comments_enabled INTEGER DEFAULT 1;")
    if "sign_messages" not in ch_cols:
        cur.execute("ALTER TABLE chats ADD COLUMN sign_messages INTEGER DEFAULT 0;")

    # Channel Post Unique Views
    for _col in (
        "ALTER TABLE chats ADD COLUMN invite_code TEXT DEFAULT '';",
        "ALTER TABLE chats ADD COLUMN is_public INTEGER DEFAULT 1;",
        "ALTER TABLE chats ADD COLUMN protect_content INTEGER DEFAULT 0;",
        "ALTER TABLE chats ADD COLUMN reactions_enabled INTEGER DEFAULT 1;",
    "ALTER TABLE chats ADD COLUMN slow_mode_seconds INTEGER DEFAULT 0;",
        "ALTER TABLE chats ADD COLUMN auto_delete_seconds INTEGER DEFAULT 0;",
        "ALTER TABLE chats ADD COLUMN welcome_message TEXT DEFAULT '';",
        "ALTER TABLE chats ADD COLUMN welcome_attachment_json TEXT DEFAULT '';",
        "ALTER TABLE chats ADD COLUMN allowed_reactions_json TEXT DEFAULT '';",
        "ALTER TABLE chats ADD COLUMN max_reactions INTEGER DEFAULT 11;",
        "ALTER TABLE chats ADD COLUMN paid_reactions_enabled INTEGER DEFAULT 0;",
        "ALTER TABLE chats ADD COLUMN discussion_chat_id INTEGER DEFAULT 0;",
        "ALTER TABLE chats ADD COLUMN discussion_members_only INTEGER DEFAULT 0;",
        "ALTER TABLE chat_members ADD COLUMN joined_at INTEGER DEFAULT 0;",
    "ALTER TABLE chats ADD COLUMN permissions_json TEXT DEFAULT '{\"sendMessages\":true,\"sendMedia\":true,\"addMembers\":true}';",
    ):
        try:
            cur.execute(_col)
        except Exception:
            pass
    try:
        for _r in cur.execute("SELECT id FROM chats WHERE type IN ('channel', 'group') AND (invite_code IS NULL OR invite_code = '')").fetchall():
            _code = "ch_" + secrets.token_urlsafe(8).replace("-", "").replace("_", "")[:10]
            cur.execute("UPDATE chats SET invite_code = ? WHERE id = ?", (_code, _r[0]))
    except Exception:
        pass

    cur.execute("""
    CREATE TABLE IF NOT EXISTS channel_events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        chat_id INTEGER NOT NULL,
        user_id INTEGER NOT NULL,
        event_type TEXT NOT NULL,
        source TEXT DEFAULT '',
        created_at INTEGER NOT NULL,
        FOREIGN KEY (chat_id) REFERENCES chats(id) ON DELETE CASCADE
    );
    """)
    cur.execute("CREATE INDEX IF NOT EXISTS idx_ch_events_chat_time ON channel_events(chat_id, created_at);")
    cur.execute("""
    CREATE TABLE IF NOT EXISTS channel_boosts (
        chat_id INTEGER NOT NULL,
        user_id INTEGER NOT NULL,
        created_at INTEGER NOT NULL,
        PRIMARY KEY (chat_id, user_id),
        FOREIGN KEY (chat_id) REFERENCES chats(id) ON DELETE CASCADE,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
    """)
    cur.execute("""
    CREATE TABLE IF NOT EXISTS message_views (
        message_id INTEGER NOT NULL,
        user_id INTEGER NOT NULL,
        viewed_at INTEGER NOT NULL,
        PRIMARY KEY (message_id, user_id),
        FOREIGN KEY (message_id) REFERENCES messages(id) ON DELETE CASCADE,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
    """)
    cur.execute("CREATE INDEX IF NOT EXISTS idx_msg_views_msg ON message_views(message_id);")

    # Channel Post Comments
    cur.execute("""
    CREATE TABLE IF NOT EXISTS channel_comments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        chat_id INTEGER NOT NULL,
        message_id INTEGER NOT NULL,
        user_id INTEGER NOT NULL,
        text TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        FOREIGN KEY (chat_id) REFERENCES chats(id) ON DELETE CASCADE,
        FOREIGN KEY (message_id) REFERENCES messages(id) ON DELETE CASCADE,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
    """)
    cur.execute("CREATE INDEX IF NOT EXISTS idx_ch_comments_msg ON channel_comments(message_id, id);")

    # Account Settings Extra Columns (v110)
    user_cols = {r[1] for r in cur.execute("PRAGMA table_info(users)").fetchall()}
    for col_name, col_def in [
        ("birthday", "TEXT DEFAULT ''"),
        ("birthday_privacy", "TEXT DEFAULT 'contacts'"),
        ("personal_channel_id", "INTEGER"),
        ("personal_channel_title", "TEXT DEFAULT ''"),
        ("automation_bot", "TEXT DEFAULT ''"),
        ("automation_enabled", "INTEGER DEFAULT 0"),
    ]:
        if col_name not in user_cols:
            cur.execute(f"ALTER TABLE users ADD COLUMN {col_name} {col_def}")

    # Privacy & Security JSON Column (v111)
    user_cols_p = {r[1] for r in cur.execute("PRAGMA table_info(users)").fetchall()}
    if "privacy_settings_json" not in user_cols_p:
        cur.execute("ALTER TABLE users ADD COLUMN privacy_settings_json TEXT DEFAULT '{}'")

    # Seed Official System @BotFather if missing
    existing_bf = cur.execute(
        "SELECT id FROM users WHERE LOWER(username) = 'botfather'"
    ).fetchone()

    if not existing_bf:
        bf_commands = json.dumps([
            {"command": "/newbot", "description": "Create a new bot & API token"},
            {"command": "/mybots", "description": "List & manage your bots"},
            {"command": "/setwebhook", "description": "Configure bot webhook URL"},
            {"command": "/help", "description": "Show Bot API guide"}
        ])
        cur.execute(
            """
            INSERT INTO users (
                phone, username, name, bio, avatar_color,
                is_bot, verified, bot_token, bot_commands_json,
                last_seen, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                None,
                "BotFather",
                "BotFather",
                "Official TeleClone bot to create and manage bots & HTTP API tokens.",
                "linear-gradient(135deg, #3390ec, #6c5ce7)",
                1,
                1,
                "SYSTEM_BOTFATHER_INTERNAL",
                bf_commands,
                int(time.time()),
                int(time.time()),
            ),
        )

    conn.commit()
    conn.close()


if __name__ == "__main__":
    init_db()
    print(f"✅ Database initialized successfully at: {DB_PATH}")