/* TeleClone Telegram-Style Video Editor (Filmstrip Trim, Crop, Mute, Rotate, Quality) */
(function () {
  "use strict";

  const MIN_CROP_PX = 48;
  const MIN_TRIM_SEC = 0.5;
  const QUALITY_STEPS = [
    { val: 0, badge: "HD", sub: "ORG" },
    { val: 720, badge: "HD", sub: "720" },
    { val: 480, badge: "SD", sub: "480" },
    { val: 360, badge: "SD", sub: "360" }
  ];

  function isEditableVideo(file) {
    if (!file) return false;
    const type = String(file.type || "").toLowerCase();
    const name = String(file.name || "").toLowerCase();
    return type.startsWith("video/") || /\.(mp4|mov|m4v|webm|mkv|3gp|avi|ogv)$/i.test(name);
  }

  function fmtSecShort(sec) {
    const s = Math.max(0, Math.round(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ":" + String(r).padStart(2, "0");
  }

  function hasActiveEdit(edit) {
    if (!edit || typeof edit !== "object") return false;
    if (edit.mute) return true;
    if (Number(edit.rotate || 0) % 360 !== 0) return true;
    if (Number(edit.quality || 0) > 0) return true;
    if (edit.crop) return true;
    if (edit.trim) return true;
    return false;
  }

  function getActiveChatName() {
    try {
      const st = window.Store && window.Store.getState && window.Store.getState();
      if (st && st.activeChatId && window.Store.getChatById) {
        const ch = window.Store.getChatById(st.activeChatId);
        if (ch && ch.name) return ch.name;
      }
    } catch (_) {}
    const h = document.getElementById("preview-chat-name") || document.querySelector(".chat-header-name");
    return (h && h.textContent && h.textContent.trim()) || "Video";
  }

  function open(file, opts) {
    opts = opts || {};
    if (!isEditableVideo(file)) {
      return Promise.resolve({ file, sendNow: false, caption: opts.initialCaption || "" });
    }

    return new Promise((resolve) => {
      const existing = document.getElementById("tcVidEditOverlay");
      if (existing) existing.remove();

      let objUrl = "";
      try {
        objUrl = URL.createObjectURL(file);
      } catch (_) {
        resolve({ file, sendNow: false, caption: opts.initialCaption || "" });
        return;
      }

      const prevEdit = file._tcVideoEdit || null;
      let isMuted = Boolean(prevEdit && prevEdit.mute);
      let chosenTtlSec = Number(opts.initialTtlSec || 0) || 0;
      let rotation = Number(prevEdit && prevEdit.rotate) || 0;
      let qualityIdx = Math.max(
        0,
        QUALITY_STEPS.findIndex((q) => q.val === Number((prevEdit && prevEdit.quality) || 0))
      );
      let cropMode = false;
      let aspectRatio = null;
      let vidW = 720;
      let vidH = 1280;
      let duration = 0;
      let trimStart = 0;
      let trimEnd = 0;
      let dispW = 0;
      let dispH = 0;
      let crop = { x: 0, y: 0, w: 0, h: 0 };
      let dragState = null;
      let trimDrag = null;
      let rafPlay = 0;
      let closed = false;

      const chatTitle = getActiveChatName();

      const overlay = document.createElement("div");
      overlay.id = "tcVidEditOverlay";
      overlay.className = "tc-tgve-overlay";
      overlay.innerHTML = `
        <div class="tc-tgve-topbar">
          <button type="button" class="tc-tgve-icon-btn" id="tcVeCancel" aria-label="Back">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          </button>
          <div class="tc-tgve-head-info">
            <div class="tc-tgve-chat-name" id="tcVeChatName"></div>
            <div class="tc-tgve-meta-line" id="tcVeMetaLine">Loading...</div>
          </div>
          <button type="button" class="tc-tgve-circle-check" id="tcVeReset" title="Reset edits" aria-label="Reset edits"></button>
        </div>

        <div class="tc-tgve-stage" id="tcVeStage">
          <div class="tc-tgve-board" id="tcVeBoard">
            <div class="tc-tgve-vid-clip" id="tcVeVidClip">
              <video id="tcVeVideo" class="tc-tgve-video" playsinline webkit-playsinline preload="auto" loop></video>
            </div>
            <button type="button" class="tc-tgve-center-play" id="tcVePlayBadge" aria-label="Play / Pause">
              <svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor"><polygon points="7,4 20,12 7,20"/></svg>
            </button>
            <div class="tc-crop-box tc-tgve-crop-box hidden" id="tcVeCropBox">
              <div class="tc-ve-crop-dims" id="tcVeCropDims"></div>
              <div class="tc-crop-grid">
                <span></span><span></span><span></span>
                <span></span><span></span><span></span>
                <span></span><span></span><span></span>
              </div>
              <div class="tc-crop-handle h-nw" data-handle="nw"></div>
              <div class="tc-crop-handle h-ne" data-handle="ne"></div>
              <div class="tc-crop-handle h-sw" data-handle="sw"></div>
              <div class="tc-crop-handle h-se" data-handle="se"></div>
              <div class="tc-crop-handle h-n" data-handle="n"></div>
              <div class="tc-crop-handle h-s" data-handle="s"></div>
              <div class="tc-crop-handle h-w" data-handle="w"></div>
              <div class="tc-crop-handle h-e" data-handle="e"></div>
            </div>
          </div>
        </div>

        <div class="tc-tgve-bottom-stack">
          <div class="tc-tgve-crop-bar hidden" id="tcVeCropBar">
            <button type="button" class="tc-crop-pill active" data-ratio="free">Free</button>
            <button type="button" class="tc-crop-pill" data-ratio="1">1:1</button>
            <button type="button" class="tc-crop-pill" data-ratio="0.8">4:5</button>
            <button type="button" class="tc-crop-pill" data-ratio="0.5625">9:16</button>
            <button type="button" class="tc-crop-pill" data-ratio="1.777778">16:9</button>
            <button type="button" class="tc-crop-pill" data-ratio="1.333333">4:3</button>
            <button type="button" class="tc-crop-pill tc-tgve-crop-reset" id="tcVeCropReset">Reset</button>
            <button type="button" class="tc-crop-pill tc-tgve-crop-done" id="tcVeCropDone">Done</button>
          </div>

          <div class="tc-tgve-float-row">
            <button type="button" class="tc-tgve-mute-fab" id="tcVeMuteBtn" aria-label="Toggle Mute"></button>
          </div>

          <div class="tc-tgve-strip-wrap">
            <div class="tc-tgve-strip-track" id="tcVeTrimTrack">
              <canvas id="tcVeFilmstrip" class="tc-tgve-filmstrip"></canvas>
              <div class="tc-tgve-dim-left" id="tcVeDimLeft"></div>
              <div class="tc-tgve-dim-right" id="tcVeDimRight"></div>
              <div class="tc-tgve-trim-frame" id="tcVeTrimRange">
                <div class="tc-tgve-trim-grip start" id="tcVeTrimStart"><span></span></div>
                <div class="tc-tgve-trim-grip end" id="tcVeTrimEnd"><span></span></div>
              </div>
              <div class="tc-tgve-playhead" id="tcVeTrimPlayhead"></div>
            </div>
          </div>

          <div class="tc-tgve-caption-bar" style="position:relative;">
            <input type="text" id="tcVeCaption" class="tc-tgve-caption-input" placeholder="Add a caption..." autocomplete="off" />
            <button type="button" class="tc-tgve-once-btn" id="tcVeAttachBtn" title="Self-destruct timer">
              <span id="tcVeTimerBadge" class="tc-tgve-timer-badge">1</span>
            </button>
            <div class="tc-tgve-timer-pop hidden" id="tcVeTimerMenu"></div>
          </div>

          <div class="tc-tgve-toolbar-row">
            <div class="tc-tgve-tool-pill">
              <button type="button" class="tc-tgve-tool-btn" id="tcVeCropToggle" title="Crop">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.13 1 6 16a2 2 0 0 0 2 2h15"/><path d="M1 6.13 16 6a2 2 0 0 1 2 2v15"/></svg>
              </button>
              <button type="button" class="tc-tgve-tool-btn" id="tcVeRotateBtn" title="Rotate 90\u00B0">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><polyline points="21 3 21 8 16 8"/></svg>
              </button>
              <button type="button" class="tc-tgve-tool-btn tc-tgve-q-btn" id="tcVeQualityBtn" title="Video Quality">
                <span class="tc-tgve-q-top" id="tcVeQTop">ORG</span>
                <span class="tc-tgve-q-box" id="tcVeQBox">HD</span>
              </button>
              <button type="button" class="tc-tgve-tool-btn" id="tcVeSlidersBtn" title="Reset All Edits">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>
              </button>
            </div>
            <button type="button" class="tc-tgve-send-fab" id="tcVeSendBtn" aria-label="Send Video">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z"/></svg>
            </button>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);

      const stage = overlay.querySelector("#tcVeStage");
      const board = overlay.querySelector("#tcVeBoard");
      const vidClip = overlay.querySelector("#tcVeVidClip");
      const cropDimsEl = overlay.querySelector("#tcVeCropDims");
      const video = overlay.querySelector("#tcVeVideo");
      const cropBox = overlay.querySelector("#tcVeCropBox");
      const cropBar = overlay.querySelector("#tcVeCropBar");
      const playBadge = overlay.querySelector("#tcVePlayBadge");
      const muteBtn = overlay.querySelector("#tcVeMuteBtn");
      const metaLine = overlay.querySelector("#tcVeMetaLine");
      const capInput = overlay.querySelector("#tcVeCaption");
      const timerBtn = overlay.querySelector("#tcVeAttachBtn");
      const timerBadge = overlay.querySelector("#tcVeTimerBadge");
      const timerMenu = overlay.querySelector("#tcVeTimerMenu");

      const timerOpts =
        typeof window.__tcGetTimerOptions === "function"
          ? window.__tcGetTimerOptions()
          : [
              { label: "Off", short: "1", sec: 0 },
              { label: "5 seconds", short: "5s", sec: 5 },
              { label: "10 seconds", short: "10s", sec: 10 },
              { label: "30 seconds", short: "30s", sec: 30 },
              { label: "1 minute", short: "1m", sec: 60 },
              { label: "5 minutes", short: "5m", sec: 300 },
              { label: "1 hour", short: "1h", sec: 3600 }
            ];

      function syncTimerUI() {
        const active = chosenTtlSec > 0;
        timerBtn.classList.toggle("active-timer", active);
        const found = timerOpts.find((o) => Number(o.sec) === Number(chosenTtlSec));
        timerBadge.textContent = active ? (found ? found.short : chosenTtlSec + "s") : "1";
        if (typeof window.__tcSetStagedTtl === "function") {
          window.__tcSetStagedTtl(chosenTtlSec);
        }
        timerMenu.innerHTML = timerOpts
          .map((o) => {
            const sel = Number(o.sec) === Number(chosenTtlSec) ? " selected" : "";
            return '<button type="button" class="tc-tgve-timer-opt' + sel + '" data-sec="' + Number(o.sec) + '"><span>' + o.label + '</span><span>' + (Number(o.sec) === 0 ? "Off" : o.short) + '</span></button>';
          })
          .join("");
      }
      const trimTrack = overlay.querySelector("#tcVeTrimTrack");
      const trimRange = overlay.querySelector("#tcVeTrimRange");
      const dimLeft = overlay.querySelector("#tcVeDimLeft");
      const dimRight = overlay.querySelector("#tcVeDimRight");
      const trimPlayhead = overlay.querySelector("#tcVeTrimPlayhead");
      const trimStartEl = overlay.querySelector("#tcVeTrimStart");
      const trimEndEl = overlay.querySelector("#tcVeTrimEnd");
      const filmCanvas = overlay.querySelector("#tcVeFilmstrip");
      const cropToggleBtn = overlay.querySelector("#tcVeCropToggle");
      const qTopEl = overlay.querySelector("#tcVeQTop");
      const qBoxEl = overlay.querySelector("#tcVeQBox");

      overlay.querySelector("#tcVeChatName").textContent = chatTitle;
      if (capInput && opts.initialCaption) capInput.value = opts.initialCaption;

      const ICON_VOL_ON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';
      const ICON_VOL_OFF = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z"/></svg>';

      function syncMuteUI() {
        video.muted = isMuted;
        muteBtn.innerHTML = isMuted ? ICON_VOL_OFF : ICON_VOL_ON;
        muteBtn.classList.toggle("muted", isMuted);
      }

      function syncQualityUI() {
        const q = QUALITY_STEPS[qualityIdx] || QUALITY_STEPS[0];
        qTopEl.textContent = q.sub;
        qBoxEl.textContent = q.badge;
        updateMetaLine();
      }

      function syncPlayUI() {
        playBadge.classList.toggle("hidden", !video.paused);
      }

      function updateMetaLine() {
        const swapped = rotation % 180 !== 0;
        let effW = swapped ? vidH : vidW;
        let effH = swapped ? vidW : vidH;
        if (dispW > 0 && dispH > 0 && crop.w > 0) {
          effW = Math.max(2, Math.round(effW * (crop.w / dispW)));
          effH = Math.max(2, Math.round(effH * (crop.h / dispH)));
        }
        const qVal = (QUALITY_STEPS[qualityIdx] || QUALITY_STEPS[0]).val;
        const maxD = qVal > 0 ? qVal : 1280;
        if (Math.max(effW, effH) > maxD) {
          const s = maxD / Math.max(effW, effH);
          effW = Math.max(2, Math.round((effW * s) / 2) * 2);
          effH = Math.max(2, Math.round((effH * s) / 2) * 2);
        }
        const selDur = duration > 0 ? Math.max(0.5, trimEnd - trimStart) : 0;
        const ratioDur = duration > 0 ? selDur / duration : 1;
        const qFactor = qVal === 360 ? 0.35 : qVal === 480 ? 0.55 : qVal === 720 ? 0.78 : 1;
        const estBytes = Math.max(1024, file.size * ratioDur * qFactor * (isMuted ? 0.9 : 1));
        const sizeStr =
          estBytes >= 1024 * 1024
            ? "~" + (estBytes / (1024 * 1024)).toFixed(1) + " MB"
            : "~" + Math.round(estBytes / 1024) + " KB";
        const parts = [effW + "x" + effH, fmtSecShort(selDur), sizeStr];
        if (isMuted) parts.push("Muted");
        metaLine.textContent = parts.join(", ");
      }

      function hasActiveCropRect() {
        if (!dispW || !dispH || !crop.w || !crop.h) return false;
        return crop.x > 1 || crop.y > 1 || crop.w < dispW - 1 || crop.h < dispH - 1;
      }

      function applyCropPreview() {
        if (!vidClip) return;
        const cropped = hasActiveCropRect();
        if (cropToggleBtn) cropToggleBtn.classList.toggle("has-crop", cropped);
        if (!cropMode && cropped && dispW > 0 && dispH > 0) {
          const rightInset = Math.max(0, dispW - crop.x - crop.w);
          const bottomInset = Math.max(0, dispH - crop.y - crop.h);
          vidClip.style.clipPath = "inset(" + crop.y + "px " + rightInset + "px " + bottomInset + "px " + crop.x + "px round 8px)";
        } else {
          vidClip.style.clipPath = "none";
        }
      }

      function renderCropBox() {
        cropBox.style.left = crop.x + "px";
        cropBox.style.top = crop.y + "px";
        cropBox.style.width = crop.w + "px";
        cropBox.style.height = crop.h + "px";
        if (cropDimsEl && dispW > 0 && dispH > 0) {
          const swapped = rotation % 180 !== 0;
          const baseW = swapped ? vidH : vidW;
          const baseH = swapped ? vidW : vidH;
          const outW = Math.max(2, Math.round((baseW * (crop.w / dispW)) / 2) * 2);
          const outH = Math.max(2, Math.round((baseH * (crop.h / dispH)) / 2) * 2);
          cropDimsEl.textContent = outW + " \u00D7 " + outH;
        }
        applyCropPreview();
        updateMetaLine();
      }

      function fitBoxToRatio(ratio) {
        if (!dispW || !dispH) return;
        if (!ratio) {
          crop = { x: 0, y: 0, w: dispW, h: dispH };
          renderCropBox();
          return;
        }
        let w = dispW;
        let h = w / ratio;
        if (h > dispH) {
          h = dispH;
          w = h * ratio;
        }
        crop = {
          x: Math.round((dispW - w) / 2),
          y: Math.round((dispH - h) / 2),
          w: Math.round(w),
          h: Math.round(h)
        };
        renderCropBox();
      }

      function layoutVideo(resetCrop, restoreNormCrop) {
        const rect = stage.getBoundingClientRect();
        const margin = 36;
        const maxW = Math.max(180, rect.width - margin);
        const maxH = Math.max(180, rect.height - margin);
        const swapped = rotation % 180 !== 0;
        const effW = swapped ? vidH : vidW;
        const effH = swapped ? vidW : vidH;
        const scale = Math.min(maxW / effW, maxH / effH);

        dispW = Math.max(120, Math.round(effW * scale));
        dispH = Math.max(120, Math.round(effH * scale));

        board.style.width = dispW + "px";
        board.style.height = dispH + "px";

        if (swapped) {
          video.style.width = dispH + "px";
          video.style.height = dispW + "px";
          video.style.position = "absolute";
          video.style.left = "50%";
          video.style.top = "50%";
          video.style.transform = "translate(-50%, -50%) rotate(" + rotation + "deg)";
        } else {
          video.style.width = dispW + "px";
          video.style.height = dispH + "px";
          video.style.position = "absolute";
          video.style.left = "0";
          video.style.top = "0";
          video.style.transform = rotation ? "rotate(" + rotation + "deg)" : "none";
        }

        if (restoreNormCrop) {
          crop = {
            x: Math.round(restoreNormCrop.x * dispW),
            y: Math.round(restoreNormCrop.y * dispH),
            w: Math.max(MIN_CROP_PX, Math.round(restoreNormCrop.w * dispW)),
            h: Math.max(MIN_CROP_PX, Math.round(restoreNormCrop.h * dispH))
          };
          crop.w = Math.min(crop.w, dispW - crop.x);
          crop.h = Math.min(crop.h, dispH - crop.y);
          renderCropBox();
        } else if (resetCrop || !crop.w) {
          fitBoxToRatio(aspectRatio);
        } else {
          crop.x = Math.min(crop.x, Math.max(0, dispW - MIN_CROP_PX));
          crop.y = Math.min(crop.y, Math.max(0, dispH - MIN_CROP_PX));
          crop.w = Math.max(MIN_CROP_PX, Math.min(crop.w, dispW - crop.x));
          crop.h = Math.max(MIN_CROP_PX, Math.min(crop.h, dispH - crop.y));
          renderCropBox();
        }
      }

      function renderTrimUI() {
        if (!duration || !Number.isFinite(duration)) return;
        const pStart = (trimStart / duration) * 100;
        const pEnd = (trimEnd / duration) * 100;
        trimRange.style.left = pStart + "%";
        trimRange.style.width = Math.max(2, pEnd - pStart) + "%";
        dimLeft.style.width = pStart + "%";
        dimRight.style.width = Math.max(0, 100 - pEnd) + "%";
        updateMetaLine();
      }

      // Generate real video frame thumbnails on the filmstrip canvas
      async function generateFilmstrip() {
        if (!duration || closed) return;
        const count = 10;
        const cw = Math.max(300, Math.round(trimTrack.clientWidth || 340));
        const ch = 44;
        filmCanvas.width = cw;
        filmCanvas.height = ch;
        const ctx = filmCanvas.getContext("2d");
        if (!ctx) return;

        const thumbVid = document.createElement("video");
        thumbVid.muted = true;
        thumbVid.playsInline = true;
        thumbVid.preload = "auto";
        thumbVid.src = objUrl;

        const waitEvent = (el, ev) =>
          new Promise((res) => {
            const fn = () => { el.removeEventListener(ev, fn); res(); };
            el.addEventListener(ev, fn, { once: true });
            setTimeout(res, 700);
          });

        await waitEvent(thumbVid, "loadeddata");
        const tileW = cw / count;

        for (let i = 0; i < count; i++) {
          if (closed) break;
          const t = Math.min(Math.max(0.05, (duration * (i + 0.5)) / count), Math.max(0.05, duration - 0.05));
          try {
            thumbVid.currentTime = t;
            await waitEvent(thumbVid, "seeked");
            ctx.drawImage(thumbVid, i * tileW, 0, tileW + 1, ch);
          } catch (_) {}
        }
        try {
          thumbVid.removeAttribute("src");
          thumbVid.load();
        } catch (_) {}
      }

      function tickPlayhead() {
        if (closed) return;
        if (duration > 0) {
          const ct = video.currentTime || 0;
          if (!trimDrag && !video.paused) {
            if (ct < trimStart - 0.05 || ct >= trimEnd - 0.04) {
              try { video.currentTime = trimStart; } catch (_) {}
            }
          }
          const pct = Math.max(0, Math.min(100, ((video.currentTime || 0) / duration) * 100));
          trimPlayhead.style.left = pct + "%";
        }
        rafPlay = requestAnimationFrame(tickPlayhead);
      }

      function onCropPointerDown(e) {
        if (!cropMode) return;
        const handleEl = e.target.closest(".tc-crop-handle");
        const mode = handleEl ? handleEl.dataset.handle : "move";
        e.preventDefault();
        e.stopPropagation();
        try {
          if (e.pointerId !== undefined && cropBox.setPointerCapture) {
            cropBox.setPointerCapture(e.pointerId);
          }
        } catch (_) {}
        cropBox.classList.add("is-dragging");
        dragState = { mode, pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, orig: { ...crop } };
      }

      function onWindowPointerMove(e) {
        if (dragState) {
          if (dragState.pointerId !== undefined && e.pointerId !== undefined && e.pointerId !== dragState.pointerId) return;
          e.preventDefault();
          const dx = e.clientX - dragState.startX;
          const dy = e.clientY - dragState.startY;
          const o = dragState.orig;
          const right = o.x + o.w;
          const bottom = o.y + o.h;
          const minPx = Math.min(56, dispW * 0.4, dispH * 0.4);
          let { x, y, w, h } = o;
          const m = dragState.mode;

          if (m === "move") {
            x = Math.max(0, Math.min(dispW - o.w, o.x + dx));
            y = Math.max(0, Math.min(dispH - o.h, o.y + dy));
          } else if (!aspectRatio) {
            if (m.includes("e")) w = Math.max(minPx, Math.min(dispW - o.x, o.w + dx));
            if (m.includes("s")) h = Math.max(minPx, Math.min(dispH - o.y, o.h + dy));
            if (m.includes("w")) {
              x = Math.max(0, Math.min(right - minPx, o.x + dx));
              w = right - x;
            }
            if (m.includes("n")) {
              y = Math.max(0, Math.min(bottom - minPx, o.y + dy));
              h = bottom - y;
            }
          } else {
            const r = aspectRatio;
            if (m === "e" || m === "w") {
              const maxW = m === "e" ? dispW - o.x : right;
              w = m === "e" ? o.w + dx : o.w - dx;
              w = Math.max(minPx, Math.min(maxW, w));
              h = w / r;
              if (h > dispH) { h = dispH; w = h * r; }
              if (h < minPx) { h = minPx; w = h * r; }
              x = m === "w" ? right - w : o.x;
              const cy = o.y + o.h / 2;
              y = Math.max(0, Math.min(dispH - h, cy - h / 2));
            } else if (m === "n" || m === "s") {
              const maxH = m === "s" ? dispH - o.y : bottom;
              h = m === "s" ? o.h + dy : o.h - dy;
              h = Math.max(minPx, Math.min(maxH, h));
              w = h * r;
              if (w > dispW) { w = dispW; h = w / r; }
              if (w < minPx) { w = minPx; h = w / r; }
              y = m === "n" ? bottom - h : o.y;
              const cx = o.x + o.w / 2;
              x = Math.max(0, Math.min(dispW - w, cx - w / 2));
            } else {
              const fromW = m.includes("w") ? o.w - dx : o.w + dx;
              const fromH = m.includes("n") ? o.h - dy : o.h + dy;
              const maxW = m.includes("w") ? right : dispW - o.x;
              const maxH = m.includes("n") ? bottom : dispH - o.y;
              const maxBoxW = Math.min(maxW, maxH * r);
              const minBoxW = Math.max(minPx, minPx * r);
              w = Math.abs(dx) >= Math.abs(dy) ? fromW : fromH * r;
              w = Math.max(Math.min(minBoxW, maxBoxW), Math.min(maxBoxW, w));
              h = w / r;
              x = m.includes("w") ? right - w : o.x;
              y = m.includes("n") ? bottom - h : o.y;
            }
          }

          x = Math.max(0, Math.min(dispW - minPx, x));
          y = Math.max(0, Math.min(dispH - minPx, y));
          w = Math.max(minPx, Math.min(dispW - x, w));
          h = Math.max(minPx, Math.min(dispH - y, h));
          crop = { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) };
          renderCropBox();
          return;
        }

        if (trimDrag && duration > 0) {
          e.preventDefault();
          const tr = trimTrack.getBoundingClientRect();
          const frac = Math.max(0, Math.min(1, (e.clientX - tr.left) / Math.max(1, tr.width)));
          const sec = frac * duration;
          const minGap = Math.min(MIN_TRIM_SEC, duration * 0.5);
          if (trimDrag === "start") {
            trimStart = Math.max(0, Math.min(sec, trimEnd - minGap));
            try { video.currentTime = trimStart; } catch (_) {}
          } else {
            trimEnd = Math.min(duration, Math.max(sec, trimStart + minGap));
            try { video.currentTime = trimEnd; } catch (_) {}
          }
          renderTrimUI();
        }
      }

      function onWindowPointerUp() {
        if (dragState) {
          try {
            if (dragState.pointerId !== undefined && cropBox.releasePointerCapture) {
              cropBox.releasePointerCapture(dragState.pointerId);
            }
          } catch (_) {}
          cropBox.classList.remove("is-dragging");
        }
        dragState = null;
        if (trimDrag) {
          trimDrag = null;
          try { video.currentTime = trimStart; } catch (_) {}
        }
      }

      function onResize() { layoutVideo(false); }
      function onKeyDown(e) { if (e.key === "Escape") { cleanup(); resolve(null); } }

      function cleanup() {
        if (closed) return;
        closed = true;
        if (rafPlay) cancelAnimationFrame(rafPlay);
        window.removeEventListener("pointermove", onWindowPointerMove);
        window.removeEventListener("pointerup", onWindowPointerUp);
        window.removeEventListener("pointercancel", onWindowPointerUp);
        window.removeEventListener("resize", onResize);
        document.removeEventListener("keydown", onKeyDown);
        try { video.pause(); video.removeAttribute("src"); video.load(); } catch (_) {}
        try { URL.revokeObjectURL(objUrl); } catch (_) {}
        overlay.remove();
      }

      function buildEditSpec() {
        const nx = dispW > 0 ? Math.max(0, Math.min(1, crop.x / dispW)) : 0;
        const ny = dispH > 0 ? Math.max(0, Math.min(1, crop.y / dispH)) : 0;
        const nw = dispW > 0 ? Math.max(0.05, Math.min(1 - nx, crop.w / dispW)) : 1;
        const nh = dispH > 0 ? Math.max(0.05, Math.min(1 - ny, crop.h / dispH)) : 1;
        const isCropped = nx > 0.01 || ny > 0.01 || nw < 0.99 || nh < 0.99;
        const isTrimmed = duration > 0 && (trimStart > 0.1 || trimEnd < duration - 0.1);
        const qVal = (QUALITY_STEPS[qualityIdx] || QUALITY_STEPS[0]).val;

        const edit = {
          mute: Boolean(isMuted),
          rotate: rotation % 360,
          quality: qVal,
          crop: isCropped
            ? { x: Number(nx.toFixed(4)), y: Number(ny.toFixed(4)), w: Number(nw.toFixed(4)), h: Number(nh.toFixed(4)) }
            : null,
          trim: isTrimmed
            ? { start: Number(trimStart.toFixed(2)), end: Number(trimEnd.toFixed(2)) }
            : null
        };
        return hasActiveEdit(edit) ? edit : null;
      }

      function finish(sendNow) {
        const editSpec = buildEditSpec();
        try { file._tcVideoEdit = editSpec; } catch (_) {}
        const caption = capInput ? capInput.value : "";
        cleanup();
        resolve({ file, videoEdit: editSpec, sendNow: Boolean(sendNow), caption, ttlSec: chosenTtlSec });
      }

      function togglePlay() {
        if (video.paused) {
          if (duration > 0 && (video.currentTime < trimStart || video.currentTime >= trimEnd - 0.05)) {
            try { video.currentTime = trimStart; } catch (_) {}
          }
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      }

      function setCropMode(on) {
        cropMode = Boolean(on);
        cropBox.classList.toggle("hidden", !cropMode);
        cropBar.classList.toggle("hidden", !cropMode);
        cropToggleBtn.classList.toggle("active", cropMode);
        stage.classList.toggle("tc-crop-active", cropMode);
        applyCropPreview();
      }

      function resetAll() {
        isMuted = false;
        rotation = 0;
        qualityIdx = 0;
        aspectRatio = null;
        trimStart = 0;
        trimEnd = duration;
        setCropMode(false);
        overlay.querySelectorAll("#tcVeCropBar [data-ratio]").forEach((b) => {
          b.classList.toggle("active", b.dataset.ratio === "free");
        });
        syncMuteUI();
        syncQualityUI();
        layoutVideo(true);
        renderTrimUI();
        try { video.currentTime = 0; } catch (_) {}
      }

      // Wire controls
      cropBox.addEventListener("pointerdown", onCropPointerDown);
      trimStartEl.addEventListener("pointerdown", (e) => { e.preventDefault(); e.stopPropagation(); trimDrag = "start"; });
      trimEndEl.addEventListener("pointerdown", (e) => { e.preventDefault(); e.stopPropagation(); trimDrag = "end"; });
      window.addEventListener("pointermove", onWindowPointerMove, { passive: false });
      window.addEventListener("pointerup", onWindowPointerUp);
      window.addEventListener("pointercancel", onWindowPointerUp);
      window.addEventListener("resize", onResize);
      document.addEventListener("keydown", onKeyDown);

      stage.addEventListener("click", (e) => {
        if (cropMode || e.target.closest(".tc-crop-box")) return;
        togglePlay();
      });
      playBadge.addEventListener("click", (e) => { e.stopPropagation(); togglePlay(); });
      video.addEventListener("play", syncPlayUI);
      video.addEventListener("pause", syncPlayUI);

      muteBtn.addEventListener("click", () => { isMuted = !isMuted; syncMuteUI(); updateMetaLine(); });
      cropToggleBtn.addEventListener("click", () => setCropMode(!cropMode));
      overlay.querySelector("#tcVeCropDone").addEventListener("click", () => setCropMode(false));
      const cropResetBtn = overlay.querySelector("#tcVeCropReset");
      if (cropResetBtn) {
        cropResetBtn.addEventListener("click", () => {
          aspectRatio = null;
          overlay.querySelectorAll("#tcVeCropBar [data-ratio]").forEach((b) => {
            b.classList.toggle("active", b.dataset.ratio === "free");
          });
          fitBoxToRatio(null);
        });
      }

      overlay.querySelectorAll("#tcVeCropBar [data-ratio]").forEach((btn) => {
        btn.addEventListener("click", () => {
          overlay.querySelectorAll("#tcVeCropBar [data-ratio]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          const val = btn.dataset.ratio;
          aspectRatio = val === "free" ? null : Number(val);
          fitBoxToRatio(aspectRatio);
        });
      });

      overlay.querySelector("#tcVeRotateBtn").addEventListener("click", () => {
        rotation = (rotation + 90) % 360;
        layoutVideo(true);
      });

      overlay.querySelector("#tcVeQualityBtn").addEventListener("click", () => {
        qualityIdx = (qualityIdx + 1) % QUALITY_STEPS.length;
        syncQualityUI();
      });

      overlay.querySelector("#tcVeSlidersBtn").addEventListener("click", resetAll);
      overlay.querySelector("#tcVeReset").addEventListener("click", resetAll);
      overlay.querySelector("#tcVeCancel").addEventListener("click", () => { cleanup(); resolve(null); });
      timerBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        timerMenu.classList.toggle("hidden");
      });

      timerMenu.addEventListener("click", (e) => {
        const item = e.target.closest("[data-sec]");
        if (!item) return;
        e.stopPropagation();
        chosenTtlSec = Number(item.dataset.sec) || 0;
        timerMenu.classList.add("hidden");
        syncTimerUI();
      });

      overlay.addEventListener("click", (e) => {
        if (!e.target.closest("#tcVeTimerMenu") && !e.target.closest("#tcVeAttachBtn")) {
          timerMenu.classList.add("hidden");
        }
      });

      syncTimerUI();
      overlay.querySelector("#tcVeSendBtn").addEventListener("click", () => finish(!opts.onlyApply));

      video.addEventListener("loadedmetadata", () => {
        if (closed) return;
        vidW = video.videoWidth || 720;
        vidH = video.videoHeight || 1280;
        duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
        trimStart = prevEdit && prevEdit.trim ? Math.max(0, Math.min(prevEdit.trim.start, duration)) : 0;
        trimEnd = prevEdit && prevEdit.trim ? Math.max(trimStart + 0.2, Math.min(prevEdit.trim.end, duration)) : duration;

        syncMuteUI();
        syncQualityUI();
        layoutVideo(true, prevEdit && prevEdit.crop ? prevEdit.crop : null);
        renderTrimUI();
        if (trimStart > 0) { try { video.currentTime = trimStart; } catch (_) {} }
        syncPlayUI();
        tickPlayhead();
        generateFilmstrip();
      });

      syncMuteUI();
      syncQualityUI();
      video.src = objUrl;
      video.load();
    });
  }

  // Capture-phase hook for #chat-file-input
  document.addEventListener(
    "change",
    async (e) => {
      const inp = e.target;
      if (!inp || inp.id !== "chat-file-input") return;
      if (inp.__tcVidBypass) { inp.__tcVidBypass = false; return; }
      const file = inp.files && inp.files[0];
      if (!isEditableVideo(file)) return;

      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      inp.value = "";

      const msgInp = document.getElementById("msg-input");
      const res = await open(file, { allowStage: true, initialCaption: msgInp ? msgInp.value : "" });
      if (!res || !res.file) return;

      if (typeof window.__tcHandleEditedVideo === "function") {
        window.__tcHandleEditedVideo(res.file, res.caption, res.sendNow, res.ttlSec);
        return;
      }
      try {
        const dt = new DataTransfer();
        dt.items.add(res.file);
        inp.files = dt.files;
        inp.__tcVidBypass = true;
        inp.dispatchEvent(new Event("change", { bubbles: true }));
      } catch (_) {}
    },
    true
  );

  window.TCVideoEditor = { open, isEditableVideo, hasActiveEdit };
})();
