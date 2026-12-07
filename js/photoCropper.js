/* TeleClone In-App Photo Cropper (Touch + Mouse, Aspect Ratios, Rotate 90deg) */
(function () {
  "use strict";

  const MIN_CROP_PX = 48;
  const MAX_EXPORT_DIM = 2048;

  function isCroppableImage(file) {
    if (!file) return false;
    const type = String(file.type || "").toLowerCase();
    const name = String(file.name || "").toLowerCase();
    if (type === "image/gif" || /\.gif$/i.test(name)) return false;
    return type.startsWith("image/") || /\.(jpg|jpeg|png|webp|jfif|bmp)$/i.test(name);
  }

  function loadImageFromFile(file) {
    return new Promise((resolve, reject) => {
      let objUrl = "";
      try {
        objUrl = URL.createObjectURL(file);
      } catch (_) {}

      const finishWithDataUrl = () => {
        const reader = new FileReader();
        reader.onload = () => {
          const img2 = new Image();
          img2.onload = () => resolve({ img: img2, cleanup: () => {} });
          img2.onerror = () => reject(new Error("Image load failed"));
          img2.src = reader.result;
        };
        reader.onerror = () => reject(new Error("File read failed"));
        reader.readAsDataURL(file);
      };

      if (!objUrl) return finishWithDataUrl();

      const img = new Image();
      img.onload = () =>
        resolve({
          img,
          cleanup: () => {
            try { URL.revokeObjectURL(objUrl); } catch (_) {}
          }
        });
      img.onerror = () => {
        try { URL.revokeObjectURL(objUrl); } catch (_) {}
        finishWithDataUrl();
      };
      img.src = objUrl;
    });
  }

  function open(file, opts) {
    opts = opts || {};
    if (!isCroppableImage(file)) {
      return Promise.resolve({ file, sendNow: false, caption: opts.initialCaption || "" });
    }

    return new Promise(async (resolve) => {
      let loaded;
      try {
        loaded = await loadImageFromFile(file);
      } catch (_) {
        resolve({ file, sendNow: false, caption: opts.initialCaption || "" });
        return;
      }

      const { img, cleanup: cleanupImg } = loaded;
      let rotation = 0; // 0, 90, 180, 270
      let aspectRatio = null; // null = Free
      let dispW = 0;
      let dispH = 0;
      let crop = { x: 0, y: 0, w: 100, h: 100 };
      let dragState = null;
      let busy = false;

      const existing = document.getElementById("tcCropOverlay");
      if (existing) existing.remove();

      const overlay = document.createElement("div");
      overlay.id = "tcCropOverlay";
      overlay.className = "tc-crop-overlay";

      const showStageBtn = Boolean(opts.allowStage);
      const primaryLabel = opts.onlyApply ? "Apply Crop" : "Send ➤";

      overlay.innerHTML = `
        <div class="tc-crop-topbar">
          <button type="button" class="tc-crop-topbtn" id="tcCropCancel">Cancel</button>
          <div class="tc-crop-title">Crop Photo</div>
          <button type="button" class="tc-crop-topbtn" id="tcCropReset">Reset</button>
        </div>

        <div class="tc-crop-stage" id="tcCropStage">
          <div class="tc-crop-board" id="tcCropBoard">
            <canvas id="tcCropCanvas" class="tc-crop-canvas"></canvas>
            <div class="tc-crop-box" id="tcCropBox">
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

        <div class="tc-crop-tools">
          <button type="button" class="tc-crop-pill active" data-ratio="free">Free</button>
          <button type="button" class="tc-crop-pill" data-ratio="1">1:1</button>
          <button type="button" class="tc-crop-pill" data-ratio="1.333333">4:3</button>
          <button type="button" class="tc-crop-pill" data-ratio="1.777778">16:9</button>
          <button type="button" class="tc-crop-pill" data-ratio="0.75">3:4</button>
          <button type="button" class="tc-crop-pill tc-crop-rot" id="tcCropRotate">↻ 90°</button>
        </div>

        <div class="tc-crop-bottom">
          <input type="text" id="tcCropCaption" class="tc-crop-caption" placeholder="Add a caption..." autocomplete="off" />
          <div class="tc-crop-actions">
            ${showStageBtn ? '<button type="button" class="tc-crop-btn-sec" id="tcCropStageBtn">Apply</button>' : ""}
            <button type="button" class="tc-crop-btn-pri" id="tcCropConfirmBtn">${primaryLabel}</button>
          </div>
        </div>
      `;

      document.body.appendChild(overlay);

      const stage = overlay.querySelector("#tcCropStage");
      const board = overlay.querySelector("#tcCropBoard");
      const canvas = overlay.querySelector("#tcCropCanvas");
      const box = overlay.querySelector("#tcCropBox");
      const captionInp = overlay.querySelector("#tcCropCaption");
      captionInp.value = opts.initialCaption || "";

      function getNaturalDims() {
        const swap = rotation % 180 !== 0;
        return {
          natW: swap ? img.naturalHeight : img.naturalWidth,
          natH: swap ? img.naturalWidth : img.naturalHeight
        };
      }

      function renderCropBox() {
        box.style.left = `${crop.x}px`;
        box.style.top = `${crop.y}px`;
        box.style.width = `${crop.w}px`;
        box.style.height = `${crop.h}px`;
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

      function layoutCanvas(resetSelection) {
        const rect = stage.getBoundingClientRect();
        const maxW = Math.max(160, rect.width - 28);
        const maxH = Math.max(160, rect.height - 28);
        const { natW, natH } = getNaturalDims();
        if (!natW || !natH) return;

        const scale = Math.min(maxW / natW, maxH / natH, 1);
        const nextW = Math.max(80, Math.round(natW * scale));
        const nextH = Math.max(80, Math.round(natH * scale));

        const prevW = dispW || nextW;
        const prevH = dispH || nextH;
        dispW = nextW;
        dispH = nextH;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(dispW * dpr);
        canvas.height = Math.round(dispH * dpr);
        canvas.style.width = `${dispW}px`;
        canvas.style.height = `${dispH}px`;
        board.style.width = `${dispW}px`;
        board.style.height = `${dispH}px`;

        const ctx = canvas.getContext("2d");
        ctx.save();
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((rotation * Math.PI) / 180);
        if (rotation % 180 !== 0) {
          ctx.drawImage(img, -canvas.height / 2, -canvas.width / 2, canvas.height, canvas.width);
        } else {
          ctx.drawImage(img, -canvas.width / 2, -canvas.height / 2, canvas.width, canvas.height);
        }
        ctx.restore();

        if (resetSelection) {
          fitBoxToRatio(aspectRatio);
        } else {
          const sx = dispW / prevW;
          const sy = dispH / prevH;
          crop.x = Math.max(0, Math.min(dispW - MIN_CROP_PX, crop.x * sx));
          crop.y = Math.max(0, Math.min(dispH - MIN_CROP_PX, crop.y * sy));
          crop.w = Math.max(MIN_CROP_PX, Math.min(dispW - crop.x, crop.w * sx));
          crop.h = Math.max(MIN_CROP_PX, Math.min(dispH - crop.y, crop.h * sy));
          renderCropBox();
        }
      }

      function onPointerDown(e) {
        const handleEl = e.target.closest("[data-handle]");
        const mode = handleEl ? handleEl.dataset.handle : "move";
        e.preventDefault();
        e.stopPropagation();
        try { box.setPointerCapture(e.pointerId); } catch (_) {}
        dragState = {
          pointerId: e.pointerId,
          mode,
          startX: e.clientX,
          startY: e.clientY,
          orig: { ...crop }
        };
      }

      function onPointerMove(e) {
        if (!dragState || e.pointerId !== dragState.pointerId) return;
        e.preventDefault();
        const dx = e.clientX - dragState.startX;
        const dy = e.clientY - dragState.startY;
        const o = dragState.orig;
        const mode = dragState.mode;

        if (mode === "move") {
          crop.x = Math.max(0, Math.min(dispW - o.w, o.x + dx));
          crop.y = Math.max(0, Math.min(dispH - o.h, o.y + dy));
          renderCropBox();
          return;
        }

        let left = o.x;
        let top = o.y;
        let right = o.x + o.w;
        let bottom = o.y + o.h;

        if (mode.includes("w")) left = Math.max(0, Math.min(right - MIN_CROP_PX, o.x + dx));
        if (mode.includes("e")) right = Math.min(dispW, Math.max(left + MIN_CROP_PX, o.x + o.w + dx));
        if (mode.includes("n")) top = Math.max(0, Math.min(bottom - MIN_CROP_PX, o.y + dy));
        if (mode.includes("s")) bottom = Math.min(dispH, Math.max(top + MIN_CROP_PX, o.y + o.h + dy));

        let nw = right - left;
        let nh = bottom - top;

        if (aspectRatio) {
          if (mode === "n" || mode === "s") {
            nw = nh * aspectRatio;
            const cx = o.x + o.w / 2;
            left = Math.max(0, Math.min(dispW - nw, cx - nw / 2));
            if (nw > dispW) {
              nw = dispW;
              nh = nw / aspectRatio;
              left = 0;
            }
            right = left + nw;
            if (mode === "n") top = Math.max(0, bottom - nh);
            else bottom = Math.min(dispH, top + nh);
          } else {
            nh = nw / aspectRatio;
            if (mode.includes("n")) {
              top = bottom - nh;
              if (top < 0) {
                top = 0;
                nh = bottom;
                nw = nh * aspectRatio;
                if (mode.includes("w")) left = right - nw;
                else right = left + nw;
              }
            } else {
              bottom = top + nh;
              if (bottom > dispH) {
                bottom = dispH;
                nh = bottom - top;
                nw = nh * aspectRatio;
                if (mode.includes("w")) left = right - nw;
                else right = left + nw;
              }
            }
          }
          if (left < 0) {
            left = 0;
            nw = right;
            nh = nw / aspectRatio;
            if (mode.includes("n")) top = bottom - nh;
            else bottom = top + nh;
          }
          if (right > dispW) {
            right = dispW;
            nw = right - left;
            nh = nw / aspectRatio;
            if (mode.includes("n")) top = bottom - nh;
            else bottom = top + nh;
          }
          if (nw < MIN_CROP_PX || nh < MIN_CROP_PX) return;
        }

        crop = { x: left, y: top, w: right - left, h: bottom - top };
        renderCropBox();
      }

      function onPointerUp(e) {
        if (!dragState || e.pointerId !== dragState.pointerId) return;
        try { box.releasePointerCapture(e.pointerId); } catch (_) {}
        dragState = null;
      }

      box.addEventListener("pointerdown", onPointerDown);
      box.addEventListener("pointermove", onPointerMove);
      box.addEventListener("pointerup", onPointerUp);
      box.addEventListener("pointercancel", onPointerUp);

      async function exportCroppedFile() {
        const { natW, natH } = getNaturalDims();
        const rx = Math.max(0, Math.min(1, crop.x / dispW));
        const ry = Math.max(0, Math.min(1, crop.y / dispH));
        const rw = Math.max(0.01, Math.min(1 - rx, crop.w / dispW));
        const rh = Math.max(0.01, Math.min(1 - ry, crop.h / dispH));

        const isUncropped = rx <= 0.015 && ry <= 0.015 && rw >= 0.97 && rh >= 0.97;
        const fastMaxDim = Math.min(typeof MAX_EXPORT_DIM === "number" ? MAX_EXPORT_DIM : 1600, 1600);

        // 0ms fast-path: if user didn't crop/rotate and image is already compact, send original directly
        if (rotation === 0 && isUncropped && Math.max(natW, natH) <= fastMaxDim && (file.size || 0) <= 2200000) {
          return file;
        }

        const scaleDown = Math.min(1, fastMaxDim / Math.max(natW, natH));
        const fullW = Math.max(1, Math.round(natW * scaleDown));
        const fullH = Math.max(1, Math.round(natH * scaleDown));
        const sw = Math.max(1, Math.round(rw * fullW));
        const sh = Math.max(1, Math.round(rh * fullH));

        const outCanvas = document.createElement("canvas");
        outCanvas.width = sw;
        outCanvas.height = sh;
        const octx = outCanvas.getContext("2d", { alpha: false });
        octx.imageSmoothingEnabled = true;
        octx.imageSmoothingQuality = "high";

        if (rotation === 0) {
          // Single-pass direct crop/resize (no double full-res canvas allocation)
          const srcX = Math.round(rx * natW);
          const srcY = Math.round(ry * natH);
          const srcW = Math.max(1, Math.round(rw * natW));
          const srcH = Math.max(1, Math.round(rh * natH));
          octx.drawImage(img, srcX, srcY, srcW, srcH, 0, 0, sw, sh);
        } else {
          const fullCanvas = document.createElement("canvas");
          fullCanvas.width = fullW;
          fullCanvas.height = fullH;
          const fctx = fullCanvas.getContext("2d", { alpha: false });
          fctx.translate(fullW / 2, fullH / 2);
          fctx.rotate((rotation * Math.PI) / 180);
          if (rotation % 180 !== 0) {
            fctx.drawImage(img, -fullH / 2, -fullW / 2, fullH, fullW);
          } else {
            fctx.drawImage(img, -fullW / 2, -fullH / 2, fullW, fullH);
          }
          octx.drawImage(fullCanvas, Math.round(rx * fullW), Math.round(ry * fullH), sw, sh, 0, 0, sw, sh);
          fullCanvas.width = 0;
          fullCanvas.height = 0;
        }

        // Always export fast Telegram-style JPEG (10x faster & smaller than PNG on mobile)
        const baseName = String(file.name || "photo").replace(/\.[^.]+$/, "");
        const outName = `${baseName}.jpg`;
        const blob = await new Promise((res) => outCanvas.toBlob((b) => res(b), "image/jpeg", 0.85));
        outCanvas.width = 0;
        outCanvas.height = 0;
        if (!blob) return file;
        return new File([blob], outName, { type: "image/jpeg", lastModified: Date.now() });
      }

      function onResize() {
        layoutCanvas(false);
      }
      function onKeyDown(e) {
        if (e.key === "Escape") closeModal(null);
      }

      function closeModal(result) {
        window.removeEventListener("resize", onResize);
        document.removeEventListener("keydown", onKeyDown);
        overlay.remove();
        cleanupImg();
        resolve(result);
      }

      async function confirmCrop(sendNow) {
        if (busy) return;
        busy = true;
        const confirmBtn = overlay.querySelector("#tcCropConfirmBtn");
        if (confirmBtn) {
          confirmBtn.disabled = true;
          confirmBtn.textContent = sendNow ? "Sending..." : "Applying...";
        }
        // Yield one frame so the button feedback paints immediately before canvas work
        await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
        try {
          const croppedFile = await exportCroppedFile();
          closeModal({
            file: croppedFile,
            sendNow: Boolean(sendNow),
            caption: captionInp.value.trim()
          });
        } catch (_) {
          closeModal({
            file,
            sendNow: Boolean(sendNow),
            caption: captionInp.value.trim()
          });
        }
      }

      overlay.querySelector("#tcCropCancel").onclick = () => closeModal(null);
      overlay.querySelector("#tcCropReset").onclick = () => {
        rotation = 0;
        aspectRatio = null;
        overlay.querySelectorAll("[data-ratio]").forEach((b) => {
          b.classList.toggle("active", b.dataset.ratio === "free");
        });
        layoutCanvas(true);
      };
      overlay.querySelector("#tcCropRotate").onclick = () => {
        rotation = (rotation + 90) % 360;
        layoutCanvas(true);
      };

      overlay.querySelectorAll("[data-ratio]").forEach((btn) => {
        btn.onclick = () => {
          overlay.querySelectorAll("[data-ratio]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          aspectRatio = btn.dataset.ratio === "free" ? null : parseFloat(btn.dataset.ratio);
          fitBoxToRatio(aspectRatio);
        };
      });

      const stageBtn = overlay.querySelector("#tcCropStageBtn");
      if (stageBtn) stageBtn.onclick = () => confirmCrop(false);
      overlay.querySelector("#tcCropConfirmBtn").onclick = () => confirmCrop(!opts.onlyApply);
      captionInp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          confirmCrop(!opts.onlyApply);
        }
      });

      window.addEventListener("resize", onResize);
      document.addEventListener("keydown", onKeyDown);
      requestAnimationFrame(() => layoutCanvas(true));
    });
  }

  // Capture-phase hook for #chat-file-input (quick photo icon & attach menu)
  document.addEventListener(
    "change",
    async (e) => {
      const inp = e.target;
      if (!inp || inp.id !== "chat-file-input") return;
      if (inp.__tcCropBypass) {
        inp.__tcCropBypass = false;
        return;
      }
      const file = inp.files && inp.files[0];
      if (!isCroppableImage(file)) return;

      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();

      const msgInp = document.getElementById("msg-input");
      const res = await open(file, {
        allowStage: false,
        initialCaption: msgInp ? msgInp.value : ""
      });

      if (!res || !res.file) {
        inp.value = "";
        return;
      }
      if (msgInp && typeof res.caption === "string") {
        msgInp.value = res.caption;
      }

      try {
        const dt = new DataTransfer();
        dt.items.add(res.file);
        inp.files = dt.files;
        inp.__tcCropBypass = true;
        inp.dispatchEvent(new Event("change", { bubbles: true }));
      } catch (_) {
        inp.value = "";
      }
    },
    true
  );


  // ==================== TELEGRAM-STYLE CIRCULAR AVATAR CROPPER + REALISTIC COVER STUDIO (v108) ====================
  const AVATAR_COVERS = [
    { id: "none", label: "Original", swatch: "linear-gradient(135deg,#2a3441,#1b2430)" },
    { id: "studio", label: "Studio", swatch: "radial-gradient(circle at 35% 25%,rgba(255,255,255,.35),#141c27 78%)" },
    { id: "darkfade", label: "Dark Fade", swatch: "linear-gradient(180deg,rgba(255,255,255,.12),#070b12 88%)" },
    { id: "golden", label: "Golden", swatch: "radial-gradient(circle at 80% 18%,rgba(255,196,105,.85),#3a1d0c 82%)" },
    { id: "softlight", label: "Soft Light", swatch: "radial-gradient(circle at 22% 16%,rgba(255,255,255,.78),#253244 82%)" },
    { id: "cool", label: "Cool Rim", swatch: "radial-gradient(circle at 18% 20%,rgba(90,190,255,.78),#0c182c 82%)" },
    { id: "glass", label: "Glass Ring", swatch: "radial-gradient(circle,transparent 55%,rgba(255,255,255,.55) 68%,#131c28 80%)" },
    { id: "noir", label: "Noir", swatch: "radial-gradient(circle at 50% 30%,#6b7280,#09090b 82%)" }
  ];

  function renderAvatarToContext(ctx, size, img, st) {
    const rot = ((st.rotation % 360) + 360) % 360;
    const natW = img.naturalWidth || img.width || 1;
    const natH = img.naturalHeight || img.height || 1;
    const effW = (rot === 90 || rot === 270) ? natH : natW;
    const effH = (rot === 90 || rot === 270) ? natW : natH;
    const baseScale = Math.max(size / effW, size / effH);
    const scale = baseScale * st.zoom;

    const drawnW = effW * scale;
    const drawnH = effH * scale;
    const maxPanX = Math.max(0, (drawnW - size) / 2) / size;
    const maxPanY = Math.max(0, (drawnH - size) / 2) / size;
    st.panX = Math.max(-maxPanX, Math.min(maxPanX, st.panX));
    st.panY = Math.max(-maxPanY, Math.min(maxPanY, st.panY));

    const t = st.cover === "none" ? 0 : Math.max(0, Math.min(1, st.coverStrength));

    ctx.save();
    ctx.fillStyle = "#0e1621";
    ctx.fillRect(0, 0, size, size);

    try {
      if (st.cover === "noir" && t > 0) {
        ctx.filter = `grayscale(${Math.round(t * 100)}%) contrast(${100 + Math.round(t * 16)}%)`;
      } else if (st.cover === "golden" && t > 0) {
        ctx.filter = `sepia(${Math.round(t * 20)}%) saturate(${100 + Math.round(t * 18)}%) contrast(${100 + Math.round(t * 6)}%)`;
      } else if (st.cover === "cool" && t > 0) {
        ctx.filter = `saturate(${100 + Math.round(t * 8)}%) contrast(${100 + Math.round(t * 9)}%) brightness(${100 + Math.round(t * 3)}%)`;
      } else if (st.cover === "studio" && t > 0) {
        ctx.filter = `contrast(${100 + Math.round(t * 10)}%) saturate(${100 + Math.round(t * 6)}%)`;
      } else {
        ctx.filter = "none";
      }
    } catch (_) {}

    ctx.translate(size / 2 + st.panX * size, size / 2 + st.panY * size);
    ctx.rotate((rot * Math.PI) / 180);
    ctx.drawImage(img, (-natW * scale) / 2, (-natH * scale) / 2, natW * scale, natH * scale);
    ctx.restore();

    if (t <= 0.001) return;

    ctx.save();
    if (st.cover === "studio") {
      const topLight = ctx.createRadialGradient(size * 0.35, size * 0.18, size * 0.04, size * 0.35, size * 0.18, size * 0.65);
      topLight.addColorStop(0, `rgba(255,255,255,${(0.18 * t).toFixed(3)})`);
      topLight.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = topLight;
      ctx.fillRect(0, 0, size, size);

      const vig = ctx.createRadialGradient(size * 0.5, size * 0.48, size * 0.28, size * 0.5, size * 0.5, size * 0.54);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, `rgba(4,8,16,${(0.56 * t).toFixed(3)})`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, size, size);
    } else if (st.cover === "darkfade") {
      const grad = ctx.createLinearGradient(0, size * 0.38, 0, size);
      grad.addColorStop(0, "rgba(5,9,18,0)");
      grad.addColorStop(0.65, `rgba(5,9,18,${(0.32 * t).toFixed(3)})`);
      grad.addColorStop(1, `rgba(4,7,14,${(0.76 * t).toFixed(3)})`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);

      const vig = ctx.createRadialGradient(size * 0.5, size * 0.46, size * 0.32, size * 0.5, size * 0.5, size * 0.55);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, `rgba(0,0,0,${(0.38 * t).toFixed(3)})`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, size, size);
    } else if (st.cover === "golden") {
      const sun = ctx.createRadialGradient(size * 0.82, size * 0.16, size * 0.03, size * 0.82, size * 0.16, size * 0.72);
      sun.addColorStop(0, `rgba(255,204,112,${(0.42 * t).toFixed(3)})`);
      sun.addColorStop(0.45, `rgba(255,152,72,${(0.16 * t).toFixed(3)})`);
      sun.addColorStop(1, "rgba(255,140,60,0)");
      ctx.fillStyle = sun;
      ctx.fillRect(0, 0, size, size);

      const warmShade = ctx.createLinearGradient(0, size * 0.5, 0, size);
      warmShade.addColorStop(0, "rgba(32,14,4,0)");
      warmShade.addColorStop(1, `rgba(28,12,4,${(0.46 * t).toFixed(3)})`);
      ctx.fillStyle = warmShade;
      ctx.fillRect(0, 0, size, size);
    } else if (st.cover === "softlight") {
      const bloom = ctx.createRadialGradient(size * 0.22, size * 0.14, size * 0.02, size * 0.22, size * 0.14, size * 0.72);
      bloom.addColorStop(0, `rgba(255,255,255,${(0.36 * t).toFixed(3)})`);
      bloom.addColorStop(0.5, `rgba(220,235,255,${(0.12 * t).toFixed(3)})`);
      bloom.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = bloom;
      ctx.fillRect(0, 0, size, size);

      const softBot = ctx.createLinearGradient(0, size * 0.55, 0, size);
      softBot.addColorStop(0, "rgba(10,16,28,0)");
      softBot.addColorStop(1, `rgba(10,16,28,${(0.32 * t).toFixed(3)})`);
      ctx.fillStyle = softBot;
      ctx.fillRect(0, 0, size, size);
    } else if (st.cover === "cool") {
      const rim = ctx.createRadialGradient(size * 0.16, size * 0.18, size * 0.03, size * 0.16, size * 0.18, size * 0.7);
      rim.addColorStop(0, `rgba(88,188,255,${(0.34 * t).toFixed(3)})`);
      rim.addColorStop(0.5, `rgba(56,120,235,${(0.12 * t).toFixed(3)})`);
      rim.addColorStop(1, "rgba(30,80,180,0)");
      ctx.fillStyle = rim;
      ctx.fillRect(0, 0, size, size);

      const vig = ctx.createRadialGradient(size * 0.52, size * 0.5, size * 0.28, size * 0.5, size * 0.5, size * 0.54);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, `rgba(6,14,32,${(0.52 * t).toFixed(3)})`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, size, size);
    } else if (st.cover === "glass") {
      const topGloss = ctx.createLinearGradient(0, 0, 0, size * 0.48);
      topGloss.addColorStop(0, `rgba(255,255,255,${(0.24 * t).toFixed(3)})`);
      topGloss.addColorStop(0.55, `rgba(255,255,255,${(0.05 * t).toFixed(3)})`);
      topGloss.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = topGloss;
      ctx.fillRect(0, 0, size, size);

      const vig = ctx.createRadialGradient(size * 0.5, size * 0.5, size * 0.34, size * 0.5, size * 0.5, size * 0.52);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, `rgba(0,0,0,${(0.36 * t).toFixed(3)})`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, size, size);

      const ringGrad = ctx.createLinearGradient(0, 0, size, size);
      ringGrad.addColorStop(0, `rgba(255,255,255,${(0.68 * t).toFixed(3)})`);
      ringGrad.addColorStop(0.45, `rgba(180,220,255,${(0.22 * t).toFixed(3)})`);
      ringGrad.addColorStop(1, `rgba(255,255,255,${(0.42 * t).toFixed(3)})`);
      ctx.strokeStyle = ringGrad;
      ctx.lineWidth = Math.max(2, size * 0.024);
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size * 0.476, 0, Math.PI * 2);
      ctx.stroke();
    } else if (st.cover === "noir") {
      const spot = ctx.createRadialGradient(size * 0.5, size * 0.3, size * 0.05, size * 0.5, size * 0.42, size * 0.58);
      spot.addColorStop(0, `rgba(255,255,255,${(0.14 * t).toFixed(3)})`);
      spot.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, size, size);

      const vig = ctx.createRadialGradient(size * 0.5, size * 0.5, size * 0.25, size * 0.5, size * 0.5, size * 0.54);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, `rgba(0,0,0,${(0.68 * t).toFixed(3)})`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, size, size);
    }
    ctx.restore();
  }

  function openAvatarEditor(file, opts) {
    opts = opts || {};
    if (!isCroppableImage(file)) {
      return Promise.resolve({ file });
    }

    return new Promise(async (resolve) => {
      let loaded;
      try {
        loaded = await loadImageFromFile(file);
      } catch (_) {
        resolve({ file });
        return;
      }

      const { img, cleanup: cleanupImg } = loaded;
      const st = {
        zoom: 1,
        rotation: 0,
        panX: 0,
        panY: 0,
        cover: "none",
        coverStrength: 0.68
      };

      const old = document.getElementById("tcAvEditOverlay");
      if (old) old.remove();

      const overlay = document.createElement("div");
      overlay.id = "tcAvEditOverlay";
      overlay.className = "tc-av-edit-overlay";
      overlay.innerHTML = `
        <div class="tc-av-edit-top">
          <button type="button" class="tc-av-topbtn" id="tcAvCancel">Cancel</button>
          <div class="tc-av-title">${opts.title || "Edit Profile Photo"}</div>
          <button type="button" class="tc-av-topbtn primary" id="tcAvApply">Set Photo</button>
        </div>

        <div class="tc-av-stage-wrap">
          <div class="tc-av-circle-stage" id="tcAvStage">
            <canvas id="tcAvCanvas" class="tc-av-canvas"></canvas>
            <div class="tc-av-ring-guide" id="tcAvGuide"></div>
          </div>
          <div class="tc-av-drag-hint">Drag to reposition • Pinch or slide to zoom</div>
        </div>

        <div class="tc-av-controls">
          <div class="tc-av-slider-row">
            <span class="tc-av-lbl">Zoom</span>
            <input type="range" id="tcAvZoom" min="1" max="3.5" step="0.01" value="1" />
            <button type="button" class="tc-av-mini-btn" id="tcAvRotate" title="Rotate 90°">↻ 90°</button>
            <button type="button" class="tc-av-mini-btn" id="tcAvReset" title="Reset">Reset</button>
          </div>

          <div class="tc-av-slider-row hidden" id="tcAvStrengthRow">
            <span class="tc-av-lbl">Cover</span>
            <input type="range" id="tcAvStrength" min="0.1" max="1" step="0.02" value="0.68" />
            <span class="tc-av-pct" id="tcAvStrengthPct">68%</span>
          </div>

          <div class="tc-av-cover-title">Realistic Cover & Lighting</div>
          <div class="tc-av-covers" id="tcAvCovers">
            ${AVATAR_COVERS.map((c) => `
              <button type="button" class="tc-av-cover-chip ${c.id === "none" ? "active" : ""}" data-av-cover="${c.id}">
                <span class="tc-av-swatch" style="background:${c.swatch}"></span>
                <span>${c.label}</span>
              </button>
            `).join("")}
          </div>
        </div>
      `;

      document.body.appendChild(overlay);

      const stage = overlay.querySelector("#tcAvStage");
      const canvas = overlay.querySelector("#tcAvCanvas");
      const zoomInp = overlay.querySelector("#tcAvZoom");
      const strRow = overlay.querySelector("#tcAvStrengthRow");
      const strInp = overlay.querySelector("#tcAvStrength");
      const strPct = overlay.querySelector("#tcAvStrengthPct");
      const applyBtn = overlay.querySelector("#tcAvApply");

      let stageSize = 290;
      let busy = false;

      function drawPreview() {
        const rect = stage.getBoundingClientRect();
        stageSize = Math.max(200, Math.round(rect.width || 290));
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const px = Math.round(stageSize * dpr);
        if (canvas.width !== px || canvas.height !== px) {
          canvas.width = px;
          canvas.height = px;
        }
        const ctx = canvas.getContext("2d");
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        renderAvatarToContext(ctx, stageSize, img, st);
      }

      // Pointer / Mouse drag + Touch 2-finger pinch zoom
      const activePts = new Map();
      let lastCenter = null;
      let lastDist = 0;

      function getPairStats() {
        const pts = Array.from(activePts.values());
        if (pts.length === 1) {
          return { cx: pts[0].x, cy: pts[0].y, dist: 0 };
        }
        const dx = pts[1].x - pts[0].x;
        const dy = pts[1].y - pts[0].y;
        return {
          cx: (pts[0].x + pts[1].x) / 2,
          cy: (pts[0].y + pts[1].y) / 2,
          dist: Math.hypot(dx, dy)
        };
      }

      stage.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        stage.setPointerCapture(e.pointerId);
        activePts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        const stats = getPairStats();
        lastCenter = { x: stats.cx, y: stats.cy };
        lastDist = stats.dist;
        stage.classList.add("is-dragging");
      });

      stage.addEventListener("pointermove", (e) => {
        if (!activePts.has(e.pointerId)) return;
        e.preventDefault();
        activePts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        const stats = getPairStats();
        if (lastCenter) {
          st.panX += (stats.cx - lastCenter.x) / stageSize;
          st.panY += (stats.cy - lastCenter.y) / stageSize;
        }
        if (activePts.size >= 2 && lastDist > 10 && stats.dist > 10) {
          st.zoom = Math.max(1, Math.min(3.5, st.zoom * (stats.dist / lastDist)));
          zoomInp.value = String(st.zoom.toFixed(2));
        }
        lastCenter = { x: stats.cx, y: stats.cy };
        lastDist = stats.dist;
        drawPreview();
      });

      function endPointer(e) {
        activePts.delete(e.pointerId);
        if (activePts.size === 0) {
          lastCenter = null;
          lastDist = 0;
          stage.classList.remove("is-dragging");
        } else {
          const stats = getPairStats();
          lastCenter = { x: stats.cx, y: stats.cy };
          lastDist = stats.dist;
        }
      }
      stage.addEventListener("pointerup", endPointer);
      stage.addEventListener("pointercancel", endPointer);

      stage.addEventListener("wheel", (e) => {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.12 : -0.12;
        st.zoom = Math.max(1, Math.min(3.5, st.zoom + delta));
        zoomInp.value = String(st.zoom.toFixed(2));
        drawPreview();
      }, { passive: false });

      zoomInp.oninput = () => {
        st.zoom = Math.max(1, Math.min(3.5, parseFloat(zoomInp.value) || 1));
        drawPreview();
      };

      strInp.oninput = () => {
        st.coverStrength = Math.max(0.1, Math.min(1, parseFloat(strInp.value) || 0.68));
        strPct.textContent = `${Math.round(st.coverStrength * 100)}%`;
        drawPreview();
      };

      overlay.querySelector("#tcAvRotate").onclick = () => {
        st.rotation = (st.rotation + 90) % 360;
        st.panX = 0;
        st.panY = 0;
        drawPreview();
      };

      overlay.querySelector("#tcAvReset").onclick = () => {
        st.zoom = 1;
        st.rotation = 0;
        st.panX = 0;
        st.panY = 0;
        st.cover = "none";
        st.coverStrength = 0.68;
        zoomInp.value = "1";
        strInp.value = "0.68";
        strPct.textContent = "68%";
        strRow.classList.add("hidden");
        overlay.querySelectorAll("[data-av-cover]").forEach((b) => {
          b.classList.toggle("active", b.dataset.avCover === "none");
        });
        drawPreview();
      };

      overlay.querySelector("#tcAvCovers").onclick = (e) => {
        const chip = e.target.closest("[data-av-cover]");
        if (!chip) return;
        st.cover = chip.dataset.avCover || "none";
        overlay.querySelectorAll("[data-av-cover]").forEach((b) => b.classList.remove("active"));
        chip.classList.add("active");
        strRow.classList.toggle("hidden", st.cover === "none");
        drawPreview();
      };

      function closeEditor(res) {
        window.removeEventListener("resize", drawPreview);
        document.removeEventListener("keydown", onKey);
        overlay.remove();
        cleanupImg();
        resolve(res);
      }

      function onKey(e) {
        if (e.key === "Escape") closeEditor(null);
      }

      overlay.querySelector("#tcAvCancel").onclick = () => closeEditor(null);

      applyBtn.onclick = async () => {
        if (busy) return;
        busy = true;
        applyBtn.disabled = true;
        applyBtn.textContent = "Saving...";
        await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
        try {
          const outSize = 1024;
          const outCanvas = document.createElement("canvas");
          outCanvas.width = outSize;
          outCanvas.height = outSize;
          const octx = outCanvas.getContext("2d", { alpha: false });
          renderAvatarToContext(octx, outSize, img, st);

          const blob = await new Promise((res) => outCanvas.toBlob((b) => res(b), "image/jpeg", 0.9));
          outCanvas.width = 0;
          outCanvas.height = 0;
          if (!blob) {
            closeEditor({ file, cover: st.cover });
            return;
          }
          const baseName = String(file.name || "avatar").replace(/\.[^.]+$/, "");
          const outFile = new File([blob], `${baseName}_avatar.jpg`, { type: "image/jpeg", lastModified: Date.now() });
          closeEditor({ file: outFile, cover: st.cover });
        } catch (_) {
          closeEditor({ file, cover: st.cover });
        }
      };

      window.addEventListener("resize", drawPreview);
      document.addEventListener("keydown", onKey);
      requestAnimationFrame(drawPreview);
    });
  }

  window.TCPhotoCropper = { open, openAvatarEditor, isCroppableImage };
})();
