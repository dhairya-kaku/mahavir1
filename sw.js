/* Mahavir Khakhra Gruh Udyog — Service Worker (Strict Offline Fallback + Fresh CSS/JS) */
const CACHE_VERSION = "mahavir-khakhra-v20";
const OFFLINE_CACHE_KEY = "/offline.html";

// Only static assets needed by offline.html and PWA/APK icons.
// Website HTML pages (/, /about, /menu, /process, /contact, /privacy, /terms) are
// intentionally NOT precached or cached so offline visits always show offline.html.
const STATIC_PRECACHE_URLS = [
  "/styles.css",
  "/i18n.js",
  "/script.js",
  "/site.webmanifest",
  "/logo.png",
  "/icon-192.png",
  "/icon-512.png",
  "/icon-maskable-192.png",
  "/icon-maskable-512.png",
  "/apple-touch-icon.png",
  "/favicon.ico",
  "/favicon-48x48.png",
  "/favicon-96x96.png",
  "/favicon-144x144.png",
  "/notification-badge.png"
];

async function cacheOfflinePage(cache) {
  const candidates = ["/offline", "/offline.html"];
  for (const url of candidates) {
    try {
      const res = await fetch(url, { cache: "reload" });
      if (res && res.ok) {
        const body = await res.arrayBuffer();
        const headers = new Headers(res.headers);
        headers.set("Content-Type", "text/html; charset=utf-8");
        headers.delete("Content-Length");
        const cleanRes = new Response(body, {
          status: 200,
          statusText: "OK",
          headers
        });
        await cache.put(OFFLINE_CACHE_KEY, cleanRes.clone());
        await cache.put("/offline", cleanRes);
        return true;
      }
    } catch (_) {
      // Try next candidate
    }
  }
  return false;
}

async function getOfflineResponse() {
  const cache = await caches.open(CACHE_VERSION);
  const offlinePage =
    (await cache.match(OFFLINE_CACHE_KEY)) ||
    (await cache.match("/offline"));
  if (offlinePage) return offlinePage;

  return new Response(
    "<!doctype html><html lang='en-IN'><head><meta charset='utf-8'>" +
      "<meta name='viewport' content='width=device-width,initial-scale=1'>" +
      "<meta name='theme-color' content='#B85D19'>" +
      "<title>Offline | Mahavir Khakhra Gruh Udyog</title></head>" +
      "<body style='margin:0;min-height:100vh;display:grid;place-items:center;" +
      "background:#FAF7F2;color:#231F1A;font-family:system-ui,sans-serif;padding:1.5rem;text-align:center'>" +
      "<main style='max-width:26rem;background:#fff;border:1px solid #d4b996;border-radius:1.25rem;padding:2rem'>" +
      "<h1 style='margin:0 0 .75rem'>You're Offline Right Now</h1>" +
      "<p style='color:#6b5f52;line-height:1.6'>Please check your Wi-Fi or mobile data and try again.</p>" +
      "<p><a href='tel:+919428125019' style='color:#b85d19;font-weight:600;text-decoration:none'>Call +91 94281 25019</a></p>" +
      "<button type='button' onclick='location.reload()' style='margin-top:.75rem;padding:.7rem 1.4rem;" +
      "border:0;border-radius:999px;background:#231F1A;color:#FAF7F2;font-weight:600;cursor:pointer'>Try Again</button>" +
      "</main></body></html>",
    {
      status: 200,
      statusText: "OK",
      headers: { "Content-Type": "text/html; charset=utf-8" }
    }
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_VERSION);
      await cacheOfflinePage(cache);
      await Promise.allSettled(
        STATIC_PRECACHE_URLS.map(async (url) => {
          const res = await fetch(url, { cache: "reload" });
          if (res && res.ok) {
            await cache.put(url, res);
          }
        })
      );
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key !== CACHE_VERSION)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Always let APK downloads go straight to the network
  if (url.pathname.toLowerCase().endsWith(".apk")) return;

  const isHtmlRequest =
    request.mode === "navigate" ||
    request.destination === "document" ||
    (request.headers.get("accept") || "").includes("text/html");

  // HTML page navigations: live network when online; ALWAYS serve offline.html when offline
  if (isHtmlRequest) {
    event.respondWith(
      (async () => {
        if (typeof self.navigator !== "undefined" && self.navigator.onLine === false) {
          return getOfflineResponse();
        }
        try {
          return await fetch(request);
        } catch (_) {
          return getOfflineResponse();
        }
      })()
    );
    return;
  }

  // Core CSS & JS: NETWORK-FIRST so deploys NEVER pair fresh HTML with stale styles.css!
  const isCoreAsset =
    url.pathname === "/styles.css" ||
    url.pathname === "/i18n.js" ||
    url.pathname === "/script.js";

  if (isCoreAsset) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_VERSION);
        try {
          const response = await fetch(request, { cache: "no-cache" });
          const contentType = response ? response.headers.get("content-type") || "" : "";
          if (response && response.ok && !contentType.includes("text/html")) {
            await cache.put(url.pathname, response.clone());
          }
          return response;
        } catch (_) {
          return (
            (await cache.match(url.pathname)) ||
            (await cache.match(request, { ignoreSearch: true }))
          );
        }
      })()
    );
    return;
  }

  // Images, icons, manifest: cache-first with background refresh
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          const contentType = response ? response.headers.get("content-type") || "" : "";
          if (response && response.ok && !contentType.includes("text/html")) {
            const clone = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});

// Handle tapping a welcome notification in the Android notification shade
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || "/";
  event.waitUntil(
    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((clientList) => {
        for (const client of clientList) {
          if (client.url && "focus" in client) {
            return client.focus();
          }
        }
        if (self.clients.openWindow) {
          return self.clients.openWindow(targetUrl);
        }
        return undefined;
      })
  );
});
