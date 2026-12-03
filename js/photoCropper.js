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

  window.TCPhotoCropper = { open, isCroppableImage };
})();
