(() => {
  "use strict";

  const SHELL_CACHE = "teleclone-shell-v23";
  const MEDIA_CACHE = "teleclone-media-v1";
  const TOKEN_TRACK_KEY = "tc_offline_token_sig";
  const cachedMediaSet = new Set();

  let bannerEl = null;
  let hideTimer = null;
  let isCurrentlyOffline = !navigator.onLine;

  // ===== 1. Register Service Worker & Automatic Zero-Clear-Data Updater =====
  let _swReg = null;
  let _updateChecking = false;
  let _reloadingForUpdate = false;

  function isInActiveCall() {
    try {
      if (window.TCVoiceCall && typeof window.TCVoiceCall.getActiveCall === "function" && window.TCVoiceCall.getActiveCall()) return true;
      if (window.TCConferenceCall && typeof window.TCConferenceCall.isActive === "function" && window.TCConferenceCall.isActive()) return true;
    } catch (_) {}
    return false;
  }

  async function applyAppUpdateNow(serverVer) {
    if (_reloadingForUpdate || isInActiveCall()) return;
    const guardKey = "tc_applied_ver_" + serverVer;
    try {
      if (sessionStorage.getItem(guardKey) === "1") return;
      sessionStorage.setItem(guardKey, "1");
    } catch (_) {}
    _reloadingForUpdate = true;

    try {
      if (window.UI && typeof window.UI.showToast === "function") {
        window.UI.showToast("Updating TeleClone...");
      }
    } catch (_) {}

    try {
      if ("caches" in window) {
        const keys = await caches.keys();
        await Promise.all(keys.filter((k) => k.startsWith("teleclone-shell-")).map((k) => caches.delete(k)));
      }
    } catch (_) {}

    try {
      if (_swReg) await _swReg.update();
      if (_swReg && _swReg.waiting) _swReg.waiting.postMessage({ type: "SKIP_WAITING" });
    } catch (_) {}

    setTimeout(() => {
      window.location.reload();
    }, 350);
  }

  async function checkLiveAppVersion() {
    if (_updateChecking || _reloadingForUpdate || !navigator.onLine) return;
    const localVer = window.__TC_BUILD_VER || "";
    if (!localVer) return;
    _updateChecking = true;
    try {
      const res = await fetch("/api/app-version?t=" + Date.now(), {
        cache: "no-store",
        credentials: "same-origin"
      });
      if (!res || !res.ok) return;
      const data = await res.json();
      const serverVer = data && data.version ? String(data.version) : "";
      if (serverVer && serverVer !== localVer) {
        await applyAppUpdateNow(serverVer);
      }
    } catch (_) {
    } finally {
      _updateChecking = false;
    }
  }

  function registerOfflineSW() {
    if ("serviceWorker" in navigator) {
      const hadController = Boolean(navigator.serviceWorker.controller);
      navigator.serviceWorker
        .register("/sw.js", { scope: "/", updateViaCache: "none" })
        .then((reg) => {
          _swReg = reg;
          if (navigator.onLine) {
            warmShellAssets();
            reg.update().catch(() => {});
          }
        })
        .catch((err) => console.warn("[OfflineSW]", err));

      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (!hadController || _reloadingForUpdate || isInActiveCall()) return;
        const guard = "tc_sw_reloaded_" + (window.__TC_BUILD_VER || "1");
        try {
          if (sessionStorage.getItem(guard) === "1") return;
          sessionStorage.setItem(guard, "1");
        } catch (_) {}
        _reloadingForUpdate = true;
        window.location.reload();
      });
    }

    // Silent update checks: on boot, whenever app returns from background, on reconnect, & every 5 min
    setTimeout(checkLiveAppVersion, 2200);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") {
        if (_swReg && navigator.onLine) _swReg.update().catch(() => {});
        checkLiveAppVersion();
      }
    });
    window.addEventListener("focus", () => checkLiveAppVersion());
    window.addEventListener("online", () => setTimeout(checkLiveAppVersion, 1200));
    setInterval(checkLiveAppVersion, 5 * 60 * 1000);
  }

  async function warmShellAssets() {
    // Service Worker caches versioned JS/CSS automatically on first load (no boot flood)
    if ("caches" in window) caches.delete("teleclone-shell-v1").catch(() => {});
  }

  // Account switch ya logout par purane account ki API cache clear karein
  function syncAccountCachePrivacy() {
    let token = "";
    for (let i = 0; i < localStorage.length; i++) {
      const v = localStorage.getItem(localStorage.key(i)) || "";
      if (v.startsWith("eyJ") && v.split(".").length === 3) {
        token = v;
        break;
      }
    }
    const sig = token ? token.slice(-16) : "";
    const prev = localStorage.getItem(TOKEN_TRACK_KEY) || "";
    if (prev && prev !== sig) {
      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({ type: "CLEAR_API_CACHE" });
      }
      if ("caches" in window) caches.delete("teleclone-api-v2").catch(() => {});
    }
    localStorage.setItem(TOKEN_TRACK_KEY, sig);
  }

  // ===== 2. Auto-Cache Downloaded / Played Media (Photos, Videos, Voice) =====
  async function saveMediaToOfflineCache(rawUrl) {
    if (!rawUrl || !navigator.onLine || !("caches" in window)) return;
    let url;
    try {
      url = new URL(rawUrl, window.location.origin);
    } catch (_) {
      return;
    }
    if (url.origin !== window.location.origin || !url.pathname.startsWith("/uploads/")) return;
    if (cachedMediaSet.has(url.pathname)) return;
    cachedMediaSet.add(url.pathname);

    try {
      const cache = await caches.open(MEDIA_CACHE);
      const exists = await cache.match(url.pathname);
      if (exists) return;
      const res = await fetch(url.href);
      if (res && res.status === 200) {
        await cache.put(url.pathname, res.clone());
      }
    } catch (_) {
      cachedMediaSet.delete(url.pathname);
    }
  }

  function scanVisibleMedia() {
    if (!navigator.onLine) return;
    document.querySelectorAll('img[src*="/uploads/"]').forEach((img) => {
      saveMediaToOfflineCache(img.getAttribute("src"));
    });
    document.querySelectorAll('[data-voice-src*="/uploads/"]').forEach((el) => {
      saveMediaToOfflineCache(el.getAttribute("data-voice-src"));
    });
  }

  // Video play karne par ya koi photo/video/file download click par full file cache kar lein
  document.addEventListener(
    "play",
    (e) => {
      const target = e.target;
      if (!target || (target.tagName !== "VIDEO" && target.tagName !== "AUDIO")) return;
      const src = target.currentSrc || target.getAttribute("src");
      if (src) saveMediaToOfflineCache(src);
    },
    true
  );

  document.addEventListener(
    "click",
    (e) => {
      const link = e.target.closest('a[href*="/uploads/"]');
      if (link) saveMediaToOfflineCache(link.getAttribute("href"));
    },
    true
  );

  // ===== 3. Telegram-Style Top "Connect to internet" Banner =====
  function ensureBanner() {
    if (bannerEl) return bannerEl;
    bannerEl = document.createElement("div");
    bannerEl.id = "tcOfflineBanner";
    bannerEl.className = "tc-offline-banner";
    bannerEl.innerHTML = `
      <span class="tc-ob-spinner"></span>
      <span class="tc-ob-text">Connect to internet</span>
    `;
    document.body.appendChild(bannerEl);
    return bannerEl;
  }

  function showOfflineBanner() {
    isCurrentlyOffline = true;
    clearTimeout(hideTimer);
    const el = ensureBanner();
    el.classList.remove("is-online");
    el.classList.add("is-visible");
    el.querySelector(".tc-ob-text").textContent = "Connect to internet";
    document.body.classList.add("tc-offline-active");
  }

  function showBackOnlineBanner() {
    const wasOffline = isCurrentlyOffline;
    isCurrentlyOffline = false;
    clearTimeout(hideTimer);

    if (!wasOffline) {
      if (bannerEl) bannerEl.classList.remove("is-visible");
      document.body.classList.remove("tc-offline-active");
      return;
    }

    const el = ensureBanner();
    el.classList.add("is-visible", "is-online");
    el.querySelector(".tc-ob-text").textContent = "Connected";

    hideTimer = setTimeout(() => {
      el.classList.remove("is-visible", "is-online");
      document.body.classList.remove("tc-offline-active");
    }, 1800);

    // Net wapas aane par fresh chats sync karein (bina page reload kiye)
    try {
      if (window.App && typeof window.App.renderAll === "function") {
        window.App.renderAll();
      }
    } catch (_) {}
  }

  // Real connectivity verify karein (sirf navigator.onLine par bharosa nahi)
  async function checkConnectivity() {
    if (!navigator.onLine) {
      showOfflineBanner();
      return;
    }
    try {
      const res = await fetch("/api/health", { cache: "no-store" });
      if (res && res.ok) showBackOnlineBanner();
      else showOfflineBanner();
    } catch (_) {
      showOfflineBanner();
    }
  }

  window.addEventListener("offline", showOfflineBanner);
  window.addEventListener("online", () => {
    checkConnectivity();
    warmShellAssets();
  });

  window.addEventListener("DOMContentLoaded", () => {
    registerOfflineSW();
    syncAccountCachePrivacy();

    if (!navigator.onLine) showOfflineBanner();
    else checkConnectivity();

    scanVisibleMedia();
    let _offScanTimer = 0;
    const scheduleScanMedia = () => {
      if (!navigator.onLine || _offScanTimer) return;
      _offScanTimer = setTimeout(() => {
        _offScanTimer = 0;
        if (window._tcIsScrolling) {
          scheduleScanMedia();
          return;
        }
        if (navigator.onLine) scanVisibleMedia();
      }, 450);
    };
    const obs = new MutationObserver(scheduleScanMedia);
    obs.observe(document.body, { childList: true, subtree: true });

    // Har 12 second mein check karein agar offline ho to net wapas aaya ya nahi
    setInterval(() => {
      if (isCurrentlyOffline && navigator.onLine) checkConnectivity();
      syncAccountCachePrivacy();
    }, 12000);
  });
})();