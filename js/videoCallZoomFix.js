/* =========================================================
   TELECLONE VIDEO CALL CAMERA ADJUST & ZOOM ENGINE (v162)
   Wide natural framing, hardware WebRTC zoom + fallback,
   Fit/Fill toggle, My Cam / Remote switch & pinch-to-zoom
   ========================================================= */
(() => {
  "use strict";
  if (window._tcVideoZoomV162) return;
  window._tcVideoZoomV162 = true;

  const PREF_KEY = "tc_vcall_cam_prefs_v1";
  const ICONS = {
    camAdj: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`,
    minus: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    reset: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/></svg>`,
    close: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`
  };

  function loadPrefs() {
    try {
      const p = JSON.parse(localStorage.getItem(PREF_KEY) || "{}");
      return {
        fitLocal: p.fitLocal !== undefined ? Boolean(p.fitLocal) : true,
        fitRemote: p.fitRemote !== undefined ? Boolean(p.fitRemote) : false
      };
    } catch (_) {
      return { fitLocal: true, fitRemote: false };
    }
  }

  function savePrefs(p) {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify(p));
    } catch (_) {}
  }

  const state = {
    overlay: null,
    panelOpen: false,
    target: "local", // "local" | "remote"
    localTrackId: "",
    hwZoom: null, // { min, max, step, current } | null
    localZoom: 1,
    remoteZoom: 1,
    prefs: loadPrefs(),
    pollTimer: 0,
    badgeTimer: 0
  };

  function findVideoOverlay() {
    const overlays = Array.from(document.querySelectorAll(".tc-vc-overlay"));
    for (const ov of overlays) {
      if (ov.classList.contains("hidden")) continue;
      if (ov.classList.contains("tc-vc-video-mode") || ov.querySelector("video")) {
        return ov;
      }
    }
    return null;
  }

  function getLocalVideoEl(ov) {
    if (!ov) return null;
    return (
      ov.querySelector("#tcLocalCallVideo") ||
      ov.querySelector(".tc-vc-local-vid") ||
      ov.querySelector("video.mirrored") ||
      null
    );
  }

  function getRemoteVideoEls(ov) {
    if (!ov) return [];
    const localEl = getLocalVideoEl(ov);
    return Array.from(ov.querySelectorAll("video")).filter((v) => v !== localEl);
  }

  function getLiveLocalTrack(ov) {
    const v = getLocalVideoEl(ov);
    const stream = v && v.srcObject;
    if (!stream || typeof stream.getVideoTracks !== "function") return null;
    const tracks = stream.getVideoTracks();
    return tracks.find((t) => t && t.readyState === "live") || null;
  }

  function inspectLocalTrack(ov) {
    const track = getLiveLocalTrack(ov);
    if (!track) return false;
    if (track.id === state.localTrackId) return false;

    state.localTrackId = track.id;
    state.hwZoom = null;

    let caps = null;
    try {
      if (typeof track.getCapabilities === "function") caps = track.getCapabilities();
    } catch (_) {}

    if (caps && caps.zoom && typeof caps.zoom.min === "number" && typeof caps.zoom.max === "number" && caps.zoom.max > caps.zoom.min) {
      const min = Number(caps.zoom.min);
      const max = Math.min(Number(caps.zoom.max), Math.max(min + 2, 6));
      const step = Number(caps.zoom.step) || 0.1;
      state.hwZoom = { min, max, step };
      state.localZoom = min;
      // Start camera at widest optical/hardware zoom to prevent zoomed-in start
      applyHardwareZoom(track, min);
    } else {
      state.localZoom = 1;
    }

    applyVisualTransforms(ov);
    syncPanelUI();
    return true;
  }

  function applyHardwareZoom(track, val) {
    if (!track || typeof track.applyConstraints !== "function") return;
    track.applyConstraints({ advanced: [{ zoom: val }] }).catch(() => {
      track.applyConstraints({ zoom: val }).catch(() => {});
    });
  }

  function applyVisualTransforms(ov) {
    if (!ov) return;
    ov.classList.toggle("tc-cam-fit-local", Boolean(state.prefs.fitLocal));
    ov.classList.toggle("tc-cam-fit-remote", Boolean(state.prefs.fitRemote));

    const localEl = getLocalVideoEl(ov);
    if (localEl) {
      const cssScale = state.hwZoom ? 1 : state.localZoom;
      localEl.style.setProperty("--tc-local-zoom", String(cssScale.toFixed(2)));
    }

    const remoteEls = getRemoteVideoEls(ov);
    remoteEls.forEach((rv) => {
      rv.style.setProperty("--tc-remote-zoom", String(state.remoteZoom.toFixed(2)));
    });
  }

  function getActiveRange() {
    if (state.target === "local" && state.hwZoom) {
      return {
        min: state.hwZoom.min,
        max: state.hwZoom.max,
        step: Math.max(0.05, Math.min(0.2, state.hwZoom.step)),
        val: state.localZoom,
        isHw: true
      };
    }
    return {
      min: 0.75,
      max: 3.0,
      step: 0.05,
      val: state.target === "local" ? state.localZoom : state.remoteZoom,
      isHw: false
    };
  }

  function setZoomValue(rawVal, showHud = false) {
    const ov = state.overlay;
    if (!ov) return;
    const range = getActiveRange();
    const clamped = Math.max(range.min, Math.min(range.max, Number(rawVal) || range.min));
    const rounded = Math.round(clamped * 20) / 20;

    if (state.target === "local") {
      state.localZoom = rounded;
      if (state.hwZoom) {
        const track = getLiveLocalTrack(ov);
        if (track) applyHardwareZoom(track, rounded);
      }
    } else {
      state.remoteZoom = rounded;
    }

    applyVisualTransforms(ov);
    syncPanelUI();
    if (showHud) flashZoomBadge(rounded);
  }

  function flashZoomBadge(val) {
    const ov = state.overlay;
    if (!ov) return;
    let hud = ov.querySelector("#tcCamZoomHud");
    if (!hud) {
      hud = document.createElement("div");
      hud.id = "tcCamZoomHud";
      hud.className = "tc-cam-zoom-hud";
      ov.appendChild(hud);
    }
    hud.textContent = `${val.toFixed(1)}x`;
    hud.classList.add("show");
    clearTimeout(state.badgeTimer);
    state.badgeTimer = setTimeout(() => hud.classList.remove("show"), 900);
  }

  function syncPanelUI() {
    const ov = state.overlay;
    if (!ov) return;

    const pillBtn = ov.querySelector("#tcCamAdjToggleBtn");
    const panel = ov.querySelector("#tcCamAdjPanel");
    const range = getActiveRange();
    const isFit = state.target === "local" ? state.prefs.fitLocal : state.prefs.fitRemote;

    if (pillBtn) {
      pillBtn.classList.toggle("active", state.panelOpen);
      const lbl = pillBtn.querySelector(".tc-cam-adj-pill-lbl");
      if (lbl) lbl.textContent = `${range.val.toFixed(1)}x`;
    }
    if (!panel) return;
    panel.classList.toggle("hidden", !state.panelOpen);

    const hasRemote = getRemoteVideoEls(ov).some((v) => v.srcObject);
    const targetWrap = panel.querySelector("#tcCamTargetRow");
    if (targetWrap) targetWrap.classList.toggle("hidden", !hasRemote);
    if (!hasRemote && state.target === "remote") state.target = "local";

    panel.querySelectorAll("[data-cam-target]").forEach((b) => {
      b.classList.toggle("active", b.dataset.camTarget === state.target);
    });
    panel.querySelectorAll("[data-cam-fit]").forEach((b) => {
      b.classList.toggle("active", (b.dataset.camFit === "fit") === isFit);
    });

    const slider = panel.querySelector("#tcCamZoomSlider");
    const valLbl = panel.querySelector("#tcCamZoomVal");
    const modeTag = panel.querySelector("#tcCamZoomModeTag");
    if (slider) {
      slider.min = String(range.min);
      slider.max = String(range.max);
      slider.step = String(range.step);
      slider.value = String(range.val);
    }
    if (valLbl) valLbl.textContent = `${range.val.toFixed(1)}x`;
    if (modeTag) {
      modeTag.textContent =
        state.target === "local"
          ? (range.isHw ? "Lens Zoom" : "Preview Zoom")
          : "View Zoom";
    }
  }

  function bindPinchZoom(ov) {
    if (ov._tcPinchBound) return;
    ov._tcPinchBound = true;

    let pinchStartDist = 0;
    let pinchStartZoom = 1;

    const getDist = (t1, t2) => Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);

    ov.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 2) return;
        if (e.target.closest(".tc-vc-controls, #tcCamAdjPanel, #tcCamAdjToggleBtn")) return;
        pinchStartDist = getDist(e.touches[0], e.touches[1]);
        const hasRemote = getRemoteVideoEls(ov).some((v) => v.srcObject);
        state.target = hasRemote && !e.target.closest(".tc-vc-pip-box") ? "remote" : "local";
        pinchStartZoom = getActiveRange().val;
      },
      { passive: true }
    );

    ov.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches.length !== 2 || !pinchStartDist) return;
        if (e.target.closest(".tc-vc-controls, #tcCamAdjPanel")) return;
        const dist = getDist(e.touches[0], e.touches[1]);
        const ratio = dist / Math.max(10, pinchStartDist);
        setZoomValue(pinchStartZoom * ratio, true);
      },
      { passive: true }
    );

    ov.addEventListener(
      "touchend",
      (e) => {
        if (e.touches.length < 2) pinchStartDist = 0;
      },
      { passive: true }
    );
  }

  function mountUI(ov) {
    if (!ov || ov.querySelector("#tcCamAdjToggleBtn")) return;

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.id = "tcCamAdjToggleBtn";
    toggleBtn.className = "tc-cam-adj-toggle";
    toggleBtn.title = "Adjust Camera Zoom & Framing";
    toggleBtn.innerHTML = `${ICONS.camAdj}<span class="tc-cam-adj-pill-lbl">1.0x</span>`;
    toggleBtn.onclick = (e) => {
      e.stopPropagation();
      inspectLocalTrack(ov);
      state.panelOpen = !state.panelOpen;
      syncPanelUI();
    };

    const panel = document.createElement("div");
    panel.id = "tcCamAdjPanel";
    panel.className = "tc-cam-adj-panel hidden";
    panel.innerHTML = `
      <div class="tc-cam-adj-head">
        <div class="tc-cam-adj-title-wrap">
          <span class="tc-cam-adj-title">Camera Adjust</span>
          <span class="tc-cam-adj-tag" id="tcCamZoomModeTag">Lens Zoom</span>
        </div>
        <button type="button" class="tc-cam-adj-close" id="tcCamAdjClose" aria-label="Close">${ICONS.close}</button>
      </div>

      <div class="tc-cam-adj-seg-row" id="tcCamTargetRow">
        <button type="button" class="tc-cam-seg-btn active" data-cam-target="local">My Camera</button>
        <button type="button" class="tc-cam-seg-btn" data-cam-target="remote">Caller View</button>
      </div>

      <div class="tc-cam-adj-slider-row">
        <button type="button" class="tc-cam-step-btn" id="tcCamMinus" aria-label="Zoom out">${ICONS.minus}</button>
        <input type="range" id="tcCamZoomSlider" class="tc-cam-slider" min="0.75" max="3" step="0.05" value="1" />
        <button type="button" class="tc-cam-step-btn" id="tcCamPlus" aria-label="Zoom in">${ICONS.plus}</button>
        <span class="tc-cam-val" id="tcCamZoomVal">1.0x</span>
      </div>

      <div class="tc-cam-adj-bottom">
        <div class="tc-cam-fit-group">
          <button type="button" class="tc-cam-chip" data-cam-fit="fit">Fit (Full)</button>
          <button type="button" class="tc-cam-chip" data-cam-fit="fill">Fill</button>
        </div>
        <button type="button" class="tc-cam-reset-btn" id="tcCamResetBtn" title="Reset Camera">${ICONS.reset}<span>Reset</span></button>
      </div>
    `;

    panel.addEventListener("click", (e) => e.stopPropagation());
    panel.querySelector("#tcCamAdjClose").onclick = () => {
      state.panelOpen = false;
      syncPanelUI();
    };

    panel.querySelectorAll("[data-cam-target]").forEach((btn) => {
      btn.onclick = () => {
        state.target = btn.dataset.camTarget;
        syncPanelUI();
      };
    });

    panel.querySelectorAll("[data-cam-fit]").forEach((btn) => {
      btn.onclick = () => {
        const wantFit = btn.dataset.camFit === "fit";
        if (state.target === "local") state.prefs.fitLocal = wantFit;
        else state.prefs.fitRemote = wantFit;
        savePrefs(state.prefs);
        applyVisualTransforms(ov);
        syncPanelUI();
      };
    });

    const slider = panel.querySelector("#tcCamZoomSlider");
    slider.addEventListener("input", () => setZoomValue(slider.value, false));

    panel.querySelector("#tcCamMinus").onclick = () => {
      const r = getActiveRange();
      setZoomValue(r.val - 0.15, true);
    };
    panel.querySelector("#tcCamPlus").onclick = () => {
      const r = getActiveRange();
      setZoomValue(r.val + 0.15, true);
    };
    panel.querySelector("#tcCamResetBtn").onclick = () => {
      if (state.target === "local") {
        state.prefs.fitLocal = true;
        savePrefs(state.prefs);
        setZoomValue(state.hwZoom ? state.hwZoom.min : 1.0, true);
      } else {
        state.prefs.fitRemote = false;
        savePrefs(state.prefs);
        setZoomValue(1.0, true);
      }
    };

    ov.appendChild(toggleBtn);
    ov.appendChild(panel);
    bindPinchZoom(ov);
    applyVisualTransforms(ov);
    syncPanelUI();
  }

  function checkCallState() {
    const ov = findVideoOverlay();
    if (!ov) {
      if (state.overlay) {
        state.overlay = null;
        state.panelOpen = false;
        state.localTrackId = "";
        state.hwZoom = null;
        state.localZoom = 1;
        state.remoteZoom = 1;
        clearInterval(state.pollTimer);
        state.pollTimer = 0;
      }
      return;
    }

    if (state.overlay !== ov) {
      state.overlay = ov;
      state.panelOpen = false;
      state.localTrackId = "";
      state.hwZoom = null;
      state.localZoom = 1;
      state.remoteZoom = 1;
      mountUI(ov);
      inspectLocalTrack(ov);
      clearInterval(state.pollTimer);
      state.pollTimer = setInterval(() => {
        if (!state.overlay || !document.body.contains(state.overlay)) {
          checkCallState();
          return;
        }
        mountUI(state.overlay);
        inspectLocalTrack(state.overlay);
        applyVisualTransforms(state.overlay);
      }, 700);
    } else {
      mountUI(ov);
      inspectLocalTrack(ov);
    }
  }

  function boot() {
    checkCallState();
    const obs = new MutationObserver(() => checkCallState());
    obs.observe(document.body, { childList: true, subtree: false });
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
