(() => {
  "use strict";

  const PRESETS = [
    { id: "normal",  label: "Normal",  sub: "Original",     icon: "\uD83C\uDF99\uFE0F" },
    { id: "deep",    label: "Deep",    sub: "Heavy bass",   icon: "\uD83E\uDD81" },
    { id: "child",   label: "Child",   sub: "High pitch",   icon: "\uD83E\uDDD2" },
    { id: "privacy", label: "Privacy", sub: "Anonymous",    icon: "\uD83D\uDD75\uFE0F" },
    { id: "robot",   label: "Robot",   sub: "Sci-fi synth", icon: "\uD83E\uDD16" },
    { id: "radio",   label: "Radio",   sub: "Walkie",       icon: "\uD83D\uDCFB" },
    { id: "echo",    label: "Echo",    sub: "Hall reverb",  icon: "\uD83C\uDFDF\uFE0F" }
  ];

  // ===== DSP Helpers (16kHz Mono Float32Array) =====
  function sampleLinear(buf, idx) {
    const len = buf.length;
    if (idx < 0 || idx >= len) return 0;
    const i0 = idx | 0;
    if (i0 >= len - 1) return buf[len - 1];
    const frac = idx - i0;
    return buf[i0] + frac * (buf[i0 + 1] - buf[i0]);
  }

  // Dual-phasor Hann-windowed OLA pitch shifter (preserves exact speaking speed)
  function pitchShiftOLA(input, sr, pitch) {
    const len = input.length;
    const out = new Float32Array(len);
    const W = Math.max(256, Math.round(sr * 0.048)); // 48ms window
    const step = (1 - pitch) / W;
    let phasor = 0;

    for (let i = 0; i < len; i++) {
      phasor += step;
      phasor -= Math.floor(phasor);
      const p1 = phasor;
      const p2 = p1 >= 0.5 ? p1 - 0.5 : p1 + 0.5;

      const s1 = Math.sin(Math.PI * p1);
      const w1 = s1 * s1;
      const s2 = Math.sin(Math.PI * p2);
      const w2 = s2 * s2;

      const v1 = sampleLinear(input, i - p1 * W);
      const v2 = sampleLinear(input, i - p2 * W);
      out[i] = v1 * w1 + v2 * w2;
    }
    return out;
  }

  function lowPass1(input, sr, cutoffHz) {
    const out = new Float32Array(input.length);
    const rc = 1 / (2 * Math.PI * cutoffHz);
    const dt = 1 / sr;
    const alpha = dt / (rc + dt);
    let y = 0;
    for (let i = 0; i < input.length; i++) {
      y += alpha * (input[i] - y);
      out[i] = y;
    }
    return out;
  }

  function highPass1(input, sr, cutoffHz) {
    const out = new Float32Array(input.length);
    const rc = 1 / (2 * Math.PI * cutoffHz);
    const dt = 1 / sr;
    const alpha = rc / (rc + dt);
    let y = 0;
    let prevX = 0;
    for (let i = 0; i < input.length; i++) {
      const x = input[i];
      y = alpha * (y + x - prevX);
      prevX = x;
      out[i] = y;
    }
    return out;
  }

  function normalizeSoft(samples) {
    const out = new Float32Array(samples.length);
    let peak = 0;
    for (let i = 0; i < samples.length; i++) {
      const a = Math.abs(samples[i]);
      if (a > peak) peak = a;
    }
    if (peak < 1e-5) return out;
    const gain = peak > 0.92 ? 0.88 / peak : peak < 0.45 ? Math.min(3.5, 0.85 / peak) : 1.0;
    for (let i = 0; i < samples.length; i++) {
      const v = samples[i] * gain;
      out[i] = Math.abs(v) > 0.95 ? Math.tanh(v) : v;
    }
    return out;
  }

  function applyVoicePreset(rawSamples, sr, presetId) {
    if (!rawSamples || !rawSamples.length || presetId === "normal") {
      return rawSamples.slice();
    }

    if (presetId === "deep") {
      const shifted = pitchShiftOLA(rawSamples, sr, 0.74);
      const warmBass = lowPass1(shifted, sr, 340);
      const out = new Float32Array(shifted.length);
      for (let i = 0; i < shifted.length; i++) {
        out[i] = shifted[i] * 0.84 + warmBass[i] * 0.48;
      }
      return normalizeSoft(out);
    }

    if (presetId === "child") {
      const shifted = pitchShiftOLA(rawSamples, sr, 1.38);
      const clean = highPass1(shifted, sr, 210);
      const out = new Float32Array(clean.length);
      for (let i = 0; i < clean.length; i++) {
        out[i] = clean[i] * 1.1;
      }
      return normalizeSoft(out);
    }

    if (presetId === "privacy") {
      const shifted = pitchShiftOLA(rawSamples, sr, 0.85);
      const hp = highPass1(shifted, sr, 190);
      const bp = lowPass1(hp, sr, 3300);
      const out = new Float32Array(bp.length);
      for (let i = 0; i < bp.length; i++) {
        out[i] = Math.tanh(bp[i] * 1.45);
      }
      return normalizeSoft(out);
    }

    if (presetId === "robot") {
      const len = rawSamples.length;
      const combDelay = Math.max(1, Math.round(sr * 0.016));
      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) {
        const t = i / sr;
        const mod = 0.6 * Math.sin(2 * Math.PI * 56 * t) + 0.4 * Math.sin(2 * Math.PI * 112 * t);
        const wet = rawSamples[i] * mod;
        const comb = i >= combDelay ? out[i - combDelay] * 0.42 : 0;
        out[i] = wet * 0.78 + rawSamples[i] * 0.22 + comb;
      }
      return normalizeSoft(out);
    }

    if (presetId === "radio") {
      const hp = highPass1(rawSamples, sr, 420);
      const bp = lowPass1(hp, sr, 2400);
      const out = new Float32Array(bp.length);
      for (let i = 0; i < bp.length; i++) {
        const noise = (Math.random() * 2 - 1) * 0.004;
        out[i] = Math.tanh(bp[i] * 2.8) + noise;
      }
      return normalizeSoft(out);
    }

    if (presetId === "echo") {
      const tail = Math.round(sr * 0.48);
      const out = new Float32Array(rawSamples.length + tail);
      const d1 = Math.round(sr * 0.135);
      const d2 = Math.round(sr * 0.275);
      const d3 = Math.round(sr * 0.42);
      const softened = lowPass1(rawSamples, sr, 2800);
      for (let i = 0; i < out.length; i++) {
        let v = i < rawSamples.length ? rawSamples[i] : 0;
        if (i >= d1 && i - d1 < softened.length) v += softened[i - d1] * 0.44;
        if (i >= d2 && i - d2 < softened.length) v += softened[i - d2] * 0.28;
        if (i >= d3 && i - d3 < softened.length) v += softened[i - d3] * 0.16;
        out[i] = v;
      }
      return normalizeSoft(out);
    }

    return rawSamples.slice();
  }

  function encodeWavPreview(samples, rate) {
    let peak = 0;
    for (let i = 0; i < samples.length; i++) {
      const a = Math.abs(samples[i]);
      if (a > peak) peak = a;
    }
    const gain = peak > 0.005 && peak < 0.45 ? Math.min(4.0, 0.85 / peak) : 1.0;

    const buffer = new ArrayBuffer(44 + samples.length * 2);
    const view = new DataView(buffer);
    const writeStr = (off, s) => {
      for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
    };

    writeStr(0, "RIFF");
    view.setUint32(4, 36 + samples.length * 2, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, rate, true);
    view.setUint32(28, rate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, samples.length * 2, true);

    let idx = 44;
    for (let i = 0; i < samples.length; i++, idx += 2) {
      const s = Math.max(-1, Math.min(1, samples[i] * gain));
      view.setInt16(idx, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    }
    return new Blob([view], { type: "audio/wav" });
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ":" + (r < 10 ? "0" + r : r);
  }

  // ===== Preview & Voice Effect Modal =====
  const VC_ENABLED_KEY = "tc_voice_changer_enabled";

  function isEnabled() {
    try {
      return localStorage.getItem(VC_ENABLED_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function updateToggleBtnUI() {
    const btn = document.getElementById("tc-vc-toggle-btn");
    if (!btn) return;
    const on = isEnabled();
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.title = on ? "Voice Changer: ON (tap to disable)" : "Voice Changer: OFF (tap to enable)";
  }

  function setEnabled(val) {
    try {
      localStorage.setItem(VC_ENABLED_KEY, val ? "1" : "0");
    } catch (_) {}
    updateToggleBtnUI();
  }

  function toggleEnabled() {
    const next = !isEnabled();
    setEnabled(next);
    if (window.App && typeof window.App.showToast === "function") {
      window.App.showToast(
        next ? "Voice Changer ON (preview before send)" : "Voice Changer OFF (direct voice send)"
      );
    }
    return next;
  }

  function mountToggleBtn() {
    const wrap =
      document.getElementById("composer-input-wrap") ||
      document.querySelector(".composer-input-wrap");
    if (!wrap) return;

    let btn = document.getElementById("tc-vc-toggle-btn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "tc-vc-toggle-btn";
      btn.className = "icon-btn tc-vc-toggle-btn";
      btn.setAttribute("aria-label", "Toggle Voice Changer");
      btn.innerHTML =
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/>' +
          '<path d="M19 10v1a7 7 0 0 1-14 0v-1"/>' +
          '<path d="M4 6l1.5 1.5M20 6l-1.5 1.5M12 18v4"/>' +
        "</svg>" +
        '<span class="tc-vc-dot" aria-hidden="true"></span>';

      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleEnabled();
      });

      const plusBtn =
        document.getElementById("plus-attach-btn") ||
        document.getElementById("attach-btn");
      if (plusBtn && plusBtn.parentElement === wrap) {
        wrap.insertBefore(btn, plusBtn);
      } else {
        wrap.appendChild(btn);
      }
    }
    updateToggleBtnUI();
  }

  function bootToggleBtn() {
    mountToggleBtn();
    setTimeout(mountToggleBtn, 500);
    setTimeout(mountToggleBtn, 1500);
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", bootToggleBtn);
  } else {
    bootToggleBtn();
  }

  function openPreview(rawSamples, sampleRate, durationStr, forceOpen) {
    if (!forceOpen && !isEnabled()) {
      const sr0 = sampleRate || 16000;
      return Promise.resolve({
        preset: "normal",
        samples: rawSamples,
        durationStr: durationStr || formatSec(rawSamples.length / sr0)
      });
    }

    return new Promise((resolve) => {
      const existing = document.getElementById("tc-voice-changer-overlay");
      if (existing) existing.remove();

      const sr = sampleRate || 16000;
      const cache = new Map();
      cache.set("normal", rawSamples.slice());

      let selectedId = "normal";
      let previewAudio = null;
      let previewUrl = null;
      let isPlaying = false;
      let webCtx = null;
      let webSrc = null;
      let progressTimer = null;

      const overlay = document.createElement("div");
      overlay.id = "tc-voice-changer-overlay";
      overlay.className = "tc-vc-overlay";

      const durText = durationStr || formatSec(rawSamples.length / sr);
      const chipsHtml = PRESETS.map(
        (p) =>
          '<button type="button" class="tc-vc-chip' +
          (p.id === "normal" ? " active" : "") +
          '" data-vc-preset="' +
          p.id +
          '">' +
            '<span class="tc-vc-chip-ico">' + p.icon + "</span>" +
            '<span class="tc-vc-chip-name">' + p.label + "</span>" +
            '<span class="tc-vc-chip-sub">' + p.sub + "</span>" +
          "</button>"
      ).join("");

      overlay.innerHTML =
        '<div class="tc-vc-card" role="dialog" aria-modal="true" aria-label="Voice Changer">' +
          '<div class="tc-vc-head">' +
            '<div>' +
              '<div class="tc-vc-title">Voice Note Preview</div>' +
              '<div class="tc-vc-sub" id="tc-vc-status">Original voice &bull; ' + durText + "</div>" +
            "</div>" +
            '<button type="button" class="tc-vc-close" id="tc-vc-close" aria-label="Discard">&times;</button>' +
          "</div>" +
          '<div class="tc-vc-player">' +
            '<button type="button" class="tc-vc-play-btn" id="tc-vc-play-btn" aria-label="Play preview">&#9654;</button>' +
            '<div class="tc-vc-bar-wrap">' +
              '<div class="tc-vc-bar-track"><div class="tc-vc-bar-fill" id="tc-vc-bar-fill"></div></div>' +
              '<div class="tc-vc-meta"><span id="tc-vc-mode-badge">Normal</span><span id="tc-vc-time">' + durText + "</span></div>" +
            "</div>" +
          "</div>" +
          '<div class="tc-vc-grid" id="tc-vc-grid">' + chipsHtml + "</div>" +
          '<div class="tc-vc-actions">' +
            '<button type="button" class="tc-vc-btn tc-vc-discard" id="tc-vc-discard">Discard</button>' +
            '<button type="button" class="tc-vc-btn tc-vc-send" id="tc-vc-send">Send Voice &#10148;</button>' +
          "</div>" +
        "</div>";

      document.body.appendChild(overlay);

      const playBtn = overlay.querySelector("#tc-vc-play-btn");
      const barFill = overlay.querySelector("#tc-vc-bar-fill");
      const statusEl = overlay.querySelector("#tc-vc-status");
      const badgeEl = overlay.querySelector("#tc-vc-mode-badge");
      const timeEl = overlay.querySelector("#tc-vc-time");
      const gridEl = overlay.querySelector("#tc-vc-grid");

      function stopPlayback() {
        isPlaying = false;
        if (progressTimer) {
          clearInterval(progressTimer);
          progressTimer = null;
        }
        if (previewAudio) {
          try {
            previewAudio.pause();
            previewAudio.currentTime = 0;
          } catch (_) {}
          previewAudio = null;
        }
        if (webSrc) {
          try { webSrc.stop(); } catch (_) {}
          webSrc = null;
        }
        if (webCtx) {
          try { webCtx.close(); } catch (_) {}
          webCtx = null;
        }
        if (previewUrl) {
          try { URL.revokeObjectURL(previewUrl); } catch (_) {}
          previewUrl = null;
        }
        if (playBtn) playBtn.innerHTML = "&#9654;";
        if (barFill) barFill.style.width = "0%";
      }

      function getProcessed(id) {
        if (!cache.has(id)) {
          cache.set(id, applyVoicePreset(rawSamples, sr, id));
        }
        return cache.get(id);
      }

      async function startPlayback() {
        stopPlayback();
        const samples = getProcessed(selectedId);
        const wavBlob = encodeWavPreview(samples, sr);
        previewUrl = URL.createObjectURL(wavBlob);
        const totalSec = samples.length / sr;

        isPlaying = true;
        playBtn.innerHTML = "&#9632;";

        const audio = new Audio(previewUrl);
        previewAudio = audio;

        audio.ontimeupdate = () => {
          if (!isPlaying) return;
          const d = audio.duration && isFinite(audio.duration) ? audio.duration : totalSec;
          const pct = d > 0 ? Math.min(100, (audio.currentTime / d) * 100) : 0;
          barFill.style.width = pct + "%";
          timeEl.textContent = formatSec(audio.currentTime) + " / " + formatSec(d);
        };

        audio.onended = () => {
          stopPlayback();
          timeEl.textContent = formatSec(totalSec);
        };

        try {
          await audio.play();
        } catch (_) {
          // Fallback to WebAudio playback for strict WebViews
          try {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            webCtx = new Ctx();
            if (webCtx.state === "suspended") await webCtx.resume();
            const buf = webCtx.createBuffer(1, samples.length, sr);
            buf.getChannelData(0).set(samples);
            webSrc = webCtx.createBufferSource();
            webSrc.buffer = buf;
            webSrc.connect(webCtx.destination);
            const startedAt = Date.now();
            webSrc.onended = () => {
              stopPlayback();
              timeEl.textContent = formatSec(totalSec);
            };
            webSrc.start(0);
            progressTimer = setInterval(() => {
              if (!isPlaying) return;
              const elapsed = (Date.now() - startedAt) / 1000;
              const pct = totalSec > 0 ? Math.min(100, (elapsed / totalSec) * 100) : 0;
              barFill.style.width = pct + "%";
              timeEl.textContent = formatSec(elapsed) + " / " + formatSec(totalSec);
            }, 120);
          } catch (err) {
            stopPlayback();
          }
        }
      }

      playBtn.addEventListener("click", () => {
        if (isPlaying) {
          stopPlayback();
        } else {
          startPlayback();
        }
      });

      gridEl.addEventListener("click", (e) => {
        const chip = e.target.closest("[data-vc-preset]");
        if (!chip) return;
        const nextId = chip.getAttribute("data-vc-preset") || "normal";
        selectedId = nextId;

        gridEl.querySelectorAll(".tc-vc-chip").forEach((c) => {
          c.classList.toggle("active", c.getAttribute("data-vc-preset") === nextId);
        });

        const preset = PRESETS.find((p) => p.id === nextId) || PRESETS[0];
        badgeEl.textContent = preset.label;
        statusEl.textContent =
          nextId === "normal"
            ? "Original voice \u2022 " + durText
            : preset.label + " voice ready \u2022 Tap play to preview";

        // Auto-preview immediately on tap so user hears the selected voice
        startPlayback();
      });

      function finish(result) {
        stopPlayback();
        overlay.remove();
        resolve(result);
      }

      overlay.querySelector("#tc-vc-close").addEventListener("click", () => finish(null));
      overlay.querySelector("#tc-vc-discard").addEventListener("click", () => finish(null));
      overlay.querySelector("#tc-vc-send").addEventListener("click", () => {
        const finalSamples = getProcessed(selectedId);
        finish({
          preset: selectedId,
          samples: finalSamples,
          durationStr: formatSec(finalSamples.length / sr)
        });
      });
    });
  }

  window.TCVoiceChanger = {
    PRESETS,
    applyVoicePreset,
    openPreview,
    isEnabled,
    setEnabled,
    toggle: toggleEnabled
  };
})();
