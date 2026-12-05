(function () {
  if (window.__tcConfCallLoaded) return;
  window.__tcConfCallLoaded = true;

  const ICONS = {
    micOn: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>`,
    micOff: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="1" y1="1" x2="23" y2="23"></line><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"></path><path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>`,
    camOn: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>`,
    camOff: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2m5.66 0H14a2 2 0 0 1 2 2v3.34l1 1L23 7v10"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`,
    flip: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"></polyline><polyline points="23 20 23 14 17 14"></polyline><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4-4.64 4.36A9 9 0 0 1 3.51 15"></path></svg>`,
    filter: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z"></path><path d="M5 18l.8 2L7.8 21l-2 .8L5 24l-.8-2.2-2-.8 2-.8L5 18z"></path><path d="M19 15l.7 1.7 1.7.7-1.7.7L19 19.8l-.7-1.7-1.7-.7 1.7-.7L19 15z"></path></svg>`,
    hold: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect></svg>`,
    rec: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="12" r="7"></circle></svg>`,
    addUser: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg>`,
    speaker: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`,
    phone: `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>`,
    minimize: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>`
  };

  // ===== Live Camera Filter Presets (Sent over WebRTC to remote peer too!) =====
  const CAM_FILTERS = [
    { id: "none", label: "Normal", css: "none", swatch: "linear-gradient(135deg,#64748b,#334155)" },
    { id: "beauty", label: "Glow", css: "brightness(1.09) contrast(1.03) saturate(1.16)", swatch: "linear-gradient(135deg,#fbcfe8,#f472b6)" },
    { id: "warm", label: "Warm", css: "sepia(0.28) saturate(1.38) brightness(1.05)", swatch: "linear-gradient(135deg,#fb923c,#ea580c)" },
    { id: "cool", label: "Cool", css: "hue-rotate(14deg) saturate(1.18) brightness(1.04) contrast(1.05)", swatch: "linear-gradient(135deg,#38bdf8,#2563eb)" },
    { id: "vivid", label: "Vivid", css: "saturate(1.65) contrast(1.14) brightness(1.04)", swatch: "linear-gradient(135deg,#a855f7,#ec4899)" },
    { id: "cinema", label: "Cinema", css: "contrast(1.24) saturate(0.82) sepia(0.18) brightness(0.95)", swatch: "linear-gradient(135deg,#0f766e,#1e293b)" },
    { id: "vintage", label: "Vintage", css: "sepia(0.56) contrast(1.08) brightness(0.96)", swatch: "linear-gradient(135deg,#d97706,#78350f)" },
    { id: "bw", label: "B&W", css: "grayscale(1) contrast(1.18)", swatch: "linear-gradient(135deg,#e5e7eb,#374151)" },
    { id: "noir", label: "Noir", css: "grayscale(1) contrast(1.5) brightness(0.88)", swatch: "linear-gradient(135deg,#4b5563,#030712)" }
  ];

  const camFilter = {
    currentId: "none",
    rawTrack: null,
    outTrack: null,
    srcVideo: null,
    canvas: null,
    ctx: null,
    timer: null,
    getPreset(id) {
      return CAM_FILTERS.find((f) => f.id === id) || CAM_FILTERS[0];
    },
    getCss(id) {
      return this.getPreset(id || this.currentId).css;
    },
    _stopCanvasLoop() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
      if (this.outTrack) {
        try { this.outTrack.stop(); } catch (_) {}
        this.outTrack = null;
      }
      if (this.srcVideo) {
        try { this.srcVideo.pause(); this.srcVideo.srcObject = null; } catch (_) {}
        this.srcVideo = null;
      }
      this.canvas = null;
      this.ctx = null;
    },
    stopAll(stopRaw = false) {
      this._stopCanvasLoop();
      if (stopRaw && this.rawTrack) {
        try { this.rawTrack.stop(); } catch (_) {}
      }
      this.rawTrack = null;
      this.currentId = "none";
    },
    async _swapTrackOnTargets(newTrack, localStream, getPeers) {
      if (!newTrack) return;
      if (localStream) {
        localStream.getVideoTracks().forEach((t) => {
          if (t !== newTrack) localStream.removeTrack(t);
        });
        if (!localStream.getVideoTracks().includes(newTrack)) {
          localStream.addTrack(newTrack);
        }
      }
      const peers = typeof getPeers === "function" ? getPeers() : [];
      for (const pc of peers) {
        if (!pc || pc.connectionState === "closed") continue;
        const sender = pc.getSenders().find((s) => s.track && s.track.kind === "video");
        if (sender) {
          try { await sender.replaceTrack(newTrack); } catch (_) {}
        }
      }
    },
    async apply(filterId, localStream, getPeers, enabledFlag = true) {
      const preset = this.getPreset(filterId);
      if (!localStream) {
        this.currentId = preset.id;
        return;
      }

      const curVTrack = localStream.getVideoTracks()[0];
      if (!this.rawTrack && curVTrack && curVTrack !== this.outTrack) {
        this.rawTrack = curVTrack;
      }
      if (!this.rawTrack) {
        this.currentId = preset.id;
        return;
      }

      this.currentId = preset.id;

      // Turn filter OFF -> restore raw hardware camera track directly
      if (preset.id === "none") {
        const raw = this.rawTrack;
        raw.enabled = Boolean(enabledFlag);
        await this._swapTrackOnTargets(raw, localStream, getPeers);
        this._stopCanvasLoop();
        return;
      }

      // If canvas pipeline is already live, updating currentId changes filter immediately!
      if (this.outTrack && this.outTrack.readyState === "live" && this.timer) {
        this.outTrack.enabled = Boolean(enabledFlag);
        return;
      }

      // Start canvas filter pipeline
      try {
        const vid = document.createElement("video");
        vid.muted = true;
        vid.playsInline = true;
        vid.autoplay = true;
        vid.srcObject = new MediaStream([this.rawTrack]);
        await vid.play().catch(() => {});

        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        canvas.width = 480;
        canvas.height = 640;

        const drawFrame = () => {
          if (!vid || vid.readyState < 2) return;
          const vw = vid.videoWidth || 480;
          const vh = vid.videoHeight || 640;
          const maxDim = 640;
          const scale = Math.min(1, maxDim / Math.max(vw, vh));
          const tw = Math.max(2, Math.round(vw * scale));
          const th = Math.max(2, Math.round(vh * scale));
          if (canvas.width !== tw || canvas.height !== th) {
            canvas.width = tw;
            canvas.height = th;
          }
          ctx.save();
          ctx.filter = this.getCss(this.currentId);
          ctx.drawImage(vid, 0, 0, tw, th);
          ctx.restore();
        };

        drawFrame();
        this.srcVideo = vid;
        this.canvas = canvas;
        this.ctx = ctx;
        this.timer = setInterval(drawFrame, 42); // ~24fps smooth on mobile & desktop

        const capStream = canvas.captureStream ? canvas.captureStream(24) : null;
        const outTrack = capStream && capStream.getVideoTracks()[0];
        if (!outTrack) {
          this._stopCanvasLoop();
          return;
        }
        outTrack.enabled = Boolean(enabledFlag);
        this.outTrack = outTrack;
        await this._swapTrackOnTargets(outTrack, localStream, getPeers);
      } catch (_) {
        this._stopCanvasLoop();
      }
    },
    async replaceCameraTrack(newRawTrack, localStream, getPeers, enabledFlag = true) {
      if (!newRawTrack) return;
      const oldRaw = this.rawTrack;
      this.rawTrack = newRawTrack;
      newRawTrack.enabled = Boolean(enabledFlag);

      if (this.currentId !== "none" && this.srcVideo && this.outTrack && this.outTrack.readyState === "live") {
        // Hot-swap source video inside active canvas pipeline -> filter stays active seamlessly!
        this.srcVideo.srcObject = new MediaStream([newRawTrack]);
        await this.srcVideo.play().catch(() => {});
        this.outTrack.enabled = Boolean(enabledFlag);
        if (oldRaw && oldRaw !== newRawTrack) {
          try { oldRaw.stop(); } catch (_) {}
        }
        return;
      }

      await this._swapTrackOnTargets(newRawTrack, localStream, getPeers);
      if (oldRaw && oldRaw !== newRawTrack) {
        try { oldRaw.stop(); } catch (_) {}
      }
    },
    setEnabled(enabledFlag) {
      if (this.rawTrack) this.rawTrack.enabled = Boolean(enabledFlag);
      if (this.outTrack) this.outTrack.enabled = Boolean(enabledFlag);
    },
    buildBarHtml(activeId) {
      return `
        <div class="tc-filter-strip" id="tcCamFilterStrip">
          ${CAM_FILTERS.map(
            (f) => `
              <button type="button" class="tc-filter-chip ${f.id === (activeId || "none") ? "active" : ""}" data-filter-id="${f.id}">
                <span class="tc-filter-dot" style="background:${f.swatch}"></span>
                <span>${f.label}</span>
              </button>
            `
          ).join("")}
        </div>
      `;
    }
  };

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function toast(msg) {
    if (!msg) return;
    if (window.UI && typeof window.UI.showToast === "function") {
      window.UI.showToast(msg);
      return;
    }
    const old = document.getElementById("tcConfToast");
    if (old) old.remove();
    const t = document.createElement("div");
    t.id = "tcConfToast";
    t.textContent = msg;
    t.style.cssText = "position:fixed;bottom:84px;left:50%;transform:translateX(-50%);background:rgba(20,22,28,.95);color:#fff;padding:10px 18px;border-radius:999px;font-size:13px;z-index:999999;border:1px solid rgba(255,255,255,.12);";
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }

  function fmtDur(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function sendSig(payload) {
    if (window.TCVoiceCall && typeof window.TCVoiceCall.sendSignal === "function") {
      window.TCVoiceCall.sendSignal(payload);
    } else if (window.TCLive && typeof window.TCLive.send === "function") {
      window.TCLive.send(payload);
    }
  }

  async function getIce() {
    if (window.TCVoiceCall && typeof window.TCVoiceCall.loadIceServers === "function") {
      return await window.TCVoiceCall.loadIceServers();
    }
    return [{ urls: "stun:stun.l.google.com:19302" }];
  }

  function getStoreObj() {
    return window.Store || window.AppStore || null;
  }

  // ===== Mixed Audio + Optional Video Call Recorder (1-on-1 & Conference) =====
  let recState = null;

  function drawCover(ctx, videoEl, x, y, w, h) {
    const vw = videoEl.videoWidth || 0;
    const vh = videoEl.videoHeight || 0;
    if (!vw || !vh) return;
    const scale = Math.max(w / vw, h / vh);
    const sw = w / scale;
    const sh = h / scale;
    const sx = (vw - sw) / 2;
    const sy = (vh - sh) / 2;
    ctx.drawImage(videoEl, sx, sy, sw, sh, x, y, w, h);
  }

  function startMixedRecording(initialStreams, labelName, onTick, opts = {}) {
    if (recState) return true;
    const streams = (initialStreams || []).filter((s) => s && s.getAudioTracks && s.getAudioTracks().length > 0);
    if (!streams.length) {
      toast("Audio stream ready nahi hai");
      return false;
    }
    const wantVideo = Boolean(opts && opts.isVideo);
    const mode = (opts && opts.mode) || "single";

    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      const ctx = new AC();
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      const dest = ctx.createMediaStreamDestination();
      const sources = new Map();

      const addStream = (key, stream) => {
        if (!stream || sources.has(key)) return;
        try {
          if (!stream.getAudioTracks().length) return;
          const src = ctx.createMediaStreamSource(stream);
          src.connect(dest);
          sources.set(key, src);
        } catch (_) {}
      };

      streams.forEach((s, idx) => addStream(`init_${idx}`, s));

      const outStream = new MediaStream();
      dest.stream.getAudioTracks().forEach((t) => outStream.addTrack(t));

      let vidDrawTimer = null;
      let vidTrack = null;
      let hasVideoRec = false;

      if (wantVideo) {
        try {
          const isPortrait = window.innerHeight >= window.innerWidth;
          const rc = document.createElement("canvas");
          rc.width = isPortrait ? 540 : 960;
          rc.height = isPortrait ? 960 : 540;
          const rctx = rc.getContext("2d");

          const paintVideoFrame = () => {
            rctx.fillStyle = "#0b0e14";
            rctx.fillRect(0, 0, rc.width, rc.height);

            if (mode === "conference") {
              const vids = Array.from(document.querySelectorAll("#tcConfOverlay video")).filter(
                (v) => v.readyState >= 2 && v.videoWidth > 0
              );
              if (vids.length) {
                const cols = vids.length <= 1 ? 1 : 2;
                const rows = Math.ceil(vids.length / cols);
                const cw = rc.width / cols;
                const ch = rc.height / rows;
                vids.forEach((v, idx) => {
                  const col = idx % cols;
                  const row = Math.floor(idx / cols);
                  drawCover(rctx, v, col * cw + 2, row * ch + 2, cw - 4, ch - 4);
                });
              }
            } else {
              const remV = document.getElementById("tcRemoteCallVideo");
              const locV = document.getElementById("tcLocalCallVideo");
              if (remV && remV.readyState >= 2 && remV.videoWidth > 0) {
                drawCover(rctx, remV, 0, 0, rc.width, rc.height);
              }
              if (locV && locV.readyState >= 2 && locV.videoWidth > 0) {
                const pw = Math.round(rc.width * 0.28);
                const ph = Math.round(rc.height * 0.24);
                const px = rc.width - pw - 16;
                const py = rc.height - ph - 16;
                rctx.strokeStyle = "rgba(255,255,255,0.45)";
                rctx.lineWidth = 3;
                drawCover(rctx, locV, px, py, pw, ph);
                rctx.strokeRect(px, py, pw, ph);
              }
            }
          };

          paintVideoFrame();
          vidDrawTimer = setInterval(paintVideoFrame, 50); // 20fps
          const cStream = rc.captureStream ? rc.captureStream(20) : null;
          vidTrack = cStream && cStream.getVideoTracks()[0];
          if (vidTrack) {
            outStream.addTrack(vidTrack);
            hasVideoRec = true;
          }
        } catch (_) {
          if (vidDrawTimer) clearInterval(vidDrawTimer);
          vidDrawTimer = null;
        }
      }

      const mimeCandidates = hasVideoRec
        ? ["video/webm;codecs=vp8,opus", "video/webm", "video/mp4", ""]
        : ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", ""];
      let mime = "";
      for (const m of mimeCandidates) {
        if (!m || (window.MediaRecorder && MediaRecorder.isTypeSupported(m))) {
          mime = m;
          break;
        }
      }

      const mr = mime ? new MediaRecorder(outStream, { mimeType: mime }) : new MediaRecorder(outStream);
      const chunks = [];
      mr.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };
      mr.onstop = () => {
        if (vidDrawTimer) clearInterval(vidDrawTimer);
        if (vidTrack) {
          try { vidTrack.stop(); } catch (_) {}
        }
        try {
          if (chunks.length > 0) {
            const blob = new Blob(chunks, { type: mime || (hasVideoRec ? "video/webm" : "audio/webm") });
            const ext = (mime || "").includes("mp4") ? (hasVideoRec ? "mp4" : "m4a") : "webm";
            const d = new Date();
            const pad = (n) => String(n).padStart(2, "0");
            const stamp = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
            const safeName = String(labelName || "Call").replace(/[^a-zA-Z0-9_-]+/g, "_").slice(0, 24);
            const filename = `TeleClone-${safeName}-${stamp}.${ext}`;
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            setTimeout(() => {
              a.remove();
              URL.revokeObjectURL(url);
            }, 3000);
            toast(`Recording saved: ${filename}`);
          }
        } catch (_) {}
        try { ctx.close(); } catch (_) {}
      };

      mr.start(1000);
      const startedAt = Date.now();
      const timer = setInterval(() => {
        if (onTick && recState) onTick(Math.floor((Date.now() - startedAt) / 1000));
      }, 1000);

      recState = { mr, ctx, dest, addStream, timer, startedAt, vidDrawTimer, vidTrack };
      toast(hasVideoRec ? "Video call recording started" : "Call recording started");
      return true;
    } catch (_) {
      toast("Recording supported nahi hai is browser par");
      return false;
    }
  }

  function stopMixedRecording(silent) {
    if (!recState) return false;
    const st = recState;
    recState = null;
    clearInterval(st.timer);
    if (st.vidDrawTimer) clearInterval(st.vidDrawTimer);
    try {
      if (st.mr && st.mr.state !== "inactive") st.mr.stop();
    } catch (_) {
      try { st.ctx.close(); } catch (__) {}
    }
    if (!silent) toast("Stopping recording...");
    return true;
  }

  function isMixedRecording() {
    return Boolean(recState);
  }

  function getRecordingElapsed() {
    return recState ? Math.floor((Date.now() - recState.startedAt) / 1000) : 0;
  }

  function attachStreamToActiveRecording(key, stream) {
    if (recState && recState.addStream && stream) {
      recState.addStream(key, stream);
    }
  }

  // ===== Conference / Group Call State (Audio + Video) =====
  let activeConf = null;
  let pendingInvite = null;
  let inviteRingInterval = null;
  let speakingInterval = null;
  let speakCtx = null;
  const activeGroupCalls = {};
  let pendingContactsCb = null;

  function stopInviteRing() {
    if (inviteRingInterval) {
      clearInterval(inviteRingInterval);
      inviteRingInterval = null;
    }
  }

  function playInviteRing() {
    stopInviteRing();
    const beep = () => {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        const c = new AC();
        [523.25, 659.25].forEach((freq, i) => {
          const o = c.createOscillator();
          const g = c.createGain();
          o.type = "sine";
          o.frequency.value = freq;
          g.gain.setValueAtTime(0.06, c.currentTime + i * 0.16);
          g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + i * 0.16 + 0.15);
          o.connect(g);
          g.connect(c.destination);
          o.start(c.currentTime + i * 0.16);
          o.stop(c.currentTime + i * 0.16 + 0.16);
        });
        setTimeout(() => c.close().catch(() => {}), 700);
      } catch (_) {}
    };
    beep();
    inviteRingInterval = setInterval(beep, 2400);
  }

  async function acquireConfMedia(wantVideo, facingMode = "user") {
    const audioCfg = { echoCancellation: true, noiseSuppression: true, autoGainControl: true };
    if (wantVideo) {
      try {
        return await navigator.mediaDevices.getUserMedia({
          audio: audioCfg,
          video: { facingMode, width: { ideal: 640 }, height: { ideal: 480 } }
        });
      } catch (_) {
        try {
          return await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
        } catch (__) {
          toast("Camera available nahi — audio-only join ho raha hai");
        }
      }
    }
    try {
      return await navigator.mediaDevices.getUserMedia({ audio: audioCfg, video: false });
    } catch (_) {
      return await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
    }
  }

  function getConfPeersList() {
    if (!activeConf) return [];
    const arr = [];
    activeConf.peers.forEach((p) => {
      if (p.pc) arr.push(p.pc);
    });
    return arr;
  }

  function getAudioBin() {
    let bin = document.getElementById("tcConfAudioBin");
    if (!bin) {
      bin = document.createElement("div");
      bin.id = "tcConfAudioBin";
      bin.style.display = "none";
      document.body.appendChild(bin);
    }
    return bin;
  }

  function attachSpeakingAnalyser(key, stream) {
    if (!stream || !stream.getAudioTracks().length) return null;
    try {
      if (!speakCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        speakCtx = new AC();
      }
      if (speakCtx.state === "suspended") speakCtx.resume().catch(() => {});
      const src = speakCtx.createMediaStreamSource(stream);
      const analyser = speakCtx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
      return { analyser, data: new Uint8Array(analyser.frequencyBinCount) };
    } catch (_) {
      return null;
    }
  }

  function startSpeakingMonitor() {
    if (speakingInterval) clearInterval(speakingInterval);
    speakingInterval = setInterval(() => {
      if (!activeConf) return;
      const checkLevel = (an) => {
        if (!an) return false;
        an.analyser.getByteTimeDomainData(an.data);
        let sum = 0;
        for (let i = 0; i < an.data.length; i++) {
          const v = (an.data[i] - 128) / 128;
          sum += v * v;
        }
        return Math.sqrt(sum / an.data.length) > 0.035;
      };

      const selfTile = document.querySelector(`.tc-conf-tile[data-uid="self"]`);
      if (selfTile) {
        const speaking = !activeConf.muted && !activeConf.onHold && checkLevel(activeConf.selfAnalyser);
        selfTile.classList.toggle("speaking", speaking);
      }

      activeConf.peers.forEach((p, uid) => {
        const tile = document.querySelector(`.tc-conf-tile[data-uid="${uid}"]`);
        if (tile) {
          const speaking = !p.muted && !p.onHold && !activeConf.onHold && checkLevel(p.analyser);
          tile.classList.toggle("speaking", speaking);
        }
      });
    }, 180);
  }

  function attachConfVideos() {
    if (!activeConf || activeConf.callType !== "video") return;
    const selfVid = document.getElementById("tcConfSelfVideo");
    if (selfVid && activeConf.localStream && activeConf.localStream.getVideoTracks().length) {
      if (selfVid.srcObject !== activeConf.localStream) {
        selfVid.srcObject = activeConf.localStream;
      }
      selfVid.play().catch(() => {});
    }
    activeConf.peers.forEach((p, uid) => {
      const pv = document.getElementById(`tcConfPeerVideo_${uid}`);
      if (pv && p.remoteStream && p.remoteStream.getVideoTracks().length) {
        if (pv.srcObject !== p.remoteStream) {
          pv.srcObject = p.remoteStream;
        }
        pv.play().catch(() => {});
      }
    });
  }

  async function createMeshPeer(peerInfo, shouldOffer) {
    if (!activeConf) return null;
    const uid = Number(peerInfo.id);
    let existing = activeConf.peers.get(uid);
    if (existing && existing.pc) {
      try { existing.pc.close(); } catch (_) {}
    }

    const iceServers = await getIce();
    const pc = new RTCPeerConnection({ iceServers });
    const peerObj = {
      id: uid,
      name: peerInfo.name || `User ${uid}`,
      avatarUrl: peerInfo.avatarUrl || "",
      avatarColor: peerInfo.avatarColor || "linear-gradient(135deg,#334155,#1e293b)",
      muted: Boolean(peerInfo.muted),
      onHold: Boolean(peerInfo.onHold),
      cameraOff: Boolean(peerInfo.cameraOff),
      pc,
      iceQueue: [],
      remoteStream: new MediaStream(),
      audioEl: null,
      analyser: null
    };
    activeConf.peers.set(uid, peerObj);

    if (activeConf.localStream) {
      activeConf.localStream.getTracks().forEach((tr) => {
        pc.addTrack(tr, activeConf.localStream);
      });
    }

    pc.onicecandidate = (ev) => {
      if (ev.candidate && activeConf) {
        sendSig({
          type: "call_conf_ice",
          roomId: activeConf.roomId,
          targetUserId: uid,
          candidate: ev.candidate
        });
      }
    };

    pc.ontrack = (ev) => {
      const incoming = (ev.streams && ev.streams[0]) || null;
      if (incoming) {
        incoming.getTracks().forEach((tr) => {
          if (!peerObj.remoteStream.getTracks().includes(tr)) {
            peerObj.remoteStream.addTrack(tr);
          }
        });
      } else if (ev.track && !peerObj.remoteStream.getTracks().includes(ev.track)) {
        peerObj.remoteStream.addTrack(ev.track);
      }

      if (ev.track.kind === "audio") {
        const bin = getAudioBin();
        let audio = document.getElementById(`tcConfAudio_${uid}`);
        if (!audio) {
          audio = document.createElement("audio");
          audio.id = `tcConfAudio_${uid}`;
          audio.autoplay = true;
          audio.playsInline = true;
          bin.appendChild(audio);
        }
        audio.srcObject = peerObj.remoteStream;
        audio.muted = Boolean(activeConf && activeConf.onHold);
        audio.volume = activeConf && activeConf.speakerOn ? 1.0 : 0.65;
        audio.play().catch(() => {});
        peerObj.audioEl = audio;
        peerObj.analyser = attachSpeakingAnalyser(`peer_${uid}`, peerObj.remoteStream);
        attachStreamToActiveRecording(`peer_${uid}`, peerObj.remoteStream);
      } else if (ev.track.kind === "video") {
        renderConfUI();
      }
    };

    if (shouldOffer) {
      try {
        const wantVid = activeConf.callType === "video";
        const offer = await pc.createOffer({ offerToReceiveAudio: true, offerToReceiveVideo: wantVid });
        await pc.setLocalDescription(offer);
        sendSig({
          type: "call_conf_offer",
          roomId: activeConf.roomId,
          targetUserId: uid,
          sdp: pc.localDescription
        });
      } catch (_) {}
    }

    renderConfUI();
    return peerObj;
  }

  function removeMeshPeer(uid) {
    if (!activeConf) return;
    const p = activeConf.peers.get(Number(uid));
    if (!p) return;
    try { if (p.pc) p.pc.close(); } catch (_) {}
    const audio = document.getElementById(`tcConfAudio_${uid}`);
    if (audio) {
      audio.srcObject = null;
      audio.remove();
    }
    activeConf.peers.delete(Number(uid));
    renderConfUI();
  }

  function leaveConference(notifyServer = true, msg = "") {
    if (isMixedRecording()) stopMixedRecording(true);
    camFilter.stopAll(true);
    if (speakingInterval) {
      clearInterval(speakingInterval);
      speakingInterval = null;
    }
    if (speakCtx) {
      try { speakCtx.close(); } catch (_) {}
      speakCtx = null;
    }

    const conf = activeConf;
    activeConf = null;

    if (conf) {
      if (conf.timer) clearInterval(conf.timer);
      if (notifyServer) {
        sendSig({ type: "call_conf_leave", roomId: conf.roomId });
      }
      conf.peers.forEach((p) => {
        try { if (p.pc) p.pc.close(); } catch (_) {}
      });
      if (conf.localStream) {
        conf.localStream.getTracks().forEach((t) => {
          try { t.stop(); } catch (_) {}
        });
      }
    }

    const bin = document.getElementById("tcConfAudioBin");
    if (bin) bin.innerHTML = "";
    const ov = document.getElementById("tcConfOverlay");
    if (ov) ov.remove();
    const mini = document.getElementById("tcConfMiniBar");
    if (mini) mini.remove();
    closeAddMemberModal();

    if (msg) toast(msg);
  }

  function syncConfLocalMediaFlags() {
    if (!activeConf || !activeConf.localStream) return;
    activeConf.localStream.getAudioTracks().forEach((t) => {
      t.enabled = !activeConf.muted && !activeConf.onHold;
    });
    const vidEnabled = activeConf.callType === "video" && !activeConf.cameraOff && !activeConf.onHold;
    activeConf.localStream.getVideoTracks().forEach((t) => {
      t.enabled = vidEnabled;
    });
    camFilter.setEnabled(vidEnabled);
  }

  function broadcastConfState() {
    if (!activeConf) return;
    sendSig({
      type: "call_conf_state",
      roomId: activeConf.roomId,
      muted: activeConf.muted,
      onHold: activeConf.onHold,
      cameraOff: activeConf.cameraOff
    });
  }

  function toggleConfMute() {
    if (!activeConf) return;
    activeConf.muted = !activeConf.muted;
    syncConfLocalMediaFlags();
    broadcastConfState();
    renderConfUI();
  }

  function toggleConfCamera() {
    if (!activeConf || activeConf.callType !== "video") return;
    if (!activeConf.localStream || !activeConf.localStream.getVideoTracks().length) {
      toast("No camera available");
      return;
    }
    activeConf.cameraOff = !activeConf.cameraOff;
    syncConfLocalMediaFlags();
    broadcastConfState();
    renderConfUI();
  }

  async function flipConfCamera() {
    if (!activeConf || activeConf.callType !== "video" || !activeConf.localStream) return;
    const nextMode = activeConf.facingMode === "user" ? "environment" : "user";
    try {
      let ns;
      try {
        ns = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { exact: nextMode }, width: { ideal: 640 }, height: { ideal: 480 } },
          audio: false
        });
      } catch (_) {
        ns = await navigator.mediaDevices.getUserMedia({ video: { facingMode: nextMode }, audio: false });
      }
      const nt = ns.getVideoTracks()[0];
      if (!nt) return;
      const vidEnabled = !activeConf.cameraOff && !activeConf.onHold;
      await camFilter.replaceCameraTrack(nt, activeConf.localStream, getConfPeersList, vidEnabled);
      activeConf.facingMode = nextMode;
      renderConfUI();
    } catch (_) {
      toast("Camera switch nahi ho saka");
    }
  }

  async function setConfFilter(filterId) {
    if (!activeConf || activeConf.callType !== "video") return;
    activeConf.filterId = filterId;
    const vidEnabled = !activeConf.cameraOff && !activeConf.onHold;
    await camFilter.apply(filterId, activeConf.localStream, getConfPeersList, vidEnabled);
    renderConfUI();
  }

  function toggleConfHold() {
    if (!activeConf) return;
    activeConf.onHold = !activeConf.onHold;
    syncConfLocalMediaFlags();
    activeConf.peers.forEach((p) => {
      if (p.audioEl) p.audioEl.muted = activeConf.onHold;
    });
    broadcastConfState();
    toast(activeConf.onHold ? "Call put on hold" : "Call resumed");
    renderConfUI();
  }

  function toggleConfSpeaker() {
    if (!activeConf) return;
    activeConf.speakerOn = !activeConf.speakerOn;
    activeConf.peers.forEach((p) => {
      if (p.audioEl) p.audioEl.volume = activeConf.speakerOn ? 1.0 : 0.65;
    });
    renderConfUI();
  }

  function toggleConfRecord() {
    if (!activeConf) return;
    if (isMixedRecording()) {
      stopMixedRecording(false);
      renderConfUI();
      return;
    }
    const streams = [];
    if (activeConf.localStream) streams.push(activeConf.localStream);
    activeConf.peers.forEach((p) => {
      if (p.remoteStream) streams.push(p.remoteStream);
    });
    startMixedRecording(
      streams,
      activeConf.title || (activeConf.callType === "video" ? "VideoConf" : "Conference"),
      (sec) => {
        const el = document.getElementById("tcConfRecBadgeTxt");
        if (el) el.textContent = `REC ${fmtDur(sec)}`;
      },
      { isVideo: activeConf.callType === "video", mode: "conference" }
    );
    renderConfUI();
  }

  function renderConfUI() {
    const oldOv = document.getElementById("tcConfOverlay");
    const oldMini = document.getElementById("tcConfMiniBar");

    if (!activeConf) {
      if (oldOv) oldOv.remove();
      if (oldMini) oldMini.remove();
      return;
    }

    const isVideo = activeConf.callType === "video";
    const totalCount = 1 + activeConf.peers.size;
    const elapsed = fmtDur((Date.now() - activeConf.startedAt) / 1000);
    const recording = isMixedRecording();

    if (activeConf.minimized) {
      if (oldOv) oldOv.remove();
      let mini = oldMini;
      if (!mini) {
        mini = document.createElement("div");
        mini.id = "tcConfMiniBar";
        mini.className = "tc-conf-minibar";
        document.body.appendChild(mini);
      }
      mini.innerHTML = `
        <div class="tc-conf-mini-left">
          <span class="tc-conf-live-dot ${activeConf.onHold ? "hold" : ""}"></span>
          <div>
            <div class="tc-conf-mini-title">${esc(activeConf.title)} (${totalCount})</div>
            <div class="tc-conf-mini-sub" id="tcConfMiniTimer">${activeConf.onHold ? "On Hold" : elapsed}${recording ? " • REC" : ""}</div>
          </div>
        </div>
        <div class="tc-conf-mini-actions">
          <button type="button" id="tcConfMiniOpen">Open</button>
          <button type="button" class="danger" id="tcConfMiniLeave">Leave</button>
        </div>
      `;
      mini.querySelector("#tcConfMiniOpen").onclick = () => {
        activeConf.minimized = false;
        renderConfUI();
      };
      mini.querySelector("#tcConfMiniLeave").onclick = () => leaveConference(true, "Left call");
      return;
    }

    if (oldMini) oldMini.remove();
    let ov = oldOv;
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "tcConfOverlay";
      ov.className = "tc-conf-overlay";
      document.body.appendChild(ov);
    }

    const tileHtml = (uidKey, name, avatarUrl, avatarColor, muted, onHold, camOff, hasVidStream, isSelf) => {
      const av = avatarUrl
        ? `<img src="${esc(avatarUrl)}" alt="" />`
        : `<div class="tc-conf-av-fallback" style="background:${esc(avatarColor || "linear-gradient(135deg,#334155,#1e293b)")}">${esc((name || "?")[0].toUpperCase())}</div>`;
      const badges = [];
      if (onHold) badges.push(`<span class="tc-conf-pill hold">On Hold</span>`);
      else if (muted) badges.push(`<span class="tc-conf-pill muted">Muted</span>`);

      if (isVideo && hasVidStream && !camOff && !onHold && !(activeConf.onHold && !isSelf)) {
        const vidId = isSelf ? "tcConfSelfVideo" : `tcConfPeerVideo_${uidKey}`;
        const mirrorCls = isSelf && activeConf.facingMode === "user" ? "mirrored" : "";
        return `
          <div class="tc-conf-tile tc-conf-vid-tile" data-uid="${uidKey}">
            <video id="${vidId}" class="tc-conf-video ${mirrorCls}" autoplay playsinline muted></video>
            <div class="tc-conf-vid-label">
              <span>${esc(isSelf ? "You" : name)}</span>
              ${badges.join("")}
            </div>
          </div>
        `;
      }

      return `
        <div class="tc-conf-tile ${isVideo ? "tc-conf-vid-tile" : ""} ${onHold ? "on-hold" : ""}" data-uid="${uidKey}">
          <div class="tc-conf-av-ring">${av}</div>
          <div class="tc-conf-tile-name">${esc(isSelf ? "You" : name)}</div>
          <div class="tc-conf-tile-badges">${badges.join("")}</div>
        </div>
      `;
    };

    const selfHasVid = Boolean(activeConf.localStream && activeConf.localStream.getVideoTracks().length > 0);
    let tiles = tileHtml(
      "self",
      "You",
      "",
      "linear-gradient(135deg,#2563eb,#1d4ed8)",
      activeConf.muted,
      activeConf.onHold,
      activeConf.cameraOff,
      selfHasVid,
      true
    );
    activeConf.peers.forEach((p, uid) => {
      const pHasVid = Boolean(p.remoteStream && p.remoteStream.getVideoTracks().length > 0);
      tiles += tileHtml(String(uid), p.name, p.avatarUrl, p.avatarColor, p.muted, p.onHold, p.cameraOff, pHasVid, false);
    });

    const controlsHtml = isVideo
      ? `
        ${activeConf.showFilters ? camFilter.buildBarHtml(activeConf.filterId) : ""}
        <div class="tc-vc-controls tc-vc-controls-grid4">
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn ${activeConf.muted ? "active-warn" : ""}" id="tcConfMuteBtn">${activeConf.muted ? ICONS.micOff : ICONS.micOn}</button>
            <span>${activeConf.muted ? "Unmute" : "Mute"}</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn ${activeConf.cameraOff ? "active-warn" : ""}" id="tcConfCamBtn">${activeConf.cameraOff ? ICONS.camOff : ICONS.camOn}</button>
            <span>${activeConf.cameraOff ? "Cam Off" : "Camera"}</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn" id="tcConfFlipBtn">${ICONS.flip}</button>
            <span>Flip</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn ${activeConf.filterId && activeConf.filterId !== "none" ? "active-filter" : ""}" id="tcConfFilterBtn">${ICONS.filter}</button>
            <span>Filter</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn ${activeConf.onHold ? "active-hold" : ""}" id="tcConfHoldBtn">${ICONS.hold}</button>
            <span>${activeConf.onHold ? "Resume" : "Hold"}</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn ${recording ? "active-rec" : ""}" id="tcConfRecBtn">${ICONS.rec}</button>
            <span>${recording ? "Stop Rec" : "Record"}</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn" id="tcConfAddBtn">${ICONS.addUser}</button>
            <span>Add</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn tc-vc-decline" id="tcConfLeaveBtn">${ICONS.phone}</button>
            <span>Leave</span>
          </div>
        </div>
      `
      : `
        <div class="tc-vc-controls tc-vc-controls-grid">
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn ${activeConf.muted ? "active-warn" : ""}" id="tcConfMuteBtn">${activeConf.muted ? ICONS.micOff : ICONS.micOn}</button>
            <span>${activeConf.muted ? "Unmute" : "Mute"}</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn ${activeConf.onHold ? "active-hold" : ""}" id="tcConfHoldBtn">${ICONS.hold}</button>
            <span>${activeConf.onHold ? "Resume" : "Hold"}</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn ${recording ? "active-rec" : ""}" id="tcConfRecBtn">${ICONS.rec}</button>
            <span>${recording ? "Stop Rec" : "Record"}</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn ${activeConf.speakerOn ? "active" : ""}" id="tcConfSpkBtn">${ICONS.speaker}</button>
            <span>Speaker</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn" id="tcConfAddBtn">${ICONS.addUser}</button>
            <span>Add</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn tc-vc-decline" id="tcConfLeaveBtn">${ICONS.phone}</button>
            <span>Leave</span>
          </div>
        </div>
      `;

    ov.innerHTML = `
      <div class="tc-conf-shell">
        <div class="tc-conf-top">
          <button type="button" class="tc-vc-min-btn" id="tcConfMinBtn" title="Minimize">${ICONS.minimize}</button>
          <div class="tc-conf-head-meta">
            <div class="tc-conf-title">${esc(activeConf.title)}</div>
            <div class="tc-conf-sub">
              <span>${isVideo ? "Video" : "Voice"} • ${totalCount} participant${totalCount > 1 ? "s" : ""}</span>
              <span>•</span>
              <span id="tcConfTimerTxt">${activeConf.onHold ? "On Hold" : elapsed}</span>
            </div>
            <div class="tc-conf-status-pills">
              ${activeConf.onHold ? `<span class="tc-call-hold-pill">ON HOLD</span>` : ""}
              ${recording ? `<span class="tc-call-rec-pill"><span class="dot"></span><span id="tcConfRecBadgeTxt">REC ${fmtDur(getRecordingElapsed())}</span></span>` : ""}
            </div>
          </div>
          <button type="button" class="tc-vc-min-btn" id="tcConfTopAddBtn" title="Add Member">${ICONS.addUser}</button>
        </div>

        <div class="tc-conf-grid ${isVideo ? "video-grid" : ""}">${tiles}</div>

        ${controlsHtml}
      </div>
    `;

    ov.querySelector("#tcConfMinBtn").onclick = () => {
      activeConf.minimized = true;
      renderConfUI();
    };
    ov.querySelector("#tcConfTopAddBtn").onclick = () => openAddMemberModal({ mode: "conference" });
    ov.querySelector("#tcConfAddBtn").onclick = () => openAddMemberModal({ mode: "conference" });
    ov.querySelector("#tcConfMuteBtn").onclick = toggleConfMute;
    ov.querySelector("#tcConfHoldBtn").onclick = toggleConfHold;
    ov.querySelector("#tcConfRecBtn").onclick = toggleConfRecord;
    ov.querySelector("#tcConfLeaveBtn").onclick = () => leaveConference(true, "Left call");

    const spkBtn = ov.querySelector("#tcConfSpkBtn");
    const camBtn = ov.querySelector("#tcConfCamBtn");
    const flipBtn = ov.querySelector("#tcConfFlipBtn");
    const fltBtn = ov.querySelector("#tcConfFilterBtn");
    if (spkBtn) spkBtn.onclick = toggleConfSpeaker;
    if (camBtn) camBtn.onclick = toggleConfCamera;
    if (flipBtn) flipBtn.onclick = flipConfCamera;
    if (fltBtn) {
      fltBtn.onclick = () => {
        activeConf.showFilters = !activeConf.showFilters;
        renderConfUI();
      };
    }

    ov.querySelectorAll(".tc-filter-chip").forEach((chip) => {
      chip.onclick = () => setConfFilter(chip.getAttribute("data-filter-id"));
    });

    attachConfVideos();
  }

  // ===== Incoming Conference / Group Invite UI =====
  function closeInviteUI() {
    stopInviteRing();
    if (pendingInvite && pendingInvite.timeout) clearTimeout(pendingInvite.timeout);
    pendingInvite = null;
    const el = document.getElementById("tcConfInviteOverlay");
    if (el) el.remove();
  }

  function showInviteUI(data) {
    closeInviteUI();
    const callType = (data.room && data.room.callType) || data.callType || "voice";
    const isVid = callType === "video";
    pendingInvite = {
      room: data.room,
      inviter: data.inviter || { name: "Someone" },
      isGroup: Boolean(data.isGroup),
      chatId: data.chatId || null,
      callType,
      timeout: setTimeout(() => closeInviteUI(), 35000)
    };
    playInviteRing();

    const ov = document.createElement("div");
    ov.id = "tcConfInviteOverlay";
    ov.className = "tc-conf-invite-overlay";
    const inv = pendingInvite.inviter;
    const title = pendingInvite.isGroup
      ? pendingInvite.room.title
      : isVid
      ? "Video Conference Call"
      : "Conference Voice Call";
    const sub = pendingInvite.isGroup
      ? `${inv.name} started a group ${isVid ? "video" : "voice"} call (${pendingInvite.room.participantCount || 1} in call)`
      : `${inv.name} invited you to join a ${isVid ? "video" : "voice"} conference call`;
    const av = inv.avatarUrl
      ? `<img src="${esc(inv.avatarUrl)}" alt="" />`
      : `<div class="tc-conf-av-fallback" style="background:${esc(inv.avatarColor || "linear-gradient(135deg,#334155,#1e293b)")}">${esc((title || "?")[0].toUpperCase())}</div>`;

    ov.innerHTML = `
      <div class="tc-conf-invite-card">
        <div class="tc-vc-badge">${pendingInvite.isGroup ? (isVid ? "Group Video Call" : "Group Voice Call") : (isVid ? "Video Conference" : "Conference Call")}</div>
        <div class="tc-conf-invite-av">${av}</div>
        <div class="tc-conf-invite-title">${esc(title)}</div>
        <div class="tc-conf-invite-sub">${esc(sub)}</div>
        <div class="tc-conf-invite-btns">
          <button type="button" class="tc-vc-round-btn tc-vc-decline" id="tcConfInvDecline">${ICONS.phone}</button>
          <button type="button" class="tc-vc-round-btn tc-vc-accept" id="tcConfInvAccept">${isVid ? ICONS.camOn : ICONS.phone}</button>
        </div>
      </div>
    `;
    document.body.appendChild(ov);

    ov.querySelector("#tcConfInvDecline").onclick = () => {
      if (pendingInvite) {
        sendSig({ type: "call_conf_reject", roomId: pendingInvite.room.roomId });
      }
      closeInviteUI();
    };
    ov.querySelector("#tcConfInvAccept").onclick = async () => {
      const invData = pendingInvite;
      closeInviteUI();
      if (!invData) return;
      await joinRoomById(invData.room.roomId, invData.callType);
    };
  }

  async function joinRoomById(roomId, callType = "voice") {
    if (activeConf && activeConf.roomId === roomId) {
      activeConf.minimized = false;
      renderConfUI();
      return;
    }
    if (window.TCVoiceCall && typeof window.TCVoiceCall.getActiveCall === "function" && window.TCVoiceCall.getActiveCall()) {
      window.TCVoiceCall.endCall();
    }
    const isVid = callType === "video";
    try {
      const stream = await acquireConfMedia(isVid, "user");
      camFilter.stopAll(false);
      activeConf = {
        roomId,
        chatId: null,
        title: "Connecting...",
        callType: isVid ? "video" : "voice",
        hostId: 0,
        selfUserId: 0,
        localStream: stream,
        selfAnalyser: attachSpeakingAnalyser("self", stream),
        peers: new Map(),
        muted: false,
        onHold: false,
        cameraOff: !isVid || stream.getVideoTracks().length === 0,
        facingMode: "user",
        filterId: "none",
        showFilters: false,
        speakerOn: true,
        minimized: false,
        startedAt: Date.now(),
        timer: null
      };
      sendSig({ type: "call_conf_join", roomId, muted: false, cameraOff: activeConf.cameraOff });
      renderConfUI();
    } catch (_) {
      toast("Mic/Camera permission chahiye call join karne ke liye");
    }
  }

  async function startOrJoinGroupCall(chat, callType = "voice") {
    if (!chat || !chat.id) return;
    if (activeConf) {
      if (String(activeConf.chatId) === String(chat.id)) {
        activeConf.minimized = false;
        renderConfUI();
        return;
      }
      toast("Pehle mojooda call end karein");
      return;
    }
    if (window.TCVoiceCall && typeof window.TCVoiceCall.getActiveCall === "function" && window.TCVoiceCall.getActiveCall()) {
      toast("Pehle mojooda 1-on-1 call end karein");
      return;
    }
    const existingInfo = activeGroupCalls[String(chat.id)];
    const finalType = existingInfo && existingInfo.active ? existingInfo.callType || callType : callType;
    const isVid = finalType === "video";
    try {
      const stream = await acquireConfMedia(isVid, "user");
      camFilter.stopAll(false);
      activeConf = {
        roomId: "",
        chatId: Number(chat.id),
        title: chat.name || (isVid ? "Group Video Call" : "Group Voice Call"),
        callType: isVid ? "video" : "voice",
        hostId: 0,
        selfUserId: 0,
        localStream: stream,
        selfAnalyser: attachSpeakingAnalyser("self", stream),
        peers: new Map(),
        muted: false,
        onHold: false,
        cameraOff: !isVid || stream.getVideoTracks().length === 0,
        facingMode: "user",
        filterId: "none",
        showFilters: false,
        speakerOn: true,
        minimized: false,
        startedAt: Date.now(),
        timer: null
      };
      sendSig({
        type: "call_conf_group_start",
        chatId: Number(chat.id),
        title: activeConf.title,
        callType: activeConf.callType
      });
      renderConfUI();
    } catch (_) {
      toast("Mic/Camera access denied");
    }
  }

  // ===== Add Member Picker Modal =====
  function closeAddMemberModal() {
    const el = document.getElementById("tcAddMemberModal");
    if (el) el.remove();
  }

  function getFallbackContactsFromStore() {
    const st = getStoreObj();
    if (!st || typeof st.getState !== "function") return [];
    const chats = (st.getState().chats || []).filter((c) => c.type === "personal" && !c.isBot && !c.blockedByMe && !c.blockedMe);
    return chats
      .map((c) => ({
        id: Number(c.peerUserId || c.otherUserId || c.targetUserId || 0),
        name: c.name || "User",
        username: c.username || "",
        avatarUrl: c.avatarUrl || "",
        avatarColor: c.color || "linear-gradient(135deg,#334155,#1e293b)",
        online: Boolean(c.online)
      }))
      .filter((c) => c.id > 0);
  }

  function openAddMemberModal(opts) {
    closeAddMemberModal();
    const mode = (opts && opts.mode) || (activeConf ? "conference" : "upgrade");
    const upgradeCallType = (opts && opts.callType) || (activeConf ? activeConf.callType : "voice");
    const excludeIds = new Set();
    if (activeConf) {
      if (activeConf.selfUserId) excludeIds.add(Number(activeConf.selfUserId));
      activeConf.peers.forEach((_p, uid) => excludeIds.add(Number(uid)));
    }
    if (opts && opts.existingPeerId) excludeIds.add(Number(opts.existingPeerId));

    const modal = document.createElement("div");
    modal.id = "tcAddMemberModal";
    modal.className = "tc-addmem-overlay";
    modal.innerHTML = `
      <div class="tc-addmem-card">
        <div class="tc-addmem-head">
          <div>
            <div class="tc-addmem-title">${mode === "upgrade" ? (upgradeCallType === "video" ? "Add to Video Call" : "Add Member (Conference)") : "Invite to Call"}</div>
            <div class="tc-addmem-sub">Select contacts to ring and add</div>
          </div>
          <button type="button" class="tc-addmem-close" id="tcAddMemClose">&times;</button>
        </div>
        <input type="text" class="tc-addmem-search" id="tcAddMemSearch" placeholder="Search contacts..." />
        <div class="tc-addmem-list" id="tcAddMemList"><div class="tc-addmem-empty">Loading contacts...</div></div>
        <div class="tc-addmem-foot">
          <button type="button" class="tc-addmem-btn primary" id="tcAddMemConfirm" disabled>Invite Selected</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const selected = new Set();
    let allContacts = [];

    const renderList = (query) => {
      const q = (query || "").trim().toLowerCase();
      const listEl = modal.querySelector("#tcAddMemList");
      const filtered = allContacts.filter(
        (c) => !excludeIds.has(Number(c.id)) && (!q || (c.name || "").toLowerCase().includes(q) || (c.username || "").toLowerCase().includes(q))
      );
      if (!filtered.length) {
        listEl.innerHTML = `<div class="tc-addmem-empty">Koi available contact nahi mila</div>`;
        return;
      }
      listEl.innerHTML = filtered
        .map((c) => {
          const isSel = selected.has(c.id);
          const av = c.avatarUrl
            ? `<img src="${esc(c.avatarUrl)}" alt="" />`
            : `<div class="tc-conf-av-fallback" style="background:${esc(c.avatarColor)}">${esc((c.name || "?")[0].toUpperCase())}</div>`;
          return `
            <div class="tc-addmem-row ${isSel ? "selected" : ""}" data-uid="${c.id}">
              <div class="tc-addmem-av">${av}${c.online ? `<span class="tc-addmem-dot"></span>` : ""}</div>
              <div class="tc-addmem-info">
                <div class="tc-addmem-name">${esc(c.name)}</div>
                <div class="tc-addmem-meta">${c.online ? "Online" : "Offline"}${c.username ? " • @" + esc(c.username) : ""}</div>
              </div>
              <div class="tc-addmem-chk">${isSel ? "✓" : "+"}</div>
            </div>
          `;
        })
        .join("");

      listEl.querySelectorAll(".tc-addmem-row").forEach((row) => {
        row.onclick = () => {
          const id = Number(row.getAttribute("data-uid"));
          if (selected.has(id)) selected.delete(id);
          else selected.add(id);
          const btn = modal.querySelector("#tcAddMemConfirm");
          btn.disabled = selected.size === 0;
          btn.textContent = selected.size > 0 ? `Invite (${selected.size})` : "Invite Selected";
          renderList(modal.querySelector("#tcAddMemSearch").value);
        };
      });
    };

    modal.querySelector("#tcAddMemClose").onclick = closeAddMemberModal;
    modal.onclick = (e) => {
      if (e.target === modal) closeAddMemberModal();
    };
    modal.querySelector("#tcAddMemSearch").oninput = (e) => renderList(e.target.value);

    modal.querySelector("#tcAddMemConfirm").onclick = async () => {
      const ids = Array.from(selected);
      if (!ids.length) return;
      closeAddMemberModal();

      if (mode === "conference" && activeConf) {
        sendSig({ type: "call_conf_invite", roomId: activeConf.roomId, inviteUserIds: ids });
        toast(`Invited ${ids.length} member${ids.length > 1 ? "s" : ""}`);
        return;
      }

      // Upgrade active 1-on-1 Voice OR Video call to Conference Room!
      const cur = window.TCVoiceCall && window.TCVoiceCall.getActiveCall ? window.TCVoiceCall.getActiveCall() : null;
      if (!cur) return;
      const peerId = Number(cur.targetUserId || 0);
      const fromCallId = cur.callId || "";
      const wasMuted = Boolean(cur.muted);
      const wasCamOff = Boolean(cur.cameraOff);
      const cType = cur.callType === "video" ? "video" : "voice";
      const prevFilter = camFilter.currentId || "none";
      const prevFacing = cur.facingMode || "user";

      try {
        if (window.TCVoiceCall && typeof window.TCVoiceCall.silentDetachForConference === "function") {
          window.TCVoiceCall.silentDetachForConference();
        }
        const stream = await acquireConfMedia(cType === "video", prevFacing);
        if (wasMuted) stream.getAudioTracks().forEach((t) => (t.enabled = false));
        if (wasCamOff) stream.getVideoTracks().forEach((t) => (t.enabled = false));
        camFilter.stopAll(false);

        activeConf = {
          roomId: "",
          chatId: null,
          title: cType === "video" ? "Video Conference" : "Conference Call",
          callType: cType,
          hostId: 0,
          selfUserId: 0,
          localStream: stream,
          selfAnalyser: attachSpeakingAnalyser("self", stream),
          peers: new Map(),
          muted: wasMuted,
          onHold: false,
          cameraOff: cType !== "video" || wasCamOff || stream.getVideoTracks().length === 0,
          facingMode: prevFacing,
          filterId: prevFilter,
          showFilters: false,
          speakerOn: true,
          minimized: false,
          startedAt: Date.now(),
          timer: null
        };
        if (cType === "video" && prevFilter !== "none") {
          await camFilter.apply(prevFilter, stream, getConfPeersList, !activeConf.cameraOff);
        }
        sendSig({
          type: "call_conf_create",
          title: activeConf.title,
          callType: cType,
          existingPeerId: peerId || null,
          inviteUserIds: ids,
          fromCallId,
          muted: wasMuted,
          cameraOff: activeConf.cameraOff
        });
        toast(cType === "video" ? "Upgrading to Video Conference..." : "Upgrading to Conference Call...");
        renderConfUI();
      } catch (_) {
        toast("Conference upgrade failed");
      }
    };

    pendingContactsCb = (list) => {
      allContacts = list && list.length ? list : getFallbackContactsFromStore();
      renderList(modal.querySelector("#tcAddMemSearch") ? modal.querySelector("#tcAddMemSearch").value : "");
    };
    sendSig({ type: "call_conf_contacts_req" });
    setTimeout(() => {
      if (pendingContactsCb) {
        const cb = pendingContactsCb;
        pendingContactsCb = null;
        cb(getFallbackContactsFromStore());
      }
    }, 1200);
  }

  // ===== Live Group Call Banner inside Group Chat =====
  function getActiveChatSafe() {
    const st = getStoreObj();
    if (!st) return null;
    if (typeof st.getActiveChat === "function") return st.getActiveChat();
    if (typeof st.getState === "function") {
      const s = st.getState();
      return (s.chats || []).find((c) => String(c.id) === String(s.activeChatId)) || null;
    }
    return null;
  }

  function syncGroupCallBanner() {
    const old = document.getElementById("tcGroupCallBanner");
    const chat = getActiveChatSafe();
    const info = chat && chat.type === "group" ? activeGroupCalls[String(chat.id)] : null;

    if (!info || !info.active) {
      if (old) old.remove();
      return;
    }

    const header =
      document.getElementById("chat-header") ||
      document.querySelector(".chat-header") ||
      document.querySelector(".chat-top-bar");
    if (!header || !header.parentElement) return;

    let bar = old;
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "tcGroupCallBanner";
      bar.className = "tc-grp-call-banner";
      header.insertAdjacentElement("afterend", bar);
    }

    const inThisCall = activeConf && String(activeConf.chatId) === String(chat.id);
    const isVid = info.callType === "video";
    bar.innerHTML = `
      <div class="tc-grp-call-left">
        <span class="tc-conf-live-dot"></span>
        <div>
          <div class="tc-grp-call-title">${isVid ? "Group Video Call Active" : "Group Voice Call Active"}</div>
          <div class="tc-grp-call-sub">${info.participantCount || 1} participant${(info.participantCount || 1) > 1 ? "s" : ""} in call</div>
        </div>
      </div>
      <button type="button" class="tc-grp-call-join" id="tcGrpBannerJoinBtn">${inThisCall ? "Open" : "Join"}</button>
    `;
    bar.querySelector("#tcGrpBannerJoinBtn").onclick = () => {
      if (inThisCall) {
        activeConf.minimized = false;
        renderConfUI();
      } else {
        joinRoomById(info.roomId, info.callType || "voice");
      }
    };
  }

  // ===== Incoming Signaling Handler =====
  window.addEventListener("tc-call-signal", async (e) => {
    const data = e && e.detail;
    if (!data || !data.type) return;

    if (data.type === "call_conf_contacts_res") {
      if (pendingContactsCb) {
        const cb = pendingContactsCb;
        pendingContactsCb = null;
        cb(data.contacts || []);
      }
      return;
    }

    if (data.type === "call_group_status") {
      const cid = String(data.chatId || "");
      if (cid) {
        if (data.active) activeGroupCalls[cid] = data;
        else delete activeGroupCalls[cid];
        syncGroupCallBanner();
      }
      return;
    }

    if (data.type === "call_conf_error") {
      toast(data.message || "Conference call error");
      if (activeConf && !activeConf.roomId) leaveConference(false, "");
      return;
    }

    if (data.type === "call_conf_declined") {
      toast(`${data.name || "User"} declined the call invite`);
      return;
    }

    if (data.type === "call_conf_ended") {
      if (pendingInvite && pendingInvite.room && (!data.roomId || pendingInvite.room.roomId === data.roomId)) {
        closeInviteUI();
      }
      if (activeConf && (!data.roomId || !activeConf.roomId || activeConf.roomId === data.roomId)) {
        leaveConference(false, data.reason || "Call ended");
      }
      syncGroupCallBanner();
      return;
    }

    if (data.type === "call_conf_upgraded") {
      const cur = window.TCVoiceCall && window.TCVoiceCall.getActiveCall ? window.TCVoiceCall.getActiveCall() : null;
      const wasMuted = cur ? Boolean(cur.muted) : false;
      const wasCamOff = cur ? Boolean(cur.cameraOff) : false;
      const prevFilter = camFilter.currentId || "none";
      const prevFacing = (cur && cur.facingMode) || "user";
      const cType = (data.room && data.room.callType) || (cur && cur.callType) || "voice";

      if (window.TCVoiceCall && typeof window.TCVoiceCall.silentDetachForConference === "function") {
        window.TCVoiceCall.silentDetachForConference();
      }
      try {
        const stream = await acquireConfMedia(cType === "video", prevFacing);
        if (wasMuted) stream.getAudioTracks().forEach((t) => (t.enabled = false));
        if (wasCamOff) stream.getVideoTracks().forEach((t) => (t.enabled = false));
        camFilter.stopAll(false);

        activeConf = {
          roomId: data.room.roomId,
          chatId: data.room.chatId || null,
          title: data.room.title || (cType === "video" ? "Video Conference" : "Conference Call"),
          callType: cType,
          hostId: data.room.hostId || 0,
          selfUserId: 0,
          localStream: stream,
          selfAnalyser: attachSpeakingAnalyser("self", stream),
          peers: new Map(),
          muted: wasMuted,
          onHold: false,
          cameraOff: cType !== "video" || wasCamOff || stream.getVideoTracks().length === 0,
          facingMode: prevFacing,
          filterId: prevFilter,
          showFilters: false,
          speakerOn: true,
          minimized: false,
          startedAt: Date.now(),
          timer: null
        };
        if (cType === "video" && prevFilter !== "none") {
          await camFilter.apply(prevFilter, stream, getConfPeersList, !activeConf.cameraOff);
        }
        sendSig({ type: "call_conf_join", roomId: data.room.roomId, muted: wasMuted, cameraOff: activeConf.cameraOff });
        toast(`${(data.host && data.host.name) || "Peer"} switched to ${cType === "video" ? "Video Conference" : "Conference Call"}`);
        renderConfUI();
      } catch (_) {
        toast("Could not join upgraded conference");
      }
      return;
    }

    if (data.type === "call_conf_invite") {
      if (activeConf) return;
      if (window.TCVoiceCall && window.TCVoiceCall.getActiveCall && window.TCVoiceCall.getActiveCall()) {
        return;
      }
      showInviteUI(data);
      return;
    }

    if (data.type === "call_conf_joined") {
      if (!activeConf) return;
      activeConf.roomId = data.room.roomId;
      activeConf.chatId = data.room.chatId || null;
      activeConf.title = data.room.title || activeConf.title;
      activeConf.callType = data.room.callType || activeConf.callType;
      activeConf.hostId = data.room.hostId || 0;
      activeConf.selfUserId = Number(data.selfUserId || 0);

      if (!activeConf.timer) {
        activeConf.timer = setInterval(() => {
          if (!activeConf) return;
          const t = fmtDur((Date.now() - activeConf.startedAt) / 1000);
          const el = document.getElementById("tcConfTimerTxt");
          if (el && !activeConf.onHold) el.textContent = t;
          const mel = document.getElementById("tcConfMiniTimer");
          if (mel && !activeConf.onHold) mel.textContent = `${t}${isMixedRecording() ? " • REC" : ""}`;
        }, 1000);
      }

      startSpeakingMonitor();

      const peers = data.peers || [];
      for (const p of peers) {
        if (Number(p.id) !== activeConf.selfUserId) {
          await createMeshPeer(p, true);
        }
      }
      renderConfUI();
      syncGroupCallBanner();
      return;
    }

    if (!activeConf || (data.roomId && data.roomId !== activeConf.roomId)) return;

    if (data.type === "call_conf_peer_joined") {
      const p = data.peer;
      if (p && Number(p.id) !== activeConf.selfUserId) {
        toast(`${p.name} joined the call`);
        if (!activeConf.peers.has(Number(p.id))) {
          await createMeshPeer(p, false);
        }
      }
      return;
    }

    if (data.type === "call_conf_peer_left") {
      const p = activeConf.peers.get(Number(data.userId));
      if (p) toast(`${p.name} left the call`);
      removeMeshPeer(data.userId);
      return;
    }

    if (data.type === "call_conf_state") {
      const p = activeConf.peers.get(Number(data.userId));
      if (p) {
        p.muted = Boolean(data.muted);
        p.onHold = Boolean(data.onHold);
        if ("cameraOff" in data) p.cameraOff = Boolean(data.cameraOff);
        renderConfUI();
      }
      return;
    }

    if (data.type === "call_conf_offer") {
      const fromId = Number(data.fromUserId);
      let p = activeConf.peers.get(fromId);
      if (!p || !p.pc) {
        p = await createMeshPeer({ id: fromId, name: `User ${fromId}` }, false);
      }
      if (!p || !p.pc) return;
      try {
        await p.pc.setRemoteDescription(new RTCSessionDescription(data.sdp));
        for (const c of p.iceQueue) {
          try { await p.pc.addIceCandidate(new RTCIceCandidate(c)); } catch (_) {}
        }
        p.iceQueue = [];
        const answer = await p.pc.createAnswer();
        await p.pc.setLocalDescription(answer);
        sendSig({
          type: "call_conf_answer",
          roomId: activeConf.roomId,
          targetUserId: fromId,
          sdp: p.pc.localDescription
        });
      } catch (_) {}
      return;
    }

    if (data.type === "call_conf_answer") {
      const p = activeConf.peers.get(Number(data.fromUserId));
      if (!p || !p.pc) return;
      try {
        await p.pc.setRemoteDescription(new RTCSessionDescription(data.sdp));
        for (const c of p.iceQueue) {
          try { await p.pc.addIceCandidate(new RTCIceCandidate(c)); } catch (_) {}
        }
        p.iceQueue = [];
      } catch (_) {}
      return;
    }

    if (data.type === "call_conf_ice") {
      const p = activeConf.peers.get(Number(data.fromUserId));
      if (!p || !p.pc || !data.candidate) return;
      if (p.pc.remoteDescription) {
        try { await p.pc.addIceCandidate(new RTCIceCandidate(data.candidate)); } catch (_) {}
      } else {
        p.iceQueue.push(data.candidate);
      }
    }
  });

  document.addEventListener("click", () => setTimeout(syncGroupCallBanner, 120), true);
  setTimeout(() => {
    sendSig({ type: "call_group_check" });
    syncGroupCallBanner();
  }, 1800);

  window.addEventListener("beforeunload", () => {
    if (activeConf) leaveConference(true, "");
  });

  window.TCConferenceCall = {
    isActive: () => Boolean(activeConf),
    startOrJoinGroupCall,
    joinRoomById,
    leaveConference,
    openAddMemberModal,
    syncGroupCallBanner,
    filter: camFilter,
    recorder: {
      start: startMixedRecording,
      stop: stopMixedRecording,
      isRecording: isMixedRecording,
      getElapsed: getRecordingElapsed,
      attachStream: attachStreamToActiveRecording
    }
  };
})();
