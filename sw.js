const SHELL_CACHE = "teleclone-shell-v65";
const API_CACHE = "teleclone-api-v2";
const MEDIA_CACHE = "teleclone-media-v1";
const MAX_MEDIA_CACHE_ITEMS = 180;
const PRECACHE_URLS = [
  "/",
  "/css/variables.css?v=65",
  "/css/layout.css?v=65",
  "/css/chat.css?v=65",
  "/css/modals.css?v=65",
  "/css/settings.css?v=65",
  "/css/auth.css?v=65",
  "/css/bottomNav.css?v=65",
  "/css/uiFixes.css?v=65",
  "/logo.png",
  "/js/store.js?v=65",
  "/js/main.js?v=65",
  "/js/botEngine.js?v=65",
  "/js/chat.js?v=65",
  "/js/social.js?v=65",
  "/js/settings.js?v=65",
  "/js/liveBridge.js?v=65",
  "/js/bottomNav.js?v=65",
  "/js/peerProfile.js?v=65",
  "/js/uiFixes.js?v=65",
  "/js/voiceAndProfile.js?v=65",
  "/js/offlineMode.js?v=65",
  "/js/cameraCapture.js?v=65",
  "/js/chatEnhancements.js?v=65",
  "/js/proSettings.js?v=65",
  "/js/proProfile.js?v=65",
  "/js/smoothRenderFix.js?v=65",
  "/js/optimisticSend.js?v=65",
  "/js/googleAuth.js?v=65",
  "/js/voiceCall.js?v=65",
  "/js/pushNotifications.js?v=65",
  "/js/mobileUxFix.js?v=65",
  "/js/perfSmooth.js?v=65",
  "/js/translator.js?v=65",
  "/js/accountSwitchSmooth.js?v=65",
  "/js/voiceChanger.js?v=65",
  "/js/chatActions.js?v=65",
  "/js/channelPro.js?v=65",
  "/js/photoCropper.js?v=65",
  "/js/protectedMedia.js?v=65"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      const batchSize = 6;
      for (let i = 0; i < PRECACHE_URLS.length; i += batchSize) {
        const batch = PRECACHE_URLS.slice(i, i + batchSize);
        await Promise.all(
          batch.map(async (u) => {
            try {
              const res = await fetch(u, u === "/" ? { cache: "reload" } : undefined);
              if (res && res.status === 200) {
                await cache.put(u, res);
              }
            } catch (_) {}
          })
        );
      }
    })()
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  const keep = new Set([SHELL_CACHE, API_CACHE, MEDIA_CACHE]);
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "CLEAR_API_CACHE") {
    event.waitUntil(caches.delete(API_CACHE));
  }
});

function fetchWithTimeout(req, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("timeout")), ms);
    fetch(req)
      .then((res) => {
        clearTimeout(timer);
        resolve(res);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

let _trimmingMedia = false;
async function trimMediaCache(cache) {
  if (_trimmingMedia) return;
  _trimmingMedia = true;
  try {
    const keys = await cache.keys();
    if (keys.length > MAX_MEDIA_CACHE_ITEMS) {
      const dropCount = keys.length - MAX_MEDIA_CACHE_ITEMS;
      for (let i = 0; i < dropCount; i++) {
        await cache.delete(keys[i]);
      }
    }
  } catch (_) {
  } finally {
    _trimmingMedia = false;
  }
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  let url;
  try {
    url = new URL(req.url);
  } catch (_) {
    return;
  }

  if (url.origin !== self.location.origin) return;
  if (url.pathname === "/sw.js" || url.pathname.startsWith("/ws")) return;
  if (url.pathname.startsWith("/api/auth/") || (req.mode === "navigate" && url.pathname.startsWith("/api/"))) return;

  // 1. Uploaded Media (/uploads/*) -> Bypass SW for Audio, Video & Range streams (fixes Android WebView playback)
  if (url.pathname.startsWith("/uploads/")) {
    const isMediaStream =
      req.headers.has("range") ||
      req.destination === "video" ||
      req.destination === "audio" ||
      /\.(mp4|mov|m4v|mkv|3gp|avi|ogv|mp3|wav|ogg|webm|m4a|aac|opus)$/i.test(url.pathname);
    if (isMediaStream) return;

    event.respondWith(
      (async () => {
        const cache = await caches.open(MEDIA_CACHE);
        const cached = await cache.match(url.pathname);
        if (cached) return cached;
        try {
          const netRes = await fetch(req);
          if (netRes && netRes.status === 200) {
            cache.put(url.pathname, netRes.clone()).then(() => trimMediaCache(cache)).catch(() => {});
          }
          return netRes;
        } catch (_) {
          return new Response("", { status: 503, statusText: "Offline" });
        }
      })()
    );
    return;
  }

  // 2. Static Assets (/js/*, /css/*, icons, manifest) -> Cache-First + ignoreSearch Offline Fallback
  const isStaticAsset =
    url.pathname.startsWith("/js/") ||
    url.pathname.startsWith("/css/") ||
    url.pathname === "/logo.png" ||
    url.pathname === "/manifest.json";

  if (isStaticAsset) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(SHELL_CACHE);
        const key = url.pathname + url.search;
        const exact = await cache.match(key);
        if (exact) return exact;
        try {
          const netRes = await fetch(req);
          if (netRes && netRes.status === 200) {
            cache.put(key, netRes.clone()).catch(() => {});
          }
          return netRes;
        } catch (_) {
          const loose =
            (await cache.match(url.pathname, { ignoreSearch: true })) ||
            (await caches.match(req, { ignoreSearch: true }));
          if (loose) return loose;
          return new Response("", { status: 503 });
        }
      })()
    );
    return;
  }

  // 3. API GET -> Network-First (6.5s timeout) + Offline API Cache fallback
  if (url.pathname.startsWith("/api/")) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(API_CACHE);
        const cacheKey = url.pathname + url.search;
        try {
          const netRes = await fetchWithTimeout(req, 6500);
          if (netRes && netRes.status === 200) {
            cache.put(cacheKey, netRes.clone()).catch(() => {});
          }
          return netRes;
        } catch (_) {
          const cached = await cache.match(cacheKey);
          if (cached) return cached;
          return new Response(JSON.stringify({ ok: false, offline: true }), {
            status: 503,
            headers: { "Content-Type": "application/json" }
          });
        }
      })()
    );
    return;
  }

  // 4. App HTML Shell (/) -> Fast Network-First (1.8s) with instant cache fallback
  event.respondWith(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      const isNav = req.mode === "navigate" || url.pathname === "/";
      const key = isNav ? "/" : url.pathname + url.search;
      try {
        const netRes = await fetchWithTimeout(req, 1800);
        if (netRes && netRes.status === 200) {
          cache.put(key, netRes.clone()).catch(() => {});
        }
        return netRes;
      } catch (_) {
        const cached = await cache.match(key);
        if (cached) return cached;
        if (isNav) {
          const home = await cache.match("/");
          if (home) return home;
        }
        return new Response("", { status: 503 });
      }
    })()
  );
});
