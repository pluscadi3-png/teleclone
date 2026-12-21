(() => {
  "use strict";
  const JWT_KEY = "teleclone_live_jwt";

  function toast(msg) {
    if (window.App && typeof window.App.showToast === "function") window.App.showToast(msg);
  }

  async function apiReq(path, options = {}) {
    const token = localStorage.getItem(JWT_KEY) || "";
    const headers = { ...(options.headers || {}) };
    if (token) headers["Authorization"] = "Bearer " + token;
    if (options.body && !headers["Content-Type"]) headers["Content-Type"] = "application/json";
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const tId = ctrl ? setTimeout(() => ctrl.abort(), options.timeoutMs || 10000) : null;
    try {
      const res = await fetch(path, {
        method: options.method || "GET",
        headers,
        body: options.body ? JSON.stringify(options.body) : undefined,
        signal: ctrl ? ctrl.signal : undefined
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.detail || "Action failed");
      return data;
    } catch (err) {
      if (err && err.name === "AbortError") throw new Error("Connection slow, please try again");
      throw err;
    } finally {
      if (tId) clearTimeout(tId);
    }
  }

  function getChat(chatId) {
    if (!window.Store) return null;
    const id = chatId || Store.getState().activeChatId;
    return id ? Store.getChatById(String(id)) : null;
  }

  function isPersonalBlockable(chat) {
    return Boolean(chat && (chat.type === "personal" || chat.type === "secret") && !chat.isBot && chat.peerUserId);
  }

  function esc(s) {
    return String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  function showConfirmModal({ title, body, checkLabel, defaultChecked, confirmText, instantClose, avatarUrl, avatarColor, initials, onConfirm }) {
    const old = document.getElementById("tc-ca-modal-overlay");
    if (old) old.remove();

    const hasAv = Boolean(avatarUrl || initials);
    const avHtml = hasAv
      ? (avatarUrl
          ? `<div class="tc-ca-avatar"><img src="${esc(avatarUrl)}" alt="" referrerpolicy="no-referrer" /></div>`
          : `<div class="tc-ca-avatar" style="background:${esc(avatarColor || "#3390ec")}">${esc(initials)}</div>`)
      : "";

    const ov = document.createElement("div");
    ov.id = "tc-ca-modal-overlay";
    ov.className = "tc-ca-overlay";
    ov.innerHTML = `
      <div class="tc-ca-dialog" role="dialog" aria-modal="true">
        <div class="tc-ca-head">
          ${avHtml}
          <div class="tc-ca-title">${esc(title)}</div>
        </div>
        <div class="tc-ca-body">${esc(body)}</div>
        ${checkLabel ? `
          <label class="tc-ca-check">
            <input type="checkbox" id="tc-ca-for-both" ${defaultChecked ? "checked" : ""} />
            <span class="tc-ca-check-box" aria-hidden="true"></span>
            <span class="tc-ca-check-lbl">${esc(checkLabel)}</span>
          </label>
        ` : ""}
        <div class="tc-ca-actions">
          <button type="button" class="tc-ca-btn cancel" id="tc-ca-cancel">Cancel</button>
          <button type="button" class="tc-ca-btn danger" id="tc-ca-ok">${esc(confirmText)}</button>
        </div>
      </div>
    `;

    const close = () => {
      ov.classList.add("tc-closing");
      setTimeout(() => ov.remove(), 120);
    };
    ov.addEventListener("click", (e) => { if (e.target === ov) close(); });
    ov.querySelector("#tc-ca-cancel").onclick = close;
    ov.querySelector("#tc-ca-ok").onclick = async () => {
      const cb = ov.querySelector("#tc-ca-for-both");
      const forBoth = Boolean(cb && cb.checked);
      const okBtn = ov.querySelector("#tc-ca-ok");
      if (instantClose) {
        ov.remove();
        try { await onConfirm(forBoth); } catch (err) { toast((err && err.message) || "Action failed"); }
        return;
      }
      okBtn.disabled = true;
      try {
        await onConfirm(forBoth);
        close();
      } catch (err) {
        okBtn.disabled = false;
        toast((err && err.message) || "Action failed");
      }
    };
    document.body.appendChild(ov);
  }
  window.TCConfirmModal = showConfirmModal;

  /* === TC_SMOOTH_CLEAR_UNDO_V148 === */
  const _pendingClearJobs = new Map();
  const _pendingDeleteJobs = new Map();
  window._tcPendingClearChats = window._tcPendingClearChats || new Set();

  function showUndoBar(label, seconds, onUndo, onExpire) {
    const prev = document.getElementById("tc-undo-toast");
    if (prev) {
      if (typeof prev._forceCommit === "function") prev._forceCommit();
      prev.remove();
    }

    let remaining = seconds;
    let settled = false;
    const el = document.createElement("div");
    el.id = "tc-undo-toast";
    el.className = "tc-undo-toast";
    el.innerHTML = `
      <div class="tc-undo-ring-wrap">
        <svg class="tc-undo-svg" viewBox="0 0 28 28" width="26" height="26">
          <circle class="tc-undo-track" cx="14" cy="14" r="11"></circle>
          <circle class="tc-undo-prog" cx="14" cy="14" r="11" style="animation-duration:${seconds}s"></circle>
        </svg>
        <span class="tc-undo-sec">${remaining}</span>
      </div>
      <span class="tc-undo-text">${esc(label)}</span>
      <button type="button" class="tc-undo-btn">Undo</button>
    `;

    const dismiss = () => {
      el.classList.remove("show");
      setTimeout(() => { if (el.parentNode) el.remove(); }, 180);
    };

    const tickTimer = setInterval(() => {
      remaining -= 1;
      const sEl = el.querySelector(".tc-undo-sec");
      if (sEl && remaining >= 0) sEl.textContent = String(remaining);
    }, 1000);

    const finishCommit = () => {
      if (settled) return;
      settled = true;
      clearInterval(tickTimer);
      clearTimeout(expireTimer);
      el._forceCommit = null;
      dismiss();
      if (typeof onExpire === "function") onExpire();
    };

    const expireTimer = setTimeout(finishCommit, seconds * 1000);
    el._forceCommit = finishCommit;

    el.querySelector(".tc-undo-btn").onclick = () => {
      if (settled) return;
      settled = true;
      clearInterval(tickTimer);
      clearTimeout(expireTimer);
      el._forceCommit = null;
      dismiss();
      if (typeof onUndo === "function") onUndo();
    };

    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add("show"));
    return { flush: finishCommit };
  }

  function flushAllPendingActions(useKeepalive = false) {
    for (const [cid, job] of Array.from(_pendingClearJobs.entries())) {
      job.commit(useKeepalive);
    }
    for (const [cid, job] of Array.from(_pendingDeleteJobs.entries())) {
      job.commit(useKeepalive);
    }
  }

  window.addEventListener("pagehide", () => flushAllPendingActions(true));

  document.addEventListener("focusin", (e) => {
    const t = e.target;
    if (!t || (t.id !== "msg-input" && t.id !== "message-input")) return;
    const aid = window.Store && Store.getState ? String(Store.getState().activeChatId || "") : "";
    if (aid && _pendingClearJobs.has(aid)) {
      _pendingClearJobs.get(aid).commit(false);
    }
  });

  function closeActiveChatUI() {
    const state = Store.getState();
    state.activeChatId = null;
    const app = document.querySelector(".app-container") || document.getElementById("app");
    if (app) app.classList.remove("mobile-chat-open");
    const activeView = document.getElementById("active-chat-shell") || document.getElementById("active-chat-view");
    const emptyState = document.getElementById("chat-empty-state") || document.getElementById("empty-chat-state");
    if (activeView) activeView.classList.add("hidden");
    if (emptyState) emptyState.classList.remove("hidden");
    syncBlockBanner();
  }

  function clearChat(chatId) {
    const chat = getChat(chatId);
    if (!chat) return;
    const cid = String(chat.id);
    const canBoth = chat.type === "personal" || chat.type === "secret";

    showConfirmModal({
      title: "Clear History",
      avatarUrl: chat.avatarUrl,
      avatarColor: chat.avatarColor || chat.color,
      initials: chat.initials || String(chat.name || "?").trim()[0].toUpperCase(),
      body: `Are you sure you want to clear all message history with ${chat.name}?`,
      checkLabel: canBoth ? `Also clear for ${chat.name}` : "",
      confirmText: "Clear History",
      instantClose: true,
      onConfirm: (forBoth) => {
        if (_pendingClearJobs.has(cid)) {
          _pendingClearJobs.get(cid).commit(false);
        }

        const snapshot = {
          messages: Array.isArray(chat.messages) ? chat.messages.slice() : [],
          unreadCount: chat.unreadCount || 0,
          lastMessage: chat.lastMessage || "",
          lastSender: chat.lastSender || "",
          lastTime: chat.lastTime || "",
          pinnedMessageId: chat.pinnedMessageId || null,
          _hasMore: chat._hasMore,
          _messagesLoaded: chat._messagesLoaded
        };

        const applyClearedState = () => {
          chat.messages = [];
          chat.unreadCount = 0;
          chat.lastMessage = "No messages yet";
          chat.lastSender = "";
          chat.pinnedMessageId = null;
          chat._messagesLoaded = true;
          chat._messagesLoadFailed = false;
          chat._hasMore = false;
          if (window.App) window.App.renderAll();
          if (String(Store.getState().activeChatId) === cid && window.ChatUI) {
            window.ChatUI.renderActiveChat(false);
          }
        };

        const restoreSnapshot = () => {
          const live = getChat(cid) || chat;
          live.messages = snapshot.messages;
          live.unreadCount = snapshot.unreadCount;
          live.lastMessage = snapshot.lastMessage;
          live.lastSender = snapshot.lastSender;
          live.lastTime = snapshot.lastTime;
          live.pinnedMessageId = snapshot.pinnedMessageId;
          live._hasMore = snapshot._hasMore;
          live._messagesLoaded = snapshot._messagesLoaded;
          if (window.App) window.App.renderAll();
          if (String(Store.getState().activeChatId) === cid && window.ChatUI) {
            window.ChatUI.renderActiveChat(false);
          }
        };

        window._tcPendingClearChats.add(cid);

        // Smooth GPU fade-out of visible messages before rendering empty state
        const isActive = String(Store.getState().activeChatId) === cid;
        const msgBox = isActive ? document.getElementById("messages-container") : null;
        const visibleNodes = msgBox ? Array.from(msgBox.querySelectorAll(":scope > .msg-row, :scope > .date-divider")) : [];
        if (visibleNodes.length > 0) {
          msgBox.classList.add("tc-clearing-chat");
          setTimeout(() => {
            msgBox.classList.remove("tc-clearing-chat");
            if (_pendingClearJobs.has(cid)) applyClearedState();
          }, 165);
        } else {
          applyClearedState();
        }

        let committed = false;
        const commitToServer = (useKeepalive = false) => {
          if (committed) return;
          committed = true;
          _pendingClearJobs.delete(cid);
          const token = localStorage.getItem(JWT_KEY) || "";
          if (useKeepalive) {
            try {
              fetch(`/api/chats/${cid}/clear`, {
                method: "POST",
                keepalive: true,
                headers: {
                  "Content-Type": "application/json",
                  ...(token ? { Authorization: "Bearer " + token } : {})
                },
                body: JSON.stringify({ forBoth })
              }).catch(() => {});
            } catch (_) {}
            window._tcPendingClearChats.delete(cid);
            return;
          }
          apiReq(`/api/chats/${cid}/clear`, { method: "POST", body: { forBoth }, timeoutMs: 12000 })
            .then(() => {
              window._tcPendingClearChats.delete(cid);
            })
            .catch((err) => {
              window._tcPendingClearChats.delete(cid);
              restoreSnapshot();
              toast((err && err.message) || "Failed to clear chat history");
            });
        };

        const job = { commit: commitToServer };
        _pendingClearJobs.set(cid, job);

        showUndoBar(
          forBoth ? "History cleared for both" : "Chat history cleared",
          4,
          () => {
            if (committed) return;
            committed = true;
            _pendingClearJobs.delete(cid);
            window._tcPendingClearChats.delete(cid);
            if (msgBox) msgBox.classList.remove("tc-clearing-chat");
            restoreSnapshot();
          },
          () => commitToServer(false)
        );
      }
    });
  }

  function deleteChat(chatId) {
    const chat = getChat(chatId);
    if (!chat || chat.type === "saved") return;
    const cid = String(chat.id);
    const isChOwner = chat.type === "channel" && chat.myRole === "owner";
    const canBoth = chat.type === "personal" || chat.type === "secret" || isChOwner;
    const isGroup = chat.type === "group" || chat.type === "channel";

    showConfirmModal({
      title: isChOwner ? "Delete Channel" : (isGroup ? "Leave & Delete Chat" : "Delete Chat"),
      avatarUrl: chat.avatarUrl,
      avatarColor: chat.avatarColor || chat.color,
      initials: chat.initials || String(chat.name || "?").trim()[0].toUpperCase(),
      body: isChOwner
        ? `Delete channel "${chat.name}"?`
        : (isGroup ? `Leave and remove "${chat.name}" from your chat list?` : `Delete chat with "${chat.name}"?`),
      checkLabel: isChOwner ? "Delete channel for all subscribers" : (canBoth ? `Also delete for ${chat.name}` : ""),
      confirmText: isChOwner ? "Delete Channel" : (isGroup ? "Leave Chat" : "Delete Chat"),
      instantClose: true,
      onConfirm: (forBoth) => {
        if (_pendingClearJobs.has(cid)) {
          _pendingClearJobs.delete(cid);
          window._tcPendingClearChats.delete(cid);
        }
        const state = Store.getState();
        const prevIdx = (state.chats || []).findIndex((c) => String(c.id) === cid);
        const removedChat = prevIdx >= 0 ? state.chats[prevIdx] : chat;
        const wasActive = String(state.activeChatId) === cid;

        // 0ms optimistic removal
        state.chats = (state.chats || []).filter((c) => String(c.id) !== cid);
        if (wasActive) closeActiveChatUI();
        if (window.App) window.App.renderAll();

        const restoreDeleted = () => {
          const st = Store.getState();
          if (!st.chats.some((c) => String(c.id) === cid)) {
            const idx = Math.max(0, Math.min(prevIdx >= 0 ? prevIdx : 0, st.chats.length));
            st.chats.splice(idx, 0, removedChat);
          }
          if (window.App) window.App.renderAll();
        };

        let committed = false;
        const commitDelete = (useKeepalive = false) => {
          if (committed) return;
          committed = true;
          _pendingDeleteJobs.delete(cid);
          const q = forBoth ? "?forBoth=true" : "";
          const token = localStorage.getItem(JWT_KEY) || "";
          if (useKeepalive) {
            try {
              fetch(`/api/chats/${cid}${q}`, {
                method: "DELETE",
                keepalive: true,
                headers: token ? { Authorization: "Bearer " + token } : {}
              }).catch(() => {});
            } catch (_) {}
            return;
          }
          apiReq(`/api/chats/${cid}${q}`, { method: "DELETE", timeoutMs: 12000 })
            .catch((err) => {
              restoreDeleted();
              toast((err && err.message) || "Failed to delete chat");
            });
        };

        _pendingDeleteJobs.set(cid, { commit: commitDelete });

        showUndoBar(
          forBoth ? "Chat deleted for both" : "Chat deleted",
          4,
          () => {
            if (committed) return;
            committed = true;
            _pendingDeleteJobs.delete(cid);
            restoreDeleted();
          },
          () => commitDelete(false)
        );
      }
    });
  }

  const _blockBusyPeers = new Set();

  function applyBlockStateUI(chat, blocked) {
    const isBlk = Boolean(blocked);
    const peerId = chat && chat.peerUserId ? String(chat.peerUserId) : "";
    const allChats = (window.Store && Store.getState && Store.getState().chats) || [];
    const targets = peerId
      ? allChats.filter((c) => String(c.peerUserId || "") === peerId)
      : (chat ? [chat] : []);
    if (chat && !targets.includes(chat)) targets.push(chat);

    const activeId = window.Store && Store.getState ? String(Store.getState().activeChatId || "") : "";
    targets.forEach((c) => {
      c.blockedByMe = isBlk;
      if (isBlk) {
        c.online = false;
        c.statusText = "blocked";
      } else if (!c.blockedMe) {
        c.statusText = "last seen recently";
      }
      if (activeId && String(c.id) === activeId) {
        const stEl = document.getElementById("preview-chat-status");
        if (stEl) stEl.textContent = c.statusText;
      }
    });
    syncBlockBanner();
  }

  function setPeerBlockedState(peerUserId, blocked) {
    const pid = String(peerUserId || "");
    if (!pid) return;
    const allChats = (window.Store && Store.getState && Store.getState().chats) || [];
    const match = allChats.find((c) => String(c.peerUserId || "") === pid);
    if (match) {
      applyBlockStateUI(match, Boolean(blocked));
    } else {
      syncBlockBanner();
    }
  }

  async function toggleBlock(chatId, skipConfirm = false) {
    const chat = getChat(chatId);
    if (!isPersonalBlockable(chat)) return false;
    const peerKey = String(chat.peerUserId);
    if (_blockBusyPeers.has(peerKey)) return Boolean(chat.blockedByMe);

    const doToggle = () => {
      const prevBlocked = Boolean(chat.blockedByMe);
      const nextBlocked = !prevBlocked;
      const method = nextBlocked ? "POST" : "DELETE";

      // 0ms instant optimistic UI update -> zero hang
      _blockBusyPeers.add(peerKey);
      applyBlockStateUI(chat, nextBlocked);
      toast(nextBlocked ? `${chat.name} blocked` : `${chat.name} unblocked`);

      apiReq(`/api/users/${chat.peerUserId}/block`, { method, timeoutMs: 9000 })
        .catch((err) => {
          applyBlockStateUI(chat, prevBlocked);
          toast((err && err.message) || "Block action failed");
        })
        .finally(() => {
          _blockBusyPeers.delete(peerKey);
        });

      return nextBlocked;
    };

    if (!chat.blockedByMe && !skipConfirm) {
      return new Promise((resolve) => {
        showConfirmModal({
          title: "Block User",
          body: `Block ${chat.name}? They will not be able to send you messages.`,
          confirmText: "Block User",
          instantClose: true,
          onConfirm: () => resolve(doToggle())
        });
      });
    }
    return doToggle();
  }

  function syncBlockBanner() {
    const composer = document.getElementById("chat-composer");
    if (!composer || !composer.parentNode) return;

    const chat = getChat();
    const blockedByMe = Boolean(chat && chat.blockedByMe);
    const blockedMe = Boolean(chat && !blockedByMe && chat.blockedMe);
    const shouldShow = blockedByMe || blockedMe;

    document.body.classList.toggle("tc-chat-blocked", shouldShow);
    let bar = document.getElementById("tc-block-banner");
    if (!shouldShow) {
      if (bar) {
        bar.classList.add("hidden");
        bar.style.setProperty("display", "none", "important");
      }
      const ro = window.TCChannelPro && window.TCChannelPro.isChannelReadOnly(chat);
      if (!ro) {
        composer.classList.remove("hidden");
        composer.style.removeProperty("display");
      }
      delete composer.dataset.tcBlockHidden;
      return;
    }

    if (!bar) {
      bar = document.createElement("div");
      bar.id = "tc-block-banner";
      bar.className = "tc-block-banner";
      composer.parentNode.insertBefore(bar, composer);
    }

    bar.classList.remove("hidden");
    bar.style.removeProperty("display");
    composer.classList.add("hidden");
    composer.style.setProperty("display", "none", "important");
    composer.dataset.tcBlockHidden = "1";

    if (blockedByMe) {
      bar.innerHTML = `
        <span class="tc-block-text">&#128683; You blocked ${esc(chat.name)}</span>
        <button type="button" class="tc-unblock-btn" id="tc-unblock-now-btn">Unblock</button>
      `;
      bar.querySelector("#tc-unblock-now-btn").onclick = () => toggleBlock(chat.id, true);
    } else {
      bar.innerHTML = `<span class="tc-block-text">&#128683; You cannot send messages to this user</span>`;
    }
  }

  function hookOpenChat() {
    if (window.App && typeof window.App.openChat === "function" && !window.App._tcCaOpenWrapped) {
      window.App._tcCaOpenWrapped = true;
      const orig = window.App.openChat.bind(window.App);
      window.App.openChat = function (...args) {
        const res = orig(...args);
        setTimeout(syncBlockBanner,
    setPeerBlockedState, 0);
        return res;
      };
    }
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", () => { hookOpenChat(); syncBlockBanner(); });
  } else {
    hookOpenChat();
    syncBlockBanner();
  }
  setTimeout(hookOpenChat, 500);

  window.TCChatActions = {
    clearChat,
    deleteChat,
    toggleBlock,
    syncBlockBanner,
    closeActiveChatUI,
    isPersonalBlockable
  };
})();
