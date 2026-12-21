(() => {
  "use strict";

  let lastRootBackAt = 0;

  function toast(msg) {
    if (window.App && typeof window.App.showToast === "function") {
      window.App.showToast(msg);
      return;
    }
    let t = document.getElementById("tcQuickToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "tcQuickToast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._tid);
    t._tid = setTimeout(() => t.classList.remove("show"), 2000);
  }

  function isVisible(el) {
    if (!el || !el.isConnected) return false;
    const st = window.getComputedStyle(el);
    if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) === 0) {
      return false;
    }
    const r = el.getBoundingClientRect();
    return r.width > 4 && r.height > 4 && r.right > 0 && r.left < window.innerWidth;
  }

  // ==================== 1. ENABLE ANDROID KEYBOARD SUGGESTIONS ====================
  const SKIP_INPUT_TYPES = new Set([
    "password",
    "email",
    "tel",
    "number",
    "url",
    "hidden",
    "file",
    "checkbox",
    "radio",
    "range",
    "date",
    "time",
    "color"
  ]);
  const SKIP_FIELD_RE = /(otp|code|phone|username|handle|password|passwd|token|pin)/i;

  function enableSuggestionsOnEl(el) {
    if (!el || el.nodeType !== 1) return;
    if (el.dataset.tcSugDone === "1") return;
    const tag = el.tagName;
    if (tag !== "TEXTAREA" && tag !== "INPUT") return;

    const type = (el.getAttribute("type") || "text").toLowerCase();
    if (tag === "INPUT" && SKIP_INPUT_TYPES.has(type)) return;

    const ident = (el.id || "") + " " + (el.name || "") + " " + (el.className || "");
    if (el.id !== "msg-input" && SKIP_FIELD_RE.test(ident)) return;

    // Remove autocomplete="off" and enable native correction/capitalization cleanly
    if (el.getAttribute("autocomplete") === "off") {
      el.removeAttribute("autocomplete");
    }
    el.setAttribute("autocorrect", "on");
    el.setAttribute("autocapitalize", "sentences");
    el.setAttribute("spellcheck", "true");
    el.spellcheck = true;
    el.dataset.tcSugDone = "1";
    if (tag === "TEXTAREA" && el.getAttribute("inputmode") === "text") {
      el.removeAttribute("inputmode");
    }

    const parentForm = el.closest("form");
    if (parentForm && parentForm.getAttribute("autocomplete") === "off") {
      parentForm.setAttribute("autocomplete", "on");
    }
  }

  function scanAllInputsForSuggestions() {
    document.querySelectorAll("textarea, input").forEach(enableSuggestionsOnEl);
  }

  document.addEventListener(
    "focusin",
    (e) => {
      enableSuggestionsOnEl(e.target);
    },
    true
  );

  // ==================== 2. SMART TELEGRAM-STYLE BACK BUTTON ====================
  function tryCloseBySelectors(containerSelectors, closeBtnSelectors) {
    for (const sel of containerSelectors) {
      const el = document.querySelector(sel);
      if (!isVisible(el)) continue;

      for (const btnSel of closeBtnSelectors) {
        const btn = el.querySelector(btnSel);
        if (btn && isVisible(btn)) {
          btn.click();
          return true;
        }
      }
      // Fallback: hide or remove overlay cleanly
      if (el.id === "app-modal" || el.id === "info-panel" || el.id === "story-viewer") {
        el.classList.add("hidden");
      } else {
        el.remove();
      }
      return true;
    }
    return false;
  }

  function closeOpenOverlays() {
    // A. Active fullscreen voice/video call -> minimize instead of dropping call
    const callOv = document.getElementById("tcVoiceCallOverlay");
    if (isVisible(callOv)) {
      const minBtn = document.getElementById("tcVcMinBtn");
      if (minBtn) {
        minBtn.click();
        return true;
      }
    }

    // B. Recent Calls Log modal
    if (tryCloseBySelectors(["#tcCallsLogOverlay"], ["#tcCallsCloseBtn"])) return true;

    // C. Camera capture / Media lightbox / Story viewer
    if (
      tryCloseBySelectors(
        [
          "#tcCameraOverlay",
          "#tcCamOverlay",
          ".tc-cam-overlay",
          "#media-viewer:not(.hidden)",
          "#image-lightbox:not(.hidden)",
          "#tcMediaViewer",
          "#tcMediaLightbox",
          ".tc-lightbox",
          ".media-lightbox:not(.hidden)",
          "#live-story-viewer",
          "#story-viewer:not(.hidden)",
          ".story-viewer:not(.hidden)"
        ],
        [
          "#tcCamCloseBtn",
          "#media-viewer-close",
          "#story-close-btn",
          ".tc-lightbox-close",
          ".close-btn",
          "[data-close]",
          "[aria-label='Close']",
          "[aria-label='Back']"
        ]
      )
    ) {
      return true;
    }

    /* === TC_UNIVERSAL_BACK_V150 === */
    // D. Peer Profile / Channel & Group Modals / Pro Overlays
    if (
      tryCloseBySelectors(
        [
          "#tcAddPostBackdrop",
          "#tcPeerProfileOverlay",
          "#tcPeerProfileBackdrop",
          ".tc-peer-overlay",
          ".tc-pp-overlay",
          "#tcProProfileOverlay",
          "#tcProSettingsOverlay",
          ".tc-ps-overlay",
          ".tc-pro-overlay",
          ".tc-dl-sheet-backdrop:not(.hidden)",
          ".tc-sheet-backdrop.show",
          ".tc-modal-overlay.show"
        ],
        [
          "#tcUpBackBtn",
          "#tc-dl-close-btn",
          "#tcPeerBackBtn",
          "#tcPeerCloseBtn",
          ".tc-pp-back",
          ".tc-ps-back",
          ".tc-back-btn",
          ".tc-close-btn",
          "[data-close]",
          "[aria-label='Back']",
          "[aria-label='Close']",
          "[title='Back']",
          "[title='Close']"
        ]
      )
    ) {
      return true;
    }

    // E. Any dynamic high z-index full-screen .tc-* overlay / sub-screen / sheet currently open
    const dynamicOverlays = Array.from(document.body.children).filter((el) => {
      if (!el || el.nodeType !== 1) return false;
      const id = el.id || "";
      const cls = typeof el.className === "string" ? el.className : "";
      if (
        id === "tcVoiceCallMiniBar" ||
        id === "tcQuickToast" ||
        id === "tcBottomNav" ||
        id === "bottom-nav" ||
        id === "tc-undo-toast" ||
        id === "app" ||
        id === "auth-screen" ||
        id === "drawer-overlay" ||
        id === "app-modal" ||
        el.classList.contains("app-container") ||
        el.classList.contains("hidden")
      ) {
        return false;
      }
      if (!/(overlay|backdrop|modal|viewer|lightbox|sheet|screen|popup|dialog)/i.test(id + " " + cls)) return false;
      const st = window.getComputedStyle(el);
      return st.position === "fixed" && Number(st.zIndex || 0) >= 500 && isVisible(el);
    });
    if (dynamicOverlays.length) {
      const topOv = dynamicOverlays[dynamicOverlays.length - 1];
      const backBtn = topOv.querySelector(
        "#tcStBack, #tcUpBackBtn, #tc-ca-cancel, #tc-dl-close-btn, #tc-cm-close, #tc-mg-close, #tc-cs-close, #tc-gs-close, .tc-ch-close, .tc-cs-close, [aria-label='Back'], [aria-label='Close'], [title='Back'], [title='Close'], [data-close], .back-btn, .close-btn, button[id*='Close'], button[id*='Back']"
      );
      if (backBtn && isVisible(backBtn)) {
        backBtn.click();
      } else if (topOv.classList.contains("open") || topOv.classList.contains("show")) {
        topOv.classList.remove("open", "show");
      } else {
        topOv.remove();
      }
      return true;
    }

    // F. Generic App Modal (#app-modal) & .modal:not(.hidden)
    const appModal = document.getElementById("app-modal");
    if (appModal && !appModal.classList.contains("hidden") && isVisible(appModal)) {
      const closeBtn = appModal.querySelector("#app-modal-close, .modal-close, [data-close]");
      if (closeBtn) closeBtn.click();
      else appModal.classList.add("hidden");
      return true;
    }
    const openModals = Array.from(document.querySelectorAll(".modal:not(.hidden), .modal-overlay:not(.hidden)")).filter(
      (m) => m.id !== "auth-screen" && isVisible(m)
    );
    if (openModals.length) {
      const topM = openModals[openModals.length - 1];
      const cBtn = topM.querySelector(".modal-close, .close-btn, [data-close], [aria-label='Close']");
      if (cBtn && isVisible(cBtn)) cBtn.click();
      else topM.classList.add("hidden");
      return true;
    }

    // G. Chat Info Panel
    const infoPanel = document.getElementById("info-panel");
    if (infoPanel && !infoPanel.classList.contains("hidden") && isVisible(infoPanel)) {
      const closeBtn = infoPanel.querySelector("#info-close-btn, #close-info-btn, .close-btn");
      if (closeBtn) closeBtn.click();
      else infoPanel.classList.add("hidden");
      return true;
    }

    // H. Navigation Drawer
    const drawerOv = document.getElementById("drawer-overlay") || document.querySelector(".drawer-overlay");
    const openDrawer = document.querySelector("#drawer.open, #side-drawer.open, .drawer.open, .side-drawer.open");
    if (openDrawer || (drawerOv && !drawerOv.classList.contains("hidden") && isVisible(drawerOv))) {
      if (drawerOv) {
        try { drawerOv.click(); } catch (_) {}
        drawerOv.classList.add("hidden");
      }
      if (openDrawer) openDrawer.classList.remove("open", "active");
      return true;
    }

    // I. In-chat tools & popups (Search bar, Multi-select bar, Reply Keyboard)
    const selectBar = document.querySelector(".tc-select-bar:not(.hidden)");
    if (isVisible(selectBar)) {
      const cancelSel = selectBar.querySelector("button[id*='Cancel'], button[id*='Close'], .tc-select-close, button");
      if (cancelSel) cancelSel.click();
      else selectBar.classList.add("hidden");
      return true;
    }

    const searchBar = document.getElementById("chat-search-bar");
    if (searchBar && !searchBar.classList.contains("hidden") && isVisible(searchBar)) {
      const toggle = document.getElementById("chat-search-toggle");
      if (toggle) toggle.click();
      else searchBar.classList.add("hidden");
      return true;
    }

    const replyKb = document.getElementById("bot-reply-keyboard");
    if (replyKb && !replyKb.classList.contains("hidden") && isVisible(replyKb)) {
      replyKb.classList.add("hidden");
      return true;
    }

    return false;
  }

  function closeTopMenusAndViewers() {
    // 1. Floating dropdowns, context menus & popups sitting on top of any screen
    const menuSelectors = [
      "#live-chat-ctx-menu:not(.hidden)",
      "#tcUpMoreMenu:not(.hidden)",
      ".tc-st-more-menu:not(.hidden)",
      "#chat-more-menu:not(.hidden)",
      "#msg-context-menu:not(.hidden)",
      "#chat-context-menu:not(.hidden)",
      "#send-options-menu:not(.hidden)",
      "#file-timer-menu:not(.hidden)",
      "#attach-menu:not(.hidden)",
      ".plus-attach-menu:not(.hidden)",
      "#emoji-picker:not(.hidden)",
      "#bot-cmd-popup:not(.hidden)",
      ".context-menu:not(.hidden)",
      ".tc-ctx-menu:not(.hidden)"
    ];
    for (const sel of menuSelectors) {
      const el = document.querySelector(sel);
      if (el && isVisible(el)) {
        el.classList.remove("tc-open", "open", "show");
        el.classList.add("hidden");
        return true;
      }
    }

    // 2. Confirm Modal (Clear History / Delete Chat / Block)
    const caModal = document.getElementById("tc-ca-modal-overlay");
    if (caModal && isVisible(caModal)) {
      const cancelBtn = caModal.querySelector("#tc-ca-cancel");
      if (cancelBtn) cancelBtn.click();
      else caModal.remove();
      return true;
    }

    // 3. Fullscreen Media Viewer, Protected Viewer, Story Viewer, Avatar Lightbox
    const mvClose = document.getElementById("tcMvCloseBtn");
    if (mvClose && isVisible(mvClose)) {
      mvClose.click();
      return true;
    }
    const pmClose = document.getElementById("tcPmClose");
    if (pmClose && isVisible(pmClose)) {
      pmClose.click();
      return true;
    }
    const storyViewer = document.getElementById("story-viewer");
    if (storyViewer && !storyViewer.classList.contains("hidden") && isVisible(storyViewer)) {
      const sClose = storyViewer.querySelector("#story-close-btn, .story-close-btn, [aria-label='Close']");
      if (sClose) sClose.click();
      else storyViewer.click();
      return true;
    }
    const avLb = document.querySelector(".avatar-lightbox:not(.hidden)");
    if (avLb && isVisible(avLb)) {
      const lbClose = avLb.querySelector("button, .close-btn");
      if (lbClose) lbClose.click();
      else avLb.classList.add("hidden");
      return true;
    }

    // 4. Channel / Group modals & sub-screens (pick topmost visible)
    const chSubBacks = Array.from(document.querySelectorAll("#tcStBack")).filter((b) => isVisible(b));
    if (chSubBacks.length) {
      chSubBacks[chSubBacks.length - 1].click();
      return true;
    }
    const chModalCloses = ["#tc-cm-close", "#tc-mg-close", "#tc-cs-close", "#tc-gs-close", "#tc-dl-close-btn"];
    for (const cSel of chModalCloses) {
      const btn = document.querySelector(cSel);
      if (btn && isVisible(btn)) {
        btn.click();
        return true;
      }
    }

    return false;
  }

  function closeActiveChatIfOpen() {
    // 1. Mobile back button inside chat header
    const backBtn = document.getElementById("mobile-back-btn") || document.querySelector(".chat-header .back-btn");
    if (isVisible(backBtn)) {
      backBtn.click();
      return true;
    }

    // 2. Fallback: mobile-chat-open class OR active chat open on desktop
    const openShell = document.querySelector(".app-container.mobile-chat-open, .app-container.chat-open, .app-shell.chat-open, body.chat-open");
    const activeChatId = window.Store && Store.getState ? Store.getState().activeChatId : null;
    const activeEl = document.getElementById("active-chat-shell");
    const desktopChatVisible = Boolean(activeChatId && activeEl && !activeEl.classList.contains("hidden"));

    if (openShell || desktopChatVisible) {
      if (openShell) openShell.classList.remove("mobile-chat-open", "chat-open");
      if (window.Store) {
        if (typeof Store.selectChat === "function") Store.selectChat(null);
        else if (Store.getState) Store.getState().activeChatId = null;
      }
      if (activeEl) activeEl.classList.add("hidden");
      const emptyEl = document.getElementById("chat-empty-state");
      if (emptyEl) emptyEl.classList.remove("hidden");
      document.querySelectorAll("#chat-list .chat-item.active").forEach((r) => r.classList.remove("active"));
      if (window.App && typeof window.App.renderAll === "function") window.App.renderAll();
      else if (window.App && typeof window.App.renderChatList === "function") window.App.renderChatList();
      return true;
    }

    return false;
  }

  function closeSidebarSubPageIfOpen() {
    const panel = document.getElementById("sidebar-tab-panel");
    if (!panel || panel.classList.contains("hidden") || !isVisible(panel)) return false;

    // Settings / Profile / Contacts nested sub-screen back buttons
    const subBack = panel.querySelector(
      "#tcStBackBtn, .tc-st-back-btn, [data-st-back], .tc-pf-back-btn, .tc-sub-back-btn, [aria-label='Back'], [title='Back']"
    );
    if (subBack && isVisible(subBack)) {
      subBack.click();
      return true;
    }
    return false;
  }

  function returnToChatsTabIfNeeded() {
    const activeTab = document.querySelector(
      "#bottom-nav .bottom-nav-item.active, #tcBottomNav .active, .tc-bottom-nav .active, .tc-bnav-item.active"
    );
    const tabName = activeTab
      ? (
          activeTab.getAttribute("data-btab") ||
          activeTab.getAttribute("data-tab") ||
          activeTab.getAttribute("data-bnav") ||
          activeTab.textContent ||
          ""
        )
          .trim()
          .toLowerCase()
      : "";

    const panel = document.getElementById("sidebar-tab-panel");
    const panelVisible = Boolean(panel && !panel.classList.contains("hidden") && isVisible(panel));

    if ((tabName && !tabName.includes("chat")) || panelVisible) {
      const chatsBtn = document.querySelector(
        '#bottom-nav .bottom-nav-item[data-btab="chats"], [data-btab="chats"], [data-tab="chats"], [data-bnav="chats"]'
      );
      if (chatsBtn) {
        chatsBtn.click();
        return true;
      }
      if (panelVisible) {
        panel.classList.add("hidden");
        return true;
      }
    }
    return false;
  }

  function closeChatsListSubViewIfOpen() {
    // 1. Archived Chats screen -> back to main chat list
    const archBack = document.getElementById("archived-back-btn");
    if (archBack && isVisible(archBack)) {
      archBack.click();
      return true;
    }

    // 2. Sidebar global search open -> close & clear search
    const sbHead = document.querySelector("header.sidebar-header");
    const searchClear = document.getElementById("search-clear-btn");
    const searchInput = document.getElementById("global-search") || document.querySelector(".sidebar-search input, #search-input");
    const searchOpen =
      Boolean(sbHead && sbHead.classList.contains("tc-search-open")) ||
      Boolean(searchClear && !searchClear.classList.contains("hidden") && isVisible(searchClear)) ||
      Boolean(searchInput && String(searchInput.value || "").trim().length > 0);

    if (searchOpen) {
      if (searchClear && isVisible(searchClear)) {
        searchClear.click();
      } else {
        if (searchInput) {
          searchInput.value = "";
          searchInput.dispatchEvent(new Event("input", { bubbles: true }));
          searchInput.blur();
        }
        if (sbHead) sbHead.classList.remove("tc-search-open");
      }
      return true;
    }

    // 3. Non-"All" folder tab (Personal / Bots / Groups / Channels / Unread) -> back to All
    const activeFolder = document.querySelector(".folder-tab.active");
    const folderId = activeFolder ? String(activeFolder.getAttribute("data-folder") || activeFolder.dataset.folder || "").toLowerCase() : "";
    if (activeFolder && folderId && folderId !== "all") {
      const allBtn = document.querySelector('.folder-tab[data-folder="all"]') || document.querySelector(".folder-tab");
      if (allBtn && allBtn !== activeFolder) {
        allBtn.click();
        return true;
      }
    }

    return false;
  }

  function handleBackAction() {
    // 1. Topmost popups, menus, confirm dialogs, media/story viewers, channel modals
    if (closeTopMenusAndViewers()) return true;
    // 2. Peer Profile, dynamic overlays, app modals, info panel, drawer, in-chat tools
    if (closeOpenOverlays()) return true;

    const isMobile = window.innerWidth <= 768;
    if (isMobile) {
      // Mobile: Active chat sits above sidebar tabs
      if (closeActiveChatIfOpen()) return true;
      if (closeSidebarSubPageIfOpen()) return true;
      if (returnToChatsTabIfNeeded()) return true;
      if (closeChatsListSubViewIfOpen()) return true;
    } else {
      // Desktop: Back out of Settings/Profile sub-pages & tabs first, then archived/search, then chat
      if (closeSidebarSubPageIfOpen()) return true;
      if (returnToChatsTabIfNeeded()) return true;
      if (closeChatsListSubViewIfOpen()) return true;
      if (closeActiveChatIfOpen()) return true;
    }

    return false;
  }

  // Native Android Capacitor Back Button Hook (requires @capacitor/app in APK)
  function initCapacitorBackButton() {
    const cap = window.Capacitor;
    const CapApp = cap && cap.Plugins && cap.Plugins.App;
    if (!CapApp || typeof CapApp.addListener !== "function") return false;
    if (window._tcCapBackBound) return true;
    window._tcCapBackBound = true;

    CapApp.addListener("backButton", () => {
      if (handleBackAction()) {
        lastRootBackAt = 0;
        return;
      }

      const now = Date.now();
      if (now - lastRootBackAt < 2000) {
        lastRootBackAt = 0;
        if (typeof CapApp.minimizeApp === "function") {
          CapApp.minimizeApp();
        } else if (typeof CapApp.exitApp === "function") {
          CapApp.exitApp();
        }
      } else {
        lastRootBackAt = now;
        toast("Press back again to exit");
      }
    });
    return true;
  }

  // Mobile Browser / Desktop Browser / PWA Back Button Hook (History API fallback)
  function initWebHistoryBackGuard() {
    if (window._tcWebBackBound) return;
    window._tcWebBackBound = true;

    let guardArmed = false;
    const armGuard = () => {
      if (window._tcCapBackBound) return;
      if (guardArmed && window.history.state && window.history.state.tcGuard === 1) return;
      guardArmed = true;
      try {
        window.history.pushState({ tcGuard: 1 }, "", window.location.href);
      } catch (_) {}
    };

    armGuard();
    document.addEventListener("pointerdown", armGuard, { passive: true });
    document.addEventListener("keydown", armGuard, { passive: true });

    window.addEventListener("popstate", () => {
      if (window._tcCapBackBound) return;
      if (handleBackAction()) {
        lastRootBackAt = 0;
        try {
          window.history.pushState({ tcGuard: 1 }, "", window.location.href);
        } catch (_) {}
        return;
      }

      const now = Date.now();
      if (now - lastRootBackAt < 2000) {
        lastRootBackAt = 0;
        guardArmed = false;
        return;
      }
      lastRootBackAt = now;
      toast("Press back again to exit");
      try {
        window.history.pushState({ tcGuard: 1 }, "", window.location.href);
      } catch (_) {}
    });
  }

  function boot() {
    scanAllInputsForSuggestions();
    initCapacitorBackButton();
    initWebHistoryBackGuard();

    let sugTimer = 0;
    const obs = new MutationObserver((muts) => {
      if (window._tcAnimatingOpen || window._tcIsScrolling || sugTimer) return;
      const mc = document.getElementById("messages-container");
      const cl = document.getElementById("chat-list");
      if (muts.every((m) => (mc && mc.contains(m.target)) || (cl && cl.contains(m.target)))) return;
      sugTimer = setTimeout(() => {
        sugTimer = 0;
        if (!window._tcAnimatingOpen && !window._tcIsScrolling) scanAllInputsForSuggestions();
      }, 450);
    });
    obs.observe(document.body, { childList: true, subtree: true });

    setTimeout(initCapacitorBackButton, 600);
    setTimeout(initCapacitorBackButton, 1800);
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.TCBackHandler = handleBackAction;
})();
