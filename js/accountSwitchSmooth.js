(() => {
  "use strict";

  function closeSideDrawer() {
    const drawerOv =
      document.getElementById("drawer-overlay") ||
      document.querySelector(".drawer-overlay");
    const openDrawer = document.querySelector(
      "#drawer.open, #side-drawer.open, #drawer.active, #side-drawer.active, .drawer.open, .side-drawer.open"
    );

    if (openDrawer) {
      openDrawer.classList.remove("open", "active", "show");
      openDrawer.style.transform = "";
    }
    if (drawerOv) {
      drawerOv.classList.add("hidden");
      drawerOv.classList.remove("open", "active", "show");
    }

    document.body.classList.remove("drawer-open", "side-drawer-open");
    document.documentElement.classList.remove("drawer-open");
  }

  function hideInlineDrawerSettings() {
    const drawer =
      document.getElementById("drawer") ||
      document.getElementById("side-drawer") ||
      document.querySelector(".drawer, .side-drawer");
    if (!drawer) return;

    const candidates = drawer.querySelectorAll(
      '[id*="setting" i], [class*="setting" i], [data-view*="setting" i], [data-panel*="setting" i]'
    );
    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      const tag = el.tagName;
      if (tag === "BUTTON" || tag === "A") continue;
      if (el.querySelector("button, a, input, select")) continue;
      if (el.id === "drawer" || el.id === "side-drawer") continue;
      el.classList.add("hidden");
      el.classList.remove("open", "active", "show");
      el.style.display = "none";
    }
  }

  function navigateToSettingsTab() {
    closeSideDrawer();
    hideInlineDrawerSettings();

    // Hide any open modals/overlays that might block the Settings tab
    document
      .querySelectorAll(
        "#app-modal:not(.hidden), #info-panel:not(.hidden), #tcProSettingsOverlay, .tc-ps-overlay, .tc-pro-overlay"
      )
      .forEach((el) => {
        if (el.id === "app-modal" || el.id === "info-panel") {
          el.classList.add("hidden");
        } else if (el.classList) {
          el.classList.remove("open", "show");
          if (el.style) el.style.display = "none";
        }
      });

    const settingsBtn = document.querySelector(
      '#tcBottomNav [data-tab="settings"], #tcBottomNav [data-bnav="settings"], .tc-bottom-nav [data-tab="settings"], [data-tab="settings"], [data-bnav="settings"], #nav-settings, #tab-settings, button[aria-label*="Settings" i]'
    );
    if (settingsBtn && !settingsBtn.closest("#drawer, #side-drawer, .drawer, .side-drawer")) {
      settingsBtn.click();
      return true;
    }

    if (window.App && typeof window.App.switchTab === "function") {
      window.App.switchTab("settings");
      return true;
    }
    if (window.App && typeof window.App.setActiveTab === "function") {
      window.App.setActiveTab("settings");
      return true;
    }

    const hashFallback = () => {
      try {
        window.dispatchEvent(new CustomEvent("tc-navigate-tab", { detail: { tab: "settings" } }));
      } catch (_) {}
    };
    hashFallback();
    return false;
  }

  function isDrawerSettingsTrigger(target) {
    if (!target || !target.closest) return false;
    const item = target.closest(
      '#drawer button, #drawer a, #drawer .drawer-item, #side-drawer button, #side-drawer a, #side-drawer .drawer-item, .drawer button, .drawer a, .drawer .drawer-item, .side-drawer button, .side-drawer a, .side-drawer .drawer-item'
    );
    if (!item) return false;

    const attrBlob = [
      item.id || "",
      typeof item.className === "string" ? item.className : "",
      item.getAttribute("data-tab") || "",
      item.getAttribute("data-bnav") || "",
      item.getAttribute("data-action") || "",
      item.getAttribute("data-view") || "",
      item.getAttribute("href") || ""
    ].join(" ");

    if (/setting/i.test(attrBlob)) return true;

    const text = (item.textContent || "").trim().toLowerCase();
    return text === "settings" || text === "setting" || text.startsWith("settings ");
  }

  function bindDrawerSettingsIntercept() {
    if (window._tcDrawerSettingsBound) return;
    window._tcDrawerSettingsBound = true;

    document.addEventListener(
      "click",
      (e) => {
        if (!isDrawerSettingsTrigger(e.target)) return;
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        navigateToSettingsTab();
      },
      true
    );
  }

  function performSmoothAccountSwitch() {
    closeSideDrawer();
    hideInlineDrawerSettings();

    // Clear previous chat/call/translation transient UI states cleanly
    try {
      document.body.classList.remove("chat-open");
      document
        .querySelectorAll(".app-container.chat-open, .app-shell.chat-open")
        .forEach((el) => el.classList.remove("chat-open"));
    } catch (_) {}

    try {
      if (window.Store && typeof window.Store.getState === "function") {
        const st = window.Store.getState();
        if (st && "activeChatId" in st) {
          st.activeChatId = null;
        }
      }
    } catch (_) {}

    const runRefresh = () => {
      try {
        if (window.LiveBridge && typeof window.LiveBridge.syncAll === "function") {
          window.LiveBridge.syncAll();
        } else if (window.LiveBridge && typeof window.LiveBridge.refresh === "function") {
          window.LiveBridge.refresh();
        }
      } catch (_) {}

      try {
        if (window.App && typeof window.App.renderAll === "function") {
          window.App.renderAll();
        }
      } catch (_) {}
    };

    requestAnimationFrame(() => {
      runRefresh();
      setTimeout(runRefresh, 180);
      setTimeout(runRefresh, 650);
    });
  }

  function bindAccountSwitchListeners() {
    if (window._tcAccSwitchBound) return;
    window._tcAccSwitchBound = true;

    window.addEventListener("tc-account-switched", performSmoothAccountSwitch);
    window.addEventListener("tc-auth-changed", performSmoothAccountSwitch);
    window.addEventListener("tc-user-changed", performSmoothAccountSwitch);

    // Watch for account switch actions or token changes
    let lastToken = "";
    try {
      lastToken = localStorage.getItem("teleclone_live_jwt") || "";
    } catch (_) {}

    document.addEventListener(
      "click",
      (e) => {
        const btn = e.target && e.target.closest ? e.target.closest("button, a, .account-item, .tc-acc-item, [data-account-id], [data-switch-account]") : null;
        if (!btn) return;
        const meta = [
          btn.id || "",
          typeof btn.className === "string" ? btn.className : "",
          btn.getAttribute("data-action") || "",
          (btn.textContent || "").trim()
        ].join(" ");
        if (/switch.?account|use.?account|select.?account/i.test(meta) || btn.hasAttribute("data-switch-account") || btn.hasAttribute("data-account-id")) {
          setTimeout(() => {
            let curToken = "";
            try {
              curToken = localStorage.getItem("teleclone_live_jwt") || "";
            } catch (_) {}
            if (curToken && curToken !== lastToken) {
              lastToken = curToken;
              performSmoothAccountSwitch();
            } else {
              performSmoothAccountSwitch();
            }
          }, 120);
        }
      },
      true
    );

    window.addEventListener("storage", (e) => {
      if (e.key === "teleclone_live_jwt" && e.newValue && e.newValue !== lastToken) {
        lastToken = e.newValue;
        performSmoothAccountSwitch();
      }
    });
  }

  function boot() {
    bindDrawerSettingsIntercept();
    bindAccountSwitchListeners();
    hideInlineDrawerSettings();
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.TCAccountUX = {
    goToSettingsTab: navigateToSettingsTab,
    switchAccountSmooth: performSmoothAccountSwitch,
    closeDrawer: closeSideDrawer
  };
})();
