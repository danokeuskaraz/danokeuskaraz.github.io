/* Service worker: permite usar Danok sin conexión.
 * Estrategia: red primero para que el contenido nuevo llegue enseguida;
 * si no hay red, se usa la copia guardada. */
const CACHE = "danok-dev-v100";
/* Audios sin conexión: caché aparte que no se borra al actualizar ("danok:audio";
   en la web de pruebas, "danok-dev:audio"). La llena la app (Perfil → Audios sin conexión). */
const AUDIO_CACHE = CACHE.replace(/-v\d+$/, ":audio");
const CORE = ["./", "index.html", "css/app.css", "js/course.js", "js/i18n.js", "js/lang/en.js", "js/lang/fr.js", "js/lang/it.js", "js/lang/de.js", "js/lang/ar.js", "js/shared.js", "js/art.js", "js/audio.js", "js/street.js", "js/gabonak.js", "js/gramatika.js", "js/ordena.js", "js/esaerak.js", "js/app.js", "icon.svg", "icons/apple-touch-icon.png", "icons/icon-192.png", "manifest.webmanifest"];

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
  // Audios descargados para usar sin conexión: se sirven desde su caché si están.
  if (/\/audio\/(human|tts)\//.test(url.pathname)) { e.respondWith(audio(req)); return; }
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

/* Un audio: de la caché si se descargó; si no, de la red como siempre (sin guardarlo aquí:
   lo guarda la app, que sabe si la persona quiere ir descargándolos). Las etiquetas <audio>
   piden trozos (Range): desde la caché se responde con el trozo pedido (206). */
async function audio(req) {
  let hit = null;
  try { hit = await (await caches.open(AUDIO_CACHE)).match(req.url); } catch (e) { /* */ }
  if (!hit) return fetch(req).catch(() => caches.open(CACHE).then((c) => c.match(req.url)).then((r) => r || Response.error()));
  const range = req.headers.get("range");
  if (!range) return hit;
  const buf = await hit.arrayBuffer();
  const size = buf.byteLength;
  const type = hit.headers.get("content-type") || "audio/mpeg";
  const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  if (!m || (m[1] === "" && m[2] === "")) return new Response(buf, { status: 200, headers: { "Content-Type": type, "Accept-Ranges": "bytes" } });
  let start, end;
  if (m[1] === "") { start = Math.max(0, size - +m[2]); end = size - 1; }
  else { start = +m[1]; end = m[2] === "" ? size - 1 : Math.min(+m[2], size - 1); }
  if (start >= size || start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: { "Content-Type": type, "Accept-Ranges": "bytes", "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1) }
  });
}

/* Recordatorio diario: el servidor manda un aviso vacío; el texto lo dejó la app en su
   idioma (caché "danok:push"). Al tocarlo se abre Danok. */
const PUSH_CACHE = CACHE.replace(/-v\d+$/, ":push");
self.addEventListener("push", (e) => {
  e.waitUntil((async () => {
    let txt = null;
    try { const r = await (await caches.open(PUSH_CACHE)).match(new URL("push-text", self.registration.scope).href); txt = r && await r.json(); } catch (err) { /* */ }
    const bodies = (txt && txt.bodies && txt.bodies.length) ? txt.bodies : ["Kaixo! Euskara pixka bat gaur?"];
    await self.registration.showNotification((txt && txt.title) || "Danok", {
      body: bodies[Math.floor(Math.random() * bodies.length)],
      icon: "icons/icon-192.png", badge: "icons/icon-192.png", tag: "danok-daily", lang: "", data: { url: self.registration.scope }
    });
  })());
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const mine = all.find((c) => c.url.startsWith(self.registration.scope));
    if (mine) return mine.focus();
    return self.clients.openWindow(self.registration.scope);
  })());
});
