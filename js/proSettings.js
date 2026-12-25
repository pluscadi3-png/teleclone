(() => {
  "use strict";

  const MAX_ACCOUNTS = 3;
  const ACCOUNTS_KEY = "tc_saved_accounts_v1";
  const JWT_KEY_CACHE = "tc_detected_jwt_key";
  const PREFS_KEY = "tc_user_prefs_v1";
  const PASSCODE_KEY = "tc_passcode_hash_v1";
  const WALLPAPER_IMG_KEY = "tc_custom_wallpaper_img";

  const DEFAULT_PREFS = {
    theme: "oled",
    bubbleColor: "theme",
    wallpaper: "default",
    fontSize: 15,
    animations: true,
    enterToSend: true,
    phonePrivacy: "everybody",
    lastSeen: "everybody",
    profilePhotoPrivacy: "everybody",
    forwardLinkPrivacy: "everybody",
    notifSound: true,
    notifVibrate: true,
    notifTone: "chime",
    notifPreview: true,
    notifBadges: true,
    autoDownloadPhotos: true,
    autoDownloadVideos: false,
    autoDownloadVoice: true,
    powerSaving: false,
    hiddenFolders: []
  };

  const WALLPAPERS = [
    { id: "default", label: "Default", css: "none" },
    { id: "midnight", label: "Midnight", css: "radial-gradient(circle at 20% 20%, #1e1b4b 0%, #0b0c12 65%, #05060a 100%)" },
    { id: "ocean", label: "Deep Ocean", css: "linear-gradient(160deg, #0b192c 0%, #0d2b45 50%, #09131f 100%)" },
    { id: "forest", label: "Forest", css: "linear-gradient(160deg, #0b1f17 0%, #133827 52%, #07120d 100%)" },
    { id: "nebula", label: "Purple Glow", css: "linear-gradient(155deg, #24103a 0%, #14122b 52%, #090912 100%)" },
    { id: "sunset", label: "Warm Dusk", css: "linear-gradient(160deg, #2c1522 0%, #1d1527 52%, #0e0c14 100%)" },
    { id: "aurora", label: "Aurora", css: "radial-gradient(circle at 18% 20%, rgba(16,185,129,0.42), transparent 52%), radial-gradient(circle at 82% 78%, rgba(99,102,241,0.45), transparent 55%), linear-gradient(160deg, #060d14 0%, #0d1b2a 55%, #09131d 100%)" },
    { id: "sunset_dusk", label: "Sunset", css: "radial-gradient(circle at 20% 18%, rgba(245,158,11,0.38), transparent 52%), radial-gradient(circle at 80% 82%, rgba(239,68,68,0.34), transparent 55%), linear-gradient(155deg, #160c08 0%, #24130d 55%, #12090a 100%)" },
    { id: "crimson_glow", label: "Crimson", css: "radial-gradient(circle at 75% 22%, rgba(244,63,94,0.36), transparent 52%), radial-gradient(circle at 20% 85%, rgba(136,19,55,0.42), transparent 55%), linear-gradient(160deg, #12060a 0%, #210b13 55%, #0d0508 100%)" },
    { id: "cyber_wave", label: "Cyber", css: "radial-gradient(circle at 15% 25%, rgba(6,182,212,0.38), transparent 52%), radial-gradient(circle at 85% 75%, rgba(59,130,246,0.36), transparent 55%), linear-gradient(160deg, #040d14 0%, #091e2c 55%, #040b12 100%)" },
    { id: "velvet_rose", label: "Rose", css: "radial-gradient(circle at 25% 20%, rgba(236,72,153,0.34), transparent 50%), radial-gradient(circle at 80% 80%, rgba(168,85,247,0.34), transparent 54%), linear-gradient(160deg, #140812 0%, #210f20 55%, #0f0710 100%)" },
    { id: "emerald_mist", label: "Emerald", css: "radial-gradient(circle at 30% 15%, rgba(34,197,94,0.34), transparent 50%), radial-gradient(circle at 75% 85%, rgba(20,184,166,0.3), transparent 55%), linear-gradient(160deg, #05110b 0%, #0b2217 55%, #040d09 100%)" }
  ];

  const ICONS = {
    qr: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM19 14h2v2h-2zM14 19h2v2h-2zM19 19h2v2h-2z"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="11" cy="11" r="7.5"/><line x1="20" y1="20" x2="16.4" y2="16.4"/></svg>`,
    dots: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="12" cy="19" r="1.9"/></svg>`,
    camera: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="3.6"/></svg>`,
    back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
    chev: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12zm0 2c-3.8 0-7.5 1.9-7.5 4.7V20h15v-1.3c0-2.8-3.7-4.7-7.5-4.7z"/></svg>`,
    chat: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h3v3l4.2-3H20a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM7 10h10v1.8H7V10zm0 3.5h7v1.8H7v-1.8z"/></svg>`,
    key: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.65 10A6 6 0 1 0 7 18a5.96 5.96 0 0 0 5.65-4H16v3h2v-3h2v-4h-7.35zM7 14a2 2 0 1 1 2-2 2 2 0 0 1-2 2z"/></svg>`,
    bell: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 10v4h4l5 5V5L7 10H3zm13.5 2A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>`,
    pie: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11 2v9h9a9 9 0 1 1-9-9zm2 0a9 9 0 0 1 9 9h-9V2z"/></svg>`,
    folder: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-8l-2-2z"/></svg>`,
    bolt: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`
  };

  let currentUser = null;
  let activeSubPage = null; // null | "account" | "chat" | "privacy" | "notifications" | "storage" | "folders" | "power"
  let searchMode = false;
  let searchQuery = "";
  let isRenderingSettings = false;
  let audioCtx = null;

  // ===== Helpers =====
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function toast(msg) {
    if (window.App && typeof window.App.showToast === "function") {
      window.App.showToast(msg);
      return;
    }
    let t = document.getElementById("tcQuickToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "tcQuickToast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._tid);
    t._tid = setTimeout(() => t.classList.remove("show"), 2500);
  }

  function detectJwtKey() {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || k === ACCOUNTS_KEY || k === JWT_KEY_CACHE || k === "tc_offline_token_sig") continue;
      const v = localStorage.getItem(k) || "";
      if (v.startsWith("eyJ") && v.split(".").length === 3) {
        localStorage.setItem(JWT_KEY_CACHE, k);
        return k;
      }
    }
    return localStorage.getItem(JWT_KEY_CACHE) || "teleclone_jwt";
  }

  function getActiveToken() {
    const key = detectJwtKey();
    return localStorage.getItem(key) || "";
  }

  function setActiveToken(token) {
    const key = detectJwtKey();
    if (token) localStorage.setItem(key, token);
    else localStorage.removeItem(key);
  }

  async function apiReq(url, opts = {}) {
    const token = opts.token !== undefined ? opts.token : getActiveToken();
    const headers = { ...(opts.headers || {}) };
    if (token) headers.Authorization = `Bearer ${token}`;
    const isFD = opts.body instanceof FormData;
    if (opts.body && !isFD && typeof opts.body === "object") {
      headers["Content-Type"] = "application/json";
    }
    const res = await fetch(url, {
      method: opts.method || "GET",
      headers,
      body: opts.body && !isFD && typeof opts.body === "object" ? JSON.stringify(opts.body) : opts.body
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || data.message || `Request failed (${res.status})`);
    return data;
  }

  function getPrefs() {
    try {
      const raw = JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
      return { ...DEFAULT_PREFS, ...raw };
    } catch (_) {
      return { ...DEFAULT_PREFS };
    }
  }

  function savePrefs(patch) {
    const next = { ...getPrefs(), ...patch };
    localStorage.setItem(PREFS_KEY, JSON.stringify(next));
    applyPreferences(next);
    return next;
  }

  // ===== 1. Multi-Account Storage (Max 3 Accounts) =====
  function getSavedAccounts() {
    try {
      const arr = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
      return Array.isArray(arr) ? arr.slice(0, MAX_ACCOUNTS) : [];
    } catch (_) {
      return [];
    }
  }

  function setSavedAccounts(list) {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list.slice(0, MAX_ACCOUNTS)));
  }

  function upsertSavedAccount(userObj, token) {
    if (!userObj || !token) return getSavedAccounts();
    const list = getSavedAccounts();
    const uid = String(userObj.id || userObj.user_id || "");
    const phone = String(userObj.phone || "");
    const entry = {
      id: uid,
      name: userObj.name || userObj.fullName || userObj.username || "User",
      username: String(userObj.username || "").replace(/^@/, ""),
      phone,
      bio: userObj.bio || "",
      avatarUrl: userObj.avatarUrl || userObj.avatar_url || "",
      color: userObj.avatarColor || userObj.avatar_color || userObj.color || "linear-gradient(135deg,#f59e0b,#ea580c)",
      token
    };

    const idx = list.findIndex(
      (a) => (uid && String(a.id) === uid) || (phone && a.phone === phone) || a.token === token
    );
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...entry };
    } else if (list.length < MAX_ACCOUNTS) {
      list.push(entry);
    } else {
      throw new Error(`Maximum of ${MAX_ACCOUNTS} accounts allowed`);
    }
    setSavedAccounts(list);
    return list;
  }

  async function clearApiOfflineCache() {
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({ type: "CLEAR_API_CACHE" });
      }
      if ("caches" in window) {
        await caches.delete("teleclone-api-v1");
      }
    } catch (_) {}
  }

  async function switchToAccount(account) {
    if (!account || !account.token) return;
    if (window._tcSwitchingAccount) return;
    window._tcSwitchingAccount = true;
    document.body.classList.add("tc-acc-switching");

    try {
      toast(`Switching to ${account.name}...`);
      await clearApiOfflineCache();
      setActiveToken(account.token);
      currentUser = account;
      activeSubPage = null;
      searchMode = false;

      const ok =
        typeof window.LiveBridgeHotSwitch === "function"
          ? await window.LiveBridgeHotSwitch(account.token)
          : false;

      if (!ok) {
        window.location.reload();
        return;
      }

      // Close side drawer if open
      const navDrawer = document.getElementById("nav-drawer");
      const drawerOv = document.getElementById("drawer-overlay");
      if (navDrawer) navDrawer.classList.remove("open");
      if (drawerOv) drawerOv.classList.add("hidden");

      // Switch smoothly to Chats tab so new account chats show immediately
      const chatsTabBtn = document.querySelector('.bottom-nav-item[data-btab="chats"]');
      if (chatsTabBtn) chatsTabBtn.click();

      syncCurrentAccountProfile().catch(() => {});
      toast(`Switched to ${account.name}`);
    } finally {
      window._tcSwitchingAccount = false;
      requestAnimationFrame(() => {
        setTimeout(() => document.body.classList.remove("tc-acc-switching"), 80);
      });
    }
  }

  async function removeOrLogoutAccount(targetId, isActive) {
    const list = getSavedAccounts();
    const remaining = list.filter((a) => String(a.id) !== String(targetId));
    setSavedAccounts(remaining);

    if (!isActive) {
      toast("Account removed");
      renderSettingsView();
      return;
    }

    await clearApiOfflineCache();
    if (remaining.length > 0) {
      await switchToAccount(remaining[0]);
    } else {
      setActiveToken("");
      toast("Logged out");
      setTimeout(() => window.location.reload(), 160);
    }
  }

  async function syncCurrentAccountProfile() {
    const token = getActiveToken();
    if (!token) return null;

    // Pehle saved list se instant fallback uthayein (offline support)
    const saved = getSavedAccounts().find((a) => a.token === token);
    if (saved && !currentUser) currentUser = saved;

    if (navigator.onLine) {
      try {
        const res = await apiReq("/api/auth/me", { token });
        const u = res.user || res;
        if (u && (u.id || u.username || u.name)) {
          currentUser = {
            id: String(u.id || u.user_id || ""),
            name: u.name || u.username || "User",
            username: String(u.username || "").replace(/^@/, ""),
            phone: u.phone || "",
            email: u.email || "",
            bio: u.bio || "",
            avatarUrl: u.avatarUrl || u.avatar_url || "",
            color: u.avatarColor || u.avatar_color || "linear-gradient(135deg,#6366f1,#3b82f6)",
            birthday: u.birthday || "",
            birthdayPrivacy: u.birthdayPrivacy || "contacts",
            personalChannelId: u.personalChannelId || null,
            personalChannelTitle: u.personalChannelTitle || "",
            automationBot: u.automationBot || "",
            automationEnabled: Boolean(u.automationEnabled),
            token
          };
          upsertSavedAccount(currentUser, token);
          try {
  const priv = await apiReq("/api/auth/privacy", { token });
  if (priv && priv.phonePrivacy) {
    savePrefs({ phonePrivacy: priv.phonePrivacy });
  }
} catch (_) {}
        }
      } catch (_) {}
    }
    return currentUser;
  }

  // ===== 2. Apply Live Preferences (Themes, Wallpapers, Font Size, Folders, Power Save) =====
  function applyPreferences(prefsInput) {
    const p = prefsInput || getPrefs();
    const root = document.documentElement;
    const body = document.body;

    // Theme (10 Premium Themes - v118)
    const ALL_THEME_CLASSES = [
      "tc-theme-oled", "tc-theme-dark", "tc-theme-blue", "tc-theme-light",
      "tc-theme-crimson", "tc-theme-sunset", "tc-theme-cyber",
      "tc-theme-forest", "tc-theme-rose", "tc-theme-arctic"
    ];
    const activeTheme = p.theme || "oled";
    const targetCls = `tc-theme-${activeTheme}`;
    ALL_THEME_CLASSES.forEach((cls) => {
      if (cls !== targetCls && body.classList.contains(cls)) body.classList.remove(cls);
    });
    if (!body.classList.contains(targetCls)) body.classList.add(targetCls);
    const isLightTheme = activeTheme === "light" || activeTheme === "arctic";
    const nextDataTheme = isLightTheme ? "light" : "dark";
    const themeChanged = root.getAttribute("data-theme") !== nextDataTheme;
    if (themeChanged) {
      root.classList.add("tc-theme-switching");
      clearTimeout(window._tcThemeSwTimer);
      window._tcThemeSwTimer = setTimeout(() => root.classList.remove("tc-theme-switching"), 240);
      root.setAttribute("data-theme", nextDataTheme);
    }
    if (body.getAttribute("data-theme") !== nextDataTheme) body.setAttribute("data-theme", nextDataTheme);
    if (root.getAttribute("data-tc-theme") !== activeTheme) root.setAttribute("data-tc-theme", activeTheme);
    let metaTheme = document.querySelector('meta[name="theme-color"]');
    if (!metaTheme) {
      metaTheme = document.createElement("meta");
      metaTheme.name = "theme-color";
      document.head.appendChild(metaTheme);
    }
    metaTheme.setAttribute("content", isLightTheme ? (activeTheme === "arctic" ? "#f4f9fd" : "#ffffff") : "#0b0c0e");
    root.style.setProperty("--tc-msg-font-size", `${Number(p.fontSize) || 15}px`);
    root.style.setProperty("--tc-bubble-radius", `${Number(p.bubbleRadius) || 16}px`);

    // Outgoing & Incoming Theme Palettes (v118)
    const themePalettes = {
      oled:    { bg: "linear-gradient(155deg, #5a9c3b 0%, #4b8630 58%, #3d7026 100%)", solid: "#4b8630", accent: "#7bc65b" },
      dark:    { bg: "linear-gradient(155deg, #7462e8 0%, #6150d4 58%, #5040ba 100%)", solid: "#6150d4", accent: "#8c7dff" },
      blue:    { bg: "linear-gradient(155deg, #3288d6 0%, #2674bd 58%, #1e62a3 100%)", solid: "#2674bd", accent: "#3ea6ff" },
      crimson: { bg: "linear-gradient(155deg, #e11d48 0%, #be123c 58%, #9f1239 100%)", solid: "#be123c", accent: "#fb7185" },
      sunset:  { bg: "linear-gradient(155deg, #ea8c22 0%, #d47112 58%, #b85b0a 100%)", solid: "#d47112", accent: "#fbbf24" },
      cyber:   { bg: "linear-gradient(155deg, #0891b2 0%, #0e7490 58%, #155e75 100%)", solid: "#0e7490", accent: "#22d3ee" },
      forest:  { bg: "linear-gradient(155deg, #10b981 0%, #059669 58%, #047857 100%)", solid: "#059669", accent: "#34d399" },
      rose:    { bg: "linear-gradient(155deg, #db2777 0%, #be185d 58%, #9d174d 100%)", solid: "#be185d", accent: "#f472b6" },
      arctic:  { bg: "linear-gradient(155deg, #e1f2fe 0%, #cde9fd 100%)", solid: "#d6edfd", accent: "#0284c7", text: "#0f172a", meta: "#0369a1", isPastel: true },
      light:   { bg: "linear-gradient(155deg, #effdde 0%, #e1f7cb 100%)", solid: "#e6f9d4", accent: "#3390ec", text: "#111b21", meta: "#4fae4e", isPastel: true }
    };
    const customPalettes = {
      green:   { bg: "linear-gradient(155deg, #5a9c3b 0%, #4b8630 58%, #3d7026 100%)", solid: "#4b8630", accent: "#7bc65b" },
      amber:   { bg: "linear-gradient(155deg, #e08a2b 0%, #c6721a 58%, #a65c12 100%)", solid: "#c6721a", accent: "#fbbf24" },
      blue:    { bg: "linear-gradient(155deg, #3288d6 0%, #2674bd 58%, #1e62a3 100%)", solid: "#2674bd", accent: "#3ea6ff" },
      purple:  { bg: "linear-gradient(155deg, #7b66eb 0%, #6651d6 58%, #5340ba 100%)", solid: "#6651d6", accent: "#9583ff" },
      teal:    { bg: "linear-gradient(155deg, #25968a 0%, #1d7f74 58%, #16685f 100%)", solid: "#1d7f74", accent: "#3cc4b5" },
      crimson: { bg: "linear-gradient(155deg, #e11d48 0%, #be123c 58%, #9f1239 100%)", solid: "#be123c", accent: "#fb7185" },
      rose:    { bg: "linear-gradient(155deg, #db2777 0%, #be185d 58%, #9d174d 100%)", solid: "#be185d", accent: "#f472b6" },
      cyan:    { bg: "linear-gradient(155deg, #0891b2 0%, #0e7490 58%, #155e75 100%)", solid: "#0e7490", accent: "#22d3ee" },
      slate:   { bg: "linear-gradient(155deg, #475569 0%, #334155 58%, #1e293b 100%)", solid: "#334155", accent: "#94a3b8" }
    };
    const basePal = themePalettes[activeTheme] || themePalettes.oled;
    const activePal = (p.bubbleColor && p.bubbleColor !== "theme" && customPalettes[p.bubbleColor]) || basePal;
    const usePastelOut = Boolean(activePal.isPastel);
    root.style.setProperty("--tc-out-bubble-bg", activePal.bg);
    root.style.setProperty("--tc-out-bubble-solid", activePal.solid);
    root.style.setProperty("--tc-theme-accent", activePal.accent);
    root.style.setProperty("--tc-out-text-color", usePastelOut ? activePal.text : "#ffffff");
    root.style.setProperty("--tc-out-meta-color", usePastelOut ? activePal.meta : "rgba(255, 255, 255, 0.78)");
    body.classList.toggle("tc-pastel-out-bubble", usePastelOut);
    body.classList.toggle("tc-custom-dark-bubble", isLightTheme && !usePastelOut);

    // Wallpaper
    const customImg = localStorage.getItem(WALLPAPER_IMG_KEY) || "";
    if (p.wallpaper === "custom" && customImg) {
      root.style.setProperty("--tc-chat-wallpaper", `url("${customImg}") center/cover no-repeat`);
      body.classList.add("tc-has-wallpaper");
    } else {
      const wp = WALLPAPERS.find((w) => w.id === p.wallpaper);
      if (wp && wp.css !== "none") {
        root.style.setProperty("--tc-chat-wallpaper", wp.css);
        body.classList.add("tc-has-wallpaper");
      } else {
        root.style.setProperty("--tc-chat-wallpaper", "none");
        body.classList.remove("tc-has-wallpaper");
      }
    }

    // Power Saving & Animations
    body.classList.toggle("tc-power-save", Boolean(p.powerSaving || !p.animations));
    body.classList.toggle("tc-hide-badges", !p.notifBadges);

    // Chat Folders visibility
    const hidden = new Set(Array.isArray(p.hiddenFolders) ? p.hiddenFolders : []);
    document.querySelectorAll("#folders-bar [data-folder], .folder-tab[data-folder], #folder-tabs button").forEach((btn) => {
      const fid = (btn.dataset.folder || btn.textContent || "").trim().toLowerCase();
      if (fid === "all") return;
      btn.style.display = hidden.has(fid) ? "none" : "";
    });
  }


  /* === TC_THEME_SYNC_V160 === */
  window._tcSyncProThemeMode = function (mode) {
    try {
      const p = getPrefs();
      const isLight = mode === "light";
      const curIsLight = p.theme === "light" || p.theme === "arctic";
      if (isLight && !curIsLight) {
        if (p.theme) localStorage.setItem("tc_last_dark_theme", p.theme);
        savePrefs({ theme: "light" });
      } else if (!isLight && curIsLight) {
        const prevDark = localStorage.getItem("tc_last_dark_theme") || "oled";
        savePrefs({ theme: prevDark === "light" || prevDark === "arctic" ? "oled" : prevDark });
      } else {
        applyPreferences(p);
      }
    } catch (_) {}
  };

  // ===== 3. Sound Notification Synth (Zero external audio files needed) =====
  function playNotifSound(toneName) {
    const p = getPrefs();
    const tone = toneName || p.notifTone || "chime";
    if (tone === "muted") return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (tone === "pop") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.09);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (tone === "crystal") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(1046, now);
        osc.frequency.setValueAtTime(1318, now + 0.09);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.start(now);
        osc.stop(now + 0.29);
      } else {
        osc.type = "sine";
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.setValueAtTime(880, now + 0.08);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch (_) {}
  }

  // ===== 4. Real 4-Digit Passcode Lock Screen =====
  function hashPin(pin) {
    let h = 2166136261;
    const s = `tc_salt_${pin}_91`;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return String(h >>> 0);
  }

  function hasPasscode() {
    return Boolean(localStorage.getItem(PASSCODE_KEY));
  }

  function showPasscodeLockScreen() {
    if (!hasPasscode() || document.getElementById("tcLockOverlay")) return;
    let entered = "";

    const ov = document.createElement("div");
    ov.id = "tcLockOverlay";
    ov.className = "tc-lock-overlay";
    ov.innerHTML = `
      <div class="tc-lock-box">
        <div class="tc-lock-ico">${ICONS.lock}</div>
        <div class="tc-lock-title">Enter Passcode</div>
        <div class="tc-lock-sub" id="tcLockSub">TeleClone is locked</div>
        <div class="tc-lock-dots" id="tcLockDots">
          <span></span><span></span><span></span><span></span>
        </div>
        <div class="tc-lock-pad">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "⌫"]
            .map((k) =>
              k === ""
                ? `<div></div>`
                : `<button type="button" class="tc-lock-key" data-key="${k}">${k}</button>`
            )
            .join("")}
        </div>
      </div>
    `;

    const dots = ov.querySelectorAll("#tcLockDots span");
    const sub = ov.querySelector("#tcLockSub");

    function updateDots() {
      dots.forEach((d, idx) => d.classList.toggle("filled", idx < entered.length));
    }

    ov.addEventListener("click", (e) => {
      const btn = e.target.closest(".tc-lock-key");
      if (!btn) return;
      const k = btn.dataset.key;
      if (k === "⌫") {
        entered = entered.slice(0, -1);
        updateDots();
        return;
      }
      if (entered.length >= 4) return;
      entered += k;
      updateDots();

      if (entered.length === 4) {
        if (hashPin(entered) === localStorage.getItem(PASSCODE_KEY)) {
          ov.remove();
        } else {
          sub.textContent = "Wrong passcode, try again";
          sub.style.color = "#f87171";
          if (navigator.vibrate) navigator.vibrate([70, 50, 70]);
          ov.querySelector("#tcLockDots").classList.add("shake");
          setTimeout(() => {
            entered = "";
            updateDots();
            ov.querySelector("#tcLockDots")?.classList.remove("shake");
          }, 420);
        }
      }
    });

    document.body.appendChild(ov);
  }

  // ===== 5. Profile Photo Upload Helper =====
  function pickAndUploadProfilePhoto() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = async () => {
      const file = input.files && input.files[0];
      if (!file) return;
      toast("Uploading photo...");
      try {
        // 1. Pehle /api/upload par bhejein
        const fd = new FormData();
        fd.append("file", file, file.name || "avatar.jpg");
        const up = await apiReq("/api/upload", { method: "POST", body: fd });
        const photoUrl = (up.attachment && up.attachment.src) || up.src || up.url || "";

        // 2. /api/profile/photo update karein (JSON, fallback FormData)
        let savedUrl = photoUrl;
        try {
          const r = await apiReq("/api/profile/photo", {
            method: "PUT",
            body: { avatarUrl: photoUrl, avatar_url: photoUrl, url: photoUrl }
          });
          if (r.user && (r.user.avatarUrl || r.user.avatar_url)) {
            savedUrl = r.user.avatarUrl || r.user.avatar_url;
          }
        } catch (_) {
          const fd2 = new FormData();
          fd2.append("file", file, file.name || "avatar.jpg");
          const r2 = await apiReq("/api/profile/photo", { method: "PUT", body: fd2 });
          if (r2.user && (r2.user.avatarUrl || r2.user.avatar_url)) {
            savedUrl = r2.user.avatarUrl || r2.user.avatar_url;
          }
        }

        if (currentUser && savedUrl) {
          currentUser.avatarUrl = savedUrl;
          upsertSavedAccount(currentUser, getActiveToken());
        }
        toast("Profile photo updated!");
        renderSettingsView();
        if (window.App && typeof window.App.renderAll === "function") window.App.renderAll();
      } catch (err) {
        toast(err.message || "Failed to update photo");
      }
    };
    input.click();
  }

  // ===== 6. Add Account OTP Modal (Up to 3 Accounts) =====
  function openAddAccountModal() {
    const saved = getSavedAccounts();
    if (saved.length >= MAX_ACCOUNTS) {
      toast(`Maximum ${MAX_ACCOUNTS} accounts allowed. Please log out of one account first.`);
      return;
    }

    const old = document.getElementById("tcAddAccBackdrop");
    if (old) old.remove();

    let step = "phone"; // phone | otp | register
    let pendingPhone = "";
    let demoOtpCode = "";

    const backdrop = document.createElement("div");
    backdrop.id = "tcAddAccBackdrop";
    backdrop.className = "tc-st-modal-backdrop";
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.remove();
    });

    function renderStep() {
      backdrop.innerHTML = `
        <div class="tc-st-modal-card">
          <div class="tc-st-modal-head">
            <h3>Add Account (${saved.length}/${MAX_ACCOUNTS})</h3>
            <button type="button" class="tc-st-circle-btn" id="tcAddAccClose">${ICONS.close}</button>
          </div>
          ${
            step === "phone"
              ? `
                <p class="tc-st-modal-desc">Enter another phone number — your existing accounts will stay signed in.</p>
                <input id="tcAddAccPhone" class="tc-st-input" type="tel" placeholder="+92 300 1234567" value="${esc(pendingPhone)}" autocomplete="tel" />
                <div class="tc-st-modal-err" id="tcAddAccErr"></div>
                <button type="button" class="tc-st-primary-btn" id="tcAddAccSendOtp">Continue</button>
              `
              : `
                <p class="tc-st-modal-desc">Verify OTP code (${esc(pendingPhone)})</p>
                ${demoOtpCode ? `<div class="tc-st-otp-hint">Verification Code: <strong>${esc(demoOtpCode)}</strong></div>` : ""}
                <input id="tcAddAccOtp" class="tc-st-input" type="text" inputmode="numeric" maxlength="6" placeholder="5-digit OTP code" value="${esc(demoOtpCode)}" />
                ${
                  step === "register"
                    ? `
                      <input id="tcAddAccName" class="tc-st-input" type="text" placeholder="Your Full Name" />
                      <input id="tcAddAccUser" class="tc-st-input" type="text" placeholder="Username (optional)" />
                    `
                    : ""
                }
                <div class="tc-st-modal-err" id="tcAddAccErr"></div>
                <button type="button" class="tc-st-primary-btn" id="tcAddAccVerify">${step === "register" ? "Create & Switch Account" : "Login & Switch"}</button>
              `
          }
        </div>
      `;

      backdrop.querySelector("#tcAddAccClose").onclick = () => backdrop.remove();
      const errEl = backdrop.querySelector("#tcAddAccErr");

      if (step === "phone") {
        const btn = backdrop.querySelector("#tcAddAccSendOtp");
        btn.onclick = async () => {
          const ph = (backdrop.querySelector("#tcAddAccPhone").value || "").trim();
          if (ph.length < 7) {
            errEl.textContent = "Please enter a valid phone number";
            return;
          }
          btn.disabled = true;
          btn.textContent = "Sending OTP...";
          errEl.textContent = "";
          try {
            const res = await apiReq("/api/auth/request-otp", {
              method: "POST",
              token: "",
              body: { phone: ph }
            });
            pendingPhone = res.phone || ph;
            demoOtpCode = res.demoOtp || "";
            step = res.isNewUser ? "register" : "otp";
            renderStep();
          } catch (err) {
            errEl.textContent = err.message;
            btn.disabled = false;
            btn.textContent = "Continue";
          }
        };
      } else {
        const btn = backdrop.querySelector("#tcAddAccVerify");
        btn.onclick = async () => {
          const code = (backdrop.querySelector("#tcAddAccOtp").value || "").trim();
          const nameInput = backdrop.querySelector("#tcAddAccName");
          const userInput = backdrop.querySelector("#tcAddAccUser");
          const name = nameInput ? nameInput.value.trim() : null;
          const username = userInput ? userInput.value.trim() : null;

          if (!code) {
            errEl.textContent = "Please enter the OTP code";
            return;
          }
          btn.disabled = true;
          btn.textContent = "Verifying...";
          errEl.textContent = "";

          try {
            const res = await apiReq("/api/auth/verify-otp", {
              method: "POST",
              token: "",
              body: { phone: pendingPhone, code, name: name || null, username: username || null }
            });

            if (res.needsRegistration) {
              step = "register";
              renderStep();
              return;
            }

            if (!res.token || !res.user) throw new Error("Login failed");
            upsertSavedAccount(res.user, res.token);
            backdrop.remove();
            await clearApiOfflineCache();
            setActiveToken(res.token);
            toast(`Logged in as ${res.user.name || "Account"}`);
            setTimeout(() => window.location.reload(), 180);
          } catch (err) {
            errEl.textContent = err.message;
            btn.disabled = false;
            btn.textContent = step === "register" ? "Create & Switch Account" : "Login & Switch";
          }
        };
      }
    }

    renderStep();
    document.body.appendChild(backdrop);
  }

  // ===== 7. QR Code Profile Share Modal =====
  function openQrModal() {
    const old = document.getElementById("tcQrBackdrop");
    if (old) old.remove();

    const u = currentUser || { name: "User", username: "", phone: "" };
    const handle = u.username ? `@${u.username}` : u.phone || u.name;
    const shareLink = `${window.location.origin}/?u=${encodeURIComponent(u.username || u.name)}`;

    // Deterministic clean visual QR pattern seeded from username
    let seed = 7;
    for (let i = 0; i < handle.length; i++) seed = (seed * 31 + handle.charCodeAt(i)) % 9973;
    const cells = [];
    for (let r = 0; r < 11; r++) {
      for (let c = 0; c < 11; c++) {
        const corner = (r < 3 && c < 3) || (r < 3 && c > 7) || (r > 7 && c < 3);
        const on = corner || ((seed + r * 17 + c * 29 + r * c * 7) % 3 !== 0);
        if (on) cells.push(`<rect x="${c * 14 + 12}" y="${r * 14 + 12}" width="11" height="11" rx="2.5" fill="#7bc65b"/>`);
      }
    }

    const backdrop = document.createElement("div");
    backdrop.id = "tcQrBackdrop";
    backdrop.className = "tc-st-modal-backdrop";
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.remove();
    });

    backdrop.innerHTML = `
      <div class="tc-st-modal-card" style="text-align:center;">
        <div class="tc-st-modal-head">
          <h3>My QR Code</h3>
          <button type="button" class="tc-st-circle-btn" id="tcQrClose">${ICONS.close}</button>
        </div>
        <div class="tc-qr-frame">
          <svg viewBox="0 0 178 178" width="178" height="178">${cells.join("")}</svg>
        </div>
        <div style="font-size:17px;font-weight:700;margin-top:10px;">${esc(u.name)}</div>
        <div style="font-size:13.5px;color:#7bc65b;margin:4px 0 14px;">${esc(handle)}</div>
        <button type="button" class="tc-st-primary-btn" id="tcQrCopyBtn">Copy Profile Link</button>
      </div>
    `;
    backdrop.querySelector("#tcQrClose").onclick = () => backdrop.remove();
    backdrop.querySelector("#tcQrCopyBtn").onclick = () => {
      navigator.clipboard?.writeText(u.username ? `@${u.username}` : shareLink).catch(() => {});
      toast("Username copied!");
    };
    document.body.appendChild(backdrop);
  }

  // ===== 8. Main Settings Home UI (Exact Screenshot Design) =====
  function renderSettingsHome(panel) {
    const u = currentUser || { name: "User", username: "", phone: "", avatarUrl: "", color: "linear-gradient(135deg,#6366f1,#3b82f6)" };
    const activeToken = getActiveToken();
    const accounts = getSavedAccounts();
    const otherAccounts = accounts.filter((a) => a.token !== activeToken);

    const avatarInner = u.avatarUrl
      ? `<img src="${esc(u.avatarUrl)}" alt="${esc(u.name)}" class="tc-st-av-img" />`
      : `<div class="tc-st-av-fallback" style="background:${esc(u.color)}">${esc((u.name || "U").trim()[0].toUpperCase())}</div>`;

    const subLineParts = [];
    if (u.phone) subLineParts.push(u.phone);
    if (u.username) subLineParts.push(`@${u.username}`);
    const subLine = subLineParts.join(" • ") || "Tap Account to edit profile";

    const menuItems = [
      { id: "account", icon: ICONS.user, bg: "#2e96f5", title: "Account", sub: "Number, Username, Bio" },
      { id: "chat", icon: ICONS.chat, bg: "#f59e0b", title: "Chat Settings", sub: "Wallpaper, Night Mode, Animations" },
      { id: "privacy", icon: ICONS.key, bg: "#49c65c", title: "Privacy & Security", sub: "Phone Number, Passcode Lock, Last Seen" },
      { id: "notifications", icon: ICONS.bell, bg: "#ef4444", title: "Notifications", sub: "Sounds, Calls, Badges" },
      { id: "storage", icon: ICONS.pie, bg: "#3b82f6", title: "Data and Storage", sub: "Media download settings" },
      { id: "folders", icon: ICONS.folder, bg: "#0ea5e9", title: "Chat Folders", sub: "Manage tabs & filters" },
      { id: "power", icon: ICONS.bolt, bg: "#f97316", title: "Power Saving", sub: "Animations & battery optimization" }
    ];

    const q = searchQuery.trim().toLowerCase();
    const visibleItems = q
      ? menuItems.filter((it) => it.title.toLowerCase().includes(q) || it.sub.toLowerCase().includes(q))
      : menuItems;

    panel.innerHTML = `
      <div class="tc-st-root">
        <div class="tc-st-topbar">
          <button type="button" class="tc-st-float-btn" id="tcStQrBtn" title="QR Code">${ICONS.qr}</button>
          <div class="tc-st-float-pill">
            <button type="button" class="tc-st-pill-ico" id="tcStSearchBtn" title="Search Settings">${ICONS.search}</button>
            <button type="button" class="tc-st-pill-ico" id="tcStMoreBtn" title="More">${ICONS.dots}</button>
          </div>
          <div class="tc-st-more-menu hidden" id="tcStMoreMenu">
            ${accounts.length < MAX_ACCOUNTS ? `<button type="button" data-more="add">➕ Add Account (${accounts.length}/${MAX_ACCOUNTS})</button>` : ""}
            <button type="button" data-more="edit">✏️ Edit Info</button>
            <button type="button" data-more="photo">📷 Set Profile Photo</button>
            ${hasPasscode() ? `<button type="button" data-more="lock">🔒 Lock App Now</button>` : ""}
            <button type="button" class="danger" data-more="logout">🚪 Log Out</button>
          </div>
        </div>

        ${
          searchMode
            ? `
              <div class="tc-st-searchbar">
                <span>${ICONS.search}</span>
                <input id="tcStSearchInput" type="text" placeholder="Search settings..." value="${esc(searchQuery)}" autocomplete="off" />
                <button type="button" id="tcStSearchClose">${ICONS.close}</button>
              </div>
            `
            : `
              <div class="tc-st-hero">
                <div class="tc-st-avatar-wrap">
                  <div class="tc-st-avatar" id="tcStAvatarClick">${avatarInner}</div>
                  <button type="button" class="tc-st-cam-badge" id="tcStCamBadge" title="Change Photo">${ICONS.camera}</button>
                </div>
                <div class="tc-st-name">${esc(u.name)}</div>
                <div class="tc-st-handle">${esc(subLine)}</div>
              </div>

              <div class="tc-st-card tc-st-accounts-card">
                <div class="tc-st-card-label">
                  <span>Accounts</span>
                  <span class="tc-st-acc-quota">${accounts.length}/${MAX_ACCOUNTS}</span>
                </div>
                ${
                  otherAccounts
                    .map((acc) => {
                      const av = acc.avatarUrl
                        ? `<img src="${esc(acc.avatarUrl)}" alt="" />`
                        : `<div class="tc-st-mini-fb" style="background:${esc(acc.color)}">${esc((acc.name || "A")[0].toUpperCase())}</div>`;
                      return `
                        <div class="tc-st-acc-row" data-switch-token="${esc(acc.token)}">
                          <div class="tc-st-mini-av">${av}</div>
                          <div class="tc-st-acc-info">
                            <div class="tc-st-acc-name">${esc(acc.name)}</div>
                            <div class="tc-st-acc-sub">${esc(acc.username ? `@${acc.username}` : acc.phone)}</div>
                          </div>
                          <span class="tc-st-acc-badge">Switch</span>
                          <span class="tc-st-chev">${ICONS.chev}</span>
                        </div>
                      `;
                    })
                    .join("")
                }
                ${
                  accounts.length < MAX_ACCOUNTS
                    ? `
                      <button type="button" class="tc-st-add-acc-row" id="tcStAddAccountBtn">
                        <span class="tc-st-add-ico">${ICONS.plus}</span>
                        <span>Add Account</span>
                      </button>
                    `
                    : `<div class="tc-st-acc-limit">All 3 account slots active</div>`
                }
              </div>
            `
        }

        <div class="tc-st-card tc-st-menu-card">
          ${
            visibleItems.length
              ? visibleItems
                  .map(
                    (it) => `
                <button type="button" class="tc-st-row" data-st-page="${it.id}">
                  <span class="tc-st-row-ico" style="background:${it.bg}">${it.icon}</span>
                  <span class="tc-st-row-text">
                    <span class="tc-st-row-title">${esc(it.title)}</span>
                    <span class="tc-st-row-sub">${esc(it.sub)}</span>
                  </span>
                </button>
              `
                  )
                  .join("")
              : `<div class="tc-st-empty">No matching settings found</div>`
          }
        </div>
      </div>
    `;

    // Bind events
    panel.querySelector("#tcStQrBtn").onclick = openQrModal;

    panel.querySelector("#tcStSearchBtn").onclick = () => {
      searchMode = !searchMode;
      if (!searchMode) searchQuery = "";
      renderSettingsView();
      const inp = panel.querySelector("#tcStSearchInput");
      if (inp) inp.focus();
    };

    const sInput = panel.querySelector("#tcStSearchInput");
    if (sInput) {
      sInput.oninput = () => {
        searchQuery = sInput.value;
        renderSettingsView();
        const fresh = panel.querySelector("#tcStSearchInput");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(fresh.value.length, fresh.value.length);
        }
      };
    }
    const sClose = panel.querySelector("#tcStSearchClose");
    if (sClose) {
      sClose.onclick = () => {
        searchMode = false;
        searchQuery = "";
        renderSettingsView();
      };
    }

    const moreMenu = panel.querySelector("#tcStMoreMenu");
    panel.querySelector("#tcStMoreBtn").onclick = (e) => {
      e.stopPropagation();
      moreMenu.classList.toggle("hidden");
    };
    moreMenu.onclick = (e) => {
      const btn = e.target.closest("[data-more]");
      if (!btn) return;
      moreMenu.classList.add("hidden");
      const act = btn.dataset.more;
      if (act === "add") openAddAccountModal();
      else if (act === "edit") {
        activeSubPage = "account";
        renderSettingsView();
      } else if (act === "photo") pickAndUploadProfilePhoto();
      else if (act === "lock") showPasscodeLockScreen();
      else if (act === "logout") removeOrLogoutAccount(u.id, true);
    };

    const camBtn = panel.querySelector("#tcStCamBadge");
    if (camBtn) camBtn.onclick = pickAndUploadProfilePhoto;

    const avClick = panel.querySelector("#tcStAvatarClick");
    if (avClick) {
      avClick.onclick = () => {
        if (u.avatarUrl && window.TCChatEnhancements) {
          window.TCChatEnhancements.openMediaViewer("photo", u.avatarUrl, u.name);
        } else {
          pickAndUploadProfilePhoto();
        }
      };
    }

    const addBtn = panel.querySelector("#tcStAddAccountBtn");
    if (addBtn) addBtn.onclick = openAddAccountModal;

    panel.querySelectorAll("[data-switch-token]").forEach((row) => {
      row.onclick = () => {
        const acc = accounts.find((a) => a.token === row.dataset.switchToken);
        if (acc) switchToAccount(acc);
      };
    });

    panel.querySelectorAll("[data-st-page]").forEach((btn) => {
      btn.onclick = () => {
        activeSubPage = btn.dataset.stPage;
        renderSettingsView();
      };
    });
  }

  // ===== 9. Working Sub-Pages =====
  async function computeCacheStats() {
    let mediaBytes = 0;
    let mediaCount = 0;
    let apiBytes = 0;
    if ("caches" in window) {
      try {
        const mc = await caches.open("teleclone-media-v1");
        const keys = await mc.keys();
        mediaCount = keys.length;
        for (const req of keys) {
          const res = await mc.match(req);
          if (res) {
            const cl = Number(res.headers.get("Content-Length") || 0);
            if (cl > 0) mediaBytes += cl;
            else {
              const blob = await res.clone().blob();
              mediaBytes += blob.size;
            }
          }
        }
      } catch (_) {}
      try {
        const ac = await caches.open("teleclone-api-v1");
        const keys = await ac.keys();
        for (const req of keys) {
          const res = await ac.match(req);
          if (res) {
            const blob = await res.clone().blob();
            apiBytes += blob.size;
          }
        }
      } catch (_) {}
    }
    return { mediaBytes, mediaCount, apiBytes };
  }

  function formatBytes(bytes) {
    if (!bytes) return "0 KB";
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }

  function renderSubHeader(title) {
    return `
      <div class="tc-st-subhead">
        <button type="button" class="tc-st-float-btn" id="tcStBackBtn">${ICONS.back}</button>
        <h2>${esc(title)}</h2>
      </div>
    `;
  }

  function renderSubPage(panel) {
    const p = getPrefs();
    const u = currentUser || { name: "", username: "", phone: "", bio: "" };

    if (activeSubPage === "account") {
      const saved = getSavedAccounts();
      const activeTok = getActiveToken();
      const otherAccounts = saved.filter((a) => a.token !== activeTok);
      const remainingSlots = Math.max(0, MAX_ACCOUNTS - saved.length);

      const fullParts = String(u.name || "").trim().split(/\s+/).filter(Boolean);
      const firstNameVal = fullParts[0] || "";
      const lastNameVal = fullParts.slice(1).join(" ");
      const bioVal = String(u.bio || "").slice(0, 70);
      const bioLeft = Math.max(0, 70 - bioVal.length);

      const formatPhonePretty = (ph) => {
        const s = String(ph || "").trim();
        const mPk = s.match(/^\+92(\d{3})(\d{7})$/);
        if (mPk) return `+92 ${mPk[1]} ${mPk[2]}`;
        return s || "Add phone number";
      };

      const formatBirthdayPretty = (iso) => {
        if (!iso) return "";
        const m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})$/);
        if (!m) return iso;
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const mo = months[Math.max(0, Math.min(11, parseInt(m[2], 10) - 1))];
        return `${parseInt(m[3], 10)} ${mo} ${m[1]}`;
      };

      const bdayPriv = u.birthdayPrivacy || "contacts";
      const bdayPrivText =
        bdayPriv === "everybody"
          ? "Everybody can see your birthday."
          : bdayPriv === "nobody"
          ? "Nobody can see your birthday."
          : "Only your contacts can see your birthday.";

      const bdayPretty = formatBirthdayPretty(u.birthday);
      const autoBotClean = String(u.automationBot || "").replace(/^@/, "");
      const chTitle = u.personalChannelTitle || "";

      const getAccInitials = (nm) => {
        const pts = String(nm || "U").trim().split(/\s+/).filter(Boolean);
        return (pts.length >= 2 ? pts[0][0] + pts[1][0] : (pts[0] || "U").slice(0, 2)).toUpperCase();
      };

      panel.innerHTML = `
        <div class="tc-st-root tc-acc-oled-root">
          <div class="tc-acc-head-wrap">
            ${renderSubHeader("Account")}
            <button type="button" class="tc-acc-save-fab hidden" id="tcAccQuickSave" title="Save changes">✓</button>
          </div>

          <!-- 1. Your Name -->
          <div class="tc-acc-card">
            <div class="tc-acc-sec-lbl">Your name</div>
            <input id="tcAccFirstName" class="tc-acc-field" type="text" maxlength="32" placeholder="First name" value="${esc(firstNameVal)}" />
            <div class="tc-acc-divider"></div>
            <input id="tcAccLastName" class="tc-acc-field" type="text" maxlength="32" placeholder="Last name (optional)" value="${esc(lastNameVal)}" />
          </div>

          <!-- 2. Bio (70 chars) -->
          <div class="tc-acc-card tc-acc-bio-card">
            <input id="tcAccBio" class="tc-acc-field tc-acc-bio-inp" type="text" maxlength="70" placeholder="Bio" value="${esc(bioVal)}" />
            <span class="tc-acc-bio-count" id="tcAccBioCount">${bioLeft}</span>
          </div>
          <div class="tc-acc-caption">A few words about you.</div>

          <!-- 3. Your Info -->
          <div class="tc-acc-card">
            <div class="tc-acc-sec-lbl">Your Info</div>

            <button type="button" class="tc-acc-row" id="tcAccPhoneRow">
              <span class="tc-acc-ico green">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.36 11.36 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z"/></svg>
              </span>
              <span class="tc-acc-row-body">
                <span class="tc-acc-row-title">${esc(formatPhonePretty(u.phone))}</span>
                <span class="tc-acc-row-sub">Tap to change phone number</span>
              </span>
            </button>

            <button type="button" class="tc-acc-row" id="tcAccUsernameRow">
              <span class="tc-acc-ico orange">
                <span style="font-size:18px;font-weight:800;line-height:1;">@</span>
              </span>
              <span class="tc-acc-row-body">
                <span class="tc-acc-row-title">${u.username ? "@" + esc(u.username) : "None"}</span>
                <span class="tc-acc-row-sub">Username</span>
              </span>
            </button>

            <button type="button" class="tc-acc-row" id="tcAccBirthdayRow">
              <span class="tc-acc-ico blue">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 6a2 2 0 0 0 2-2c0-.38-.1-.73-.29-1.03L12 0l-1.71 2.97c-.19.3-.29.65-.29 1.03 0 1.1.9 2 2 2zm4.6 9.99-1.07-1.07-1.08 1.07c-1.3 1.3-3.58 1.31-4.89 0l-1.07-1.07-1.09 1.07C6.75 16.64 5.88 17 4.96 17c-.73 0-1.4-.23-1.96-.61V21c0 .55.45 1 1 1h16c.55 0 1-.45 1-1v-4.61c-.56.38-1.23.61-1.96.61-.92 0-1.79-.36-2.44-1.01zM18 9h-5V7h-2v2H6c-1.66 0-3 1.34-3 3v1.54c0 1.08.88 1.96 1.96 1.96.52 0 1.02-.2 1.38-.57l2.14-2.13 2.13 2.13c.74.74 2.03.74 2.77 0l2.14-2.13 2.13 2.13c.37.37.86.57 1.38.57 1.08 0 1.96-.88 1.96-1.96V12C21 10.34 19.66 9 18 9z"/></svg>
              </span>
              <span class="tc-acc-row-body">
                <span class="tc-acc-row-title">${bdayPretty ? esc(bdayPretty) : "Add Birthday"}</span>
                ${bdayPretty ? `<span class="tc-acc-row-sub">Date of Birth</span>` : ""}
              </span>
            </button>
          </div>
          <div class="tc-acc-caption">
            ${esc(bdayPrivText)}
            <button type="button" class="tc-acc-inline-link" id="tcAccBdayPrivBtn">Change &rsaquo;</button>
          </div>

          <!-- 4. Personal Channel & Chat Automation -->
          <div class="tc-acc-card">
            <button type="button" class="tc-acc-row" id="tcAccChannelRow">
              <span class="tc-acc-ico orange">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M18 11v2h4v-2h-4zm-2 6.61c.96.71 2.21 1.65 3.2 2.39.4-.53.8-1.07 1.2-1.6-.99-.74-2.24-1.68-3.2-2.4-.4.54-.8 1.08-1.2 1.61zM20.4 5.6c-.4-.53-.8-1.07-1.2-1.6-.99.74-2.24 1.68-3.2 2.4.4.53.8 1.07 1.2 1.6.96-.72 2.21-1.65 3.2-2.4zM4 9c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h1v4h2v-4h1l5 3V6L8 9H4zm11.5 3c0-1.33-.58-2.53-1.5-3.35v6.69c.92-.81 1.5-2.01 1.5-3.34z"/></svg>
              </span>
              <span class="tc-acc-row-body">
                <span class="tc-acc-row-title">Personal channel</span>
              </span>
              <span class="tc-acc-row-right">${chTitle ? esc(chTitle) : "Add"}</span>
            </button>

            <button type="button" class="tc-acc-row" id="tcAccAutoRow">
              <span class="tc-acc-ico purple">
                <span class="tc-acc-ai-glyph">✦Ai</span>
              </span>
              <span class="tc-acc-row-body">
                <span class="tc-acc-row-title">
                  Chat Automation
                  <span class="tc-acc-new-pill">NEW</span>
                </span>
              </span>
              ${u.automationEnabled && autoBotClean ? `<span class="tc-acc-row-right">@${esc(autoBotClean)}</span>` : ""}
            </button>
          </div>
          <div class="tc-acc-caption">Add a bot to answer messages on your behalf.</div>

          <!-- 5. Multi-Account Switcher -->
          <div class="tc-acc-card">
            <button type="button" class="tc-acc-row ${remainingSlots === 0 ? "is-dim" : ""}" id="tcAccAddRow">
              <span class="tc-acc-add-ico">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>
              </span>
              <span class="tc-acc-row-body">
                <span class="tc-acc-row-title green-txt">Add Account</span>
              </span>
            </button>

            ${otherAccounts
              .map((a) => {
                const avHtml = a.avatarUrl
                  ? `<img src="${esc(a.avatarUrl)}" alt="" onerror="this.remove()" />`
                  : `<span>${esc(getAccInitials(a.name))}</span>`;
                const unreadNum = Number(a.unreadCount || 0);
                return `
                  <button type="button" class="tc-acc-row tc-acc-other-row" data-acc-switch="${esc(a.token)}">
                    <span class="tc-acc-mini-av" style="background:${esc(a.color || "linear-gradient(135deg,#f59e0b,#ea580c)")}">${avHtml}</span>
                    <span class="tc-acc-row-body">
                      <span class="tc-acc-row-title">${esc(a.name || "Account")}</span>
                    </span>
                    <span class="tc-acc-switch-right">
                      ${unreadNum > 0 ? `<span class="tc-acc-unread-pill">${unreadNum}</span>` : ""}
                      <span class="tc-acc-chev">&rsaquo;</span>
                    </span>
                  </button>
                `;
              })
              .join("")}
          </div>
          <div class="tc-acc-caption">
            ${
              remainingSlots > 0
                ? `You can add ${remainingSlots} additional account${remainingSlots === 1 ? "" : "s"}. <span class="tc-acc-green-hi">Up to ${MAX_ACCOUNTS} accounts</span> supported.`
                : `All <span class="tc-acc-green-hi">${MAX_ACCOUNTS} account slots</span> are active.`
            }
          </div>

          <!-- 6. Log Out -->
          <div class="tc-acc-card tc-acc-logout-card">
            <button type="button" class="tc-acc-row tc-acc-logout-row" id="tcAccLogoutBtn">
              <span class="tc-acc-logout-ico">
                <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
              </span>
              <span class="tc-acc-row-body">
                <span class="tc-acc-row-title danger-txt">Log Out</span>
              </span>
            </button>
          </div>
        </div>
      `;

      // Shared profile saver helper
      const saveAccountPatch = async (patchObj, successMsg = "Account updated!") => {
        const res = await apiReq("/api/auth/profile", {
          method: "PUT",
          body: patchObj
        });
        if (res && res.user) {
          const nu = res.user;
          currentUser = {
            ...currentUser,
            name: nu.name || currentUser.name,
            username: String(nu.username || "").replace(/^@/, ""),
            phone: nu.phone !== undefined ? nu.phone : currentUser.phone,
            bio: nu.bio !== undefined ? nu.bio : currentUser.bio,
            birthday: nu.birthday !== undefined ? nu.birthday : currentUser.birthday,
            birthdayPrivacy: nu.birthdayPrivacy || currentUser.birthdayPrivacy || "contacts",
            personalChannelId: nu.personalChannelId !== undefined ? nu.personalChannelId : currentUser.personalChannelId,
            personalChannelTitle: nu.personalChannelTitle !== undefined ? nu.personalChannelTitle : currentUser.personalChannelTitle,
            automationBot: nu.automationBot !== undefined ? nu.automationBot : currentUser.automationBot,
            automationEnabled: nu.automationEnabled !== undefined ? Boolean(nu.automationEnabled) : currentUser.automationEnabled
          };
          upsertSavedAccount(currentUser, getActiveToken());
        }
        toast(successMsg);
        if (window.App && typeof window.App.renderAll === "function") window.App.renderAll();
        renderSettingsView();
      };

      const openAccountSheet = (title, bodyHtml, onBind) => {
        const old = document.getElementById("tcAccSheetModal");
        if (old) old.remove();
        const ov = document.createElement("div");
        ov.id = "tcAccSheetModal";
        ov.className = "tc-acc-sheet-backdrop";
        ov.innerHTML = `
          <div class="tc-acc-sheet">
            <div class="tc-acc-sheet-head">
              <h4>${esc(title)}</h4>
              <button type="button" class="tc-acc-sheet-x" data-acc-x>&times;</button>
            </div>
            <div class="tc-acc-sheet-body">${bodyHtml}</div>
          </div>
        `;
        const closeSheet = () => ov.remove();
        ov.onclick = (e) => { if (e.target === ov) closeSheet(); };
        ov.querySelector("[data-acc-x]").onclick = closeSheet;
        document.body.appendChild(ov);
        if (typeof onBind === "function") onBind(ov, closeSheet);
      };

      // Name + Bio live counter & Quick Save button
      const fnInp = panel.querySelector("#tcAccFirstName");
      const lnInp = panel.querySelector("#tcAccLastName");
      const bioInp = panel.querySelector("#tcAccBio");
      const bioCnt = panel.querySelector("#tcAccBioCount");
      const saveFab = panel.querySelector("#tcAccQuickSave");

      const checkDirty = () => {
        const combined = [fnInp.value.trim(), lnInp.value.trim()].filter(Boolean).join(" ");
        const dirty = combined !== String(u.name || "").trim() || bioInp.value.trim() !== bioVal.trim();
        saveFab.classList.toggle("hidden", !dirty);
      };

      const commitNameBio = async () => {
        const combined = [fnInp.value.trim(), lnInp.value.trim()].filter(Boolean).join(" ");
        if (!combined) {
          toast("First name cannot be empty");
          return;
        }
        saveFab.disabled = true;
        try {
          await saveAccountPatch({ name: combined, bio: bioInp.value.trim().slice(0, 70) }, "Profile saved!");
        } catch (err) {
          toast(err.message || "Update failed");
          saveFab.disabled = false;
        }
      };

      fnInp.oninput = checkDirty;
      lnInp.oninput = checkDirty;
      bioInp.oninput = () => {
        bioCnt.textContent = String(Math.max(0, 70 - bioInp.value.length));
        checkDirty();
      };
      [fnInp, lnInp, bioInp].forEach((inp) => {
        inp.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            if (!saveFab.classList.contains("hidden")) commitNameBio();
          }
        });
      });
      saveFab.onclick = commitNameBio;

      // Phone Number Modal
      panel.querySelector("#tcAccPhoneRow").onclick = () => {
        openAccountSheet(
          "Change Phone Number",
          `
            <div class="tc-acc-sheet-hint">Enter your phone number with country code (e.g. +923001234567).</div>
            <input type="tel" id="tcAccEditPhone" class="tc-acc-sheet-inp" value="${esc(u.phone || "")}" placeholder="+92 300 1234567" />
            <div class="tc-acc-sheet-acts">
              ${u.phone ? `<button type="button" class="tc-acc-sbtn ghost" id="tcAccCopyPhone">Copy</button>` : ""}
              <button type="button" class="tc-acc-sbtn primary" id="tcAccSavePhone">Save Number</button>
            </div>
          `,
          (ov, closeSheet) => {
            const cp = ov.querySelector("#tcAccCopyPhone");
            if (cp) cp.onclick = () => { navigator.clipboard?.writeText(u.phone).catch(() => {}); toast("Phone copied!"); };
            ov.querySelector("#tcAccSavePhone").onclick = async () => {
              const val = ov.querySelector("#tcAccEditPhone").value.trim();
              if (!val) { toast("Enter a valid phone number"); return; }
              try {
                await saveAccountPatch({ phone: val }, "Phone number updated!");
                closeSheet();
              } catch (err) { toast(err.message || "Could not update phone"); }
            };
          }
        );
      };

      // Username Modal
      panel.querySelector("#tcAccUsernameRow").onclick = () => {
        openAccountSheet(
          "Username",
          `
            <div class="tc-acc-sheet-hint">Choose a unique @username (4–32 letters, numbers, or underscore).</div>
            <input type="text" id="tcAccEditUname" class="tc-acc-sheet-inp" maxlength="32" value="${esc(u.username || "")}" placeholder="username" />
            <div class="tc-acc-sheet-acts">
              ${u.username ? `<button type="button" class="tc-acc-sbtn ghost" id="tcAccCopyUname">Copy @</button>` : ""}
              <button type="button" class="tc-acc-sbtn primary" id="tcAccSaveUname">Save Username</button>
            </div>
          `,
          (ov, closeSheet) => {
            const cp = ov.querySelector("#tcAccCopyUname");
            if (cp) cp.onclick = () => { navigator.clipboard?.writeText("@" + u.username).catch(() => {}); toast("Username copied!"); };
            ov.querySelector("#tcAccSaveUname").onclick = async () => {
              const val = ov.querySelector("#tcAccEditUname").value.trim().replace(/^@/, "");
              if (val.length < 4) { toast("Username must be at least 4 characters"); return; }
              try {
                await saveAccountPatch({ username: val }, "Username updated!");
                closeSheet();
              } catch (err) { toast(err.message || "Could not update username"); }
            };
          }
        );
      };

      // Birthday Picker Modal
      panel.querySelector("#tcAccBirthdayRow").onclick = () => {
        openAccountSheet(
          "Date of Birth",
          `
            <div class="tc-acc-sheet-hint">Select your birthday to show on your profile.</div>
            <input type="date" id="tcAccEditBday" class="tc-acc-sheet-inp" value="${esc(u.birthday || "")}" />
            <div class="tc-acc-sheet-acts">
              ${u.birthday ? `<button type="button" class="tc-acc-sbtn danger" id="tcAccClearBday">Remove</button>` : ""}
              <button type="button" class="tc-acc-sbtn primary" id="tcAccSaveBday">Save Birthday</button>
            </div>
          `,
          (ov, closeSheet) => {
            const clr = ov.querySelector("#tcAccClearBday");
            if (clr) clr.onclick = async () => {
              try { await saveAccountPatch({ birthday: "" }, "Birthday removed"); closeSheet(); }
              catch (err) { toast(err.message); }
            };
            ov.querySelector("#tcAccSaveBday").onclick = async () => {
              const val = ov.querySelector("#tcAccEditBday").value;
              if (!val) { toast("Please pick a date"); return; }
              try { await saveAccountPatch({ birthday: val }, "Birthday saved!"); closeSheet(); }
              catch (err) { toast(err.message); }
            };
          }
        );
      };

      // Birthday Privacy Modal
      panel.querySelector("#tcAccBdayPrivBtn").onclick = () => {
        openAccountSheet(
          "Who can see my birthday?",
          `
            <div class="tc-acc-opt-list">
              ${[
                { id: "everybody", label: "Everybody" },
                { id: "contacts", label: "My Contacts" },
                { id: "nobody", label: "Nobody" }
              ]
                .map(
                  (opt) => `
                    <button type="button" class="tc-acc-opt-btn ${bdayPriv === opt.id ? "active" : ""}" data-bpriv="${opt.id}">
                      <span>${opt.label}</span>
                      <span>${bdayPriv === opt.id ? "✓" : ""}</span>
                    </button>
                  `
                )
                .join("")}
            </div>
          `,
          (ov, closeSheet) => {
            ov.querySelectorAll("[data-bpriv]").forEach((btn) => {
              btn.onclick = async () => {
                try {
                  await saveAccountPatch({ birthdayPrivacy: btn.dataset.bpriv }, "Birthday privacy updated!");
                  closeSheet();
                } catch (err) { toast(err.message); }
              };
            });
          }
        );
      };

      // Personal Channel Modal
      panel.querySelector("#tcAccChannelRow").onclick = () => {
        const allChats = (window.Store && Store.getState().chats) || [];
        const myChannels = allChats.filter((c) => c.type === "channel");
        openAccountSheet(
          "Personal Channel",
          `
            <div class="tc-acc-sheet-hint">Link a channel to display directly on your profile page.</div>
            <div class="tc-acc-opt-list">
              ${
                myChannels.length
                  ? myChannels
                      .map((ch) => {
                        const sel = String(u.personalChannelId || "") === String(ch.id);
                        return `
                          <button type="button" class="tc-acc-opt-btn ${sel ? "active" : ""}" data-pch-id="${esc(ch.id)}" data-pch-name="${esc(ch.name)}">
                            <span>${esc(ch.name)}</span>
                            <span>${sel ? "✓" : "Select"}</span>
                          </button>
                        `;
                      })
                      .join("")
                  : `<div class="tc-acc-sheet-hint" style="text-align:center;padding:12px 0;">You don't have any channels yet. Create a channel from the Chats menu first.</div>`
              }
            </div>
            ${
              u.personalChannelId
                ? `<div class="tc-acc-sheet-acts" style="margin-top:10px;"><button type="button" class="tc-acc-sbtn danger" id="tcAccRmCh">Unlink Channel</button></div>`
                : ""
            }
          `,
          (ov, closeSheet) => {
            ov.querySelectorAll("[data-pch-id]").forEach((btn) => {
              btn.onclick = async () => {
                try {
                  await saveAccountPatch(
                    { personalChannelId: Number(btn.dataset.pchId), personalChannelTitle: btn.dataset.pchName },
                    "Personal channel linked!"
                  );
                  closeSheet();
                } catch (err) { toast(err.message); }
              };
            });
            const rm = ov.querySelector("#tcAccRmCh");
            if (rm) rm.onclick = async () => {
              try {
                await saveAccountPatch({ personalChannelId: 0, personalChannelTitle: "" }, "Personal channel removed");
                closeSheet();
              } catch (err) { toast(err.message); }
            };
          }
        );
      };

      // Chat Automation Modal
      panel.querySelector("#tcAccAutoRow").onclick = () => {
        const allChats = (window.Store && Store.getState().chats) || [];
        const myBots = allChats.filter((c) => c.type === "bot" || c.isBot);
        openAccountSheet(
          "Chat Automation",
          `
            <div class="tc-acc-sheet-hint">Connect a bot to automatically reply to incoming messages on your behalf.</div>
            <label class="tc-acc-chk-row">
              <span>Enable Chat Automation</span>
              <input type="checkbox" id="tcAccAutoToggle" ${u.automationEnabled ? "checked" : ""} />
            </label>
            <input type="text" id="tcAccAutoBotInp" class="tc-acc-sheet-inp" value="${esc(autoBotClean ? "@" + autoBotClean : "")}" placeholder="@your_helper_bot" />
            ${
              myBots.length
                ? `<div class="tc-acc-bot-pills">${myBots
                    .slice(0, 6)
                    .map((b) => `<button type="button" class="tc-acc-bot-pill" data-pick-bot="${esc(String(b.username || b.name).replace(/^@/, ""))}">@${esc(String(b.username || b.name).replace(/^@/, ""))}</button>`)
                    .join("")}</div>`
                : ""
            }
            <div class="tc-acc-sheet-acts" style="margin-top:12px;">
              <button type="button" class="tc-acc-sbtn primary" id="tcAccSaveAuto">Save Automation</button>
            </div>
          `,
          (ov, closeSheet) => {
            const inp = ov.querySelector("#tcAccAutoBotInp");
            ov.querySelectorAll("[data-pick-bot]").forEach((pbtn) => {
              pbtn.onclick = () => { inp.value = "@" + pbtn.dataset.pickBot; };
            });
            ov.querySelector("#tcAccSaveAuto").onclick = async () => {
              const enabled = ov.querySelector("#tcAccAutoToggle").checked;
              const bot = inp.value.trim();
              if (enabled && !bot) { toast("Please enter or pick a @bot username"); return; }
              try {
                await saveAccountPatch(
                  { automationEnabled: enabled, automationBot: bot },
                  enabled ? "Chat Automation enabled!" : "Chat Automation saved"
                );
                closeSheet();
              } catch (err) { toast(err.message); }
            };
          }
        );
      };

      // Add Account, Switch Account & Log Out
      panel.querySelector("#tcAccAddRow").onclick = () => openAddAccountModal();
      panel.querySelectorAll("[data-acc-switch]").forEach((row) => {
        row.onclick = () => {
          const acc = saved.find((a) => a.token === row.dataset.accSwitch);
          if (acc) switchToAccount(acc);
        };
      });
      panel.querySelector("#tcAccLogoutBtn").onclick = () => {
        if (!confirm("Log out of this account?")) return;
        removeOrLogoutAccount(u.id, true);
      };
    } else if (activeSubPage === "chat") {
      const hasCustomWp = Boolean(localStorage.getItem(WALLPAPER_IMG_KEY));
      const customWpData = hasCustomWp ? localStorage.getItem(WALLPAPER_IMG_KEY) : "";
      const activeThemeId = p.theme || "oled";
      const curRadius = Number(p.bubbleRadius) || 16;

      const CHAT_THEMES = [
        { id: "oled",    name: "Emerald OLED",  bg: "#000000", inB: "#1c1e22", outB: "linear-gradient(135deg,#5a9c3b,#3d7026)", accent: "#7bc65b", light: false },
        { id: "dark",    name: "Midnight",      bg: "#13141f", inB: "#212336", outB: "linear-gradient(135deg,#7462e8,#5040ba)", accent: "#8c7dff", light: false },
        { id: "blue",    name: "Night Blue",    bg: "#0f1924", inB: "#1b2a3a", outB: "linear-gradient(135deg,#3288d6,#1e62a3)", accent: "#3ea6ff", light: false },
        { id: "crimson", name: "Crimson Night", bg: "#14080c", inB: "#29121a", outB: "linear-gradient(135deg,#e11d48,#9f1239)", accent: "#fb7185", light: false },
        { id: "sunset",  name: "Sunset Gold",   bg: "#15100a", inB: "#281e14", outB: "linear-gradient(135deg,#ea8c22,#b85b0a)", accent: "#fbbf24", light: false },
        { id: "cyber",   name: "Cyber Cyan",    bg: "#07131a", inB: "#102733", outB: "linear-gradient(135deg,#0891b2,#155e75)", accent: "#22d3ee", light: false },
        { id: "forest",  name: "Deep Forest",   bg: "#07140e", inB: "#11281d", outB: "linear-gradient(135deg,#10b981,#047857)", accent: "#34d399", light: false },
        { id: "rose",    name: "Rose Velvet",   bg: "#160b14", inB: "#291426", outB: "linear-gradient(135deg,#db2777,#9d174d)", accent: "#f472b6", light: false },
        { id: "arctic",  name: "Arctic Frost",  bg: "#e9f3fc", inB: "#ffffff", outB: "linear-gradient(135deg,#0284c7,#075985)", accent: "#0284c7", light: true  },
        { id: "light",   name: "Day Classic",   bg: "#eef2f6", inB: "#ffffff", outB: "linear-gradient(135deg,#3b82f6,#1d4ed8)", accent: "#2563eb", light: true  }
      ];

      const BUBBLE_COLORS = [
        { id: "theme",   name: "Auto",    color: "conic-gradient(#7bc65b, #3ea6ff, #8c7dff, #fb7185, #fbbf24, #7bc65b)" },
        { id: "green",   name: "Emerald", color: "#5a9c3b" },
        { id: "amber",   name: "Gold",    color: "#e08a2b" },
        { id: "blue",    name: "Ocean",   color: "#3288d6" },
        { id: "purple",  name: "Purple",  color: "#7b66eb" },
        { id: "teal",    name: "Mint",    color: "#25968a" },
        { id: "crimson", name: "Crimson", color: "#e11d48" },
        { id: "rose",    name: "Rose",    color: "#db2777" },
        { id: "cyan",    name: "Cyan",    color: "#0891b2" },
        { id: "slate",   name: "Slate",   color: "#475569" }
      ];

      const selThemeObj = CHAT_THEMES.find((t) => t.id === activeThemeId) || CHAT_THEMES[0];
      const activeWpObj = WALLPAPERS.find((w) => w.id === p.wallpaper);
      let previewBgStyle = `background:${selThemeObj.bg};`;
      if (p.wallpaper === "custom" && customWpData) {
        previewBgStyle = `background:url("${customWpData}") center/cover no-repeat;`;
      } else if (activeWpObj && activeWpObj.css !== "none") {
        previewBgStyle = `background:${activeWpObj.css};`;
      }

      const outPreviewBg = getComputedStyle(document.documentElement).getPropertyValue("--tc-out-bubble-bg").trim() || selThemeObj.outB;

      panel.innerHTML = `
        <div class="tc-st-root tc-acc-oled-root tc-chat-st-root">
          <div class="tc-acc-head-wrap">
            ${renderSubHeader("Chat Settings")}
          </div>

          <!-- 1. Live Telegram Chat Preview -->
          <div class="tc-acc-card tc-cs-preview-card" style="${previewBgStyle}">
            <div class="tc-cs-preview-day">Today</div>
            <div class="tc-cs-bub in" id="tcFontPreviewIn" style="background:${selThemeObj.inB};color:${selThemeObj.light ? "#0f172a" : "#f3f4f6"};font-size:${p.fontSize}px;border-radius:${curRadius}px ${curRadius}px ${curRadius}px 5px;">
              <span>Hey! How does this new theme look? ✨</span>
              <time>11:24 AM</time>
            </div>
            <div class="tc-cs-bub out" id="tcFontPreview" style="background:${outPreviewBg};color:#ffffff;font-size:${p.fontSize}px;border-radius:${curRadius}px ${curRadius}px 5px ${curRadius}px;">
              <span>Awesome! Super clean and smooth 🔥</span>
              <time>11:25 AM ✓✓</time>
            </div>
          </div>

          <!-- 2. Color Themes (10 Telegram-style Mini-Chat Cards) -->
          <div class="tc-acc-card tc-cs-card">
            <div class="tc-acc-sec-lbl">Color Themes</div>
            <div class="tc-cs-theme-strip">
              ${CHAT_THEMES.map(
                (t) => `
                  <button type="button" class="tc-cs-theme-card ${activeThemeId === t.id ? "active" : ""}" data-set-theme="${t.id}">
                    <span class="tc-cs-mini-screen" style="background:${t.bg};border-color:${activeThemeId === t.id ? t.accent : "rgba(255,255,255,0.09)"};">
                      <i class="tc-cs-m-in" style="background:${t.inB};"></i>
                      <i class="tc-cs-m-out" style="background:${t.outB};"></i>
                      ${activeThemeId === t.id ? `<em class="tc-cs-m-chk" style="background:${t.accent};">✓</em>` : ""}
                    </span>
                    <span class="tc-cs-theme-name">${esc(t.name)}</span>
                  </button>
                `
              ).join("")}
            </div>

            <div class="tc-acc-sec-lbl" style="padding-top:12px;">Bubble Accent Color</div>
            <div class="tc-st-color-row tc-cs-color-row">
              ${BUBBLE_COLORS.map(
                (c) => `
                  <button type="button" class="tc-st-color-chip ${(p.bubbleColor || "theme") === c.id ? "active" : ""}" data-set-bubble-color="${c.id}" title="${c.name}">
                    <span class="tc-st-color-dot" style="background:${c.color};"></span>
                    <span>${c.name}</span>
                  </button>
                `
              ).join("")}
            </div>
          </div>

          <!-- 3. Chat Wallpaper -->
          <div class="tc-acc-card tc-cs-card">
            <div class="tc-acc-sec-lbl">Chat Wallpaper</div>
            <div class="tc-st-wp-grid tc-cs-wp-grid">
              ${WALLPAPERS.map(
                (w) => `
                  <button type="button" class="tc-st-wp-tile ${p.wallpaper === w.id ? "active" : ""}" data-set-wp="${w.id}" style="background:${w.css === "none" ? "#101218" : w.css};">
                    <span>${w.label}</span>
                  </button>
                `
              ).join("")}
            </div>
            <div style="display:flex;gap:8px;padding:10px 14px 8px;">
              <button type="button" class="tc-st-secondary-btn" id="tcWpUploadBtn" style="flex:1;">🖼️ Choose from Gallery</button>
              ${hasCustomWp ? `<button type="button" class="tc-st-danger-sm" id="tcWpClearBtn">Reset</button>` : ""}
            </div>
          </div>

          <!-- 4. Text Size, Corners & Animations -->
          <div class="tc-acc-card tc-cs-card">
            <div class="tc-acc-sec-lbl">Message Appearance</div>
            <div class="tc-cs-slider-block">
              <div class="tc-cs-sl-head">
                <span>Message Text Size</span>
                <strong id="tcFontVal">${p.fontSize}px</strong>
              </div>
              <input type="range" id="tcFontSlider" class="tc-ps-range" min="12" max="20" step="1" value="${p.fontSize}" style="--ps-pct:${Math.round(((Number(p.fontSize) - 12) / 8) * 100)}%;" />
            </div>

            <div class="tc-cs-slider-block">
              <div class="tc-cs-sl-head">
                <span>Message Corners</span>
                <strong id="tcRadiusVal">${curRadius}px</strong>
              </div>
              <input type="range" id="tcRadiusSlider" class="tc-ps-range" min="8" max="22" step="1" value="${curRadius}" style="--ps-pct:${Math.round(((curRadius - 8) / 14) * 100)}%;" />
            </div>

            <div class="tc-nt-row tc-nt-plain-row" id="tcCsAnimRow">
              <div class="tc-nt-body">
                <div class="tc-nt-title">Smooth Animations</div>
                <div class="tc-nt-sub">Animate theme transitions and message bubbles.</div>
              </div>
              <label class="tc-tg-switch" onclick="event.stopPropagation()">
                <input type="checkbox" id="tcPrefAnim" ${p.animations ? "checked" : ""} />
                <span class="tc-tg-slider"></span>
              </label>
            </div>
          </div>
        </div>
      `;

      const rerenderKeepScroll = () => {
        const prevTop = panel.scrollTop;
        renderSettingsView();
        panel.scrollTop = prevTop;
      };

      panel.querySelectorAll("[data-set-theme]").forEach((b) => {
        b.onclick = () => {
          const tid = b.dataset.setTheme;
          const tObj = CHAT_THEMES.find((x) => x.id === tid);
          savePrefs({ theme: tid, bubbleColor: "theme" });
          toast(`${tObj ? tObj.name : tid} theme applied`);
          rerenderKeepScroll();
        };
      });

      panel.querySelectorAll("[data-set-bubble-color]").forEach((b) => {
        b.onclick = () => {
          savePrefs({ bubbleColor: b.dataset.setBubbleColor });
          rerenderKeepScroll();
        };
      });

      panel.querySelectorAll("[data-set-wp]").forEach((b) => {
        b.onclick = () => {
          savePrefs({ wallpaper: b.dataset.setWp });
          toast("Wallpaper updated");
          rerenderKeepScroll();
        };
      });

      panel.querySelector("#tcWpUploadBtn").onclick = () => {
        const inp = document.createElement("input");
        inp.type = "file";
        inp.accept = "image/*";
        inp.onchange = () => {
          const f = inp.files && inp.files[0];
          if (!f) return;
          const img = new Image();
          const url = URL.createObjectURL(f);
          img.onload = () => {
            URL.revokeObjectURL(url);
            const maxW = 900;
            const scale = Math.min(1, maxW / Math.max(img.width, img.height));
            const cv = document.createElement("canvas");
            cv.width = Math.round(img.width * scale);
            cv.height = Math.round(img.height * scale);
            cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
            try {
              localStorage.setItem(WALLPAPER_IMG_KEY, cv.toDataURL("image/jpeg", 0.72));
              savePrefs({ wallpaper: "custom" });
              toast("Custom wallpaper set!");
              rerenderKeepScroll();
            } catch (_) {
              toast("Photo is too large, please select a smaller image");
            }
          };
          img.src = url;
        };
        inp.click();
      };

      const clearWpBtn = panel.querySelector("#tcWpClearBtn");
      if (clearWpBtn) {
        clearWpBtn.onclick = () => {
          localStorage.removeItem(WALLPAPER_IMG_KEY);
          savePrefs({ wallpaper: "none" });
          toast("Custom wallpaper removed");
          rerenderKeepScroll();
        };
      }

      const fontSlider = panel.querySelector("#tcFontSlider");
      if (fontSlider) {
        fontSlider.oninput = () => {
          const v = Number(fontSlider.value);
          fontSlider.style.setProperty("--ps-pct", `${Math.round(((v - 12) / 8) * 100)}%`);
          const valEl = panel.querySelector("#tcFontVal");
          const pOut = panel.querySelector("#tcFontPreview");
          const pIn = panel.querySelector("#tcFontPreviewIn");
          if (valEl) valEl.textContent = `${v}px`;
          if (pOut) pOut.style.fontSize = `${v}px`;
          if (pIn) pIn.style.fontSize = `${v}px`;
          document.documentElement.style.setProperty("--tc-msg-font-size", `${v}px`);
        };
        fontSlider.onchange = () => savePrefs({ fontSize: Number(fontSlider.value) });
      }

      const radSlider = panel.querySelector("#tcRadiusSlider");
      if (radSlider) {
        radSlider.oninput = () => {
          const r = Number(radSlider.value);
          radSlider.style.setProperty("--ps-pct", `${Math.round(((r - 8) / 14) * 100)}%`);
          const valEl = panel.querySelector("#tcRadiusVal");
          const pOut = panel.querySelector("#tcFontPreview");
          const pIn = panel.querySelector("#tcFontPreviewIn");
          if (valEl) valEl.textContent = `${r}px`;
          if (pOut) pOut.style.borderRadius = `${r}px ${r}px 5px ${r}px`;
          if (pIn) pIn.style.borderRadius = `${r}px ${r}px ${r}px 5px`;
          document.documentElement.style.setProperty("--tc-bubble-radius", `${r}px`);
        };
        radSlider.onchange = () => savePrefs({ bubbleRadius: Number(radSlider.value) });
      }

      const animChk = panel.querySelector("#tcPrefAnim");
      const animRow = panel.querySelector("#tcCsAnimRow");
      if (animRow && animChk) {
        animRow.onclick = (e) => {
          if (e.target.closest(".tc-tg-switch")) return;
          animChk.checked = !animChk.checked;
          animChk.dispatchEvent(new Event("change"));
        };
        animChk.onchange = () => {
          document.body.classList.toggle("tc-no-transitions", !animChk.checked);
          savePrefs({ animations: animChk.checked, psSmoothTrans: animChk.checked });
        };
      }
    } else if (activeSubPage === "privacy") {
      const privCache = window._tcPrivacyCache || {
        loadedFor: null,
        blockedCount: 0,
        blockedUsers: [],
        devicesCount: 1,
        settings: {}
      };
      window._tcPrivacyCache = privCache;

      const s = {
        phonePrivacy: p.phonePrivacy || "everybody",
        lastSeenPrivacy: p.lastSeenPrivacy || "everybody",
        profilePhotoPrivacy: p.profilePhotoPrivacy || "everybody",
        forwardedPrivacy: p.forwardedPrivacy || "everybody",
        callsPrivacy: p.callsPrivacy || "everybody",
        voiceMsgPrivacy: p.voiceMsgPrivacy || "everybody",
        messagesPrivacy: p.messagesPrivacy || "everybody",
        birthdayPrivacy: (u && u.birthdayPrivacy) || p.birthdayPrivacy || "contacts",
        giftsPrivacy: p.giftsPrivacy || "everybody",
        bioPrivacy: p.bioPrivacy || "everybody",
        savedMusicPrivacy: p.savedMusicPrivacy || "everybody",
        invitesPrivacy: p.invitesPrivacy || "everybody",
        twoStepEnabled: Boolean(p.twoStepEnabled),
        twoStepHint: p.twoStepHint || "",
        autoDelete: p.autoDelete || "off",
        passcodeEnabled: Boolean(p.passcodeEnabled || (window.Store && Store.getState().passcodePin)),
        passkeysEnabled: Boolean(p.passkeysEnabled),
        loginEmail: (u && u.email) || p.loginEmail || "",
        deleteAwayMonths: Number(p.deleteAwayMonths || 18),
        ...(privCache.settings || {})
      };

      const visLabel = (v) => {
        const k = String(v || "everybody").toLowerCase();
        if (k === "nobody") return "Nobody";
        if (k === "contacts") return "My Contacts";
        return "Everybody";
      };

      const autoDelLabel = (v) => {
        const map = { off: "Off", "1d": "1 day", "1w": "1 week", "1m": "1 month", "3m": "3 months", "1y": "1 year" };
        return map[String(v || "off").toLowerCase()] || "Off";
      };

      const activeTok = getActiveToken();
      const nowMs = Date.now();
      const shouldRefreshPriv =
        navigator.onLine &&
        !privCache.inFlight &&
        (privCache.loadedFor !== activeTok || nowMs - Number(privCache.lastFetchedAt || 0) > 15000);
      if (shouldRefreshPriv) {
        privCache.loadedFor = activeTok;
        privCache.inFlight = true;
        apiReq(`/api/auth/privacy?_t=${nowMs}`, { token: activeTok })
          .then((res) => {
            if (!res) return;
            const prevSig = JSON.stringify({
              b: privCache.blockedCount,
              d: privCache.devicesCount,
              s: privCache.settings
            });
            privCache.blockedCount = Number(res.blockedCount || 0);
            privCache.blockedUsers = Array.isArray(res.blockedUsers) ? res.blockedUsers : [];
            privCache.devicesCount = Number(res.devicesCount || 1);
            if (res.settings && typeof res.settings === "object") {
              privCache.settings = res.settings;
            }
            const nextSig = JSON.stringify({
              b: privCache.blockedCount,
              d: privCache.devicesCount,
              s: privCache.settings
            });
            if (nextSig !== prevSig) {
              if (res.settings && typeof res.settings === "object") {
                savePrefs(res.settings);
              }
              if (activeSubPage === "privacy") {
                const prevTop = panel.scrollTop;
                renderSettingsView();
                panel.scrollTop = prevTop;
              }
            }
          })
          .catch(() => {})
          .finally(() => {
            privCache.inFlight = false;
            privCache.lastFetchedAt = Date.now();
          });
      }

      const STAR_SVG = '<svg class="tc-priv-star" viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 2.4l2.75 5.95 6.45.75-4.8 4.45 1.3 6.4L12 16.75 6.3 19.95l1.3-6.4-4.8-4.45 6.45-.75z"/></svg>';

      const PRIVACY_ROWS = [
        { key: "phonePrivacy", label: "Phone Number", star: false },
        { key: "lastSeenPrivacy", label: "Last Seen & Online", star: false },
        { key: "profilePhotoPrivacy", label: "Profile Photos", star: false },
        { key: "forwardedPrivacy", label: "Forwarded Messages", star: false },
        { key: "callsPrivacy", label: "Calls", star: false },
        { key: "voiceMsgPrivacy", label: "Voice Messages", star: true },
        { key: "messagesPrivacy", label: "Messages", star: true },
        { key: "birthdayPrivacy", label: "Birthday", star: false },
        { key: "giftsPrivacy", label: "Gifts", star: false },
        { key: "bioPrivacy", label: "Bio", star: false },
        { key: "savedMusicPrivacy", label: "Saved Music", star: false },
        { key: "invitesPrivacy", label: "Invites", star: false }
      ];

      panel.innerHTML = `
        <div class="tc-st-root tc-acc-oled-root tc-priv-oled-root">
          <div class="tc-acc-head-wrap">
            ${renderSubHeader("Privacy and Security")}
          </div>

          <!-- 1. Security Card -->
          <div class="tc-acc-card tc-priv-card">
            <div class="tc-acc-sec-lbl">Security</div>

            <button type="button" class="tc-priv-row" id="tcPriv2fa">
              <span class="tc-priv-ico">
                <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><rect x="9.5" y="11" width="5" height="4" rx="1"/><path d="M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11"/></svg>
              </span>
              <span class="tc-priv-label">Two-Step Verification</span>
              <span class="tc-priv-val">${s.twoStepEnabled ? "On" : "Off"}</span>
            </button>

            <button type="button" class="tc-priv-row" id="tcPrivAutoDel">
              <span class="tc-priv-ico">
                <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" stroke-dasharray="3 2.5"/><polyline points="12 7 12 12 15.5 14"/></svg>
              </span>
              <span class="tc-priv-label">Auto-Delete Messages</span>
              <span class="tc-priv-val">${esc(autoDelLabel(s.autoDelete))}</span>
            </button>

            <button type="button" class="tc-priv-row" id="tcPrivPasscode">
              <span class="tc-priv-ico">
                <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
              </span>
              <span class="tc-priv-label">Passcode Lock</span>
              <span class="tc-priv-val">${s.passcodeEnabled ? "On" : "Off"}</span>
            </button>

            <button type="button" class="tc-priv-row" id="tcPrivPasskeys">
              <span class="tc-priv-ico">
                <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="4"/><path d="M10.85 12.15L19 4"/><path d="M18 5l2 2"/><path d="M15 8l2 2"/></svg>
              </span>
              <span class="tc-priv-label">Passkeys</span>
              <span class="tc-priv-val">${s.passkeysEnabled ? "On" : "Off"}</span>
            </button>

            <button type="button" class="tc-priv-row" id="tcPrivEmail">
              <span class="tc-priv-ico">
                <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/></svg>
              </span>
              <span class="tc-priv-label">Login Email</span>
              <span class="tc-priv-val tc-priv-email-val">${esc(s.loginEmail || "Not set")}</span>
            </button>

            <button type="button" class="tc-priv-row" id="tcPrivBlocked">
              <span class="tc-priv-ico">
                <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-4 0v4"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10V5a2 2 0 0 0-4 0v9"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>
              </span>
              <span class="tc-priv-label">Blocked Users</span>
              <span class="tc-priv-val">${privCache.blockedCount}</span>
            </button>

            <button type="button" class="tc-priv-row" id="tcPrivDevices">
              <span class="tc-priv-ico">
                <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="14" height="11" rx="2"/><line x1="2" y1="18" x2="14" y2="18"/><rect x="16" y="8" width="6" height="11" rx="1.5"/></svg>
              </span>
              <span class="tc-priv-label">Devices</span>
              <span class="tc-priv-val">${privCache.devicesCount}</span>
            </button>
          </div>
          <div class="tc-acc-caption">Review the list of devices where you are logged in to your TeleClone account.</div>

          <!-- 2. Privacy Card (12 Rows) -->
          <div class="tc-acc-card tc-priv-card">
            <div class="tc-acc-sec-lbl">Privacy</div>
            ${PRIVACY_ROWS.map(
              (row) => `
                <button type="button" class="tc-priv-row tc-priv-text-row" data-priv-key="${row.key}" data-priv-title="${esc(row.label)}">
                  <span class="tc-priv-label">${esc(row.label)}${row.star ? STAR_SVG : ""}</span>
                  <span class="tc-priv-val">${esc(visLabel(s[row.key]))}</span>
                </button>
              `
            ).join("")}
          </div>
          <div class="tc-acc-caption">You can restrict which users are allowed to add you to groups and channels.</div>

          <!-- 3. Delete My Account Card -->
          <div class="tc-acc-card tc-priv-card">
            <div class="tc-acc-sec-lbl">Delete my account</div>
            <button type="button" class="tc-priv-row tc-priv-text-row" id="tcPrivAwayRow">
              <span class="tc-priv-label">If away for</span>
              <span class="tc-priv-val">${s.deleteAwayMonths} month${s.deleteAwayMonths === 1 ? "" : "s"}</span>
            </button>
          </div>
          <div class="tc-acc-caption">
            If you do not come online at least once within this period, your account will be deleted along with all messages and contacts.
          </div>
        </div>
      `;

      const openPrivSheet = (title, bodyHtml, onBind) => {
        const old = document.getElementById("tcPrivSheetModal");
        if (old) old.remove();
        const ov = document.createElement("div");
        ov.id = "tcPrivSheetModal";
        ov.className = "tc-acc-sheet-backdrop";
        ov.innerHTML = `
          <div class="tc-acc-sheet">
            <div class="tc-acc-sheet-head">
              <h4>${esc(title)}</h4>
              <button type="button" class="tc-acc-sheet-x" data-px>&times;</button>
            </div>
            <div class="tc-acc-sheet-body">${bodyHtml}</div>
          </div>
        `;
        const closeSheet = () => ov.remove();
        ov.onclick = (e) => { if (e.target === ov) closeSheet(); };
        ov.querySelector("[data-px]").onclick = closeSheet;
        document.body.appendChild(ov);
        if (typeof onBind === "function") onBind(ov, closeSheet);
      };

      const savePrivacyPatch = async (patchObj, msg = "Privacy setting saved") => {
        const prevScroll = panel.scrollTop;
        const res = await apiReq("/api/auth/privacy", {
          method: "PUT",
          body: patchObj
        });
        const mergedSettings = { ...(privCache.settings || {}), ...patchObj, ...((res && res.settings) || {}) };
        privCache.settings = mergedSettings;
        savePrefs(mergedSettings);
        if (currentUser) {
          if (patchObj.birthdayPrivacy) currentUser.birthdayPrivacy = patchObj.birthdayPrivacy;
          if (patchObj.loginEmail !== undefined) currentUser.email = patchObj.loginEmail;
        }
        toast(msg);
        renderSettingsView();
        panel.scrollTop = prevScroll;
      };

      // 12 Privacy Visibility Rows
      panel.querySelectorAll("[data-priv-key]").forEach((btn) => {
        btn.onclick = () => {
          const key = btn.dataset.privKey;
          const title = btn.dataset.privTitle;
          const curVal = String(s[key] || "everybody").toLowerCase();
          openPrivSheet(
            title,
            `
              <div class="tc-acc-sheet-hint">Who can access your ${esc(title.toLowerCase())}?</div>
              <div class="tc-acc-opt-list">
                ${[
                  { id: "everybody", label: "Everybody" },
                  { id: "contacts", label: "My Contacts" },
                  { id: "nobody", label: "Nobody" }
                ]
                  .map(
                    (opt) => `
                      <button type="button" class="tc-acc-opt-btn ${curVal === opt.id ? "active" : ""}" data-vis-opt="${opt.id}">
                        <span>${opt.label}</span>
                        <span>${curVal === opt.id ? "✓" : ""}</span>
                      </button>
                    `
                  )
                  .join("")}
              </div>
            `,
            (ov, closeSheet) => {
              ov.querySelectorAll("[data-vis-opt]").forEach((optBtn) => {
                optBtn.onclick = async () => {
                  try {
                    await savePrivacyPatch({ [key]: optBtn.dataset.visOpt }, `${title} updated!`);
                    closeSheet();
                  } catch (err) { toast(err.message || "Update failed"); }
                };
              });
            }
          );
        };
      });

      // Two-Step Verification
      panel.querySelector("#tcPriv2fa").onclick = () => {
        openPrivSheet(
          "Two-Step Verification",
          `
            <div class="tc-acc-sheet-hint">Add an extra password layer whenever you log in on a new device.</div>
            <label class="tc-acc-chk-row">
              <span>Enable Two-Step Verification</span>
              <input type="checkbox" id="tc2faChk" ${s.twoStepEnabled ? "checked" : ""} />
            </label>
            <input type="text" id="tc2faHint" class="tc-acc-sheet-inp" value="${esc(s.twoStepHint || "")}" placeholder="Password hint (optional)" />
            <div class="tc-acc-sheet-acts">
              <button type="button" class="tc-acc-sbtn primary" id="tc2faSave">Save</button>
            </div>
          `,
          (ov, closeSheet) => {
            ov.querySelector("#tc2faSave").onclick = async () => {
              const en = ov.querySelector("#tc2faChk").checked;
              const hint = ov.querySelector("#tc2faHint").value.trim();
              try {
                await savePrivacyPatch(
                  { twoStepEnabled: en, twoStepHint: hint },
                  en ? "Two-Step Verification enabled" : "Two-Step Verification turned off"
                );
                closeSheet();
              } catch (err) { toast(err.message); }
            };
          }
        );
      };

      // Auto-Delete Messages
      panel.querySelector("#tcPrivAutoDel").onclick = () => {
        openPrivSheet(
          "Auto-Delete Messages",
          `
            <div class="tc-acc-sheet-hint">Automatically delete new messages sent in your chats after a chosen period.</div>
            <div class="tc-acc-opt-list">
              ${[
                { id: "off", label: "Off" },
                { id: "1d", label: "After 1 day" },
                { id: "1w", label: "After 1 week" },
                { id: "1m", label: "After 1 month" },
                { id: "3m", label: "After 3 months" },
                { id: "1y", label: "After 1 year" }
              ]
                .map(
                  (opt) => `
                    <button type="button" class="tc-acc-opt-btn ${s.autoDelete === opt.id ? "active" : ""}" data-ad-opt="${opt.id}">
                      <span>${opt.label}</span>
                      <span>${s.autoDelete === opt.id ? "✓" : ""}</span>
                    </button>
                  `
                )
                .join("")}
            </div>
          `,
          (ov, closeSheet) => {
            ov.querySelectorAll("[data-ad-opt]").forEach((optBtn) => {
              optBtn.onclick = async () => {
                try {
                  await savePrivacyPatch({ autoDelete: optBtn.dataset.adOpt }, "Auto-Delete timer updated");
                  closeSheet();
                } catch (err) { toast(err.message); }
              };
            });
          }
        );
      };

      // Passcode Lock
      panel.querySelector("#tcPrivPasscode").onclick = () => {
        openPrivSheet(
          "Passcode Lock",
          `
            <div class="tc-acc-sheet-hint">Lock TeleClone with a 4-digit passcode PIN.</div>
            <label class="tc-acc-chk-row">
              <span>Enable Passcode Lock</span>
              <input type="checkbox" id="tcPinChk" ${s.passcodeEnabled ? "checked" : ""} />
            </label>
            <input type="password" inputmode="numeric" maxlength="4" id="tcPinVal" class="tc-acc-sheet-inp" placeholder="4-digit PIN (e.g. 1234)" />
            <div class="tc-acc-sheet-acts">
              <button type="button" class="tc-acc-sbtn primary" id="tcPinSave">Save</button>
            </div>
          `,
          (ov, closeSheet) => {
            ov.querySelector("#tcPinSave").onclick = async () => {
              const en = ov.querySelector("#tcPinChk").checked;
              const pin = ov.querySelector("#tcPinVal").value.replace(/\D/g, "").slice(0, 4);
              if (en && pin.length > 0 && pin.length < 4) {
                toast("Enter a 4-digit PIN");
                return;
              }
              if (window.Store && typeof Store.setPasscode === "function") {
                if (en && pin.length === 4) Store.setPasscode(pin);
                else if (!en) Store.setPasscode("");
              }
              try {
                await savePrivacyPatch(
                  { passcodeEnabled: en },
                  en ? "Passcode Lock enabled" : "Passcode Lock turned off"
                );
                closeSheet();
              } catch (err) { toast(err.message); }
            };
          }
        );
      };

      // Passkeys
      panel.querySelector("#tcPrivPasskeys").onclick = () => {
        const supported = Boolean(window.PublicKeyCredential);
        openPrivSheet(
          "Passkeys",
          `
            <div class="tc-acc-sheet-hint">${
              supported
                ? "Use your device fingerprint, face unlock, or screen lock as a Passkey for fast sign-in."
                : "Your current browser has limited WebAuthn passkey support, but your preference can still be saved."
            }</div>
            <label class="tc-acc-chk-row">
              <span>Enable Device Passkeys</span>
              <input type="checkbox" id="tcPkChk" ${s.passkeysEnabled ? "checked" : ""} />
            </label>
            <div class="tc-acc-sheet-acts">
              <button type="button" class="tc-acc-sbtn primary" id="tcPkSave">Save</button>
            </div>
          `,
          (ov, closeSheet) => {
            ov.querySelector("#tcPkSave").onclick = async () => {
              const en = ov.querySelector("#tcPkChk").checked;
              try {
                await savePrivacyPatch({ passkeysEnabled: en }, en ? "Passkeys enabled" : "Passkeys disabled");
                closeSheet();
              } catch (err) { toast(err.message); }
            };
          }
        );
      };

      // Login Email
      panel.querySelector("#tcPrivEmail").onclick = () => {
        openPrivSheet(
          "Login Email",
          `
            <div class="tc-acc-sheet-hint">Your login email is used for account recovery and sign-in verification.</div>
            <input type="email" id="tcPrivEmailInp" class="tc-acc-sheet-inp" value="${esc(s.loginEmail || "")}" placeholder="you@gmail.com" />
            <div class="tc-acc-sheet-acts">
              <button type="button" class="tc-acc-sbtn primary" id="tcPrivEmailSave">Save Email</button>
            </div>
          `,
          (ov, closeSheet) => {
            ov.querySelector("#tcPrivEmailSave").onclick = async () => {
              const val = ov.querySelector("#tcPrivEmailInp").value.trim();
              if (val && !val.includes("@")) { toast("Enter a valid email"); return; }
              try {
                await savePrivacyPatch({ loginEmail: val }, "Login email updated!");
                closeSheet();
              } catch (err) { toast(err.message); }
            };
          }
        );
      };

      // Blocked Users List + Unblock (Always Live Refresh)
      panel.querySelector("#tcPrivBlocked").onclick = async () => {
        const renderBlkModal = (list, loading = false) => {
          openPrivSheet(
            `Blocked Users (${list.length})`,
            loading
              ? `<div class="tc-acc-sheet-hint" style="text-align:center;padding:16px 0;">Loading blocked users...</div>`
              : list.length
              ? `<div class="tc-priv-blk-list">${list
                  .map(
                    (bu) => `
                      <div class="tc-priv-blk-row" data-blk-row="${bu.id}">
                        <div class="tc-acc-mini-av" style="background:${esc(bu.avatarColor || "linear-gradient(135deg,#ef4444,#b91c1c)")}">
                          ${bu.avatarUrl ? `<img src="${esc(bu.avatarUrl)}" alt="" onerror="this.remove()" />` : `<span>${esc((bu.name || "U").charAt(0).toUpperCase())}</span>`}
                        </div>
                        <div style="flex:1;min-width:0;">
                          <div style="font-weight:600;font-size:14px;">${esc(bu.name)}</div>
                          <div style="font-size:12px;color:#8b8d94;">${bu.username ? "@" + esc(bu.username) : "Blocked"}</div>
                        </div>
                        <button type="button" class="tc-acc-sbtn ghost" data-unblk-uid="${bu.id}" style="padding:6px 10px;font-size:12px;">Unblock</button>
                      </div>
                    `
                  )
                  .join("")}</div>`
              : `<div class="tc-acc-sheet-hint" style="text-align:center;padding:16px 0;">You haven't blocked any users.</div>`,
            (ov) => {
              ov.querySelectorAll("[data-unblk-uid]").forEach((ubBtn) => {
                ubBtn.onclick = async () => {
                  const uid = ubBtn.dataset.unblkUid;
                  ubBtn.disabled = true;
                  try {
                    await apiReq(`/api/users/${uid}/block`, { method: "DELETE" });
                    if (window.TCChatActions && typeof window.TCChatActions.setPeerBlockedState === "function") {
                      window.TCChatActions.setPeerBlockedState(uid, false);
                    }
                    privCache.blockedUsers = (privCache.blockedUsers || []).filter((x) => String(x.id) !== String(uid));
                    privCache.blockedCount = privCache.blockedUsers.length;
                    privCache.lastFetchedAt = 0;
                    const row = ov.querySelector(`[data-blk-row="${uid}"]`);
                    if (row) row.remove();
                    const hd = ov.querySelector(".tc-acc-sheet-head h4");
                    if (hd) hd.textContent = `Blocked Users (${privCache.blockedCount})`;
                    toast("User unblocked");
                    if (window.LiveBridge && typeof window.LiveBridge.refreshChats === "function") {
                      window.LiveBridge.refreshChats().catch(() => {});
                    }
                    const prevTop = panel.scrollTop;
                    renderSettingsView();
                    panel.scrollTop = prevTop;
                  } catch (err) {
                    ubBtn.disabled = false;
                    toast(err.message || "Could not unblock user");
                  }
                };
              });
            }
          );
        };

        renderBlkModal(privCache.blockedUsers || [], (privCache.blockedUsers || []).length === 0);
        if (navigator.onLine) {
          try {
            const fresh = await apiReq(`/api/auth/privacy?_t=${Date.now()}`, { token: getActiveToken() });
            if (fresh) {
              privCache.blockedUsers = Array.isArray(fresh.blockedUsers) ? fresh.blockedUsers : [];
              privCache.blockedCount = Number(fresh.blockedCount || privCache.blockedUsers.length || 0);
              privCache.devicesCount = Number(fresh.devicesCount || privCache.devicesCount || 1);
              privCache.lastFetchedAt = Date.now();
              const prevTop = panel.scrollTop;
              renderSettingsView();
              panel.scrollTop = prevTop;
              if (document.getElementById("tcPrivSheetModal")) {
                renderBlkModal(privCache.blockedUsers, false);
              }
            }
          } catch (_) {}
        }
      };

      // Devices / Active Sessions
      panel.querySelector("#tcPrivDevices").onclick = () => {
        const ua = navigator.userAgent || "";
        const osName = /Android/i.test(ua)
          ? "Android"
          : /iPhone|iPad/i.test(ua)
          ? "iOS"
          : /Windows/i.test(ua)
          ? "Windows PC"
          : /Mac/i.test(ua)
          ? "macOS"
          : "Web Device";
        const brName = /Edg/i.test(ua) ? "Edge" : /Chrome/i.test(ua) ? "Chrome" : /Firefox/i.test(ua) ? "Firefox" : /Safari/i.test(ua) ? "Safari" : "TeleClone App";
        openPrivSheet(
          `Devices (${privCache.devicesCount})`,
          `
            <div class="tc-acc-sheet-hint">This device is currently active on your TeleClone account.</div>
            <div class="tc-priv-dev-box">
              <div style="font-weight:700;font-size:14.5px;color:#f4f5f7;">TeleClone ${esc(osName)}</div>
              <div style="font-size:12.5px;color:#8cc665;margin-top:2px;">${esc(brName)} • Online now</div>
              <div style="font-size:12px;color:#8b8d94;margin-top:4px;">Active connections: ${privCache.devicesCount}</div>
            </div>
          `
        );
      };

      // Delete Account If Away For
      panel.querySelector("#tcPrivAwayRow").onclick = () => {
        openPrivSheet(
          "Delete Account If Away For",
          `
            <div class="tc-acc-sheet-hint">Choose how long your account can stay inactive before automatic deletion.</div>
            <div class="tc-acc-opt-list">
              ${[1, 3, 6, 12, 18, 24]
                .map(
                  (m) => `
                    <button type="button" class="tc-acc-opt-btn ${s.deleteAwayMonths === m ? "active" : ""}" data-away-m="${m}">
                      <span>${m} month${m === 1 ? "" : "s"}</span>
                      <span>${s.deleteAwayMonths === m ? "✓" : ""}</span>
                    </button>
                  `
                )
                .join("")}
            </div>
          `,
          (ov, closeSheet) => {
            ov.querySelectorAll("[data-away-m]").forEach((optBtn) => {
              optBtn.onclick = async () => {
                try {
                  await savePrivacyPatch({ deleteAwayMonths: Number(optBtn.dataset.awayM) }, "Auto-delete period updated");
                  closeSheet();
                } catch (err) { toast(err.message); }
              };
            });
          }
        );
      };
    } else if (activeSubPage === "notifications") {
      const allChats = (window.Store && Store.getState().chats) || [];
      const mutedPrivate = allChats.filter((c) => (c.type === "personal" || c.type === "secret" || c.type === "bot") && c.muted);
      const mutedGroups = allChats.filter((c) => c.type === "group" && c.muted);
      const mutedChannels = allChats.filter((c) => c.type === "channel" && c.muted);

      const n = {
        allAccounts: p.notifAllAccounts !== false,
        privateOn: p.notifPrivate !== false,
        groupsOn: p.notifGroups !== false,
        channelsOn: p.notifChannels !== false,
        storiesOn: Boolean(p.notifStories),
        reactionsOn: p.notifReactions !== false,
        reactionsScope: p.notifReactionsScope || "Messages, Stories",
        callVibrate: p.callVibrate || "Default",
        callRingtone: p.callRingtone || "Default",
        badgeShow: p.badgeShow !== false,
        badgeMuted: Boolean(p.badgeMuted),
        badgeUnreadMsgs: p.badgeUnreadMsgs !== false,
        inAppSounds: p.inAppSounds !== undefined ? Boolean(p.inAppSounds) : (p.sound !== false),
        inAppVibrate: p.inAppVibrate !== undefined ? Boolean(p.inAppVibrate) : (p.vibrate !== false),
        inAppPreview: p.inAppPreview !== undefined ? Boolean(p.inAppPreview) : (p.preview !== false),
        inChatSounds: p.inChatSounds !== false,
        inAppPopup: p.inAppPopup !== false,
        evContactJoined: p.evContactJoined !== false,
        evPinnedMsgs: p.evPinnedMsgs !== false
      };

      const fmtExc = (isOn, count) => {
        const st = isOn ? "On" : "Off";
        if (count > 0) return `${st}, ${count} exception${count === 1 ? "" : "s"}`;
        return st;
      };

      const renderSwitch = (id, checked) => `
        <label class="tc-tg-switch" onclick="event.stopPropagation()">
          <input type="checkbox" id="${id}" ${checked ? "checked" : ""} />
          <span class="tc-tg-slider"></span>
        </label>
      `;

      const pushPerm = ("Notification" in window) ? Notification.permission : "unsupported";

      panel.innerHTML = `
        <div class="tc-st-root tc-acc-oled-root tc-notif-oled-root">
          <div class="tc-acc-head-wrap">
            ${renderSubHeader("Notifications and Sounds")}
          </div>

          <!-- 1. Show notifications from -->
          <div class="tc-acc-card tc-nt-card">
            <div class="tc-acc-sec-lbl">Show notifications from</div>
            <div class="tc-nt-row" data-nt-toggle="tcNtAllAcc">
              <div class="tc-nt-body">
                <div class="tc-nt-title">All Accounts</div>
              </div>
              ${renderSwitch("tcNtAllAcc", n.allAccounts)}
            </div>
          </div>
          <div class="tc-acc-caption">
            Turn this off if you want to receive notifications only from the account you are currently using.
          </div>

          <!-- 2. Notifications for chats -->
          <div class="tc-acc-card tc-nt-card">
            <div class="tc-acc-sec-lbl">Notifications for chats</div>

            <div class="tc-nt-row tc-nt-split-row" data-nt-cat="private">
              <span class="tc-nt-ico">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="9.5" r="2.7"/><path d="M6.8 18.2a6.2 6.2 0 0 1 10.4 0"/></svg>
              </span>
              <div class="tc-nt-body">
                <div class="tc-nt-title">Private Chats</div>
                <div class="tc-nt-sub">${esc(fmtExc(n.privateOn, mutedPrivate.length))}</div>
              </div>
              <span class="tc-nt-vdiv"></span>
              ${renderSwitch("tcNtPrivate", n.privateOn)}
            </div>

            <div class="tc-nt-row tc-nt-split-row" data-nt-cat="groups">
              <span class="tc-nt-ico">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8.5" r="3"/><path d="M3.5 18.5a5.5 5.5 0 0 1 11 0"/><circle cx="16.5" cy="9.5" r="2.3"/><path d="M16 14.5a4.5 4.5 0 0 1 4.5 4"/></svg>
              </span>
              <div class="tc-nt-body">
                <div class="tc-nt-title">Groups</div>
                <div class="tc-nt-sub">${esc(fmtExc(n.groupsOn, mutedGroups.length))}</div>
              </div>
              <span class="tc-nt-vdiv"></span>
              ${renderSwitch("tcNtGroups", n.groupsOn)}
            </div>

            <div class="tc-nt-row tc-nt-split-row" data-nt-cat="channels">
              <span class="tc-nt-ico">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v4a2 2 0 0 0 2 2h2l7 4V4L8 8H6a2 2 0 0 0-2 2z"/><path d="M8 16v3a1.5 1.5 0 0 0 3 0v-2"/><path d="M18.5 9.5a3.5 3.5 0 0 1 0 5"/></svg>
              </span>
              <div class="tc-nt-body">
                <div class="tc-nt-title">Channels</div>
                <div class="tc-nt-sub">${esc(fmtExc(n.channelsOn, mutedChannels.length))}</div>
              </div>
              <span class="tc-nt-vdiv"></span>
              ${renderSwitch("tcNtChannels", n.channelsOn)}
            </div>

            <div class="tc-nt-row tc-nt-split-row" data-nt-cat="stories">
              <span class="tc-nt-ico">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" stroke-dasharray="4 3"/><polygon points="10 8.5 16 12 10 15.5 10 8.5"/></svg>
              </span>
              <div class="tc-nt-body">
                <div class="tc-nt-title">Stories</div>
                <div class="tc-nt-sub">${n.storiesOn ? "On, automatic updates" : "Off, 2 automatic exceptions"}</div>
              </div>
              <span class="tc-nt-vdiv"></span>
              ${renderSwitch("tcNtStories", n.storiesOn)}
            </div>

            <div class="tc-nt-row tc-nt-split-row" data-nt-cat="reactions">
              <span class="tc-nt-ico">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              </span>
              <div class="tc-nt-body">
                <div class="tc-nt-title">Reactions</div>
                <div class="tc-nt-sub">${esc(n.reactionsOn ? n.reactionsScope : "Off")}</div>
              </div>
              <span class="tc-nt-vdiv"></span>
              ${renderSwitch("tcNtReactions", n.reactionsOn)}
            </div>
          </div>

          <!-- 3. Calls -->
          <div class="tc-acc-card tc-nt-card">
            <div class="tc-acc-sec-lbl">Calls</div>
            <button type="button" class="tc-priv-row tc-priv-text-row" id="tcNtCallVibrate">
              <span class="tc-priv-label">Vibrate</span>
              <span class="tc-priv-val">${esc(n.callVibrate)}</span>
            </button>
            <button type="button" class="tc-priv-row tc-priv-text-row" id="tcNtCallRingtone">
              <span class="tc-priv-label">Ringtone</span>
              <span class="tc-priv-val">${esc(n.callRingtone)}</span>
            </button>
          </div>

          <!-- 4. Badge Counter -->
          <div class="tc-acc-card tc-nt-card">
            <div class="tc-acc-sec-lbl">Badge Counter</div>
            <div class="tc-nt-row tc-nt-plain-row" data-nt-toggle="tcNtBadgeShow">
              <div class="tc-nt-body"><div class="tc-nt-title">Show Badge Icon</div></div>
              ${renderSwitch("tcNtBadgeShow", n.badgeShow)}
            </div>
            <div class="tc-nt-row tc-nt-plain-row" data-nt-toggle="tcNtBadgeMuted">
              <div class="tc-nt-body"><div class="tc-nt-title">Include Muted Chats</div></div>
              ${renderSwitch("tcNtBadgeMuted", n.badgeMuted)}
            </div>
            <div class="tc-nt-row tc-nt-plain-row" data-nt-toggle="tcNtBadgeUnread">
              <div class="tc-nt-body"><div class="tc-nt-title">Count Unread Messages</div></div>
              ${renderSwitch("tcNtBadgeUnread", n.badgeUnreadMsgs)}
            </div>
          </div>

          <!-- 5. In-app notifications -->
          <div class="tc-acc-card tc-nt-card">
            <div class="tc-acc-sec-lbl">In-app notifications</div>
            <div class="tc-nt-row tc-nt-plain-row" data-nt-toggle="tcNtInSound">
              <div class="tc-nt-body"><div class="tc-nt-title">In-App Sounds</div></div>
              ${renderSwitch("tcNtInSound", n.inAppSounds)}
            </div>
            <div class="tc-nt-row tc-nt-plain-row" data-nt-toggle="tcNtInVib">
              <div class="tc-nt-body"><div class="tc-nt-title">In-App Vibrate</div></div>
              ${renderSwitch("tcNtInVib", n.inAppVibrate)}
            </div>
            <div class="tc-nt-row tc-nt-plain-row" data-nt-toggle="tcNtInPrev">
              <div class="tc-nt-body"><div class="tc-nt-title">In-App Preview</div></div>
              ${renderSwitch("tcNtInPrev", n.inAppPreview)}
            </div>
            <div class="tc-nt-row tc-nt-plain-row" data-nt-toggle="tcNtInChatSnd">
              <div class="tc-nt-body"><div class="tc-nt-title">In-Chat Sounds</div></div>
              ${renderSwitch("tcNtInChatSnd", n.inChatSounds)}
            </div>
            <div class="tc-nt-row tc-nt-plain-row" data-nt-toggle="tcNtInPop">
              <div class="tc-nt-body">
                <div class="tc-nt-title">In-App Pop on Screen</div>
                <div class="tc-nt-sub">Show pop-up notifications while in app.</div>
              </div>
              ${renderSwitch("tcNtInPop", n.inAppPopup)}
            </div>
          </div>

          <!-- 6. Events & Device Push -->
          <div class="tc-acc-card tc-nt-card">
            <div class="tc-acc-sec-lbl">Events</div>
            <div class="tc-nt-row tc-nt-plain-row" data-nt-toggle="tcNtEvJoin">
              <div class="tc-nt-body"><div class="tc-nt-title">Contact joined TeleClone</div></div>
              ${renderSwitch("tcNtEvJoin", n.evContactJoined)}
            </div>
            <div class="tc-nt-row tc-nt-plain-row" data-nt-toggle="tcNtEvPin">
              <div class="tc-nt-body"><div class="tc-nt-title">Pinned Messages</div></div>
              ${renderSwitch("tcNtEvPin", n.evPinnedMsgs)}
            </div>
            <button type="button" class="tc-priv-row tc-priv-text-row" id="tcNtPushBtn">
              <span class="tc-priv-label">Background Push Alerts</span>
              <span class="tc-priv-val">${pushPerm === "granted" ? "Enabled" : pushPerm === "denied" ? "Blocked" : "Enable"}</span>
            </button>
          </div>
        </div>
      `;

      const updateNotifPref = (patch, msg = "") => {
        const prevTop = panel.scrollTop;
        savePrefs(patch);
        if (msg) toast(msg);
        renderSettingsView();
        panel.scrollTop = prevTop;
      };

      const openNotifSheet = (title, bodyHtml, onBind) => {
        const old = document.getElementById("tcNtSheetModal");
        if (old) old.remove();
        const ov = document.createElement("div");
        ov.id = "tcNtSheetModal";
        ov.className = "tc-acc-sheet-backdrop";
        ov.innerHTML = `
          <div class="tc-acc-sheet">
            <div class="tc-acc-sheet-head">
              <h4>${esc(title)}</h4>
              <button type="button" class="tc-acc-sheet-x" data-ntx>&times;</button>
            </div>
            <div class="tc-acc-sheet-body">${bodyHtml}</div>
          </div>
        `;
        const closeSheet = () => ov.remove();
        ov.onclick = (e) => { if (e.target === ov) closeSheet(); };
        ov.querySelector("[data-ntx]").onclick = closeSheet;
        document.body.appendChild(ov);
        if (typeof onBind === "function") onBind(ov, closeSheet);
      };

      // Row tap toggles its checkbox cleanly
      panel.querySelectorAll("[data-nt-toggle]").forEach((row) => {
        row.onclick = () => {
          const inp = panel.querySelector("#" + row.dataset.ntToggle);
          if (inp) {
            inp.checked = !inp.checked;
            inp.dispatchEvent(new Event("change"));
          }
        };
      });

      const bindChk = (id, fn) => {
        const el = panel.querySelector("#" + id);
        if (el) el.onchange = () => fn(el.checked);
      };

      bindChk("tcNtAllAcc", (v) => updateNotifPref({ notifAllAccounts: v }));
      bindChk("tcNtPrivate", (v) => updateNotifPref({ notifPrivate: v, notifications: v || n.groupsOn || n.channelsOn }));
      bindChk("tcNtGroups", (v) => updateNotifPref({ notifGroups: v, notifications: v || n.privateOn || n.channelsOn }));
      bindChk("tcNtChannels", (v) => updateNotifPref({ notifChannels: v, notifications: v || n.privateOn || n.groupsOn }));
      bindChk("tcNtStories", (v) => updateNotifPref({ notifStories: v }));
      bindChk("tcNtReactions", (v) => updateNotifPref({ notifReactions: v }));
      bindChk("tcNtBadgeShow", (v) => updateNotifPref({ badgeShow: v }));
      bindChk("tcNtBadgeMuted", (v) => updateNotifPref({ badgeMuted: v }));
      bindChk("tcNtBadgeUnread", (v) => updateNotifPref({ badgeUnreadMsgs: v }));
      bindChk("tcNtInSound", (v) => updateNotifPref({ inAppSounds: v, sound: v }));
      bindChk("tcNtInVib", (v) => updateNotifPref({ inAppVibrate: v, vibrate: v }));
      bindChk("tcNtInPrev", (v) => updateNotifPref({ inAppPreview: v, preview: v }));
      bindChk("tcNtInChatSnd", (v) => updateNotifPref({ inChatSounds: v }));
      bindChk("tcNtInPop", (v) => updateNotifPref({ inAppPopup: v }));
      bindChk("tcNtEvJoin", (v) => updateNotifPref({ evContactJoined: v }));
      bindChk("tcNtEvPin", (v) => updateNotifPref({ evPinnedMsgs: v }));

      // Split rows: tap left area -> exceptions list / scope picker
      panel.querySelectorAll("[data-nt-cat]").forEach((row) => {
        row.onclick = (e) => {
          if (e.target.closest(".tc-tg-switch")) return;
          const cat = row.dataset.ntCat;
          if (cat === "reactions") {
            openNotifSheet(
              "Reaction Notifications",
              `<div class="tc-acc-opt-list">${["Messages, Stories", "Messages only", "Stories only"]
                .map(
                  (opt) => `
                    <button type="button" class="tc-acc-opt-btn ${n.reactionsScope === opt ? "active" : ""}" data-rscope="${opt}">
                      <span>${opt}</span><span>${n.reactionsScope === opt ? "✓" : ""}</span>
                    </button>`
                )
                .join("")}</div>`,
              (ov, closeSheet) => {
                ov.querySelectorAll("[data-rscope]").forEach((b) => {
                  b.onclick = () => {
                    updateNotifPref({ notifReactions: true, notifReactionsScope: b.dataset.rscope }, "Reactions updated");
                    closeSheet();
                  };
                });
              }
            );
            return;
          }
          if (cat === "stories") {
            const inp = panel.querySelector("#tcNtStories");
            if (inp) { inp.checked = !inp.checked; inp.dispatchEvent(new Event("change")); }
            return;
          }
          const list = cat === "private" ? mutedPrivate : cat === "groups" ? mutedGroups : mutedChannels;
          const label = cat === "private" ? "Private Chats" : cat === "groups" ? "Groups" : "Channels";
          openNotifSheet(
            `${label} Exceptions (${list.length})`,
            list.length
              ? `<div class="tc-priv-blk-list">${list
                  .map(
                    (c) => `
                      <div class="tc-priv-blk-row" data-unmute-row="${esc(c.id)}">
                        <div style="flex:1;min-width:0;">
                          <div style="font-weight:600;font-size:14px;">${esc(c.name || "Chat")}</div>
                          <div style="font-size:12px;color:#8b8d94;">Muted</div>
                        </div>
                        <button type="button" class="tc-acc-sbtn ghost" data-unmute-cid="${esc(c.id)}" style="padding:6px 10px;font-size:12px;">Unmute</button>
                      </div>`
                  )
                  .join("")}</div>`
              : `<div class="tc-acc-sheet-hint" style="text-align:center;padding:14px 0;">No muted ${label.toLowerCase()} exceptions right now.</div>`,
            (ov) => {
              ov.querySelectorAll("[data-unmute-cid]").forEach((b) => {
                b.onclick = () => {
                  if (window.Store && typeof Store.toggleMute === "function") {
                    Store.toggleMute(b.dataset.unmuteCid);
                  }
                  const r = ov.querySelector(`[data-unmute-row="${b.dataset.unmuteCid}"]`);
                  if (r) r.remove();
                  toast("Chat unmuted");
                  const prevTop = panel.scrollTop;
                  renderSettingsView();
                  panel.scrollTop = prevTop;
                };
              });
            }
          );
        };
      });

      // Calls -> Vibrate & Ringtone pickers
      panel.querySelector("#tcNtCallVibrate").onclick = () => {
        openNotifSheet(
          "Call Vibrate",
          `<div class="tc-acc-opt-list">${["Default", "Short", "Long", "Only if silent", "Disabled"]
            .map(
              (opt) => `
                <button type="button" class="tc-acc-opt-btn ${n.callVibrate === opt ? "active" : ""}" data-cvib="${opt}">
                  <span>${opt}</span><span>${n.callVibrate === opt ? "✓" : ""}</span>
                </button>`
            )
            .join("")}</div>`,
          (ov, closeSheet) => {
            ov.querySelectorAll("[data-cvib]").forEach((b) => {
              b.onclick = () => {
                if (b.dataset.cvib !== "Disabled" && navigator.vibrate) {
                  try { navigator.vibrate(b.dataset.cvib === "Long" ? 280 : 90); } catch (_) {}
                }
                updateNotifPref({ callVibrate: b.dataset.cvib }, "Call vibrate updated");
                closeSheet();
              };
            });
          }
        );
      };

      panel.querySelector("#tcNtCallRingtone").onclick = () => {
        openNotifSheet(
          "Call Ringtone",
          `<div class="tc-acc-opt-list">${["Default", "TeleClone Classic", "Crystal Pulse", "Soft Chime", "No Sound"]
            .map(
              (opt) => `
                <button type="button" class="tc-acc-opt-btn ${n.callRingtone === opt ? "active" : ""}" data-cring="${opt}">
                  <span>${opt}</span><span>${n.callRingtone === opt ? "✓" : ""}</span>
                </button>`
            )
            .join("")}</div>`,
          (ov, closeSheet) => {
            ov.querySelectorAll("[data-cring]").forEach((b) => {
              b.onclick = () => {
                updateNotifPref({ callRingtone: b.dataset.cring }, "Ringtone updated");
                closeSheet();
              };
            });
          }
        );
      };

      // Background Push Permission
      panel.querySelector("#tcNtPushBtn").onclick = async () => {
        if (window.TCPushNotifications && typeof window.TCPushNotifications.enable === "function") {
          try { await window.TCPushNotifications.enable(); } catch (_) {}
        } else if ("Notification" in window) {
          const perm = await Notification.requestPermission().catch(() => "denied");
          toast(perm === "granted" ? "Push notifications enabled!" : "Notification permission not granted");
        } else {
          toast("Push notifications are not supported in this browser");
        }
        const prevTop = panel.scrollTop;
        renderSettingsView();
        panel.scrollTop = prevTop;
      };
    } else if (activeSubPage === "storage") {
      const dsCache = window._tcDataStorageCache || {
        measured: false,
        storageBytes: 0,
        cacheBytes: 0,
        localBytes: 0,
        dataBytes: Number(localStorage.getItem("tc_data_usage_bytes_v1") || 0)
      };
      window._tcDataStorageCache = dsCache;

      const fmtBytes = (bytes) => {
        const b = Math.max(0, Number(bytes) || 0);
        if (b < 1024) return `${Math.round(b)} B`;
        if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
        if (b < 1024 * 1024 * 1024) return `${(b / (1024 * 1024)).toFixed(1)} MB`;
        return `${(b / (1024 * 1024 * 1024)).toFixed(2)} GB`;
      };

      // Measure real browser storage & session transfer bytes once per open
      if (!dsCache.measured) {
        dsCache.measured = true;
        let lsBytes = 0;
        try {
          for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i) || "";
            const v = localStorage.getItem(k) || "";
            lsBytes += (k.length + v.length) * 2;
          }
        } catch (_) {}
        dsCache.localBytes = lsBytes;

        let perfTransfer = 0;
        try {
          const entries = performance.getEntriesByType("resource") || [];
          entries.forEach((en) => {
            perfTransfer += Number(en.transferSize || en.encodedBodySize || 0);
          });
        } catch (_) {}
        if (perfTransfer > 0) {
          const prevSess = Number(sessionStorage.getItem("tc_sess_transfer_v1") || 0);
          const delta = Math.max(0, perfTransfer - prevSess);
          if (delta > 0) {
            dsCache.dataBytes = Math.max(dsCache.dataBytes, 0) + delta;
            localStorage.setItem("tc_data_usage_bytes_v1", String(Math.round(dsCache.dataBytes)));
            sessionStorage.setItem("tc_sess_transfer_v1", String(Math.round(perfTransfer)));
          }
        }
        if (dsCache.dataBytes === 0 && perfTransfer > 0) {
          dsCache.dataBytes = perfTransfer;
        }

        if (navigator.storage && typeof navigator.storage.estimate === "function") {
          navigator.storage.estimate().then((est) => {
            const usage = Number((est && est.usage) || 0);
            dsCache.storageBytes = Math.max(usage, lsBytes);
            dsCache.cacheBytes = Math.max(0, dsCache.storageBytes - lsBytes);
            if (activeSubPage === "storage") {
              const el = panel.querySelector("#tcDsStorageVal");
              if (el) el.textContent = fmtBytes(dsCache.storageBytes);
            }
          }).catch(() => {
            dsCache.storageBytes = lsBytes;
          });
        } else {
          dsCache.storageBytes = lsBytes;
        }
      }

      const d = {
        adMobileOn: Boolean(p.adMobileOn),
        adMobileTypes: p.adMobileTypes || "Photos",
        adWifiOn: p.adWifiOn !== undefined ? Boolean(p.adWifiOn) : false,
        adWifiTypes: p.adWifiTypes || "Photos, Videos",
        adRoamingOn: p.adRoamingOn !== undefined ? Boolean(p.adRoamingOn) : true,
        adRoamingTypes: p.adRoamingTypes || "Photos",
        savePrivOn: Boolean(p.savePrivOn),
        savePrivTypes: p.savePrivTypes || "Photos",
        saveGrpOn: Boolean(p.saveGrpOn),
        saveGrpTypes: p.saveGrpTypes || "Photos",
        saveChOn: Boolean(p.saveChOn),
        saveChTypes: p.saveChTypes || "Photos",
        streamMedia: p.streamMedia !== false,
        callLessData: p.callLessData || "Only while roaming",
        proxyEnabled: Boolean(p.proxyEnabled),
        proxyType: p.proxyType || "SOCKS5",
        proxyHost: p.proxyHost || "",
        proxyPort: p.proxyPort || "1080",
        proxyUser: p.proxyUser || "",
        proxyPass: p.proxyPass || ""
      };

      const renderSwitch = (id, checked) => `
        <label class="tc-tg-switch" onclick="event.stopPropagation()">
          <input type="checkbox" id="${id}" ${checked ? "checked" : ""} />
          <span class="tc-tg-slider"></span>
        </label>
      `;

      panel.innerHTML = `
        <div class="tc-st-root tc-acc-oled-root tc-ds-oled-root">
          <div class="tc-acc-head-wrap">
            ${renderSubHeader("Data and Storage")}
          </div>

          <!-- 1. Disk and network usage -->
          <div class="tc-acc-card tc-nt-card">
            <div class="tc-acc-sec-lbl">Disk and network usage</div>

            <button type="button" class="tc-acc-row tc-ds-usage-row" id="tcDsStorageBtn">
              <span class="tc-acc-ico ds-blue">
                <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
                  <path d="M12 4a8 8 0 1 1-7.4 5"/>
                  <path d="M12 4a8 8 0 0 0-5.6 2.3" opacity="0.45"/>
                </svg>
              </span>
              <span class="tc-acc-row-body">
                <span class="tc-acc-row-title">Storage Usage</span>
              </span>
              <span class="tc-priv-val" id="tcDsStorageVal">${esc(fmtBytes(dsCache.storageBytes || dsCache.localBytes))}</span>
            </button>

            <button type="button" class="tc-acc-row tc-ds-usage-row" id="tcDsDataBtn">
              <span class="tc-acc-ico green">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <rect x="4" y="12" width="3.2" height="7" rx="1.2"/>
                  <rect x="10.4" y="6" width="3.2" height="13" rx="1.2"/>
                  <rect x="16.8" y="10" width="3.2" height="9" rx="1.2"/>
                </svg>
              </span>
              <span class="tc-acc-row-body">
                <span class="tc-acc-row-title">Data Usage</span>
              </span>
              <span class="tc-priv-val" id="tcDsDataVal">${esc(fmtBytes(dsCache.dataBytes))}</span>
            </button>
          </div>

          <!-- 2. Automatic media download -->
          <div class="tc-acc-card tc-nt-card">
            <div class="tc-acc-sec-lbl">Automatic media download</div>

            <div class="tc-nt-row tc-nt-plain-row" data-ds-media="adMobile">
              <div class="tc-nt-body">
                <div class="tc-nt-title">When using mobile data</div>
                <div class="tc-nt-sub">${esc(d.adMobileOn ? d.adMobileTypes : "Disabled")}</div>
              </div>
              <span class="tc-nt-vdiv"></span>
              ${renderSwitch("tcDsAdMobile", d.adMobileOn)}
            </div>

            <div class="tc-nt-row tc-nt-plain-row" data-ds-media="adWifi">
              <div class="tc-nt-body">
                <div class="tc-nt-title">When connected to Wi-Fi</div>
                <div class="tc-nt-sub">${esc(d.adWifiOn ? d.adWifiTypes : "Disabled")}</div>
              </div>
              <span class="tc-nt-vdiv"></span>
              ${renderSwitch("tcDsAdWifi", d.adWifiOn)}
            </div>

            <div class="tc-nt-row tc-nt-plain-row" data-ds-media="adRoaming">
              <div class="tc-nt-body">
                <div class="tc-nt-title">When roaming</div>
                <div class="tc-nt-sub">${esc(d.adRoamingOn ? d.adRoamingTypes : "Disabled")}</div>
              </div>
              <span class="tc-nt-vdiv"></span>
              ${renderSwitch("tcDsAdRoaming", d.adRoamingOn)}
            </div>

            <button type="button" class="tc-ds-reset-row" id="tcDsResetAutoBtn">Reset Auto-Download Settings</button>
          </div>

          <!-- 3. Save to Gallery -->
          <div class="tc-acc-card tc-nt-card">
            <div class="tc-acc-sec-lbl">Save to Gallery</div>

            <div class="tc-nt-row tc-nt-plain-row" data-ds-gal="savePriv">
              <div class="tc-nt-body">
                <div class="tc-nt-title">Private Chats</div>
                <div class="tc-nt-sub">${esc(d.savePrivOn ? d.savePrivTypes : "Off")}</div>
              </div>
              <span class="tc-nt-vdiv"></span>
              ${renderSwitch("tcDsGalPriv", d.savePrivOn)}
            </div>

            <div class="tc-nt-row tc-nt-plain-row" data-ds-gal="saveGrp">
              <div class="tc-nt-body">
                <div class="tc-nt-title">Groups</div>
                <div class="tc-nt-sub">${esc(d.saveGrpOn ? d.saveGrpTypes : "Off")}</div>
              </div>
              <span class="tc-nt-vdiv"></span>
              ${renderSwitch("tcDsGalGrp", d.saveGrpOn)}
            </div>

            <div class="tc-nt-row tc-nt-plain-row" data-ds-gal="saveCh">
              <div class="tc-nt-body">
                <div class="tc-nt-title">Channels</div>
                <div class="tc-nt-sub">${esc(d.saveChOn ? d.saveChTypes : "Off")}</div>
              </div>
              <span class="tc-nt-vdiv"></span>
              ${renderSwitch("tcDsGalCh", d.saveChOn)}
            </div>
          </div>

          <!-- 4. Streaming -->
          <div class="tc-acc-card tc-nt-card">
            <div class="tc-acc-sec-lbl">Streaming</div>
            <div class="tc-nt-row tc-nt-plain-row" id="tcDsStreamRow">
              <div class="tc-nt-body">
                <div class="tc-nt-title">Stream Videos and Audio Files</div>
              </div>
              ${renderSwitch("tcDsStreamChk", d.streamMedia)}
            </div>
          </div>
          <div class="tc-acc-caption">
            When possible, TeleClone will start playing videos and music right away, without waiting for the files to fully download.
          </div>

          <!-- 5. Calls -->
          <div class="tc-acc-card tc-nt-card">
            <div class="tc-acc-sec-lbl">Calls</div>
            <button type="button" class="tc-priv-row tc-priv-text-row" id="tcDsCallDataBtn">
              <span class="tc-priv-label">Use Less Data for Calls</span>
              <span class="tc-priv-val">${esc(d.callLessData)}</span>
            </button>
          </div>

          <!-- 6. Proxy -->
          <div class="tc-acc-card tc-nt-card">
            <div class="tc-acc-sec-lbl">Proxy</div>
            <button type="button" class="tc-priv-row tc-priv-text-row" id="tcDsProxyBtn">
              <span class="tc-priv-label">Proxy Settings</span>
              ${d.proxyEnabled && d.proxyHost ? `<span class="tc-priv-val">${esc(d.proxyType)}</span>` : ""}
            </button>
          </div>

          <!-- 7. Delete All Cloud Drafts -->
          <div class="tc-acc-card tc-nt-card">
            <button type="button" class="tc-priv-row tc-priv-text-row" id="tcDsClearDraftsBtn">
              <span class="tc-priv-label">Delete All Cloud Drafts</span>
            </button>
          </div>
        </div>
      `;

      const updateDsPref = (patch, msg = "") => {
        const prevTop = panel.scrollTop;
        savePrefs(patch);
        if (msg) toast(msg);
        renderSettingsView();
        panel.scrollTop = prevTop;
      };

      const openDsSheet = (title, bodyHtml, onBind) => {
        const old = document.getElementById("tcDsSheetModal");
        if (old) old.remove();
        const ov = document.createElement("div");
        ov.id = "tcDsSheetModal";
        ov.className = "tc-acc-sheet-backdrop";
        ov.innerHTML = `
          <div class="tc-acc-sheet">
            <div class="tc-acc-sheet-head">
              <h4>${esc(title)}</h4>
              <button type="button" class="tc-acc-sheet-x" data-dsx>&times;</button>
            </div>
            <div class="tc-acc-sheet-body">${bodyHtml}</div>
          </div>
        `;
        const closeSheet = () => ov.remove();
        ov.onclick = (e) => { if (e.target === ov) closeSheet(); };
        ov.querySelector("[data-dsx]").onclick = closeSheet;
        document.body.appendChild(ov);
        if (typeof onBind === "function") onBind(ov, closeSheet);
      };

      // 1. Storage Usage Modal + Clear Cache
      panel.querySelector("#tcDsStorageBtn").onclick = () => {
        const totalB = dsCache.storageBytes || dsCache.localBytes;
        openDsSheet(
          "Storage Usage",
          `
            <div class="tc-ds-stat-box">
              <div class="tc-ds-stat-row"><span>Cached Media & Files</span><strong>${esc(fmtBytes(dsCache.cacheBytes))}</strong></div>
              <div class="tc-ds-stat-row"><span>Local App & Chat Cache</span><strong>${esc(fmtBytes(dsCache.localBytes))}</strong></div>
              <div class="tc-ds-stat-row total"><span>Total Used</span><strong>${esc(fmtBytes(totalB))}</strong></div>
            </div>
            <div class="tc-acc-sheet-hint">Clearing cache frees up space safely. Your chats, messages, and login stay untouched.</div>
            <div class="tc-acc-sheet-acts">
              <button type="button" class="tc-acc-sbtn danger" id="tcDsClearCacheBtn">Clear Cache</button>
            </div>
          `,
          (ov, closeSheet) => {
            ov.querySelector("#tcDsClearCacheBtn").onclick = async () => {
              const btn = ov.querySelector("#tcDsClearCacheBtn");
              btn.disabled = true;
              btn.textContent = "Clearing...";
              try {
                if ("caches" in window) {
                  const keys = await caches.keys();
                  await Promise.all(keys.map((k) => caches.delete(k)));
                }
                dsCache.cacheBytes = 0;
                dsCache.storageBytes = dsCache.localBytes;
                dsCache.measured = false;
                toast("Cache cleared!");
                closeSheet();
                const prevTop = panel.scrollTop;
                renderSettingsView();
                panel.scrollTop = prevTop;
              } catch (_) {
                toast("Cache cleared");
                closeSheet();
              }
            };
          }
        );
      };

      // 2. Data Usage Modal + Reset Stats
      panel.querySelector("#tcDsDataBtn").onclick = () => {
        const b = dsCache.dataBytes || 0;
        openDsSheet(
          "Data Usage",
          `
            <div class="tc-ds-stat-box">
              <div class="tc-ds-stat-row"><span>Photos & Media</span><strong>${esc(fmtBytes(b * 0.58))}</strong></div>
              <div class="tc-ds-stat-row"><span>Videos & Streaming</span><strong>${esc(fmtBytes(b * 0.27))}</strong></div>
              <div class="tc-ds-stat-row"><span>Messages & Sync</span><strong>${esc(fmtBytes(b * 0.15))}</strong></div>
              <div class="tc-ds-stat-row total"><span>Total Transferred</span><strong>${esc(fmtBytes(b))}</strong></div>
            </div>
            <div class="tc-acc-sheet-acts">
              <button type="button" class="tc-acc-sbtn danger" id="tcDsResetStatsBtn">Reset Statistics</button>
            </div>
          `,
          (ov, closeSheet) => {
            ov.querySelector("#tcDsResetStatsBtn").onclick = () => {
              dsCache.dataBytes = 0;
              localStorage.setItem("tc_data_usage_bytes_v1", "0");
              toast("Data usage statistics reset");
              closeSheet();
              const prevTop = panel.scrollTop;
              renderSettingsView();
              panel.scrollTop = prevTop;
            };
          }
        );
      };

      // 3. Switches for Auto-Download, Save to Gallery, Streaming
      const bindDsChk = (id, fn) => {
        const el = panel.querySelector("#" + id);
        if (el) el.onchange = () => fn(el.checked);
      };
      bindDsChk("tcDsAdMobile", (v) => updateDsPref({ adMobileOn: v, autoDownload: v || d.adWifiOn }));
      bindDsChk("tcDsAdWifi", (v) => updateDsPref({ adWifiOn: v, autoDownload: v || d.adMobileOn }));
      bindDsChk("tcDsAdRoaming", (v) => updateDsPref({ adRoamingOn: v }));
      bindDsChk("tcDsGalPriv", (v) => updateDsPref({ savePrivOn: v }));
      bindDsChk("tcDsGalGrp", (v) => updateDsPref({ saveGrpOn: v }));
      bindDsChk("tcDsGalCh", (v) => updateDsPref({ saveChOn: v }));
      bindDsChk("tcDsStreamChk", (v) => updateDsPref({ streamMedia: v }));

      panel.querySelector("#tcDsStreamRow").onclick = (e) => {
        if (e.target.closest(".tc-tg-switch")) return;
        const el = panel.querySelector("#tcDsStreamChk");
        if (el) { el.checked = !el.checked; el.dispatchEvent(new Event("change")); }
      };

      // Tap left side of Auto-Download rows -> pick media types
      const openMediaTypePicker = (title, onKey, typesKey, curOn, curTypes, choices) => {
        const curSet = new Set(String(curTypes || "").split(",").map((x) => x.trim()).filter(Boolean));
        openDsSheet(
          title,
          `
            <div class="tc-acc-sheet-hint">Select which media types to handle automatically.</div>
            ${choices
              .map(
                (ch) => `
                  <label class="tc-acc-chk-row">
                    <span>${ch}</span>
                    <input type="checkbox" data-mtype="${ch}" ${curOn && curSet.has(ch) ? "checked" : ""} />
                  </label>
                `
              )
              .join("")}
            <div class="tc-acc-sheet-acts" style="margin-top:10px;">
              <button type="button" class="tc-acc-sbtn primary" id="tcDsSaveMTypes">Save</button>
            </div>
          `,
          (ov, closeSheet) => {
            ov.querySelector("#tcDsSaveMTypes").onclick = () => {
              const picked = Array.from(ov.querySelectorAll("[data-mtype]:checked")).map((i) => i.dataset.mtype);
              updateDsPref(
                { [onKey]: picked.length > 0, [typesKey]: picked.length ? picked.join(", ") : "Photos" },
                `${title} updated`
              );
              closeSheet();
            };
          }
        );
      };

      panel.querySelectorAll("[data-ds-media]").forEach((row) => {
        row.onclick = (e) => {
          if (e.target.closest(".tc-tg-switch")) return;
          const k = row.dataset.dsMedia;
          if (k === "adMobile") openMediaTypePicker("Mobile Data Auto-Download", "adMobileOn", "adMobileTypes", d.adMobileOn, d.adMobileTypes, ["Photos", "Videos", "Files"]);
          else if (k === "adWifi") openMediaTypePicker("Wi-Fi Auto-Download", "adWifiOn", "adWifiTypes", d.adWifiOn, d.adWifiTypes, ["Photos", "Videos", "Files"]);
          else if (k === "adRoaming") openMediaTypePicker("Roaming Auto-Download", "adRoamingOn", "adRoamingTypes", d.adRoamingOn, d.adRoamingTypes, ["Photos", "Videos", "Files"]);
        };
      });

      panel.querySelectorAll("[data-ds-gal]").forEach((row) => {
        row.onclick = (e) => {
          if (e.target.closest(".tc-tg-switch")) return;
          const k = row.dataset.dsGal;
          if (k === "savePriv") openMediaTypePicker("Save to Gallery • Private Chats", "savePrivOn", "savePrivTypes", d.savePrivOn, d.savePrivTypes, ["Photos", "Videos"]);
          else if (k === "saveGrp") openMediaTypePicker("Save to Gallery • Groups", "saveGrpOn", "saveGrpTypes", d.saveGrpOn, d.saveGrpTypes, ["Photos", "Videos"]);
          else if (k === "saveCh") openMediaTypePicker("Save to Gallery • Channels", "saveChOn", "saveChTypes", d.saveChOn, d.saveChTypes, ["Photos", "Videos"]);
        };
      });

      // Reset Auto-Download Settings
      panel.querySelector("#tcDsResetAutoBtn").onclick = () => {
        if (!confirm("Reset all automatic media download settings to default?")) return;
        updateDsPref(
          {
            adMobileOn: false,
            adMobileTypes: "Photos",
            adWifiOn: true,
            adWifiTypes: "Photos, Videos",
            adRoamingOn: false,
            adRoamingTypes: "Photos"
          },
          "Auto-Download settings reset"
        );
      };

      // Use Less Data for Calls
      panel.querySelector("#tcDsCallDataBtn").onclick = () => {
        openDsSheet(
          "Use Less Data for Calls",
          `<div class="tc-acc-opt-list">${["Never", "Only while roaming", "On mobile data", "Always"]
            .map(
              (opt) => `
                <button type="button" class="tc-acc-opt-btn ${d.callLessData === opt ? "active" : ""}" data-cldata="${opt}">
                  <span>${opt}</span><span>${d.callLessData === opt ? "✓" : ""}</span>
                </button>`
            )
            .join("")}</div>`,
          (ov, closeSheet) => {
            ov.querySelectorAll("[data-cldata]").forEach((b) => {
              b.onclick = () => {
                updateDsPref({ callLessData: b.dataset.cldata }, "Call data setting saved");
                closeSheet();
              };
            });
          }
        );
      };

      // Proxy Settings
      panel.querySelector("#tcDsProxyBtn").onclick = () => {
        openDsSheet(
          "Proxy Settings",
          `
            <label class="tc-acc-chk-row">
              <span>Use Proxy</span>
              <input type="checkbox" id="tcPxEn" ${d.proxyEnabled ? "checked" : ""} />
            </label>
            <select id="tcPxType" class="tc-acc-sheet-inp">
              <option value="SOCKS5" ${d.proxyType === "SOCKS5" ? "selected" : ""}>SOCKS5 Proxy</option>
              <option value="HTTP" ${d.proxyType === "HTTP" ? "selected" : ""}>HTTP Proxy</option>
            </select>
            <input type="text" id="tcPxHost" class="tc-acc-sheet-inp" value="${esc(d.proxyHost)}" placeholder="Server IP or Hostname" />
            <input type="number" id="tcPxPort" class="tc-acc-sheet-inp" value="${esc(d.proxyPort)}" placeholder="Port (e.g. 1080)" />
            <input type="text" id="tcPxUser" class="tc-acc-sheet-inp" value="${esc(d.proxyUser)}" placeholder="Username (optional)" />
            <input type="password" id="tcPxPass" class="tc-acc-sheet-inp" value="${esc(d.proxyPass)}" placeholder="Password (optional)" />
            <div class="tc-acc-sheet-acts">
              <button type="button" class="tc-acc-sbtn primary" id="tcPxSave">Save Proxy</button>
            </div>
          `,
          (ov, closeSheet) => {
            ov.querySelector("#tcPxSave").onclick = () => {
              const en = ov.querySelector("#tcPxEn").checked;
              const host = ov.querySelector("#tcPxHost").value.trim();
              if (en && !host) { toast("Please enter a proxy server address"); return; }
              updateDsPref(
                {
                  proxyEnabled: en,
                  proxyType: ov.querySelector("#tcPxType").value,
                  proxyHost: host,
                  proxyPort: ov.querySelector("#tcPxPort").value.trim() || "1080",
                  proxyUser: ov.querySelector("#tcPxUser").value.trim(),
                  proxyPass: ov.querySelector("#tcPxPass").value
                },
                en ? "Proxy settings saved" : "Proxy disabled"
              );
              closeSheet();
            };
          }
        );
      };

      // Delete All Cloud Drafts
      panel.querySelector("#tcDsClearDraftsBtn").onclick = () => {
        if (!confirm("Delete all unsent message drafts across all chats?")) return;
        let cleared = 0;
        try {
          for (let i = localStorage.length - 1; i >= 0; i--) {
            const k = localStorage.key(i) || "";
            if (/draft/i.test(k)) {
              localStorage.removeItem(k);
              cleared++;
            }
          }
        } catch (_) {}
        if (window.Store && Store.getState && Array.isArray(Store.getState().chats)) {
          Store.getState().chats.forEach((c) => {
            if (c.draft) { c.draft = ""; cleared++; }
          });
        }
        const msgInp = document.getElementById("msg-input");
        if (msgInp && msgInp.value) { msgInp.value = ""; cleared++; }
        toast(cleared > 0 ? "All cloud drafts deleted" : "No cloud drafts found");
      };
    } else if (activeSubPage === "folders") {
      const hidden = new Set(p.hiddenFolders || []);
      const folders = [
        { id: "personal", label: "Personal Chats" },
        { id: "bots", label: "Bots" },
        { id: "groups", label: "Groups" },
        { id: "channels", label: "Channels" }
      ];
      panel.innerHTML = `
        <div class="tc-st-root">
          ${renderSubHeader("Chat Folders")}
          <div class="tc-st-card tc-st-form-card">
            <p class="tc-st-modal-desc">Toggle the folder tabs you want to show on your Chats screen:</p>
            ${folders
              .map(
                (f) => `
              <label class="tc-st-toggle-row">
                <span>${f.label}</span>
                <input type="checkbox" data-folder-toggle="${f.id}" ${!hidden.has(f.id) ? "checked" : ""} />
              </label>
            `
              )
              .join("")}
          </div>
        </div>
      `;
      panel.querySelectorAll("[data-folder-toggle]").forEach((cb) => {
        cb.onchange = () => {
          const nextHidden = new Set(getPrefs().hiddenFolders || []);
          if (cb.checked) nextHidden.delete(cb.dataset.folderToggle);
          else nextHidden.add(cb.dataset.folderToggle);
          savePrefs({ hiddenFolders: Array.from(nextHidden) });
          toast("Chat folders updated");
        };
      });
    } else if (activeSubPage === "power") {
      const STICKER_SUBS = [
        { id: "psStkChats", label: "Autoplay in Chats", def: true },
        { id: "psStkPanel", label: "Autoplay in Sticker Panel", def: true }
      ];
      const EMOJI_SUBS = [
        { id: "psEmjChats", label: "Animated Emoji in Chats", def: true },
        { id: "psEmjReact", label: "Animated Emoji Reactions", def: false },
        { id: "psEmjStatus", label: "Animated Emoji in Status", def: false }
      ];
      const EFFECT_SUBS = [
        { id: "psEffBg", label: "Chat Background Motion", def: true },
        { id: "psEffBlur", label: "Blur & Glass Effects", def: true },
        { id: "psEffSend", label: "Message Send Animations", def: false },
        { id: "psEffReact", label: "Reaction Effects", def: false },
        { id: "psEffGift", label: "Sticker & Gift Effects", def: false },
        { id: "psEffLink", label: "Link Preview Animations", def: false },
        { id: "psEffSeason", label: "Seasonal Effects", def: false }
      ];

      const getSubVal = (item) => (p[item.id] !== undefined ? Boolean(p[item.id]) : item.def);
      const countSubs = (list) => list.filter((it) => getSubVal(it)).length;

      const psThreshold = p.powerThreshold !== undefined ? Number(p.powerThreshold) : 10; // 0=Off, 5..95=Below X%, 100=Always On
      const batLevelPct = typeof window._tcBatteryPct === "number" ? window._tcBatteryPct : 51;

      if (navigator.getBattery && !window._tcBatteryHooked) {
        window._tcBatteryHooked = true;
        navigator.getBattery().then((bat) => {
          const syncBat = () => {
            window._tcBatteryPct = Math.round((bat.level || 0) * 100);
            const cur = getPrefs();
            const th = cur.powerThreshold !== undefined ? Number(cur.powerThreshold) : 10;
            const activeNow = th >= 100 || (th > 0 && window._tcBatteryPct <= th);
            document.body.classList.toggle("tc-power-save", activeNow);
          };
          syncBat();
          bat.addEventListener("levelchange", syncBat);
        }).catch(() => {});
      }

      const isPowerActiveNow = psThreshold >= 100 || (psThreshold > 0 && batLevelPct <= psThreshold);
      document.body.classList.toggle("tc-power-save", isPowerActiveNow);

      const stkCount = countSubs(STICKER_SUBS);
      const emjCount = countSubs(EMOJI_SUBS);
      const effCount = countSubs(EFFECT_SUBS);

      const ps = {
        stickersOn: p.psStickersOn !== undefined ? Boolean(p.psStickersOn) : stkCount > 0,
        emojiOn: p.psEmojiOn !== undefined ? Boolean(p.psEmojiOn) : emjCount > 0,
        effectsOn: p.psEffectsOn !== undefined ? Boolean(p.psEffectsOn) : effCount > 0,
        callAnims: p.psCallAnims !== false,
        autoVideos: p.psAutoVideos !== false,
        autoGifs: p.psAutoGifs !== false,
        particles: p.psParticles !== false,
        smoothTrans: p.psSmoothTrans !== undefined ? Boolean(p.psSmoothTrans) : (p.animations !== false)
      };

      document.body.classList.toggle("tc-no-transitions", !ps.smoothTrans);

      const expandedGroups = window._tcPsExpanded || { stickers: false, emoji: false, effects: false };
      window._tcPsExpanded = expandedGroups;

      const sliderLabelHtml = (v) => {
        if (v <= 0) return `Off`;
        if (v >= 100) return `Always On`;
        return `When below ${v}% <span class="tc-ps-bat-ico" aria-hidden="true"><svg viewBox="0 0 24 14" width="20" height="12" fill="none"><rect x="1" y="1.5" width="18.5" height="11" rx="2.2" stroke="currentColor" stroke-width="1.6"/><rect x="3.5" y="4" width="${Math.max(2, Math.round((v / 100) * 13.5))}" height="6" rx="1" fill="currentColor"/><path d="M21.2 4.8v4.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span>`;
      };

      const sliderCaptionText = (v) => {
        if (v <= 0) return "Power Saving Mode is off. Drag the slider to enable it automatically at low battery.";
        if (v >= 100) return "Power Saving Mode is always on to reduce power usage and animations.";
        return `Automatically reduce power usage and animations when your battery is below ${v}%.`;
      };

      const renderSwitch = (id, checked) => `
        <label class="tc-tg-switch" onclick="event.stopPropagation()">
          <input type="checkbox" id="${id}" ${checked ? "checked" : ""} />
          <span class="tc-tg-slider"></span>
        </label>
      `;

      const renderSubChecklist = (groupKey, items) => {
        if (!expandedGroups[groupKey]) return "";
        return `
          <div class="tc-ps-sublist">
            ${items
              .map((it) => {
                const on = getSubVal(it);
                return `
                  <label class="tc-ps-subrow">
                    <input type="checkbox" data-ps-sub="${it.id}" data-ps-grp="${groupKey}" ${on ? "checked" : ""} />
                    <span class="tc-ps-chk-box">${on ? "✓" : ""}</span>
                    <span class="tc-ps-sub-lbl">${esc(it.label)}</span>
                  </label>
                `;
              })
              .join("")}
          </div>
        `;
      };

      panel.innerHTML = `
        <div class="tc-st-root tc-acc-oled-root tc-ps-oled-root">
          <div class="tc-acc-head-wrap">
            ${renderSubHeader("Power Saving")}
          </div>

          <!-- 1. Power Saving Mode Slider Card -->
          <div class="tc-acc-card tc-ps-mode-card">
            <div class="tc-ps-mode-head">
              <span class="tc-acc-sec-lbl" style="padding:0;">Power Saving Mode</span>
              <span class="tc-ps-badge ${isPowerActiveNow ? "on" : ""}" id="tcPsModeBadge">${isPowerActiveNow ? "ON" : "OFF"}</span>
            </div>

            <div class="tc-ps-slider-labels">
              <span class="tc-ps-end-lbl">Off</span>
              <span class="tc-ps-mid-lbl" id="tcPsMidLbl">${sliderLabelHtml(psThreshold)}</span>
              <span class="tc-ps-end-lbl">On</span>
            </div>

            <div class="tc-ps-range-wrap">
              <input type="range" id="tcPsRange" class="tc-ps-range" min="0" max="100" step="5" value="${psThreshold}" style="--ps-pct:${psThreshold}%;" />
            </div>
          </div>
          <div class="tc-acc-caption" id="tcPsCaption">${esc(sliderCaptionText(psThreshold))}</div>

          <!-- 2. Power Saving Options -->
          <div class="tc-acc-card tc-nt-card">
            <div class="tc-acc-sec-lbl">Power saving options</div>

            <div class="tc-nt-row tc-nt-split-row" data-ps-expand="stickers">
              <span class="tc-nt-ico">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 3H8.5A5.5 5.5 0 0 0 3 8.5v7A5.5 5.5 0 0 0 8.5 21h4.5l8-8V8.5A5.5 5.5 0 0 0 15.5 3z"/><path d="M13 21v-5.5A2.5 2.5 0 0 1 15.5 13H21"/><circle cx="9.2" cy="10" r="0.9" fill="currentColor"/><circle cx="14.2" cy="10" r="0.9" fill="currentColor"/><path d="M9.5 13.5a2.8 2.8 0 0 0 3.2 0.6"/></svg>
              </span>
              <div class="tc-nt-body tc-ps-inline-body">
                <span class="tc-nt-title">Animated Stickers</span>
                <span class="tc-ps-count">${stkCount}/${STICKER_SUBS.length} <span class="tc-ps-chev ${expandedGroups.stickers ? "open" : ""}">⌄</span></span>
              </div>
              ${renderSwitch("tcPsStickers", ps.stickersOn)}
            </div>
            ${renderSubChecklist("stickers", STICKER_SUBS)}

            <div class="tc-nt-row tc-nt-split-row" data-ps-expand="emoji">
              <span class="tc-nt-ico">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="0.9" fill="currentColor"/><circle cx="15" cy="10" r="0.9" fill="currentColor"/><path d="M8.5 14.3a4 4 0 0 0 7 0"/></svg>
              </span>
              <div class="tc-nt-body tc-ps-inline-body">
                <span class="tc-nt-title">Animated Emoji</span>
                <span class="tc-ps-count">${emjCount}/${EMOJI_SUBS.length} <span class="tc-ps-chev ${expandedGroups.emoji ? "open" : ""}">⌄</span></span>
              </div>
              ${renderSwitch("tcPsEmoji", ps.emojiOn)}
            </div>
            ${renderSubChecklist("emoji", EMOJI_SUBS)}

            <div class="tc-nt-row tc-nt-split-row" data-ps-expand="effects">
              <span class="tc-nt-ico">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.6-4.8A8.5 8.5 0 1 1 21 11.5z"/><circle cx="9" cy="11.5" r="0.8" fill="currentColor"/><circle cx="12" cy="11.5" r="0.8" fill="currentColor"/><circle cx="15" cy="11.5" r="0.8" fill="currentColor"/></svg>
              </span>
              <div class="tc-nt-body tc-ps-inline-body">
                <span class="tc-nt-title">Effects in Chats</span>
                <span class="tc-ps-count">${effCount}/${EFFECT_SUBS.length} <span class="tc-ps-chev ${expandedGroups.effects ? "open" : ""}">⌄</span></span>
              </div>
              ${renderSwitch("tcPsEffects", ps.effectsOn)}
            </div>
            ${renderSubChecklist("effects", EFFECT_SUBS)}

            <div class="tc-nt-row tc-nt-split-row" data-ps-row="tcPsCalls">
              <span class="tc-nt-ico">
                <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>
              </span>
              <div class="tc-nt-body"><div class="tc-nt-title">Animations in Calls</div></div>
              ${renderSwitch("tcPsCalls", ps.callAnims)}
            </div>

            <div class="tc-nt-row tc-nt-split-row" data-ps-row="tcPsVideos">
              <span class="tc-nt-ico">
                <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="13.5" height="12" rx="2.4"/><polygon points="21.5 7.5 16 11 16 13 21.5 16.5 21.5 7.5"/></svg>
              </span>
              <div class="tc-nt-body"><div class="tc-nt-title">Autoplay Videos</div></div>
              ${renderSwitch("tcPsVideos", ps.autoVideos)}
            </div>

            <div class="tc-nt-row tc-nt-split-row" data-ps-row="tcPsGifs">
              <span class="tc-nt-ico">
                <span class="tc-ps-gif-box">GIF</span>
              </span>
              <div class="tc-nt-body"><div class="tc-nt-title">Autoplay GIFs</div></div>
              ${renderSwitch("tcPsGifs", ps.autoGifs)}
            </div>

            <div class="tc-nt-row tc-nt-split-row" data-ps-row="tcPsParticles">
              <span class="tc-nt-ico">
                <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2.5 14.9 8.6 21.5 9.5 16.7 14.1 17.9 20.7 12 17.5 6.1 20.7 7.3 14.1 2.5 9.5 9.1 8.6 12 2.5"/></svg>
              </span>
              <div class="tc-nt-body"><div class="tc-nt-title">Particles</div></div>
              ${renderSwitch("tcPsParticles", ps.particles)}
            </div>
          </div>

          <!-- 3. Enable Smooth Transitions -->
          <div class="tc-acc-card tc-nt-card">
            <div class="tc-nt-row tc-nt-plain-row" data-ps-row="tcPsSmooth">
              <div class="tc-nt-body"><div class="tc-nt-title">Enable Smooth Transitions</div></div>
              ${renderSwitch("tcPsSmooth", ps.smoothTrans)}
            </div>
          </div>
          <div class="tc-acc-caption">
            You can disable animated transitions between different sections of the app.
          </div>
        </div>
      `;

      const updatePsPref = (patch) => {
        const prevTop = panel.scrollTop;
        savePrefs(patch);
        renderSettingsView();
        panel.scrollTop = prevTop;
      };

      // Threshold slider live update + persist
      const rangeEl = panel.querySelector("#tcPsRange");
      const midLbl = panel.querySelector("#tcPsMidLbl");
      const badgeEl = panel.querySelector("#tcPsModeBadge");
      const capEl = panel.querySelector("#tcPsCaption");
      if (rangeEl) {
        rangeEl.oninput = () => {
          const v = Number(rangeEl.value);
          rangeEl.style.setProperty("--ps-pct", `${v}%`);
          if (midLbl) midLbl.innerHTML = sliderLabelHtml(v);
          if (capEl) capEl.textContent = sliderCaptionText(v);
          const onNow = v >= 100 || (v > 0 && batLevelPct <= v);
          if (badgeEl) {
            badgeEl.textContent = onNow ? "ON" : "OFF";
            badgeEl.classList.toggle("on", onNow);
          }
          document.body.classList.toggle("tc-power-save", onNow);
        };
        rangeEl.onchange = () => {
          const v = Number(rangeEl.value);
          savePrefs({ powerThreshold: v });
          toast(v === 0 ? "Power Saving Mode off" : v >= 100 ? "Power Saving Mode enabled" : `Power Saving below ${v}% battery`);
        };
      }

      // Expand/collapse sub-options
      panel.querySelectorAll("[data-ps-expand]").forEach((row) => {
        row.onclick = (e) => {
          if (e.target.closest(".tc-tg-switch")) return;
          const g = row.dataset.psExpand;
          expandedGroups[g] = !expandedGroups[g];
          const prevTop = panel.scrollTop;
          renderSettingsView();
          panel.scrollTop = prevTop;
        };
      });

      // Individual sub-checklist toggles
      panel.querySelectorAll("[data-ps-sub]").forEach((chk) => {
        chk.onchange = () => {
          const id = chk.dataset.psSub;
          const grp = chk.dataset.psGrp;
          const patch = { [id]: chk.checked };
          const list = grp === "stickers" ? STICKER_SUBS : grp === "emoji" ? EMOJI_SUBS : EFFECT_SUBS;
          const masterKey = grp === "stickers" ? "psStickersOn" : grp === "emoji" ? "psEmojiOn" : "psEffectsOn";
          const anyOn = list.some((it) => (it.id === id ? chk.checked : getSubVal(it)));
          patch[masterKey] = anyOn;
          updatePsPref(patch);
        };
      });

      // Master group switches toggle all children cleanly
      const bindGroupMaster = (domId, masterKey, list) => {
        const el = panel.querySelector("#" + domId);
        if (!el) return;
        el.onchange = () => {
          const on = el.checked;
          const patch = { [masterKey]: on };
          list.forEach((it) => { patch[it.id] = on; });
          updatePsPref(patch);
        };
      };
      bindGroupMaster("tcPsStickers", "psStickersOn", STICKER_SUBS);
      bindGroupMaster("tcPsEmoji", "psEmojiOn", EMOJI_SUBS);
      bindGroupMaster("tcPsEffects", "psEffectsOn", EFFECT_SUBS);

      // Simple option switches + row click delegation
      panel.querySelectorAll("[data-ps-row]").forEach((row) => {
        row.onclick = (e) => {
          if (e.target.closest(".tc-tg-switch")) return;
          const inp = panel.querySelector("#" + row.dataset.psRow);
          if (inp) { inp.checked = !inp.checked; inp.dispatchEvent(new Event("change")); }
        };
      });

      const bindSimple = (id, fn) => {
        const el = panel.querySelector("#" + id);
        if (el) el.onchange = () => fn(el.checked);
      };
      bindSimple("tcPsCalls", (v) => updatePsPref({ psCallAnims: v }));
      bindSimple("tcPsVideos", (v) => updatePsPref({ psAutoVideos: v }));
      bindSimple("tcPsGifs", (v) => updatePsPref({ psAutoGifs: v }));
      bindSimple("tcPsParticles", (v) => updatePsPref({ psParticles: v }));
      bindSimple("tcPsSmooth", (v) => {
        document.body.classList.toggle("tc-no-transitions", !v);
        updatePsPref({ psSmoothTrans: v, animations: v });
      });
    }

    const backBtn = panel.querySelector("#tcStBackBtn");
    if (backBtn) {
      backBtn.onclick = () => {
        activeSubPage = null;
        renderSettingsView();
      };
    }
  }

  // ===== 10. Mount & Sync With Bottom Nav =====
  function isSettingsTabActive() {
    const btn = document.querySelector('.bottom-nav-item[data-btab="settings"]');
    return Boolean(btn && btn.classList.contains("active"));
  }

  function renderSettingsView() {
    const panel = document.getElementById("sidebar-tab-panel");
    if (!panel || !isSettingsTabActive()) {
      document.body.classList.remove("tc-pro-settings-open");
      return;
    }

    isRenderingSettings = true;
    document.body.classList.add("tc-pro-settings-open");
    panel.classList.remove("hidden");
    panel.classList.add("tc-pro-settings-panel");

    if (activeSubPage) renderSubPage(panel);
    else renderSettingsHome(panel);

    const stRoot = panel.querySelector(".tc-st-root") || panel;
    if (stRoot && !stRoot.querySelector(".tc-st-bottom-spacer")) {
      const sp = document.createElement("div");
      sp.className = "tc-st-bottom-spacer";
      sp.setAttribute("aria-hidden", "true");
      stRoot.appendChild(sp);
    }

    isRenderingSettings = false;
  }

  function scheduleSettingsMount() {
    setTimeout(async () => {
      if (!isSettingsTabActive()) {
        document.body.classList.remove("tc-pro-settings-open");
        activeSubPage = null;
        searchMode = false;
        searchQuery = "";
        return;
      }
      if (!currentUser) await syncCurrentAccountProfile();
      renderSettingsView();
    }, 15);
  }

  // Bottom Nav aur Profile->Settings button par hook
  document.addEventListener(
    "click",
    (e) => {
      const btab = e.target.closest(".bottom-nav-item[data-btab]");
      if (btab) {
        if (btab.dataset.btab === "settings") {
          activeSubPage = null;
          scheduleSettingsMount();
        } else {
          document.body.classList.remove("tc-pro-settings-open");
          const panel = document.getElementById("sidebar-tab-panel");
          if (panel) panel.classList.remove("tc-pro-settings-panel");
        }
        return;
      }

      // Profile tab ke andar wale "Settings" card par click -> seedha Pro Settings kholein
      const profSetBtn = e.target.closest("#prof-settings-btn");
      if (profSetBtn) {
        const navSettingsBtn = document.querySelector('.bottom-nav-item[data-btab="settings"]');
        if (navSettingsBtn) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          navSettingsBtn.click();
        }
      }
    },
    true
  );

  // Incoming message notification sound + vibration
  function watchIncomingMessagesForSound() {
    const mc = document.getElementById("messages-container");
    if (!mc) return;
    let lastCount = mc.querySelectorAll(".msg-row.incoming").length;
    const obs = new MutationObserver(() => {
      const cur = mc.querySelectorAll(".msg-row.incoming").length;
      if (cur > lastCount) {
        const p = getPrefs();
        if (p.notifSound) playNotifSound(p.notifTone);
        if (p.notifVibrate && navigator.vibrate) navigator.vibrate(90);
      }
      lastCount = cur;
    });
    obs.observe(mc, { childList: true });
  }

  // ===== Init =====
  async function initProSettings() {
    applyPreferences();
    showPasscodeLockScreen();
    await syncCurrentAccountProfile();
    watchIncomingMessagesForSound();

    // Agar panel re-render ho jaye jab Settings active ho to dubara render karein
    const panel = document.getElementById("sidebar-tab-panel");
    if (panel) {
      const obs = new MutationObserver(() => {
        if (isRenderingSettings) return;
        if (isSettingsTabActive() && !panel.querySelector(".tc-st-root")) {
          renderSettingsView();
        }
      });
      obs.observe(panel, { childList: true });
    }
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", initProSettings);
  } else {
    initProSettings();
  }

  window.TCProSettings = {
    openSettings: () => {
      const btn = document.querySelector('.bottom-nav-item[data-btab="settings"]');
      if (btn) btn.click();
    },
    openAddAccount: openAddAccountModal,
    switchToAccount,
    lockNow: showPasscodeLockScreen,
    getPrefs,
    applyPreferences
  };
})();