/* Service worker: permite usar Danok sin conexión.
 * Estrategia: red primero para que el contenido nuevo llegue enseguida;
 * si no hay red, se usa la copia guardada. */
const CACHE = "danok-v12";
const CORE = ["./", "index.html", "css/app.css", "js/course.js", "js/i18n.js", "js/lang/en.js", "js/lang/fr.js", "js/lang/it.js", "js/lang/de.js", "js/lang/ar.js", "js/shared.js", "js/art.js", "js/audio.js", "js/app.js", "icon.svg", "icons/apple-touch-icon.png", "icons/icon-192.png", "manifest.webmanifest"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    // "no-cache": pregunta siempre al servidor (con ETag, barato) en vez de usar la caché HTTP de 10 min.
    fetch(req, { cache: "no-cache" }).then((res) => {
      // Solo respuestas completas (no 206 de audio con Range, ni errores).
      if (res.status === 200 && !req.headers.has("range")) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: req.mode === "navigate" }).then((r) =>
      r || (req.mode === "navigate" ? caches.match("index.html") : Response.error())))
  );
});
