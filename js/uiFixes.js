/* =========================================================
   TELECLONE FIXES: LIGHT/DARK THEME + PIN / UNPIN / ARCHIVE
   ========================================================= */

(function () {
  const JWT_KEY = "teleclone_live_jwt";
  const THEME_KEY = "teleclone_theme";
  const $ = (id) => document.getElementById(id);

  let viewingArchived = false;
          window._tcViewingArchived = false;
  let longPressTimer = null;

  function esc(str) {
    return window.App ? window.App.escapeHtml(str) : String(str || "");
  }

  function toast(msg) {
    if (window.App) window.App.showToast(msg);
  }

  async function apiState(chatId, payload) {
    const token = localStorage.getItem(JWT_KEY) || "";
    const res = await fetch(`/api/chats/${chatId}/state`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "State update failed");
    }
  }

  async function apiDeleteChat(chatId) {
    const token = localStorage.getItem(JWT_KEY) || "";
    const res = await fetch(`/api/chats/${chatId}`, {
      method: "DELETE",
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    });
    if (!res.ok) throw new Error("Delete failed");
  }

  // ==================== 1. LIGHT / DARK MODE ENGINE ====================
  function syncThemeToggles(mode) {
    const isDark = mode === "dark";
    [
      "settings-dark-toggle",
      "btab-dark-toggle",
      "night-mode-toggle",
      "theme-toggle",
      "drawer-night-toggle"
    ].forEach((id) => {
      const el = $(id);
      if (el && el.type === "checkbox") el.checked = isDark;
    });

    // Drawer ya kahin aur maujood checkbox jinka text "Night Mode" ho
    document.querySelectorAll(".drawer-item input[type='checkbox']").forEach((chk) => {
      const parentText = (chk.closest(".drawer-item")?.textContent || "").toLowerCase();
      if (parentText.includes("night") || parentText.includes("dark")) {
        chk.checked = isDark;
      }
    });
  }

  function applyRealTheme(theme) {
    /* TC_THEME_SYNC_V160 */
    const mode = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", mode);
    document.body.setAttribute("data-theme", mode);
    document.documentElement.classList.toggle("light-theme", mode === "light");
    document.documentElement.classList.toggle("dark-theme", mode === "dark");
    localStorage.setItem(THEME_KEY, mode);

    if (mode === "light") {
      ["tc-theme-oled", "tc-theme-dark", "tc-theme-blue", "tc-theme-crimson", "tc-theme-sunset", "tc-theme-cyber", "tc-theme-forest", "tc-theme-rose"].forEach((c) => {
        document.body.classList.remove(c);
      });
      if (!document.body.classList.contains("tc-theme-arctic")) {
        document.body.classList.add("tc-theme-light");
        document.documentElement.setAttribute("data-tc-theme", "light");
      }
    }

    if (window.Store) {
      Store.getState().theme = mode;
    }
    if (typeof window._tcSyncProThemeMode === "function" && !window._tcSyncingTheme) {
      window._tcSyncingTheme = true;
      try { window._tcSyncProThemeMode(mode); } finally { window._tcSyncingTheme = false; }
    }
    syncThemeToggles(mode);
  }

  function patchThemeSystem() {
    if (window.Store) {
      Store.setTheme = function (theme) {
        applyRealTheme(theme);
      };
    }
    if (window.App) {
      window.App.applyTheme = function (theme) {
        applyRealTheme(theme);
      };
    }

    // Drawer mein "Night Mode" row ya toggle click pakrein
    document.addEventListener(
      "click",
      (e) => {
        const drawerItem = e.target.closest(".drawer-item, [data-action='toggle-theme'], [data-action='night-mode']");
        if (!drawerItem) return;
        const txt = (drawerItem.textContent || "").toLowerCase();
        const act = drawerItem.dataset?.action || "";
        if (act === "toggle-theme" || act === "night-mode" || txt.includes("night mode") || txt.includes("dark mode")) {
          if (e.target.tagName === "INPUT") return; // change event handle karega
          e.stopImmediatePropagation();
          e.preventDefault();
          const cur = document.documentElement.getAttribute("data-theme") || "dark";
          const next = cur === "dark" ? "light" : "dark";
          applyRealTheme(next);
          toast(next === "dark" ? "Night Mode On 🌙" : "Light Mode On ☀️");
        }
      },
      true
    );

    // Kisi bhi Night Mode checkbox ke change par live apply karein
    document.addEventListener("change", (e) => {
      const target = e.target;
      if (!target || target.type !== "checkbox") return;
      const id = target.id || "";
      const txt = (target.closest(".drawer-item, .settings-row")?.textContent || "").toLowerCase();
      if (
        id.includes("dark") ||
        id.includes("night") ||
        id.includes("theme") ||
        txt.includes("night mode")
      ) {
        const next = target.checked ? "dark" : "light";
        applyRealTheme(next);
        toast(next === "dark" ? "Night Mode On 🌙" : "Light Mode On ☀️");
      }
    });

    // Saved theme load karein
    const saved = localStorage.getItem(THEME_KEY) || Store?.getState()?.theme || "dark";
    applyRealTheme(saved);
  }

  // ==================== 2. PIN / UNPIN & ARCHIVE / UNARCHIVE ====================
  function sortChatsList() {
    const state = Store.getState();
    if (!Array.isArray(state.chats)) return;
    state.chats.sort((a, b) => {
      const pinDiff = (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0);
      if (pinDiff !== 0) return pinDiff;
      return (b.lastTimestamp || 0) - (a.lastTimestamp || 0);
    });
  }

  async function togglePinLive(chatId) {
    const chat = Store.getChatById(chatId);
    if (!chat) return false;
    const nextPinned = !chat.pinned;
    chat.pinned = nextPinned;
    sortChatsList();
    if (window.App) window.App.renderAll();

    try {
      await apiState(chat.id, { pinned: nextPinned });
      toast(nextPinned ? "Chat pinned 📌" : "Chat unpinned");
    } catch (err) {
      chat.pinned = !nextPinned;
      sortChatsList();
      if (window.App) window.App.renderAll();
      toast(err.message);
    }
    return chat.pinned;
  }

  async function toggleMuteLive(chatId) {
    const chat = Store.getChatById(chatId);
    if (!chat) return false;
    const nextMuted = !chat.muted;
    chat.muted = nextMuted;
    if (window.App) window.App.renderAll();

    try {
      await apiState(chat.id, { muted: nextMuted });
      toast(nextMuted ? "Notifications muted 🔇" : "Notifications unmuted 🔔");
    } catch (err) {
      chat.muted = !nextMuted;
      if (window.App) window.App.renderAll();
      toast(err.message);
    }
    return chat.muted;
  }

  async function toggleArchiveLive(chatId) {
    const chat = Store.getChatById(chatId);
    if (!chat) return false;
    const nextArchived = !chat.archived;
    chat.archived = nextArchived;

    if (nextArchived && Store.getState().activeChatId === chat.id) {
      Store.getState().activeChatId = null;
    }

    // Agar aakhri archived chat bhi unarchive ho jaye to normal list par wapas aayein
    const remainingArchived = Store.getState().chats.filter((c) => c.archived).length;
    if (viewingArchived && remainingArchived === 0) {
      viewingArchived = false;
    }

    sortChatsList();
    if (window.App) window.App.renderAll();

    try {
      await apiState(chat.id, { archived: nextArchived });
      toast(nextArchived ? "Chat archived 📦" : "Chat unarchived 📤");
    } catch (err) {
      chat.archived = !nextArchived;
      if (window.App) window.App.renderAll();
      toast(err.message);
    }
    return chat.archived;
  }

  async function deleteChatLive(chatId) {
    const chat = Store.getChatById(chatId);
    if (!chat) return;
    if (!confirm(`Delete "${chat.name}" from your chats?`)) return;

    try {
      await apiDeleteChat(chat.id);
      const state = Store.getState();
      state.chats = state.chats.filter((c) => String(c.id) !== String(chat.id));
      if (state.activeChatId === chat.id) state.activeChatId = null;
      if (window.App) window.App.renderAll();
      toast("Chat deleted");
    } catch (err) {
      toast(err.message);
    }
  }

  // ==================== 3. FLOATING ACTION MENU (RIGHT-CLICK, LONG-PRESS & ⋮ HEADER) ====================
  function getCtxMenu() {
    let menu = $("live-chat-ctx-menu");
    if (!menu) {
      menu = document.createElement("div");
      menu.id = "live-chat-ctx-menu";
      menu.className = "live-chat-ctx-menu hidden";
      document.body.appendChild(menu);
    }
    return menu;
  }

  /* === TC_TG_MODERN_MENU_V149 === */
  const LCTX_ICONS = {
    pin: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(45 12 12)"><path d="M8.5 4h7"/><path d="M10 4v6.2l-3.2 3.3a.8.8 0 0 0 .56 1.36h9.28a.8.8 0 0 0 .56-1.36L14 10.2V4"/><path d="M12 14.86V21"/></g></svg>`,
    unpin: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(45 12 12)"><path d="M8.5 4h7"/><path d="M10 4v6.2l-3.2 3.3a.8.8 0 0 0 .56 1.36h9.28a.8.8 0 0 0 .56-1.36L14 10.2V4"/><path d="M12 14.86V21"/></g><line x1="3.5" y1="3.5" x2="20.5" y2="20.5"/></svg>`,
    mute: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8.7 3A6 6 0 0 1 18 8a21.3 21.3 0 0 0 .6 5"/><path d="M17 17H3s3-2 3-9a4.67 4.67 0 0 1 .3-1.7"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/><line x1="2" y1="2" x2="22" y2="22"/></svg>`,
    unmute: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`,
    archive: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="5" rx="2"/><path d="M4 9v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9"/><path d="M10 13h4"/></svg>`,
    unarchive: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="5" rx="2"/><path d="M4 9v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9"/><path d="M12 17v-5"/><path d="m9.5 14.5 2.5-2.5 2.5 2.5"/></svg>`,
    manage: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    clear: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/></svg>`,
    block: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="5.6" y1="5.6" x2="18.4" y2="18.4"/></svg>`,
    unblock: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`
  };

  function closeCtxMenu() {
    const menu = $("live-chat-ctx-menu");
    if (menu) {
      menu.classList.remove("tc-open");
      menu.classList.add("hidden");
    }
  }

  function openChatActionMenu(chatId, x, y) {
    const chat = Store.getChatById(chatId);
    if (!chat) return;

    document.querySelectorAll(".context-menu, #chat-context-menu").forEach((el) => el.classList.add("hidden"));

    const menu = getCtxMenu();
    const canManage = chat.type === "channel" && (chat.myRole === "owner" || chat.myRole === "admin");
    const canBlock = (chat.type === "personal" || chat.type === "secret") && !chat.isBot && chat.peerUserId;
    const canDelete = chat.type !== "saved";

    menu.innerHTML = `
      <button type="button" class="live-ctx-item" data-lctx="pin">
        <span class="live-ctx-ico">${chat.pinned ? LCTX_ICONS.unpin : LCTX_ICONS.pin}</span>
        <span class="live-ctx-lbl">${chat.pinned ? "Unpin Chat" : "Pin Chat"}</span>
      </button>
      <button type="button" class="live-ctx-item" data-lctx="mute">
        <span class="live-ctx-ico">${chat.muted ? LCTX_ICONS.unmute : LCTX_ICONS.mute}</span>
        <span class="live-ctx-lbl">${chat.muted ? "Unmute Notifications" : "Mute Notifications"}</span>
      </button>
      <button type="button" class="live-ctx-item" data-lctx="archive">
        <span class="live-ctx-ico">${chat.archived ? LCTX_ICONS.unarchive : LCTX_ICONS.archive}</span>
        <span class="live-ctx-lbl">${chat.archived ? "Unarchive Chat" : "Archive Chat"}</span>
      </button>
      ${canManage ? `
      <button type="button" class="live-ctx-item" data-lctx="manage-channel">
        <span class="live-ctx-ico">${LCTX_ICONS.manage}</span>
        <span class="live-ctx-lbl">Manage Channel</span>
      </button>` : ""}
      <div class="live-ctx-sep" role="separator"></div>
      <button type="button" class="live-ctx-item danger" data-lctx="clear">
        <span class="live-ctx-ico">${LCTX_ICONS.clear}</span>
        <span class="live-ctx-lbl">Clear History</span>
      </button>
      ${canBlock ? `
      <button type="button" class="live-ctx-item ${chat.blockedByMe ? "" : "danger"}" data-lctx="block">
        <span class="live-ctx-ico">${chat.blockedByMe ? LCTX_ICONS.unblock : LCTX_ICONS.block}</span>
        <span class="live-ctx-lbl">${chat.blockedByMe ? "Unblock User" : "Block User"}</span>
      </button>` : ""}
      ${canDelete ? `
      <button type="button" class="live-ctx-item danger" data-lctx="delete">
        <span class="live-ctx-ico">${LCTX_ICONS.trash}</span>
        <span class="live-ctx-lbl">${chat.type === "channel" ? (chat.myRole === "owner" ? "Delete Channel" : "Leave Channel") : (chat.type === "group" ? "Leave Group" : "Delete Chat")}</span>
      </button>` : ""}
    `;

    menu.classList.remove("hidden", "tc-open");
    menu.style.visibility = "hidden";
    menu.style.left = "0px";
    menu.style.top = "0px";

    /* TC_MENU_ALIGN_FIX_V152 */
    const mw = menu.offsetWidth || 216;
    const mh = menu.offsetHeight || 280;
    const pad = 12;
    let left = x;
    let top = y;
    let alignRight = false;

    const activeShell = document.getElementById("active-chat-shell");
    const moreBtn =
      activeShell && !activeShell.classList.contains("hidden")
        ? activeShell.querySelector("#chat-more-btn, #chat-menu-btn, [data-chat-more], .chat-header-actions button:last-child")
        : null;

    if (moreBtn) {
      const r = moreBtn.getBoundingClientRect();
      if (r.width > 0 && y < r.bottom + 45 && x >= r.left - 260) {
        left = Math.min(r.right - mw, window.innerWidth - mw - pad);
        top = r.bottom + 8;
        alignRight = true;
      }
    }

    if (!alignRight && left + mw + pad > window.innerWidth) {
      left = window.innerWidth - mw - pad;
      alignRight = true;
    }
    left = Math.max(pad, left);

    const preferBottom = !alignRight && top + mh + pad > window.innerHeight;
    if (preferBottom) {
      top = Math.max(pad, Math.min(y - mh, window.innerHeight - mh - pad));
    } else {
      top = Math.max(pad, Math.min(top, window.innerHeight - mh - pad));
    }

    menu.style.left = `${left}px`;
    menu.style.top = `${top}px`;
    menu.style.transformOrigin = `${alignRight ? "right" : "left"} ${preferBottom ? "bottom" : "top"}`;
    menu.style.visibility = "";
    requestAnimationFrame(() => menu.classList.add("tc-open"));

    menu.onclick = (e) => {
      const btn = e.target.closest("[data-lctx]");
      if (!btn) return;
      e.stopPropagation();
      closeCtxMenu();
      const act = btn.dataset.lctx;
      if (act === "pin") togglePinLive(chat.id);
      else if (act === "mute") toggleMuteLive(chat.id);
      else if (act === "archive") toggleArchiveLive(chat.id);
      else if (act === "manage-channel" && window.TCChannelPro) window.TCChannelPro.openManageModal(chat.id);
      else if (act === "clear" && window.TCChatActions) window.TCChatActions.clearChat(chat.id);
      else if (act === "block" && window.TCChatActions) window.TCChatActions.toggleBlock(chat.id);
      else if (act === "delete") { if (window.TCChatActions) window.TCChatActions.deleteChat(chat.id); else deleteChatLive(chat.id); }
    };
  }

  // ==================== 4. ARCHIVED CHATS BANNER & VIEW INSIDE #chat-list ====================
  function decorateChatList() {
    /* TC_ARCH_SYNC_V125 */
    window._tcDecorateChatList = decorateChatList;
    window._tcViewingArchived = Boolean(viewingArchived);
    const chatList = $("chat-list");
    if (!chatList || !window.Store) return;

    const allChats = Store.getState().chats || [];
    const archivedChats = allChats.filter((c) => c.archived);

    if (viewingArchived) {
      /* TC_ARCH_DOM_FIX_V124 */
      document.body.classList.remove("tc-archive-revealed", "tc-stories-open");
      chatList.dataset.tcListSig = "";
      chatList.innerHTML = `
        <div class="archived-view-header">
          <button type="button" id="archived-back-btn" class="icon-btn tc-arch-back-btn" title="Back" aria-label="Back"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg></button>
          <span>Archived Chats (${archivedChats.length})</span>
        </div>
        ${
          archivedChats.length === 0
            ? `<div style="text-align:center;color:var(--text-secondary);padding:24px;font-size:13.5px;">No archived chats.</div>`
            : archivedChats
                .map(
                  (c) => `
              <div class="chat-item ${Store.getState().activeChatId === c.id ? "active" : ""}" data-chat-id="${esc(c.id)}">
                <div class="avatar avatar-md" style="background:${c.avatarColor}">${esc(c.initials)}</div>
                <div class="chat-content">
                  <div class="chat-top-row">
                    <div class="chat-name-wrap">
                      <span class="chat-name">${esc(c.name)}</span>
                      ${c.isBot ? '<span class="bot-badge">BOT</span>' : ""}
                    </div>
                    <span class="chat-time">${esc(c.lastTime || "")}</span>
                  </div>
                  <div class="chat-bottom-row">
                    <span class="chat-last-msg">${esc(c.lastMessage || "")}</span>
                    <button type="button" class="unarchive-inline-btn" data-quick-unarchive="${esc(c.id)}">Unarchive</button>
                  </div>
                </div>
              </div>
            `
                )
                .join("")
        }
      `;

      const backBtn = $("archived-back-btn");
      if (backBtn) {
        backBtn.onclick = () => {
          viewingArchived = false;
          chatList.querySelectorAll(".archived-view-header").forEach((el) => el.remove());
          chatList.dataset.tcListSig = "";
          if (window.App) window.App.renderAll();
        };
      }
      return;
    }

    // Normal mode: remove any leftover archived view header + hide archived chats
    chatList.querySelectorAll(".archived-view-header").forEach((el) => el.remove());
    chatList.querySelectorAll(".chat-item[data-chat-id]").forEach((row) => {
      const chat = Store.getChatById(row.dataset.chatId);
      if (chat && chat.archived) row.remove();
    });

    // Agar koi archived chat maujood hai to upar "Archived Chats" bar dikhayein
    const existingBanner = $("archived-banner-row");
    if (existingBanner) existingBanner.remove();

    if (archivedChats.length > 0) {
      const banner = document.createElement("div");
      banner.id = "archived-banner-row";
      banner.className = "archived-banner-row";
      banner.innerHTML = `
        <div class="archived-banner-icon"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="4" width="18" height="4" rx="1.6" fill="#ffffff"/><path d="M4.5 9.2H19.5V17.4C19.5 18.84 18.34 20 16.9 20H7.1C5.66 20 4.5 18.84 4.5 17.4V9.2Z" fill="#ffffff"/><path d="M12 11.4V16.6M12 16.6L9.6 14.2M12 16.6L14.4 14.2" stroke="#74b451" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
        <div class="archived-banner-meta">
          <div class="archived-banner-title">Archived Chats</div>
          <div class="archived-banner-sub">${esc(archivedChats.map((c) => c.name).join(", "))}</div>
        </div>
        <span class="archived-count-pill">${archivedChats.length}</span>
      `;
      banner.onclick = () => {
        document.body.classList.remove("tc-archive-revealed", "tc-stories-open");
        viewingArchived = true;
        window._tcViewingArchived = true;
        if (window.App) window.App.renderAll();
      };
      chatList.prepend(banner);
    }
  }

  // ==================== 5. HOOKS & EVENT LISTENERS ====================
  function bindChatControls() {
    // Store methods ko override karein taake kisi bhi jagah se call hone par live DB sync ho
    if (window.Store) {
      Store.togglePin = (id) => togglePinLive(id);
      Store.toggleMute = (id) => toggleMuteLive(id);
      Store.toggleArchive = (id) => toggleArchiveLive(id);
      Store.deleteChat = (id) => deleteChatLive(id);
    }

    // RenderAll ke foran baad pinned sort + archived view apply karein
    if (window.App && typeof window.App.renderAll === "function") {
      const origRenderAll = window.App.renderAll;
      window.App.renderAll = function () {
        sortChatsList();
        origRenderAll.apply(this, arguments);
        decorateChatList();
      };
    }
    if (window.App && typeof window.App.renderChatList === "function") {
      const origRenderChatList = window.App.renderChatList;
      window.App.renderChatList = function () {
        sortChatsList();
        origRenderChatList.apply(this, arguments);
        decorateChatList();
      };
    }

    const chatList = $("chat-list");
    if (chatList) {
      // Desktop Right-Click on any chat item
      chatList.addEventListener(
        "contextmenu",
        (e) => {
          const item = e.target.closest(".chat-item[data-chat-id]");
          if (!item) return;
          e.preventDefault();
          e.stopImmediatePropagation();
          openChatActionMenu(item.dataset.chatId, e.clientX, e.clientY);
        },
        true
      );

      // Mobile / APK Long-Press (550ms) on any chat item
      chatList.addEventListener("touchstart", (e) => {
        const item = e.target.closest(".chat-item[data-chat-id]");
        if (!item) return;
        const touch = e.touches[0];
        longPressTimer = setTimeout(() => {
          openChatActionMenu(item.dataset.chatId, touch.clientX, touch.clientY);
        }, 550);
      });
      chatList.addEventListener("touchend", () => clearTimeout(longPressTimer));
      chatList.addEventListener("touchmove", () => clearTimeout(longPressTimer));

      // Quick Unarchive button inside Archived Chats view
      chatList.addEventListener(
        "click",
        (e) => {
          const unBtn = e.target.closest("[data-quick-unarchive]");
          if (!unBtn) return;
          e.stopImmediatePropagation();
          e.stopPropagation();
          toggleArchiveLive(unBtn.dataset.quickUnarchive);
        },
        true
      );
    }

    // Chat Header 3-Dots (⋮) Button -> Pin / Mute / Archive / Delete menu
    const headerActions = document.querySelector(".chat-header-actions");
    if (headerActions) {
      headerActions.addEventListener(
        "click",
        (e) => {
          const moreBtn = e.target.closest("#chat-more-btn, [aria-label*='More'], button:last-child");
          if (!moreBtn) return;
          // Search ya Call buttons ko ignore karein
          if (moreBtn.id === "chat-search-btn" || moreBtn.id === "chat-call-btn") return;
          const activeId = Store.getState().activeChatId;
          if (!activeId) return;

          e.stopImmediatePropagation();
          e.stopPropagation();
          const rect = moreBtn.getBoundingClientRect();
          openChatActionMenu(activeId, rect.right - 195, rect.bottom + 6);
        },
        true
      );
    }

    document.addEventListener("click", (e) => {
      if (!e.target.closest("#live-chat-ctx-menu")) closeCtxMenu();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeCtxMenu();
    });
  }
  // ==================== 6. SHOW PROFILE PICS EVERYWHERE (BULLETPROOF) ====================
  let avatarMap = { byId: {}, byUsername: {} };
  let isHydratingAvatars = false;
  let avatarRafId = null;

  async function refreshAvatarMap() {
    const token = localStorage.getItem(JWT_KEY) || "";
    if (!token) return;
    try {
      const res = await fetch("/api/users/avatars", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.ok) {
        avatarMap = {
          byId: data.byId || {},
          byUsername: data.byUsername || {}
        };
        hydrateAllAvatars();
      }
    } catch {}
  }

  function lookupAvatar(obj) {
    if (!obj || obj.type === "saved") return "";
    if (obj.avatarUrl) return obj.avatarUrl;
    const uid = obj.peerUserId || obj.userId || obj.id;
    if (uid !== undefined && uid !== null && avatarMap.byId[String(uid)]) {
      return avatarMap.byId[String(uid)];
    }
    const uname = String(obj.username || "").trim().toLowerCase();
    if (uname && avatarMap.byUsername[uname]) {
      return avatarMap.byUsername[uname];
    }
    return "";
  }

  function applyAvatarImg(el, url) {
    if (!el) return;
    let img = el.querySelector(":scope > img.avatar-img-fill");
    if (url) {
      if (!img) {
        img = document.createElement("img");
        img.className = "avatar-img-fill";
        img.alt = "";
        img.style.cssText =
          "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:50%;z-index:2;pointer-events:none;display:block;";
        el.prepend(img);
      }
      if (img.getAttribute("src") !== url) img.setAttribute("src", url);
      el.style.position = "relative";
      el.style.overflow = "hidden";
      el.classList.add("has-avatar-img");
    } else if (img) {
      img.remove();
      el.classList.remove("has-avatar-img");
    }
  }

  function hydrateAllAvatars() {
    if (isHydratingAvatars || !window.Store) return;
    isHydratingAvatars = true;
    try {
      const state = Store.getState();
      const me = Store.getActiveAccount();
      const myUrl = lookupAvatar(me);

      // 1. Apni DP (Drawer & Settings Card)
      document.querySelectorAll(".drawer-header .avatar, #drawer-avatar, .settings-profile-card .avatar").forEach((av) => {
        if (me) applyAvatarImg(av, myUrl);
      });

      // 2. Chat List (gta, Abut, sab users ki DPs)
      document.querySelectorAll("#chat-list .chat-item[data-chat-id]").forEach((row) => {
        const chat = Store.getChatById(row.dataset.chatId);
        const av = row.querySelector(".avatar");
        if (av && chat) applyAvatarImg(av, lookupAvatar(chat));
      });

      // 3. Stories Bar
      document.querySelectorAll("#stories-bar .story-item[data-story-id]").forEach((item) => {
        const st = (state.stories || []).find((s) => String(s.id) === String(item.dataset.storyId));
        const av = item.querySelector(".avatar");
        if (av && st) {
          applyAvatarImg(av, st.isMine ? (myUrl || lookupAvatar(st)) : lookupAvatar(st));
        }
      });

      // 4. Active Chat Header (#preview-chat-avatar)
      const activeChat = state.activeChatId ? Store.getChatById(state.activeChatId) : null;
      const headerAv = $("preview-chat-avatar") || document.querySelector(".chat-header .avatar");
      if (headerAv) applyAvatarImg(headerAv, lookupAvatar(activeChat));

      // 5. Right Info Panel (User Profile & Group Members)
      const infoPanel = $("info-panel");
      if (infoPanel && !infoPanel.classList.contains("hidden") && activeChat) {
        applyAvatarImg(infoPanel.querySelector(".info-hero-avatar"), lookupAvatar(activeChat));
        const memberRows = infoPanel.querySelectorAll(".member-row");
        (activeChat.members || []).forEach((m, idx) => {
          if (memberRows[idx]) {
            applyAvatarImg(memberRows[idx].querySelector(".avatar"), lookupAvatar(m));
          }
        });
      }

      // 6. Contacts Tab & Global Search
      document.querySelectorAll("#btab-contacts-list [data-open-dm], #global-directory-block [data-start-dm]").forEach((row) => {
        const uid = row.dataset.openDm || row.dataset.startDm;
        const av = row.querySelector(".avatar");
        if (av && uid && avatarMap.byId[String(uid)]) {
          applyAvatarImg(av, avatarMap.byId[String(uid)]);
        }
      });
    } finally {
      isHydratingAvatars = false;
    }
  }

  function scheduleHydrate() {
    if (avatarRafId) return;
    avatarRafId = requestAnimationFrame(() => {
      avatarRafId = null;
      hydrateAllAvatars();
    });
  }

  function bindAvatarHooks() {
    if (window.App && typeof window.App.renderAll === "function") {
      const prev = window.App.renderAll;
      window.App.renderAll = function () {
        prev.apply(this, arguments);
        scheduleHydrate();
      };
    }

    let _avObsTimer = 0;
    const triggerAvatarHydrate = () => {
      if (isHydratingAvatars || _avObsTimer) return;
      _avObsTimer = setTimeout(() => {
        _avObsTimer = 0;
        if (window._tcIsScrolling) {
          triggerAvatarHydrate();
          return;
        }
        if (!isHydratingAvatars && !document.hidden) scheduleHydrate();
      }, 280);
    };
    const observer = new MutationObserver((muts) => {
      if (window._tcAnimatingOpen || window._tcIsScrolling) return;
      const mc = document.getElementById("messages-container");
      if (mc && muts.every((m) => mc.contains(m.target))) return;
      triggerAvatarHydrate();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    window.addEventListener("focus", refreshAvatarMap);
    refreshAvatarMap();
    // Har 30 second par fresh avatars sync kar lein (sirf jab tab visible ho)
    setInterval(() => {
      if (!document.hidden && !window._tcIsScrolling) refreshAvatarMap();
    }, 30000);
  }
  // ==================== 8. FULL-SIZE PROFILE PHOTO VIEWER + DOWNLOAD ====================
  async function downloadProfileImage(url, label) {
    const safeName = (label || "profile_photo").replace(/[^a-zA-Z0-9_-]/g, "_").toLowerCase();
    const extMatch = url.split("?")[0].match(/\.(png|jpe?g|webp|gif)$/i);
    const ext = extMatch ? extMatch[0] : ".jpg";
    const filename = `${safeName}${ext}`;

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Fetch failed");
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
      toast("Photo downloaded! ⬇️");
    } catch {
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.target = "_blank";
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  }

  function openAvatarLightbox(url, label) {
    if (!url) return;
    let overlay = $("avatar-lightbox");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "avatar-lightbox";
      overlay.className = "avatar-lightbox hidden";
      overlay.innerHTML = `
        <div class="avatar-lightbox-topbar">
          <div id="avatar-lb-title" class="avatar-lightbox-title"></div>
          <div class="avatar-lightbox-actions">
            <button type="button" id="avatar-lb-download" class="avatar-lb-btn">⬇️ Download</button>
            <button type="button" id="avatar-lb-close" class="avatar-lb-btn avatar-lb-close" title="Close">✕</button>
          </div>
        </div>
        <img id="avatar-lb-img" class="avatar-lightbox-img" src="" alt="Profile Photo" />
      `;
      document.body.appendChild(overlay);

      const closeLb = () => {
        overlay.classList.add("hidden");
        $("avatar-lb-img")?.classList.remove("zoomed");
      };

      $("avatar-lb-close").onclick = closeLb;
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeLb();
      });
      $("avatar-lb-img").addEventListener("click", (e) => {
        e.stopPropagation();
        e.currentTarget.classList.toggle("zoomed");
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !overlay.classList.contains("hidden")) closeLb();
      });
    }

    const imgEl = $("avatar-lb-img");
    const titleEl = $("avatar-lb-title");
    const dlBtn = $("avatar-lb-download");

    imgEl.src = url;
    imgEl.classList.remove("zoomed");
    titleEl.textContent = label || "Profile Photo";
    dlBtn.onclick = (e) => {
      e.stopPropagation();
      downloadProfileImage(url, label);
    };

    overlay.classList.remove("hidden");
  }

  function resolveAvatarLabel(av) {
    const chatItem = av.closest(".chat-item[data-chat-id]");
    if (chatItem && window.Store) {
      const chat = Store.getChatById(chatItem.dataset.chatId);
      if (chat?.name) return chat.name;
    }

    if (av.closest(".chat-header") || av.closest("#info-panel")) {
      const activeId = window.Store?.getState()?.activeChatId;
      const memberRow = av.closest(".member-row");
      if (memberRow) {
        const mName = memberRow.querySelector(".member-name, .tab-row-name, strong")?.textContent?.trim();
        if (mName) return mName;
      }
      if (activeId) {
        const chat = Store.getChatById(activeId);
        if (chat?.name) return chat.name;
      }
    }

    const row = av.closest(".tab-row-item, .global-result-item, .settings-profile-card");
    if (row) {
      const rName = row.querySelector(".tab-row-name, .chat-name, .settings-profile-name")?.textContent?.trim();
      if (rName) return rName;
    }

    return "Profile Photo";
  }

  function setupAvatarLightbox() {
    document.addEventListener(
      "click",
      (e) => {
        const av = e.target.closest(".avatar.has-avatar-img");
        if (!av) return;
        // Stories bar par click karne se story hi khulegi
        if (av.closest("#stories-bar")) return;

        const img = av.querySelector(":scope > img.avatar-img-fill");
        const url = img?.getAttribute("src");
        if (!url) return;

        e.preventDefault();
        e.stopImmediatePropagation();
        e.stopPropagation();
        openAvatarLightbox(url, resolveAvatarLabel(av));
      },
      true
    );
  }
  // ==================== 9. WORKING '+' FILE UPLOAD + SELF-DESTRUCT TIMER ====================
  const TIMER_OPTIONS = [
    { sec: 0, label: "Off (Never)", short: "Off" },
    { sec: 5, label: "5 seconds", short: "5s" },
    { sec: 10, label: "10 seconds", short: "10s" },
    { sec: 30, label: "30 seconds", short: "30s" },
    { sec: 60, label: "1 minute", short: "1m" },
    { sec: 300, label: "5 minutes", short: "5m" },
    { sec: 3600, label: "1 hour", short: "1h" },
    { sec: 86400, label: "24 hours", short: "24h" }
  ];

  let stagedFile = null;
  let stagedFileBytesPromise = null;
  let stagedFileMemUrl = null;
  let stagedPreviewUrl = "";
        $("staged-file-crop")?.classList.add("hidden");
  let selectedTtlSec = 0;
  let isSendingStagedFile = false;
  let plusHooksBound = false;

  window.__tcGetTimerOptions = function () {
    return TIMER_OPTIONS.slice();
  };

  window.__tcSetStagedTtl = function (sec) {
    selectedTtlSec = Number(sec) || 0;
    updateTimerButtonUI();
  };

  window.__tcHandleEditedVideo = function (file, caption, sendNow, ttlSec) {
    const msgInp = $("msg-input");
    if (msgInp && typeof caption === "string") msgInp.value = caption;
    stageSelectedFile(file, Boolean(sendNow));
    if (typeof ttlSec === "number" && ttlSec >= 0) {
      selectedTtlSec = ttlSec;
      updateTimerButtonUI();
    }
    if (sendNow) {
      $("staged-file-bar")?.classList.add("hidden");
      $("file-timer-wrap")?.classList.add("hidden");
      $("file-timer-menu")?.classList.add("hidden");
      sendStagedFileNow();
    }
  };

  let stagedAlbumFiles = [];

  function isMediaForAlbum(file) {
    if (!file) return false;
    const t = String(file.type || "").toLowerCase();
    const n = String(file.name || "").toLowerCase();
    return t.startsWith("image/") || t.startsWith("video/") || /\.(jpg|jpeg|png|webp|gif|mp4|mov|m4v|webm|mkv|3gp)$/i.test(n);
  }

  function stageSelectedAlbum(files) {
    if (stagedPreviewUrl) {
      try { URL.revokeObjectURL(stagedPreviewUrl); } catch (_) {}
      stagedPreviewUrl = "";
    }
    stagedAlbumFiles = Array.from(files).slice(0, 10);
    stagedFile = stagedAlbumFiles[0] || null;
    stagedFileBytesPromise = null;
    selectedTtlSec = 0;

    const bar = ensureStagedPreviewBar();
    const thumb = $("staged-file-thumb");
    const nameEl = $("staged-file-name");
    const cropBtnEl = $("staged-file-crop");
    if (bar && thumb && nameEl) {
      const vids = stagedAlbumFiles.filter((f) => (f.type || "").startsWith("video/")).length;
      const imgs = stagedAlbumFiles.length - vids;
      const parts = [];
      if (vids) parts.push(vids + " video" + (vids > 1 ? "s" : ""));
      if (imgs) parts.push(imgs + " photo" + (imgs > 1 ? "s" : ""));
      nameEl.textContent = "Album: " + (parts.join(", ") || stagedAlbumFiles.length + " files");
      const first = stagedAlbumFiles[0];
      if (first && (first.type || "").startsWith("image/")) {
        stagedPreviewUrl = URL.createObjectURL(first);
        thumb.innerHTML = `<img src="${stagedPreviewUrl}" alt="Album" />`;
      } else if (first && (first.type || "").startsWith("video/")) {
        stagedPreviewUrl = URL.createObjectURL(first);
        thumb.innerHTML = `<video src="${stagedPreviewUrl}#t=0.1" muted playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;border-radius:6px;"></video>`;
      } else {
        thumb.textContent = "\u{1F4DA}";
      }
      if (cropBtnEl) cropBtnEl.classList.add("hidden");
      bar.classList.remove("hidden");
    }

    ensureTimerControl();
    $("file-timer-wrap")?.classList.remove("hidden");
    const metaEl = $("staged-file-meta");
    if (metaEl) {
      const totalBytes = stagedAlbumFiles.reduce((s, f) => s + (f.size || 0), 0);
      const mb = totalBytes >= 1024 * 1024 ? (totalBytes / (1024 * 1024)).toFixed(1) + " MB" : Math.max(1, Math.round(totalBytes / 1024)) + " KB";
      metaEl.textContent = `${stagedAlbumFiles.length} items \u2022 ${mb} \u2022 Grouped grid`;
    }
    $("msg-input")?.focus();
  }

  function getDedicatedFileInput() {
    let inp = $("plus-dedicated-file-input");
    if (!inp) {
      inp = document.createElement("input");
      inp.id = "plus-dedicated-file-input";
      inp.type = "file";
      inp.multiple = true;
      inp.style.cssText = "position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;";
      document.body.appendChild(inp);

      inp.addEventListener("change", async (e) => {
        const pickedList = Array.from(e.target.files || []);
        inp.value = "";
        if (!pickedList.length) return;
        if (pickedList.length > 1) {
          const mediaOnly = pickedList.filter(isMediaForAlbum).slice(0, 10);
          if (mediaOnly.length > 1) {
            stageSelectedAlbum(mediaOnly);
            return;
          }
        }
        const file = pickedList[0];
        if (window.TCPhotoCropper && window.TCPhotoCropper.isCroppableImage(file)) {
          const msgInp = $("msg-input");
          const res = await window.TCPhotoCropper.open(file, {
            allowStage: true,
            initialCaption: msgInp ? msgInp.value : ""
          });
          if (!res || !res.file) return;
          if (msgInp && typeof res.caption === "string") msgInp.value = res.caption;
          stageSelectedFile(res.file, Boolean(res.sendNow));
          if (res.ttlSec && typeof window.__tcSetStagedTtl === "function") {
            window.__tcSetStagedTtl(res.ttlSec);
          }
          if (res.sendNow) {
            $("staged-file-bar")?.classList.add("hidden");
            $("file-timer-wrap")?.classList.add("hidden");
            $("file-timer-menu")?.classList.add("hidden");
            sendStagedFileNow();
          }
          return;
        }
        if (window.TCVideoEditor && window.TCVideoEditor.isEditableVideo(file)) {
          const msgInp = $("msg-input");
          const res = await window.TCVideoEditor.open(file, {
            allowStage: true,
            initialCaption: msgInp ? msgInp.value : ""
          });
          if (!res || !res.file) return;
          if (msgInp && typeof res.caption === "string") msgInp.value = res.caption;
          stageSelectedFile(res.file, Boolean(res.sendNow));
          if (res.ttlSec && typeof window.__tcSetStagedTtl === "function") {
            window.__tcSetStagedTtl(res.ttlSec);
          }
          if (res.sendNow) {
            $("staged-file-bar")?.classList.add("hidden");
            $("file-timer-wrap")?.classList.add("hidden");
            $("file-timer-menu")?.classList.add("hidden");
            sendStagedFileNow();
          }
          return;
        }
        stageSelectedFile(file);
      });
    }
    return inp;
  }

  function findSendButton() {
    return (
      $("send-btn") ||
      $("voice-btn") ||
      $("send-message-btn") ||
      document.querySelector(".composer-bar .send-btn, .chat-composer .send-btn, .composer .send-btn, #chat-composer button:last-of-type")
    );
  }

  function clearStagedFile() {
    stagedFile = null; stagedAlbumFiles = []; stagedFileBytesPromise = null;
    selectedTtlSec = 0;
    if (stagedPreviewUrl) {
      URL.revokeObjectURL(stagedPreviewUrl);
      stagedPreviewUrl = "";
    }
    $("staged-file-bar")?.classList.add("hidden");
    $("file-timer-wrap")?.classList.add("hidden");
    $("file-timer-menu")?.classList.add("hidden");
    updateTimerButtonUI();
  }

  function updateTimerButtonUI() {
    const btn = $("file-timer-btn");
    const menu = $("file-timer-menu");
    const opt = TIMER_OPTIONS.find((o) => o.sec === selectedTtlSec) || TIMER_OPTIONS[0];
    if (btn) {
      btn.textContent = selectedTtlSec > 0 ? `⏱️ ${opt.short}` : "⏱️ Timer";
      btn.classList.toggle("active", selectedTtlSec > 0);
    }
    if (menu) {
      menu.querySelectorAll("[data-ttl-sec]").forEach((el) => {
        el.classList.toggle("selected", Number(el.dataset.ttlSec) === selectedTtlSec);
      });
    }
    const metaEl = $("staged-file-meta");
    if (metaEl && stagedFile) {
      const sizeStr =
        stagedFile.size >= 1024 * 1024
          ? `${(stagedFile.size / (1024 * 1024)).toFixed(1)} MB`
          : `${Math.max(1, Math.round(stagedFile.size / 1024))} KB`;
      const ve = stagedFile._tcVideoEdit;
      const tags = [];
      if (ve) {
        if (ve.mute) tags.push("Muted");
        if (ve.crop) tags.push("Cropped");
        if (ve.trim) tags.push("Trimmed");
        if (ve.rotate) tags.push(ve.rotate + "\u00B0");
      }
      const tagStr = tags.length ? " \u2022 " + tags.join(", ") : "";
      metaEl.textContent =
        selectedTtlSec > 0
          ? `${sizeStr}${tagStr} \u2022 Auto-delete in ${opt.label}`
          : `${sizeStr}${tagStr} \u2022 Permanent (No timer)`;
    }
  }

  function stageSelectedFile(file, silent) {
    _stageSelectedFileCore(file);
    if (silent) {
      $("staged-file-bar")?.classList.add("hidden");
      $("file-timer-wrap")?.classList.add("hidden");
      $("file-timer-menu")?.classList.add("hidden");
    }
  }

  function _stageSelectedFileCore(file) {
    if (stagedPreviewUrl) URL.revokeObjectURL(stagedPreviewUrl);
    stagedAlbumFiles = [];
    stagedFile = file;
    stagedFileBytesPromise = file.arrayBuffer().then((buf) => {
      try {
        const memBlob = new Blob([buf], { type: file.type || "application/octet-stream" });
        if (stagedFileMemUrl) { try { URL.revokeObjectURL(stagedFileMemUrl); } catch (_) {} }
        stagedFileMemUrl = URL.createObjectURL(memBlob);
        const prevImg = document.querySelector("#staged-file-bar img");
        if (prevImg && file.type && file.type.startsWith("image/")) {
          prevImg.src = stagedFileMemUrl;
        }
      } catch (_) {}
      return buf;
    }).catch(() => null);
    selectedTtlSec = 0;

    const bar = ensureStagedPreviewBar();
    const thumb = $("staged-file-thumb");
    const nameEl = $("staged-file-name");
    if (bar && thumb && nameEl) {
      nameEl.textContent = file.name;
      const cropBtnEl = $("staged-file-crop");
      const isImg = (file.type || "").startsWith("image/");
      const isVid = window.TCVideoEditor && window.TCVideoEditor.isEditableVideo(file);
      if (isImg) {
        stagedPreviewUrl = URL.createObjectURL(file);
        thumb.innerHTML = `<img src="${stagedPreviewUrl}" alt="Preview" />`;
        if (cropBtnEl) {
          cropBtnEl.textContent = "\u2702\uFE0F Crop";
          cropBtnEl.title = "Crop photo";
          cropBtnEl.classList.toggle("hidden", !(window.TCPhotoCropper && window.TCPhotoCropper.isCroppableImage(file)));
        }
      } else if (isVid) {
        stagedPreviewUrl = URL.createObjectURL(file);
        thumb.innerHTML = `<video src="${stagedPreviewUrl}#t=0.1" muted playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;border-radius:6px;"></video>`;
        if (cropBtnEl) {
          cropBtnEl.textContent = "\u2702\uFE0F Edit";
          cropBtnEl.title = "Crop / Mute / Trim video";
          cropBtnEl.classList.remove("hidden");
        }
      } else {
        stagedPreviewUrl = "";
        thumb.textContent = "\u{1F4C4}";
        if (cropBtnEl) cropBtnEl.classList.add("hidden");
      }
      bar.classList.remove("hidden");
    }

    ensureTimerControl();
    $("file-timer-wrap")?.classList.remove("hidden");
    updateTimerButtonUI();
    $("msg-input")?.focus();
  }

  function ensureStagedPreviewBar() {
    let bar = $("staged-file-bar");
    if (bar) return bar;
    const msgInput = $("msg-input");
    const composer =
      msgInput?.closest(".composer-bar, .chat-composer, .composer, footer") || msgInput?.parentElement;
    if (!composer || !composer.parentNode) return null;

    bar = document.createElement("div");
    bar.id = "staged-file-bar";
    bar.className = "staged-file-bar hidden";
    bar.innerHTML = `
      <div id="staged-file-thumb" class="staged-file-thumb">📄</div>
      <div class="staged-file-info">
        <div id="staged-file-name" class="staged-file-name"></div>
        <div id="staged-file-meta" class="staged-file-meta"></div>
      </div>
      <button type="button" id="staged-file-crop" class="staged-file-crop hidden" title="Crop photo">Crop</button>
      <button type="button" id="staged-file-send-now" class="tab-pill-btn">Send ➤</button>
      <button type="button" id="staged-file-cancel" class="staged-file-cancel" title="Remove file">✕</button>
    `;
    composer.parentNode.insertBefore(bar, composer);

    $("staged-file-cancel").onclick = clearStagedFile;
    const cropBtn = $("staged-file-crop");
    if (cropBtn) {
      cropBtn.onclick = async () => {
        if (!stagedFile) return;
        const keepTtl = selectedTtlSec;
        const msgInp = $("msg-input");
        if (window.TCPhotoCropper && window.TCPhotoCropper.isCroppableImage(stagedFile)) {
          const res = await window.TCPhotoCropper.open(stagedFile, {
            onlyApply: true,
            initialCaption: msgInp ? msgInp.value : ""
          });
          if (!res || !res.file) return;
          if (msgInp && typeof res.caption === "string") msgInp.value = res.caption;
          stageSelectedFile(res.file);
          selectedTtlSec = keepTtl;
          updateTimerButtonUI();
        } else if (window.TCVideoEditor && window.TCVideoEditor.isEditableVideo(stagedFile)) {
          const res = await window.TCVideoEditor.open(stagedFile, {
            onlyApply: true,
            initialCaption: msgInp ? msgInp.value : ""
          });
          if (!res || !res.file) return;
          if (msgInp && typeof res.caption === "string") msgInp.value = res.caption;
          stageSelectedFile(res.file);
          selectedTtlSec = keepTtl;
          updateTimerButtonUI();
        }
      };
    }
    $("staged-file-send-now").onclick = () => sendStagedFileNow();
    return bar;
  }

  function ensureTimerControl() {
    if ($("file-timer-wrap")) return;
    const sendBtn = findSendButton();
    if (!sendBtn || !sendBtn.parentNode) return;

    const wrap = document.createElement("div");
    wrap.id = "file-timer-wrap";
    wrap.className = "file-timer-wrap hidden";
    wrap.innerHTML = `
      <div id="file-timer-menu" class="file-timer-menu hidden">
        ${TIMER_OPTIONS.map(
          (o) =>
            `<button type="button" class="file-timer-opt ${o.sec === 0 ? "selected" : ""}" data-ttl-sec="${o.sec}">
               <span>${o.label}</span>
               <span>${o.sec === 0 ? "∞" : "⏱️"}</span>
             </button>`
        ).join("")}
      </div>
      <button type="button" id="file-timer-btn" class="file-timer-btn" title="Auto-delete timer">⏱️ Timer</button>
    `;

    sendBtn.parentNode.insertBefore(wrap, sendBtn);

    $("file-timer-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      $("file-timer-menu")?.classList.toggle("hidden");
    });

    $("file-timer-menu").addEventListener("click", (e) => {
      const optBtn = e.target.closest("[data-ttl-sec]");
      if (!optBtn) return;
      e.stopPropagation();
      selectedTtlSec = Number(optBtn.dataset.ttlSec) || 0;
      $("file-timer-menu").classList.add("hidden");
      updateTimerButtonUI();
    });
  }

 // ✅ YAHAN NAYA sendStagedFileNow() PASTE HOGA
  async function sendStagedFileNow() {
    if ((!stagedFile && !stagedAlbumFiles.length) || isSendingStagedFile) return;
    const activeChatId = window.Store?.getState()?.activeChatId;
    if (!activeChatId) return toast("Please open a chat first");
    $("staged-file-bar")?.classList.add("hidden");
    $("file-timer-wrap")?.classList.add("hidden");
    $("file-timer-menu")?.classList.add("hidden");
    try {
      return await _sendStagedFileNowCore();
    } finally {
      clearStagedFile();
      isSendingStagedFile = false;
    }
  }

  async function _sendStagedFileNowCore() {
    if ((!stagedFile && !stagedAlbumFiles.length) || isSendingStagedFile) return;
    const activeChatId = window.Store?.getState()?.activeChatId;
    if (!activeChatId) return toast("Please open a chat first");

    // Multi-file Telegram Album Upload (2 to 10 photos/videos in one grouped bubble)
    if (stagedAlbumFiles.length > 1) {
      const token = localStorage.getItem(JWT_KEY) || "";
      const filesToSend = stagedAlbumFiles.slice(0, 10);
      const ttl = selectedTtlSec > 0 ? selectedTtlSec : null;
      const msgInput = $("msg-input");
      const caption = (msgInput?.value || "").trim();

      isSendingStagedFile = true;
      toast(`Uploading album (${filesToSend.length} items)...`);
      try {
        const uploadedItems = [];
        for (let i = 0; i < filesToSend.length; i++) {
          const f = filesToSend[i];
          const bytes = await f.arrayBuffer();
          const upRes = await fetch("/api/upload", {
            method: "POST",
            headers: {
              "Content-Type": "application/octet-stream",
              "X-Filename": encodeURIComponent(f.name || ("media_" + i + ".bin")),
              "X-File-Type": f.type || "application/octet-stream",
              ...(token ? { Authorization: `Bearer ${token}` } : {})
            },
            body: bytes
          });
          const upData = await upRes.json().catch(() => ({}));
          if (!upRes.ok || !upData.attachment) throw new Error(upData.detail || "Album upload failed");
          uploadedItems.push(upData.attachment);
        }

        const vidCount = uploadedItems.filter((a) => a.type === "video").length;
        const label = vidCount === uploadedItems.length
          ? `${uploadedItems.length} videos`
          : vidCount === 0
          ? `${uploadedItems.length} photos`
          : `${uploadedItems.length} media`;

        const msgRes = await fetch(`/api/chats/${activeChatId}/messages`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {})
          },
          body: JSON.stringify({
            text: caption,
            attachment: {
              type: "album",
              label,
              name: label,
              items: uploadedItems
            },
            ttlSeconds: ttl
          })
        });
        const msgData = await msgRes.json().catch(() => ({}));
        if (!msgRes.ok) throw new Error(msgData.detail || "Album send failed");

        if (msgInput) msgInput.value = "";
        clearStagedFile();
        if (window.App && typeof window.App.renderAll === "function") window.App.renderAll();
        toast("Album sent!");
      } catch (err) {
        toast(err.message || "Album upload failed");
      } finally {
        isSendingStagedFile = false;
      }
      return;
    }

    const token = localStorage.getItem(JWT_KEY) || "";
    const fileToUpload = stagedFile;
    const ttl = selectedTtlSec > 0 ? selectedTtlSec : null;
    const msgInput = $("msg-input");
    const caption = (msgInput?.value || "").trim();

    const videoEdit = fileToUpload._tcVideoEdit || null;
    const hasVe = Boolean(videoEdit && window.TCVideoEditor && window.TCVideoEditor.hasActiveEdit(videoEdit));
    isSendingStagedFile = true;
    toast(hasVe ? `Processing & uploading ${fileToUpload.name}...` : `Uploading ${fileToUpload.name}...`);
    try {
      const fileBytes = (stagedFileBytesPromise ? await stagedFileBytesPromise : null) || (await fileToUpload.arrayBuffer());

      const upRes = await fetch("/api/upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/octet-stream",
          "X-Filename": encodeURIComponent(fileToUpload.name || "upload.bin"),
          "X-File-Type": fileToUpload.type || "application/octet-stream",
          ...(hasVe ? { "X-Video-Edit": JSON.stringify(videoEdit) } : {}),
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: fileBytes
      });
      const upData = await upRes.json().catch(() => ({}));
      if (!upRes.ok) throw new Error(upData.detail || "Upload failed");

      const msgRes = await fetch(`/api/chats/${activeChatId}/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          text: caption,
          attachment: upData.attachment,
          ttlSeconds: ttl
        })
      });
      const msgData = await msgRes.json().catch(() => ({}));
      if (!msgRes.ok) throw new Error(msgData.detail || "Send failed");

      if (msgInput) {
        msgInput.value = "";
        msgInput.style.height = "auto";
      }
      clearStagedFile();
      toast(
        ttl
          ? `Sent! Disappears in ${TIMER_OPTIONS.find((o) => o.sec === ttl)?.short || ttl + "s"} ⏱️`
          : "File sent! ✓"
      );
    } catch (err) {
      toast("Upload error: " + err.message);
    } finally {
      isSendingStagedFile = false;
    }
  }


  function formatCountdown(msLeft) {
    const sec = Math.max(0, Math.ceil(msLeft / 1000));
    if (sec < 60) return `${sec}s`;
    if (sec < 3600) return `${Math.floor(sec / 60)}m ${sec % 60}s`;
    return `${Math.floor(sec / 3600)}h ${Math.floor((sec % 3600) / 60)}m`;
  }

  function updateMessageCountdowns() {
    if (!window.Store) return;
    const activeId = Store.getState().activeChatId;
    if (!activeId) return;
    const chat = Store.getChatById(activeId);
    if (!chat || !Array.isArray(chat.messages)) return;

    const now = Date.now();
    chat.messages.forEach((m) => {
      const hasExp = Boolean(m.expiresAt);
      const hasTtl = Boolean(m.ttlSeconds && Number(m.ttlSeconds) > 0);
      if (!hasExp && !hasTtl) return;

      const el = document.querySelector(`[data-msg-id="${m.id}"]`);
      if (!el) return;
      const meta = el.querySelector(".msg-meta, .message-meta, .msg-footer") || el;
      let badge = meta.querySelector(".msg-ttl-badge");
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "msg-ttl-badge";
        meta.appendChild(badge);
      }

      const blurSub = el.querySelector(".tc-blur-sub");
      const blurOrb = el.querySelector(".tc-blur-orb");
      const blurRing = el.querySelector(".tc-blur-ring-fg");
      if (hasExp) {
        const left = m.expiresAt - now;
        const txt = left > 0 ? `⏱️ ${formatCountdown(left)}` : "⏱️ 0s";
        badge.textContent = txt;
        if (blurSub) blurSub.textContent = left > 0 ? `${formatCountdown(left)} left` : "Expired";
        if (blurOrb) blurOrb.classList.add("is-counting");
        if (blurRing && hasTtl) {
          const total = Math.max(1000, Number(m.ttlSeconds) * 1000);
          const ratio = Math.max(0, Math.min(1, left / total));
          blurRing.style.strokeDashoffset = (169.65 * (1 - ratio)).toFixed(2);
        }
        if (left <= 0 && !el.classList.contains("tc-msg-vanishing")) {
          el.classList.add("tc-msg-vanishing");
        }
      } else {
        const txt = `⏱️ ${formatCountdown(Number(m.ttlSeconds) * 1000)}`;
        badge.textContent = txt;
        if (blurSub) blurSub.textContent = formatCountdown(Number(m.ttlSeconds) * 1000);
        if (blurOrb) blurOrb.classList.remove("is-counting");
        if (blurRing) blurRing.style.strokeDashoffset = "0";
      }
    });
  }

  function ensurePlusUploadButton() {
    ensureTimerControl();

    if (!plusHooksBound) {
      plusHooksBound = true;

      // Send button par click ya Enter dabane par staged file bhej dein
      document.addEventListener(
        "click",
        (e) => {
          if (!e.target.closest(".plus-attach-wrap")) {
            $("plus-attach-menu")?.classList.add("hidden");
            $("plus-attach-btn")?.classList.remove("open");
          }
          if (!e.target.closest(".file-timer-wrap")) {
            $("file-timer-menu")?.classList.add("hidden");
          }

          if (!stagedFile) return;
          const sendBtn = findSendButton();
          if (sendBtn && (e.target === sendBtn || sendBtn.contains(e.target))) {
            e.preventDefault();
            e.stopImmediatePropagation();
            e.stopPropagation();
            sendStagedFileNow();
          }
        },
        true
      );

      document.addEventListener(
        "keydown",
        (e) => {
          if (!stagedFile) return;
          if (e.target?.id === "msg-input" && e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            e.stopImmediatePropagation();
            sendStagedFileNow();
          }
        },
        true
      );

      setInterval(updateMessageCountdowns, 1000);
    }

    if ($("plus-attach-btn")) return;
    const attachBtn = $("attach-btn");
    const msgInput = $("msg-input");
    const anchor = attachBtn || msgInput;
    if (!anchor || !anchor.parentNode) return;

    const wrap = document.createElement("div");
    wrap.className = "plus-attach-wrap";
    wrap.innerHTML = `
      <div id="plus-attach-menu" class="plus-attach-menu hidden">
        <button type="button" class="plus-menu-item" data-plus-pick="photo">
          <span>🖼️</span><span>Photo / Video</span>
        </button>
        <button type="button" class="plus-menu-item" data-plus-pick="file">
          <span>📄</span><span>File / Document</span>
        </button>
      </div>
      <button type="button" id="plus-attach-btn" class="plus-attach-btn" title="Attach">+</button>
    `;

    if (attachBtn) attachBtn.parentNode.insertBefore(wrap, attachBtn);
    else msgInput.parentNode.insertBefore(wrap, msgInput.nextSibling);

    const plusBtn = $("plus-attach-btn");
    const plusMenu = $("plus-attach-menu");

    plusBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = plusMenu.classList.contains("hidden");
      plusMenu.classList.toggle("hidden", !willOpen);
      plusBtn.classList.toggle("open", willOpen);
    });

    plusMenu.addEventListener("click", (e) => {
      const item = e.target.closest("[data-plus-pick]");
      if (!item) return;
      e.stopPropagation();
      const mode = item.dataset.plusPick;
      plusMenu.classList.add("hidden");
      plusBtn.classList.remove("open");

      const picker = getDedicatedFileInput();
      picker.accept = mode === "photo" ? "image/*,video/*" : "*/*";
      picker.click();
    });
  }

  async function copyUsernameText(username) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(username);
      } else {
        throw new Error("Fallback copy");
      }
    } catch {
      const ta = document.createElement("textarea");
      ta.value = username;
      ta.style.cssText = "position:fixed;left:-9999px;top:0;";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    toast(`Copied ${username} 📋`);
  }

  function markCopyableUsernames() {
    const containers = document.querySelectorAll("#info-panel, .profile-info-card");
    containers.forEach((box) => {
      box.querySelectorAll("div, span, p, a").forEach((el) => {
        if (el.children.length > 0) return;
        const txt = (el.textContent || "").trim();
        if (/^@[a-zA-Z0-9_]{2,32}$/.test(txt)) {
          el.classList.add("copyable-username");
          el.dataset.copyUsername = txt;
          el.title = "Click to copy username";
        }
      });
    });
  }

  function setupUsernameClickToCopy() {
    document.addEventListener(
      "click",
      (e) => {
        const direct = e.target.closest("[data-copy-username]");
        if (direct) {
          e.preventDefault();
          e.stopPropagation();
          copyUsernameText(direct.dataset.copyUsername);
          return;
        }

        // Agar user poore username row par click kare (info panel ya profile card mein)
        const row = e.target.closest("#info-panel .info-row, #info-panel .profile-info-row, .profile-info-card .profile-info-row");
        if (row) {
          const match = (row.textContent || "").match(/@[a-zA-Z0-9_]{2,32}/);
          if (match) {
            e.preventDefault();
            e.stopPropagation();
            copyUsernameText(match[0]);
          }
        }
      },
      true
    );

    let _uiBtnTimer = 0;
    const obs = new MutationObserver((muts) => {
      if (window._tcAnimatingOpen || window._tcIsScrolling) return;
      const mc = document.getElementById("messages-container");
      if (mc && muts.every((m) => mc.contains(m.target))) return;
      if (_uiBtnTimer) return;
      _uiBtnTimer = setTimeout(() => {
        _uiBtnTimer = 0;
        ensurePlusUploadButton();
        markCopyableUsernames();
      }, 120);
    });
    obs.observe(document.body, { childList: true, subtree: true });

    ensurePlusUploadButton();
    markCopyableUsernames();
  }
;(() => {
  "use strict";

  function tagStoriesTray() {
    const direct = document.querySelector(
      "#stories-bar, #storiesBar, #story-bar, #storyBar, .stories-bar, .stories-tray, .stories-row, .stories-strip, .story-bar, .stories-container"
    );
    if (
      direct &&
      !direct.querySelector('input[type="search"], input[placeholder*="Search" i]')
    ) {
      direct.classList.add("tc-stories-tray");
      return;
    }

    // "My Story" label se exact horizontal stories tray pakrein
    const labels = document.querySelectorAll("div, span, p, button");
    for (const el of labels) {
      if ((el.textContent || "").trim().toLowerCase() !== "my story") continue;
      let box = el.parentElement;
      while (box && box !== document.body) {
        const txt = box.textContent || "";
        const hasSearchOrTabs =
          !!box.querySelector('input[type="search"], input[placeholder*="Search" i]') ||
          (txt.includes("All") && txt.includes("Personal") && txt.includes("Bots"));
        if (hasSearchOrTabs) break;

        const rect = box.getBoundingClientRect();
        const h = Math.max(rect.height, box.scrollHeight);
        if (h >= 64 && h <= 165 && rect.width > 180) {
          box.classList.add("tc-stories-tray");
          return;
        }
        box = box.parentElement;
      }
    }
  }

  function findArchivedRow() {
    const items = document.querySelectorAll("div, button, li");
    for (const el of items) {
      const txt = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (!txt.toLowerCase().startsWith("archived chats")) continue;
      if (txt.length > 75) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width > 180 && !el.querySelector(".tc-archived-sync")) {
        el.classList.add("tc-archived-sync");
        return el;
      }
    }
    return document.querySelector(".tc-archived-sync");
  }

  function setPullReveal(open) {
    document.body.classList.toggle("tc-stories-open", open);
    const arch = findArchivedRow();
    if (arch) {
      arch.classList.toggle("tc-archive-force-open", open);
    }
  }

  function findChatScroller(target) {
    let node = target;
    while (node && node !== document.body) {
      const st = window.getComputedStyle(node);
      if (
        (st.overflowY === "auto" || st.overflowY === "scroll") &&
        node.scrollHeight >= node.clientHeight
      ) {
        return node;
      }
      node = node.parentElement;
    }
    return (
      document.querySelector(".chat-list, .chats-list, #chat-list, #chatList, .sidebar-body") ||
      document.scrollingElement
    );
  }

  let startY = 0;
  let startX = 0;
  let canPull = false;

  document.addEventListener(
    "touchstart",
    (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      if (e.target.closest("#tcCameraModal, #tcProfileBackdrop, .modal, .messages, .chat-messages, .settings-view, .settings-panel")) {
        canPull = false;
        return;
      }
      startY = e.touches[0].clientY;
      startX = e.touches[0].clientX;
      const scroller = findChatScroller(e.target);
      canPull = !scroller || scroller.scrollTop <= 4;
    },
    { passive: true }
  );

  document.addEventListener(
    "touchmove",
    (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      const dy = e.touches[0].clientY - startY;
      const dx = e.touches[0].clientX - startX;

      // Stories ko left/right swipe karte waqt drawer band na ho
      if (Math.abs(dx) > Math.abs(dy)) return;

      if (canPull && dy > 42) {
        setPullReveal(true);
      } else if (document.body.classList.contains("tc-stories-open") && dy < -28) {
        setPullReveal(false);
      }
    },
    { passive: true }
  );

  document.addEventListener(
    "scroll",
    (e) => {
      if (
        document.body.classList.contains("tc-stories-open") &&
        e.target &&
        typeof e.target.scrollTop === "number" &&
        e.target.scrollTop > 30
      ) {
        setPullReveal(false);
      }
    },
    true
  );

  function initStoriesPullReveal() {
    tagStoriesTray();
    findArchivedRow();
    let _uiTrayTimer = 0;
    const obs = new MutationObserver((muts) => {
      if (window._tcAnimatingOpen || window._tcIsScrolling) return;
      const mc = document.getElementById("messages-container");
      if (mc && muts.every((m) => mc.contains(m.target))) return;
      if (_uiTrayTimer) return;
      _uiTrayTimer = setTimeout(() => {
        _uiTrayTimer = 0;
        tagStoriesTray();
        findArchivedRow();
      }, 180);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", initStoriesPullReveal);
  } else {
    initStoriesPullReveal();
  }
  document.addEventListener(
    "click",
    (e) => {
      if (e.target.closest(".bottom-nav, [data-nav], [data-tab]")) {
        setPullReveal(false);
      }
    },
    true
  );
})();

  patchThemeSystem();
  bindChatControls();
  bindAvatarHooks();
  ensurePlusUploadButton();
  setupAvatarLightbox();
  setupUsernameClickToCopy();
  if (window.App) window.App.renderAll();
  hydrateAllAvatars();
})();