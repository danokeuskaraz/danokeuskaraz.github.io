/* Service worker: permite usar Danok sin conexión.
 * Estrategia: red primero para que el contenido nuevo llegue enseguida;
 * si no hay red, se usa la copia guardada. */
const CACHE = "danok-dev-v47";
const CORE = ["./", "index.html", "css/app.css", "js/course.js", "js/i18n.js", "js/lang/en.js", "js/lang/fr.js", "js/lang/it.js", "js/lang/de.js", "js/lang/ar.js", "js/shared.js", "js/art.js", "js/audio.js", "js/street.js", "js/esaerak.js", "js/app.js", "icon.svg", "icons/apple-touch-icon.png", "icons/icon-192.png", "manifest.webmanifest"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  // Solo borra cachés propias: la web de pruebas (/dev/) comparte origen y tiene las suyas.
  const prefix = CACHE.replace(/\d+$/, "");
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k.startsWith(prefix)).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  // La web de pruebas (/dev/) tiene su propio service worker: la de producción no la toca.
  if (url.pathname.startsWith("/dev/") && !location.pathname.startsWith("/dev/")) return;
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
