/* TeleClone Self-Destructing Protected Media Viewer (View-Triggered Timer + Anti-Download) */
(function () {
  "use strict";

  let activeViewerState = null;

  function getToken() {
    const keys = ["teleclone_live_jwt", "teleclone_jwt", "teleclone_token", "token", "jwt"];
    for (let i = 0; i < keys.length; i++) {
      const v = localStorage.getItem(keys[i]);
      if (v && v.trim()) return v.trim();
    }
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        const v = localStorage.getItem(k) || "";
        if (/^eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(v.trim())) {
          return v.trim();
        }
      }
    } catch (_) {}
    return "";
  }

  function showToast(msg) {
    if (window.App && typeof window.App.showToast === "function") {
      window.App.showToast(msg);
    }
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.ceil(sec));
    if (s < 60) return s + "s";
    if (s < 3600) return Math.floor(s / 60) + "m " + (s % 60) + "s";
    return Math.floor(s / 3600) + "h " + Math.floor((s % 3600) / 60) + "m";
  }

  function findChatAndMsg(chatId, msgId) {
    if (!window.Store || typeof window.Store.getChatById !== "function") return { chat: null, msg: null };
    const chat = window.Store.getChatById(String(chatId));
    if (!chat || !Array.isArray(chat.messages)) return { chat, msg: null };
    const msg = chat.messages.find((m) => String(m.id) === String(msgId)) || null;
    return { chat, msg };
  }

  function removeExpiredFromStore(chatId, msgId) {
    const { chat } = findChatAndMsg(chatId, msgId);
    if (chat && Array.isArray(chat.messages)) {
      chat.messages = chat.messages.filter((m) => String(m.id) !== String(msgId));
      if (window.ChatUI && window.Store && String(window.Store.getState().activeChatId) === String(chatId)) {
        window.ChatUI.renderActiveChat(true);
      }
      if (window.App && typeof window.App.renderAll === "function") {
        window.App.renderAll();
      }
    }
  }

  function closeProtectedViewer(reasonToast) {
    if (!activeViewerState) return;
    const st = activeViewerState;
    activeViewerState = null;

    if (st.timerId) clearInterval(st.timerId);
    if (st.onKeyDown) document.removeEventListener("keydown", st.onKeyDown, true);
    if (st.onResize) window.removeEventListener("resize", st.onResize);

    if (st.videoEl) {
      try {
        st.videoEl.pause();
        st.videoEl.removeAttribute("src");
        st.videoEl.load();
      } catch (_) {}
    }
    if (st.blobUrl) {
      try { URL.revokeObjectURL(st.blobUrl); } catch (_) {}
    }
    if (st.overlay && st.overlay.parentNode) {
      st.overlay.remove();
    }
    if (reasonToast) showToast(reasonToast);
  }

  async function triggerServerViewTimer(chatId, msgId) {
    const token = getToken();
    if (!token) return { ok: false, expired: false };
    try {
      const res = await fetch(
        `/api/chats/${encodeURIComponent(chatId)}/messages/${encodeURIComponent(msgId)}/view-timed`,
        {
          method: "POST",
          headers: { Authorization: "Bearer " + token }
        }
      );
      if (res.status === 404) {
        return { ok: false, expired: true };
      }
      const data = await res.json().catch(() => ({}));
      return { ok: res.ok && Boolean(data.ok), expired: false, data };
    } catch (_) {
      return { ok: false, expired: false };
    }
  }

  function renderImageToCanvas(canvas, img) {
    const parent = canvas.parentElement;
    if (!parent || !img.naturalWidth || !img.naturalHeight) return;
    const rect = parent.getBoundingClientRect();
    const maxW = Math.max(160, rect.width - 20);
    const maxH = Math.max(160, rect.height - 20);
    const scale = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight, 1);
    const dispW = Math.max(80, Math.round(img.naturalWidth * scale));
    const dispH = Math.max(80, Math.round(img.naturalHeight * scale));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(dispW * dpr);
    canvas.height = Math.round(dispH * dpr);
    canvas.style.width = dispW + "px";
    canvas.style.height = dispH + "px";

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  }

  async function openProtectedViewer(opts) {
    closeProtectedViewer();

    const { chatId, msgId, mediaType, src, sender } = opts;
    let ttlSeconds = Number(opts.ttlSeconds || 0);
    let expiresAt = Number(opts.expiresAt || 0);

    const { chat, msg } = findChatAndMsg(chatId, msgId);
    const isSavedChat = Boolean(chat && chat.type === "saved");
    if (msg) {
      if (msg.ttlSeconds) ttlSeconds = Number(msg.ttlSeconds);
      if (msg.expiresAt) expiresAt = Number(msg.expiresAt);
    }

    if (expiresAt && Date.now() >= expiresAt) {
      removeExpiredFromStore(chatId, msgId);
      showToast("This self-destruct media has expired");
      return;
    }

    // Start countdown on backend ONLY when recipient opens it (or in Saved Messages)
    if (!expiresAt && ttlSeconds > 0 && (sender === "them" || isSavedChat)) {
      const viewRes = await triggerServerViewTimer(chatId, msgId);
      if (viewRes.expired) {
        removeExpiredFromStore(chatId, msgId);
        showToast("This self-destruct media has expired");
        return;
      }
      if (viewRes.ok && viewRes.data && viewRes.data.expiresAt) {
        expiresAt = Number(viewRes.data.expiresAt);
        if (msg) {
          msg.expiresAt = expiresAt;
          if (window.ChatUI && window.Store && String(window.Store.getState().activeChatId) === String(chatId)) {
            window.ChatUI.renderActiveChat(true);
          }
        }
      } else {
        // Fallback local timer if network is slow
        expiresAt = Date.now() + ttlSeconds * 1000;
        if (msg) msg.expiresAt = expiresAt;
      }
    }

    // Pause any playing audio/video in chat
    document.querySelectorAll("audio, video").forEach((m) => {
      try { if (!m.paused) m.pause(); } catch (_) {}
    });

    const isVideo =
      mediaType === "video" ||
      /\.(mp4|mov|m4v|mkv|3gp|avi|ogv)(\?.*)?$/i.test(String(src || ""));

    const overlay = document.createElement("div");
    overlay.id = "tcProtectedMediaViewer";
    overlay.className = "tc-pm-overlay";

    overlay.innerHTML = `
      <div class="tc-pm-topbar">
        <div class="tc-pm-left">
          <span class="tc-pm-lock">&#128274;</span>
          <span class="tc-pm-label">Protected ${isVideo ? "Video" : "Photo"}</span>
        </div>
        <div class="tc-pm-timer" id="tcPmTimer">...</div>
        <button type="button" class="tc-pm-close close-btn" id="tcPmClose" aria-label="Close">&times;</button>
      </div>
      <div class="tc-pm-stage" id="tcPmStage">
        <div class="tc-pm-loader" id="tcPmLoader"><div class="tc-pm-spin"></div></div>
        ${
          isVideo
            ? `
              <div class="tc-pm-vid-wrap hidden" id="tcPmVidWrap">
                <video id="tcPmVideo" class="tc-pm-video" playsinline webkit-playsinline controlsList="nodownload noplaybackrate" disablePictureInPicture></video>
                <div class="tc-pm-vid-shield" id="tcPmVidShield"></div>
                <div class="tc-pm-vid-controls">
                  <button type="button" class="tc-pm-ctrl-btn" id="tcPmPlayBtn">&#9646;&#9646;</button>
                  <input type="range" class="tc-pm-seek" id="tcPmSeek" min="0" max="100" value="0" step="0.1" />
                  <button type="button" class="tc-pm-ctrl-btn" id="tcPmMuteBtn">&#128266;</button>
                </div>
              </div>
            `
            : `
              <div class="tc-pm-canvas-wrap hidden" id="tcPmCanvasWrap">
                <canvas id="tcPmCanvas" class="tc-pm-canvas"></canvas>
                <div class="tc-pm-shield"></div>
              </div>
            `
        }
      </div>
      <div class="tc-pm-footer">Self-destructing media &bull; Saving &amp; downloading disabled</div>
    `;

    // Block contextmenu, drag, copy, save shortcuts
    const blockEvent = (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      return false;
    };
    overlay.addEventListener("contextmenu", blockEvent, true);
    overlay.addEventListener("dragstart", blockEvent, true);

    const onKeyDown = (ev) => {
      if (ev.key === "Escape") {
        ev.preventDefault();
        closeProtectedViewer();
        return;
      }
      if ((ev.ctrlKey || ev.metaKey) && ["s", "p", "u", "c"].includes(String(ev.key || "").toLowerCase())) {
        ev.preventDefault();
        ev.stopPropagation();
      }
    };
    document.addEventListener("keydown", onKeyDown, true);

    overlay.querySelector("#tcPmClose").addEventListener("click", () => closeProtectedViewer());
    overlay.querySelector("#tcPmStage").addEventListener("click", (e) => {
      if (e.target.id === "tcPmStage") closeProtectedViewer();
    });

    document.body.appendChild(overlay);

    const timerEl = overlay.querySelector("#tcPmTimer");
    const loaderEl = overlay.querySelector("#tcPmLoader");

    const state = {
      chatId: String(chatId),
      msgId: String(msgId),
      overlay,
      onKeyDown,
      onResize: null,
      timerId: null,
      videoEl: null,
      blobUrl: ""
    };
    activeViewerState = state;

    function updateTimerUI() {
      if (!activeViewerState || activeViewerState !== state) return;
      if (expiresAt > 0) {
        const msLeft = expiresAt - Date.now();
        if (msLeft <= 0) {
          removeExpiredFromStore(chatId, msgId);
          closeProtectedViewer("Self-destruct media expired");
          return;
        }
        const secLeft = Math.ceil(msLeft / 1000);
        timerEl.textContent = "\u23F1\uFE0F " + formatSec(secLeft);
        timerEl.classList.toggle("urgent", secLeft <= 5);
      } else if (ttlSeconds > 0) {
        timerEl.textContent = "\u23F1\uFE0F " + formatSec(ttlSeconds) + " (unopened)";
        timerEl.classList.remove("urgent");
      } else {
        timerEl.textContent = "Protected";
      }
    }

    updateTimerUI();
    state.timerId = setInterval(updateTimerUI, 250);

    if (!isVideo) {
      // Render photo onto <canvas> (no <img> tag under pointer -> long-press Save Image impossible)
      try {
        const resp = await fetch(src, { cache: "no-store" });
        if (!resp.ok) throw new Error("Load failed");
        const blob = await resp.blob();
        const tmpUrl = URL.createObjectURL(blob);
        const img = new Image();
        img.onload = () => {
          try { URL.revokeObjectURL(tmpUrl); } catch (_) {}
          if (activeViewerState !== state) return;
          const wrap = overlay.querySelector("#tcPmCanvasWrap");
          const canvas = overlay.querySelector("#tcPmCanvas");
          if (loaderEl) loaderEl.classList.add("hidden");
          if (wrap) wrap.classList.remove("hidden");
          renderImageToCanvas(canvas, img);
          state.onResize = () => renderImageToCanvas(canvas, img);
          window.addEventListener("resize", state.onResize);
        };
        img.onerror = () => {
          try { URL.revokeObjectURL(tmpUrl); } catch (_) {}
          closeProtectedViewer("Could not load photo");
        };
        img.src = tmpUrl;
      } catch (_) {
        closeProtectedViewer("Media unavailable or expired");
      }
    } else {
      // Protected custom video player (no native download menu, blocked contextmenu)
      const vidWrap = overlay.querySelector("#tcPmVidWrap");
      const vid = overlay.querySelector("#tcPmVideo");
      const shield = overlay.querySelector("#tcPmVidShield");
      const playBtn = overlay.querySelector("#tcPmPlayBtn");
      const seekInp = overlay.querySelector("#tcPmSeek");
      const muteBtn = overlay.querySelector("#tcPmMuteBtn");
      state.videoEl = vid;

      const togglePlay = () => {
        if (vid.paused) {
          const p = vid.play();
          if (p && p.catch) p.catch(() => {});
        } else {
          vid.pause();
        }
      };

      shield.addEventListener("click", (e) => {
        e.stopPropagation();
        togglePlay();
      });
      playBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        togglePlay();
      });
      muteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        vid.muted = !vid.muted;
        muteBtn.innerHTML = vid.muted ? "&#128263;" : "&#128266;";
      });
      seekInp.addEventListener("input", () => {
        if (isFinite(vid.duration) && vid.duration > 0) {
          vid.currentTime = (Number(seekInp.value) / 100) * vid.duration;
        }
      });

      vid.addEventListener("play", () => { playBtn.innerHTML = "&#9646;&#9646;"; });
      vid.addEventListener("pause", () => { playBtn.innerHTML = "&#9654;"; });
      vid.addEventListener("timeupdate", () => {
        if (isFinite(vid.duration) && vid.duration > 0) {
          seekInp.value = String((vid.currentTime / vid.duration) * 100);
        }
      });
      vid.addEventListener("loadeddata", () => {
        if (loaderEl) loaderEl.classList.add("hidden");
        if (vidWrap) vidWrap.classList.remove("hidden");
      });
      vid.addEventListener("error", () => {
        closeProtectedViewer("Video unavailable or expired");
      });

      vid.src = src;
      vid.load();
      const p = vid.play();
      if (p && p.catch) {
        p.catch(() => {
          if (loaderEl) loaderEl.classList.add("hidden");
          if (vidWrap) vidWrap.classList.remove("hidden");
          playBtn.innerHTML = "&#9654;";
        });
      }
    }
  }

  // Capture-phase click interceptor for blurred timed media bubbles
  document.addEventListener(
    "click",
    (e) => {
      const wrap = e.target.closest('.msg-media-wrap[data-protected="1"]');
      if (!wrap) return;
      if (document.body.classList.contains("tc-select-mode")) return;
      if (wrap.classList.contains("is-uploading")) return;

      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();

      const msgRow = wrap.closest("[data-msg-id]");
      const msgId = wrap.dataset.msgId || (msgRow ? msgRow.dataset.msgId : "");
      const chatId =
        wrap.dataset.chatId ||
        (window.Store && window.Store.getState ? window.Store.getState().activeChatId : "");

      openProtectedViewer({
        chatId,
        msgId,
        mediaType: wrap.dataset.mediaType || "photo",
        src: wrap.dataset.mediaSrc || "",
        ttlSeconds: Number(wrap.dataset.ttlSec || 0),
        expiresAt: Number(wrap.dataset.expiresAt || 0),
        sender: wrap.dataset.sender || "them"
      });
    },
    true
  );

  // Prevent long-press / right-click save on blurred timed media inside chat
  document.addEventListener(
    "contextmenu",
    (e) => {
      if (e.target.closest('.msg-media-wrap[data-protected="1"]')) {
        e.preventDefault();
      }
    },
    true
  );

  // Close viewer immediately if backend deletes the expired message via WebSocket
  window.addEventListener("tc:msg_deleted", (ev) => {
    const d = ev && ev.detail ? ev.detail : null;
    if (!d || !activeViewerState) return;
    if (String(d.msgId) === activeViewerState.msgId) {
      closeProtectedViewer("Self-destruct media expired");
    }
  });

  window.TCProtectedMedia = { open: openProtectedViewer, close: closeProtectedViewer };
})();
