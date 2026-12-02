/* TeleClone Telegram-Style Video Editor (Crop, Mute, Trim, Rotate 90deg) */
(function () {
  "use strict";

  const MIN_CROP_PX = 48;
  const MIN_TRIM_SEC = 0.5;

  function isEditableVideo(file) {
    if (!file) return false;
    const type = String(file.type || "").toLowerCase();
    const name = String(file.name || "").toLowerCase();
    return type.startsWith("video/") || /\.(mp4|mov|m4v|webm|mkv|3gp|avi|ogv)$/i.test(name);
  }

  function fmtTime(sec) {
    const s = Math.max(0, Number(sec) || 0);
    const mins = Math.floor(s / 60);
    const rem = s - mins * 60;
    const whole = Math.floor(rem);
    const tenth = Math.floor((rem - whole) * 10);
    return mins + ":" + String(whole).padStart(2, "0") + "." + tenth;
  }

  function hasActiveEdit(edit) {
    if (!edit || typeof edit !== "object") return false;
    if (edit.mute) return true;
    if (Number(edit.rotate || 0) % 360 !== 0) return true;
    if (edit.crop) return true;
    if (edit.trim) return true;
    return false;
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
      let rotation = Number(prevEdit && prevEdit.rotate) || 0;
      let aspectRatio = null; // null = free
      let vidW = 1280;
      let vidH = 720;
      let duration = 0;
      let trimStart = 0;
      let trimEnd = 0;
      let dispW = 0;
      let dispH = 0;
      let crop = { x: 0, y: 0, w: 100, h: 100 };
      let dragState = null;
      let trimDrag = null;
      let rafPlay = 0;
      let closed = false;

      const showStageBtn = Boolean(opts.allowStage);
      const primaryLabel = opts.onlyApply ? "Apply" : "Send \u27A4";

      const overlay = document.createElement("div");
      overlay.id = "tcVidEditOverlay";
      overlay.className = "tc-crop-overlay tc-ve-overlay";
      overlay.innerHTML = `
        <div class="tc-crop-topbar">
          <button type="button" class="tc-crop-topbtn" id="tcVeCancel">Cancel</button>
          <div class="tc-crop-title">
            <span>Edit Video</span>
            <small id="tcVeMetaBadge" class="tc-ve-meta-badge">Loading...</small>
          </div>
          <button type="button" class="tc-crop-topbtn" id="tcVeReset">Reset</button>
        </div>

        <div class="tc-crop-stage tc-ve-stage" id="tcVeStage">
          <div class="tc-crop-board tc-ve-board" id="tcVeBoard">
            <video id="tcVeVideo" class="tc-ve-video" playsinline webkit-playsinline preload="auto" loop></video>
            <div class="tc-ve-muted-pill hidden" id="tcVeMutedPill">\u{1F507} Muted</div>
            <button type="button" class="tc-ve-play-badge hidden" id="tcVePlayBadge" aria-label="Play">&#9654;</button>
            <div class="tc-crop-box" id="tcVeCropBox">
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

        <div class="tc-ve-trim-wrap" id="tcVeTrimWrap">
          <button type="button" class="tc-ve-play-mini" id="tcVePlayToggle" title="Play / Pause">&#10074;&#10074;</button>
          <div class="tc-ve-trim-body">
            <div class="tc-ve-trim-track" id="tcVeTrimTrack">
              <div class="tc-ve-trim-range" id="tcVeTrimRange"></div>
              <div class="tc-ve-trim-playhead" id="tcVeTrimPlayhead"></div>
              <div class="tc-ve-trim-handle start" id="tcVeTrimStart" data-trim="start"></div>
              <div class="tc-ve-trim-handle end" id="tcVeTrimEnd" data-trim="end"></div>
            </div>
            <div class="tc-ve-trim-labels">
              <span id="tcVeStartLbl">0:00.0</span>
              <span id="tcVeDurLbl" class="tc-ve-dur-lbl">0:00.0</span>
              <span id="tcVeEndLbl">0:00.0</span>
            </div>
          </div>
        </div>

        <div class="tc-crop-tools tc-ve-tools">
          <button type="button" class="tc-crop-pill tc-ve-mute-btn" id="tcVeMuteBtn">\u{1F50A} Sound</button>
          <button type="button" class="tc-crop-pill active" data-ratio="free">Free</button>
          <button type="button" class="tc-crop-pill" data-ratio="1">1:1</button>
          <button type="button" class="tc-crop-pill" data-ratio="1.333333">4:3</button>
          <button type="button" class="tc-crop-pill" data-ratio="1.777778">16:9</button>
          <button type="button" class="tc-crop-pill" data-ratio="0.5625">9:16</button>
          <button type="button" class="tc-crop-pill tc-crop-rot" id="tcVeRotate">\u21BB 90\u00B0</button>
        </div>

        <div class="tc-crop-bottom">
          <input type="text" id="tcVeCaption" class="tc-crop-caption" placeholder="Add a caption..." autocomplete="off" />
          ${showStageBtn ? '<button type="button" class="tc-crop-stage-btn" id="tcVeAttachBtn">Attach</button>' : ""}
          <button type="button" class="tc-crop-send-btn" id="tcVeSendBtn">${primaryLabel}</button>
        </div>
      `;
      document.body.appendChild(overlay);

      const stage = overlay.querySelector("#tcVeStage");
      const board = overlay.querySelector("#tcVeBoard");
      const video = overlay.querySelector("#tcVeVideo");
      const cropBox = overlay.querySelector("#tcVeCropBox");
      const mutedPill = overlay.querySelector("#tcVeMutedPill");
      const playBadge = overlay.querySelector("#tcVePlayBadge");
      const playToggle = overlay.querySelector("#tcVePlayToggle");
      const muteBtn = overlay.querySelector("#tcVeMuteBtn");
      const metaBadge = overlay.querySelector("#tcVeMetaBadge");
      const capInput = overlay.querySelector("#tcVeCaption");
      const trimTrack = overlay.querySelector("#tcVeTrimTrack");
      const trimRange = overlay.querySelector("#tcVeTrimRange");
      const trimPlayhead = overlay.querySelector("#tcVeTrimPlayhead");
      const trimStartEl = overlay.querySelector("#tcVeTrimStart");
      const trimEndEl = overlay.querySelector("#tcVeTrimEnd");
      const startLbl = overlay.querySelector("#tcVeStartLbl");
      const durLbl = overlay.querySelector("#tcVeDurLbl");
      const endLbl = overlay.querySelector("#tcVeEndLbl");

      if (capInput && opts.initialCaption) capInput.value = opts.initialCaption;

      function syncMuteUI() {
        video.muted = isMuted;
        mutedPill.classList.toggle("hidden", !isMuted);
        muteBtn.classList.toggle("tc-ve-muted-active", isMuted);
        muteBtn.textContent = isMuted ? "\u{1F507} Muted" : "\u{1F50A} Sound";
      }

      function syncPlayUI() {
        const paused = video.paused;
        playBadge.classList.toggle("hidden", !paused);
        playToggle.innerHTML = paused ? "&#9654;" : "&#10074;&#10074;";
      }

      function updateMetaBadge() {
        const mb = file.size >= 1024 * 1024
          ? (file.size / (1024 * 1024)).toFixed(1) + " MB"
          : Math.max(1, Math.round(file.size / 1024)) + " KB";
        const selDur = duration > 0 ? Math.max(0, trimEnd - trimStart) : 0;
        const tags = [mb];
        if (selDur > 0) tags.push(fmtTime(selDur));
        if (isMuted) tags.push("Muted");
        metaBadge.textContent = tags.join(" \u2022 ");
      }

      function renderCropBox() {
        cropBox.style.left = crop.x + "px";
        cropBox.style.top = crop.y + "px";
        cropBox.style.width = crop.w + "px";
        cropBox.style.height = crop.h + "px";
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
        const maxW = Math.max(200, rect.width - 28);
        const maxH = Math.max(180, rect.height - 24);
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
        trimRange.style.width = Math.max(0.5, pEnd - pStart) + "%";
        trimStartEl.style.left = pStart + "%";
        trimEndEl.style.left = pEnd + "%";
        startLbl.textContent = fmtTime(trimStart);
        endLbl.textContent = fmtTime(trimEnd);
        durLbl.textContent = "Clip: " + fmtTime(Math.max(0, trimEnd - trimStart));
        updateMetaBadge();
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

      // Pointer drag for Crop Box
      function onCropPointerDown(e) {
        const handleEl = e.target.closest(".tc-crop-handle");
        const mode = handleEl ? handleEl.dataset.handle : "move";
        e.preventDefault();
        e.stopPropagation();
        dragState = {
          mode,
          startX: e.clientX,
          startY: e.clientY,
          orig: { ...crop }
        };
      }

      function onWindowPointerMove(e) {
        if (dragState) {
          e.preventDefault();
          const dx = e.clientX - dragState.startX;
          const dy = e.clientY - dragState.startY;
          const o = dragState.orig;
          let { x, y, w, h } = o;
          const m = dragState.mode;

          if (m === "move") {
            x = Math.max(0, Math.min(dispW - w, o.x + dx));
            y = Math.max(0, Math.min(dispH - h, o.y + dy));
          } else {
            if (m.includes("e")) w = Math.max(MIN_CROP_PX, Math.min(dispW - o.x, o.w + dx));
            if (m.includes("s")) h = Math.max(MIN_CROP_PX, Math.min(dispH - o.y, o.h + dy));
            if (m.includes("w")) {
              const nx = Math.max(0, Math.min(o.x + o.w - MIN_CROP_PX, o.x + dx));
              w = o.x + o.w - nx;
              x = nx;
            }
            if (m.includes("n")) {
              const ny = Math.max(0, Math.min(o.y + o.h - MIN_CROP_PX, o.y + dy));
              h = o.y + o.h - ny;
              y = ny;
            }
            if (aspectRatio) {
              if (m === "n" || m === "s") {
                w = Math.min(dispW - x, Math.max(MIN_CROP_PX, h * aspectRatio));
                h = w / aspectRatio;
              } else {
                h = Math.min(dispH - y, Math.max(MIN_CROP_PX, w / aspectRatio));
                w = h * aspectRatio;
              }
              if (x + w > dispW) { w = dispW - x; h = w / aspectRatio; }
              if (y + h > dispH) { h = dispH - y; w = h * aspectRatio; }
            }
          }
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
        dragState = null;
        if (trimDrag) {
          trimDrag = null;
          try { video.currentTime = trimStart; } catch (_) {}
        }
      }

      function onResize() {
        layoutVideo(false);
      }

      function onKeyDown(e) {
        if (e.key === "Escape") {
          cleanup();
          resolve(null);
        }
      }

      function cleanup() {
        if (closed) return;
        closed = true;
        if (rafPlay) cancelAnimationFrame(rafPlay);
        window.removeEventListener("pointermove", onWindowPointerMove);
        window.removeEventListener("pointerup", onWindowPointerUp);
        window.removeEventListener("pointercancel", onWindowPointerUp);
        window.removeEventListener("resize", onResize);
        document.removeEventListener("keydown", onKeyDown);
        try {
          video.pause();
          video.removeAttribute("src");
          video.load();
        } catch (_) {}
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

        const edit = {
          mute: Boolean(isMuted),
          rotate: rotation % 360,
          crop: isCropped
            ? {
                x: Number(nx.toFixed(4)),
                y: Number(ny.toFixed(4)),
                w: Number(nw.toFixed(4)),
                h: Number(nh.toFixed(4))
              }
            : null,
          trim: isTrimmed
            ? {
                start: Number(trimStart.toFixed(2)),
                end: Number(trimEnd.toFixed(2))
              }
            : null
        };
        return hasActiveEdit(edit) ? edit : null;
      }

      function finish(sendNow) {
        const editSpec = buildEditSpec();
        try {
          file._tcVideoEdit = editSpec;
        } catch (_) {}
        const caption = capInput ? capInput.value : "";
        cleanup();
        resolve({ file, videoEdit: editSpec, sendNow: Boolean(sendNow), caption });
      }

      // Wire events
      cropBox.addEventListener("pointerdown", onCropPointerDown);
      trimStartEl.addEventListener("pointerdown", (e) => { e.preventDefault(); e.stopPropagation(); trimDrag = "start"; });
      trimEndEl.addEventListener("pointerdown", (e) => { e.preventDefault(); e.stopPropagation(); trimDrag = "end"; });

      window.addEventListener("pointermove", onWindowPointerMove, { passive: false });
      window.addEventListener("pointerup", onWindowPointerUp);
      window.addEventListener("pointercancel", onWindowPointerUp);
      window.addEventListener("resize", onResize);
      document.addEventListener("keydown", onKeyDown);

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

      playToggle.addEventListener("click", togglePlay);
      playBadge.addEventListener("click", togglePlay);
      video.addEventListener("play", syncPlayUI);
      video.addEventListener("pause", syncPlayUI);

      muteBtn.addEventListener("click", () => {
        isMuted = !isMuted;
        syncMuteUI();
        updateMetaBadge();
      });

      overlay.querySelectorAll(".tc-ve-tools [data-ratio]").forEach((btn) => {
        btn.addEventListener("click", () => {
          overlay.querySelectorAll(".tc-ve-tools [data-ratio]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          const val = btn.dataset.ratio;
          aspectRatio = val === "free" ? null : Number(val);
          fitBoxToRatio(aspectRatio);
        });
      });

      overlay.querySelector("#tcVeRotate").addEventListener("click", () => {
        rotation = (rotation + 90) % 360;
        layoutVideo(true);
      });

      overlay.querySelector("#tcVeReset").addEventListener("click", () => {
        isMuted = false;
        rotation = 0;
        aspectRatio = null;
        trimStart = 0;
        trimEnd = duration;
        overlay.querySelectorAll(".tc-ve-tools [data-ratio]").forEach((b) => {
          b.classList.toggle("active", b.dataset.ratio === "free");
        });
        syncMuteUI();
        layoutVideo(true);
        renderTrimUI();
        try { video.currentTime = 0; } catch (_) {}
      });

      overlay.querySelector("#tcVeCancel").addEventListener("click", () => {
        cleanup();
        resolve(null);
      });

      const attachBtn = overlay.querySelector("#tcVeAttachBtn");
      if (attachBtn) {
        attachBtn.addEventListener("click", () => finish(false));
      }
      overlay.querySelector("#tcVeSendBtn").addEventListener("click", () => finish(!opts.onlyApply));

      // Load video metadata and start preview
      video.addEventListener("loadedmetadata", () => {
        if (closed) return;
        vidW = video.videoWidth || 1280;
        vidH = video.videoHeight || 720;
        duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
        trimStart = prevEdit && prevEdit.trim ? Math.max(0, Math.min(prevEdit.trim.start, duration)) : 0;
        trimEnd = prevEdit && prevEdit.trim ? Math.max(trimStart + 0.2, Math.min(prevEdit.trim.end, duration)) : duration;

        syncMuteUI();
        layoutVideo(true, prevEdit && prevEdit.crop ? prevEdit.crop : null);
        renderTrimUI();
        if (trimStart > 0) {
          try { video.currentTime = trimStart; } catch (_) {}
        }
        video.play().catch(() => {
          syncPlayUI();
        });
        tickPlayhead();
      });

      video.addEventListener("error", () => {
        metaBadge.textContent = "Preview unavailable (you can still send or mute)";
        syncMuteUI();
      });

      syncMuteUI();
      video.src = objUrl;
      video.load();
    });
  }

  // Capture-phase hook for #chat-file-input when user picks a video from quick attach
  document.addEventListener(
    "change",
    async (e) => {
      const inp = e.target;
      if (!inp || inp.id !== "chat-file-input") return;
      if (inp.__tcVidBypass) {
        inp.__tcVidBypass = false;
        return;
      }
      const file = inp.files && inp.files[0];
      if (!isEditableVideo(file)) return;

      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      inp.value = "";

      const msgInp = document.getElementById("msg-input");
      const res = await open(file, {
        allowStage: true,
        initialCaption: msgInp ? msgInp.value : ""
      });
      if (!res || !res.file) return;

      if (typeof window.__tcHandleEditedVideo === "function") {
        window.__tcHandleEditedVideo(res.file, res.caption, res.sendNow);
        return;
      }

      // Fallback if bridge not ready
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
