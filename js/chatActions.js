(() => {
  "use strict";

  const JWT_KEY = "teleclone_live_jwt";

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    if (window.App && typeof window.App.showToast === "function") {
      window.App.showToast(msg);
    }
  }

  function getToken() {
    return localStorage.getItem(JWT_KEY) || "";
  }

  async function apiReq(path, options = {}) {
    const headers = Object.assign({ "Content-Type": "application/json" }, options.headers || {});
    const tok = getToken();
    if (tok) headers.Authorization = "Bearer " + tok;
    const res = await fetch(path, Object.assign({}, options, { headers }));
    let data = {};
    try {
      data = await res.json();
    } catch (_) {}
    if (!res.ok) {
      throw new Error(data.detail || data.error || ("Request failed (" + res.status + ")"));
    }
    return data;
  }

  function getActiveChat() {
    if (!window.Store) return null;
    const st = window.Store.getState();
    if (!st || !st.activeChatId) return null;
    return window.Store.getChatById(st.activeChatId) || null;
  }

  function closeChatMoreMenu() {
    const m = document.getElementById("chat-more-menu");
    if (m) m.classList.add("hidden");
  }

  function isBlockableChat(chat) {
    if (!chat) return false;
    return (chat.type === "direct" || chat.type === "secret") && !!chat.peerUserId && !chat.isBot;
  }

  // ===== Reusable Confirmation Modal =====
  function openConfirmModal(opts) {
    return new Promise((resolve) => {
      const old = document.getElementById("tc-ca-modal");
      if (old) old.remove();

      const ov = document.createElement("div");
      ov.id = "tc-ca-modal";
      ov.className = "tc-ca-overlay";

      const checkHtml = opts.checkboxLabel
        ? '<label class="tc-ca-check-row">' +
            '<input type="checkbox" id="tc-ca-checkbox"' + (opts.checkboxDefault ? " checked" : "") + ' />' +
            "<span>" + esc(opts.checkboxLabel) + "</span>" +
          "</label>"
        : "";

      ov.innerHTML =
        '<div class="tc-ca-card" role="dialog" aria-modal="true">' +
          '<div class="tc-ca-title">' + esc(opts.title) + "</div>" +
          '<div class="tc-ca-desc">' + esc(opts.description) + "</div>" +
          checkHtml +
          '<div class="tc-ca-actions">' +
            '<button type="button" class="tc-ca-btn tc-ca-cancel" id="tc-ca-cancel">Cancel</button>' +
            '<button type="button" class="tc-ca-btn ' + (opts.danger ? "tc-ca-danger" : "tc-ca-primary") + '" id="tc-ca-ok">' +
              esc(opts.confirmText || "Confirm") +
            "</button>" +
          "</div>" +
        "</div>";

      document.body.appendChild(ov);

      const close = (val) => {
        ov.remove();
        resolve(val);
      };

      ov.addEventListener("click", (e) => {
        if (e.target === ov) close(null);
      });
      ov.querySelector("#tc-ca-cancel").addEventListener("click", () => close(null));
      ov.querySelector("#tc-ca-ok").addEventListener("click", () => {
        const cb = ov.querySelector("#tc-ca-checkbox");
        close({ confirmed: true, checked: cb ? !!cb.checked : false });
      });
    });
  }

  // ===== 1. Clear Chat =====
  async function handleClearChat(chat) {
    if (!chat) return;
    closeChatMoreMenu();

    const canBoth = chat.type === "direct" || chat.type === "secret" || chat.type === "saved";
    const res = await openConfirmModal({
      title: "Clear Chat History",
      description: "Are you sure you want to clear all messages in " + (chat.name || "this chat") + "?",
      checkboxLabel: canBoth && chat.type !== "saved" ? "Also clear for " + (chat.name || "the other user") : "",
      checkboxDefault: false,
      confirmText: "Clear History",
      danger: true
    });
    if (!res || !res.confirmed) return;

    try {
      await apiReq("/api/chats/" + encodeURIComponent(chat.id) + "/clear", {
        method: "POST",
        body: JSON.stringify({ forBoth: !!res.checked })
      });
      chat.messages = [];
      chat.lastMessage = "No messages yet";
      chat.lastSender = "";
      chat.unreadCount = 0;
      if (res.checked) chat.pinnedMessageId = null;

      if (window.ChatUI && typeof window.ChatUI.renderActiveChat === "function") {
        window.ChatUI.renderActiveChat(true);
      }
      if (window.App && typeof window.App.renderAll === "function") {
        window.App.renderAll();
      }
      showToast(res.checked ? "Chat cleared for both" : "Chat history cleared");
    } catch (err) {
      showToast(err.message || "Failed to clear chat");
    }
  }

  // ===== 2. Delete Chat =====
  async function handleDeleteChat(chat) {
    if (!chat) return;
    closeChatMoreMenu();

    const isDirect = chat.type === "direct" || chat.type === "secret";
    const isGroupOrCh = chat.type === "group" || chat.type === "channel";
    const res = await openConfirmModal({
      title: isGroupOrCh ? "Leave & Delete Chat" : "Delete Chat",
      description: isGroupOrCh
        ? "Remove " + (chat.name || "this chat") + " from your chat list?"
        : "Permanently remove your conversation with " + (chat.name || "this user") + "?",
      checkboxLabel: isDirect ? "Also delete for " + (chat.name || "the other user") : "",
      checkboxDefault: false,
      confirmText: "Delete Chat",
      danger: true
    });
    if (!res || !res.confirmed) return;

    try {
      const q = res.checked ? "?forBoth=true" : "?forBoth=false";
      await apiReq("/api/chats/" + encodeURIComponent(chat.id) + q, {
        method: "DELETE"
      });

      const st = window.Store.getState();
      st.chats = (st.chats || []).filter((c) => String(c.id) !== String(chat.id));
      if (String(st.activeChatId) === String(chat.id)) {
        st.activeChatId = null;
        document.body.classList.remove("chat-open");
        document
          .querySelectorAll(".app-container.chat-open, .app-shell.chat-open, #app.chat-open")
          .forEach((el) => el.classList.remove("chat-open"));
        if (window.ChatUI && typeof window.ChatUI.renderActiveChat === "function") {
          window.ChatUI.renderActiveChat(true);
        }
      }
      if (window.App && typeof window.App.renderAll === "function") {
        window.App.renderAll();
      }
      refreshActiveState();
      showToast(res.checked ? "Chat deleted for both" : "Chat deleted");
    } catch (err) {
      showToast(err.message || "Failed to delete chat");
    }
  }

  // ===== 3. Block / Unblock User =====
  async function handleToggleBlock(chat, forceUnblock) {
    if (!chat || !isBlockableChat(chat)) return;
    closeChatMoreMenu();

    const peerId = String(chat.peerUserId);
    const currentlyBlocked = !!chat.blockedByMe;
    const willBlock = forceUnblock ? false : !currentlyBlocked;

    if (willBlock) {
      const res = await openConfirmModal({
        title: "Block " + (chat.name || "User") + "?",
        description: (chat.name || "This user") + " will no longer be able to send you messages or call you.",
        confirmText: "Block User",
        danger: true
      });
      if (!res || !res.confirmed) return;
    }

    try {
      await apiReq("/api/users/" + encodeURIComponent(peerId) + "/block", {
        method: willBlock ? "POST" : "DELETE"
      });

      const st = window.Store.getState();
      (st.chats || []).forEach((c) => {
        if (String(c.peerUserId || "") === peerId && (c.type === "direct" || c.type === "secret")) {
          c.blockedByMe = willBlock;
        }
      });

      refreshActiveState();
      showToast(willBlock ? (chat.name || "User") + " blocked" : (chat.name || "User") + " unblocked");
    } catch (err) {
      showToast(err.message || "Could not update block status");
    }
  }

  // ===== 4. Update Menu Labels & Blocked Composer Bar =====
  function getComposerRoot() {
    return (
      document.querySelector(".chat-composer") ||
      document.getElementById("chat-composer") ||
      (document.getElementById("composer-input-wrap")
        ? document.getElementById("composer-input-wrap").closest(".composer-bar, .chat-input-area, footer, .composer") ||
          document.getElementById("composer-input-wrap").parentElement
        : null)
    );
  }

  function ensureBlockedBar() {
    let bar = document.getElementById("tc-blocked-bar");
    if (bar) return bar;
    const comp = getComposerRoot();
    if (!comp || !comp.parentElement) return null;

    bar = document.createElement("div");
    bar.id = "tc-blocked-bar";
    bar.className = "tc-blocked-bar hidden";
    bar.innerHTML =
      '<span class="tc-blocked-text" id="tc-blocked-text"></span>' +
      '<button type="button" class="tc-unblock-btn hidden" id="tc-unblock-btn">Unblock</button>';

    bar.querySelector("#tc-unblock-btn").addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const chat = getActiveChat();
      if (chat) handleToggleBlock(chat, true);
    });

    comp.parentElement.insertBefore(bar, comp.nextSibling);
    return bar;
  }

  function refreshActiveState() {
    const chat = getActiveChat();

    // Update #chat-more-menu Block & Delete buttons
    const blockBtn = document.getElementById("chat-menu-block-btn");
    const blockLabel = document.getElementById("chat-menu-block-label");
    if (blockBtn) {
      if (isBlockableChat(chat)) {
        blockBtn.classList.remove("hidden");
        if (blockLabel) {
          blockLabel.textContent = chat.blockedByMe ? "Unblock User" : "Block User";
        }
      } else {
        blockBtn.classList.add("hidden");
      }
    }

    // Toggle blocked composer bar
    const comp = getComposerRoot();
    const bar = ensureBlockedBar();
    if (!comp || !bar) return;

    const blockedByMe = !!(chat && isBlockableChat(chat) && chat.blockedByMe);
    const blockedByPeer = !!(chat && isBlockableChat(chat) && chat.blockedByPeer);

    if (blockedByMe || blockedByPeer) {
      comp.classList.add("tc-hidden-by-block");
      bar.classList.remove("hidden");
      const txt = bar.querySelector("#tc-blocked-text");
      const ubtn = bar.querySelector("#tc-unblock-btn");
      if (blockedByMe) {
        if (txt) txt.textContent = "You blocked " + (chat.name || "this user");
        if (ubtn) ubtn.classList.remove("hidden");
      } else {
        if (txt) txt.textContent = "You cannot send messages to this user";
        if (ubtn) ubtn.classList.add("hidden");
      }
    } else {
      comp.classList.remove("tc-hidden-by-block");
      bar.classList.add("hidden");
    }
  }

  // ===== 5. Global Click Interceptors =====
  /* === TC_LIVE_CTX_ENHANCER === */
  let lastCtxChatId = null;

  function getContextTargetChat() {
    if (lastCtxChatId && window.Store) {
      const c = window.Store.getChatById(String(lastCtxChatId));
      if (c) return c;
    }
    return getActiveChat();
  }

  function closeLiveCtxMenu() {
    const m = document.getElementById("live-chat-ctx-menu");
    if (m) {
      m.classList.add("hidden");
      m.style.display = "none";
    }
  }

  function closePeerProfileIfOpen() {
    const upMenu = document.getElementById("tcUpMoreMenu");
    if (upMenu) upMenu.classList.add("hidden");
    const backBtn = document.getElementById("tcUpBackBtn");
    if (backBtn) {
      backBtn.click();
      return;
    }
    const ov = document.getElementById("tc-user-profile-overlay") || document.querySelector(".tc-up-overlay");
    if (ov) ov.remove();
  }

  function enhanceLiveCtxMenu() {
    const menu = document.getElementById("live-chat-ctx-menu");
    if (!menu) return;
    if (menu.classList.contains("hidden") || menu.style.display === "none") return;

    const chat = getContextTargetChat();
    if (!chat) return;

    const sig = String(chat.id) + ":" + (chat.blockedByMe ? "1" : "0") + ":" + (isBlockableChat(chat) ? "1" : "0");
    if (menu.dataset.tcEnhancedSig === sig && menu.querySelector('[data-tc-ca="clear"]')) {
      return;
    }

    menu.querySelectorAll("[data-tc-ca]").forEach((el) => el.remove());

    const btns = Array.from(menu.querySelectorAll("button"));
    const delBtn = btns.find((b) => {
      const t = (b.textContent || "").toLowerCase();
      const d = (b.dataset.act || b.dataset.ctx || b.dataset.action || "").toLowerCase();
      return d === "delete" || t.includes("delete");
    });

    const baseCls = delBtn ? delBtn.className : (btns[0] ? btns[0].className : "context-item danger");

    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = baseCls.includes("danger") ? baseCls : (baseCls + " danger");
    clearBtn.setAttribute("data-tc-ca", "clear");
    clearBtn.innerHTML = "&#129529; Clear History";

    let blockBtn = null;
    if (isBlockableChat(chat)) {
      blockBtn = document.createElement("button");
      blockBtn.type = "button";
      blockBtn.className = baseCls.includes("danger") ? baseCls : (baseCls + " danger");
      blockBtn.setAttribute("data-tc-ca", "block");
      blockBtn.innerHTML = chat.blockedByMe ? "&#9989; Unblock User" : "&#128683; Block User";
    }

    if (delBtn && delBtn.parentElement === menu) {
      menu.insertBefore(clearBtn, delBtn);
      if (blockBtn) menu.insertBefore(blockBtn, delBtn);
    } else {
      menu.appendChild(clearBtn);
      if (blockBtn) menu.appendChild(blockBtn);
    }

    menu.dataset.tcEnhancedSig = sig;

    // Keep dropdown inside viewport on small mobile screens
    requestAnimationFrame(() => {
      const r = menu.getBoundingClientRect();
      if (r.bottom > window.innerHeight - 10) {
        const nextTop = Math.max(10, window.innerHeight - r.height - 12);
        menu.style.top = nextTop + "px";
      }
    });
  }

  function startCtxMenuObserver() {
    if (window._tcLiveCtxObsStarted) return;
    window._tcLiveCtxObsStarted = true;

    let menuAttrObs = null;
    const attachMenuObserver = () => {
      const menu = document.getElementById("live-chat-ctx-menu");
      if (!menu || menu._tcAttrObsAttached) return;
      menu._tcAttrObsAttached = true;
      menuAttrObs = new MutationObserver(() => {
        if (!menu.classList.contains("hidden") && menu.style.display !== "none") {
          enhanceLiveCtxMenu();
        }
      });
      menuAttrObs.observe(menu, { attributes: true, attributeFilter: ["class", "style"] });
      if (!menu.classList.contains("hidden") && menu.style.display !== "none") {
        enhanceLiveCtxMenu();
      }
    };
    attachMenuObserver();
    const bodyChildObs = new MutationObserver(() => {
      attachMenuObserver();
    });
    bodyChildObs.observe(document.body, { childList: true });

    // Track which chat row was right-clicked or long-pressed in sidebar
    const trackChatItem = (e) => {
      const item = e.target && e.target.closest ? e.target.closest(".chat-item[data-chat-id], [data-chat-id]") : null;
      if (item && item.closest("#chat-list, .chat-list, .sidebar")) {
        lastCtxChatId = item.getAttribute("data-chat-id") || null;
      }
    };
    document.addEventListener("contextmenu", trackChatItem, true);
    document.addEventListener("pointerdown", trackChatItem, true);

    // Handle clicks on injected items + Delete inside #live-chat-ctx-menu and Peer Profile menu
    document.addEventListener(
      "click",
      (e) => {
        if (e.target && e.target.closest && e.target.closest("#chat-more-btn")) {
          lastCtxChatId = null;
          setTimeout(enhanceLiveCtxMenu, 0);
          setTimeout(enhanceLiveCtxMenu, 40);
          return;
        }

        // Sync Peer Profile Block label on open
        if (e.target && e.target.closest && e.target.closest("#tcUpMoreBtn")) {
          setTimeout(() => {
            const c = getActiveChat();
            const b = document.querySelector('#tcUpMoreMenu [data-up-more="block"]');
            if (b && c) {
              b.innerHTML = c.blockedByMe ? "&#9989; Unblock User" : "&#128683; Block User";
            }
          }, 0);
          return;
        }

        // Handle Peer Profile Clear History & Delete Chat
        const upClear = e.target && e.target.closest ? e.target.closest('[data-up-more="clear"]') : null;
        if (upClear) {
          const chat = getActiveChat();
          if (chat) {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            closePeerProfileIfOpen();
            handleClearChat(chat);
          }
          return;
        }

        const upDelete = e.target && e.target.closest ? e.target.closest('[data-up-more="delete"]') : null;
        if (upDelete) {
          const chat = getActiveChat();
          if (chat) {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            closePeerProfileIfOpen();
            handleDeleteChat(chat);
          }
          return;
        }

        // Handle injected Clear / Block inside #live-chat-ctx-menu
        const caBtn = e.target && e.target.closest ? e.target.closest("#live-chat-ctx-menu [data-tc-ca]") : null;
        if (caBtn) {
          const act = caBtn.getAttribute("data-tc-ca");
          const chat = getContextTargetChat();
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          closeLiveCtxMenu();
          if (act === "clear") handleClearChat(chat);
          else if (act === "block") handleToggleBlock(chat, false);
          return;
        }

        // Intercept Delete inside #live-chat-ctx-menu so it uses our confirmation modal (for me / for both)
        const ctxBtn = e.target && e.target.closest ? e.target.closest("#live-chat-ctx-menu button") : null;
        if (ctxBtn && !ctxBtn.hasAttribute("data-tc-ca")) {
          const t = (ctxBtn.textContent || "").toLowerCase();
          const d = (ctxBtn.dataset.act || ctxBtn.dataset.ctx || ctxBtn.dataset.action || "").toLowerCase();
          if (d === "delete" || t.includes("delete")) {
            const chat = getContextTargetChat();
            if (chat) {
              e.preventDefault();
              e.stopPropagation();
              e.stopImmediatePropagation();
              closeLiveCtxMenu();
              handleDeleteChat(chat);
            }
          }
        }
      },
      true
    );
  }

  function bindEvents() {
    startCtxMenuObserver();
    if (window._tcChatActionsBound) return;
    window._tcChatActionsBound = true;

    document.addEventListener(
      "click",
      (e) => {
        // Refresh menu labels right when 3-dots button is tapped
        if (e.target && e.target.closest && e.target.closest("#chat-more-btn")) {
          setTimeout(refreshActiveState, 0);
          return;
        }

        // Chat header dropdown actions: clear / delete / block
        const menuBtn = e.target && e.target.closest ? e.target.closest("#chat-more-menu [data-chat-action]") : null;
        if (menuBtn) {
          const act = menuBtn.getAttribute("data-chat-action");
          if (act === "clear" || act === "delete" || act === "block") {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            const chat = getActiveChat();
            if (act === "clear") handleClearChat(chat);
            else if (act === "delete") handleDeleteChat(chat);
            else if (act === "block") handleToggleBlock(chat, false);
            return;
          }
        }

        // Peer profile modal "Block User" button -> route to real backend block
        const profBlockBtn = e.target && e.target.closest ? e.target.closest('[data-up-more="block"]') : null;
        if (profBlockBtn) {
          const chat = getActiveChat();
          if (chat && isBlockableChat(chat)) {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            handleToggleBlock(chat, false);
            return;
          }
        }
      },
      true
    );

    // Override Store.deleteChat so sidebar context-menu Delete Chat uses our confirmation modal too
    const patchStoreDelete = () => {
      if (!window.Store || window.Store._tcDeletePatched) return;
      window.Store._tcDeletePatched = true;
      window.Store.deleteChat = (chatId) => {
        const c = window.Store.getChatById(String(chatId));
        if (c) handleDeleteChat(c);
      };
    };

    // Keep blocked bar synced on active chat switch
    const wrapRenderActive = () => {
      if (window.ChatUI && typeof window.ChatUI.renderActiveChat === "function" && !window.ChatUI._tcBlockWrapped) {
        window.ChatUI._tcBlockWrapped = true;
        const orig = window.ChatUI.renderActiveChat.bind(window.ChatUI);
        window.ChatUI.renderActiveChat = function (...args) {
          const out = orig(...args);
          refreshActiveState();
          return out;
        };
      }
    };

    setTimeout(() => {
      patchStoreDelete();
      wrapRenderActive();
      refreshActiveState();
    }, 400);
    setTimeout(() => {
      patchStoreDelete();
      wrapRenderActive();
      refreshActiveState();
    }, 1500);

    window.addEventListener("tc-account-switched", () => setTimeout(refreshActiveState, 120));
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", bindEvents);
  } else {
    bindEvents();
  }

  window.TCChatActions = {
    clearChat: handleClearChat,
    deleteChat: handleDeleteChat,
    toggleBlock: handleToggleBlock,
    refreshActiveState
  };
})();
