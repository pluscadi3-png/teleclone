(function () {
  "use strict";

  const S = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

  const ICONS = {
    telegram_logo: '<svg class="tg-ico tg-ico-logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z"/></svg>',
    verified: '<svg class="tg-ico tg-ico-verified" viewBox="0 0 24 24" aria-hidden="true"><path fill="#3390ec" d="M12 1.75l2.63 1.78 3.16-.17 1.38 2.86 2.86 1.38-.17 3.16L23.64 13.4l-1.78 2.63.17 3.16-2.86 1.38-1.38 2.86-3.16-.17L12 22.25l-2.63 1.01-3.16.17-1.38-2.86-2.86-1.38.17-3.16L.36 13.4l1.78-2.64-.17-3.16 2.86-1.38 1.38-2.86 3.16.17L12 1.75z"/><path d="M8.5 12.4l2.3 2.35 4.8-5.1" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    send: '<svg class="tg-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4l17.45-7.48a1 1 0 0 0 0-1.84L3.4 3.6a.993.993 0 0 0-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91z"/></svg>',
    phone_off: '<svg class="tg-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.71 15.67c-.4-.39-1.08-.85-2.06-1.36-.97-.51-2.04-.92-3.22-1.21-.39-.1-.78-.02-1.1.2l-1.92 1.35c-.22.15-.48.2-.73.13-1.74-.5-3.62-.5-5.36 0-.25.07-.51.02-.73-.13l-1.92-1.35c-.32-.22-.71-.3-1.1-.2-1.18.29-2.25.7-3.22 1.21-.98.51-1.66.97-2.06 1.36-.39.39-.44 1-.12 1.45l1.46 2.02c.31.43.87.6 1.36.41l2.89-1.14c.44-.17.74-.6.74-1.08v-1.26c2.01-.47 4.11-.47 6.12 0v1.26c0 .48.3.91.74 1.08l2.89 1.14c.49.19 1.05.02 1.36-.41l1.46-2.02c.32-.45.27-1.06-.12-1.45z"/></svg>',
    heart_filled: '<svg class="tg-ico tg-heart-liked" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
    heart: `<svg class="tg-ico" ${S}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,

    user: `<svg class="tg-ico" ${S}><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>`,
    users: `<svg class="tg-ico" ${S}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="3.5"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a3.5 3.5 0 0 1 0 6.74"/></svg>`,
    megaphone: `<svg class="tg-ico" ${S}><path d="M3 11v2a1 1 0 0 0 1 1h2l4.5 4.5a.8.8 0 0 0 1.3-.6V6.1a.8.8 0 0 0-1.3-.6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>`,
    bot: `<svg class="tg-ico" ${S}><rect x="3" y="8" width="18" height="11" rx="4"/><path d="M12 4v4"/><circle cx="12" cy="3" r="1" fill="currentColor" stroke="none"/><circle cx="9" cy="13.5" r="1.25" fill="currentColor" stroke="none"/><circle cx="15" cy="13.5" r="1.25" fill="currentColor" stroke="none"/></svg>`,
    contacts: `<svg class="tg-ico" ${S}><rect x="4" y="3" width="16" height="18" rx="3"/><circle cx="12" cy="10" r="2.7"/><path d="M7.5 17.2a4.8 4.8 0 0 1 9 0"/></svg>`,
    phone: `<svg class="tg-ico" ${S}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    bookmark: `<svg class="tg-ico" ${S}><path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v17l-6-4-6 4V4z"/></svg>`,
    settings: `<svg class="tg-ico" ${S}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    diamond: `<svg class="tg-ico" ${S}><path d="M6 3h12l4 6-10 12L2 9l4-6z"/><path d="M2 9h20"/><path d="M12 21L8.5 9 12 3l3.5 6L12 21z"/></svg>`,
    chat: `<svg class="tg-ico" ${S}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,

    pin: `<svg class="tg-ico" viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><g transform="rotate(45 12 12)"><path d="M8.5 3.2H15.5C16.16 3.2 16.6 3.65 16.6 4.3C16.6 4.95 16.16 5.4 15.5 5.4H14.5V10.2L17.3 13C17.8 13.5 17.45 14.4 16.7 14.4H12.9L12 21.2L11.1 14.4H7.3C6.55 14.4 6.2 13.5 6.7 13L9.5 10.2V5.4H8.5C7.84 5.4 7.4 4.95 7.4 4.3C7.4 3.65 7.84 3.2 8.5 3.2Z"/></g></svg>`,
    mute: `<svg class="tg-ico" ${S}><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>`,
    bell: `<svg class="tg-ico" ${S}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    bell_off: `<svg class="tg-ico" ${S}><path d="M13.73 21a2 2 0 0 1-3.46 0"/><path d="M18.63 13A17.89 17.89 0 0 1 18 8"/><path d="M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14"/><path d="M18 8a6 6 0 0 0-9.33-5"/><line x1="2" y1="2" x2="22" y2="22"/></svg>`,
    archive: `<svg class="tg-ico" ${S}><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/></svg>`,
    unarchive: `<svg class="tg-ico" ${S}><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/><path d="M12 16v-5"/><path d="M9.5 13.5L12 11l2.5 2.5"/></svg>`,
    trash: `<svg class="tg-ico" ${S}><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
    search: `<svg class="tg-ico" ${S}><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>`,
    timer: `<svg class="tg-ico" ${S}><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5"/><path d="M9 2h6"/><path d="M12 2v3"/></svg>`,
    clear: `<svg class="tg-ico" ${S}><path d="M20 20H7L3 16a2 2 0 0 1 0-2.83l9.17-9.17a2 2 0 0 1 2.83 0l5.66 5.66a2 2 0 0 1 0 2.83L13 20"/><path d="M6.5 10.5l7 7"/></svg>`,
    reply: `<svg class="tg-ico" ${S}><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>`,
    forward: `<svg class="tg-ico" ${S}><polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/></svg>`,
    edit: `<svg class="tg-ico" ${S}><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
    copy: `<svg class="tg-ico" ${S}><rect x="9" y="9" width="12" height="12" rx="2.2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    check: `<svg class="tg-ico" ${S}><polyline points="20 6 9 17 4 12"/></svg>`,
    check_circle: `<svg class="tg-ico" ${S}><circle cx="12" cy="12" r="9"/><path d="M8.5 12.2l2.3 2.3 4.7-4.8"/></svg>`,
    plus: `<svg class="tg-ico" ${S}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    logout: `<svg class="tg-ico" ${S}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
    block: `<svg class="tg-ico" ${S}><circle cx="12" cy="12" r="9"/><line x1="5.6" y1="5.6" x2="18.4" y2="18.4"/></svg>`,
    refresh: `<svg class="tg-ico" ${S}><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
    download: `<svg class="tg-ico" ${S}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    eye: `<svg class="tg-ico" ${S}><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>`,
    sparkle: `<svg class="tg-ico" ${S}><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>`,

    lock: `<svg class="tg-ico" ${S}><rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
    key: `<svg class="tg-ico" ${S}><circle cx="8" cy="15" r="4"/><path d="M10.85 12.15L19 4"/><path d="M18 5l2 2"/><path d="M15 8l2 2"/></svg>`,
    shield: `<svg class="tg-ico" ${S}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>`,
    palette: `<svg class="tg-ico" ${S}><path d="M12 2a10 10 0 0 0 0 20 2.5 2.5 0 0 0 2.5-2.5c0-.66-.25-1.26-.66-1.7a1.5 1.5 0 0 1 1.1-2.52H17a5 5 0 0 0 5-5c0-4.57-4.48-8.28-10-8.28z"/><circle cx="7.5" cy="10.5" r="1" fill="currentColor" stroke="none"/><circle cx="11" cy="7.5" r="1" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.5" r="1" fill="currentColor" stroke="none"/></svg>`,
    database: `<svg class="tg-ico" ${S}><ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>`,
    folder: `<svg class="tg-ico" ${S}><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
    laptop: `<svg class="tg-ico" ${S}><rect x="3" y="4" width="18" height="12" rx="2"/><line x1="2" y1="20" x2="22" y2="20"/></svg>`,
    battery: `<svg class="tg-ico" ${S}><rect x="2" y="7" width="18" height="10" rx="2"/><line x1="22" y1="11" x2="22" y2="13"/><path d="M11 10l-1.5 2.5h3L11 15"/></svg>`,
    moon: `<svg class="tg-ico" ${S}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    photo: `<svg class="tg-ico" ${S}><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.5" fill="currentColor" stroke="none"/><path d="M21 15.5l-5-5-9.5 9.5"/></svg>`,
    camera: `<svg class="tg-ico" ${S}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
    document: `<svg class="tg-ico" ${S}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`,
    poll: `<svg class="tg-ico" ${S}><rect x="4" y="13" width="4" height="7" rx="1"/><rect x="10" y="5" width="4" height="15" rx="1"/><rect x="16" y="9" width="4" height="11" rx="1"/></svg>`,
    location: `<svg class="tg-ico" ${S}><path d="M21 10c0 6.5-9 12-9 12S3 16.5 3 10a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    calendar: `<svg class="tg-ico" ${S}><rect x="3" y="5" width="18" height="16" rx="2.5"/><line x1="16" y1="3" x2="16" y2="7"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    keyboard: `<svg class="tg-ico" ${S}><rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M10 13h.01M14 13h.01M18 13h.01"/><line x1="8" y1="16" x2="16" y2="16"/></svg>`,
    menu: `<svg class="tg-ico" ${S}><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>`,
    mic: `<svg class="tg-ico" ${S}><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>`,
    speaker: `<svg class="tg-ico" ${S}><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.5a9 9 0 0 1 0 13"/></svg>`,
    video: `<svg class="tg-ico" ${S}><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2.5"/></svg>`
  };

  window.TgIcons = {
    get: function (name) { return ICONS[name] || ""; },
    map: ICONS
  };

  const EMOJI_TO_ICON = {
    "👤": "user", "👥": "users", "📢": "megaphone", "🤖": "bot", "📇": "contacts",
    "📞": "phone", "🔖": "bookmark", "⚙": "settings", "💎": "diamond", "💬": "chat",
    "📌": "pin", "🔇": "mute", "🔔": "bell", "🔕": "bell_off", "📦": "archive",
    "📤": "unarchive", "🗑": "trash", "🔍": "search", "⏱": "timer", "🧹": "clear",
    "↩": "reply", "↪": "forward", "✏": "edit", "📋": "copy", "✓": "check",
    "☑": "check_circle", "➕": "plus", "🚪": "logout", "🚫": "block", "✅": "check_circle",
    "♻": "refresh", "🔒": "lock", "🔑": "key", "🛡": "shield", "🎨": "palette",
    "💾": "database", "📁": "folder", "💻": "laptop", "🔋": "battery", "🌙": "moon",
    "🖼": "photo", "📷": "camera", "📄": "document", "📊": "poll", "📍": "location",
    "📅": "calendar", "⌨": "keyboard", "☰": "menu", "🎙": "mic", "🔊": "speaker",
    "📹": "video", "⬇": "download", "👁": "eye", "✨": "sparkle", "🟢": "laptop",
    "❤": "heart_filled", "🤍": "heart", "➤": "send", "✈": "telegram_logo"
  };

  const SETTINGS_BADGES = {
    "🎨": ["palette", "tg-b-blue"],
    "🔒": ["lock", "tg-b-gray"],
    "🔔": ["bell", "tg-b-red"],
    "💾": ["database", "tg-b-green"],
    "📁": ["folder", "tg-b-cyan"],
    "💻": ["laptop", "tg-b-orange"],
    "🟢": ["laptop", "tg-b-green"],
    "🔋": ["battery", "tg-b-amber"],
    "💎": ["diamond", "tg-b-ton"],
    "🌙": ["moon", "tg-b-indigo"],
    "🔑": ["key", "tg-b-purple"],
    "🛡": ["shield", "tg-b-blue"]
  };

  const ATTACH_BADGES = {
    "photo": ["photo", "tg-att-blue"],
    "file": ["document", "tg-att-purple"],
    "poll": ["poll", "tg-att-amber"],
    "location": ["location", "tg-att-green"],
    "silent": ["bell_off", "tg-att-slate"],
    "schedule": ["calendar", "tg-att-sky"]
  };

  const LEADING_RE = /^[\s]*([👤👥📢🤖📇📞🔖⚙💎💬📌🔇🔔🔕📦📤🗑🔍⏱🧹↩↪✏📋✓☑➕🚪🚫✅♻🔒🔑🛡🎨💾📁💻🔋🌙🖼📷📄📊📍📅⌨☰🎙🔊📹⬇👁✨🟢❤🤍➤✈])\uFE0F?\s*/u;

  function parseLeading(text) {
    const m = String(text || "").match(LEADING_RE);
    return m ? { sym: m[1], rest: String(text).slice(m[0].length) } : null;
  }

  function replaceLeadingTextNode(el, wrapBadge) {
    if (!el || el.querySelector(".tg-ico")) return;
    // Find first non-empty text node
    let tn = null;
    for (let i = 0; i < el.childNodes.length; i++) {
      const n = el.childNodes[i];
      if (n.nodeType === 3 && n.nodeValue && n.nodeValue.trim()) {
        tn = n;
        break;
      }
    }
    if (!tn) return;
    const hit = parseLeading(tn.nodeValue);
    if (!hit) return;
    const key = EMOJI_TO_ICON[hit.sym];
    if (!key || !ICONS[key]) return;

    const html = wrapBadge
      ? `<span class="tg-att-badge ${wrapBadge}">${ICONS[key]}</span>`
      : ICONS[key];
    const tpl = document.createElement("template");
    tpl.innerHTML = html;
    el.insertBefore(tpl.content.firstChild, tn);
    tn.nodeValue = hit.rest;
  }

  function replacePureIcon(el, iconKey, extraClass) {
    if (!el || !ICONS[iconKey]) return;
    if (el.dataset.tgIco === iconKey && el.querySelector(".tg-ico")) return;
    el.innerHTML = ICONS[iconKey];
    if (extraClass) {
      const svg = el.querySelector("svg");
      if (svg) svg.classList.add(extraClass);
    }
    el.dataset.tgIco = iconKey;
  }

  function upgradeRoot(root) {
    if (!root || root.nodeType !== 1) return;

    const q = (sel) => {
      const list = Array.from(root.querySelectorAll(sel));
      if (root.matches && root.matches(sel)) list.unshift(root);
      return list;
    };

    // 1. Verified, Pin, Mute badges
    q(".verified-badge").forEach((el) => replacePureIcon(el, "verified"));
    q(".pin-icon").forEach((el) => replacePureIcon(el, "pin"));
    q(".mute-icon").forEach((el) => replacePureIcon(el, "mute"));

    // 2. Drawer & Archive icons
    q(".drawer-icon").forEach((el) => {
      if (el.querySelector(".tg-ico")) return;
      const hit = parseLeading(el.textContent);
      if (hit && EMOJI_TO_ICON[hit.sym]) replacePureIcon(el, EMOJI_TO_ICON[hit.sym]);
    });
    q(".archive-icon-box").forEach((el) => {
      if (!el.querySelector(".tg-ico") && el.textContent.includes("📦")) replacePureIcon(el, "archive");
    });

    // 3. Settings colorful rounded-square icon badges
    q(".settings-row-icon").forEach((el) => {
      if (el.querySelector(".tg-ico")) return;
      const hit = parseLeading(el.textContent);
      if (!hit) return;
      const cfg = SETTINGS_BADGES[hit.sym];
      if (cfg) {
        el.classList.add(cfg[1]);
        replacePureIcon(el, cfg[0]);
      } else if (EMOJI_TO_ICON[hit.sym]) {
        replacePureIcon(el, EMOJI_TO_ICON[hit.sym]);
      }
    });

    // 4. Attach menu colorful circular badges
    q(".attach-item").forEach((el) => {
      if (el.querySelector(".tg-ico")) return;
      const kind = el.dataset.attach || el.dataset.sendMode || "";
      const badge = ATTACH_BADGES[kind] ? ATTACH_BADGES[kind][1] : "tg-att-blue";
      replaceLeadingTextNode(el, badge);
    });

    // 5. Menus, Context items, Dropdowns, Profile More menus, Action buttons
    q(
      ".fab-menu-item, .context-item, .chat-dropdown-item, " +
      "[data-pf-more], [data-up-more], [data-more], " +
      ".tc-acc-opt-btn > span:first-child, .poll-question, " +
      ".primary-btn, .secondary-btn, .danger-btn, .profile-add-post-btn, " +
      ".avatar-lb-btn, .wallet-action-btn, .file-timer-btn, .call-top-badge"
    ).forEach((el) => replaceLeadingTextNode(el, null));

    // 6. Pure-icon single-glyph buttons & containers
    q(".msg-file-icon, .staged-file-thumb, .tc-pf-ch-ico, .info-action-pill > span:first-child, .settings-row-arrow").forEach((el) => {
      if (el.querySelector(".tg-ico, .msg-upload-mini-spin")) return;
      const txt = el.textContent.trim();
      const hit = parseLeading(txt);
      if (hit && !hit.rest.trim() && EMOJI_TO_ICON[hit.sym]) {
        replacePureIcon(el, EMOJI_TO_ICON[hit.sym]);
      }
    });

    // 7. System avatars (BotFather 🤖, Saved Messages 🔖, Channel 📢)
    q(".avatar").forEach((el) => {
      if (el.querySelector("img, .tg-ico")) return;
      const txt = el.textContent.trim();
      if (txt === "🤖") replacePureIcon(el, "bot", "tg-ico-avatar");
      else if (txt === "🔖") replacePureIcon(el, "bookmark", "tg-ico-avatar");
      else if (txt === "📢") replacePureIcon(el, "megaphone", "tg-ico-avatar");
    });

    // 8. Specific static & live-toggled IDs
    const idMap = {
      "auth-logo": "telegram_logo",
      "lock-now-btn": "lock",
      "reply-kb-toggle-btn": "keyboard",
      "story-send-reply-btn": "send",
      "call-mute-btn": "mic",
      "call-speaker-btn": "speaker",
      "call-video-btn": "video",
      "call-end-btn": "phone_off"
    };
    Object.keys(idMap).forEach((id) => {
      const el = document.getElementById(id);
      if (el && !el.querySelector(".tg-ico")) replacePureIcon(el, idMap[id]);
    });

    q(".auth-logo").forEach((el) => replacePureIcon(el, "telegram_logo"));
    q(".passcode-lock-icon").forEach((el) => replacePureIcon(el, "lock"));

    const botMenuGlyph = document.querySelector("#bot-menu-btn > span:first-child");
    if (botMenuGlyph && botMenuGlyph.textContent.trim() === "☰") {
      replacePureIcon(botMenuGlyph, "menu");
    }

    // Composer 1-tap camera button added by liveBridge.js
    q("button.icon-btn").forEach((btn) => {
      if (btn.querySelector(".tg-ico, svg")) return;
      const t = btn.textContent.trim();
      if (t === "📷") replacePureIcon(btn, "camera");
      else if (t === "📞") replacePureIcon(btn, "phone");
      else if (t === "🗑️" || t === "🗑") replacePureIcon(btn, "trash");
      else if (t === "🔒") replacePureIcon(btn, "lock");
    });

    // Dynamic Story Like button (toggles between ❤️ and 🤍)
    const likeBtn = document.getElementById("story-like-btn");
    if (likeBtn && !likeBtn.querySelector(".tg-ico")) {
      const t = likeBtn.textContent.trim();
      if (t === "❤️" || t === "❤") replacePureIcon(likeBtn, "heart_filled");
      else if (t === "🤍") replacePureIcon(likeBtn, "heart");
    }
  }

  let scheduled = false;
  const pending = new Set();

  function flush() {
    scheduled = false;
    pending.forEach((node) => upgradeRoot(node));
    pending.clear();
  }

  function schedule(node) {
    if (!node || node.nodeType !== 1) return;
    // Skip pure message text bubbles & emoji picker for zero overhead
    if (node.closest && node.closest("#emoji-picker, .emoji-picker, .quick-reactions-row")) return;
    pending.add(node);
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(flush);
    }
  }

  function boot() {
    upgradeRoot(document.body);
    /* TC_TGICONS_PERF_V146 */
    const mo = new MutationObserver((muts) => {
      if (window._tcAnimatingOpen || window._tcIsScrolling) return;
      const mc = document.getElementById("messages-container");
      for (let i = 0; i < muts.length; i++) {
        const m = muts[i];
        if (mc && m.target && mc.contains(m.target)) continue;
        if (m.type === "childList") {
          for (let j = 0; j < m.addedNodes.length; j++) {
            const n = m.addedNodes[j];
            if (n.nodeType === 1) schedule(n);
          }
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
