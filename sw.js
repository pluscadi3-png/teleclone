const SHELL_CACHE = "teleclone-shell-v59";
const API_CACHE = "teleclone-api-v2";
const MEDIA_CACHE = "teleclone-media-v1";
const PRECACHE_URLS = [
  "/",
  "/css/variables.css?v=59",
  "/css/layout.css?v=59",
  "/css/chat.css?v=59",
  "/css/modals.css?v=59",
  "/css/settings.css?v=59",
  "/css/auth.css?v=59",
  "/css/bottomNav.css?v=59",
  "/css/uiFixes.css?v=59",
  "/logo.png",
  "/js/store.js?v=59",
  "/js/main.js?v=59",
  "/js/botEngine.js?v=59",
  "/js/chat.js?v=59",
  "/js/social.js?v=59",
  "/js/settings.js?v=59",
  "/js/liveBridge.js?v=59",
  "/js/bottomNav.js?v=59",
  "/js/peerProfile.js?v=59",
  "/js/uiFixes.js?v=59",
  "/js/voiceAndProfile.js?v=59",
  "/js/offlineMode.js?v=59",
  "/js/cameraCapture.js?v=59",
  "/js/chatEnhancements.js?v=59",
  "/js/proSettings.js?v=59",
  "/js/proProfile.js?v=59",
  "/js/smoothRenderFix.js?v=59",
  "/js/optimisticSend.js?v=59",
  "/js/googleAuth.js?v=59",
  "/js/voiceCall.js?v=59",
  "/js/pushNotifications.js?v=59",
  "/js/mobileUxFix.js?v=59",
  "/js/perfSmooth.js?v=59",
  "/js/translator.js?v=59",
  "/js/accountSwitchSmooth.js?v=59",
  "/js/voiceChanger.js?v=59",
  "/js/chatActions.js?v=59",
  "/js/channelPro.js?v=59",
  "/js/photoCropper.js?v=59",
  "/js/protectedMedia.js?v=59"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      await Promise.all(
        PRECACHE_URLS.map(async (u) => {
          try {
            const res = await fetch(u, { cache: "reload" });
            if (res && res.status === 200) {
              await cache.put(u, res);
            }
          } catch (_) {}
        })
      );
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

async function buildRangeResponse(request, cachedResponse) {
  const rangeHeader = request.headers.get("range");
  if (!rangeHeader) return cachedResponse;

  const buf = await cachedResponse.arrayBuffer();
  const total = buf.byteLength;
  const match = /bytes=(\d+)-(\d*)/.exec(rangeHeader);
  if (!match) return cachedResponse;

  const start = parseInt(match[1], 10);
  const end = match[2] ? Math.min(parseInt(match[2], 10), total - 1) : total - 1;
  if (start >= total || start > end) {
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": `bytes */${total}` }
    });
  }

  const chunk = buf.slice(start, end + 1);
  return new Response(chunk, {
    status: 206,
    statusText: "Partial Content",
    headers: {
      "Content-Type": cachedResponse.headers.get("Content-Type") || "application/octet-stream",
      "Content-Range": `bytes ${start}-${end}/${total}`,
      "Content-Length": String(chunk.byteLength),
      "Accept-Ranges": "bytes"
    }
  });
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

  // 1. Uploaded Media (/uploads/*) -> Bypass SW for Video/Range streams (Android WebView compatibility)
  if (url.pathname.startsWith("/uploads/")) {
    const isVideoOrRange =
      req.headers.has("range") ||
      req.destination === "video" ||
      /\.(mp4|mov|m4v|mkv|3gp|avi|ogv)$/i.test(url.pathname);
    if (isVideoOrRange) return;
    event.respondWith(
      (async () => {
        const cache = await caches.open(MEDIA_CACHE);
        const cached = await cache.match(url.pathname);
        if (cached) return buildRangeResponse(req, cached.clone());
        try {
          const netRes = await fetch(req);
          if (netRes && netRes.status === 200) {
            cache.put(url.pathname, netRes.clone()).catch(() => {});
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

  // 3. API GET -> Network-First (12s timeout) + Offline API Cache fallback
  if (url.pathname.startsWith("/api/")) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(API_CACHE);
        const cacheKey = url.pathname + url.search;
        try {
          const netRes = await fetchWithTimeout(req, 12000);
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

  // 4. App HTML Shell (/) -> Network-First (3.5s) with fast cache fallback
  event.respondWith(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      const isNav = req.mode === "navigate" || url.pathname === "/";
      const key = isNav ? "/" : url.pathname + url.search;
      try {
        const netRes = await fetchWithTimeout(req, 3500);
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
