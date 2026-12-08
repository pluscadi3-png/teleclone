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

  function showConfirmModal({ title, body, checkLabel, defaultChecked, confirmText, instantClose, onConfirm }) {
    const old = document.getElementById("tc-ca-modal-overlay");
    if (old) old.remove();

    const ov = document.createElement("div");
    ov.id = "tc-ca-modal-overlay";
    ov.className = "tc-ca-overlay";
    ov.innerHTML = `
      <div class="tc-ca-dialog" role="dialog" aria-modal="true">
        <div class="tc-ca-title">${esc(title)}</div>
        <div class="tc-ca-body">${esc(body)}</div>
        ${checkLabel ? `
          <label class="tc-ca-check">
            <input type="checkbox" id="tc-ca-for-both" ${defaultChecked ? "checked" : ""} />
            <span>${esc(checkLabel)}</span>
          </label>
        ` : ""}
        <div class="tc-ca-actions">
          <button type="button" class="tc-ca-btn cancel" id="tc-ca-cancel">Cancel</button>
          <button type="button" class="tc-ca-btn danger" id="tc-ca-ok">${esc(confirmText)}</button>
        </div>
      </div>
    `;

    const close = () => ov.remove();
    ov.addEventListener("click", (e) => { if (e.target === ov) close(); });
    ov.querySelector("#tc-ca-cancel").onclick = close;
    ov.querySelector("#tc-ca-ok").onclick = async () => {
      const cb = ov.querySelector("#tc-ca-for-both");
      const forBoth = Boolean(cb && cb.checked);
      const okBtn = ov.querySelector("#tc-ca-ok");
      if (instantClose) {
        close();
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

  function closeActiveChatUI() {
    const state = Store.getState();
    state.activeChatId = null;
    const app = document.querySelector(".app-container") || document.getElementById("app");
    if (app) app.classList.remove("mobile-chat-open");
    const activeView = document.getElementById("active-chat-view");
    const emptyState = document.getElementById("empty-chat-state");
    if (activeView) activeView.classList.add("hidden");
    if (emptyState) emptyState.classList.remove("hidden");
    syncBlockBanner();
  }

  function clearChat(chatId) {
    const chat = getChat(chatId);
    if (!chat) return;
    const canBoth = chat.type === "personal" || chat.type === "secret";
    showConfirmModal({
      title: "Clear History",
      body: `Clear all messages in "${chat.name}"?`,
      checkLabel: canBoth ? `Also clear for ${chat.name}` : "",
      confirmText: "Clear History",
      onConfirm: async (forBoth) => {
        await apiReq(`/api/chats/${chat.id}/clear`, { method: "POST", body: { forBoth } });
        chat.messages = [];
        chat.unreadCount = 0;
        chat.lastMessage = "No messages yet";
        chat.lastSender = "";
        chat.pinnedMessageId = null;
        if (window.App) window.App.renderAll();
        if (String(Store.getState().activeChatId) === String(chat.id) && window.ChatUI) {
          window.ChatUI.renderActiveChat(false);
        }
        toast(forBoth ? "Chat cleared for both" : "Chat history cleared");
      }
    });
  }

  function deleteChat(chatId) {
    const chat = getChat(chatId);
    if (!chat || chat.type === "saved") return;
    const isChOwner = chat.type === "channel" && chat.myRole === "owner";
    const canBoth = chat.type === "personal" || chat.type === "secret" || isChOwner;
    const isGroup = chat.type === "group" || chat.type === "channel";
    showConfirmModal({
      title: isChOwner ? "Delete Channel" : (isGroup ? "Leave & Delete Chat" : "Delete Chat"),
      body: isChOwner
        ? `Delete channel "${chat.name}"?`
        : (isGroup ? `Leave and remove "${chat.name}" from your chat list?` : `Delete chat with "${chat.name}"?`),
      checkLabel: isChOwner ? "Delete channel for all subscribers" : (canBoth ? `Also delete for ${chat.name}` : ""),
      confirmText: isChOwner ? "Delete Channel" : (isGroup ? "Leave Chat" : "Delete Chat"),
      onConfirm: async (forBoth) => {
        const q = forBoth ? "?forBoth=true" : "";
        await apiReq(`/api/chats/${chat.id}${q}`, { method: "DELETE" });
        const state = Store.getState();
        state.chats = (state.chats || []).filter((c) => String(c.id) !== String(chat.id));
        if (String(state.activeChatId) === String(chat.id)) {
          closeActiveChatUI();
        }
        if (window.App) window.App.renderAll();
        toast(forBoth ? "Chat deleted for both" : "Chat deleted");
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
