/* TeleClone Smooth Self-Destructing Protected Media Viewer (v52) */
(function () {
  "use strict";

  let activeViewerState = null;
  const RING_CIRC = 2 * Math.PI * 11; // r=11 -> ~69.115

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

  function formatVideoTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ":" + (s < 10 ? "0" + s : s);
  }

  function findChatAndMsg(chatId, msgId) {
    if (!window.Store || typeof window.Store.getChatById !== "function") return { chat: null, msg: null };
    const chat = window.Store.getChatById(String(chatId));
    if (!chat || !Array.isArray(chat.messages)) return { chat, msg: null };
    const msg = chat.messages.find((m) => String(m.id) === String(msgId)) || null;
    return { chat, msg };
  }

  function updateBubbleExpiryInPlace(msgId, expiresAt) {
    const wrap = document.querySelector(`.msg-media-wrap[data-msg-id="${String(msgId).replace(/"/g, '\\"')}"]`);
    if (wrap && expiresAt) {
      wrap.setAttribute("data-expires-at", String(expiresAt));
    }
  }

  function removeExpiredFromStore(chatId, msgId) {
    const row = document.querySelector(`.msg-row[data-msg-id="${String(msgId).replace(/"/g, '\\"')}"]`);
    const doRemove = () => {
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
    };

    if (row && !row.classList.contains("tc-msg-vanishing")) {
      row.classList.add("tc-msg-vanishing");
      setTimeout(doRemove, 260);
    } else {
      doRemove();
    }
  }

  function closeProtectedViewer(reasonToast, vanish) {
    if (!activeViewerState) return;
    const st = activeViewerState;
    activeViewerState = null;

    if (st.rafId) cancelAnimationFrame(st.rafId);
    if (st.onKeyDown) document.removeEventListener("keydown", st.onKeyDown, true);
    if (st.onResize) window.removeEventListener("resize", st.onResize);

    if (st.videoEl) {
      try {
        st.videoEl.pause();
        st.videoEl.removeAttribute("src");
        st.videoEl.load();
      } catch (_) {}
    }

    const overlay = st.overlay;
    if (overlay && overlay.parentNode) {
      overlay.classList.remove("is-open");
      overlay.classList.add(vanish ? "is-vanishing" : "is-closing");
      setTimeout(() => {
        if (overlay.parentNode) overlay.remove();
      }, vanish ? 280 : 190);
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
      if (res.status === 404) return { ok: false, expired: true };
      const data = await res.json().catch(() => ({}));
      return { ok: res.ok && Boolean(data.ok), expired: false, data };
    } catch (_) {
      return { ok: false, expired: false };
    }
  }

  function renderImageToCanvas(canvas, img) {
    const parent = canvas.closest(".tc-pm-stage");
    if (!parent || !img.naturalWidth || !img.naturalHeight) return false;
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
    return true;
  }

  function openProtectedViewer(opts) {
    if (activeViewerState) closeProtectedViewer(null, false);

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

    // Grab already-loaded bubble image BEFORE opening so photo renders in 0ms
    const safeMid = String(msgId || "").replace(/"/g, '\\"');
    const cachedBubbleImg = safeMid
      ? document.querySelector(`.msg-media-wrap[data-msg-id="${safeMid}"] .msg-media-img`)
      : null;

    // Optimistic local start ONLY for recipient or Saved Messages; server syncs exact timestamp in parallel
    const shouldStartNow = !expiresAt && ttlSeconds > 0 && (sender !== "me" || isSavedChat);
    if (shouldStartNow) {
      expiresAt = Date.now() + ttlSeconds * 1000;
      if (msg) msg.expiresAt = expiresAt;
      updateBubbleExpiryInPlace(msgId, expiresAt);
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
          <span class="tc-pm-lock-svg" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
          </span>
          <span class="tc-pm-label">Protected ${isVideo ? "Video" : "Photo"}</span>
        </div>
        <div class="tc-pm-timer-pill" id="tcPmTimerPill">
          <svg class="tc-pm-ring" viewBox="0 0 26 26" width="20" height="20">
            <circle class="tc-pm-ring-bg" cx="13" cy="13" r="11"></circle>
            <circle class="tc-pm-ring-fg" id="tcPmRingFg" cx="13" cy="13" r="11" stroke-dasharray="${RING_CIRC.toFixed(2)}" stroke-dashoffset="0"></circle>
          </svg>
          <span id="tcPmTimer">...</span>
        </div>
        <button type="button" class="tc-pm-close close-btn" id="tcPmClose" aria-label="Close">&times;</button>
      </div>
      <div class="tc-pm-stage" id="tcPmStage">
        <div class="tc-pm-loader" id="tcPmLoader"><div class="tc-pm-spin"></div></div>
        ${
          isVideo
            ? `
              <div class="tc-pm-vid-wrap hidden" id="tcPmVidWrap">
                <video id="tcPmVideo" class="tc-pm-video" playsinline webkit-playsinline preload="auto" controlsList="nodownload noplaybackrate" disablePictureInPicture></video>
                <div class="tc-pm-vid-shield" id="tcPmVidShield">
                  <div class="tc-pm-vid-pulse" id="tcPmVidPulse">&#9654;</div>
                </div>
                <div class="tc-pm-vid-controls">
                  <button type="button" class="tc-pm-ctrl-btn" id="tcPmPlayBtn">&#9646;&#9646;</button>
                  <span class="tc-pm-time" id="tcPmCurTime">0:00</span>
                  <input type="range" class="tc-pm-seek" id="tcPmSeek" min="0" max="100" value="0" step="0.1" />
                  <span class="tc-pm-time" id="tcPmDurTime">0:00</span>
                  <button type="button" class="tc-pm-ctrl-btn" id="tcPmMuteBtn">&#128266;</button>
                </div>
              </div>
            `
            : `
              <div class="tc-pm-canvas-wrap hidden" id="tcPmCanvasWrap">
                <canvas id="tcPmCanvas" class="tc-pm-canvas"></canvas>
                <div class="tc-pm-shield" id="tcPmImgShield"></div>
              </div>
            `
        }
      </div>
      <div class="tc-pm-footer">Self-destructing media &bull; Saving &amp; downloading disabled</div>
    `;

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
        closeProtectedViewer(null, false);
        return;
      }
      if ((ev.ctrlKey || ev.metaKey) && ["s", "p", "u", "c"].includes(String(ev.key || "").toLowerCase())) {
        ev.preventDefault();
        ev.stopPropagation();
      }
    };
    document.addEventListener("keydown", onKeyDown, true);

    const stage = overlay.querySelector("#tcPmStage");
    overlay.querySelector("#tcPmClose").addEventListener("click", () => closeProtectedViewer(null, false));
    stage.addEventListener("click", (e) => {
      if (e.target.id === "tcPmStage") closeProtectedViewer(null, false);
    });

    document.body.appendChild(overlay);
    // Trigger smooth spring-in on next frame
    requestAnimationFrame(() => overlay.classList.add("is-open"));

    const timerEl = overlay.querySelector("#tcPmTimer");
    const timerPill = overlay.querySelector("#tcPmTimerPill");
    const ringFg = overlay.querySelector("#tcPmRingFg");
    const loaderEl = overlay.querySelector("#tcPmLoader");

    let isZoomed = false;
    let totalMs = ttlSeconds > 0 ? ttlSeconds * 1000 : 0;

    const state = {
      chatId: String(chatId),
      msgId: String(msgId),
      overlay,
      onKeyDown,
      onResize: null,
      rafId: 0,
      videoEl: null
    };
    activeViewerState = state;

    // Smooth Swipe-Down-to-Close gesture
    let swipeStartY = 0;
    let swipeDy = 0;
    let swiping = false;
    stage.addEventListener(
      "touchstart",
      (e) => {
        if (isZoomed || e.touches.length !== 1) return;
        if (e.target.closest(".tc-pm-vid-controls")) return;
        swipeStartY = e.touches[0].clientY;
        swipeDy = 0;
        swiping = true;
        stage.style.transition = "none";
      },
      { passive: true }
    );
    stage.addEventListener(
      "touchmove",
      (e) => {
        if (!swiping || e.touches.length !== 1) return;
        const dy = e.touches[0].clientY - swipeStartY;
        if (dy > 6) {
          swipeDy = dy;
          const progress = Math.min(1, dy / 280);
          stage.style.transform = `translate3d(0, ${dy}px, 0) scale(${1 - progress * 0.08})`;
          overlay.style.backgroundColor = `rgba(7, 10, 16, ${Math.max(0.15, 0.98 - progress * 0.78)})`;
        }
      },
      { passive: true }
    );
    const finishSwipe = () => {
      if (!swiping) return;
      swiping = false;
      if (swipeDy > 95) {
        closeProtectedViewer(null, false);
      } else {
        stage.style.transition = "transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)";
        stage.style.transform = "";
        overlay.style.backgroundColor = "";
      }
      swipeDy = 0;
    };
    stage.addEventListener("touchend", finishSwipe, { passive: true });
    stage.addEventListener("touchcancel", finishSwipe, { passive: true });

    // Fire /view-timed in parallel so tap feels 0ms instant
    if (ttlSeconds > 0 && (!opts.expiresAt || shouldStartNow)) {
      triggerServerViewTimer(chatId, msgId).then((viewRes) => {
        if (activeViewerState !== state) return;
        if (viewRes.expired) {
          removeExpiredFromStore(chatId, msgId);
          closeProtectedViewer("Self-destruct media expired", true);
          return;
        }
        if (viewRes.ok && viewRes.data && viewRes.data.expiresAt) {
          const srvExp = Number(viewRes.data.expiresAt);
          if (srvExp > 0) {
            expiresAt = srvExp;
            if (msg) msg.expiresAt = srvExp;
            updateBubbleExpiryInPlace(msgId, srvExp);
          }
        }
      });
    }

    // Silky 60fps SVG ring + countdown loop
    let lastSecText = "";
    function tickCountdown() {
      if (activeViewerState !== state) return;
      if (!expiresAt) {
        const latest = findChatAndMsg(chatId, msgId).msg;
        if (latest && latest.expiresAt) expiresAt = Number(latest.expiresAt);
      }

      if (expiresAt > 0) {
        const msLeft = expiresAt - Date.now();
        if (msLeft <= 0) {
          removeExpiredFromStore(chatId, msgId);
          closeProtectedViewer("Self-destruct media expired", true);
          return;
        }
        if (!totalMs || msLeft > totalMs) totalMs = msLeft;
        const ratio = Math.max(0, Math.min(1, msLeft / totalMs));
        if (ringFg) {
          ringFg.style.strokeDashoffset = (RING_CIRC * (1 - ratio)).toFixed(2);
        }
        const secLeft = Math.ceil(msLeft / 1000);
        const label = formatSec(secLeft);
        if (label !== lastSecText) {
          lastSecText = label;
          timerEl.textContent = label;
          timerPill.classList.toggle("urgent", secLeft <= 5);
        }
      } else if (ttlSeconds > 0) {
        const label = formatSec(ttlSeconds) + " · Unopened";
        if (label !== lastSecText) {
          lastSecText = label;
          timerEl.textContent = label;
          timerPill.classList.remove("urgent");
        }
        if (ringFg) ringFg.style.strokeDashoffset = "0";
      } else {
        timerEl.textContent = "Protected";
      }

      state.rafId = requestAnimationFrame(tickCountdown);
    }
    state.rafId = requestAnimationFrame(tickCountdown);

    if (!isVideo) {
      const wrap = overlay.querySelector("#tcPmCanvasWrap");
      const canvas = overlay.querySelector("#tcPmCanvas");
      const imgShield = overlay.querySelector("#tcPmImgShield");

      const bindZoom = () => {
        if (!imgShield || !wrap) return;
        let lastTap = 0;
        imgShield.addEventListener("click", (e) => {
          e.stopPropagation();
          const now = Date.now();
          if (now - lastTap < 300) {
            isZoomed = !isZoomed;
            wrap.classList.toggle("is-zoomed", isZoomed);
            lastTap = 0;
          } else {
            lastTap = now;
          }
        });
      };
      bindZoom();

      const mountPhoto = (img) => {
        if (activeViewerState !== state) return;
        if (loaderEl) loaderEl.classList.add("hidden");
        if (wrap) {
          wrap.classList.remove("hidden");
          requestAnimationFrame(() => wrap.classList.add("is-ready"));
        }
        renderImageToCanvas(canvas, img);
        state.onResize = () => renderImageToCanvas(canvas, img);
        window.addEventListener("resize", state.onResize);
      };

      // Instant path: draw directly from already-loaded chat bubble image (0ms, zero extra download)
      let drewFast = false;
      if (cachedBubbleImg && cachedBubbleImg.complete && cachedBubbleImg.naturalWidth > 0) {
        try {
          if (wrap) wrap.classList.remove("hidden");
          if (renderImageToCanvas(canvas, cachedBubbleImg)) {
            if (loaderEl) loaderEl.classList.add("hidden");
            if (wrap) requestAnimationFrame(() => wrap.classList.add("is-ready"));
            state.onResize = () => renderImageToCanvas(canvas, cachedBubbleImg);
            window.addEventListener("resize", state.onResize);
            drewFast = true;
          }
        } catch (_) {
          drewFast = false;
        }
      }

      if (!drewFast) {
        fetch(src)
          .then((resp) => {
            if (!resp.ok) throw new Error("Load failed");
            return resp.blob();
          })
          .then((blob) => {
            const tmpUrl = URL.createObjectURL(blob);
            const img = new Image();
            img.onload = () => {
              try { URL.revokeObjectURL(tmpUrl); } catch (_) {}
              mountPhoto(img);
            };
            img.onerror = () => {
              try { URL.revokeObjectURL(tmpUrl); } catch (_) {}
              closeProtectedViewer("Could not load photo", false);
            };
            img.src = tmpUrl;
          })
          .catch(() => {
            closeProtectedViewer("Media unavailable or expired", false);
          });
      }
    } else {
      const vidWrap = overlay.querySelector("#tcPmVidWrap");
      const vid = overlay.querySelector("#tcPmVideo");
      const shield = overlay.querySelector("#tcPmVidShield");
      const pulse = overlay.querySelector("#tcPmVidPulse");
      const playBtn = overlay.querySelector("#tcPmPlayBtn");
      const seekInp = overlay.querySelector("#tcPmSeek");
      const curTimeEl = overlay.querySelector("#tcPmCurTime");
      const durTimeEl = overlay.querySelector("#tcPmDurTime");
      const muteBtn = overlay.querySelector("#tcPmMuteBtn");
      state.videoEl = vid;

      let pulseTimer = null;
      const flashPulse = (symbol) => {
        if (!pulse) return;
        pulse.innerHTML = symbol;
        pulse.classList.add("show");
        clearTimeout(pulseTimer);
        pulseTimer = setTimeout(() => pulse.classList.remove("show"), 420);
      };

      const togglePlay = () => {
        if (vid.paused) {
          const p = vid.play();
          if (p && p.catch) p.catch(() => {});
          flashPulse("&#9654;");
        } else {
          vid.pause();
          flashPulse("&#9646;&#9646;");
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
      vid.addEventListener("loadedmetadata", () => {
        if (durTimeEl) durTimeEl.textContent = formatVideoTime(vid.duration);
      });
      vid.addEventListener("timeupdate", () => {
        if (curTimeEl) curTimeEl.textContent = formatVideoTime(vid.currentTime);
        if (isFinite(vid.duration) && vid.duration > 0) {
          seekInp.value = String((vid.currentTime / vid.duration) * 100);
        }
      });
      const revealVideo = () => {
        if (loaderEl) loaderEl.classList.add("hidden");
        if (vidWrap) {
          vidWrap.classList.remove("hidden");
          requestAnimationFrame(() => vidWrap.classList.add("is-ready"));
        }
      };
      vid.addEventListener("loadeddata", revealVideo);
      vid.addEventListener("canplay", revealVideo);
      vid.addEventListener("error", () => {
        closeProtectedViewer("Video unavailable or expired", false);
      });

      vid.src = src;
      vid.load();
      const p = vid.play();
      if (p && p.catch) {
        p.catch(() => {
          revealVideo();
          playBtn.innerHTML = "&#9654;";
        });
      }
    }
  }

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

  document.addEventListener(
    "contextmenu",
    (e) => {
      if (e.target.closest('.msg-media-wrap[data-protected="1"]')) {
        e.preventDefault();
      }
    },
    true
  );

  window.addEventListener("tc:msg_deleted", (ev) => {
    const d = ev && ev.detail ? ev.detail : null;
    if (!d || !activeViewerState) return;
    if (String(d.msgId) === activeViewerState.msgId) {
      closeProtectedViewer("Self-destruct media expired", true);
    }
  });

  window.TCProtectedMedia = { open: openProtectedViewer, close: closeProtectedViewer };
})();
