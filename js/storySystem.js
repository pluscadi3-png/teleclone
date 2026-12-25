/* =========================================================
   TELECLONE REALISTIC TELEGRAM STORIES ENGINE (v154)
   Multi-story stacks, segmented gradient rings, 9:16 viewer,
   hold-to-pause, gestures, video support, reactions & viewers
   ========================================================= */
(() => {
  "use strict";
  if (window._tcStorySystemV154) return;
  window._tcStorySystemV154 = true;

  const JWT_KEY = "teleclone_live_jwt";
  const DEFAULT_DURATION_MS = 5500;
  const QUICK_REACTIONS = ["??", "??", "??", "??", "??", "??"];
  const STORY_GRADIENTS = [
    "linear-gradient(155deg, #2AABEE 0%, #229ED9 48%, #5865F2 100%)",
    "linear-gradient(155deg, #00C6FF 0%, #0072FF 52%, #7F00FF 100%)",
    "linear-gradient(155deg, #FF512F 0%, #DD2476 55%, #6A11CB 100%)",
    "linear-gradient(155deg, #11998E 0%, #38EF7D 100%)",
    "linear-gradient(155deg, #F7971E 0%, #FF5858 100%)",
    "linear-gradient(155deg, #8E2DE2 0%, #4A00E0 100%)",
    "linear-gradient(155deg, #0F2027 0%, #203A43 50%, #2C5364 100%)",
    "linear-gradient(155deg, #1A1C23 0%, #2B2F3A 100%)"
  ];

  const ICONS = {
    close: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    heart: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    heartFill: `<svg viewBox="0 0 24 24" width="21" height="21" fill="#ff4757" stroke="#ff4757" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    send: `<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>`,
    eye: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
    volOn: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
    volOff: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`,
    chevLeft: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
    chevRight: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
    media: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
    text: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>`
  };

  function esc(s) {
    return String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  function toast(msg) {
    if (window.App && typeof window.App.showToast === "function") window.App.showToast(msg);
  }

  function getToken() {
    return localStorage.getItem(JWT_KEY) || "";
  }

  async function apiReq(path, options = {}) {
    const token = getToken();
    const headers = { ...(options.headers || {}) };
    if (token) headers["Authorization"] = "Bearer " + token;
    const isForm = options.body instanceof FormData;
    if (options.body && !isForm && !headers["Content-Type"]) {
      headers["Content-Type"] = "application/json";
    }
    const res = await fetch(path, {
      method: options.method || "GET",
      headers,
      body: options.body ? (isForm ? options.body : JSON.stringify(options.body)) : undefined
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || "Story request failed");
    return data;
  }

  function getActiveAccount() {
    if (window.Store && typeof Store.getActiveAccount === "function") {
      try { return Store.getActiveAccount(); } catch (_) {}
    }
    return null;
  }

  function getStoriesFromStore() {
    const st = window.Store && typeof Store.getState === "function" ? Store.getState() : null;
    const raw = (st && Array.isArray(st.stories) ? st.stories : []).slice();
    const acc = getActiveAccount();

    return raw.map((s) => {
      const copy = { ...s };
      if (copy.isMine && acc) {
        if (!copy.avatarUrl && acc.avatarUrl) copy.avatarUrl = acc.avatarUrl;
        if (!copy.initials && acc.initials) copy.initials = acc.initials;
        if (!copy.color && (acc.avatarColor || acc.color)) copy.color = acc.avatarColor || acc.color;
      }
      if (!Array.isArray(copy.items)) {
        if (copy.hasLiveStory && (copy.dbId || copy.text || copy.mediaUrl)) {
          copy.items = [
            {
              id: String(copy.id || copy.dbId),
              dbId: copy.dbId || Number(copy.id) || 0,
              text: copy.text || "",
              mediaUrl: copy.mediaUrl || "",
              mediaType: /\.(mp4|webm|mov|m4v|ogv)(\?.*)?$/i.test(copy.mediaUrl || "")
                ? "video"
                : copy.mediaUrl
                ? "photo"
                : "text",
              bg: copy.bg || STORY_GRADIENTS[0],
              time: copy.time || "Just now",
              seen: Boolean(copy.seen),
              liked: Boolean(copy.liked),
              likesCount: Number(copy.likesCount || 0),
              viewsCount: Number(copy.viewsCount || 0)
            }
          ];
        } else {
          copy.items = [];
        }
      }
      copy.totalCount = copy.items.length;
      copy.unseenCount = copy.isMine ? 0 : copy.items.filter((it) => !it.seen).length;
      return copy;
    });
  }

  async function refreshStories() {
    if (!getToken() || !window.Store) return [];
    try {
      const res = await apiReq("/api/stories");
      const serverStories = res.stories || [];
      const myLive = serverStories.find((s) => s.isMine);
      const others = serverStories.filter((s) => !s.isMine);
      const acc = getActiveAccount() || {};
      const mySlot = myLive || {
        id: "st_mine",
        name: "My Story",
        initials: acc.initials || "ME",
        color: acc.avatarColor || acc.color || "#3390ec",
        avatarUrl: acc.avatarUrl || "",
        isMine: true,
        hasLiveStory: false,
        seen: false,
        items: [],
        totalCount: 0,
        unseenCount: 0
      };
      Store.getState().stories = [mySlot, ...others];
      renderStoryBarEnhanced(true);
      renderHeaderStoriesPill();
      return Store.getState().stories;
    } catch (_) {
      return getStoriesFromStore();
    }
  }

  // ==================== 1. SEGMENTED SVG RING BUILDER ====================
  function buildSegmentedRingSvg(story, size = 64) {
    const items = story.items || [];
    const total = items.length;
    const cx = size / 2;
    const cy = size / 2;
    const sw = size >= 56 ? 2.6 : 2.1;
    const r = cx - sw;
    const circ = 2 * Math.PI * r;
    const gradId = `tcStGrad_${esc(String(story.userId || story.id || "x")).replace(/[^a-zA-Z0-9_-]/g, "")}_${size}`;

    if (total === 0) {
      return `
        <svg class="tc-st-ring-svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(148,163,184,0.45)" stroke-width="1.8" stroke-dasharray="4 4"/>
        </svg>
      `;
    }

    const gap = total === 1 ? 0 : Math.min(5.5, circ / (total * 4.5));
    const segLen = Math.max(2, circ / total - gap);
    const arcs = items
      .map((it, idx) => {
        const offset = -(idx * (circ / total)) + circ * 0.25;
        const isUnseen = story.isMine ? true : !it.seen;
        const stroke = isUnseen ? `url(#${gradId})` : "rgba(148, 163, 184, 0.36)";
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${segLen.toFixed(2)} ${(circ - segLen).toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"/>`;
      })
      .join("");

    return `
      <svg class="tc-st-ring-svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true">
        <defs>
          <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#34d399"/>
            <stop offset="50%" stop-color="#2aabee"/>
            <stop offset="100%" stop-color="#8b5cf6"/>
          </linearGradient>
        </defs>
        ${arcs}
      </svg>
    `;
  }

  function avatarInnerHtml(u) {
    if (u && u.avatarUrl) {
      return `<img src="${esc(u.avatarUrl)}" alt="" referrerpolicy="no-referrer" loading="lazy" onerror="this.remove()" />`;
    }
    return `<span>${esc((u && u.initials) || "?")}</span>`;
  }

  // ==================== 2. ENHANCED STORIES BAR & HEADER PILL ====================
  let _lastBarSig = "";
  let _lastPillSig = "";

  function renderStoryBarEnhanced(force = false) {
    const bar = document.getElementById("stories-bar");
    if (!bar) return;
    const stories = getStoriesFromStore();
    if (!stories.length) return;

    const sig = stories
      .map((s) => `${s.id}:${s.hasLiveStory ? 1 : 0}:${s.totalCount}:${s.unseenCount}:${s.seen ? 1 : 0}:${s.avatarUrl || ""}:${s.name}`)
      .join("|");
    if (!force && sig === _lastBarSig && bar.querySelector(".tc-st-item")) return;
    _lastBarSig = sig;

    bar.innerHTML = stories
      .map((st) => {
        const avStyle = st.avatarUrl ? "" : `background:${esc(st.color || "#3390ec")}`;
        const countBadge =
          st.totalCount > 1 && !st.isMine
            ? `<span class="tc-st-count-pill">${st.totalCount}</span>`
            : "";
        const addBadge = st.isMine
          ? `<button type="button" class="tc-st-add-badge" data-story-add="1" title="Add to Story" aria-label="Add Story">${ICONS.plus}</button>`
          : "";
        return `
          <div class="story-item tc-st-item ${st.seen ? "is-seen" : ""} ${st.hasLiveStory ? "has-live" : ""}" data-story-id="${esc(st.id)}" data-story-uid="${esc(st.userId || "")}">
            <div class="tc-st-ring-wrap">
              ${buildSegmentedRingSvg(st, 64)}
              <div class="tc-st-avatar" style="${avStyle}">
                ${avatarInnerHtml(st)}
              </div>
              ${addBadge}
              ${countBadge}
            </div>
            <span class="story-name tc-st-name">${esc(st.isMine ? "My Story" : st.name)}</span>
          </div>
        `;
      })
      .join("");
  }

  function renderHeaderStoriesPill() {
    if (!getToken()) return;
    const header = document.querySelector("header.sidebar-header");
    if (!header) return;

    let pillWrap = document.getElementById("tc-hdr-stories-pill");
    if (!pillWrap) {
      pillWrap = document.createElement("div");
      pillWrap.id = "tc-hdr-stories-pill";
      pillWrap.className = "tc-hdr-stories-pill";
      /* TC_HDR_STORIES_POS_V155 */
      const kids = Array.from(header.children);
      const titleEl = kids.find((el) => {
        if (el.querySelector("input, button")) return false;
        const txt = (el.textContent || "").trim();
        return /teleclone|helligram/i.test(txt) && txt.length < 40;
      });
      if (titleEl) {
        titleEl.insertAdjacentElement("afterend", pillWrap);
      } else {
        const rightCtrl = kids.find(
          (el) =>
            (el.matches("button, .icon-btn, .sidebar-header-actions, .header-actions, .sidebar-actions") ||
              el.querySelector("button, .icon-btn")) &&
            !/menu|drawer|hamburger/i.test((el.id || "") + " " + (el.className || ""))
        );
        if (rightCtrl) header.insertBefore(pillWrap, rightCtrl);
        else header.appendChild(pillWrap);
      }

      pillWrap.addEventListener("click", (e) => {
        const addBtn = e.target.closest("[data-hdr-story-add]");
        if (addBtn) {
          e.stopPropagation();
          openStoryCreator();
          return;
        }
        const toggleBtn = e.target.closest("[data-hdr-story-toggle]");
        if (toggleBtn) {
          e.stopPropagation();
          const isOpen = document.body.classList.toggle("tc-stories-open");
          if (isOpen) renderStoryBarEnhanced(true);
          renderHeaderStoriesPill();
        }
      });
    }

    const stories = getStoriesFromStore();
    const liveStacks = stories.filter((s) => s.hasLiveStory && s.totalCount > 0);
    const unseenUsers = liveStacks.filter((s) => !s.isMine && s.unseenCount > 0).length;
    const isOpen = document.body.classList.contains("tc-stories-open");

    const sig = `${liveStacks.map((s) => `${s.userId}:${s.unseenCount}:${s.avatarUrl}`).join(",")}|${isOpen ? 1 : 0}`;
    if (sig === _lastPillSig) return;
    _lastPillSig = sig;

    const previewStacks = liveStacks.slice(0, 3);
    const avatarsHtml = previewStacks.length
      ? `<div class="tc-hdr-st-stack">
          ${previewStacks
            .map(
              (s) => `
            <span class="tc-hdr-st-mini ${s.seen ? "seen" : ""}" style="${s.avatarUrl ? "" : `background:${esc(s.color || "#3390ec")}`}">
              ${avatarInnerHtml(s)}
            </span>`
            )
            .join("")}
        </div>`
      : "";

    const label = liveStacks.length
      ? `${liveStacks.length} ${liveStacks.length === 1 ? "Story" : "Stories"}`
      : "Stories";

    pillWrap.innerHTML = `
      <button type="button" class="tc-hdr-st-btn ${unseenUsers > 0 ? "has-unseen" : ""} ${isOpen ? "active" : ""}" data-hdr-story-toggle="1" title="Toggle Stories">
        ${avatarsHtml}
        <span class="tc-hdr-st-lbl">${esc(label)}</span>
      </button>
      <button type="button" class="tc-hdr-st-add" data-hdr-story-add="1" title="Post a Story" aria-label="Post a Story">${ICONS.plus}</button>
    `;
  }

  // ==================== 3. REALISTIC 9:16 TELEGRAM STORY VIEWER ====================
  let viewerState = null;

  function stopViewerLoop() {
    if (!viewerState) return;
    if (viewerState.rafId) {
      cancelAnimationFrame(viewerState.rafId);
      viewerState.rafId = 0;
    }
    if (viewerState.videoEl) {
      try {
        viewerState.videoEl.pause();
        viewerState.videoEl.src = "";
      } catch (_) {}
      viewerState.videoEl = null;
    }
  }

  function closeStoryViewer() {
    closeViewersSheet();
    stopViewerLoop();
    const ov = document.getElementById("tc-story-viewer-overlay");
    if (ov) {
      ov.classList.remove("tc-open");
      setTimeout(() => ov.remove(), 160);
    }
    viewerState = null;
    document.removeEventListener("keydown", onViewerKeyDown);
  }

  function spawnFloatingReaction(stageEl, emoji) {
    if (!stageEl) return;
    for (let i = 0; i < 4; i++) {
      const p = document.createElement("span");
      p.className = "tc-st-float-emoji";
      p.textContent = emoji;
      const offsetX = (Math.random() - 0.5) * 90;
      const delay = i * 55;
      p.style.left = `calc(50% + ${offsetX.toFixed(0)}px)`;
      p.style.animationDelay = `${delay}ms`;
      stageEl.appendChild(p);
      setTimeout(() => p.remove(), 1100 + delay);
    }
  }

  function openStoryViewer(startStoryId) {
    const allStacks = getStoriesFromStore().filter((s) => s.hasLiveStory && s.items.length > 0);
    if (!allStacks.length) {
      openStoryCreator();
      return;
    }

    let userIdx = allStacks.findIndex(
      (s) => String(s.id) === String(startStoryId) || s.items.some((it) => String(it.id) === String(startStoryId))
    );
    if (userIdx < 0) userIdx = 0;

    const startStack = allStacks[userIdx];
    let itemIdx = 0;
    if (!startStack.isMine) {
      const firstUnseen = startStack.items.findIndex((it) => !it.seen);
      if (firstUnseen >= 0) itemIdx = firstUnseen;
    }

    closeStoryViewer();

    const ov = document.createElement("div");
    ov.id = "tc-story-viewer-overlay";
    ov.className = "tc-story-viewer-overlay";
    ov.innerHTML = `
      <div class="tc-stv-backdrop-glow" id="tcStvGlow"></div>
      <button type="button" class="tc-stv-side-nav prev" id="tcStvPrevUser" aria-label="Previous">${ICONS.chevLeft}</button>
      <div class="tc-stv-card" id="tcStvCard">
        <div class="tc-stv-progress-row" id="tcStvProgress"></div>
        <div class="tc-stv-header" id="tcStvHeader">
          <div class="tc-stv-user">
            <div class="tc-stv-avatar" id="tcStvAvatar"></div>
            <div class="tc-stv-meta">
              <div class="tc-stv-name" id="tcStvName"></div>
              <div class="tc-stv-time" id="tcStvTime"></div>
            </div>
          </div>
          <div class="tc-stv-hdr-actions">
            <span class="tc-stv-paused-pill hidden" id="tcStvPausedPill">Paused</span>
            <button type="button" class="tc-stv-icon-btn hidden" id="tcStvMuteBtn" title="Toggle Sound">${ICONS.volOn}</button>
            <button type="button" class="tc-stv-icon-btn" id="tcStoryViewerClose" aria-label="Close" title="Close">${ICONS.close}</button>
          </div>
        </div>
        <div class="tc-stv-stage" id="tcStvStage"></div>
        <div class="tc-stv-footer" id="tcStvFooter"></div>
      </div>
      <button type="button" class="tc-stv-side-nav next" id="tcStvNextUser" aria-label="Next">${ICONS.chevRight}</button>
    `;

    document.body.appendChild(ov);
    requestAnimationFrame(() => ov.classList.add("tc-open"));

    viewerState = {
      stacks: allStacks,
      userIdx,
      itemIdx,
      paused: false,
      holding: false,
      muted: false,
      elapsedMs: 0,
      durationMs: DEFAULT_DURATION_MS,
      lastTickAt: 0,
      rafId: 0,
      videoEl: null,
      ov
    };

    ov.querySelector("#tcStoryViewerClose").onclick = closeStoryViewer;
    ov.querySelector("#tcStvPrevUser").onclick = (e) => { e.stopPropagation(); stepStory(-1); };
    ov.querySelector("#tcStvNextUser").onclick = (e) => { e.stopPropagation(); stepStory(1); };
    ov.addEventListener("click", (e) => {
      if (e.target === ov || e.target.id === "tcStvGlow") closeStoryViewer();
    });

    bindViewerGestures(ov.querySelector("#tcStvStage"), ov.querySelector("#tcStvCard"));
    document.addEventListener("keydown", onViewerKeyDown);
    renderCurrentStorySlide();
  }

  function onViewerKeyDown(e) {
    if (!viewerState) return;
    if (document.getElementById("tc-story-viewers-sheet")) {
      if (e.key === "Escape") closeViewersSheet();
      return;
    }
    const tag = (e.target && e.target.tagName || "").toUpperCase();
    if (tag === "INPUT" || tag === "TEXTAREA") {
      if (e.key === "Escape") e.target.blur();
      return;
    }
    if (e.key === "Escape") closeStoryViewer();
    else if (e.key === "ArrowRight") stepStory(1);
    else if (e.key === "ArrowLeft") stepStory(-1);
    else if (e.key === " ") {
      e.preventDefault();
      setViewerPaused(!viewerState.paused, true);
    }
  }

  function setViewerPaused(paused, showPill = false) {
    if (!viewerState) return;
    viewerState.paused = paused;
    const pill = document.getElementById("tcStvPausedPill");
    if (pill) pill.classList.toggle("hidden", !(paused && showPill));
    if (viewerState.videoEl) {
      if (paused) {
        try { viewerState.videoEl.pause(); } catch (_) {}
      } else {
        viewerState.videoEl.play().catch(() => {});
      }
    }
    if (!paused) viewerState.lastTickAt = performance.now();
  }

  function bindViewerGestures(stageEl, cardEl) {
    let downX = 0;
    let downY = 0;
    let downTime = 0;
    let holdTimer = 0;
    let didHold = false;
    let pointerActive = false;

    const endHold = () => {
      clearTimeout(holdTimer);
      if (didHold && viewerState) {
        viewerState.holding = false;
        cardEl.classList.remove("tc-stv-holding");
        setViewerPaused(false, false);
      }
      didHold = false;
    };

    stageEl.addEventListener("pointerdown", (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      if (e.target.closest("button, input, textarea, .tc-stv-footer, .tc-stv-header")) return;
      pointerActive = true;
      downX = e.clientX;
      downY = e.clientY;
      downTime = Date.now();
      didHold = false;

      clearTimeout(holdTimer);
      holdTimer = setTimeout(() => {
        if (!pointerActive || !viewerState) return;
        didHold = true;
        viewerState.holding = true;
        cardEl.classList.add("tc-stv-holding");
        setViewerPaused(true, false);
      }, 190);
    });

    stageEl.addEventListener("pointermove", (e) => {
      if (!pointerActive || didHold) return;
      const dx = e.clientX - downX;
      const dy = e.clientY - downY;
      if (Math.abs(dx) > 14 || Math.abs(dy) > 14) {
        clearTimeout(holdTimer);
      }
    });

    const onUp = (e) => {
      if (!pointerActive) return;
      pointerActive = false;
      const dx = e.clientX - downX;
      const dy = e.clientY - downY;
      const dt = Date.now() - downTime;

      if (didHold) {
        endHold();
        return;
      }
      clearTimeout(holdTimer);

      if (dy > 85 && Math.abs(dy) > Math.abs(dx) * 1.2) {
        closeStoryViewer();
        return;
      }
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        jumpUserStack(dx < 0 ? 1 : -1);
        return;
      }
      if (dt < 320 && Math.abs(dx) < 16 && Math.abs(dy) < 16) {
        const rect = cardEl.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / Math.max(1, rect.width);
        stepStory(relX < 0.32 ? -1 : 1);
      }
    };

    stageEl.addEventListener("pointerup", onUp);
    stageEl.addEventListener("pointercancel", () => {
      pointerActive = false;
      endHold();
    });
  }

  function jumpUserStack(dir) {
    if (!viewerState) return;
    const nextUser = viewerState.userIdx + dir;
    if (nextUser < 0 || nextUser >= viewerState.stacks.length) {
      closeStoryViewer();
      return;
    }
    viewerState.userIdx = nextUser;
    const stack = viewerState.stacks[nextUser];
    if (dir > 0 && !stack.isMine) {
      const firstUnseen = stack.items.findIndex((it) => !it.seen);
      viewerState.itemIdx = firstUnseen >= 0 ? firstUnseen : 0;
    } else {
      viewerState.itemIdx = dir > 0 ? 0 : Math.max(0, stack.items.length - 1);
    }
    renderCurrentStorySlide();
  }

  function stepStory(dir) {
    if (!viewerState) return;
    const stack = viewerState.stacks[viewerState.userIdx];
    const nextItem = viewerState.itemIdx + dir;
    if (nextItem >= 0 && nextItem < stack.items.length) {
      viewerState.itemIdx = nextItem;
      renderCurrentStorySlide();
      return;
    }
    jumpUserStack(dir);
  }

  function startProgressLoop() {
    if (!viewerState) return;
    viewerState.lastTickAt = performance.now();

    const tick = (now) => {
      if (!viewerState) return;
      const fillEl = document.querySelector(`.tc-stv-seg[data-seg="${viewerState.itemIdx}"] .tc-stv-seg-fill`);
      if (!viewerState.paused) {
        if (viewerState.videoEl && viewerState.videoEl.duration && isFinite(viewerState.videoEl.duration)) {
          const dur = Math.min(45, Math.max(2, viewerState.videoEl.duration));
          const pct = Math.min(1, viewerState.videoEl.currentTime / dur);
          if (fillEl) fillEl.style.transform = `scaleX(${pct.toFixed(4)})`;
          if (viewerState.videoEl.ended || pct >= 0.998) {
            stepStory(1);
            return;
          }
        } else {
          const dt = Math.min(100, Math.max(0, now - viewerState.lastTickAt));
          viewerState.elapsedMs += dt;
          const pct = Math.min(1, viewerState.elapsedMs / viewerState.durationMs);
          if (fillEl) fillEl.style.transform = `scaleX(${pct.toFixed(4)})`;
          if (pct >= 1) {
            stepStory(1);
            return;
          }
        }
      }
      viewerState.lastTickAt = now;
      viewerState.rafId = requestAnimationFrame(tick);
    };

    viewerState.rafId = requestAnimationFrame(tick);
  }

  function renderCurrentStorySlide() {
    if (!viewerState) return;
    stopViewerLoop();

    const stack = viewerState.stacks[viewerState.userIdx];
    const item = stack && stack.items[viewerState.itemIdx];
    if (!stack || !item) {
      closeStoryViewer();
      return;
    }

    viewerState.elapsedMs = 0;
    viewerState.durationMs = DEFAULT_DURATION_MS;
    viewerState.paused = false;

    const ov = viewerState.ov;
    const progRow = ov.querySelector("#tcStvProgress");
    const avEl = ov.querySelector("#tcStvAvatar");
    const nameEl = ov.querySelector("#tcStvName");
    const timeEl = ov.querySelector("#tcStvTime");
    const muteBtn = ov.querySelector("#tcStvMuteBtn");
    const stageEl = ov.querySelector("#tcStvStage");
    const footerEl = ov.querySelector("#tcStvFooter");
    const glowEl = ov.querySelector("#tcStvGlow");
    const pausedPill = ov.querySelector("#tcStvPausedPill");

    if (pausedPill) pausedPill.classList.add("hidden");

    const hasPrev = viewerState.itemIdx > 0 || viewerState.userIdx > 0;
    const hasNext = viewerState.itemIdx < stack.items.length - 1 || viewerState.userIdx < viewerState.stacks.length - 1;
    ov.querySelector("#tcStvPrevUser").style.opacity = hasPrev ? "1" : "0.22";
    ov.querySelector("#tcStvNextUser").style.opacity = hasNext ? "1" : "0.22";

    progRow.innerHTML = stack.items
      .map((_, i) => {
        const initScale = i < viewerState.itemIdx ? 1 : 0;
        return `<div class="tc-stv-seg" data-seg="${i}"><div class="tc-stv-seg-fill" style="transform:scaleX(${initScale})"></div></div>`;
      })
      .join("");

    avEl.style.background = stack.avatarUrl ? "transparent" : (stack.color || "#3390ec");
    avEl.innerHTML = avatarInnerHtml(stack);
    nameEl.textContent = stack.isMine ? "Your Story" : (stack.realName || stack.name);
    timeEl.textContent = item.time || "Just now";

    if (item.mediaUrl && item.mediaType === "photo") {
      glowEl.style.background = `url("${item.mediaUrl.replace(/"/g, '\\"')}") center/cover no-repeat`;
    } else {
      glowEl.style.background = item.bg || STORY_GRADIENTS[0];
    }

    muteBtn.classList.toggle("hidden", item.mediaType !== "video");
    if (item.mediaType === "video" && item.mediaUrl) {
      stageEl.style.background = "#090b0f";
      stageEl.innerHTML = `
        <video class="tc-stv-video" id="tcStvVideo" src="${esc(item.mediaUrl)}" playsinline webkit-playsinline autoplay ${viewerState.muted ? "muted" : ""}></video>
        <div class="tc-stv-vid-spinner" id="tcStvVidSpin"></div>
        ${item.text ? `<div class="tc-stv-caption-scrim"><div class="tc-stv-caption">${esc(item.text)}</div></div>` : ""}
      `;
      const vid = stageEl.querySelector("#tcStvVideo");
      const spin = stageEl.querySelector("#tcStvVidSpin");
      viewerState.videoEl = vid;
      vid.addEventListener("playing", () => { if (spin) spin.remove(); });
      vid.addEventListener("canplay", () => { if (spin) spin.remove(); });
      vid.play().catch(() => {
        vid.muted = true;
        viewerState.muted = true;
        muteBtn.innerHTML = ICONS.volOff;
        vid.play().catch(() => {});
      });
      muteBtn.innerHTML = viewerState.muted ? ICONS.volOff : ICONS.volOn;
      muteBtn.onclick = (e) => {
        e.stopPropagation();
        viewerState.muted = !viewerState.muted;
        if (viewerState.videoEl) viewerState.videoEl.muted = viewerState.muted;
        muteBtn.innerHTML = viewerState.muted ? ICONS.volOff : ICONS.volOn;
      };
    } else if (item.mediaUrl) {
      stageEl.style.background = "#090b0f";
      stageEl.innerHTML = `
        <div class="tc-stv-photo-blur" style="background-image:url('${esc(item.mediaUrl)}')"></div>
        <img class="tc-stv-photo" src="${esc(item.mediaUrl)}" alt="Story" />
        ${item.text ? `<div class="tc-stv-caption-scrim"><div class="tc-stv-caption">${esc(item.text)}</div></div>` : ""}
      `;
    } else {
      const len = (item.text || "").length;
      const sizeClass = len <= 45 ? "lg" : (len <= 130 ? "md" : "sm");
      stageEl.style.background = item.bg || STORY_GRADIENTS[0];
      stageEl.innerHTML = `<div class="tc-stv-text-body ${sizeClass}">${esc(item.text || "")}</div>`;
    }

    if (item.dbId && !stack.isMine && !item.seen) {
      item.seen = true;
      stack.unseenCount = Math.max(0, stack.items.filter((it) => !it.seen).length);
      stack.seen = stack.unseenCount === 0;
      apiReq(`/api/stories/${item.dbId}/view`, { method: "POST" })
        .then((r) => {
          if (r && typeof r.viewsCount === "number") item.viewsCount = r.viewsCount;
          renderStoryBarEnhanced(true);
          renderHeaderStoriesPill();
        })
        .catch(() => {});
    }

    if (stack.isMine) {
      footerEl.innerHTML = `
        <div class="tc-stv-owner-bar">
          <button type="button" class="tc-stv-views-pill" id="tcStvViewsBtn">
            <span class="tc-stv-ico">${ICONS.eye}</span>
            <span>${item.viewsCount || 0} ${item.viewsCount === 1 ? "view" : "views"}</span>
            ${item.likesCount > 0 ? `<span class="tc-stv-likes-chip">?? ${item.likesCount}</span>` : ""}
          </button>
          <div class="tc-stv-owner-btns">
            <button type="button" class="tc-stv-pill-btn" id="tcStvAddMoreBtn">${ICONS.plus}<span>Add</span></button>
            <button type="button" class="tc-stv-pill-btn danger" id="tcStvDelBtn" title="Delete Story">${ICONS.trash}</button>
          </div>
        </div>
      `;

      footerEl.querySelector("#tcStvViewsBtn").onclick = (e) => {
        e.stopPropagation();
        openViewersSheet(item);
      };
      footerEl.querySelector("#tcStvAddMoreBtn").onclick = (e) => {
        e.stopPropagation();
        closeStoryViewer();
        openStoryCreator();
      };
      footerEl.querySelector("#tcStvDelBtn").onclick = (e) => {
        e.stopPropagation();
        setViewerPaused(true, false);
        const doDelete = async () => {
          try {
            await apiReq(`/api/stories/${item.dbId}`, { method: "DELETE" });
            toast("Story deleted");
            stack.items.splice(viewerState.itemIdx, 1);
            refreshStories();
            if (stack.items.length === 0) {
              closeStoryViewer();
            } else {
              viewerState.itemIdx = Math.min(viewerState.itemIdx, stack.items.length - 1);
              renderCurrentStorySlide();
            }
          } catch (err) {
            setViewerPaused(false, false);
            toast((err && err.message) || "Failed to delete story");
          }
        };
        if (window.TCConfirmModal) {
          window.TCConfirmModal({
            title: "Delete Story",
            body: "Are you sure you want to delete this story?",
            confirmText: "Delete",
            instantClose: true,
            onConfirm: doDelete
          });
        } else {
          doDelete();
        }
      };
    } else {
      footerEl.innerHTML = `
        <div class="tc-stv-react-row">
          ${QUICK_REACTIONS.map((em) => `<button type="button" class="tc-stv-react-btn" data-st-react="${em}">${em}</button>`).join("")}
        </div>
        <div class="tc-stv-reply-bar">
          <input type="text" id="tcStvReplyInput" class="tc-stv-reply-input" placeholder="Reply privately..." autocomplete="off" />
          <button type="button" class="tc-stv-like-btn ${item.liked ? "liked" : ""}" id="tcStvLikeBtn" aria-label="Like Story">
            ${item.liked ? ICONS.heartFill : ICONS.heart}
          </button>
          <button type="button" class="tc-stv-send-btn" id="tcStvSendBtn" aria-label="Send Reply">${ICONS.send}</button>
        </div>
      `;

      const inp = footerEl.querySelector("#tcStvReplyInput");
      const likeBtn = footerEl.querySelector("#tcStvLikeBtn");
      const sendBtn = footerEl.querySelector("#tcStvSendBtn");

      inp.addEventListener("focus", () => setViewerPaused(true, false));
      inp.addEventListener("blur", () => { if (!viewerState?.holding) setViewerPaused(false, false); });

      const toggleLike = async (forceLike = false) => {
        if (!item.dbId) return;
        if (forceLike && item.liked) {
          spawnFloatingReaction(stageEl, "??");
          return;
        }
        item.liked = !item.liked;
        item.likesCount = Math.max(0, (item.likesCount || 0) + (item.liked ? 1 : -1));
        likeBtn.classList.toggle("liked", item.liked);
        likeBtn.innerHTML = item.liked ? ICONS.heartFill : ICONS.heart;
        if (item.liked) spawnFloatingReaction(stageEl, "??");
        try {
          const r = await apiReq(`/api/stories/${item.dbId}/like`, { method: "POST" });
          item.liked = Boolean(r.liked);
          item.likesCount = Number(r.likesCount || 0);
          likeBtn.classList.toggle("liked", item.liked);
          likeBtn.innerHTML = item.liked ? ICONS.heartFill : ICONS.heart;
        } catch (_) {}
      };

      const sendStoryDm = async (textMsg, quietToast = "Reply sent") => {
        if (!stack.userId) return;
        try {
          const dm = await apiReq("/api/chats/direct", {
            method: "POST",
            body: { targetUserId: Number(stack.userId) }
          });
          if (dm && dm.chat && dm.chat.id) {
            await apiReq(`/api/chats/${dm.chat.id}/messages`, {
              method: "POST",
              body: { text: textMsg }
            });
            toast(quietToast);
          }
        } catch (err) {
          toast((err && err.message) || "Could not send reply");
        }
      };

      likeBtn.onclick = (e) => {
        e.stopPropagation();
        toggleLike(false);
      };

      footerEl.querySelectorAll("[data-st-react]").forEach((btn) => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const em = btn.dataset.stReact;
          spawnFloatingReaction(stageEl, em);
          if (em === "??") {
            toggleLike(true);
          } else {
            sendStoryDm(`${em} Reacted to your story`, `Reacted ${em}`);
          }
        };
      });

      const doSendReply = async () => {
        const txt = (inp.value || "").trim();
        if (!txt) return;
        inp.value = "";
        inp.blur();
        await sendStoryDm(`?? Replied to your story:\n${txt}`, "Story reply sent");
      };

      sendBtn.onclick = (e) => {
        e.stopPropagation();
        doSendReply();
      };
      inp.onkeydown = (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          doSendReply();
        }
      };
    }

    startProgressLoop();
  }

  // ==================== 4. OWNER VIEWERS BOTTOM SHEET ====================
  function closeViewersSheet() {
    const sh = document.getElementById("tc-story-viewers-sheet");
    if (sh) sh.remove();
    if (viewerState) setViewerPaused(false, false);
  }

  async function openViewersSheet(item) {
    if (!item || !item.dbId) return;
    setViewerPaused(true, false);
    const old = document.getElementById("tc-story-viewers-sheet");
    if (old) old.remove();

    const sh = document.createElement("div");
    sh.id = "tc-story-viewers-sheet";
    sh.className = "tc-story-sheet-overlay";
    sh.innerHTML = `
      <div class="tc-stv-sheet">
        <div class="tc-stv-sheet-handle"></div>
        <div class="tc-stv-sheet-head">
          <div class="tc-stv-sheet-title" id="tcStvSheetTitle">Viewers</div>
          <button type="button" class="tc-stv-icon-btn" id="tcStvSheetClose" aria-label="Close">${ICONS.close}</button>
        </div>
        <div class="tc-stv-sheet-body" id="tcStvSheetBody">
          <div class="tc-stv-sheet-empty">Loading viewers...</div>
        </div>
      </div>
    `;
    sh.addEventListener("click", (e) => { if (e.target === sh) closeViewersSheet(); });
    sh.querySelector("#tcStvSheetClose").onclick = closeViewersSheet;
    document.body.appendChild(sh);

    try {
      const res = await apiReq(`/api/stories/${item.dbId}/viewers`);
      const list = res.viewers || [];
      const titleEl = sh.querySelector("#tcStvSheetTitle");
      const bodyEl = sh.querySelector("#tcStvSheetBody");
      if (titleEl) {
        titleEl.textContent = `${res.viewsCount || list.length} ${(res.viewsCount || list.length) === 1 ? "Viewer" : "Viewers"}${res.likesCount ? ` ? ?? ${res.likesCount}` : ""}`;
      }
      if (!list.length) {
        bodyEl.innerHTML = `<div class="tc-stv-sheet-empty">No one has viewed this story yet.</div>`;
      } else {
        bodyEl.innerHTML = list
          .map(
            (v) => `
          <div class="tc-stv-viewer-row">
            <div class="tc-stv-viewer-av" style="${v.avatarUrl ? "" : `background:${esc(v.color || "#3390ec")}`}">
              ${avatarInnerHtml(v)}
            </div>
            <div class="tc-stv-viewer-info">
              <div class="tc-stv-viewer-name">${esc(v.name)}</div>
              <div class="tc-stv-viewer-sub">${esc(v.username)}</div>
            </div>
            ${v.liked ? `<span class="tc-stv-viewer-heart" title="Liked">??</span>` : ""}
          </div>
        `
          )
          .join("");
      }
    } catch (err) {
      const bodyEl = sh.querySelector("#tcStvSheetBody");
      if (bodyEl) bodyEl.innerHTML = `<div class="tc-stv-sheet-empty">${esc((err && err.message) || "Failed to load viewers")}</div>`;
    }
  }

  // ==================== 5. TELEGRAM 9:16 STORY STUDIO (CREATOR) ====================
  function openStoryCreator() {
    const old = document.getElementById("tc-story-creator-overlay");
    if (old) old.remove();

    let mode = "text";
    let selectedBg = STORY_GRADIENTS[0];
    let selectedFile = null;
    let previewUrl = "";

    const ov = document.createElement("div");
    ov.id = "tc-story-creator-overlay";
    ov.className = "tc-story-creator-overlay";
    ov.innerHTML = `
      <div class="tc-stc-card">
        <div class="tc-stc-topbar">
          <div class="tc-stc-mode-tabs">
            <button type="button" class="tc-stc-tab active" data-stc-mode="text">${ICONS.text}<span>Text</span></button>
            <button type="button" class="tc-stc-tab" data-stc-mode="media">${ICONS.media}<span>Photo / Video</span></button>
          </div>
          <button type="button" class="tc-stv-icon-btn" id="tcStoryCreatorClose" aria-label="Close">${ICONS.close}</button>
        </div>

        <div class="tc-stc-preview" id="tcStcPreview" style="background:${selectedBg}">
          <textarea id="tcStcTextInput" class="tc-stc-canvas-input" maxlength="500" placeholder="Type your story..."></textarea>
          <div class="tc-stc-media-zone hidden" id="tcStcMediaZone">
            <input type="file" id="tcStcFileInput" accept="image/*,video/*" hidden />
            <div class="tc-stc-pick-prompt" id="tcStcPickPrompt">
              <div class="tc-stc-pick-icon">${ICONS.media}</div>
              <div class="tc-stc-pick-title">Choose Photo or Video</div>
              <div class="tc-stc-pick-sub">Visible to your contacts for 24 hours</div>
            </div>
            <div class="tc-stc-media-preview hidden" id="tcStcMediaPreview"></div>
            <button type="button" class="tc-stc-change-btn hidden" id="tcStcChangeBtn">Change</button>
          </div>
          <div class="tc-stc-caption-wrap hidden" id="tcStcCaptionWrap">
            <input type="text" id="tcStcCaptionInput" class="tc-stc-caption-input" maxlength="300" placeholder="Add a caption..." autocomplete="off" />
          </div>
        </div>

        <div class="tc-stc-controls">
          <div class="tc-stc-swatches" id="tcStcSwatches">
            ${STORY_GRADIENTS.map(
              (g, i) => `<button type="button" class="tc-stc-swatch ${i === 0 ? "active" : ""}" data-bg-idx="${i}" style="background:${g}" aria-label="Gradient ${i + 1}"></button>`
            ).join("")}
          </div>
          <div class="tc-stc-footer">
            <span class="tc-stc-ttl-pill">24h Story</span>
            <button type="button" class="tc-stc-publish-btn" id="tcStcPublishBtn">Post Story</button>
          </div>
        </div>
      </div>
    `;

    const closeCreator = () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      ov.classList.remove("tc-open");
      setTimeout(() => ov.remove(), 150);
    };

    ov.addEventListener("click", (e) => { if (e.target === ov) closeCreator(); });
    ov.querySelector("#tcStoryCreatorClose").onclick = closeCreator;

    const previewEl = ov.querySelector("#tcStcPreview");
    const textInput = ov.querySelector("#tcStcTextInput");
    const mediaZone = ov.querySelector("#tcStcMediaZone");
    const fileInput = ov.querySelector("#tcStcFileInput");
    const pickPrompt = ov.querySelector("#tcStcPickPrompt");
    const mediaPrev = ov.querySelector("#tcStcMediaPreview");
    const changeBtn = ov.querySelector("#tcStcChangeBtn");
    const capWrap = ov.querySelector("#tcStcCaptionWrap");
    const capInput = ov.querySelector("#tcStcCaptionInput");
    const swatchesEl = ov.querySelector("#tcStcSwatches");
    const publishBtn = ov.querySelector("#tcStcPublishBtn");

    const setMode = (nextMode) => {
      mode = nextMode;
      ov.querySelectorAll("[data-stc-mode]").forEach((b) => b.classList.toggle("active", b.dataset.stcMode === mode));
      const isText = mode === "text";
      textInput.classList.toggle("hidden", !isText);
      swatchesEl.classList.toggle("hidden", !isText);
      mediaZone.classList.toggle("hidden", isText);
      capWrap.classList.toggle("hidden", isText || !selectedFile);
      previewEl.style.background = isText ? selectedBg : "#0c0f14";
      if (!isText && !selectedFile) fileInput.click();
    };

    ov.querySelectorAll("[data-stc-mode]").forEach((btn) => {
      btn.onclick = () => setMode(btn.dataset.stcMode);
    });

    swatchesEl.addEventListener("click", (e) => {
      const sw = e.target.closest("[data-bg-idx]");
      if (!sw) return;
      selectedBg = STORY_GRADIENTS[Number(sw.dataset.bgIdx)] || STORY_GRADIENTS[0];
      previewEl.style.background = selectedBg;
      swatchesEl.querySelectorAll(".tc-stc-swatch").forEach((b) => b.classList.remove("active"));
      sw.classList.add("active");
    });

    pickPrompt.onclick = () => fileInput.click();
    changeBtn.onclick = () => fileInput.click();

    fileInput.onchange = () => {
      const f = fileInput.files && fileInput.files[0];
      if (!f) return;
      selectedFile = f;
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      previewUrl = URL.createObjectURL(f);
      const isVid = /^video\//i.test(f.type) || /\.(mp4|webm|mov|m4v|ogv)$/i.test(f.name);
      mediaPrev.innerHTML = isVid
        ? `<video src="${previewUrl}" class="tc-stc-media-el" playsinline muted autoplay loop></video>`
        : `<img src="${previewUrl}" class="tc-stc-media-el" alt="Preview" />`;
      pickPrompt.classList.add("hidden");
      mediaPrev.classList.remove("hidden");
      changeBtn.classList.remove("hidden");
      capWrap.classList.remove("hidden");
    };

    publishBtn.onclick = async () => {
      const textVal = mode === "text" ? (textInput.value || "").trim() : (capInput.value || "").trim();
      if (mode === "text" && !textVal) {
        toast("Write something for your story");
        textInput.focus();
        return;
      }
      if (mode === "media" && !selectedFile) {
        toast("Please select a photo or video");
        fileInput.click();
        return;
      }

      publishBtn.disabled = true;
      publishBtn.textContent = mode === "media" ? "Uploading..." : "Posting...";
      try {
        let mediaUrl = "";
        if (mode === "media" && selectedFile) {
          const fd = new FormData();
          fd.append("file", selectedFile, selectedFile.name);
          const up = await apiReq("/api/upload", { method: "POST", body: fd });
          mediaUrl = (up && ((up.attachment && up.attachment.src) || up.url || up.src)) || "";
          if (!mediaUrl) throw new Error("Media upload failed");
        }
        await apiReq("/api/stories", {
          method: "POST",
          body: { text: textVal, mediaUrl, bg: selectedBg }
        });
        closeCreator();
        await refreshStories();
        toast("Story posted!");
        const mine = getStoriesFromStore().find((s) => s.isMine && s.hasLiveStory);
        if (mine) openStoryViewer(mine.id);
      } catch (err) {
        publishBtn.disabled = false;
        publishBtn.textContent = "Post Story";
        toast((err && err.message) || "Failed to post story");
      }
    };

    document.body.appendChild(ov);
    requestAnimationFrame(() => {
      ov.classList.add("tc-open");
      textInput.focus();
    });
  }

  // ==================== 6. HOOK INTO BAR CLICKS & APP RENDERS ====================
  function bindStoryBarCapture() {
    const bar = document.getElementById("stories-bar");
    if (!bar || bar._tcStoryV154Bound) return;
    bar._tcStoryV154Bound = true;

    bar.addEventListener(
      "click",
      (e) => {
        const addBtn = e.target.closest("[data-story-add]");
        if (addBtn) {
          e.preventDefault();
          e.stopImmediatePropagation();
          openStoryCreator();
          return;
        }
        const item = e.target.closest(".story-item[data-story-id]");
        if (!item) return;
        e.preventDefault();
        e.stopImmediatePropagation();

        const sid = item.getAttribute("data-story-id");
        const stacks = getStoriesFromStore();
        const match = stacks.find((s) => String(s.id) === String(sid));
        if (!match) return;
        if (match.isMine && !match.hasLiveStory) {
          openStoryCreator();
        } else {
          openStoryViewer(match.id);
        }
      },
      true
    );
  }

  function wrapRenderAllHook() {
    if (window.App && typeof window.App.renderAll === "function" && !window.App._tcStoryV154Wrapped) {
      const prev = window.App.renderAll.bind(window.App);
      window.App.renderAll = function () {
        const res = prev();
        renderStoryBarEnhanced(false);
        renderHeaderStoriesPill();
        return res;
      };
      window.App._tcStoryV154Wrapped = true;
    }
  }

  function boot() {
    bindStoryBarCapture();
    wrapRenderAllHook();
    renderStoryBarEnhanced(true);
    renderHeaderStoriesPill();
    if (getToken()) setTimeout(refreshStories, 600);
    setTimeout(() => {
      bindStoryBarCapture();
      wrapRenderAllHook();
      renderStoryBarEnhanced(false);
      renderHeaderStoriesPill();
    }, 1200);
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.TCStorySystem = {
    refresh: refreshStories,
    openViewer: openStoryViewer,
    openCreator: openStoryCreator,
    closeViewer: closeStoryViewer
  };
})();
