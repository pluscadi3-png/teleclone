(() => {
  "use strict";

  const ACCOUNTS_KEY = "tc_saved_accounts_v1";
  const JWT_KEY = "teleclone_live_jwt";

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function closeSideDrawer() {
    const navDrawer = document.getElementById("nav-drawer");
    const drawerOv = document.getElementById("drawer-overlay");
    if (navDrawer) {
      navDrawer.classList.remove("open", "active", "show");
    }
    if (drawerOv) {
      drawerOv.classList.add("hidden");
      drawerOv.classList.remove("open", "active", "show");
    }
    document.body.classList.remove("drawer-open", "side-drawer-open");
  }

  function goToSettingsTab() {
    closeSideDrawer();

    // Hide legacy full-screen settings overlay
    const legacyOverlay = document.getElementById("settings-overlay");
    if (legacyOverlay) legacyOverlay.classList.add("hidden");

    // Exit active mobile chat view so sidebar + bottom nav Settings tab is visible
    document.body.classList.remove("chat-open");
    document
      .querySelectorAll(".app-container.chat-open, .app-shell.chat-open, #app.chat-open")
      .forEach((el) => el.classList.remove("chat-open"));

    const settingsBtn = document.querySelector('.bottom-nav-item[data-btab="settings"]');
    if (settingsBtn) {
      settingsBtn.click();
      return true;
    }

    if (window.ProSettings && typeof window.ProSettings.openSettings === "function") {
      window.ProSettings.openSettings();
      return true;
    }
    return false;
  }

  function bindDrawerSettingsRedirect() {
    if (window._tcNavDrawerSetBound) return;
    window._tcNavDrawerSetBound = true;

    document.addEventListener(
      "click",
      (e) => {
        const btn =
          e.target && e.target.closest
            ? e.target.closest('#nav-drawer .drawer-item[data-action="settings"], #prof-settings-btn')
            : null;
        if (!btn) return;
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        goToSettingsTab();
      },
      true
    );
  }

  // Sync real saved accounts into the side drawer #account-list dropdown for instant switching
  function renderDrawerSavedAccounts() {
    const listEl = document.getElementById("account-list");
    if (!listEl) return;

    let accounts = [];
    try {
      const parsed = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
      if (Array.isArray(parsed)) accounts = parsed;
    } catch (_) {}

    if (accounts.length === 0) return;

    const activeTok = localStorage.getItem(JWT_KEY) || "";
    const rowsHtml = accounts
      .map((acc) => {
        const isCur = acc.token === activeTok;
        const initials = String(acc.name || "U").trim().slice(0, 2).toUpperCase();
        const avatarInner = acc.avatarUrl
          ? '<img src="' + esc(acc.avatarUrl) + '" alt="" class="tc-dacc-img" />'
          : '<span>' + esc(initials) + "</span>";
        return (
          '<button type="button" class="account-item tc-dacc-row' +
          (isCur ? " active" : "") +
          '" data-tc-acc-token="' +
          esc(acc.token) +
          '">' +
            '<span class="tc-dacc-av">' + avatarInner + "</span>" +
            '<span class="tc-dacc-info">' +
              '<span class="tc-dacc-name">' + esc(acc.name || "Account") + "</span>" +
              '<span class="tc-dacc-sub">' + esc(acc.phone || acc.username || (isCur ? "Active" : "")) + "</span>" +
            "</span>" +
            (isCur ? '<span class="tc-dacc-check">&#10003;</span>' : "") +
          "</button>"
        );
      })
      .join("");

    const addRow =
      accounts.length < 3
        ? '<button type="button" class="account-item tc-dacc-row tc-dacc-add" data-tc-acc-add="1">' +
            '<span class="tc-dacc-av">+</span>' +
            '<span class="tc-dacc-info"><span class="tc-dacc-name">Add Account</span></span>' +
          "</button>"
        : "";

    listEl.innerHTML = rowsHtml + addRow;
  }

  function bindDrawerAccountSwitcher() {
    if (window._tcDrawerAccBound) return;
    window._tcDrawerAccBound = true;

    const trigger = document.getElementById("account-switcher-trigger");
    if (trigger) {
      trigger.addEventListener("click", () => {
        setTimeout(renderDrawerSavedAccounts, 10);
      });
    }

    document.addEventListener(
      "click",
      (e) => {
        const addBtn = e.target && e.target.closest ? e.target.closest("#account-list [data-tc-acc-add]") : null;
        if (addBtn) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          closeSideDrawer();
          if (window.ProSettings && typeof window.ProSettings.openAddAccount === "function") {
            window.ProSettings.openAddAccount();
          } else {
            goToSettingsTab();
          }
          return;
        }

        const accBtn = e.target && e.target.closest ? e.target.closest("#account-list [data-tc-acc-token]") : null;
        if (!accBtn) return;
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();

        const tok = accBtn.getAttribute("data-tc-acc-token") || "";
        const activeTok = localStorage.getItem(JWT_KEY) || "";
        if (!tok || tok === activeTok) {
          closeSideDrawer();
          return;
        }

        let accounts = [];
        try {
          accounts = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
        } catch (_) {}
        const targetAcc = accounts.find((a) => a.token === tok);
        if (!targetAcc) return;

        if (window.ProSettings && typeof window.ProSettings.switchToAccount === "function") {
          window.ProSettings.switchToAccount(targetAcc);
        } else if (typeof window.LiveBridgeHotSwitch === "function") {
          document.body.classList.add("tc-acc-switching");
          window.LiveBridgeHotSwitch(tok).then((ok) => {
            closeSideDrawer();
            document.body.classList.remove("tc-acc-switching");
            if (!ok) window.location.reload();
          });
        }
      },
      true
    );

    window.addEventListener("tc-account-switched", () => {
      setTimeout(renderDrawerSavedAccounts, 120);
    });
  }

  function boot() {
    bindDrawerSettingsRedirect();
    bindDrawerAccountSwitcher();
    setTimeout(renderDrawerSavedAccounts, 700);
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.TCAccountUX = {
    goToSettingsTab,
    closeDrawer: closeSideDrawer,
    refreshDrawerAccounts: renderDrawerSavedAccounts
  };
})();
