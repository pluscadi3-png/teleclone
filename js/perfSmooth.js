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
      if (input.value) {
        input.value = "";
        input.dispatchEvent(new Event("input", { bubbles: true }));
      }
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

    function boot() {
    bindChatHeaderSafeTop();
    bindSidebarSearchToggle();
    bindProfileStickyHeader();
    bindComposerHeightSync();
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
