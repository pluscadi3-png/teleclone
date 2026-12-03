(() => {
  "use strict";

  let scrollIdleTimer = 0;
  window._tcIsScrolling = false;

  function markScrolling() {
    window._tcIsScrolling = true;
    clearTimeout(scrollIdleTimer);
    scrollIdleTimer = setTimeout(() => {
      window._tcIsScrolling = false;
      drainVideoQueue();
    }, 140);
  }

  // Viewport-only staggered video thumbnail loader (prevents chat/profile open network choke)
  const vidQueue = [];
  let vidDrainTimer = 0;

  function drainVideoQueue() {
    if (window._tcIsScrolling || vidDrainTimer || !vidQueue.length) return;
    vidDrainTimer = setTimeout(() => {
      vidDrainTimer = 0;
      if (window._tcIsScrolling) return;
      const v = vidQueue.shift();
      if (v && v.isConnected && v.dataset.tcVidHydrated !== "1") {
        v.dataset.tcVidHydrated = "1";
        v.preload = "metadata";
        try {
          if (v.readyState === 0) v.load();
        } catch (_) {}
      }
      if (vidQueue.length) drainVideoQueue();
    }, 75);
  }

  let vidObserver = null;
  if ("IntersectionObserver" in window) {
    vidObserver = new IntersectionObserver(
      (entries) => {
        for (let i = 0; i < entries.length; i++) {
          const ent = entries[i];
          if (!ent.isIntersecting) continue;
          const v = ent.target;
          vidObserver.unobserve(v);
          if (v.dataset.tcVidHydrated === "1") continue;
          vidQueue.push(v);
        }
        drainVideoQueue();
      },
      { rootMargin: "220px 0px" }
    );
  }

  function optimizeMedia(root) {
    if (!root || !root.querySelectorAll) return;

    const imgs = root.querySelectorAll("img:not([data-tc-img-opt])");
    for (let i = 0; i < imgs.length; i++) {
      const img = imgs[i];
      img.setAttribute("decoding", "async");
      if (!img.getAttribute("loading")) {
        img.setAttribute("loading", "lazy");
      }
      img.dataset.tcImgOpt = "1";
    }

    const vids = root.querySelectorAll("video[data-tc-lazy-vid]:not([data-tc-vid-bound])");
    for (let i = 0; i < vids.length; i++) {
      const v = vids[i];
      v.dataset.tcVidBound = "1";
      if (vidObserver) {
        vidObserver.observe(v);
      } else {
        v.preload = "metadata";
      }
    }
  }

  function bindSmoothScrollTrackers() {
    const ids = ["messages-container", "chat-list", "sidebar-tab-panel"];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el || el._tcScrollOptBound) return;
      el._tcScrollOptBound = true;
      el.addEventListener("scroll", markScrolling, { passive: true });
      optimizeMedia(el);

      let mediaRaf = 0;
      const obs = new MutationObserver(() => {
        if (mediaRaf) return;
        mediaRaf = requestAnimationFrame(() => {
          mediaRaf = 0;
          optimizeMedia(el);
        });
      });
      obs.observe(el, { childList: true, subtree: true });
    });
  }

  // Catch dynamically opened profile/media modals without a permanent body MutationObserver
  function bindModalMediaHook() {
    if (window._tcModalMediaBound) return;
    window._tcModalMediaBound = true;
    document.addEventListener(
      "click",
      () => {
        setTimeout(() => optimizeMedia(document.body), 160);
      },
      { passive: true }
    );
  }

  function bindViewportKeyboardSmooth() {
    if (!window.visualViewport || window._tcVvSmoothBound) return;
    window._tcVvSmoothBound = true;
    let prevH = window.visualViewport.height;
    let vvRaf = 0;

    window.visualViewport.addEventListener("resize", () => {
      const curH = window.visualViewport.height;
      const shrunk = curH < prevH - 60;
      prevH = curH;
      if (!shrunk) return;

      const mc = document.getElementById("messages-container");
      if (!mc) return;
      const dist = mc.scrollHeight - mc.scrollTop - mc.clientHeight;
      if (dist < 180) {
        if (vvRaf) cancelAnimationFrame(vvRaf);
        vvRaf = requestAnimationFrame(() => {
          vvRaf = 0;
          mc.scrollTop = mc.scrollHeight;
        });
      }
    });
  }

  function fixChatHeaderSafeArea() {
    const headers = document.querySelectorAll("header.chat-header, .chat-header");
    for (let i = 0; i < headers.length; i++) {
      const hdr = headers[i];
      hdr.style.setProperty("padding-top", "calc(var(--tc-safe-top, env(safe-area-inset-top, 0px)) + 8px)", "important");
      hdr.style.setProperty("padding-bottom", "8px", "important");
      hdr.style.setProperty("height", "auto", "important");
      hdr.style.setProperty("min-height", "calc(56px + var(--tc-safe-top, env(safe-area-inset-top, 0px)))", "important");
      hdr.style.setProperty("max-height", "none", "important");
      hdr.style.setProperty("flex", "0 0 auto", "important");
      hdr.style.setProperty("box-sizing", "border-box", "important");
    }
  }

  function bindChatHeaderSafeTop() {
    fixChatHeaderSafeArea();
    if (window._tcChatHdrSafeBound) return;
    window._tcChatHdrSafeBound = true;
    document.addEventListener(
      "click",
      () => {
        requestAnimationFrame(fixChatHeaderSafeArea);
      },
      { passive: true }
    );
    window.addEventListener("resize", fixChatHeaderSafeArea, { passive: true });
    setTimeout(fixChatHeaderSafeArea, 400);
    setTimeout(fixChatHeaderSafeArea, 1400);
  }

  function bindSidebarSearchToggle() {
    if (window._tcSbSearchBound) return;
    window._tcSbSearchBound = true;
    const header = document.querySelector("header.sidebar-header");
    const openBtn = document.getElementById("sidebar-search-open-btn");
    const backBtn = document.getElementById("sidebar-search-back-btn");
    const input = document.getElementById("global-search");
    const clearBtn = document.getElementById("search-clear-btn");
    if (!header || !openBtn || !backBtn || !input) return;

    const openSearch = () => {
      header.classList.add("tc-search-open");
      setTimeout(() => {
        try { input.focus(); } catch (_) {}
      }, 30);
    };

    const closeSearch = () => {
      header.classList.remove("tc-search-open");
      input.value = "";
      if (window.Store && typeof window.Store.getState === "function") {
        const st = window.Store.getState();
        if (st) {
          st.searchQuery = "";
          st.searchFilter = "all";
        }
      }
      input.dispatchEvent(new Event("input", { bubbles: true }));
      if (clearBtn && !clearBtn.classList.contains("hidden")) {
        clearBtn.click();
      }
      const tabs = document.getElementById("search-tabs");
      if (tabs) tabs.classList.add("hidden");
      try { input.blur(); } catch (_) {}
    };

    openBtn.addEventListener("click", (e) => {
      e.preventDefault();
      openSearch();
    });

    backBtn.addEventListener("click", (e) => {
      e.preventDefault();
      closeSearch();
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeSearch();
    });
  }

  function syncProfileStickyHeader(panel) {
    const root = panel && panel.querySelector(".tc-pf-root");
    if (!root) return;
    const topbar = root.querySelector(".tc-pf-topbar");
    const nameEl = root.querySelector(".tc-pf-name");
    const statusEl = root.querySelector(".tc-pf-status");
    if (topbar && nameEl) {
      let meta = topbar.querySelector(".tc-pf-sticky-meta");
      if (!meta) {
        meta = document.createElement("div");
        meta.className = "tc-pf-sticky-meta";
        meta.innerHTML = '<div class="tc-pf-sticky-name"></div><div class="tc-pf-sticky-status"></div>';
        topbar.appendChild(meta);
      }
      const sn = meta.querySelector(".tc-pf-sticky-name");
      const ss = meta.querySelector(".tc-pf-sticky-status");
      if (sn) sn.textContent = (nameEl.textContent || "").trim();
      if (ss) ss.textContent = statusEl ? (statusEl.textContent || "").trim() : "online";
    }
    root.classList.toggle("tc-pf-scrolled", panel.scrollTop > 46);
  }

  function bindProfileStickyHeader() {
    if (window._tcPfStickyBound) return;
    window._tcPfStickyBound = true;
    const panel = document.getElementById("sidebar-tab-panel");
    if (!panel) return;

    panel.addEventListener(
      "scroll",
      () => syncProfileStickyHeader(panel),
      { passive: true }
    );

    const mo = new MutationObserver(() => {
      if (panel.querySelector(".tc-pf-root")) {
        requestAnimationFrame(() => syncProfileStickyHeader(panel));
      }
    });
    mo.observe(panel, { childList: true });
    syncProfileStickyHeader(panel);
  }

    function bindComposerHeightSync() {
    if (window._tcCompHBound) return;
    window._tcCompHBound = true;
    const shell = document.getElementById("active-chat-shell");
    const comp = document.getElementById("chat-composer");
    if (!shell || !comp) return;

    const sync = () => {
      const h = comp.offsetHeight || 64;
      shell.style.setProperty("--tc-composer-h", h + "px");
    };
    sync();

    if (typeof ResizeObserver === "function") {
      try {
        new ResizeObserver(sync).observe(comp);
      } catch (_) {}
    }
    const inp = document.getElementById("msg-input");
    if (inp) {
      inp.addEventListener("input", () => requestAnimationFrame(sync));
      inp.addEventListener("focus", () => setTimeout(sync, 40));
      inp.addEventListener("blur", () => setTimeout(sync, 40));
    }
    window.addEventListener("resize", sync, { passive: true });
  }

    function bindArchiveAndSearchGuard() {
    if (window._tcArchGuardBound) return;
    window._tcArchGuardBound = true;

    const resetSearchIfClosed = () => {
      const head = document.querySelector("header.sidebar-header");
      const inp = document.getElementById("global-search");
      if (!head || head.classList.contains("tc-search-open")) return;
      const st = window.Store && window.Store.getState ? window.Store.getState() : null;
      if ((st && st.searchQuery) || (inp && inp.value)) {
        if (st) {
          st.searchQuery = "";
          st.searchFilter = "all";
        }
        if (inp) {
          inp.value = "";
          inp.dispatchEvent(new Event("input", { bubbles: true }));
        }
      }
    };

    // Returning from any chat (e.g. @BotFather) ensures full chat list is visible
    const mobileBack = document.getElementById("mobile-back-btn");
    if (mobileBack) {
      mobileBack.addEventListener("click", () => {
        const head = document.querySelector("header.sidebar-header");
        if (head) head.classList.remove("tc-search-open");
        setTimeout(resetSearchIfClosed, 0);
      });
    }

    // Tapping "Chats" bottom nav tab exits Archive view and clears any stuck search
    const bNav = document.getElementById("bottom-nav");
    if (bNav) {
      bNav.addEventListener("click", (e) => {
        const chatsBtn = e.target.closest('[data-tab="chats"], [data-nav="chats"], .bottom-nav-item:first-child');
        if (!chatsBtn) return;
        const archHdr = document.getElementById("archive-view-header");
        const exitBtn = document.getElementById("exit-archive-btn");
        if (archHdr && !archHdr.classList.contains("hidden") && exitBtn) {
          exitBtn.click();
        }
        const head = document.querySelector("header.sidebar-header");
        if (head) head.classList.remove("tc-search-open");
        setTimeout(resetSearchIfClosed, 0);
      });
    }

    // Ensure #exit-archive-btn always has crisp arrow icon
    const exitBtn = document.getElementById("exit-archive-btn");
    if (exitBtn && !exitBtn.querySelector("svg")) {
      exitBtn.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>';
    }
  }

    function bindArchivePullReveal() {
    if (window._tcArchPullV90) return;
    window._tcArchPullV90 = true;

    const sidebar = document.querySelector(".sidebar");
    if (!sidebar) return;

    const setReveal = (open) => {
      const row = document.getElementById("archived-banner-row");
      if (open && !row) return;
      document.body.classList.toggle("tc-archive-revealed", open);
      document.body.classList.toggle("tc-stories-open", open);
      if (row) row.classList.toggle("tc-archive-force-open", open);
    };

    const isChatsHome = () => {
      const app = document.querySelector(".app-container");
      if (app && app.classList.contains("mobile-chat-open")) return false;
      const tabPanel = document.getElementById("sidebar-tab-panel");
      if (tabPanel && !tabPanel.classList.contains("hidden")) return false;
      const archHdr = document.querySelector("#chat-list .archived-view-header");
      if (archHdr) return false;
      return true;
    };

    let sY = 0;
    let sX = 0;
    let ready = false;

    sidebar.addEventListener(
      "touchstart",
      (e) => {
        if (!e.touches || e.touches.length !== 1 || !isChatsHome()) {
          ready = false;
          return;
        }
        if (e.target.closest(".modal, #bottom-nav, #folders-bar, #stories-bar")) {
          ready = false;
          return;
        }
        const list = document.getElementById("chat-list");
        sY = e.touches[0].clientY;
        sX = e.touches[0].clientX;
        ready = !list || list.scrollTop <= 10;
      },
      { passive: true }
    );

    sidebar.addEventListener(
      "touchmove",
      (e) => {
        if (!e.touches || e.touches.length !== 1 || !isChatsHome()) return;
        const dy = e.touches[0].clientY - sY;
        const dx = e.touches[0].clientX - sX;
        if (Math.abs(dx) > Math.abs(dy) * 1.15) return;

        if (ready && dy > 22) {
          setReveal(true);
        } else if (document.body.classList.contains("tc-archive-revealed") && dy < -30) {
          setReveal(false);
        }
      },
      { passive: true }
    );

    // Desktop trackpad / mouse wheel reveal at top of chat list
    sidebar.addEventListener(
      "wheel",
      (e) => {
        if (!isChatsHome()) return;
        const list = document.getElementById("chat-list");
        if (e.deltaY < -10 && (!list || list.scrollTop <= 4)) {
          setReveal(true);
        } else if (e.deltaY > 18 && document.body.classList.contains("tc-archive-revealed")) {
          setReveal(false);
        }
      },
      { passive: true }
    );

    const chatList = document.getElementById("chat-list");
    if (chatList) {
      chatList.addEventListener(
        "scroll",
        () => {
          if (chatList.scrollTop > 48 && document.body.classList.contains("tc-archive-revealed")) {
            setReveal(false);
          }
        },
        { passive: true }
      );
    }

    // Tapping bottom "Chats" tab also exits uiFixes.js Archived Chats view cleanly
    const bNav = document.getElementById("bottom-nav");
    if (bNav) {
      bNav.addEventListener("click", (e) => {
        const chatsBtn = e.target.closest('[data-tab="chats"], [data-nav="chats"], .bottom-nav-item:first-child');
        if (!chatsBtn) return;
        const backBtn = document.getElementById("archived-back-btn");
        if (backBtn) backBtn.click();
      });
    }
  }

    function boot() {
    bindChatHeaderSafeTop();
    bindSidebarSearchToggle();
    bindProfileStickyHeader();
    bindComposerHeightSync();
    bindArchiveAndSearchGuard();
    bindArchivePullReveal();
    bindSmoothScrollTrackers();
    bindModalMediaHook();
    bindViewportKeyboardSmooth();
    setTimeout(bindSmoothScrollTrackers, 500);
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
