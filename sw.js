const CACHE = "novydev-v47";
const ASSETS = ["/","/index.html","/style.css","/script.js","/novydev-projects.js","/tracking.html","/tracking.css","/tracking.js","/newsletter.js","/chat-widget.js","/breakout.js","/arcade.js","/favicon.svg","/manifest.webmanifest"];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key => key !== CACHE)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);

  // Nie cachuj zewnętrznych API ani innych domen.
  if (url.origin !== self.location.origin) return;

  // HTML/CSS/JS zawsze najpierw pobierz z sieci, a dopiero przy błędzie użyj cache.
  event.respondWith(
    fetch(event.request)
      .then(response => {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});