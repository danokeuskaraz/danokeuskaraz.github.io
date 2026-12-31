/* Danok — app para aprender euskera. Sin dependencias ni servidor. */
(function () {
  "use strict";

  const { normalize, audioSlug, flatten, miniMarkdown, escapeHtml: esc, levenshtein, localize } = window.Danok;
  const COURSE = window.COURSE;
  /* Novedades en pruebas: lo marcado con BETA (o las unidades con beta: true) solo se ve
     en la web de pruebas (/dev/), en local o con ?beta. */
  /* App nativa (Capacitor, carpeta app/): la misma web dentro de una app de Android o iPhone.
     Allí se sirve desde https://localhost (Android) o capacitor://localhost (iPhone). */
  const NATIVE = (() => { try { return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()); } catch (e) { return false; } })();
  const BETA = (() => { try { if (NATIVE) return /[?&](debug|beta)\b/.test(location.search); return location.pathname.startsWith("/dev/") || /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || /[?&](debug|beta)\b/.test(location.search); } catch (e) { return false; } })();
  const AUDIO = window.DANOK_AUDIO || {};
  const STREET = window.DANOK_STREET || [];
  const GABONAK = window.DANOK_GABONAK || [];
  const ESAERAK = window.DANOK_ESAERAK || [];
  const GRAM = window.DANOK_GRAMATIKA || [];
  const ORDENA = window.DANOK_ORDENA || {};

  /* ───────────────────────── Idioma de origen ───────────────────────── */

  // Idiomas disponibles: castellano (el original) y los que tengan traducción cargada.
  const UI_ALL = window.DANOK_UI || {};
  const LANG_INFO = window.DANOK_UI_LANGS || { es: ["Español", "ltr"] };
  // La traducción del curso de cada idioma (js/lang/xx.js) se descarga solo si es el elegido (index.html).
  const LANGS = Object.keys(LANG_INFO).filter((c) => c === "es" || UI_ALL[c]);
  // Si el navegador no deja guardar datos (visores incrustados), el idioma elegido
  // se recuerda en window.name, que sobrevive a la recarga de la página.
  const nameLang = (() => { try { const m = /(?:^|;)danok-lang:([a-z]{2})(?:;|$)/.exec(window.name || ""); return m && m[1]; } catch (e) { return null; } })();
  /*
   * Perfiles: varias personas en el mismo dispositivo, cada una con su progreso.
   * El primer perfil ("0") usa la clave de siempre (danok:v1), así el progreso
   * anterior sigue intacto; los demás, danok:v1:<id>.
   */
  const PROFILES_KEY = "danok-dev:profiles";
  const storeOf = (id) => (id === "0" ? "danok-dev:v1" : `danok-dev:v1:${id}`);
  const readProfiles = () => {
    try {
      const r = JSON.parse(localStorage.getItem(PROFILES_KEY) || "null");
      const ids = r && Array.isArray(r.ids) ? r.ids.filter((x) => typeof x === "string" && /^[a-z0-9]{1,12}$/.test(x)) : [];
      if (!ids.includes("0")) ids.unshift("0");
      return { ids, active: r && ids.includes(r.active) ? r.active : "0" };
    } catch (e) { return { ids: ["0"], active: "0" }; }
  };
  const PROFILES = readProfiles();
  const writeProfiles = () => { try { localStorage.setItem(PROFILES_KEY, JSON.stringify(PROFILES)); } catch (e) { /* */ } };
  const savedLang = (() => { try { return (JSON.parse(localStorage.getItem(storeOf(PROFILES.active)) || "{}") || {}).lang; } catch (e) { return null; } })() || nameLang;
  // Si la traducción no ha llegado (sin red y sin caché), se sigue en castellano en vez de romperse.
  const LANG = LANGS.includes(savedLang) && (savedLang === "es" || (window.DANOK_LANGS || {})[savedLang]) ? savedLang : "es";
  if (LANG !== "es") localize(COURSE, window.DANOK_LANGS[LANG]);
  // Unidades nuevas (beta: true): en producción solo se ven en castellano o cuando su idioma ya las tiene traducidas.
  if (!BETA) COURSE.units = COURSE.units.filter((u) => !u.beta || LANG === "es" || (((window.DANOK_LANGS[LANG] || {}).units || {})[u.id]));
  const STR = Object.assign({}, UI_ALL.es || {}, UI_ALL[LANG] || {});
  /** Texto de la interfaz en el idioma elegido. t("unit", { n: 3 }) → "Unidad 3". */
  const t = (key, vars) => String(STR[key] != null ? STR[key] : key).replace(/\{(\w+)\}/g, (m, k) => (vars && vars[k] != null ? vars[k] : m));
  document.documentElement.lang = LANG;
  document.documentElement.dir = (LANG_INFO[LANG] || [])[1] || "ltr";

  const { lessons, items } = flatten(COURSE);
  const UI = COURSE.ui;
  const ART = window.DanokArt;
  const app = document.getElementById("app");
  const SINGLE = !!document.documentElement.dataset.single;

  /* ───────────────────────── Estado guardado en el navegador ───────────────────────── */

  const STORE = storeOf(PROFILES.active);
  /*
   * El progreso se guarda en el propio móvil (localStorage) y se identifica por
   * los ids estables de lecciones ("u3l2") y elementos ("u3l2:w4"). Por eso las
   * actualizaciones (correcciones, lecciones nuevas) no lo borran: nunca hay que
   * cambiar ni reutilizar un id. Lo que deje de existir se conserva sin usar.
   */
  const SCHEMA = 2;
  /* Repaso espaciado: cada elemento está en una «caja»; acertar lo sube y lo espacia más
     (días hasta el próximo repaso), fallar lo devuelve a la caja 1 (mañana). */
  const SRS_DAYS = [0, 1, 3, 7, 14, 30, 60, 120];
  const defaults = () => ({
    v: SCHEMA, done: {}, xp: 0, streak: 0, lastDay: null, mistakes: {}, history: {}, seen: {}, srs: {}, recapSeen: {}, seenLessons: 0, week: null,
    unlockAll: false, sound: true, autoplay: true, level: "normal", part: {}
  });
  const state = (() => {
    try { return migrate(JSON.parse(localStorage.getItem(STORE) || "{}")); }
    catch (e) { return defaults(); }
  })();

  /** Adapta un progreso antiguo (o importado) al formato actual. */
  function migrate(raw) {
    // Todo se convierte a su tipo: un código de copia pegado puede venir manipulado.
    const r = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
    const num = (x) => (Number.isFinite(+x) ? Math.max(0, Math.floor(+x)) : 0);
    const obj = (x) => (x && typeof x === "object" && !Array.isArray(x) ? x : {});
    const day = (x) => (typeof x === "string" && /^\d{4}-\d{2}-\d{2}$/.test(x) ? x : null);
    const key = (k) => /^[\w:.-]{1,40}$/.test(k);
    const s = defaults();
    for (const [k, d] of Object.entries(obj(r.done))) {
      if (!key(k) || !d) continue;
      const o = obj(d);
      s.done[k] = { count: Math.max(1, num(o.count)), best: Math.min(100, num(o.best)), last: day(o.last) || undefined };
    }
    for (const [k, n] of Object.entries(obj(r.mistakes))) if (key(k) && num(n)) s.mistakes[k] = num(n);
    for (const [k, n] of Object.entries(obj(r.history))) if (day(k) && num(n)) s.history[k] = num(n);
    for (const [k, d] of Object.entries(obj(r.seen))) if (key(k) && day(d)) s.seen[k] = d;
    for (const [k, v] of Object.entries(obj(r.recapSeen))) if (key(k) && v === true) s.recapSeen[k] = true;
    for (const [k, v] of Object.entries(obj(r.srs))) { const o = obj(v); if (key(k) && day(o.due)) s.srs[k] = { b: Math.min(SRS_DAYS.length - 1, num(o.b)), due: o.due }; }
    s.xp = num(r.xp); s.streak = num(r.streak); s.lastDay = day(r.lastDay);
    { const w = obj(r.week); if (day(w.w)) s.week = { w: w.w, l: num(w.l), r: num(w.r), done: w.done === true }; }
    for (const k of ["unlockAll", "sound", "autoplay"]) if (typeof r[k] === "boolean") s[k] = r[k];
    if (["soft", "normal", "hard"].includes(r.level)) s.level = r.level;
    if (typeof r.openTo === "string" && key(r.openTo)) s.openTo = r.openTo;
    for (const [k, v] of Object.entries(obj(r.part))) if (key(k) && v === 1) s.part[k] = 1;
    if (typeof r.lang === "string" && /^[a-z]{2}$/.test(r.lang)) s.lang = r.lang;
    if (typeof r.name === "string") s.name = cleanName(r.name);
    if (r.nameAsked === true) s.nameAsked = true;
    s.seenLessons = r.v >= 2 ? (Number.isFinite(+r.seenLessons) ? Math.floor(+r.seenLessons) : 0) : (Object.keys(s.done).length ? -1 : 0);
    return s;
  }
  /** Nombre con el que Betizu saluda: corto y sin marcas. */
  function cleanName(x) { return String(x || "").replace(/[<>"&{}\u0000-\u001f]/g, "").replace(/\s+/g, " ").trim().slice(0, 20); }
  /** «, Jon» si hay nombre: para añadir antes del signo de exclamación. */
  const withName = (txt) => state.name ? String(txt).replace(/!?\s*$/, `, ${state.name}!`) : txt;
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* almacenamiento lleno o bloqueado */ } cloudSoon(); try { ligaSoon(); } catch (e) { /* aún no definido al arrancar */ } };

  const dayStr = (d = new Date()) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const daysAgo = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return dayStr(d); };
  const streakNow = () => (state.lastDay === dayStr() || state.lastDay === daysAgo(1)) ? state.streak : 0;
  function bumpStreak() {
    const today = dayStr();
    if (state.lastDay === today) return false;
    state.streak = state.lastDay === daysAgo(1) ? state.streak + 1 : 1;
    state.lastDay = today;
    setTimeout(() => pushRefresh(true), 0); // hoy ya ha practicado: que no le avisen
    return true;
  }

  const isDone = (l) => !!state.done[l.id];

  /** Pide al navegador que no borre los datos por falta de espacio. */
  const persist = () => { try { navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => {}); } catch (e) { /* */ } };

  /* Novedades: si una actualización trae lecciones nuevas, se avisa una vez. */
  let newLessons = 0;
  if (state.seenLessons > 0 && lessons.length > state.seenLessons) newLessons = lessons.length - state.seenLessons;
  if (state.seenLessons !== lessons.length) { state.seenLessons = lessons.length; save(); }

  /** Bloque para pedir comentarios y saber si hay interés en más niveles. */
  function feedbackBlock(intro) {
    const c = COURSE.contact || {};
    const ig = (c.instagram || "").replace(/^@/, "");
    const links = [
      c.email ? `<a class="btn ghost" href="mailto:${esc(c.email)}?subject=${encodeURIComponent("Danok: comentarios")}">✉️ ${esc(c.email)}</a>` : "",
      ig ? `<a class="btn ghost" href="https://www.instagram.com/${encodeURIComponent(ig)}/" target="_blank" rel="noopener">📷 @${esc(ig)}</a>` : ""
    ].join("");
    const wa = /^https:\/\/chat\.whatsapp\.com\//.test(c.whatsapp || "") ? c.whatsapp : "";
    return `
      <div class="feedback">
        <div class="feedback-head">${ART.txakur("happy", 52)}<b>Zure iritzia behar dugu!</b></div>
        <p>${intro || ""}${t("feedbackText")}</p>
        ${links ? `<div class="stack">${links}</div>` : `<p class="small muted">${t("contactSoon")}</p>`}
        ${wa ? `<div class="feedback-head collab">${ART.betizu("happy", 52)}<b>Lagundu nahi duzu?</b></div>
        <p>${t("collabText")}</p>
        <div class="stack"><a class="btn primary" href="${esc(wa)}" target="_blank" rel="noopener">💬 WhatsApp · Laguntzaileak</a></div>` : ""}
      </div>`;
  }
  // openTo: «abrir hasta esta lección» (id de la lección): esa y las anteriores quedan abiertas.
  const lessonIdx = (id) => { const l = id && lessons.find((x) => x.id === id); return l ? l.index : -1; };
  const isUnlocked = (l) => state.unlockAll || l.index === 0 || isDone(l) || isDone(lessons[l.index - 1]) || l.index <= lessonIdx(state.openTo);
  // «Donde voy»: la siguiente a la lección más avanzada que se ha hecho (repetir una antigua o
  // intercalar lecciones nuevas no hace retroceder). Al final del curso, el primer hueco que quede.
  const nextLesson = () => {
    const last = lessons.reduce((m, l) => (isDone(l) ? l.index : m), -1);
    return lessons[last + 1] || lessons.find((l) => !isDone(l)) || null;
  };
  const unitDone = (u) => u.lessons.every(isDone);
  const ITEM = new Map(items.map((i) => [i.key, i]));
  const learnedWords = () => items.filter((i) => i.kind === "word" && isDone(i.lesson));

  /* ───────────────────────── Utilidades ───────────────────────── */

  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (a, n) => shuffle(a).slice(0, Math.max(0, n));
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const uniqBy = (a, f) => { const s = new Set(); return a.filter((x) => { const k = f(x); if (s.has(k)) return false; s.add(k); return true; }); };

  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  const ICON = {
    flame: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.5c.7 3.3-1.2 5.2-2.8 7C7.7 11.2 6.5 12.9 6.5 15.3a5.5 5.5 0 0 0 11 0c0-1.9-.7-3.4-1.7-4.6-.1 1.4-.8 2.4-1.7 2.9.2-4-.6-8.1-2.1-11.1z"/></svg>',
    extra: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 3h10l4 4v14H5zm9 1.5V8h3.5zM8 11h8v1.6H8zm0 3.2h8v1.6H8zm0 3.2h5v1.6H8z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.4 1.2 4.3 2.5.9-1.3 2.2-2.5 4.3-2.5 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z"/></svg>',
    share: '<svg class="inline-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 3v12M8 7l4-4 4 4M6 11H5v10h14V11h-1"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M6 6l12 12M18 6 6 18"/></svg>',
    speakerOff: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9h4l5-4v14l-5-4H4z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="m16.5 9.5 5 5m0-5-5 5"/></svg>',
    speaker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9h4l5-4v14l-5-4H4z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>',
    turtle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 15c0-4 3-7 7-7s7 3 7 7H5zm15-3h1.5a1.5 1.5 0 0 1 0 3H20zM6 16h3v3H6zm9 0h3v3h-3z"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 3h11a3 3 0 0 1 3 3v15H8a3 3 0 0 1-3-3zm2 14v1a1 1 0 0 0 1 1h9v-2z"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 10V8a5 5 0 0 1 10 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V8a3 3 0 0 0-6 0z"/></svg>',
    path: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3 3 8l9 5 9-5zM5 12.2V16l7 4 7-4v-3.8l-7 3.9z"/></svg>',
    repeat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M12 5v14M6 13l6 6 6-6"/></svg>',
    user: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0 2c-4.4 0-8 2.5-8 5.5V21h16v-1.5c0-3-3.6-5.5-8-5.5z"/></svg>'
  };

  /* ───────────────────────── Audio ───────────────────────── */

  let euVoice = null;
  function pickVoice() {
    try { euVoice = speechSynthesis.getVoices().find((v) => /^eu\b|^eu[-_]/i.test(v.lang)) || null; } catch (e) { euVoice = null; }
  }
  if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.addEventListener("voiceschanged", pickVoice); }

  const audioFor = (text) => AUDIO[audioSlug(text)] || null;
  const canSpeak = (text) => !!audioFor(text) || !!euVoice;
  let playing = null;
  // Lo que ya ha sonado en el ejercicio actual: al corregir no se repite.
  let spokenNow = new Set();
  function speak(text, slow) {
    spokenNow.add(normalize(text));
    const a = audioFor(text);
    if (playing) { playing.pause(); playing = null; }
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    if (a) {
      const el = new Audio(a.src);
      el.playbackRate = slow ? 0.7 : 1;
      el.preservesPitch = true;
      playing = el;
      const fallback = () => { if (playing === el) { playing = null; if (euVoice) speakTts(text, slow); } };
      el.onerror = fallback;
      el.play().then(() => keepAudio(a.src)).catch((e) => { if (!e || e.name !== "NotAllowedError") fallback(); });
    } else if (euVoice) speakTts(text, slow);
  }
  function speakTts(text, slow) {
    {
      const u = new SpeechSynthesisUtterance(text);
      u.voice = euVoice; u.lang = euVoice.lang; u.rate = slow ? 0.6 : 0.95;
      speechSynthesis.speak(u);
    }
  }
  /* ── Audios sin conexión (beta) ──
     Caché propia ("danok-dev:audio") que el service worker no borra al actualizar. Se puede
     descargar todo de una vez o ir guardando cada audio la primera vez que suena. */
  const AUDIO_CACHE = "danok-dev:audio";
  const AUDIO_ASKED = "danok-dev:audio-asked";
  // En la app nativa los audios ya van dentro: no hace falta descargarlos.
  const OFFLINE_AUDIO = !SINGLE && !NATIVE && "caches" in window && location.protocol.startsWith("http");
  const absUrl = (src) => new URL(src, location.href).href;
  /** Los audios que puede necesitar esta persona: los de lo que ve (según su idioma), más la calle y los refranes. */
  let wantedCache = null;
  function wantedAudio() {
    if (wantedCache) return wantedCache;
    const seen = new WeakSet(), found = new Map();
    const walk = (x) => {
      if (typeof x === "string") { const a = AUDIO[audioSlug(x)]; if (a && !found.has(a.src)) found.set(a.src, a); return; }
      if (!x || typeof x !== "object" || seen.has(x)) return;
      seen.add(x);
      for (const v of Array.isArray(x) ? x : Object.values(x)) walk(v);
    };
    walk(COURSE.units); walk(STREET); walk(GABONAK); walk(ESAERAK);
    return (wantedCache = [...found.values()]);
  }
  const fmtMB = (bytes) => new Intl.NumberFormat(LANG, { maximumFractionDigits: bytes < 1e7 ? 1 : 0 }).format(bytes > 0 ? Math.max(0.1, bytes / 1e6) : 0);
  /** Cuántos audios hay ya guardados: { n, total, have, need } (bytes guardados y por descargar). */
  async function audioStats() {
    const want = wantedAudio();
    const c = await caches.open(AUDIO_CACHE);
    const got = new Set((await c.keys()).map((r) => r.url));
    let n = 0, have = 0, need = 0;
    for (const a of want) { if (got.has(absUrl(a.src))) { n++; have += a.b || 0; } else need += a.b || 0; }
    return { n, total: want.length, have, need };
  }
  async function cacheAudio(src) {
    const c = await caches.open(AUDIO_CACHE), url = absUrl(src);
    if (await c.match(url)) return true;
    const res = await fetch(url, { cache: "no-cache" });
    if (!res.ok) throw new Error(String(res.status));
    await c.put(url, res);
    return true;
  }
  /** Borra los audios guardados que ya no están en la lista (versiones viejas de un audio
      rehecho: la dirección lleva «?v=huella» y cambia cuando cambia el fichero). */
  async function pruneAudio() {
    if (!OFFLINE_AUDIO || !(await caches.has(AUDIO_CACHE))) return;
    const live = new Set(Object.values(AUDIO).map((a) => absUrl(a.src)));
    const c = await caches.open(AUDIO_CACHE);
    for (const r of await c.keys()) if (!live.has(r.url)) await c.delete(r);
  }
  setTimeout(() => pruneAudio().catch(() => {}), 4000);
  /** Descarga en curso (una sola a la vez); la interfaz se pinta desde aquí con paintAudio(). */
  const DL = { running: false, done: 0, total: 0, failed: false };
  async function downloadAudio() {
    if (DL.running || !OFFLINE_AUDIO) return;
    persist();
    const c = await caches.open(AUDIO_CACHE);
    const got = new Set((await c.keys()).map((r) => r.url));
    const want = wantedAudio();
    const todo = want.filter((a) => !got.has(absUrl(a.src)));
    Object.assign(DL, { running: true, done: want.length - todo.length, total: want.length, failed: false });
    paintAudio();
    let i = 0;
    const worker = async () => {
      while (i < todo.length && !DL.failed) {
        const a = todo[i++];
        try { await cacheAudio(a.src); DL.done++; } catch (e) { if (!navigator.onLine) DL.failed = true; }
        if (DL.done % 10 === 0) paintAudio();
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]);
    DL.running = false;
    paintAudio();
    if (DL.failed) toast(t("audioDlFailed", { n: DL.done, total: DL.total }));
    else if (DL.done >= DL.total) toast(t("audioDlDone"));
  }
  /** Al sonar un audio, se guarda para la próxima vez (sin esperar ni avisar). */
  const keepAudio = (src) => { if (OFFLINE_AUDIO) cacheAudio(src).catch(() => {}); };
  async function deleteAudio() {
    if (DL.running) return;
    await caches.delete(AUDIO_CACHE);
    toast(t("audioDeleted"));
    paintAudio();
  }
  /** Pinta el estado de los audios donde se muestre (Perfil y la hoja de descarga). */
  async function paintAudio() {
    const boxes = document.querySelectorAll("[data-audio-box]");
    if (!boxes.length) return;
    let s;
    try { s = await audioStats(); } catch (e) { return; }
    if (DL.running) s.n = Math.max(s.n, DL.done);
    const pct = s.total ? Math.round((s.n / s.total) * 100) : 0;
    const all = s.n >= s.total;
    for (const box of boxes) {
      const sheet = box.dataset.audioBox === "sheet";
      box.innerHTML = `
        <div class="alt-bar audio-bar"><i style="width:${pct}%"></i></div>
        <p class="small muted">${DL.running ? t("audioDownloading", { n: s.n, total: s.total })
          : all ? t("audioAllDone", { mb: fmtMB(s.have) }) : t("audioHave", { n: s.n, total: s.total, mb: fmtMB(s.have) })}</p>
        <div class="stack">
          ${DL.running ? (sheet ? `<button class="btn primary big" data-act="close-sheet">${t("audioBackground")}</button>` : "")
            : all ? (sheet ? `<button class="btn primary big" data-act="close-sheet">${t("installedOk")}</button>` : "")
            : `<button class="btn ${sheet ? "primary big" : "ghost"}" data-act="audio-download">⬇️ ${t("audioGet", { mb: fmtMB(s.need) })}</button>`}
          ${!sheet && !DL.running && s.n ? `<button class="btn danger-ghost" data-act="audio-delete">${t("audioDelete")}</button>` : ""}
        </div>`;
    }
  }
  /** La primera vez que se abre la app instalada: ¿descargar ya todos los audios o ir guardándolos? */
  async function maybeAudioSheet() {
    if (!OFFLINE_AUDIO || !isStandalone() || document.querySelector(".sheet-wrap")) return;
    try { if (localStorage.getItem(AUDIO_ASKED)) return; } catch (e) { return; }
    audioSheet();
  }
  async function audioSheet() {
    let s;
    try { s = await audioStats(); } catch (e) { return; }
    try { localStorage.setItem(AUDIO_ASKED, "1"); } catch (e) { /* */ }
    if (s.n >= s.total) return;
    showSheet(`
      <div class="install-sheet audio-sheet">
        <div class="big-mascot">${ART.betizu("happy", 76)}</div>
        <h2>${t("audioAskTitle")}</h2>
        <p class="lead">${t("audioAskText", { mb: fmtMB(s.need) })}</p>
        <div data-audio-box="sheet">
          <div class="stack">
            <button class="btn primary big" data-act="audio-download">⬇️ ${t("audioAskNow")}</button>
            <button class="btn ghost" data-act="close-sheet">${t("audioAskLater")}</button>
          </div>
        </div>
      </div>`, { modal: true });
  }

  const speakerBtn = (text, cls = "") => canSpeak(text)
    ? `<button class="speaker ${cls}" data-say="${esc(text)}" aria-label="${t("listen")}">${ICON.speaker}</button>` : "";
  /** Otras formas correctas de decirlo, cada una con su audio. */
  const altsHtml = (list, label) => {
    const seen = new Set(); list = list.filter((a) => { const n = normalize(a); if (seen.has(n)) return false; seen.add(n); return true; });
    return list.length ? `<p class="fb-also">${esc(label)}</p>${list.map((a) => `<p class="fb-answer fb-alt" lang="eu">${speakerBtn(a, "sm")}<span>${esc(a)}</span></p>`).join("")}` : "";
  };

  let actx = null;
  function sfx(kind) {
    if (!state.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = { ok: [660, 990], bad: [280, 200], done: [523, 659, 784, 1047], tap: [880] }[kind];
      notes.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = kind === "bad" ? "triangle" : "sine";
        o.frequency.value = f;
        const t = actx.currentTime + i * (kind === "done" ? 0.11 : 0.09);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(kind === "tap" ? 0.04 : 0.14, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
        o.connect(g).connect(actx.destination);
        o.start(t); o.stop(t + 0.22);
      });
    } catch (e) { /* sin audio */ }
  }

  /* ───────────────────────── Pistas al tocar palabras ───────────────────────── */

  const gloss = new Map();
  for (const it of items) {
    if (it.kind !== "word") continue;
    for (const e of it.eu) {
      const k = normalize(e);
      if (!gloss.has(k)) gloss.set(k, gl(it).slice(0, 3).join(" · ") + (it.hint ? ` (${it.hint})` : ""));
    }
  }

  /** Devuelve HTML de una frase en euskera donde cada palabra conocida muestra su traducción al tocarla. */
  function hinted(text) {
    const toks = text.split(/\s+/);
    const out = [];
    for (let i = 0; i < toks.length;) {
      let matched = 0;
      for (let n = Math.min(4, toks.length - i); n >= 1; n--) {
        const phrase = toks.slice(i, i + n).join(" ");
        const g = gloss.get(normalize(phrase));
        if (g) { out.push(`<span class="hw" tabindex="0" data-hint="${esc(g)}">${esc(phrase)}</span>`); matched = n; break; }
      }
      if (!matched) { out.push(esc(toks[i])); matched = 1; }
      i += matched;
    }
    return out.join(" ");
  }

  let pop = null;
  function showHint(el) {
    hideHint();
    pop = document.createElement("div");
    pop.className = "hint-pop";
    pop.textContent = el.dataset.hint;
    document.body.appendChild(pop);
    const r = el.getBoundingClientRect();
    const pw = pop.offsetWidth;
    const left = Math.max(8, Math.min(window.innerWidth - pw - 8, r.left + r.width / 2 - pw / 2));
    pop.style.left = `${left}px`;
    pop.style.top = `${r.bottom + window.scrollY + 8}px`;
  }
  function hideHint() { if (pop) { pop.remove(); pop = null; } }

  /* ───────────────────────── Generación de ejercicios ───────────────────────── */

  const TILE_PUNCT = /[¿?¡!.,;:"“”„«»‹›()…؟،؛]/g;
  const isProper = (t) => (COURSE.properNouns || []).some((p) => t.startsWith(p));
  function tileTokens(text) {
    const toks = text.replace(TILE_PUNCT, " ").split(/\s+/).filter(Boolean);
    if (toks.length && !isProper(toks[0])) toks[0] = toks[0].charAt(0).toLowerCase() + toks[0].slice(1);
    return toks;
  }

  const textOf = (item, lang) => (lang === "eu" ? item.eu[0] : item.es[0]);
  /** Significados para enseñar, con las dos formas juntas donde el euskera no marca género («contento/a»). */
  function gl(item) { return item.esShow || (item.esShow = window.Danok.genderJoin(item.es, LANG)); }
  function sh(item) { return gl(item)[0]; }

  /** Ordena candidatos por cercanía a la lección (misma lección, misma unidad, resto). */
  function byProximity(pool, lesson) {
    const same = [], unit = [], rest = [];
    for (const p of pool) {
      if (p.lesson === lesson) same.push(p);
      else if (p.lesson.unit === lesson.unit) unit.push(p);
      else rest.push(p);
    }
    return [...shuffle(same), ...shuffle(unit), ...shuffle(rest)];
  }

  function mcEx(item, dir, isNew, pool) {
    const optLang = dir === "eu2es" ? "es" : "eu";
    const accepted = new Set((optLang === "es" ? item.es : item.eu).map(normalize));
    // El texto de la pregunta tampoco puede ser respuesta válida de otra opción
    // («¿Cómo se dice "son"?» no puede ofrecer *zarete*, que es «sois|son»).
    const promptLang = optLang === "es" ? "eu" : "es";
    const prompt = normalize(item[promptLang][0]);
    const cands = byProximity(pool.filter((p) => p !== item), item.lesson)
      .filter((p) => !(optLang === "es" ? p.es : p.eu).some((t) => accepted.has(normalize(t))))
      .filter((p) => !p[promptLang].some((t) => normalize(t) === prompt));
    const distractors = uniqBy(cands, (p) => normalize(textOf(p, optLang))).slice(0, 3);
    return { type: "mc", item, dir, isNew, options: shuffle([item, ...distractors]) };
  }

  function matchEx(lesson, pool) {
    let pairs = uniqBy(uniqBy(shuffle(lesson.wordItems), (w) => normalize(w.es[0])), (w) => normalize(w.eu[0])).slice(0, 5);
    if (pairs.length < 4) {
      const more = byProximity(pool.filter((p) => !pairs.includes(p)), lesson);
      pairs = uniqBy(uniqBy([...pairs, ...more], (w) => normalize(w.es[0])), (w) => normalize(w.eu[0])).slice(0, 4);
    }
    if (pairs.length < 3) return null;
    return { type: "match", item: null, pairs };
  }

  function tokenPool(pool, lang) {
    const set = new Map();
    for (const p of pool) for (const t of tileTokens(textOf(p, lang))) {
      const k = normalize(t);
      if (k && !set.has(k)) set.set(k, t);
    }
    return [...set.values()];
  }

  function buildEx(item, dir, pool, listen = false) {
    const lang = dir === "es2eu" ? "eu" : "es";
    const tokens = tileTokens(textOf(item, lang));
    const inAnswer = new Set(tokens.map(normalize));
    const near = byProximity(pool.filter((p) => p !== item), item.lesson);
    const candidates = tokenPool(near, lang).filter((t) => !inAnswer.has(normalize(t)));
    const nDistract = Math.max(2, Math.min(5, 8 - tokens.length));
    const distract = candidates.slice(0, nDistract * 3);
    const tiles = shuffle([...tokens, ...sample(distract, nDistract)]).map((text, id) => ({ id, text }));
    return { type: listen ? "listen" : "build", item, dir, tiles, answers: lang === "eu" ? item.eu : item.es };
  }

  const typeEx = (item) => (item ? { type: "type", item, dir: "es2eu", answers: item.eu } : null);
  /** Dictado: oír (con audio grabado, no la voz del móvil) y escribir lo que se oye. */
  const dictEx = (item) => (item && audioFor(item.eu[0]) && item.eu[0].length <= 40 ? { type: "dict", item, dir: "es2eu", answers: item.eu } : null);

  /**
   * Pista para «Escribe en euskera»: las palabras de la respuesta, desordenadas, para ordenarlas
   * (sin fichas de más). Si es una sola palabra, sus letras. Cuenta como no acertado a la primera,
   * pero no quita corazón.
   */
  function hintEx(ex) {
    const words = tileTokens(ex.item.eu[0]);
    const letters = words.length < 2;
    const parts = letters ? Array.from(words.join("").toLowerCase()) : words;
    let order = shuffle(parts);
    for (let k = 0; k < 6 && parts.length > 1 && order.join("|") === parts.join("|"); k++) order = shuffle(parts);
    return {
      type: "build", item: ex.item, dir: "es2eu", answers: ex.answers, letters, hint: true, failed: true, hintBack: ex,
      tiles: order.map((text, id) => ({ id, text }))
    };
  }

  function exForItem(item, wordPool, allPool) {
    if (item.kind === "word") {
      const r = Math.random();
      if (r < 0.35) return mcEx(item, "eu2es", false, wordPool);
      if (r < 0.7) return mcEx(item, "es2eu", false, wordPool);
      return (r < 0.8 && dictEx(item)) || typeEx(item);
    }
    const r = Math.random();
    if (r > 0.85 && dictEx(item)) return dictEx(item);
    if (r < 0.25 && canSpeak(item.eu[0])) return buildEx(item, "es2eu", allPool, true);
    return buildEx(item, r < 0.6 ? "es2eu" : "eu2es", allPool);
  }

  function lessonExercises(lesson, part = 0) {
    const W = lesson.wordItems, S = lesson.sentenceItems;
    const wordPool = items.filter((i) => i.kind === "word" && i.lesson.index <= lesson.index + 1);
    const allPool = items.filter((i) => i.lesson.index <= lesson.index + 1);

    const intro = W.map((w) => mcEx(w, "eu2es", true, wordPool));
    const sent = S.map((s, i) => {
      const r = i % 3;
      if (r === 2 && canSpeak(s.eu[0])) return buildEx(s, "es2eu", allPool, true);
      return buildEx(s, r === 1 ? "eu2es" : "es2eu", allPool);
    });
    const match = W.length >= 3 ? matchEx(lesson, wordPool) : null;
    const rev = sample(W, 2).map((w) => mcEx(w, "es2eu", false, wordPool));
    const typed = typeEx(pick(W.filter((w) => w.eu[0].length <= 18)) || W[0]);
    const [back1, back2] = interleaved(lesson);
    // Un dictado al final, cuando ya se han visto las palabras: una frase corta si la hay.
    const dict = dictEx(pick(S.filter((x) => x.eu[0].length <= 30 && audioFor(x.eu[0]))) || pick(W.filter((x) => audioFor(x.eu[0]))));

    // Píldoras (beta): 1 = las palabras nuevas; 2 = las frases, el dictado y lo de antes.
    if (part === 1) return [intro[0], intro[1], intro[2], intro[3], match, ...intro.slice(4), rev[0], typed].filter(Boolean);
    if (part === 2) return [sent[0], back1, sent[1], sent[2], rev[1], sent[3], ...sent.slice(4), dict, back2].filter(Boolean);
    return [
      intro[0], intro[1], sent[0], intro[2], intro[3], match, sent[1],
      ...intro.slice(4), sent[2], rev[0], back1, sent[3], typed, rev[1], ...sent.slice(4), dict, back2
    ].filter(Boolean);
  }

  const addDays = (from, n) => { const d = new Date(from + "T12:00:00"); d.setDate(d.getDate() + n); return dayStr(d); };
  /** Estado de repaso de un elemento. Lo aprendido antes del repaso espaciado
      cuenta como caja 1, pendiente desde el día siguiente a su lección. */
  function srsOf(i) {
    const r = state.srs[i.key];
    if (r) return r;
    const last = (state.done[i.lesson.id] || {}).last;
    return { b: 1, due: last ? addDays(last, 1) : dayStr() };
  }
  const isDue = (i) => isDone(i.lesson) && srsOf(i).due <= dayStr();
  const dueItems = () => items.filter(isDue).sort((a, b) => srsOf(a).due.localeCompare(srsOf(b).due) || srsOf(a).b - srsOf(b).b);
  function srsAnswer(key, ok) {
    const i = ITEM.get(key);
    if (!i) return;
    const today = dayStr(), cur = srsOf(i);
    // Acertar antes de tiempo (p. ej. en una lección) no adelanta la caja.
    if (ok && cur.due > today) return;
    const b = ok ? Math.min(SRS_DAYS.length - 1, cur.b + 1) : 1;
    state.srs[key] = { b, due: addDays(today, SRS_DAYS[b]) };
  }

  /* ── Reto semanal («Asteko erronka») y palabra del día («Eguneko hitza») ── */
  const WEEK_BONUS = 30;
  const mondayOf = (d = new Date()) => { const x = new Date(d); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return dayStr(x); };
  const GOALS = [
    { id: "days", n: 5, txt: "wkDays" }, { id: "xp", n: 120, txt: "wkXp" },
    { id: "lessons", n: 4, txt: "wkLessons" }, { id: "review", n: 3, txt: "wkReview" }
  ];
  function weekState() {
    const w = mondayOf();
    if (!state.week || state.week.w !== w) state.week = { w, l: 0, r: 0, done: false };
    return state.week;
  }
  function weekGoal() {
    const wk = weekState();
    const g = GOALS[Math.round(Date.parse(wk.w + "T12:00:00") / 6048e5) % GOALS.length];
    const days = Object.keys(state.history).filter((d) => d >= wk.w && state.history[d] > 0);
    const have = g.id === "days" ? days.length : g.id === "xp" ? days.reduce((a, d) => a + state.history[d], 0) : g.id === "lessons" ? wk.l : wk.r;
    const left = 7 - Math.round((Date.parse(dayStr() + "T12:00:00") - Date.parse(wk.w + "T12:00:00")) / 864e5);
    return { ...g, have: Math.min(have, g.n), left, done: wk.done };
  }
  /** Tras cada sesión: cuenta y, si se acaba de superar el reto, da el premio. */
  function weekAfterSession(kind) {
    const wk = weekState();
    if (kind === "lesson") wk.l++; else wk.r++;
    const g = weekGoal();
    if (wk.done || g.have < g.n) return 0;
    wk.done = true;
    state.xp += WEEK_BONUS;
    state.history[dayStr()] = (state.history[dayStr()] || 0) + WEEK_BONUS;
    return WEEK_BONUS;
  }
  function wordOfDay() {
    const nl = nextLesson();
    let pool = items.filter((i) => i.kind === "word" && (isDone(i.lesson) || i.lesson === nl));
    if (!pool.length) pool = items.filter((i) => i.kind === "word").slice(0, 20);
    let h = 0; for (const c of dayStr()) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return pool[h % pool.length];
  }
  function weekCard() {
    if (!lessons.some(isDone)) return "";
    const g = weekGoal(), w = wordOfDay();
    return `
      <div class="card week-card">
        <div class="wk">
          <div class="kicker">🏆 Asteko erronka</div>
          ${g.done ? `<b>${t("wkDone", { n: WEEK_BONUS })}</b>` : `<b>${t(g.txt, { n: g.n })}</b>
          <div class="wk-bar"><i style="width:${(g.have / g.n) * 100}%"></i></div>
          <small class="muted">${g.have} / ${g.n} · ${g.left <= 1 ? t("wkLast") : t("wkLeft", { n: g.left })} · +${WEEK_BONUS} XP</small>`}
        </div>
        ${w ? `<div class="wod">
          <div class="kicker">💬 Eguneko hitza</div>
          <div class="wod-row">${speakerBtn(w.eu[0])}<b>${esc(w.eu[0])}</b><span>${esc(gl(w).slice(0, 2).join(", "))}${w.hint ? ` <small>(${esc(w.hint)})</small>` : ""}</span></div>
        </div>` : ""}
      </div>`;
  }

  /* ── Kaleko euskara: carteles de la calle ── */
  // Pictogramas propios para lo que no tiene emoji: una persona empujando o tirando de la puerta.
  const SIGN_SVG = {
    bultza: '<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M27 3v26"/><path d="M14.5 11.5 10 19l-4 9M10 19l5 4 1 5M13.5 13l7 1.5 5-1M13 15.5l7 3 5-.5"/></g><circle cx="17" cy="7" r="3" fill="currentColor"/></svg>',
    tira: '<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M27 3v26M25 13h3"/><path d="M10 12l4 8 3 8M14 20l-6 3-1 5M11 13.5l14 0M11 15.5l14-1.5"/></g><circle cx="8" cy="8" r="3" fill="currentColor"/></svg>'
  };
  const signIcon = (sg) => SIGN_SVG[sg.id] ? `<span class="sign-ic svg" aria-hidden="true">${SIGN_SVG[sg.id]}</span>` : sg.i ? `<span class="sign-ic" aria-hidden="true">${esc(sg.i)}</span>` : "";
  const signHtml = (sg, small) => `<div class="sign s-${sg.k}${small ? " sm" : ""}" lang="eu">${signIcon(sg)}<span class="sign-tx">${esc(sg.eu)}</span></div>`;
  const signItem = (sg) => ({ key: "st:" + sg.id, eu: [sg.eu.charAt(0) + sg.eu.slice(1).toLowerCase()], es: [sg.t[LANG] || sg.t.es], lesson: null, card: { html: signHtml(sg), q: "streetQ" } });
  /* Gabonak: tarjetas de Navidad, con el mismo juego que los carteles. */
  const gabonHtml = (g, small) => `<div class="gcard g-${g.k}${small ? " sm" : ""}" lang="eu" dir="ltr">${g.i ? `<span class="gcard-ic" aria-hidden="true">${esc(g.i)}</span>` : ""}<span class="gcard-tx">${esc(g.eu)}</span></div>`;
  const gabonItem = (g) => ({ key: "gb:" + g.id, eu: [g.eu], es: [g.t[LANG] || g.t.es], lesson: null, card: { html: gabonHtml(g), q: "gabonakQ" } });
  /** Temporada de Navidad: del 1 de diciembre al 7 de enero la tarjeta sale la primera. */
  const gabonSeason = () => { const d = new Date(), m = d.getMonth(); return m === 11 || (m === 0 && d.getDate() <= 7); };
  /* Datos curiosos propios de cada extra (en el idioma de la persona, o en castellano). */
  const EXTRA_FACTS = { street: window.DANOK_STREET_FACTS, gabonak: window.DANOK_GABONAK_FACTS, esaerak: window.DANOK_ESAERAK_FACTS };
  const extraFacts = (kind) => { const f = EXTRA_FACTS[kind] || {}; return (f[LANG] && f[LANG].length ? f[LANG] : f.es) || [""]; };
  const factBox = (fact) => `
            <div class="fact">
              <div class="fact-head"><span class="fact-dog">${ART.txakur("happy", 44)}</span><span><b>${esc(UI.didYouKnow || "Ba al zenekien?")}</b><span class="muted">${t("didYouKnow")}</span></span></div>
              ${miniMarkdown(fact, esc)}
            </div>`;
  /* Datos curiosos sin repetir: se recuerda (en este dispositivo) cuáles ya han salido, y no
     vuelve a salir ninguno hasta haber visto todos los de su grupo. */
  const FACTS_KEY = `${STORE}:facts`;
  const factsShown = (() => { try { const a = JSON.parse(localStorage.getItem(FACTS_KEY) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } })();
  const factId = (txt) => { let h = 2166136261; for (let i = 0; i < txt.length; i++) { h ^= txt.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
  function markFact(f) {
    if (!f) return f;
    const id = factId(f), i = factsShown.indexOf(id);
    if (i >= 0) factsShown.splice(i, 1);
    factsShown.push(id);
    if (factsShown.length > 800) factsShown.splice(0, factsShown.length - 800);
    try { localStorage.setItem(FACTS_KEY, JSON.stringify(factsShown)); } catch (e) { /* */ }
    return f;
  }
  function freshFact(pool) {
    pool = [...new Set(pool.filter(Boolean))];
    if (!pool.length) return "";
    const shown = new Set(factsShown);
    let fresh = pool.filter((f) => !shown.has(factId(f)));
    // Todos vistos: vuelta nueva, empezando por los que hace más tiempo que salieron.
    if (!fresh.length) { const order = (f) => factsShown.indexOf(factId(f)); fresh = pool.slice().sort((a, b) => order(a) - order(b)).slice(0, Math.max(1, Math.ceil(pool.length / 3))); }
    return markFact(pick(fresh));
  }
  /** Repaso: datos de las lecciones hechas y de los extras (carteles, refranes y, en Navidad, Gabonak). */
  const reviewFacts = () => lessons.filter(isDone).flatMap((l) => l.facts)
    .concat(extraFacts("street"), extraFacts("esaerak"), gabonSeason() ? extraFacts("gabonak") : []);
  /** Cuántas tarjetas de un extra se han visto ya: { n, m, p } (p: porcentaje). */
  const extraSeen = (kind) => {
    const [list, pre] = kind === "gabonak" ? [GABONAK, "gb:"] : [STREET, "st:"];
    const n = list.filter((x) => state.seen[pre + x.id]).length;
    return { n, m: list.length, p: list.length ? Math.round((n / list.length) * 100) : 0 };
  };
  /** Barra de progreso de un extra: «8 de 26 palabras vistas (31 %)» y cuántas quedan. */
  function extraProgress(kind, seenKey) {
    const { n, m, p } = extraSeen(kind);
    return `
        <div class="xprog">
          <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${m}" aria-valuenow="${n}"><i style="width:${p}%"></i></div>
          <b>${p}%</b>
        </div>
        <p class="small muted">${t(seenKey, { n, m })} · ${n >= m ? t("extraAllSeen") : t("extraLeft", { n: m - n })}</p>`;
  }
  function cardExercises(kind) {
    const all = kind === "gabonak" ? GABONAK.map(gabonItem) : STREET.map(signItem);
    if (!all.length) return null;
    const bag = all.map((i) => ({ i, w: Math.random() * (1 + 3 * (state.mistakes[i.key] || 0)) * (state.seen[i.key] ? 1 : 2) }));
    bag.sort((a, b) => b.w - a.w);
    return bag.slice(0, 8).map(({ i }) => {
      const accepted = normalize(i.es[0]);
      const distractors = shuffle(all.filter((o) => o !== i && normalize(o.es[0]) !== accepted)).slice(0, 3);
      return { type: "mc", item: i, dir: "eu2es", card: i.card, options: shuffle([i, ...distractors]) };
    });
  }
  function streetCard() {
    if (!STREET.length) return "";
    const show = ["irteera", "erretzea-debekatuta", "itxita"].map((id) => STREET.find((sg) => sg.id === id)).filter(Boolean);
    return `
      <div class="card street-card">
        <h3>🪧 Kaleko euskara <span class="muted">· ${t("streetSub")}</span></h3>
        <div class="sign-row">${show.map((sg) => signHtml(sg, true)).join("")}</div>
        <p class="small">${t("streetText")}</p>
        <button class="btn primary big" data-act="street">${t("streetGo")} <span class="pill">+8 XP</span></button>
        ${extraProgress("street", "streetSeen")}
      </div>`;
  }

  function gabonakCard() {
    if (!GABONAK.length) return "";
    const show = ["gabon-zoriontsuak", "olentzero", "elurra"].map((id) => GABONAK.find((g) => g.id === id)).filter(Boolean);
    return `
      <div class="card gabon-card">
        <h3>🎄 Gabonak <span class="muted">· ${t("gabonakSub")}</span></h3>
        <div class="sign-row">${show.map((g) => gabonHtml(g, true)).join("")}</div>
        <p class="small">${t("gabonakText")}</p>
        <button class="btn primary big" data-act="gabonak">${t("gabonakGo")} <span class="pill">+8 XP</span></button>
        ${extraProgress("gabonak", "gabonakSeen")}
      </div>`;
  }

  /* ── Gramatika-txokoa: trucos cortos que se abren al terminar una unidad ── */
  const gramText = (o) => (o && (o[LANG] || o.es)) || "";
  const gramUnit = (g) => COURSE.units.find((u) => u.id === g.after);
  const gramOpen = (g) => { const u = gramUnit(g); return !!u && (state.unlockAll || unitDone(u)); };
  /* Cada truco tiene varias tandas de GRAM_ROUND (16 ejercicios → 3). Cuenta como hecho
     cuando se han practicado todos los de su bolsa; mientras, sale «1 de 3», «2 de 3»… */
  const GRAM_ROUND = 6;
  const gramKeys = (g) => g.ex.map((e, i) => `gr:${g.id}:${i + 1}`);
  const gramTotal = (g) => Math.max(1, Math.ceil(g.ex.length / GRAM_ROUND));
  const gramStep = (g) => {
    const n = gramKeys(g).filter((k) => state.seen[k]).length;
    return Math.min(gramTotal(g), Math.max(state.seen["gr:" + g.id] ? 1 : 0, Math.ceil(n / GRAM_ROUND - 1e-9)));
  };
  const gramDone = (g) => g.ex.length ? gramKeys(g).every((k) => state.seen[k]) : !!state.seen["gr:" + g.id];
  const gramList = () => GRAM.filter(gramUnit);
  const gramPending = () => gramList().filter((g) => gramOpen(g) && !state.seen["gr:" + g.id]);
  const unitNo = (g) => { const u = gramUnit(g); return u ? COURSE.units.indexOf(u) + 1 : 0; };
  function gramItem(g, e, i) {
    if (e.k) return items.find((it) => it.key === e.k) || null;
    return { key: null, eu: [e.eu], es: [typeof e.es === "string" ? e.es : gramText(e.es)], lesson: null };
  }
  /** Ejercicios de la píldora: elegir entre dos formas en una frase con hueco. */
  function gramExercises(g) {
    return shuffle(g.ex.map((e, i) => {
      const item = gramItem(g, e, i);
      if (!item) return null;
      const eu = item.eu[0];
      const re = new RegExp("(^|[^\\p{L}])(" + e.a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![\\p{L}])", "u");
      if (!re.test(eu)) return null;
      return { type: "gap", item, eu, gap: eu.replace(re, "$1___"), a: e.a, opts: shuffle([e.a, e.b]), gkey: `gr:${g.id}:${i + 1}` };
    }).filter(Boolean));
  }
  /** Una tanda de la píldora: 6 de su bolsa; primero las que aún no han salido y las falladas. */
  function gramRound(g) {
    return gramExercises(g).map((x) => ({ x, w: (state.seen[x.gkey] ? 1 : 100) + Math.random() * (1 + 3 * (state.mistakes[x.gkey] || 0)) }))
      .sort((a, b) => b.w - a.w).slice(0, GRAM_ROUND).map((o) => o.x);
  }
  const gramRow = (g, extra = "") => `
            <button class="gram-row${gramDone(g) ? " done" : ""}" data-go="gram/${g.id}">
              <span class="gram-ic" aria-hidden="true">${gramDone(g) ? "✓" : "🧩"}</span>
              <span class="gram-tx"><b lang="eu" dir="ltr">${esc(g.eu)}</b><small>${esc(gramText(g.t))}</small></span>
              ${extra}
            </button>`;
  function gramSection() {
    const all = gramList();
    if (!all.length) return "";
    const open = all.filter(gramOpen), todo = open.filter((g) => !gramDone(g)), done = open.filter(gramDone);
    const next = all.find((g) => !gramOpen(g));
    return `
          <section class="x-sec">
            <h3 class="x-head">🧩 Gramatika-txokoa <span class="muted">· ${esc(t("gramSub"))}</span><span class="x-count">${done.length}/${all.length}</span></h3>
            ${todo.length ? `<div class="card gram-list">${todo.map((g) => gramRow(g, gramStep(g)
              ? `<span class="badge step">${esc(t("gramStep", { n: gramStep(g), m: gramTotal(g) }))}</span>`
              : `<span class="badge">${esc(t("gramNewBadge"))}</span>`)).join("")}</div>`
              : !open.length ? `<p class="small muted">${esc(t("gramText"))}</p>` : ""}
            ${next ? `<p class="small muted x-next">🔒 ${esc(t(open.length ? "gramNext" : "gramFirst", { n: unitNo(next) }))}</p>` : ""}
            ${done.length ? `<details class="x-done"><summary>${esc(t("doneList", { n: done.length }))}</summary><div class="card gram-list">${done.map((g) => gramRow(g)).join("")}</div></details>` : ""}
          </section>`;
  }
  function renderGram(id) {
    const g = gramList().find((x) => x.id === id);
    if (!g || !gramOpen(g)) return go("extra");
    const ex = g.see.map((k) => items.find((it) => it.key === k)).filter(Boolean);
    app.innerHTML = `
      <div class="screen">
        ${topbar()}
        <main class="page">
          <button class="link-btn back-link" data-go="extra/gramatika">${document.documentElement.dir === "rtl" ? "→" : "←"} ${t("extraTitle")}</button>
          <div class="card hero gram-hero">
            <p class="kicker">🧩 Gramatika-txokoa</p>
            <h2 lang="eu" dir="ltr">${esc(g.eu)}</h2>
            <p>${esc(gramText(g.t))}</p>
          </div>
          <div class="card gram-body">${miniMarkdown(gramText(g.body), window.Danok.richInline)}</div>
          ${ex.length ? `
          <div class="card">
            <p class="kicker">${esc(t("gramExamples"))}</p>
            <ul class="vocab gram-see">${ex.map((w) => `<li>${speakerBtn(w.eu[0])}<b lang="eu" dir="ltr">${esc(w.eu[0])}</b><span>${esc(sh(w))}</span></li>`).join("")}</ul>
          </div>` : ""}
          ${g.ex.length
            ? `${!gramDone(g) && gramStep(g) ? `<p class="small muted gram-step">${esc(t("gramStepOf", { n: gramStep(g), m: gramTotal(g) }))}</p>` : ""}
              <button class="btn primary big" data-gram-go="${g.id}">${esc(t(gramDone(g) ? "gramAgain" : gramStep(g) ? "gramNextRound" : "gramPractice"))} <span class="pill">+8 XP</span></button>`
            : gramDone(g) ? "" : `<button class="btn primary big" data-gram-ok="${g.id}">${esc(t("gramGotIt"))}</button>`}
        </main>
        ${nav("extra")}
      </div>`;
  }

  /** Días desde la última vez que se vio un elemento (o se hizo su lección). */
  function staleDays(i) {
    const last = [state.seen[i.key], (state.done[i.lesson.id] || {}).last].filter(Boolean).sort().pop();
    if (!last) return 30;
    return Math.max(0, Math.round((Date.parse(dayStr()) - Date.parse(last)) / 864e5));
  }

  /**
   * Repaso intercalado: 1-2 ejercicios de lecciones ya hechas dentro de una lección,
   * sobre todo de lo que se ha fallado y de lo que hace más tiempo que no se ve.
   */
  function interleaved(lesson) {
    const old = items.filter((i) => i.lesson !== lesson && isDone(i.lesson) && i.lesson.index < lesson.index + 4);
    if (!old.length) return [];
    const n = old.length < 6 ? 1 : 2;
    const weight = (i) => (1 + 4 * Math.min(3, state.mistakes[i.key] || 0) + Math.min(14, staleDays(i)) / 2 + (isDue(i) ? 8 : 0)) * (0.5 + Math.random());
    const chosen = old.map((i) => ({ i, w: weight(i) })).sort((a, b) => b.w - a.w).slice(0, n).map((x) => x.i);
    const known = items.filter((i) => isDone(i.lesson) || i.lesson === lesson);
    const words = known.filter((i) => i.kind === "word");
    return chosen.map((i) => {
      const ex = exForItem(i, words, known);
      if (ex) ex.review = true;
      return ex;
    });
  }

  function practiceExercises() {
    const doneItems = items.filter((i) => isDone(i.lesson));
    if (!doneItems.length) return null;
    const wordPool = doneItems.filter((i) => i.kind === "word");
    // Primero lo que toca repasar hoy (lo más atrasado antes); si falta, lo que más se falla.
    const due = dueItems().slice(0, 10);
    const rest = doneItems.filter((i) => !due.includes(i)).map((i) => ({ i, w: Math.random() * (1 + 3 * (state.mistakes[i.key] || 0)) }));
    rest.sort((a, b) => b.w - a.w);
    const chosen = shuffle(due.concat(rest.slice(0, Math.max(0, 10 - due.length)).map((x) => x.i)));
    const out = chosen.map((i) => exForItem(i, wordPool, doneItems)).filter(Boolean);
    // Gramatika-txokoa: uno o dos ejercicios de las píldoras ya hechas, antes los que se han fallado.
    const gaps = gramList().filter((g) => state.seen["gr:" + g.id]).flatMap(gramExercises)
      .map((x) => ({ x, w: Math.random() * (1 + 3 * (state.mistakes[x.gkey] || 0)) }))
      .sort((a, b) => b.w - a.w).slice(0, out.length >= 8 ? 2 : 1).map((o) => o.x);
    for (const g of gaps) out.splice(1 + Math.floor(Math.random() * out.length), 0, g);
    return out;
  }

  /** Vuelve a generar un ejercicio fallado (fichas barajadas de nuevo). */
  function regenerate(ex) {
    if (ex.type === "build" || ex.type === "listen") return { ...ex, tiles: shuffle(ex.tiles).map((t, id) => ({ id, text: t.text })) };
    if (ex.type === "mc") return { ...ex, isNew: false, options: shuffle(ex.options) };
    if (ex.type === "gap") return { ...ex, opts: shuffle(ex.opts) };
    return { ...ex };
  }

  /* Todas las palabras que aparecen en el curso, por idioma: una "errata" que
     forma otra palabra real (nago/dago, zara/gara) no es una errata, es un error. */
  const KNOWN = { eu: new Set(), es: new Set() };
  for (const it of items) for (const lang of ["eu", "es"]) for (const t of it[lang]) for (const w of normalize(t).split(" ")) if (w) KNOWN[lang].add(w);

  /** Comprueba una respuesta escrita contra las alternativas aceptadas. */
  /** Otros órdenes correctos de una frase (js/ordena.js): los sintagmas se pueden mover,
      el verbo no se separa, la interrogativa va justo delante del verbo y, en negativa,
      delante de «ez + auxiliar» va como mucho un sintagma y el participio detrás. */
  function ordersOf(item) {
    if (!item) return [];
    if (item.orders) return item.orders;
    const spec = ORDENA[item.key];
    item.orders = [];
    if (!spec) return item.orders;
    const parts = spec.split(" / ").map((s) => /^[@=?!~]/.test(s) ? { m: s[0], t: s.slice(1) } : { m: "", t: s });
    const out = new Set();
    const perm = (rest, acc) => {
      if (!rest.length) {
        const v = acc.findIndex((p) => "@=!".includes(p.m) && p.m);
        if (v < 0) return;
        if (acc[0].m === "=") return;
        const q = acc.findIndex((p) => p.m === "?");
        if (q >= 0 && q !== v - 1) return;
        if (acc[v].m === "!") {
          if (v - (q >= 0 ? 1 : 0) > 1) return;
          if (acc.some((p, i) => p.m === "~" && i < v)) return;
        }
        out.add(acc.map((p) => p.t).join(" "));
        return;
      }
      rest.forEach((p, i) => perm(rest.filter((_, j) => j !== i), [...acc, p]));
    };
    if (parts.length <= 6) perm(parts, []);
    const own = new Set(item.eu.map(normalize));
    item.orders = [...out].filter((s) => !own.has(normalize(s)));
    return item.orders;
  }

  function judge(input, answers, lang = "eu") {
    const u = normalize(input);
    if (!u) return { ok: false };
    const norms = answers.map(normalize);
    const exact = norms.indexOf(u);
    if (exact >= 0) return { ok: true, other: exact > 0, idx: exact };
    const uw = u.split(" ");
    for (const [idx, a] of norms.entries()) {
      const tol = a.length >= 12 ? 2 : a.length >= 4 ? 1 : 0;
      if (!tol || levenshtein(u, a) > tol) continue;
      const aw = a.split(" ");
      // Si la palabra distinta es otra palabra del curso, no se perdona.
      const realWord = uw.length === aw.length && uw.some((w, i) => w !== aw[i] && w.length > 0 && KNOWN[lang].has(w));
      if (!realWord) return { ok: true, typo: true, idx };
    }
    return { ok: false };
  }

  /* ───────────────────────── Sesión de ejercicios ───────────────────────── */

  const MAX_HEARTS = 5;
  /** Exigencia (beta): suave = sin vidas; normal = 5 y se recupera una cada 4 aciertos seguidos; exigente = 3. */
  const LEVEL = () => state.level;
  const heartsMax = () => ({ soft: Infinity, hard: 3 })[LEVEL()] || MAX_HEARTS;
  const pillOf = (lesson) => (state.part[lesson.id] ? 2 : 1);
  let S = null;

  function startSession(kind, lesson) {
    const part = kind === "lesson" ? pillOf(lesson) : 0;
    const ex = kind === "lesson" ? lessonExercises(lesson, part) : kind === "street" || kind === "gabonak" ? cardExercises(kind) : kind === "gram" ? gramRound(lesson) : practiceExercises();
    if (!ex || !ex.length) { toast(t("needLesson")); return; }
    hideSheet();
    S = { kind, lesson, queue: ex, keys: ex.map((x) => x.gkey).filter(Boolean), total: ex.length, solved: 0, hearts: heartsMax(), run: 0, part, firstTry: 0, wrong: 0, ctrl: null, answered: false, t0: Date.now() };
    if (kind === "street" || kind === "gabonak") S.seen0 = extraSeen(kind).n;
    setUrl("sesion");
    view = "sesion";
    renderSession();
  }

  function renderSession() {
    const ex = S.queue[0];
    S.answered = false;
    app.innerHTML = `
      <div class="screen session">
        <div class="s-top">
          <button class="icon-btn" data-act="quit" aria-label="${t("quit")}">${ICON.close}</button>
          <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${S.total}" aria-valuenow="${S.solved}"><i style="width:${(S.solved / S.total) * 100}%"></i></div>
          <button class="icon-btn autoplay-btn ${state.autoplay ? "on" : ""}" data-act="toggle-autoplay" aria-pressed="${state.autoplay}" aria-label="${t("autoplay")}" title="${t("autoplay")}">${state.autoplay ? ICON.speaker : ICON.speakerOff}</button>
          ${Number.isFinite(S.hearts) ? `<div class="hearts" aria-label="${t("hearts", { n: S.hearts })}">${ICON.heart}<b>${S.hearts}</b></div>` : ""}
        </div>
        <div class="s-body" id="ex"></div>
        <div class="s-foot" id="foot">
          <div class="fb" id="fb"></div>
          <button class="btn primary big" id="check" disabled>${t("check")}</button>
        </div>
      </div>`;
    const body = document.getElementById("ex");
    spokenNow = new Set();
    S.ctrl = RENDER[ex.type](ex, body);
    if (ex.review) body.insertAdjacentHTML("afterbegin", `<p class="back-tag"><span class="badge">${ICON.repeat} ${esc(UI.review)}</span> ${esc(t("fromBefore"))}</p>`);
    if (ex.listenBack) body.insertAdjacentHTML("beforeend", `<button class="link-btn" data-act="can-listen">↩ ${t("canListen")}</button>`);
    if (ex.hintBack) body.insertAdjacentHTML("beforeend", `<button class="link-btn" data-act="type-back">↩ ${t("typeMyself")}</button>`);
    updateCheck();
    body.querySelector(".autofocus")?.focus();
  }

  function updateCheck() {
    const b = document.getElementById("check");
    if (!b || S.answered) return;
    b.disabled = !(S.ctrl && S.ctrl.ready());
    b.style.visibility = S.ctrl && S.ctrl.hideCheck ? "hidden" : "";
  }

  function onCheck() {
    if (!S) return;
    if (S.answered) { if (Date.now() - (S.settledAt || 0) < 350) return; return nextExercise(); }
    if (!S.ctrl.ready()) return;
    settle(S.ctrl.check());
  }

  function settle(res) {
    const ex = S.queue[0];
    S.answered = true;
    S.settledAt = Date.now();
    document.getElementById("ex").classList.add("locked");
    const foot = document.getElementById("foot");
    const fb = document.getElementById("fb");
    const btn = document.getElementById("check");
    btn.disabled = false;
    btn.style.visibility = "";
    btn.textContent = t("continue");
    const key = ex.item && ex.item.key;

    if (res.ok) {
      sfx("ok");
      foot.classList.add("ok");
      let extra = "";
      if (res.typo) extra = `<p>${t("typo")}</p><p class="fb-answer">${esc(res.correct)}</p>`;
      // Fichas y frases escritas: las fichas no llevan puntuación, así que al acertar se enseña
      // la frase bien escrita cuando tiene comas o va en dos partes («Bai, eskerrik asko.»).
      // Otro orden correcto: se acepta y se enseña también el nuestro.
      else if (res.reordered) extra = `<p>${esc(t("orderOk"))}</p><p class="fb-answer">${esc(res.correct)}</p>`;
      else if (ex.type === "build" || ex.type === "type") {
        const shown = (ex.answers || [])[res.idx || 0] || res.correct;
        if (shown && /[,;:]|[.!?…]\s/.test(shown)) extra = `<p class="fb-answer">${esc(shown)}</p>`;
      }
      // Varias respuestas buenas: las demás formas, con su audio («También se dice…»).
      if (res.alts) extra += altsHtml(ex.answers.filter((a, i) => i !== (res.idx || 0)), t("alsoSay"));
      // Dictado y «Escucha y forma la frase»: la frase oída y su traducción, aunque se haya acertado.
      if (ex.type === "dict" || ex.type === "listen") extra = (extra || `<p class="fb-answer">${esc(res.correct)}</p>`) + (res.meaning ? `<p class="fb-meaning">${esc(res.meaning)}</p>` : "");
      fb.innerHTML = `<div class="fb-title">${ART.betizu("happy", 46)}<span>${esc(pick(UI.praise))}</span></div>${extra}`;
      S.solved++;
      if (!ex.failed) S.firstTry++;
      // Exigencia normal: cuatro aciertos seguidos devuelven una vida.
      if (LEVEL() === "normal" && ++S.run % 4 === 0 && S.hearts < MAX_HEARTS) {
        S.hearts++;
        const h = document.querySelector(".hearts");
        if (h) { h.querySelector("b").textContent = S.hearts; h.classList.remove("hit"); h.classList.add("gain"); }
        fb.insertAdjacentHTML("beforeend", `<p class="fb-heart">${ICON.heart} ${esc(t("heartBack"))}</p>`);
      }
      if (key && (S.kind !== "lesson" && S.kind !== "reto" || ex.review)) { state.seen[key] = dayStr(); if (!ex.failed) srsAnswer(key, true); }
      if (ex.gkey && state.mistakes[ex.gkey] && !ex.failed) { state.mistakes[ex.gkey]--; if (!state.mistakes[ex.gkey]) delete state.mistakes[ex.gkey]; }
      if (key && (S.kind !== "lesson" && S.kind !== "reto" || ex.review) && state.mistakes[key]) {
        state.mistakes[key]--;
        if (!state.mistakes[key]) delete state.mistakes[key];
      }
      S.queue.shift();
    } else {
      sfx("bad");
      foot.classList.add("bad");
      fb.innerHTML = `<div class="fb-title">${ART.betizu("sad", 46)}<span>${esc(UI.wrong)}</span></div>
        <p>${t("correctAnswer")}</p><p class="fb-answer">${esc(res.correct)}</p>
        ${res.alts ? altsHtml(ex.answers.slice(1), t("alsoOk")) : ""}
        ${res.meaning ? `<p class="fb-meaning">${esc(res.meaning)}</p>` : ""}
        <p class="fb-again">${t("againSoon")}</p>`;
      S.wrong++;
      S.run = 0;
      if (Number.isFinite(S.hearts)) {
        S.hearts = Math.max(0, S.hearts - 1);
        document.querySelector(".hearts b").textContent = S.hearts;
        document.querySelector(".hearts").classList.remove("gain");
        document.querySelector(".hearts").classList.add("hit");
      }
      if (key) state.mistakes[key] = (state.mistakes[key] || 0) + 1;
      if (ex.gkey) state.mistakes[ex.gkey] = (state.mistakes[ex.gkey] || 0) + 1;
      if (key && ex.item.lesson && isDone(ex.item.lesson)) srsAnswer(key, false);
      save();
      const again = regenerate(ex);
      again.failed = true;
      S.queue.shift();
      // Vuelve enseguida (tras dos ejercicios), no al final de la lección.
      S.queue.splice(Math.min(2, S.queue.length), 0, again);
    }
    document.querySelector(".bar i").style.width = `${(S.solved / S.total) * 100}%`;
    // Al acertar se dice la frase solo si la voz automática está activada y no ha sonado ya.
    if (res.say && res.ok && state.autoplay && canSpeak(res.say) && !spokenNow.has(normalize(res.say))) speak(res.say);
    btn.focus();
  }

  function nextExercise() {
    if (S.hearts <= 0) return outOfHearts();
    if (!S.queue.length) return finishSession();
    renderSession();
  }

  function outOfHearts() {
    showSheet(`
      <div class="center">
        <div class="big-mascot">${ART.betizu("sad", 110)}</div>
        <h2>${t("noHearts")}</h2>
        <p class="muted">${t("noHeartsText")}${S && S.part ? " " + t("noHeartsPill") : ""}</p>
        <div class="stack">
          <button class="btn primary big" data-act="retry">${t("retry")}</button>
          <button class="btn ghost" data-act="home">${t("quit")}</button>
        </div>
      </div>`, { modal: true });
  }

  const fmtM = (m) => `\u2066${String(m).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} m\u2069`;

  /** Tarjeta de la cima coronada al terminar una lección. */
  function summitCard(l, first) {
    const sm = l.summit;
    if (!sm) return "";
    const last = l.index === lessons.length - 1 || sm.m === 2428;
    return `
      <div class="summit">
        <div class="summit-art" aria-hidden="true">${ART.mountains()}<span class="flag"></span></div>
        <div class="summit-txt">
          <div class="kicker">${esc(first ? UI.summit : UI.summitReached)} · ${l.index + 1}/${lessons.length}</div>
          <b class="summit-name">${esc(sm.name)} <span>${fmtM(sm.m)}</span></b>
          <span class="muted small">${first ? esc(t("summitReached")) : t("summitAgain")} · ${esc(sm.where)}</span>
          ${sm.note ? `<p class="small">${miniMarkdown(sm.note, esc).replace(/^<p>|<\/p>$/g, "")}</p>` : ""}
          ${last ? `<p class="small"><b>${esc(UI.mendizale)}</b> ${t("summitLast")}</p>` : ""}
        </div>
      </div>`;
  }

  function highestSummit() {
    const d = lessons.filter((l) => isDone(l) && l.summit);
    return d.length ? d.reduce((a, b) => (b.summit.m > a.summit.m ? b : a)).summit : null;
  }

  function finishSession() {
    const s = S;
    if (s.kind === "reto") return finishChallenge(s);
    if (s.kind === "lesson" && s.part === 1) return finishPill(s);
    if (s.kind === "lesson") delete state.part[s.lesson.id];
    const acc = Math.round((s.firstTry / s.total) * 100);
    let xp = s.kind === "lesson" ? 10 : 8;
    if (s.wrong === 0) xp += 5;
    state.xp += xp;
    const day = dayStr();
    state.history[day] = (state.history[day] || 0) + xp;
    const firstTime = s.kind === "lesson" && !state.done[s.lesson.id];
    if (s.kind === "gram") { state.seen["gr:" + s.lesson.id] = day; for (const k of s.keys) state.seen[k] = day; }
    if (s.kind === "lesson") {
      // Lo nuevo de la lección entra en el repaso espaciado: primer repaso, mañana.
      for (const i of items) if (i.lesson === s.lesson && !state.srs[i.key]) state.srs[i.key] = { b: 1, due: addDays(day, 1) };
      const prev = state.done[s.lesson.id] || { count: 0, best: 0 };
      state.done[s.lesson.id] = { count: prev.count + 1, best: Math.max(prev.best, acc), last: day };
    }
    const bumped = bumpStreak();
    const weekBonus = weekAfterSession(s.kind);
    save();
    count(s.kind === "lesson" ? `${firstTime ? "leccion" : "repite"}/${s.lesson.id}` : `sesion/${s.kind}`, true);
    countMilestones();
    if (weekBonus) setTimeout(() => toast(`🏆 ${t("wkDone", { n: weekBonus })}`), 600);
    persist();
    sfx("done");
    S = null;
    // «Errepasoa» solo para el repaso; Gramatika-txokoa y el material extra no lo son.
    const title = s.kind === "lesson" ? UI.lessonDone : s.kind === "practice" ? UI.reviewDone || "Errepasoa eginda!" : "Ederki!";
    // Primera vez: el primer dato de la lección; al repetirla, los siguientes.
    const fact = s.kind === "lesson"
      ? markFact(s.lesson.facts.length ? s.lesson.facts[(state.done[s.lesson.id].count - 1) % s.lesson.facts.length] : "")
      : EXTRA_FACTS[s.kind] ? freshFact(extraFacts(s.kind))
      : freshFact(reviewFacts());
    const sub = s.kind === "lesson" ? t("lessonDone") : s.kind === "gram" ? (gramDone(s.lesson) ? t("gramDoneMsg") : t("gramStepOf", { n: gramStep(s.lesson), m: gramTotal(s.lesson) })) : s.kind === "practice" ? t("practiceDone") : t("extraDone");
    // Unidad recién terminada que abre trucos de gramática: aviso discreto con enlace.
    const gramNow = s.kind === "lesson" && firstTime && unitDone(s.lesson.unit) ? gramList().filter((g) => g.after === s.lesson.unit.id) : [];
    // Al completar una unidad por primera vez, «Continuar» lleva a su resumen.
    const recapU = s.kind === "lesson" && s.lesson.unit.recap && unitDone(s.lesson.unit) ? s.lesson.unit : null;
    const recapNow = recapU && !state.recapSeen[recapU.id];
    app.innerHTML = `
      <div class="screen result">
        <div class="result-body">
          <div class="confetti" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>
          <div class="big-mascot">${ART.betizu("wow", 132)}</div>
          <h1>${esc(withName(title))}</h1>
          <p class="muted">${sub}</p>
          <div class="result-stats">
            <div class="rstat xp"><span>XP</span><b>${ICON.bolt}+${xp}</b></div>
            <div class="rstat acc"><span>${t("accuracy")}</span><b>${acc}%</b></div>
            <div class="rstat streak"><span>${t("streak")}</span><b>${ICON.flame}${streakNow()}</b></div>
          </div>
          ${s.kind === "lesson" ? summitCard(s.lesson, firstTime) : ""}
          ${s.seen0 != null ? (() => { const x = extraSeen(s.kind); return `<p class="xround">${t("extraRound", { k: x.n - s.seen0, n: x.n, m: x.m, p: x.p })}</p>`; })() : ""}
          ${s.kind === "lesson" ? shareRow(s, true) : ""}
          ${fact ? `
            <div class="fact">
              <div class="fact-head"><span class="fact-dog">${ART.txakur("happy", 44)}</span><span><b>${esc(UI.didYouKnow || "Ba al zenekien?")}</b><span class="muted">${t("didYouKnow")}</span></span></div>
              ${miniMarkdown(fact, esc)}
            </div>` : ""}
          ${bumped ? `<p class="streak-note">${streakNow() > 1 ? t("streakDays", { n: streakNow() }) : t("streakStart")} ${t("streakTomorrow")}</p>` : ""}
          ${s.kind === "lesson" && firstTime && lessons.every(isDone) ? feedbackBlock() : ""}
          ${gramNow.map((g) => `<button class="btn ghost gram-new" data-go="gram/${g.id}">🧩 ${esc(t("gramNew"))} · <b lang="eu">${esc(g.eu)}</b></button>`).join("")}
          ${recapNow ? "" : recapU ? `<button class="btn ghost" data-recap="${recapU.id}">${ICON.book} ${esc(UI.recap)} · ${t("recapOpen")}</button>` : ""}
        </div>
        <div class="s-foot"><button class="btn primary big" ${recapNow ? `data-recap-screen="${recapU.id}"` : s.kind === "gram" ? `data-go="${gramDone(s.lesson) ? "extra/gramatika" : "gram/" + s.lesson.id}"` : `data-act="home"`}>${t("continue")}</button></div>
      </div>`;
    app.querySelector(".s-foot .btn").focus();
  }

  /** Primera píldora hecha: XP, racha y paso directo a la segunda. */
  function finishPill(s) {
    const acc = Math.round((s.firstTry / s.total) * 100);
    const xp = 5 + (s.wrong === 0 ? 2 : 0);
    state.xp += xp;
    const day = dayStr();
    state.history[day] = (state.history[day] || 0) + xp;
    state.part[s.lesson.id] = 1;
    const bumped = bumpStreak();
    save();
    persist();
    sfx("done");
    S = null;
    app.innerHTML = `
      <div class="screen result">
        <div class="result-body">
          <div class="big-mascot">${ART.betizu("happy", 120)}</div>
          <h1>${esc(t("pillDone"))}</h1>
          <p class="muted">${t("pillDoneText")}</p>
          <div class="result-stats">
            <div class="rstat xp"><span>XP</span><b>${ICON.bolt}+${xp}</b></div>
            <div class="rstat acc"><span>${t("accuracy")}</span><b>${acc}%</b></div>
            <div class="rstat streak"><span>${t("streak")}</span><b>${ICON.flame}${streakNow()}</b></div>
          </div>
          ${bumped ? `<p class="streak-note">${streakNow() > 1 ? t("streakDays", { n: streakNow() }) : t("streakStart")} ${t("streakTomorrow")}</p>` : ""}
          ${shareRow(s, false)}
        </div>
        <div class="s-foot stack">
          <button class="btn primary big" data-start="${s.lesson.id}">${t("pillNext")}</button>
          <button class="btn ghost" data-act="home">${t("pillLater")}</button>
        </div>
      </div>`;
    app.querySelector(".s-foot .btn").focus();
  }


  /* ── Retos por enlace y tarjeta para compartir: sin servidor ni cuentas ──
     El enlace lleva la lección, la píldora, los aciertos a la primera y el nombre:
     ?reto=u3l2.1.8.10.Jon  Quien lo abre juega esa misma píldora y ve el marcador. */
  const RETO_KEY = "danok-dev:reto";
  const SHARE_BASE = NATIVE ? "https://danokeuskaraz.github.io/" : location.origin + location.pathname;
  /* De qué se puede retar: una lección hecha (u3l2), un truco de Gramatika-txokoa ya practicado
     (gr-ni-nik), los refranes, los carteles o Gabonak (x-esaerak, x-street, x-gabonak).
     Cada fuente da un título, un subtítulo y sus ejercicios. */
  function esaerakExercises() {
    const all = ESAERAK.map((e) => ({ key: "es:" + e.id, eu: [e.eu], es: [inLang(e.sense) || e.sense[0]], lesson: null }));
    return shuffle(all).slice(0, 8).map((i) => ({ type: "mc", item: i, dir: "eu2es", options: shuffle([i, ...shuffle(all.filter((o) => o !== i)).slice(0, 3)]) }));
  }
  function retoSrc(id) {
    const l = lessons.find((x) => x.id === id);
    if (l) return { id, title: l.title, es: l.es, ex: (p) => lessonExercises(l, p), lesson: l };
    const g = /^gr-/.test(id) && GRAM.find((x) => "gr-" + x.id === id && x.ex.length);
    if (g) return { id, title: g.eu, es: gramText(g.t), ex: () => gramRound(g) };
    if (id === "x-esaerak" && ESAERAK.length) return { id, title: "Esaera zaharrak", es: t("esaerakSub"), ex: esaerakExercises };
    if (id === "x-street" && STREET.length) return { id, title: "Kaleko euskara", es: t("streetSub"), ex: () => cardExercises("street") };
    if (id === "x-gabonak" && GABONAK.length) return { id, title: "Gabonak", es: t("gabonakSub"), ex: () => cardExercises("gabonak") };
    return null;
  }
  /** Lo que ya tienes para retar a alguien, agrupado para el desplegable. */
  function retoChoices() {
    const groups = [];
    const done = lessons.filter(isDone).slice().reverse();
    if (done.length) groups.push([t("retoGroupLessons"), done.map((l) => [l.id, `${l.title} · ${l.es}`])]);
    const gr = GRAM.filter((g) => g.ex.length && state.seen["gr:" + g.id]);
    if (gr.length) groups.push(["Gramatika-txokoa", gr.map((g) => ["gr-" + g.id, `${g.eu} · ${gramText(g.t)}`])]);
    const cu = [];
    if (ESAERAK.length && (done.length || gr.length)) cu.push(["x-esaerak", `Esaera zaharrak · ${t("esaerakSub")}`]);
    if (STREET.length && extraSeen("street").n) cu.push(["x-street", `Kaleko euskara · ${t("streetSub")}`]);
    if (GABONAK.length && extraSeen("gabonak").n) cu.push(["x-gabonak", `Gabonak · ${t("gabonakSub")}`]);
    if (cu.length) groups.push(["Kultura", cu]);
    return groups;
  }
  const retoEncode = (c) => [c.l, c.p, c.s, c.n, ...(c.t ? ["t" + c.t] : []), encodeURIComponent((c.m || "").slice(0, 20))].join(".");
  /** Segundos desde que empezó la sesión (máx. 9999). */
  const secsOf = (s) => Math.min(9999, Math.max(1, Math.round((Date.now() - (s.t0 || Date.now())) / 1000)));
  const fmtT = (x) => (x ? `${Math.floor(x / 60)}:${String(x % 60).padStart(2, "0")}` : "");
  function retoDecode(str) {
    const m = /^(u\d+l\d+|gr-[a-z0-9-]{1,30}|x-(?:street|gabonak|esaerak))\.([12])\.(\d{1,2})\.(\d{1,2})(?:\.t(\d{1,4}))?\.?(.*)$/.exec(String(str || ""));
    if (!m) return null;
    const c = { l: m[1], p: +m[2], s: +m[3], n: +m[4], t: m[5] ? +m[5] : 0, m: "" };
    try { c.m = decodeURIComponent(m[6] || "").replace(/[<>]/g, "").slice(0, 20).trim(); } catch (e) { /* */ }
    return retoSrc(c.l) && c.n > 0 && c.s <= c.n ? c : null;
  }
  const pendingReto = () => { try { return retoDecode(sessionStorage.getItem(RETO_KEY)); } catch (e) { return null; } };
  const clearReto = () => { try { sessionStorage.removeItem(RETO_KEY); sessionStorage.removeItem(RETO_KEY + "-c"); } catch (e) { /* */ } };
  // Al abrir un enlace de reto se guarda para después de elegir idioma y nombre, y se limpia la URL.
  try {
    const q = new URLSearchParams(location.search);
    if (q.has("reto")) {
      if (retoDecode(q.get("reto"))) sessionStorage.setItem(RETO_KEY, q.get("reto"));
      q.delete("reto");
      history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : "") + location.hash);
    }
  } catch (e) { /* */ }

  /** Botones para retar a alguien y, al terminar la lección, compartir la cima. */
  function shareRow(s, card) {
    const c = retoEncode({ l: s.lesson.id, p: s.part || 1, s: s.firstTry, n: s.total, t: secsOf(s), m: state.name || "" });
    return `<div class="share-row">
      <button class="btn ghost" data-reto-share="${esc(c)}">⚔️ ${esc(t("challengeBtn"))}</button>
      ${card && s.lesson.summit ? `<button class="btn ghost" data-card="${s.lesson.id}">📸 ${esc(t("shareCard"))}</button>` : ""}
    </div>`;
  }

  const shareRetoLink = (code) => shareReto(code);
  function shareReto(code) {
    const c = retoDecode(code);
    if (!c) return;
    const l = retoSrc(c.l);
    const url = SHARE_BASE + "?reto=" + code;
    const text = t("challengeMsg", { s: c.s, n: c.t ? `${c.n} (⏱️ ${fmtT(c.t)})` : c.n, title: l.title });
    count("reto/compartido", true);
    if (navigator.share) return navigator.share({ text, url }).catch(() => {});
    window.open("https://wa.me/?text=" + encodeURIComponent(text + "\n" + url), "_blank", "noopener");
  }

  function renderChallenge(c) {
    const l = retoSrc(c.l);
    app.innerHTML = `
      <div class="screen result">
        <div class="result-body">
          <div class="big-mascot">${ART.betizu("wow", 120)}</div>
          <div class="kicker">⚔️ Erronka!</div>
          <h1>${esc(c.m ? t("challengeFrom", { name: c.m }) : t("challengeAnon"))}</h1>
          <p class="muted">${esc(t("challengeText", { s: c.s, n: c.n, title: `${l.title} · ${l.es}` }))}</p>
          <p class="reto-score"><b>${c.s}</b>/${c.n}</p>
          ${c.t ? `<p class="reto-time">⏱️ ${fmtT(c.t)}</p>` : ""}
        </div>
        <div class="s-foot stack">
          <button class="btn primary big" data-act="reto-go">${esc(t("challengeGo"))}</button>
          ${isStandalone() ? "" : `<button class="btn ghost" data-act="reto-app">📲 ${esc(t("challengeInApp"))}</button>`}
          <button class="btn ghost" data-act="reto-no">${esc(t("pillLater"))}</button>
        </div>
      </div>`;
    app.querySelector(".s-foot .btn").focus();
  }

  /* En iPhone la app instalada no recibe enlaces ni comparte datos con el navegador:
     el reto se copia aquí y se pega dentro de la app (Perfil → Pegar un reto). */
  function retoToApp() {
    const c = pendingReto();
    if (!c) return;
    const code = SOCIAL && pendingRetoCode();
    if (code) {
      count("reto/a-la-app", true);
      return showSheet(`
      <div class="center">
        <div class="big-mascot">${ART.betizu("happy", 90)}</div>
        <p class="muted">${esc(t("retoInAppCode"))}</p>
        <p class="reto-score" dir="ltr" style="letter-spacing:.15em">${code}</p>
        <div class="stack"><button class="btn primary big" data-act="close-sheet">OK</button></div>
      </div>`);
    }
    const url = SHARE_BASE + "?reto=" + retoEncode(c);
    const done = () => showSheet(`
      <div class="center">
        <div class="big-mascot">${ART.betizu("happy", 90)}</div>
        <h2>${esc(t("challengeCopiedTitle"))}</h2>
        <p class="muted">${esc(t("challengeCopiedText"))}</p>
        <div class="stack"><button class="btn primary big" data-act="close-sheet">OK</button></div>
      </div>`);
    count("reto/a-la-app", true);
    try { navigator.clipboard.writeText(url).then(done, () => { prompt("", url); done(); }); } catch (e) { prompt("", url); done(); }
  }

  /** Pegar un reto dentro de la app: del portapapeles o, si no deja, a mano. */
  function retoPaste(text) {
    const m = /reto=([^&\s#]+)/.exec(text || "") || /(u\d+l\d+\.[12]\.\d+\.\d+\S*)/.exec(text || "");
    const code = m && decodeURIComponent(m[1]);
    if (code && retoDecode(code)) { try { sessionStorage.setItem(RETO_KEY, code); } catch (e) { /* */ } hideSheet(); return go(""); }
    showSheet(`
      <h2>📥 ${esc(t("retosOpen"))}</h2>
      ${text != null ? `<p class="small muted">${esc(t("challengeNone"))}</p>` : ""}
      <p class="small">${esc(t("challengePasteText"))}</p>
      <textarea id="retoIn" rows="3" style="width:100%" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
      <div class="stack"><button class="btn primary big" data-act="reto-paste-go">⚔️ ${esc(t("challengeGo"))}</button></div>`);
  }

  function startChallenge(c) {
    const src = retoSrc(c.l);
    const lesson = src && (src.lesson || { id: src.id, title: src.title, es: src.es });
    const ex = src && src.ex(c.p);
    if (!ex || !ex.length) { clearReto(); return go(""); }
    hideSheet();
    S = { kind: "reto", lesson, challenge: c, queue: ex, total: ex.length, solved: 0, hearts: heartsMax(), run: 0, part: 0, firstTry: 0, wrong: 0, ctrl: null, answered: false, t0: Date.now() };
    if (c.s != null) count("reto/empezado", true);
    setUrl("sesion");
    view = "sesion";
    renderSession();
  }

  /** Fin del reto: XP y racha (sin tocar el camino) y el marcador de los dos. */
  function finishChallenge(s) {
    const c = s.challenge;
    clearReto();
    let xp = 8 + (s.wrong === 0 ? 5 : 0);
    state.xp += xp;
    const day = dayStr();
    state.history[day] = (state.history[day] || 0) + xp;
    const bumped = bumpStreak();
    save(); persist(); sfx("done");
    count("reto/terminado", true);
    S = null;
    const secs = secsOf(s);
    if (c.s == null) {
      const mineCode = retoEncode({ l: c.l, p: c.p, s: s.firstTry, n: s.total, t: secs, m: state.name || "" });
      app.innerHTML = `
      <div class="screen result">
        <div class="result-body">
          <div class="big-mascot">${ART.betizu("wow", 120)}</div>
          <h1>${esc(t("retosDone"))}</h1>
          <p class="reto-score"><b>${s.firstTry}</b>/${s.total}</p>
          <p class="reto-time">⏱️ ${fmtT(secs)}</p>
          <div class="result-stats">
            <div class="rstat xp"><span>XP</span><b>${ICON.bolt}+${xp}</b></div>
            <div class="rstat streak"><span>${t("streak")}</span><b>${ICON.flame}${streakNow()}</b></div>
          </div>
        </div>
        <div class="s-foot stack">
          ${SOCIAL ? `<p class="small muted">${esc(t("retoCreateNote"))}</p>` : ""}
          <button class="btn primary big" data-reto-share="${esc(mineCode)}">⚔️ ${esc(t("retosSend"))}</button>
          <button class="btn ghost" data-go="extra">${t("continue")}</button>
        </div>
      </div>`;
      return;
    }
    // Gana quien más acierta a la primera; si empatan, quien tarda menos.
    const mine = s.firstTry / s.total, theirs = c.s / c.n;
    const byTime = mine === theirs && c.t && secs !== c.t;
    const res = mine > theirs || (byTime && secs < c.t) ? "challengeWin" : mine === theirs && !byTime ? "challengeTie" : "challengeLose";
    const back = retoEncode({ l: c.l, p: c.p, s: s.firstTry, n: s.total, t: secs, m: state.name || "" });
    app.innerHTML = `
      <div class="screen result">
        <div class="result-body">
          ${res === "challengeWin" ? `<div class="confetti" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>` : ""}
          <div class="big-mascot">${ART.betizu(res === "challengeLose" ? "sad" : "wow", 120)}</div>
          <h1>${esc(t(res))}</h1>
          <div class="reto-board">
            <div class="${res === "challengeWin" ? "win" : ""}"><span>${esc(state.name || t("challengeYou"))}</span><b>${s.firstTry}/${s.total}</b><small>⏱️ ${fmtT(secs)}</small></div>
            <div class="${res === "challengeLose" ? "win" : ""}"><span>${esc(c.m || t("challengeThem"))}</span><b>${c.s}/${c.n}</b>${c.t ? `<small>⏱️ ${fmtT(c.t)}</small>` : ""}</div>
          </div>
          ${byTime ? `<p class="small muted">${esc(t("challengeByTime"))}</p>` : ""}
          ${c.code && SOCIAL ? `<div class="reto-join"><p class="small muted">${esc(t("retoBoardNote"))}</p><button class="btn ghost" data-board-join="${c.code}|${s.firstTry}|${secs}">📋 ${esc(t("retoBoardJoin"))}</button></div>` : ""}
          <div class="result-stats">
            <div class="rstat xp"><span>XP</span><b>${ICON.bolt}+${xp}</b></div>
            <div class="rstat streak"><span>${t("streak")}</span><b>${ICON.flame}${streakNow()}</b></div>
          </div>
          ${bumped ? `<p class="streak-note">${streakNow() > 1 ? t("streakDays", { n: streakNow() }) : t("streakStart")} ${t("streakTomorrow")}</p>` : ""}
        </div>
        <div class="s-foot stack">
          <button class="btn primary big" data-reto-share="${esc(back)}"${c.code ? ` data-reto-code="${c.code}"` : ""}>⚔️ ${esc(t("challengeBack"))}</button>
          <button class="btn ghost" data-act="home">${t("continue")}</button>
        </div>
      </div>`;
  }

  /** Imagen 1080×1920 (historias de Instagram/WhatsApp) con la cima conseguida. */
  async function shareCard(lesson) {
    const W = 1080, H = 1920, cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    const g = cv.getContext("2d");
    const rtl = LANG_INFO[LANG] && LANG_INFO[LANG][1] === "rtl";
    g.fillStyle = "#2F7D4F"; g.fillRect(0, 0, W, H);
    // Montes al fondo.
    const hills = [["rgba(250,246,239,.10)", [0, 1500, 260, 1180, 470, 1380, 760, 1010, 1080, 1340]], ["rgba(250,246,239,.18)", [0, 1640, 300, 1420, 560, 1560, 840, 1330, 1080, 1520]]];
    for (const [col, p] of hills) { g.fillStyle = col; g.beginPath(); g.moveTo(0, H); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.lineTo(W, H); g.fill(); }
    const svg = ART.betizu("happy", 560).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ');
    const img = await new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); });
    g.drawImage(img, (W - 560) / 2, 330, 560, 560);
    g.textAlign = "center"; g.direction = rtl ? "rtl" : "ltr";
    const txt = (s, y, font, col) => { g.font = font; g.fillStyle = col; g.fillText(s, W / 2, y, W - 120); };
    const F = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
    txt("Danok", 200, `800 96px ${F}`, "#FAF6EF");
    txt("Euskara danontzat", 270, `700 44px ${F}`, "#F4C27A");
    const sm = lesson.summit;
    txt(`⛰️ ${UI.summit || "Gailurra!"}`, 1020, `800 64px ${F}`, "#F4C27A");
    if (sm) { txt(sm.name, 1130, `800 108px ${F}`, "#FAF6EF"); txt(`${String(sm.m).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} m · ${sm.where}`, 1210, `600 48px ${F}`, "#FAF6EF"); }
    txt(`⛰️ ${lessons.filter(isDone).length}/${lessons.length} · 🔥 ${streakNow()}`, 1330, `700 50px ${F}`, "#FAF6EF");
    txt(t("cardLine"), 1660, `800 58px ${F}`, "#FAF6EF");
    txt(location.host + location.pathname.replace(/\/$/, ""), 1740, `600 42px ${F}`, "rgba(250,246,239,.85)");
    const blob = await new Promise((ok) => cv.toBlob(ok, "image/png"));
    const file = new File([blob], "danok.png", { type: "image/png" });
    count("tarjeta/compartida", true);
    if (navigator.canShare && navigator.canShare({ files: [file] })) return navigator.share({ files: [file], text: t("cardLine") + " · " + location.origin + location.pathname }).catch(() => {});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "danok.png"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }

  /* ───────────────────────── Tipos de ejercicio ───────────────────────── */

  const RENDER = {
    /* Gramatika-txokoa: frase con hueco y dos formas para elegir. */
    gap(ex, body) {
      const { item } = ex;
      const [pre, post] = ex.gap.split("___");
      body.innerHTML = `
        ${S.kind !== "gram" ? `<p class="back-tag"><span class="badge">🧩 Gramatika-txokoa</span></p>` : ""}
        <h2 class="ex-title">${t("gramPick")}</h2>
        <div class="prompt-row gap-row" dir="ltr" lang="eu"><div class="prompt-word">${esc(pre)}<span class="gap-slot">＿＿</span>${esc(post)}</div></div>
        <p class="muted center">${esc(sh(item))}</p>
        <div class="options">
          ${ex.opts.map((o, i) => `
            <button class="opt" data-i="${i}" lang="eu" dir="ltr"><kbd>${i + 1}</kbd><span class="opt-text">${esc(o)}</span></button>`).join("")}
        </div>`;
      let sel = -1;
      const choose = (i) => {
        if (S.answered) return;
        sel = i;
        body.querySelectorAll(".opt").forEach((b, j) => b.classList.toggle("sel", j === i));
        body.querySelector(".gap-slot").textContent = ex.opts[i];
        sfx("tap");
        updateCheck();
      };
      body.querySelectorAll(".opt").forEach((b) => b.addEventListener("click", () => choose(+b.dataset.i)));
      return {
        ready: () => sel >= 0,
        key: (k) => { const n = parseInt(k, 10); if (n >= 1 && n <= ex.opts.length) choose(n - 1); },
        check: () => {
          const ok = ex.opts[sel] === ex.a;
          const btns = body.querySelectorAll(".opt");
          btns[ex.opts.indexOf(ex.a)].classList.add("right");
          if (!ok) btns[sel].classList.add("wrong");
          return { ok, correct: ex.eu, meaning: sh(item), say: ex.eu };
        }
      };
    },

    mc(ex, body) {
      const { item, dir } = ex;
      const optLang = dir === "eu2es" ? "es" : "eu";
      const title = ex.card ? t(ex.card.q) : dir === "eu2es" ? t("whatMeans") : t("howSay", { x: esc(sh(item)) });
      const prompt = ex.card ? `<div class="sign-stage">${ex.card.html}${speakerBtn(item.eu[0], "round")}</div>` : dir === "eu2es"
        ? `<div class="prompt-row">${speakerBtn(item.eu[0], "round")}<div class="prompt-word">${hinted(item.eu[0])}</div></div>
           ${ex.isNew ? `<p class="new-tip"><span class="badge">${t("newWord")}</span> ${t("tapWord")}</p>` : ""}`
        : (item.hint ? `<p class="muted center">${esc(item.hint)}</p>` : "");
      body.innerHTML = `
        <h2 class="ex-title">${title}</h2>
        ${prompt}
        <div class="options">
          ${ex.options.map((o, i) => `
            <button class="opt" data-i="${i}">
              <kbd>${i + 1}</kbd>
              <span class="opt-text">${esc(optLang === "es" ? sh(o) : textOf(o, optLang))}${optLang === "es" && o.hint ? `<small>${esc(o.hint)}</small>` : ""}</span>
            </button>`).join("")}
        </div>`;
      let sel = -1;
      const choose = (i) => {
        if (S.answered) return;
        sel = i;
        body.querySelectorAll(".opt").forEach((b, j) => b.classList.toggle("sel", j === i));
        if (optLang === "eu") speak(ex.options[i].eu[0]);
        sfx("tap");
        updateCheck();
      };
      body.querySelectorAll(".opt").forEach((b) => b.addEventListener("click", () => choose(+b.dataset.i)));
      if (dir === "eu2es" && state.autoplay && canSpeak(item.eu[0])) { const s = S; setTimeout(() => { if (S === s && S.queue[0] === ex) speak(item.eu[0]); }, 250); }
      return {
        ready: () => sel >= 0,
        key: (k) => { const n = parseInt(k, 10); if (n >= 1 && n <= ex.options.length) choose(n - 1); },
        check: () => {
          const ok = ex.options[sel] === item;
          const btns = body.querySelectorAll(".opt");
          btns[ex.options.indexOf(item)].classList.add("right");
          if (!ok) btns[sel].classList.add("wrong");
          return { ok, correct: optLang === "es" ? sh(item) : textOf(item, optLang), meaning: dir === "es2eu" ? "" : `${item.eu[0]} = ${sh(item)}`, say: item.eu[0] };
        }
      };
    },

    build(ex, body, listen = false) {
      const { item, dir } = ex;
      const fromText = dir === "es2eu" ? sh(item) : item.eu[0];
      const head = listen
        ? `<h2 class="ex-title">${t("listenBuild")}</h2>
           <div class="listen-row">
             <button class="speaker xl" data-say="${esc(item.eu[0])}" aria-label="${t("listen")}">${ICON.speaker}</button>
             <button class="speaker slow" data-say-slow="${esc(item.eu[0])}" aria-label="${t("listenSlow")}">${ICON.turtle}</button>
           </div>
           <button class="link-btn" data-act="cant-listen">${t("cantListen")}</button>`
        : `<h2 class="ex-title">${ex.hint ? t(ex.letters ? "hintLetters" : "hintWords") : dir === "es2eu" ? t("toBasque") : t("toSource")}</h2>
           <div class="prompt-row">
             ${dir === "eu2es" ? speakerBtn(item.eu[0], "round") : ""}
             <div class="bubble">${dir === "eu2es" ? hinted(fromText) : esc(fromText)}</div>
           </div>`;
      body.innerHTML = `${head}
        <div class="answer-area" id="ans" aria-label="${t("yourAnswer")}"></div>
        <div class="bank" id="bank">
          ${ex.tiles.map((t) => `<button class="tile" data-id="${t.id}">${esc(t.text)}</button>`).join("")}
        </div>`;
      const ans = body.querySelector("#ans");
      const chosen = [];
      const draw = () => {
        ans.innerHTML = chosen.map((id) => `<button class="tile in" data-id="${id}">${esc(ex.tiles[id].text)}</button>`).join("");
        body.querySelectorAll("#bank .tile").forEach((b) => b.classList.toggle("used", chosen.includes(+b.dataset.id)));
        updateCheck();
      };
      body.querySelector("#bank").addEventListener("click", (e) => {
        const b = e.target.closest(".tile");
        if (!b || S.answered || b.classList.contains("used")) return;
        chosen.push(+b.dataset.id); sfx("tap"); draw();
      });
      ans.addEventListener("click", (e) => {
        const b = e.target.closest(".tile");
        if (!b || S.answered) return;
        chosen.splice(chosen.indexOf(+b.dataset.id), 1); draw();
      });
      const cant = body.querySelector("[data-act=cant-listen]");
      if (cant) cant.addEventListener("click", () => {
        // Se guarda el ejercicio de escucha para poder volver a él («Ya puedo escuchar»).
        S.queue[0] = Object.assign(buildEx(item, "es2eu", items.filter((i) => i.lesson.index <= item.lesson.index + 1)), { failed: ex.failed, listenBack: ex });
        renderSession();
      });
      if ((listen || (dir === "eu2es" && state.autoplay)) && canSpeak(item.eu[0])) { const s = S; setTimeout(() => { if (S === s && S.queue[0] === ex) speak(item.eu[0]); }, 300); }
      return {
        ready: () => chosen.length > 0,
        key: (k) => {
          if (k === "Backspace" && chosen.length) { chosen.pop(); draw(); }
        },
        check: () => {
          const text = chosen.map((id) => ex.tiles[id].text).join(ex.letters ? "" : " ");
          // Traducir al euskera acepta otros órdenes correctos; escuchar y formar la frase, no.
          const more = dir === "es2eu" && !listen && !ex.letters ? ordersOf(item) : [];
          const r = judge(text, [...ex.answers, ...more], dir === "eu2es" ? "es" : "eu");
          if (r.idx >= ex.answers.length) r.reordered = true;
          const ok = r.ok && !r.typo;
          return {
            ok, other: r.other, idx: r.reordered ? 0 : r.idx, reordered: r.reordered, correct: ex.answers[0], alts: dir === "es2eu" && !listen,
            meaning: dir === "es2eu" ? (listen ? sh(item) : "") : "",
            say: item.eu[0]
          };
        }
      };
    },

    listen(ex, body) { return RENDER.build(ex, body, true); },

    type(ex, body) {
      const { item } = ex;
      body.innerHTML = `
        <h2 class="ex-title">${t("writeBasque")}</h2>
        <div class="prompt-row"><div class="bubble">${esc(sh(item))}${item.hint ? ` <small>(${esc(item.hint)})</small>` : ""}</div></div>
        <textarea class="type-in autofocus" rows="2" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="eu" placeholder="${t("writeHere")}"></textarea>
        <button class="link-btn" data-act="type-hint">${t("tooHard")}</button>`;
      const ta = body.querySelector("textarea");
      ta.addEventListener("input", updateCheck);
      ta.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); onCheck(); } });
      return {
        ready: () => ta.value.trim().length > 0,
        check: () => {
          ta.disabled = true;
          const r = judge(ta.value, [...ex.answers, ...ordersOf(item)], "eu");
          const re = r.idx >= ex.answers.length;
          return { ok: r.ok, typo: r.typo && !re, other: r.other, idx: re ? 0 : r.idx, reordered: re, correct: ex.answers[r.typo && !re ? r.idx : 0], say: item.eu[0], alts: true };
        }
      };
    },

    dict(ex, body) {
      const { item } = ex;
      body.innerHTML = `
        <h2 class="ex-title">${t("dictTitle")}</h2>
        <div class="listen-row">
          <button class="speaker xl" data-say="${esc(item.eu[0])}" aria-label="${t("listen")}">${ICON.speaker}</button>
          <button class="speaker slow" data-say-slow="${esc(item.eu[0])}" aria-label="${t("listenSlow")}">${ICON.turtle}</button>
        </div>
        ${/\?\s*$/.test(item.eu[0]) ? `<p class="dict-mark">❓ ${esc(t("dictQ"))}</p>` : /!\s*$/.test(item.eu[0]) ? `<p class="dict-mark">❗ ${esc(t("dictExcl"))}</p>` : ""}
        <textarea class="type-in autofocus" rows="2" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="eu" placeholder="${t("dictHere")}"></textarea>
        <button class="link-btn" data-act="type-hint">${t("tooHard")}</button>
        <button class="link-btn" data-act="cant-listen">${t("cantListen")}</button>`;
      const ta = body.querySelector("textarea");
      ta.addEventListener("input", updateCheck);
      ta.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); onCheck(); } });
      body.querySelector("[data-act=cant-listen]").addEventListener("click", () => {
        S.queue[0] = Object.assign(typeEx(item), { failed: ex.failed, listenBack: ex });
        renderSession();
      });
      { const s = S; setTimeout(() => { if (S === s && S.queue[0] === ex) speak(item.eu[0]); }, 300); }
      return {
        ready: () => ta.value.trim().length > 0,
        check: () => {
          ta.disabled = true;
          const r = judge(ta.value, ex.answers, "eu");
          return { ok: r.ok, typo: r.typo, other: r.other, correct: ex.answers[0], meaning: sh(item), say: item.eu[0] };
        }
      };
    },

    match(ex, body) {
      const left = shuffle(ex.pairs), right = shuffle(ex.pairs);
      body.innerHTML = `
        <h2 class="ex-title">${t("matchWords")}</h2>
        <div class="match">
          <div class="col">${left.map((p, i) => `<button class="tile m" data-side="l" data-i="${i}">${esc(p.eu[0])}</button>`).join("")}</div>
          <div class="col">${right.map((p, i) => `<button class="tile m" data-side="r" data-i="${i}">${esc(sh(p))}${p.hint ? `<small>${esc(p.hint)}</small>` : ""}</button>`).join("")}</div>
        </div>`;
      let selL = null, selR = null, matched = 0, errors = 0;
      const btn = (side, i) => body.querySelector(`[data-side="${side}"][data-i="${i}"]`);
      body.querySelector(".match").addEventListener("click", (e) => {
        const b = e.target.closest(".tile");
        if (!b || b.classList.contains("done") || S.answered) return;
        const i = +b.dataset.i;
        if (b.dataset.side === "l") {
          selL = i; speak(left[i].eu[0]);
          body.querySelectorAll('[data-side="l"]').forEach((x) => x.classList.toggle("sel", x === b));
        } else {
          selR = i;
          body.querySelectorAll('[data-side="r"]').forEach((x) => x.classList.toggle("sel", x === b));
        }
        if (selL === null || selR === null) return;
        const L = btn("l", selL), R = btn("r", selR);
        if (left[selL] === right[selR]) {
          sfx("tap");
          [L, R].forEach((x) => { x.classList.remove("sel"); x.classList.add("done"); });
          matched++;
          if (matched === ex.pairs.length) { const s = S; setTimeout(() => { if (S === s && !s.answered) settle({ ok: true }); }, 250); }
        } else {
          errors++;
          sfx("bad");
          [L, R].forEach((x) => { x.classList.remove("sel"); x.classList.add("wrong"); setTimeout(() => x.classList.remove("wrong"), 450); });
          if (left[selL].key) state.mistakes[left[selL].key] = (state.mistakes[left[selL].key] || 0) + 1;
        }
        selL = selR = null;
      });
      return { ready: () => false, hideCheck: true, check: () => ({ ok: true }) };
    }
  };

  /* ───────────────────────── Copia del progreso ───────────────────────── */

  const backupCode = () => "DANOK1:" + btoa(unescape(encodeURIComponent(JSON.stringify(state))));

  function parseBackup(text) {
    const t = String(text || "").trim();
    if (!t) return null;
    try {
      const json = t.startsWith("DANOK1:") ? decodeURIComponent(escape(atob(t.slice(7).replace(/\s+/g, "")))) : t;
      const data = JSON.parse(json);
      return data && typeof data === "object" && data.done && typeof data.done === "object" ? data : null;
    } catch (e) { return null; }
  }

  /* ───────────────────────── Perfiles ───────────────────────── */

  function profileInfo(id) {
    if (id === PROFILES.active) return { id, name: state.name || "", xp: state.xp, active: true };
    try { const r = JSON.parse(localStorage.getItem(storeOf(id)) || "{}") || {}; return { id, name: cleanName(r.name), xp: Math.max(0, Math.floor(+r.xp) || 0) }; }
    catch (e) { return { id, name: "", xp: 0 }; }
  }
  function profilesSheet() {
    const list = PROFILES.ids.map(profileInfo);
    showSheet(`
      <h2>${t("profiles")}</h2>
      <p class="small muted">${t("profilesText")}</p>
      <div class="profile-list">
        ${list.map((p, i) => `
          <div class="profile-row ${p.active ? "on" : ""}">
            <button class="profile-pick" data-profile="${p.id}" ${p.active ? 'aria-current="true"' : ""}>
              <span class="avatar">${esc((p.name || String(i + 1)).slice(0, 1).toUpperCase())}</span>
              <span class="pname"><b>${esc(p.name || t("profileN", { n: i + 1 }))}</b><small>${ICON.bolt} ${p.xp} XP${p.active ? " · " + t("profileActive") : ""}</small></span>
            </button>
            ${p.active ? "" : `<button class="icon-btn" data-delprofile="${p.id}" aria-label="${esc(t("profileDelete"))}">×</button>`}
          </div>`).join("")}
      </div>
      <div class="stack"><button class="btn primary big" data-act="new-profile">＋ ${t("profileNew")}</button></div>`);
  }
  function switchProfile(id) {
    if (!PROFILES.ids.includes(id)) return;
    save();
    PROFILES.active = id; writeProfiles();
    try { window.name = ""; } catch (e) { /* */ }
    location.hash = ""; location.reload();
  }
  function newProfile() {
    let id; do { id = Math.random().toString(36).slice(2, 8); } while (PROFILES.ids.includes(id));
    PROFILES.ids.push(id); writeProfiles();
    switchProfile(id);
  }
  function deleteProfileSheet(id) {
    const p = profileInfo(id);
    showSheet(`
      <div class="center">
        <h2>${t("profileDeleteTitle", { name: esc(p.name || t("profileN", { n: PROFILES.ids.indexOf(id) + 1 })) })}</h2>
        <p class="muted">${t("profileDeleteText")}</p>
        <div class="stack">
          <button class="btn ghost" data-act="profiles">${t("cancel")}</button>
          <button class="btn primary big danger-fill" data-delyes="${id}">${t("profileDelete")}</button>
        </div>
      </div>`, { modal: true });
  }

  function backupSheet() {
    showSheet(`
      <h2>${t("backup")}</h2>
      <p class="muted small">${t("backupText")}</p>
      <textarea id="code" class="code" readonly rows="5">${esc(backupCode())}</textarea>
      <div class="stack">
        <button class="btn primary big" data-act="copy-code">${t("copyCode")}</button>
        <button class="btn ghost" data-act="download-code">${t("download")}</button>
      </div>`);
  }

  function downloadBackup() {
    try {
      const blob = new Blob([JSON.stringify(state, null, 1)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `danok-progreso-${dayStr()}.json`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    } catch (e) { toast(t("downloadFail")); }
  }

  function restoreSheet() {
    showSheet(`
      <h2>${t("restore")}</h2>
      <p class="muted small">${t("restoreText")}</p>
      <textarea id="code" class="code" rows="5" placeholder="DANOK1:…" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
      <label class="btn ghost file-btn">${t("chooseFile")}<input type="file" id="code-file" accept=".json,application/json,text/plain" hidden></label>
      <button class="btn primary big" data-act="restore-yes">${t("restoreBtn")}</button>`);
    document.getElementById("code-file").addEventListener("change", (e) => {
      const f = e.target.files && e.target.files[0];
      if (f) f.text().then((t) => { document.getElementById("code").value = t; restoreFrom(t); });
    });
  }

  function restoreFrom(text) {
    const data = parseBackup(text);
    if (!data) return toast(t("badCode"));
    const next = migrate(data);
    for (const k of Object.keys(state)) delete state[k];
    Object.assign(state, next, { seenLessons: lessons.length });
    save();
    persist();
    hideSheet();
    toast(t("restored", { n: lessons.filter(isDone).length }));
    go("");
  }

  /* ───────────────────────── Copia en la nube (BETA) ─────────────────────────
     Sin cuentas: un código de 20 caracteres (100 bits) del que salen, en el propio
     móvil, el token para el servidor y la clave AES con la que se cifra el progreso.
     El servidor (server/worker.mjs) solo guarda bytes cifrados. El móvil sigue siendo
     la fuente de verdad: sin red, todo funciona igual; al volver, se mezcla y se sube. */

  const CLOUD_DEFAULT = "https://danok-cloud.danok.workers.dev"; // server/ (cuenta de Cloudflare de Danok)
  // «Continuar con Google»: cliente web del proyecto «Danok» en Google Cloud (es público).
  const GOOGLE_CLIENT_ID = "905663861990-4d1b1390orgkgg84871371cbcdfsiv6h.apps.googleusercontent.com";
  /* En la app nativa Google no deja iniciar sesión dentro de la vista web: se usa el inicio de sesión
     del propio móvil (plugin @capgo/capacitor-social-login). Android usa el cliente web de arriba (más un
     cliente «Android» en Google Cloud con el paquete y la huella SHA-1 de la firma). iPhone necesita su
     propio cliente «iOS» (aquí, en GOOGLE_CLIENT_ID del Worker y como URL scheme en Info.plist). */
  const GOOGLE_IOS_CLIENT_ID = "905663861990-6gk8uu0pq3heckrv2llan9s8hfincbll.apps.googleusercontent.com"; // cliente «Danok iOS»
  const NATIVE_OS = NATIVE ? ((window.Capacitor.getPlatform && window.Capacitor.getPlatform()) || "") : "";
  const GOOGLE_NATIVE = NATIVE && !!((window.Capacitor.Plugins || {}).SocialLogin) && (NATIVE_OS === "android" || (NATIVE_OS === "ios" && !!GOOGLE_IOS_CLIENT_ID));
  const GOOGLE_OK = !NATIVE || GOOGLE_NATIVE;
  const CLOUD_URL = (() => {
    let u = CLOUD_DEFAULT;
    try { if (BETA) u = localStorage.getItem("danok-dev:cloud-url") || u; } catch (e) { /* */ }
    return /^https?:\/\/[\w.-]+(:\d+)?\/?$/.test(u) ? u.replace(/\/$/, "") : "";
  })();
  const CLOUD_OK = !!CLOUD_URL && !SINGLE && !!(window.crypto && crypto.subtle);
  const CLOUD_KEY = `${STORE}:cloud`;
  let cloud = (() => { try { const c = JSON.parse(localStorage.getItem(CLOUD_KEY) || "null"); return c && typeof c.code === "string" ? c : null; } catch (e) { return null; } })();
  let cloudKeys = null, cloudTimer = 0, cloudChain = Promise.resolve();
  const cloudStore = () => { try { if (cloud) localStorage.setItem(CLOUD_KEY, JSON.stringify(cloud)); else localStorage.removeItem(CLOUD_KEY); } catch (e) { /* */ } };

  const B32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ"; // sin I, L, O, U: no se confunden al copiarlo a mano
  const groupCode = (s) => s.replace(/(.{4})(?!$)/g, "$1-");
  const newCloudCode = () => groupCode([...crypto.getRandomValues(new Uint8Array(20))].map((x) => B32[x & 31]).join(""));
  function cleanCloudCode(text) {
    const s = String(text || "").toUpperCase().replace(/O/g, "0").replace(/[IL]/g, "1").replace(/[^0-9A-Z]/g, "");
    return s.length === 20 && [...s].every((c) => B32.includes(c)) ? groupCode(s) : null;
  }
  async function cloudKeysFor(code) {
    const enc = new TextEncoder();
    const base = await crypto.subtle.importKey("raw", enc.encode(code.replace(/-/g, "")), "HKDF", false, ["deriveBits", "deriveKey"]);
    const p = (info) => ({ name: "HKDF", hash: "SHA-256", salt: enc.encode("danok-cloud-v1"), info: enc.encode(info) });
    const bits = new Uint8Array(await crypto.subtle.deriveBits(p("auth"), base, 256));
    const token = btoa(String.fromCharCode(...bits)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    const key = await crypto.subtle.deriveKey(p("enc"), base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
    return { token, key };
  }
  const pipeBytes = (bytes, stream) => new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer().then((b) => new Uint8Array(b));
  /** Caja: [versión 1, comprimido 0/1, iv (12), AES-GCM(JSON, gzip si se puede)]. */
  async function sealBox(obj, key) {
    let data = new TextEncoder().encode(JSON.stringify(obj)), z = 0;
    if (typeof CompressionStream === "function") { try { data = await pipeBytes(data, new CompressionStream("gzip")); z = 1; } catch (e) { /* sin comprimir */ } }
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: new Uint8Array([1, z]) }, key, data));
    const out = new Uint8Array(14 + ct.length);
    out.set([1, z]); out.set(iv, 2); out.set(ct, 14);
    return out;
  }
  async function openBox(bytes, key) {
    if (bytes.length < 30 || bytes[0] !== 1) throw new Error("box");
    const z = bytes[1];
    let data = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes.slice(2, 14), additionalData: new Uint8Array([1, z]) }, key, bytes.slice(14)));
    if (z) data = await pipeBytes(data, new DecompressionStream("gzip"));
    return JSON.parse(new TextDecoder().decode(data));
  }
  async function cloudFetch(method, body, rev) {
    if (!cloudKeys) cloudKeys = await cloudKeysFor(cloud.code);
    const headers = { Authorization: "Bearer " + cloudKeys.token };
    if (method === "PUT") { headers["If-Match"] = String(rev); headers["Content-Type"] = "application/octet-stream"; }
    return fetch(CLOUD_URL + "/v1/box", { method, headers, body, cache: "no-store", credentials: "omit", keepalive: !!body && body.length < 60000 });
  }
  /** Lee la copia de la nube: { s: progreso, rev } o null si no existe. */
  async function cloudGet() {
    const r = await cloudFetch("GET");
    if (r.status === 404) return null;
    if (r.status !== 200) throw new Error("http " + r.status);
    const box = await openBox(new Uint8Array(await r.arrayBuffer()), cloudKeys.key);
    return { s: migrate(box && box.s), rev: +r.headers.get("X-Rev") || 0 };
  }

  /** Junta dos progresos sin perder nada: lo hecho en cualquiera de los dos cuenta.
      Los ajustes (sonido, nivel, idioma…) son de cada dispositivo: mandan los de a. */
  function mergeProgress(a, b) {
    if (!Object.keys(a.done).length && !a.xp) return Object.assign({}, b, { lang: a.lang || b.lang, seenLessons: Math.max(a.seenLessons, b.seenLessons) });
    const s = JSON.parse(JSON.stringify(a));
    for (const [k, d] of Object.entries(b.done)) {
      const o = s.done[k];
      s.done[k] = o ? { count: Math.max(o.count, d.count), best: Math.max(o.best, d.best), last: [o.last, d.last].filter(Boolean).sort().pop() } : d;
    }
    for (const [k, n] of Object.entries(b.mistakes)) s.mistakes[k] = Math.max(s.mistakes[k] || 0, n);
    for (const [k, n] of Object.entries(b.history)) s.history[k] = Math.max(s.history[k] || 0, n);
    for (const [k, d] of Object.entries(b.seen)) if (!s.seen[k] || d > s.seen[k]) s.seen[k] = d;
    for (const k of Object.keys(b.recapSeen)) s.recapSeen[k] = true;
    for (const [k, v] of Object.entries(b.srs)) { const o = s.srs[k]; if (!o || v.due > o.due || (v.due === o.due && v.b > o.b)) s.srs[k] = v; }
    // Media lección (primera píldora hecha): se olvida si el otro lado ya la terminó más veces.
    const count = (x, k) => (x.done[k] || {}).count || 0;
    for (const k of Object.keys(b.part)) if (count(a, k) <= count(b, k)) s.part[k] = 1;
    for (const k of Object.keys(a.part)) if (!b.part[k] && count(b, k) > count(a, k)) delete s.part[k];
    s.xp = Math.max(a.xp, b.xp);
    if ((b.lastDay || "") > (a.lastDay || "")) { s.lastDay = b.lastDay; s.streak = b.streak; }
    else if (b.lastDay === a.lastDay) s.streak = Math.max(a.streak, b.streak);
    if (b.week && (!a.week || b.week.w > a.week.w)) s.week = b.week;
    else if (b.week && a.week && b.week.w === a.week.w) s.week = { w: a.week.w, l: Math.max(a.week.l, b.week.l), r: Math.max(a.week.r, b.week.r), done: a.week.done || b.week.done };
    s.seenLessons = Math.max(a.seenLessons, b.seenLessons);
    if (b.openTo && lessonIdx(b.openTo) > lessonIdx(a.openTo)) s.openTo = b.openTo;
    if (!s.name && b.name) s.name = b.name;
    return s;
  }
  /** Pone en marcha un progreso mezclado; si cambió algo y no hay lección abierta, se repinta. */
  function applyProgress(next) {
    const before = JSON.stringify(state);
    for (const k of Object.keys(state)) delete state[k];
    Object.assign(state, next);
    if (JSON.stringify(state) === before) return false;
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* */ }
    if (!S && !document.querySelector(".sheet-wrap")) route();
    return true;
  }
  const quickHash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36) + "." + s.length; };

  /** Una sincronización: (leer y mezclar) y subir. Si otro dispositivo subió antes (409), se repite. */
  async function cloudRun(pull) {
    if (!cloud || !CLOUD_OK) return;
    if (!cloudKeys) cloudKeys = await cloudKeysFor(cloud.code);
    for (let attempt = 0; attempt < 3; attempt++) {
      let rev = cloud.rev || 0;
      if (pull || attempt) {
        const remote = await cloudGet();
        if (!remote && rev) { cloud = null; cloudKeys = null; cloudStore(); toast(t("cloudGone")); if (view.startsWith("perfil") && !S) route(); return; }
        if (remote) { rev = remote.rev; applyProgress(mergeProgress(state, remote.s)); }
        else rev = 0;
      }
      const h = quickHash(JSON.stringify(state));
      if (h === cloud.hash && rev === cloud.rev) { cloud.at = Date.now(); cloud.err = 0; cloudStore(); return; }
      const put = await cloudFetch("PUT", await sealBox({ s: state, at: Date.now() }, cloudKeys.key), rev);
      if (put.ok) { Object.assign(cloud, { rev: +put.headers.get("X-Rev") || rev + 1, hash: h, at: Date.now(), err: 0 }); cloudStore(); return; }
      if (put.status !== 409) throw new Error("http " + put.status);
    }
    throw new Error("conflict");
  }
  /** Las sincronizaciones van de una en una. Devuelve true si fue bien. */
  function cloudSync(pull) {
    clearTimeout(cloudTimer); cloudTimer = 0;
    const run = cloudChain.then(() => cloudRun(pull)).then(() => true, () => { if (cloud) { cloud.err = Date.now(); cloudStore(); } return false; });
    cloudChain = run;
    return run;
  }
  /** Tras guardar: sube al rato (agrupa los guardados de una lección). Al salir de la app, en seguida. */
  function cloudSoon() {
    try { if (!cloud || !CLOUD_OK) return; clearTimeout(cloudTimer); cloudTimer = setTimeout(() => cloudSync(false), 8000); } catch (e) { /* aún arrancando */ }
  }
  if (CLOUD_OK) {
    document.addEventListener("visibilitychange", () => {
      if (!cloud) return;
      if (document.visibilityState === "hidden") { if (cloudTimer) cloudSync(false); }
      else if (Date.now() - (cloud.at || 0) > 5 * 60e3) cloudSync(true);
    });
    window.addEventListener("online", () => { if (cloud) cloudSync(true); });
  }

  const ago = (ms) => {
    const min = Math.round((Date.now() - ms) / 60e3);
    let rtf; try { rtf = new Intl.RelativeTimeFormat(LANG, { numeric: "auto" }); } catch (e) { return ""; }
    if (min < 1) return rtf.format(0, "second");
    if (min < 60) return rtf.format(-min, "minute");
    if (min < 48 * 60) return rtf.format(-Math.round(min / 60), "hour");
    return rtf.format(-Math.round(min / 1440), "day");
  };
  function cloudCard() {
    if (!CLOUD_OK) return "";
    const status = (!cloud ? "" : cloud.err && cloud.err > (cloud.at || 0) ? t("cloudErr") : cloud.at ? t("cloudStatus", { when: ago(cloud.at) }) : t("cloudPending")) + (cloud && cloud.g ? " · " + t("cloudGoogleOn") : "");
    return `
      <div class="card cloud-card">
        <h3>☁️ ${t("cloud")}</h3>
        ${cloud ? `
          <p class="small muted" data-cloud-status>${esc(status)}</p>
          <div class="stack">
            <button class="btn ghost" data-act="cloud-sync">${t("cloudSyncNow")}</button>
            ${cloud.g || !GOOGLE_OK ? "" : `<button class="btn ghost google-btn" data-act="cloud-google">${ICON_G}${t("cloudGoogleLink")}</button>`}
            <button class="btn ghost" data-act="cloud-code">${t("cloudShow")}</button>
            <button class="btn danger-ghost" data-act="cloud-off">${t("cloudOff")}</button>
          </div>` : `
          <p class="small muted">${t("cloudText")}</p>
          <div class="stack">
            ${GOOGLE_OK ? `<button class="btn primary google-btn" data-act="cloud-google">${ICON_G}${t("cloudGoogle")}</button>` : ""}
            <button class="btn ${GOOGLE_OK ? "ghost" : "primary"}" data-act="cloud-on">${t("cloudOn")}</button>
            <button class="btn ghost" data-act="cloud-link">${t("cloudHave")}</button>
          </div>`}
      </div>`;
  }
  /* ───────────── Recordatorio diario (avisos del navegador) ─────────────
     Uno por dispositivo (el navegador da un solo canal de avisos), no por perfil. El servidor
     solo guarda la dirección de avisos, la hora, la zona horaria y el último día que se practicó;
     manda un aviso vacío y el texto lo pone el service worker (sw.js) con lo guardado aquí. */
  const VAPID_PUBLIC = "BBvKhYs9lXdkNQ1byd81xHvMTCnVZKSjl-R0s_OH_OE4jbcoqpIko_2hNbGnYrWMjsZgTMs2_UWSpaFQ3hu8u34";
  const PUSH_KEY = "danok-dev:push";
  // En la app nativa el Web Push no funciona (irá con notificaciones del propio móvil).
  const PUSH_OK = !!CLOUD_URL && !SINGLE && !NATIVE && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
  let push = (() => { try { return JSON.parse(localStorage.getItem(PUSH_KEY) || "null"); } catch (e) { return null; } })();
  const pushStore = () => { try { push ? localStorage.setItem(PUSH_KEY, JSON.stringify(push)) : localStorage.removeItem(PUSH_KEY); } catch (e) { /* */ } };
  const tzName = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; } catch (e) { return "UTC"; } };
  const fromHhmm = (v) => { const m = /^(\d{1,2}):(\d{2})/.exec(v || ""); return m && +m[1] < 24 && +m[2] < 60 ? +m[1] * 60 + +m[2] : 19 * 60; };
  const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  const fromB64u = (x) => Uint8Array.from(atob(x.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((x.length + 3) % 4)), (c) => c.charCodeAt(0));
  async function pushText() {
    try {
      const c = await caches.open("danok-dev:push");
      await c.put(new URL("push-text", document.baseURI).href, new Response(JSON.stringify({ title: "Danok", bodies: t("pushBodies").split("|") }), { headers: { "Content-Type": "application/json" } }));
    } catch (e) { /* */ }
  }
  async function pushPost(sub) {
    const r = await fetch(CLOUD_URL + "/v1/push", {
      method: "POST", headers: { "Content-Type": "application/json" }, cache: "no-store", credentials: "omit", keepalive: true,
      body: JSON.stringify({ endpoint: sub.endpoint, time: push.time, tz: tzName(), ...(state.lastDay ? { done: state.lastDay } : {}) })
    });
    if (!r.ok) throw new Error("http " + r.status);
    push.at = dayStr(); pushStore();
  }
  async function pushOn(time) {
    if (isIos && !isStandalone()) return toast(t("pushInstall"));
    let perm = Notification.permission;
    if (perm === "default") { try { perm = await Notification.requestPermission(); } catch (e) { perm = "denied"; } }
    if (perm !== "granted") { toast(t("pushDenied")); return view.startsWith("perfil") && renderProfile(); }
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = (await reg.pushManager.getSubscription()) || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: fromB64u(VAPID_PUBLIC) });
      push = { time, at: "" };
      await pushText();
      await pushPost(sub);
      toast(t("pushIsOn", { time: hhmm(time) }));
    } catch (e) { push = null; pushStore(); toast(t("pushFail")); }
    if (view.startsWith("perfil")) renderProfile();
  }
  async function pushOff() {
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      if (sub) {
        fetch(CLOUD_URL + "/v1/push", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ endpoint: sub.endpoint }), credentials: "omit", keepalive: true }).catch(() => {});
        await sub.unsubscribe();
      }
    } catch (e) { /* */ }
    push = null; pushStore();
    if (view.startsWith("perfil")) renderProfile();
  }
  /** Al abrir (una vez al día) y al practicar: avisa al servidor de que hoy ya se practicó. */
  async function pushRefresh(force) {
    if (!PUSH_OK || !push || (!force && push.at === dayStr())) return;
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      if (!sub || Notification.permission !== "granted") { push = null; pushStore(); return; }
      await pushText();
      await pushPost(sub);
    } catch (e) { /* sin red: ya se mandará */ }
  }
  function pushCard() {
    if (!PUSH_OK) return "";
    const cur = push ? push.time : 19 * 60;
    const blocked = Notification.permission === "denied";
    const needInstall = isIos && !isStandalone();
    return `
      <div class="card push-card">
        <h3>🔔 ${t("pushTitle")}</h3>
        <p class="small muted">${push ? t("pushIsOn", { time: hhmm(push.time) }) : blocked ? t("pushDenied") : needInstall ? t("pushInstall") : t("pushText")}</p>
        <label class="push-time"><span>${t("pushAt")}</span>
          <input type="time" step="60" required data-push-time value="${hhmm(cur)}"></label>
        <div class="stack">${push
          ? `<button class="btn danger-ghost" data-act="push-off">${t("pushOff")}</button>`
          : `<button class="btn primary" data-act="push-on"${blocked || needInstall ? " disabled" : ""}>🔔 ${t("pushOn")}</button>`}</div>
      </div>`;
  }
  function cloudCodeSheet(fresh) {
    showSheet(`
      <h2>${t(fresh ? "cloudReady" : "cloudCodeTitle")}</h2>
      <p class="muted small">${t("cloudCodeText")}</p>
      <textarea id="code" class="code cloud-code" readonly rows="1" autocomplete="off" spellcheck="false">${esc(cloud.code)}</textarea>
      <div class="stack"><button class="btn primary big" data-act="copy-code">${t("copyCode")}</button></div>`);
  }
  function cloudLinkSheet() {
    showSheet(`
      <h2>${t("cloudHave")}</h2>
      <p class="muted small">${t("cloudLinkText")}</p>
      <input id="cloud-code" class="code cloud-code" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="40">
      <button class="btn primary big" data-act="cloud-link-yes">${t("cloudLinkBtn")}</button>`);
  }
  function cloudOffSheet() {
    showSheet(`
      <div class="center">
        <h2>${t("cloudOffTitle")}</h2>
        <p class="muted">${t("cloudOffText")}</p>
        <div class="stack">
          <button class="btn ghost" data-act="close-sheet">${t("cancel")}</button>
          <button class="btn ghost" data-act="cloud-off-local">${t("cloudOffLocal")}</button>
          <button class="btn primary big danger-fill" data-act="cloud-off-delete">${t("cloudOffDelete")}</button>
        </div>
      </div>`, { modal: true });
  }
  const busy = (btn, on) => { if (btn) { btn.disabled = on; btn.classList.toggle("busy", on); } };
  async function cloudEnable(btn) {
    busy(btn, true);
    cloud = { code: newCloudCode(), rev: 0 }; cloudKeys = null;
    const ok = await cloudSync(false);
    busy(btn, false);
    if (!ok) { cloud = null; cloudKeys = null; cloudStore(); return toast(t("cloudFail")); }
    persist();
    renderProfile();
    cloudCodeSheet(true);
  }
  async function cloudLink(text, btn, msg) {
    const code = cleanCloudCode(text);
    if (!code) return toast(t("cloudBadCode"));
    const prev = cloud, prevKeys = cloudKeys, fromStart = !state.nameAsked;
    cloud = { code, rev: 0 }; cloudKeys = null;
    busy(btn, true);
    let remote;
    try { remote = await cloudGet(); } catch (e) { remote = undefined; }
    busy(btn, false);
    if (!remote) { cloud = prev; cloudKeys = prevKeys; return toast(remote === null ? t("cloudNotFound") : t("cloudFail")); }
    cloud.rev = remote.rev;
    hideSheet();
    applyProgress(mergeProgress(state, remote.s));
    cloudStore(); persist();
    await cloudSync(false);
    toast(msg || t("cloudLinked", { n: lessons.filter(isDone).length }));
    if (fromStart) { state.nameAsked = true; save(); }
    go(fromStart ? "" : "perfil/progreso");
    return true;
  }

  /* «Continuar con Google»: Google dice quién eres y el servidor guarda tu código de copia
     junto a una huella de tu cuenta (ni correo ni nombre). En otro dispositivo, al entrar con la
     misma cuenta, el servidor devuelve el código y se une la copia como con «Tengo un código».
     El script de Google solo se descarga al pulsar el botón. */
  const ICON_G = `<svg class="g-ic" viewBox="0 0 48 48" width="18" height="18" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>`;
  let gisLoad = null;
  const loadGis = () => gisLoad || (gisLoad = new Promise((res, rej) => {
    const sc = document.createElement("script");
    sc.src = "https://accounts.google.com/gsi/client"; sc.async = true;
    sc.onload = () => (window.google && google.accounts && google.accounts.id ? res() : rej(new Error("gis")));
    sc.onerror = () => { gisLoad = null; rej(new Error("gis")); };
    document.head.appendChild(sc);
  }));
  let gNativeInit = null;
  async function cloudGoogleNative() {
    const SL = window.Capacitor.Plugins.SocialLogin;
    try {
      gNativeInit = gNativeInit || SL.initialize({ google: { webClientId: GOOGLE_CLIENT_ID, iOSClientId: GOOGLE_IOS_CLIENT_ID || undefined, iOSServerClientId: GOOGLE_CLIENT_ID, mode: "online", skipAuthOnlyAuthorizationAfterSignIn: true } });
      await gNativeInit;
      const r = await SL.login({ provider: "google", options: {} });
      const token = r && r.result && r.result.idToken;
      if (!token) throw new Error("sin idToken");
      showSheet(`<h2>${ICON_G} ${t(cloud ? "cloudGoogleLink" : "cloudGoogle")}</h2><div id="gbtn" class="gbtn"><span class="muted small">…</span></div>`);
      return cloudGoogle(token);
    } catch (e) {
      gNativeInit = null;
      if (/cancel/i.test(String((e && (e.code || e.message)) || ""))) return; // la persona cerró la ventana de Google
      toast(t("cloudGoogleFail"));
    }
  }
  async function cloudGoogleSheet() {
    if (NATIVE) return cloudGoogleNative();
    showSheet(`
      <h2>${ICON_G} ${t(cloud ? "cloudGoogleLink" : "cloudGoogle")}</h2>
      <p class="muted small">${t("cloudGoogleText")}</p>
      <div id="gbtn" class="gbtn"><span class="muted small">…</span></div>
      <p class="small muted center"><a href="privacidad.html" target="_blank" rel="noopener">${t("privacy")}</a></p>`);
    try { await loadGis(); } catch (e) { hideSheet(); return toast(t("cloudFail")); }
    const box = document.getElementById("gbtn");
    if (!box || box.dataset.ready) return; // un solo botón aunque se pulse dos veces
    box.dataset.ready = "1";
    box.innerHTML = "";
    google.accounts.id.initialize({ client_id: GOOGLE_CLIENT_ID, callback: (r) => cloudGoogle(r && r.credential), auto_select: false, cancel_on_tap_outside: true, itp_support: true, use_fedcm_for_button: true });
    google.accounts.id.renderButton(box, { type: "standard", theme: matchMedia("(prefers-color-scheme: dark)").matches ? "filled_black" : "outline", size: "large", text: "continue_with", shape: "pill", locale: LANG, width: Math.min(320, box.clientWidth || 300) });
  }
  /** Al abrir la app (una vez por perfil): avisa de que se puede guardar el progreso con Google.
      A quien ya pasó las primeras pantallas y no tiene copia; si lo cierra, queda en Perfil. */
  const CLOUD_ASKED = `${STORE}:cloud-asked`;
  function cloudAskedNow() { try { localStorage.setItem(CLOUD_ASKED, "1"); } catch (e) { /* */ } }
  function cloudWasAsked() { try { return !!localStorage.getItem(CLOUD_ASKED); } catch (e) { return true; } }
  function maybeCloudSheet() {
    if (!CLOUD_OK || cloud || S || view !== "" || !state.lang || !state.nameAsked || document.querySelector(".sheet-wrap")) return;
    try { if (localStorage.getItem(CLOUD_ASKED)) return; localStorage.setItem(CLOUD_ASKED, "1"); } catch (e) { return; }
    showSheet(`
      <div class="install-sheet">
        <div class="big-mascot">${ART.betizu("happy", 76)}</div>
        <h2>${t("cloudAskTitle")}</h2>
        <p class="lead">${t("cloudAskText")}</p>
        <div class="stack">
          ${!GOOGLE_OK ? `<button class="btn primary big" data-act="cloud-on">${t("cloudOn")}</button>` : `<button class="btn primary big google-btn" data-act="cloud-google">${ICON_G}${t("cloudGoogle")}</button>`}
          <button class="btn ghost" data-act="close-sheet">${t("cloudAskLater")}</button>
        </div>
      </div>`);
  }
  async function googlePost(credential, code) {
    const r = await fetch(CLOUD_URL + "/v1/google", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(code ? { credential, code } : { credential }), cache: "no-store", credentials: "omit" });
    if (r.status === 404) return null;
    if (!r.ok) throw new Error("http " + r.status);
    const j = await r.json();
    return cleanCloudCode(j && j.code);
  }
  async function cloudGoogle(credential) {
    if (!credential) return;
    const box = document.getElementById("gbtn");
    if (box) box.innerHTML = `<span class="muted small">…</span>`;
    try {
      // Ya hay copia en este dispositivo: se enlaza su código (o, si la cuenta ya tenía otra, se une a esa).
      let code = await googlePost(credential, cloud && cloud.code);
      if (!code) {
        // Cuenta nueva y sin copia aquí: se crea una, se sube y se enlaza.
        cloud = { code: newCloudCode(), rev: 0 }; cloudKeys = null;
        if (!(await cloudSync(false))) throw new Error("sync");
        code = await googlePost(credential, cloud.code);
        if (!code) throw new Error("link");
      }
      if (cloud && cloud.code === code) {
        cloud.g = 1; cloudStore(); persist(); hideSheet();
        toast(t("cloudGoogleDone"));
        return state.nameAsked ? renderProfile() : route(); // en la primera pantalla, sigue preguntando el nombre
      }
      const okLink = await cloudLink(code, null, t("cloudGoogleDone"));
      if (okLink && cloud) { cloud.g = 1; cloudStore(); if (view.startsWith("perfil")) renderProfile(); }
    } catch (e) {
      if (cloud && !cloud.rev && !cloud.at) { cloud = null; cloudKeys = null; cloudStore(); }
      hideSheet(); toast(t("cloudGoogleFail"));
    }
  }
  async function cloudDisable(remove, btn) {
    if (remove) {
      busy(btn, true);
      let ok = false;
      try { ok = (await cloudFetch("DELETE")).ok; } catch (e) { ok = false; }
      busy(btn, false);
      if (!ok) return toast(t("cloudFail"));
    }
    clearTimeout(cloudTimer);
    cloud = null; cloudKeys = null; cloudStore();
    hideSheet();
    toast(t(remove ? "cloudDeleted" : "cloudOffDone"));
    renderProfile();
  }

  /* ───────────────────────── Pantallas principales ───────────────────────── */

  const NODE_X = [0, 46, 0, -46];

  function topbar() {
    return `
      <header class="topbar">
        <div class="brand">${ART.logo(34)}<span class="wordmark">${esc(COURSE.title)}</span></div>
        <div class="stats">
          ${state.name || PROFILES.ids.length > 1 ? `<button class="stat who" data-act="profiles" aria-label="${esc(t("profiles"))}">${esc((state.name || "?").slice(0, 1).toUpperCase())}</button>` : ""}
          <span class="stat streak ${streakNow() ? "" : "off"}" title="${t("streakTitle")}">${ICON.flame}<b>${streakNow()}</b></span>
          <span class="stat xp" title="${t("xpTitle")}">${ICON.bolt}<b>${state.xp}</b></span>
        </div>
      </header>`;
  }

  function nav(active) {
    const due = dueItems().length;
    const b = (id, icon, label) => `<button data-go="${id}" class="${active === id ? "on" : ""}" ${active === id ? 'aria-current="page"' : ""}>${icon}<span>${label}</span>${id === "repaso" && due ? `<i class="nav-badge" aria-label="${t("dueToday", { n: due })}">${due > 99 ? "99+" : due}</i>` : ""}${id === "extra" && gramPending().length ? `<i class="nav-dot" aria-label="${t("gramNew")}"></i>` : ""}</button>`;
    // La marca solo se ve en pantalla ancha, donde la navegación es una barra lateral.
    return `<nav class="nav"><div class="nav-brand" aria-hidden="true">${ART.logo(34)}<span class="wordmark">${esc(COURSE.title)}</span></div>${b("", ICON.path, t("navLearn"))}${b("extra", ICON.extra, t("navExtra"))}${b("repaso", ICON.repeat, t("navReview"))}${b("perfil", ICON.user, t("navProfile"))}</nav>`;
  }

  /* Primera vez: elegir el idioma desde el que se aprende. */
  if (!state.lang && nameLang && LANGS.includes(nameLang)) state.lang = nameLang;
  if (!state.lang && (Object.keys(state.done).length || LANGS.length < 2)) { state.lang = "es"; save(); }
  // Quien llega desde una página en su idioma (?lang=en) ve ese idioma el primero al elegir.
  const browserLang = (() => { try { return (new URLSearchParams(location.search).get("lang") || navigator.language || "es").slice(0, 2).toLowerCase(); } catch (e) { return "es"; } })();

  function renderLangPicker() {
    const guess = LANGS.includes(browserLang) ? browserLang : "es";
    const title = (UI_ALL[guess] || UI_ALL.es || {}).chooseLang || "";
    app.innerHTML = `
      <div class="screen">
        <main class="page lang-page">
          <div class="hello-row">
            <div class="hello-mascot">${ART.betizu("happy", 96)}</div>
            <div class="bubble-say"><b>Kaixo! Betizu naiz.</b><span dir="auto">${esc(title)}</span></div>
          </div>
          <div class="lang-list">
            ${[guess, ...LANGS.filter((c) => c !== guess)].map((c) => `
              <button class="lang-btn ${c === guess ? "on" : ""}" data-lang="${c}" dir="${LANG_INFO[c][1]}" lang="${c}">
                <b>${esc(LANG_INFO[c][0])}</b><span>Euskara · ${esc((UI_ALL[c] || {}).navLearn || "")}</span>
              </button>`).join("")}
          </div>
        </main>
      </div>`;
  }

  /* Primera vez (tras el idioma), si hay copia en la nube: entrar con Google es lo principal
     (recupera el progreso de otro dispositivo o crea la copia); también se puede seguir sin cuenta. */
  function renderAccountPicker() {
    cloudAskedNow();
    app.innerHTML = `
      <div class="screen">
        <main class="page lang-page">
          <div class="hello-row">
            <div class="hello-mascot">${ART.betizu("happy", 96)}</div>
            <div class="bubble-say"><b>Ongi etorri!</b><span dir="auto">${t("cloudAlready")}</span></div>
          </div>
          <div class="stack start-account">
            ${!GOOGLE_OK ? `<button class="btn primary big" data-act="cloud-link">${t("cloudHave")}</button>` : `<button class="btn primary big google-btn" data-act="cloud-google">${ICON_G}${t("cloudGoogle")}</button>`}
            <button class="btn ghost" data-act="no-account">${t("cloudNoAccount")}</button>
          </div>
          ${!GOOGLE_OK ? "" : `<button class="link-btn small" data-act="cloud-link">${t("cloudHave")}</button>`}
        </main>
      </div>`;
  }

  /* Primera vez (tras el idioma): preguntar el nombre para hablarle a cada cual. */
  function renderNamePicker() {
    app.innerHTML = `
      <div class="screen">
        <main class="page lang-page">
          <div class="hello-row">
            <div class="hello-mascot">${ART.betizu("happy", 96)}</div>
            <div class="bubble-say"><b>Nola duzu izena?</b><span dir="auto">${t("nameAsk")}</span></div>
          </div>
          <form class="name-form" data-nameform="first" autocomplete="off">
            <input class="name-input" name="name" maxlength="20" placeholder="${esc(t("namePlaceholder"))}" aria-label="${esc(t("namePlaceholder"))}" autocapitalize="words" enterkeyhint="done" required>
            <button class="btn primary big" type="submit">${esc(UI.keepGoing || "Aurrera!")}</button>
            <button class="btn ghost" type="button" data-act="name-skip">${t("nameSkip")}</button>
          </form>
        </main>
      </div>`;
    setTimeout(() => app.querySelector(".name-input")?.focus(), 50);
  }

  function setLang(code) {
    if (!LANGS.includes(code)) return;
    const changed = code !== LANG;
    state.lang = code;
    save();
    try { window.name = `danok-lang:${code}`; } catch (e) { /* */ }
    if (changed) { try { location.reload(); return; } catch (e) { /* sigue abajo */ } }
    go("");
  }

  /* ───────────────────────── Instalar la app ───────────────────────── */
  // Si ya se abre instalada (pantalla de inicio / escritorio) no se ofrece nada.
  // Android y ordenador: el navegador da el evento beforeinstallprompt y basta un botón.
  // iPhone/iPad: no hay API, así que se explica el paso de «Añadir a pantalla de inicio».
  const INSTALL_KEY = "danok-dev:install-dismissed";
  const isStandalone = () => { try { return NATIVE || matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; } catch (e) { return false; } };
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  // Cómo se instala depende del navegador: Safari, Chrome, Firefox o Edge en iPhone,
  // o el navegador interno de Instagram/Facebook, desde el que no se puede instalar.
  const UA = navigator.userAgent || "";
  const inApp = /Instagram/i.test(UA) ? "Instagram" : /FBAN|FBAV|FB_IAB/i.test(UA) ? "Facebook" : /\bLine\//i.test(UA) ? "LINE" : /TikTok|BytedanceWebview/i.test(UA) ? "TikTok" : "";
  const iosBrowser = /CriOS/i.test(UA) ? "chrome" : /FxiOS/i.test(UA) ? "firefox" : /EdgiOS/i.test(UA) ? "edge" : "safari";
  let installEvent = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault(); installEvent = e;
    if (view === "" && !state.lang && !browserChosen() && isPhone) return renderHome();
    if (view === "" && !app.querySelector(".install")) { const y = window.scrollY; renderHome(); window.scrollTo(0, y); }
  });
  window.addEventListener("appinstalled", () => { installEvent = null; app.querySelector(".install")?.remove(); count("instalada", true); if (!app.querySelector(".installed-done")) afterInstalled(); });

  /* ───────────────────────── Contador anónimo (GoatCounter) ───────────────────────── */
  // Sin cookies ni datos personales: solo cuántas visitas, instalaciones (Android/ordenador;
  // iPhone no avisa) y aperturas de la app instalada (una por día y dispositivo, iPhone incluido).
  // Solo en la web pública, nunca en local, en el artefacto ni en pruebas.
  function count(path, event) {
    try { if (localStorage.getItem("danok-dev:gc-test")) (window.__gcLog = window.__gcLog || []).push(path); } catch (e) { /* */ } // pruebas: qué se enviaría
    if ((location.hostname !== "danokeuskaraz.github.io" && !NATIVE) || location.pathname.startsWith("/dev/") || /[?&]debug\b/.test(location.search) || noCount()) return;
    try {
      const q = new URLSearchParams({ p: path, t: event ? path : document.title, e: event ? "true" : "false",
        s: `${screen.width},${screen.height},${devicePixelRatio || 1}`, rnd: Math.random().toString(36).slice(2) });
      // GoatCounter acepta unas 4 por segundo: los avisos seguidos salen escalonados.
      gcQueue.push(`https://danok.goatcounter.com/count?${q}`);
      if (gcQueue.length === 1) gcSend();
    } catch (e) { /* sin contador no pasa nada */ }
  }
  const gcQueue = [];
  // keepalive: el envío sobrevive aunque la página se cierre o se recargue (al actualizarse).
  const gcHit = (url) => { try { fetch(url, { mode: "no-cors", keepalive: true, credentials: "omit" }).catch(() => {}); } catch (e) { new Image().src = url; } };
  function gcSend() {
    if (!gcQueue.length) return;
    gcHit(gcQueue[0]);
    setTimeout(() => { gcQueue.shift(); gcSend(); }, 400);
  }
  // Si se cierra o recarga con avisos en cola, salen todos ya (el primero ya salió).
  window.addEventListener("pagehide", () => { gcQueue.slice(1).forEach(gcHit); gcQueue.length = 0; });
  /* Dispositivos que no cuentan (los de quien hace Danok, para no falsear las cifras): se marca
     abriendo la web con ?nocount (y se quita con ?count) o tocando 5 veces la versión en Perfil. */
  const NOCOUNT_KEY = "danok-dev:no-count";
  let versionTaps = 0, versionTapT = 0;
  function noCount() { try { return localStorage.getItem(NOCOUNT_KEY) === "1"; } catch (e) { return false; } }
  function setNoCount(on) {
    try { on ? localStorage.setItem(NOCOUNT_KEY, "1") : localStorage.removeItem(NOCOUNT_KEY); } catch (e) { /* */ }
    setTimeout(() => toast(on ? "📊 Este dispositivo ya no cuenta en las estadísticas." : "📊 Este dispositivo vuelve a contar en las estadísticas."), 800);
  }
  try {
    const q = new URLSearchParams(location.search);
    if (q.has("nocount") || q.has("count")) {
      setNoCount(q.has("nocount"));
      const rest = location.search.slice(1).split("&").filter((x) => x && !/^(no)?count(=|$)/.test(x)).join("&");
      history.replaceState(null, "", location.pathname + (rest ? "?" + rest : "") + location.hash);
    }
  } catch (e) { /* */ }
  count("/", false);
  /* Uso, siempre agregado: qué lecciones se terminan o se dejan, qué secciones se abren
     (una vez al día por dispositivo) y hasta dónde llega cada perfil (hitos que se envían
     una sola vez). Sin identificadores: el panel suma, nunca sabe quién es quién. */
  const GC_KEY = `${STORE}:gc`;
  const gc = (() => { try { return JSON.parse(localStorage.getItem(GC_KEY) || "{}") || {}; } catch (e) { return {}; } })();
  const gcSave = () => { try { localStorage.setItem(GC_KEY, JSON.stringify(gc)); } catch (e) { /* */ } };
  const MILESTONES = [1, 3, 5, 10, 20, 30, 50, 75, 100, 150, 200];
  const STREAKS = [3, 7, 14, 30, 60, 100, 365];
  function countOncePerDay(path) {
    const day = new Date().toISOString().slice(0, 10);
    gc.day = gc.day || {};
    if (gc.day[path] === day) return;
    gc.day[path] = day; gcSave(); count(path, true);
  }
  /* ¿Cuánta gente vuelve? Cada dispositivo avisa una sola vez de que sigue usando Danok a los
     1, 7, 30 y 90 días de empezar (y de que empieza). Sin identificadores: el panel solo suma. */
  const RET_KEY = "danok-dev:ret";
  function countReturn() {
    let r;
    try { r = JSON.parse(localStorage.getItem(RET_KEY) || "null"); } catch (e) { r = null; }
    if (!r || !/^\d{4}-\d{2}-\d{2}$/.test(r.first || "")) {
      // Quien ya usaba Danok: su primer día es el más antiguo de su historial.
      const old = Object.keys(state.history || {}).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort()[0];
      r = { first: old || dayStr(), sent: 0 };
      if (!old) count("vuelve/dia-0", true);
    }
    const days = Math.round((new Date(dayStr() + "T12:00") - new Date(r.first + "T12:00")) / 864e5);
    // Quien ya lo usaba al llegar esto no manda de golpe los plazos que ya pasó: solo los siguientes.
    if (r.old == null) { r.old = r.first !== dayStr() && !r.sent ? 1 : 0; if (r.old) r.sent = [1, 7, 30, 90].filter((n) => days >= n).pop() || 0; }
    for (const n of [1, 7, 30, 90]) if (days >= n && (r.sent || 0) < n) { r.sent = n; count(`vuelve/dia-${n}`, true); }
    try { localStorage.setItem(RET_KEY, JSON.stringify(r)); } catch (e) { /* */ }
  }
  function countMilestones() {
    const n = Object.keys(state.done).length;
    for (const m of MILESTONES) if (n >= m && (gc.m || 0) < m) { gc.m = m; count(`hito/lecciones-${m}`, true); }
    for (const m of STREAKS) if (state.streak >= m && (gc.r || 0) < m) { gc.r = m; count(`hito/racha-${m}`, true); }
    if (state.lang && gc.lang !== state.lang) { gc.lang = state.lang; count(`idioma/${state.lang}`, true); }
    gcSave();
  }
  countMilestones();
  if (isStandalone()) {
    const day = new Date().toISOString().slice(0, 10);
    try { if (localStorage.getItem("danok-dev:opened-day") !== day) { localStorage.setItem("danok-dev:opened-day", day); count(NATIVE ? `abierta-app/${(window.Capacitor.getPlatform && window.Capacitor.getPlatform()) || "nativa"}` : "abierta-instalada", true); } } catch (e) { /* */ }
  }
  const canOfferInstall = () => !SINGLE && !NATIVE && !isStandalone() && !!(installEvent || isIos || inApp);
  // La pantalla de «instala la app» antes de empezar, solo en móvil o tablet: en el ordenador
  // se usa en el navegador (el botón de instalar sigue en la portada).
  const isPhone = isIos || !!inApp || /Android|Mobi/i.test(UA);
  const installHow = (tr = t) => installEvent ? tr("installText")
    : inApp ? tr("installInApp", { app: inApp, browser: isIos ? "Safari" : "Chrome" })
    : tr({ chrome: "installIosChrome", firefox: "installIosFirefox", edge: "installIosEdge" }[iosBrowser] || "installIos", { share: ICON.share });
  // Contenido de la invitación a instalar; tr permite usar el idioma del navegador
  // antes de que se haya elegido uno.
  const installBody = (tr = t) => `
        <div class="big-mascot">${ART.betizu("wow", 76)}</div>
        <h2>Instalatu Danok!</h2>
        <p class="lead">${tr("installWhy")}</p>
        ${isIos && !inApp ? `<p class="warn">⚠️ ${tr("installIosNote")}</p>` : ""}
        <div class="install-steps">
          <p><b>${installHow(tr)}</b></p>
          ${installEvent || inApp ? "" : `<p>${tr("installThen")}</p>`}
        </div>`;
  const BROWSER_OK = "danok-dev:browser-ok";
  const browserChosen = () => { try { return localStorage.getItem(BROWSER_OK) === "1"; } catch (e) { return true; } };
  /* Lo primero de todo (antes de idioma y nombre): así no hay que rellenarlos dos veces
     cuando se pasa de Instagram a Safari y de Safari a la app instalada. */
  function renderInstallFirst() {
    const guess = LANGS.includes(browserLang) ? browserLang : "es";
    const S2 = Object.assign({}, UI_ALL.es || {}, UI_ALL[guess] || {});
    const tr = (key, vars) => String(S2[key] != null ? S2[key] : key).replace(/\{(\w+)\}/g, (m, k) => (vars && vars[k] != null ? vars[k] : m));
    app.innerHTML = `
      <div class="screen">
        <main class="page install-sheet install-first" dir="${guess === "ar" ? "rtl" : "ltr"}">
          ${installBody(tr)}
          <div class="stack">
            ${installEvent ? `<button class="btn primary big" data-act="install">📲 ${tr("installBtn")}</button>` : ""}
            <button class="btn ghost" data-act="browser-ok">${tr("installContinue")}</button>
          </div>
        </main>
      </div>`;
  }
  function afterInstalled() {
    if (app.querySelector(".install-first")) { try { localStorage.setItem(BROWSER_OK, "1"); } catch (e) { /* */ } renderHome(); }
    showSheet(`
      <div class="install-sheet installed-done">
        <div class="big-mascot">${ART.betizu("happy", 76)}</div>
        <h2>${t("installedTitle")}</h2>
        <p class="lead">${t("installedText")}</p>
        <div class="stack"><button class="btn primary big" data-act="close-sheet">${t("installedOk")}</button></div>
      </div>`, { modal: true });
  }
  /* Pantalla grande, una vez al día como mucho, al abrir Danok en el navegador. */
  const SHEET_KEY = "danok-dev:install-sheet";
  function maybeInstallSheet() {
    if (!canOfferInstall() || document.querySelector(".sheet-wrap")) return;
    try { if (localStorage.getItem(SHEET_KEY) === dayStr()) return; localStorage.setItem(SHEET_KEY, dayStr()); } catch (e) { return; }
    installSheet();
  }
  function installSheet() {
    showSheet(`
      <div class="install-sheet">
        ${installBody()}
        <div class="stack">
          ${installEvent ? `<button class="btn primary big" data-act="install">📲 ${t("installBtn")}</button>` : ""}
          <button class="btn ghost" data-act="close-sheet">${t("installContinue")}</button>
        </div>
      </div>`, { modal: true });
  }
  function installBanner() {
    if (!canOfferInstall()) return "";
    try { const d = +localStorage.getItem(INSTALL_KEY) || 0; if (Date.now() - d < 14 * 864e5) return ""; } catch (e) { /* */ }
    const how = installHow();
    return `
      <div class="news install">${ART.betizu("happy", 52)}<div>
        <b>Instalatu Danok!</b>
        <span>${t("installShort")}</span>
        <button class="btn primary" data-act="install-sheet">📲 ${t("installHowBtn")}</button>
      </div><button class="icon-btn" data-act="install-later" aria-label="${t("close")}">×</button></div>`;
  }

  function renderHome() {
    if (!state.lang) return isPhone && canOfferInstall() && !browserChosen() ? renderInstallFirst() : renderLangPicker();
    if (!state.nameAsked && CLOUD_OK && !cloud && !cloudWasAsked()) return renderAccountPicker();
    if (!state.nameAsked) return renderNamePicker();
    if (SOCIAL && pendingCode()) openRetoCode(pendingCode(), false);
    const reto = pendingReto();
    if (reto) return renderChallenge(reto);
    const next = nextLesson();
    const doneCount = lessons.filter(isDone).length;
    app.innerHTML = `
      <div class="screen home">
        ${topbar()}
        <main class="path">
          <aside class="path-side">
          ${installBanner()}
          ${weekCard()}
          ${sideCard(next, doneCount)}
          </aside>
          <div class="path-main">
          ${newLessons && doneCount ? `
            <div class="news">${ART.betizu("wow", 52)}<div><b>Berriak! ${newLessons === 1 ? t("newLesson1") : t("newLessons", { n: newLessons })}</b><span>${t("newKeep")}</span></div><button class="icon-btn" data-act="news-ok" aria-label="${t("close")}">×</button></div>` : ""}
          ${doneCount === 0 ? `
            <div class="hello">
              <div class="hello-row">
                <div class="hello-mascot">${ART.betizu("happy", 96)}</div>
                <div class="bubble-say"><b>${esc(state.name ? `Kaixo, ${state.name}! Betizu naiz.` : UI.betizuHello)}</b><span>${esc(UI.betizuHelp)}</span></div>
              </div>
              <p>${t("intro", { n: lessons.length, m: Math.ceil(lessons.length / 30), tagline: `<i>${esc(COURSE.tagline)}</i>` })}</p>
            </div>` : ""}
          ${COURSE.units.map((u) => `
            <section class="unit" style="--c:${u.color}">
              <div class="unit-head">
                <div class="unit-deco">${ART.mountains()}</div>
                <div>
                  <div class="kicker">${t("unit", { n: u.index + 1 })}</div>
                  <h2>${esc(u.title)}</h2>
                  <p>${esc(u.subtitle)}</p>
                </div>
                <button class="guide-btn" data-guide="${u.id}">${ICON.book}<span>${esc(UI.guide)}</span></button>
              </div>
              <div class="nodes">
                ${u.lessons.map((l, i) => {
                  const st = isDone(l) ? "done" : l === next && isUnlocked(l) ? "current" : isUnlocked(l) ? "open" : "locked";
                  const half = st !== "done" && state.part[l.id] ? " half" : "";
                  const icon = st === "done" ? ICON.check : st === "locked" ? ICON.lock : `<span class="num">${l.indexInUnit + 1}</span>`;
                  const x = NODE_X[i % NODE_X.length];
                  return `
                    <div class="node-wrap" style="--x:${x}px">
                      ${st === "current" ? `<div class="peek ${x > 0 ? "left" : "right"}">${ART.betizu("neutral", 58)}<span class="peek-say">${esc(doneCount ? withName(UI.continue) : withName(UI.start))}</span></div>` : ""}
                      <button class="node ${st}${half}" data-lesson="${l.id}" aria-label="${t("lesson", { n: l.index + 1 })}: ${esc(l.title)}">${icon}</button>
                      <div class="node-label">${esc(l.title)}${l.summit ? `<small>${st === "done" ? "▲ " : ""}${esc(l.summit.name)} · ${fmtM(l.summit.m)}</small>` : ""}</div>
                    </div>`;
                }).join("")}
              </div>
            </section>`).join("")}
          <div class="path-end">
            ${lessons.every(isDone)
              ? feedbackBlock(`<b>Zorionak, mendizale!</b> ${t("allDone")} `)
              : `<p>${t("pathEnd")}</p>`}
          </div>
          </div>
        </main>
        ${next ? `<button class="jump" data-act="jump" hidden>${ICON.arrow}<span>${t("goNext")}</span></button>` : ""}
        ${nav("")}
      </div>`;
    drawTrails();
    setTimeout(maybeInstallSheet, 600);
    setTimeout(maybeAudioSheet, 700);
    const cur = app.querySelector(".node.current");
    if (cur && doneCount) cur.scrollIntoView({ block: "center" });
    watchJump();
  }

  /** Pantalla ancha: resumen del progreso junto al camino (en el móvil no se ve). */
  function sideCard(next, done) {
    const h = highestSummit(), top = (lessons[lessons.length - 1].summit || {}).m || 2428;
    return `
          <div class="card side-card">
            <div class="side-stats">
              <span><b>${done}/${lessons.length}</b><small>${t("lessonsLabel")}</small></span>
              <span><b>${learnedWords().length}</b><small>${t("wordsLabel")}</small></span>
            </div>
            <div class="alt-bar"><i style="width:${h ? (h.m / top) * 100 : 0}%"></i></div>
            <p class="small muted">${h ? t("highest", { name: `<b>${esc(h.name)}</b>`, m: fmtM(h.m) }) : t("noSummit")}</p>
            ${next ? `<button class="btn primary big" data-lesson="${next.id}">${t("goNext")}</button>
            <p class="small muted center">${esc(next.title)}</p>` : ""}
          </div>`;
  }

  /* Botón «Mi siguiente lección»: aparece cuando la lección que toca no está en pantalla. */
  let jumpObs = null;
  function watchJump() {
    if (jumpObs) { jumpObs.disconnect(); jumpObs = null; }
    const btn = app.querySelector(".jump"), cur = app.querySelector(".node.current");
    if (!btn || !cur || !("IntersectionObserver" in window)) return;
    jumpObs = new IntersectionObserver(([e]) => {
      btn.hidden = e.isIntersecting;
      btn.classList.toggle("up", e.boundingClientRect.top < 0);
    });
    jumpObs.observe(cur);
  }

  /** Dibuja el sendero de monte que une las lecciones de cada unidad. */
  function drawTrails() {
    app.querySelectorAll(".nodes").forEach((box) => {
      const b = box.getBoundingClientRect();
      const pts = [...box.querySelectorAll(".node")].map((n) => {
        const r = n.getBoundingClientRect();
        return [r.left + r.width / 2 - b.left, r.top + r.height / 2 - b.top];
      });
      if (pts.length < 2) return;
      let d = `M${pts[0][0]} ${pts[0][1]}`;
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
        const my = (y0 + y1) / 2;
        d += ` C${x0} ${my} ${x1} ${my} ${x1} ${y1}`;
      }
      const svg = `<svg class="trail" width="${b.width}" height="${b.height}" viewBox="0 0 ${b.width} ${b.height}" aria-hidden="true"><path d="${d}"/></svg>`;
      box.querySelector(".trail")?.remove();
      box.insertAdjacentHTML("afterbegin", svg);
    });
  }

  /** Lección bloqueada: ofrece activar «Desbloquear todas las lecciones». */
  function lockedSheet(l) {
    showSheet(`
      <div class="center">
        <div class="big-mascot">${ART.betizu("wow", 96)}</div>
        <h2>${t("lockedTitle")}</h2>
        <p class="muted">${t("lockedLesson")}</p>
        <p class="muted">${t("lockedAsk")}</p>
        <div class="stack">
          <button class="btn primary big" data-open-to="${l.id}">🔓 ${t("openTo")}</button>
          <button class="btn ghost" data-unlock="${l.id}">${t("unlockAll")}</button>
          <button class="btn ghost" data-act="close-sheet">${t("notNow")}</button>
        </div>
      </div>`);
  }

  function lessonSheet(l) {
    if (!isUnlocked(l)) return lockedSheet(l);
    const d = state.done[l.id];
    showSheet(`
      <div class="lesson-sheet" style="--c:${l.unit.color}">
        <div class="kicker">${t("unit", { n: l.unit.index + 1 })} · ${t("lesson", { n: l.indexInUnit + 1 })}</div>
        <h2>${esc(l.title)}</h2>
        <p class="muted">${esc(l.es)}</p>
        <div class="chips">
          ${l.wordItems.map((w) => `<span class="chip" title="${esc(sh(w))}"><b>${esc(w.eu[0])}</b> ${esc(sh(w))}</span>`).join("")}
        </div>
        ${d ? `<p class="muted small">${d.count === 1 ? t("doneOnce") : t("doneTimes", { n: d.count })} · ${t("best", { n: d.best })}</p>` : ""}
        <p class="pill-step"><b>${t("pillOf", { n: pillOf(l) })}</b> · ${t(pillOf(l) === 1 ? "pillWords" : "pillSentences")} · ${t("pillMin")}</p>
        <button class="btn primary big" data-start="${l.id}">${pillOf(l) === 2 ? t("pillNext") : d ? t("repeatLesson") : t("start")} <span class="pill">+${pillOf(l) === 1 ? 5 : d ? 10 : 15} XP</span></button>
      </div>`);
  }

  function guideSheet(u) {
    const words = u.lessons.flatMap((l) => l.wordItems);
    showSheet(`
      <div class="guide" style="--c:${u.color}">
        <div class="kicker">${t("unit", { n: u.index + 1 })} · ${esc(UI.guide)}</div>
        <h2>${esc(u.title)} <span class="muted">· ${esc(u.subtitle)}</span></h2>
        <div class="guide-intro">${ART.txakur("happy", 64)}<div class="bubble-say small"><b>${esc(UI.guideHello)}</b><span>${t("guideIntro")}</span></div></div>
        <div class="tip">${miniMarkdown(u.tip, esc)}</div>
        ${u.recap && unitDone(u) ? `<button class="btn ghost recap-btn" data-recap="${u.id}">${ICON.book} ${esc(UI.recap)} · ${t("recapOpen")}</button>` : ""}
        <h3>${t("vocab")}</h3>
        <ul class="vocab">
          ${words.map((w) => `<li>${speakerBtn(w.eu[0])}<b>${esc(w.eu[0])}</b><span>${esc(gl(w).join(", "))}${w.hint ? ` <small>(${esc(w.hint)})</small>` : ""}</span></li>`).join("")}
        </ul>
      </div>`);
  }

  /* ───────────────────────── Resumen de unidad («Gogoan izan») ───────────────────────── */

  const inlineMd = (x) => miniMarkdown(x, esc).replace(/^<p>|<\/p>$/g, "");

  function recapHtml(u) {
    const r = u.recap;
    const list = (keys) => keys.map((k) => ITEM.get(k)).filter(Boolean)
      .map((w) => `<li>${speakerBtn(w.eu[0])}<b>${esc(w.eu[0])}</b><span>${esc(sh(w))}</span></li>`).join("");
    return `
      <div class="recap" style="--c:${u.color}">
        <div class="kicker">${t("unit", { n: u.index + 1 })} · ${esc(UI.recap)}</div>
        <h2>${esc(u.title)} <span class="muted">· ${esc(u.subtitle)}</span></h2>
        <h3>${t("recapPoints")}</h3>
        <ol class="recap-points">
          ${r.points.map(([eu, ex]) => `<li><b lang="eu">${inlineMd(eu)}</b><span>${inlineMd(ex)}</span></li>`).join("")}
        </ol>
        <h3>${t("recapWords")}</h3>
        <ul class="vocab">${list(r.words)}</ul>
        <h3>${t("recapPhrases")}</h3>
        <ul class="vocab phrases">${list(r.phrases)}</ul>
      </div>`;
  }

  const recapSheet = (u) => showSheet(recapHtml(u));

  /** Pantalla al terminar una unidad por primera vez. */
  function recapScreen(u) {
    state.recapSeen[u.id] = true;
    save();
    app.innerHTML = `
      <div class="screen result recap-screen">
        <div class="result-body">
          <div class="guide-intro">${ART.txakur("happy", 72)}<div class="bubble-say small"><b>${esc(withName(UI.unitDone))}</b><span>${t("recapIntro")}</span></div></div>
          ${recapHtml(u)}
        </div>
        <div class="s-foot"><button class="btn primary big" data-act="home">${t("continue")}</button></div>
      </div>`;
    window.scrollTo(0, 0);
    app.querySelector("[data-act=home]").focus();
  }

  function renderReview() {
    const learned = learnedWords();
    const pending = Object.keys(state.mistakes).filter((k) => state.mistakes[k] > 0 && ITEM.has(k)).length;
    const due = dueItems().length;
    const recapUnits = COURSE.units.filter((u) => u.recap && unitDone(u));
    app.innerHTML = `
      <div class="screen">
        ${topbar()}
        <main class="page">
          <div class="card hero">
            <h2>${esc(UI.review)}</h2>
            <p>${t("reviewText")}</p>
            ${learned.length ? `<p class="due-line ${due ? "" : "ok"}">${due ? `🔁 ${due === 1 ? t("dueToday1") : t("dueToday", { n: `<b>${due}</b>` })}` : `✨ ${t("dueNone")}`}</p>` : ""}
            ${pending ? `<p class="small">${pending === 1 ? t("toReinforce1") : t("toReinforce", { n: `<b>${pending}</b>` })}</p>` : ""}
            <button class="btn primary big" data-act="practice" ${learned.length ? "" : "disabled"}>${t("startReview")} <span class="pill">+8 XP</span></button>
            ${learned.length ? "" : `<p class="small muted">${t("reviewLocked")}</p>`}
          </div>
          ${recapUnits.length ? `
          <div class="card">
            <h3>${esc(UI.recap)} <span class="muted">· ${t("recapCard")}</span></h3>
            <div class="recap-list">
              ${recapUnits.map((u) => `<button class="recap-item" style="--c:${u.color}" data-recap="${u.id}"><span class="kicker">${t("unit", { n: u.index + 1 })}</span><b>${esc(u.title)}</b><small>${esc(u.subtitle)}</small></button>`).join("")}
            </div>
          </div>` : ""}
          <div class="card">
            <h3>Hiztegia <span class="muted">· ${t("yourWords", { n: learned.length })}</span></h3>
            ${learned.length ? `
              <input class="search" type="search" placeholder="${t("search")}" aria-label="${t("searchWord")}">
              <ul class="vocab" id="vocab">
                ${learned.map((w) => `<li data-q="${esc(normalize(w.eu.join(" ") + " " + w.es.join(" ")))}">${speakerBtn(w.eu[0])}<b>${esc(w.eu[0])}</b><span>${esc(gl(w).join(", "))}</span></li>`).join("")}
              </ul>` : `<p class="muted">${t("noWords")}</p>`}
          </div>
        </main>
        ${nav("repaso")}
      </div>`;
    const q = app.querySelector(".search");
    if (q) q.addEventListener("input", () => {
      const v = normalize(q.value);
      app.querySelectorAll("#vocab li").forEach((li) => { li.hidden = v && !li.dataset.q.includes(v); });
    });
  }

  /* Perfil: arriba, la persona (nombre, racha, cimas, semana); debajo, tres apartados que se
     abren aparte (#/perfil/ajustes, /progreso, /colabora) para que no sea un cajón de sastre. */
  function renderProfile() {
    const sub = (view.split("/")[1] || "");
    const done = lessons.filter(isDone).length;
    const week = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(); d.setDate(d.getDate() - (6 - i));
      return { label: ["ig", "al", "ar", "az", "og", "or", "lr"][d.getDay()], xp: state.history[dayStr(d)] || 0 };
    });
    const maxXp = Math.max(20, ...week.map((w) => w.xp));
    const audioVals = Object.values(AUDIO);
    const human = audioVals.filter((a) => a.kind === "human").length;
    const tts = audioVals.length - human;
    const voices = [...new Set(audioVals.map((a) => a.by).filter(Boolean))];
    const back = `<button class="link-btn back-link" data-go="perfil">${document.documentElement.dir === "rtl" ? "→" : "←"} ${t("navProfile")}</button>`;
    const row = (to, icon, title, text) => `<a class="menu-row" href="#/perfil/${to}" data-go="perfil/${to}"><span class="menu-ic">${icon}</span><span class="menu-tx"><b>${title}</b><small>${text}</small></span><span class="menu-go">${document.documentElement.dir === "rtl" ? "‹" : "›"}</span></a>`;
    const cloudNote = typeof cloud !== "undefined" && cloud ? (cloud.g ? t("cloudGoogleOn") : t("cloud")) : "";
    const pages = {
      ajustes: () => `${back}<h2 class="page-title">⚙️ ${t("settings")}</h2>
          <div class="card settings">
            ${LANGS.length > 1 ? `
            <label class="lang-row"><span>${t("language")}</span>
              <select data-setlang>${LANGS.map((c) => `<option value="${c}" ${c === LANG ? "selected" : ""}>${esc(LANG_INFO[c][0])}</option>`).join("")}</select>
            </label>
            ${LANG !== "es" ? `<p class="small muted">${t("langBeta")}</p>` : ""}` : ""}
            <label class="lang-row"><span>${t("level")}</span>
              <select data-setlevel>${["soft", "normal", "hard"].map((v) => `<option value="${v}" ${state.level === v ? "selected" : ""}>${esc(t("level_" + v))}</option>`).join("")}</select>
            </label>
            <p class="small muted level-sub">${t("levelSub_" + state.level)}</p>
            ${toggle("sound", t("sound"))}
            ${toggle("autoplay", t("autoplay"))}
            ${toggle("unlockAll", t("unlockAll"), t("unlockAllSub"))}
            <p class="small muted audio-status">
              ${t("audioStatus", { h: human, s: tts })} ${euVoice ? t("deviceVoice") : t("noDeviceVoice")}
            </p>
          </div>
          ${pushCard()}
          ${OFFLINE_AUDIO ? `
          <div class="card audio-card">
            <h3>${t("audioOffline")}</h3>
            <p class="small muted">${t("audioOfflineSub")}</p>
            <div data-audio-box="profile"></div>
          </div>` : ""}
`,
      progreso: () => `${back}<h2 class="page-title">☁️ ${t("progress")}</h2>
          ${cloudCard()}
          <div class="card">
            <h3>📄 ${t("fileBackup")}</h3>
            <p class="small muted">${t("progressText")}</p>
            <div class="stack">
              <button class="btn ghost" data-act="backup">${t("backup")}</button>
              <button class="btn ghost" data-act="restore">${t("restore")}</button>
            </div>
          </div>
          <button class="btn danger-ghost" data-act="reset">${t("reset")}</button>`,
      colabora: () => `${back}<h2 class="page-title">🤝 ${t("help")}</h2>
          <div class="card">
            ${(() => {
              // Cada fila abre su grupo de la comunidad de WhatsApp.
              const g = (COURSE.contact && COURSE.contact.groups) || {};
              const ok = (u) => /^https:\/\/chat\.whatsapp\.com\//.test(u || "");
              const rows = [["audio", "🎙️", "recordAudio"], ["errors", "🐞", "reviewTexts"], ["ideas", "💡", "newTopics"], ["dev", "💻", "devHelp"]]
                .filter(([k]) => ok(g[k]))
                // Grabar audios: la página de grabación (en la web; en el fichero único, el grupo).
                .map(([k, icon, key]) => `<a class="row-link" href="${k === "audio" && !SINGLE ? "record.html" : esc(g[k])}" ${k === "audio" && !SINGLE ? "" : `target="_blank" rel="noopener"`}>${icon} ${t(key)}</a>`).join("");
              return rows ? `<p class="small muted">${t("helpGroups")}</p>${rows}` : "";
            })()}
            ${voices.length ? `<p class="small muted voices">Voces: ${voices.map(esc).join(", ")}. Eskerrik asko!</p>` : ""}
          </div>
          <div class="card">${feedbackBlock()}</div>`
    };
    const main = pages[sub] ? pages[sub]() : `
          <form class="card name-card" data-nameform="profile" autocomplete="off">
            <label for="pname"><b>${t("nameLabel")}</b></label>
            <div class="name-row">
              <input id="pname" class="name-input" name="name" maxlength="20" value="${esc(state.name || "")}" placeholder="${esc(t("namePlaceholder"))}" autocapitalize="words" enterkeyhint="done">
              <button class="btn primary" type="submit">${t("nameSave")}</button>
            </div>
            <p class="small muted">${t("nameHint")}</p>
            <button class="btn ghost" type="button" data-act="profiles">👥 ${t("switchProfile")}</button>
          </form>
          <div class="grid4">
            <div class="card stat-card"><span class="ic streak">${ICON.flame}</span><b>${streakNow()}</b><span>${t("streakDaysLabel")}</span></div>
            <div class="card stat-card"><span class="ic xp">${ICON.bolt}</span><b>${state.xp}</b><span>${t("xpTotal")}</span></div>
            <div class="card stat-card"><span class="ic done">${ICON.check}</span><b>${done}/${lessons.length}</b><span>${t("lessonsLabel")}</span></div>
            <div class="card stat-card"><span class="ic words">${ICON.book}</span><b>${learnedWords().length}</b><span>${t("wordsLabel")}</span></div>
          </div>
          ${(() => { const h = highestSummit(); return `
          <div class="card summits-card">
            <h3>Mendiak · ${t("yourSummits")}</h3>
            <div class="alt-bar"><i style="width:${h ? (h.m / ((lessons[lessons.length - 1].summit || {}).m || 2428)) * 100 : 0}%"></i></div>
            <p class="small muted">${h ? t("highest", { name: `<b>${esc(h.name)}</b>`, m: fmtM(h.m) }) : t("noSummit")} ${t("summitsCount", { n: done, total: lessons.length })}${done < lessons.length ? " " + t("lastSummit") : ""}</p>
          </div>`; })()}
          <div class="card">
            <h3>${t("thisWeek")}</h3>
            <div class="week">
              ${week.map((w) => `<div class="day"><div class="col"><i style="height:${(w.xp / maxXp) * 100}%"></i></div><span>${w.label}</span><small>${w.xp || ""}</small></div>`).join("")}
            </div>
          </div>
          <div class="card menu-card">
            ${row("ajustes", "⚙️", t("settings"), t("menuSettingsSub"))}
            ${row("progreso", "☁️", t("progress"), cloudNote ? `${t("menuProgressSub")} · ${esc(cloudNote)}` : t("menuProgressSub"))}
            ${row("colabora", "🤝", t("help"), t("menuHelpSub"))}
          </div>`;
    app.innerHTML = `
      <div class="screen">
        ${topbar()}
        <main class="page profile-page${sub ? " profile-sub" : ""}">
          ${main}
          <p class="small muted center">Danok · <span data-act="version-tap">${esc(COURSE.version || "")}</span> · <a href="privacidad.html">${t("privacy")}</a></p>
        </main>
        ${nav("perfil")}
      </div>`;
    paintAudio();
  }

  function toggle(key, label, sub) {
    return `
      <label class="toggle">
        <span><span>${label}</span>${sub ? `<small>${sub}</small>` : ""}</span>
        <input type="checkbox" data-setting="${key}" ${state[key] ? "checked" : ""}>
        <i aria-hidden="true"></i>
      </label>`;
  }

  /* ───────────────────────── Hojas (modales) ───────────────────────── */

  function showSheet(html, opts = {}) {
    hideSheet();
    const wrap = document.createElement("div");
    wrap.className = "sheet-wrap" + (opts.modal ? " modal" : "");
    wrap.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${opts.modal ? "" : `<button class="icon-btn sheet-close" data-act="close-sheet" aria-label="${t("close")}">${ICON.close}</button>`}${html}</div>`;
    wrap.addEventListener("click", (e) => { if (e.target === wrap && !opts.modal) hideSheet(); });
    document.body.appendChild(wrap);
    requestAnimationFrame(() => wrap.classList.add("open"));
    wrap.querySelector(".btn")?.focus({ preventScroll: true });
  }
  function hideSheet() { document.querySelectorAll(".sheet-wrap").forEach((w) => w.remove()); }

  /* ───────────────────────── Material extra (beta) ───────────────────────── */

  const LI = Math.max(0, ["es", "en", "fr", "it", "de", "ar"].indexOf(LANG));
  const inLang = (arr) => (arr && (arr[LI] != null ? arr[LI] : null));

  /** Retos en Extra: jugar una píldora de una lección hecha y mandarla, o abrir un reto recibido. */
  function retoCard(mini) {
    const groups = retoChoices();
    return `
          ${mini ? `<details class="card reto-card reto-mini"><summary><b>⚔️ Erronkak</b> <span class="muted small">· ${esc(t("retosMini"))}</span></summary>`
            : `<div class="card reto-card">
            <h3>⚔️ Erronkak <span class="muted">· ${esc(t("challengeBtn"))}</span></h3>`}
            <p class="small">${esc(t("retosText"))}</p>
            ${groups.length ? `
            <select class="reto-pick" aria-label="${esc(t("challengeBtn"))}">
              ${groups.map(([label, opts]) => `<optgroup label="${esc(label)}">${opts.map(([v, txt]) => `<option value="${esc(v)}">${esc(txt)}</option>`).join("")}</optgroup>`).join("")}
            </select>
            <button class="btn primary big" data-act="reto-make">⚔️ ${esc(t("retosPlay"))}</button>` : `<p class="small muted">${esc(t("retosNone"))}</p>`}
            ${mini || !SOCIAL ? `<p class="small reto-got">${esc(t("retosGot"))}</p>
            <button class="btn ghost" data-act="reto-paste">📥 ${esc(t("retosOpen"))}</button>` : ""}
          ${mini ? "</details>" : "</div>"}`;
  }

  /* ── Retos con código, marcador y clasificación semanal (servidor: /v1/reto y /v1/liga) ──
     Todo voluntario. La llave (pk) es aleatoria y vive solo en este móvil (una por perfil);
     el servidor guarda su SHA-256, el apodo que se escriba y la puntuación. Sin red o sin
     servidor, los retos siguen funcionando con el enlace de siempre (?reto=…). */
  const SOCIAL = CLOUD_OK;
  const SOCIAL_KEY = STORE + ":social";
  const socialGet = () => { try { const o = JSON.parse(localStorage.getItem(SOCIAL_KEY) || "{}"); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; } };
  const socialSet = (o) => { try { localStorage.setItem(SOCIAL_KEY, JSON.stringify(o)); } catch (e) { /* */ } };
  function socialPk() {
    const o = socialGet();
    if (!/^[A-Za-z0-9_-]{22,64}$/.test(o.pk || "")) {
      o.pk = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(24)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
      socialSet(o);
    }
    return o.pk;
  }
  async function social(method, path, body) {
    const r = await fetch(CLOUD_URL + path, {
      method, cache: "no-store", credentials: "omit",
      headers: { Authorization: "Bearer " + socialPk(), ...(body ? { "Content-Type": "application/json" } : {}) },
      body: body ? JSON.stringify(body) : undefined
    });
    if (!r.ok) { const e = new Error("http " + r.status); e.status = r.status; throw e; }
    return r.status === 204 ? null : r.json();
  }
  const RETO_CODE_RE = /^[A-HJKMNP-Z2-9]{5}$/;
  const retoCodeOf = (x) => String(x || "").toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1").slice(0, 5);
  const myRetos = () => (Array.isArray(socialGet().retos) ? socialGet().retos : []).filter((r) => r && RETO_CODE_RE.test(r.c) && retoSrc(r.l));
  function rememberReto(r) {
    const o = socialGet();
    o.retos = [{ ...r, at: dayStr() }, ...myRetos().filter((x) => x.c !== r.c)].slice(0, 30);
    socialSet(o);
  }
  const RETO_CODE_KEY = "danok-dev:reto-code";
  // ?r=K7QXM (enlace con código): se guarda para después de elegir idioma y nombre, y se limpia la URL.
  try {
    const q = new URLSearchParams(location.search);
    if (q.has("r")) {
      const c = retoCodeOf(q.get("r"));
      if (RETO_CODE_RE.test(c)) sessionStorage.setItem(RETO_CODE_KEY, c);
      q.delete("r");
      history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : "") + location.hash);
    }
  } catch (e) { /* */ }
  const pendingCode = () => { try { return sessionStorage.getItem(RETO_CODE_KEY) || ""; } catch (e) { return ""; } };
  /** Abre un reto por su código: lo pide al servidor y lo enseña como cualquier reto. */
  async function openRetoCode(code, quiet) {
    try { sessionStorage.removeItem(RETO_CODE_KEY); } catch (e) { /* */ }
    let r;
    try { r = await social("GET", "/v1/reto/" + code); } catch (e) {
      if (!quiet) toast(e.status === 404 ? t("retoCodeBad") : t("retoOffline"));
      return false;
    }
    if (!retoSrc(r.l)) { if (!quiet) toast(t("retoCodeBad")); return false; }
    const top = r.board.find((x) => x.o) || r.board[0] || { s: 0, t: 0, m: "" };
    const c = { l: r.l, p: r.p, s: top.s, n: r.n, t: top.t, m: top.m || "" };
    try { sessionStorage.setItem(RETO_KEY, retoEncode(c)); sessionStorage.setItem(RETO_KEY + "-c", code); } catch (e) { /* */ }
    rememberReto({ c: code, l: r.l, p: r.p, mine: false });
    count("reto/codigo", true);
    hideSheet();
    go("");
    return true;
  }
  const pendingRetoCode = () => { try { return sessionStorage.getItem(RETO_KEY + "-c") || ""; } catch (e) { return ""; } };
  const retoMade = {}; // resultado → código, para no crear otro reto si se vuelve a pulsar «Enviar»
  /** Crea el reto en el servidor (o usa el código del que se está jugando) y lo comparte. */
  async function shareRetoCode(enc, code) {
    const c = retoDecode(enc);
    if (!c) return;
    if (!code) code = retoMade[enc];
    if (!code) {
      try { code = (await social("POST", "/v1/reto", { l: c.l, p: c.p, n: c.n, s: c.s, t: c.t || 1, m: state.name || "" })).code; } catch (e) { return shareRetoLink(enc); }
      retoMade[enc] = code;
      rememberReto({ c: code, l: c.l, p: c.p, mine: true });
    }
    const l = retoSrc(c.l);
    const url = SHARE_BASE + "?r=" + code;
    const text = t("challengeMsg", { s: c.s, n: c.t ? `${c.n} (⏱️ ${fmtT(c.t)})` : c.n, title: l.title }) + "\n" + t("retoMsgCode", { code });
    count("reto/compartido-codigo", true);
    if (navigator.share) return navigator.share({ text, url }).catch(() => {});
    window.open("https://wa.me/?text=" + encodeURIComponent(text + "\n" + url), "_blank", "noopener");
  }
  /** Marcador de un reto: filas ordenadas (el servidor ya las ordena). */
  const boardHtml = (board) => `
          <ol class="board">${board.map((x, i) => `<li class="${x.me ? "me" : ""}"><span class="b-pos">${i + 1}</span><span class="b-name">${esc(x.m || t("retoNoName"))}${x.me ? ` <small>(${esc(t("challengeYou"))})</small>` : ""}</span><b>${x.s}</b><small>⏱️ ${fmtT(x.t)}</small></li>`).join("")}</ol>`;
  /** Tras jugar un reto con código: apuntarse (voluntario) y ver el marcador. */
  async function retoBoardJoin(code, s, tt, box) {
    box.innerHTML = `<p class="small muted">…</p>`;
    try {
      const r = await social("POST", "/v1/reto/" + code, { s, t: tt, m: state.name || "" });
      box.innerHTML = `<p class="kicker">📋 ${esc(t("retoBoard"))}</p>${boardHtml(r.board)}`;
    } catch (e) { box.innerHTML = `<p class="small muted">${esc(t("retoOffline"))}</p>`; }
  }

  /** Volver a mandar un código de «Mis retos». */
  function shareCodeOnly(code) {
    const url = SHARE_BASE + "?r=" + code;
    const text = t("retoMsgAgain") + "\n" + t("retoMsgCode", { code });
    if (navigator.share) return navigator.share({ text, url }).catch(() => {});
    window.open("https://wa.me/?text=" + encodeURIComponent(text + "\n" + url), "_blank", "noopener");
  }
  /** Marcador de un reto de «Mis retos», al abrirlo. */
  async function loadMyBoard(d) {
    const box = d.querySelector(".my-board");
    try {
      const r = await social("GET", "/v1/reto/" + d.dataset.code);
      box.innerHTML = r.board.length ? boardHtml(r.board) : `<p class="small muted">${esc(t("retoBoardEmpty"))}</p>`;
    } catch (e) { box.innerHTML = `<p class="small muted">${esc(t(e.status === 404 ? "retoCodeBad" : "retoOffline"))}</p>`; }
  }

  /* Clasificación semanal: XP de esta semana (de lunes a hoy) y racha, con un apodo público. */
  const weekXp = () => { const m = mondayOf(); return Object.entries(state.history).filter(([d]) => d >= m).reduce((a, [, n]) => a + n, 0); };
  const ligaSp = () => (NATIVE ? (BETA ? "dev" : "") : location.pathname.startsWith("/dev/") || !/github\.io$/.test(location.hostname) ? "dev" : "");
  /** Mejor racha: la más larga de días seguidos con XP en el historial (o la actual, si es mayor). */
  function maxStreak() {
    const days = Object.keys(state.history).filter((d) => state.history[d] > 0).sort();
    let best = 0, run = 0, prev = "";
    for (const d of days) { run = prev && addDays(prev, 1) === d ? run + 1 : 1; best = Math.max(best, run); prev = d; }
    return Math.max(best, state.streak || 0);
  }
  /** Unidades completas seguidas desde la 1 (sin saltarse lecciones) y la suma acumulada de sus mejores notas. */
  function unitScores() {
    const cum = [];
    let sum = 0;
    for (const u of COURSE.units) {
      const ls = lessons.filter((l) => l.unit === u);
      if (!ls.length || !ls.every(isDone)) break;
      sum += ls.reduce((a, l) => a + (state.done[l.id].best || 0), 0);
      cum.push(sum);
    }
    return cum;
  }
  const lessonsUpTo = (U) => lessons.filter((l) => COURSE.units.indexOf(l.unit) < U).length;
  const ligaBody = (m) => {
    const cum = unitScores();
    return { sp: ligaSp(), week: mondayOf(), m, xp: weekXp(), st: streakNow(), txp: state.xp, stmax: maxStreak(), done: lessons.filter(isDone).length, u: cum.length, cum, last: state.lastDay || "" };
  };
  let ligaTimer = 0, ligaLast = "";
  function ligaSoon() {
    if (!SOCIAL) return;
    const lg = socialGet().liga;
    if (!lg || !lg.m) return;
    clearTimeout(ligaTimer);
    ligaTimer = setTimeout(() => {
      const body = ligaBody(lg.m);
      const k = JSON.stringify(body);
      if (k === ligaLast || !navigator.onLine) return;
      social("POST", "/v1/liga", body).then(() => { ligaLast = k; }, () => {});
    }, 2500);
  }
  async function ligaJoin(nick) {
    const m = String(nick || "").replace(/\s+/g, " ").trim().slice(0, 20);
    if (m.length < 2) return toast(t("ligaNickBad"));
    try { await social("POST", "/v1/liga", ligaBody(m)); } catch (e) { return toast(e.status === 400 ? t("ligaNickBad") : t("retoOffline")); }
    const o = socialGet(); o.liga = { m }; socialSet(o);
    count("liga/apuntado", true);
    renderSailkapena();
  }
  const LIGA_BOARDS = [["week", "rankWeek"], ["xp", "rankXp"], ["st", "rankSt"], ["stmax", "rankStMax"], ["done", "rankDone"], ["unit", "rankUnit"]];
  let ligaBoard = "week";
  /** Una clasificación: la semanal o una de las de siempre (con mi puesto si estoy apuntado). */
  function loadLiga(lg) {
    const box = app.querySelector(".liga-box");
    if (!box) return;
    const board = lg ? ligaBoard : "week";
    const U = unitScores().length;
    if (board === "unit" && !U) { box.innerHTML = `<p class="small muted">${esc(t("rankUnitNone"))}</p>`; return; }
    const q = board === "week" ? `week=${mondayOf()}` : `board=${board}${board === "unit" ? "&u=" + U : ""}`;
    const nU = board === "unit" ? lessonsUpTo(U) : 1;
    const val = (x) => board === "week" ? `<b>${x.xp} XP</b><small>🔥 ${x.st}</small>` : board === "xp" ? `<b>${x.v} XP</b>`
      : board === "st" || board === "stmax" ? `<b>🔥 ${x.v}</b>` : board === "done" ? `<b>${x.v}</b><small>${esc(t("rankLessons"))}</small>` : `<b>${Math.round(x.v / nU)}%</b>`;
    social("GET", `/v1/liga?sp=${ligaSp()}&${q}`).then((r) => {
      if (!box.isConnected) return;
      if (lg && !r.joined) { const o = socialGet(); delete o.liga; socialSet(o); }
      const note = board === "week" ? t("ligaWeek") : board === "unit" ? t("rankUnitText", { u: U }) : board === "st" ? t("rankStText") : "";
      box.innerHTML = (r.top.length ? `${r.me ? `<p class="liga-me">${esc(t("ligaYou", { n: r.me.rank, m: r.total }))}</p>` : ""}
        <ol class="board">${r.top.map((x, i) => `<li class="${x.me ? "me" : ""}"><span class="b-pos">${i < 3 ? ["🥇", "🥈", "🥉"][i] : i + 1}</span><span class="b-name">${esc(x.m)}</span>${val(x)}</li>`).join("")}</ol>`
        : `<p class="small muted">${esc(t("ligaEmpty"))}</p>`) + (lg && note ? `<p class="small muted">${esc(note)}</p>` : "");
    }, () => { if (box.isConnected) box.innerHTML = lg ? `<p class="small muted">${esc(t("retoOffline"))}</p>` : ""; });
  }
  async function ligaLeave() {
    try { await social("DELETE", "/v1/liga"); } catch (e) { return toast(t("retoOffline")); }
    const o = socialGet(); delete o.liga; socialSet(o);
    toast(t("ligaLeft"));
    renderSailkapena();
  }

  /* ── Material extra en apartados: Orain arriba; Gramatika, Jaiak, Kultura y Erronkak ── */
  const easter = (y) => { // domingo de Pascua (algoritmo anónimo gregoriano)
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    const mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1;
    return `${y}-${String(mo).padStart(2, "0")}-${String(da).padStart(2, "0")}`;
  };
  /** Fiestas del año: day = el día grande; from–to = cuándo sale en «Orain». */
  function jaiak(today = dayStr()) {
    const y = +today.slice(0, 4);
    const at = (yy, md) => `${yy}-${md}`;
    const list = [];
    for (const yy of [y - 1, y, y + 1]) {
      const carn = addDays(easter(yy), -47); // martes de carnaval
      list.push(
        { id: "gabonak", ic: "🎄", eu: "Gabonak", key: "jaiGabonak", day: at(yy, "12-25"), from: at(yy, "12-01"), to: at(yy + 1, "01-07"), card: GABONAK.length ? gabonakCard : null },
        { id: "danborrada", ic: "🥁", eu: "Danborrada", key: "jaiDanborrada", day: at(yy, "01-20"), from: at(yy, "01-08"), to: at(yy, "01-20") },
        { id: "santa-ageda", ic: "🎶", eu: "Santa Ageda bezpera", key: "jaiSantaAgeda", day: at(yy, "02-04"), from: at(yy, "01-28"), to: at(yy, "02-04") },
        { id: "inauteriak", ic: "🎭", eu: "Inauteriak", key: "jaiInauteriak", day: carn, from: addDays(carn, -10), to: carn }
      );
    }
    // Una por fiesta: la que está en marcha o, si no, la próxima.
    const out = [];
    for (const id of ["gabonak", "danborrada", "santa-ageda", "inauteriak"]) {
      const mine = list.filter((j) => j.id === id);
      const j = mine.find((x) => today >= x.from && today <= x.to) || mine.filter((x) => x.from > today).sort((a, b) => (a.from < b.from ? -1 : 1))[0];
      out.push({ ...j, now: today >= j.from && today <= j.to });
    }
    return out.sort((a, b) => (b.now - a.now) || (a.from < b.from ? -1 : 1));
  }
  const fmtDay = (d) => { try { return new Date(d + "T12:00:00").toLocaleDateString(LANG === "ar" ? "ar" : LANG, { day: "numeric", month: "long" }); } catch (e) { return d; } };
  const jaiRow = (j) => `
            <div class="jai-row${j.now ? " now" : ""}">
              <span class="jai-ic" aria-hidden="true">${j.ic}</span>
              <span class="jai-tx"><b lang="eu" dir="ltr">${esc(j.eu)}</b><small>${esc(t(j.key))} · ${esc(fmtDay(j.day))}</small></span>
              <span class="badge${j.card ? "" : " soon"}">${esc(t(j.now ? "jaiNow" : "jaiSoon"))}</span>
            </div>`;
  const gramNextTip = () => gramList().filter(gramOpen).find((g) => !gramDone(g) && (gramStep(g) || !state.seen["gr:" + g.id]));
  const back = (to, label) => `<button class="link-btn back-link" data-go="${to}">${document.documentElement.dir === "rtl" ? "→" : "←"} ${esc(label)}</button>`;
  const page = (inner, active = "extra") => {
    app.innerHTML = `
      <div class="screen">
        ${topbar()}
        <main class="page">${inner}</main>
        ${nav(active)}
      </div>`;
  };
  function renderExtraHub() {
    const jn = jaiak().filter((j) => j.now && j.card);
    const g = gramNextTip();
    const all = gramList(), gDone = all.filter((x) => gramOpen(x) && gramDone(x)).length;
    const nextJai = jaiak().find((j) => !j.now);
    const tile = (go, ic, title, sub, extra = "") => `
            <button class="x-tile" data-go="${go}"><span class="x-ic" aria-hidden="true">${ic}</span><span class="x-tx"><b>${title}</b><small>${esc(sub)}</small></span>${extra}<span class="x-arrow" aria-hidden="true">${document.documentElement.dir === "rtl" ? "‹" : "›"}</span></button>`;
    page(`
          <h2 class="x-title">${t("extraTitle")}</h2>
          ${rankHubCard()}
          ${jn.length || g ? `<section class="x-sec">
            <h3 class="x-head">✨ Orain <span class="muted">· ${esc(t("orainSub"))}</span></h3>
            ${jn.map((j) => j.card()).join("")}
            ${g ? `<div class="card gram-list">${gramRow(g, gramStep(g) ? `<span class="badge step">${esc(t("gramStep", { n: gramStep(g), m: gramTotal(g) }))}</span>` : `<span class="badge">${esc(t("gramNewBadge"))}</span>`)}</div>` : ""}
          </section>` : ""}
          <div class="card x-tiles">
            ${tile("extra/gramatika", "🧩", "Gramatika-txokoa", t("gramSub"), `<span class="x-count">${gDone}/${all.length}</span>`)}
            ${tile("extra/jaiak", "🎉", "Jaiak", t("jaiakSub"), nextJai ? `<span class="x-count">${nextJai.ic}</span>` : "")}
            ${tile("extra/kultura", "📚", "Kultura", t("kulturaSub"))}
            ${tile("erronkak", "⚔️", "Erronkak", t("challengeBtn"))}
          </div>`);
    loadRankHub();
  }
  function renderExtraGram() {
    page(`${back("extra", t("extraTitle"))}${gramSection()}`);
  }
  function renderJaiak() {
    const list = jaiak();
    page(`${back("extra", t("extraTitle"))}
          <div class="card hero"><h2>🎉 Jaiak</h2><p>${esc(t("jaiakIntro"))}</p></div>
          ${list.map((j) => (j.card ? j.card() : `<div class="card">${jaiRow(j)}</div>`)).join("")}`);
  }
  function renderKultura() {
    const full = STREET.length && extraSeen("street").p >= 100;
    page(`${back("extra", t("extraTitle"))}
          <div class="card hero"><h2>📚 Kultura</h2><p>${esc(t("kulturaSub"))}</p></div>
          ${esaerakCard()}
          ${full ? "" : streetCard()}
          <div class="card"><h3>🎵 Kantak <span class="muted">· ${esc(t("kantakSub"))}</span></h3><p class="small muted">${esc(t("kantakSoon"))}</p></div>
          ${full ? `<details class="x-done"><summary>${esc(t("doneList", { n: 1 }))}</summary>${streetCard()}</details>` : ""}`);
  }
  function renderErronkak() {
    view = "erronkak";
    const lg = socialGet().liga;
    const mine = myRetos();
    page(`${back("extra", t("extraTitle"))}
          ${retoCard(false)}
          ${SOCIAL ? `
          <div class="card">
            <h3>🔑 ${esc(t("retoCodeTitle"))}</h3>
            <form class="code-row" data-form="reto-code"><input id="retoCode" size="6" maxlength="7" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${esc(t("retoCodePh"))}" dir="ltr"><button class="btn primary">${esc(t("retoCodeGo"))}</button></form>
          </div>
          <div class="card">
            <h3>📋 ${esc(t("retoMine"))}</h3>
            ${mine.length ? `<div class="my-retos">${mine.map((r) => { const l = retoSrc(r.l); return `
              <details class="my-reto" data-code="${r.c}"><summary><b dir="ltr">${r.c}</b> <span>${esc(l.title)}</span> <small class="muted">${r.mine ? "⚔️" : "📥"}</small></summary><div class="my-board"><p class="small muted">…</p></div>
              <button class="btn ghost" data-reto-again="${r.c}">⚔️ ${esc(t("retoShareCode"))}</button>
              <button class="link-btn danger" data-reto-out="${r.c}">${esc(t("retoBoardOut"))}</button></details>`; }).join("")}</div>`
              : `<p class="small muted">${esc(t("retoMineNone"))}</p>`}
          </div>
          </div>` : ""}`);
  }
  /** Sailkapena: su propia página, con las seis clasificaciones (solo para quien se apunta). */
  function renderSailkapena() {
    view = "sailkapena";
    const lg = socialGet().liga;
    page(`${back("extra", t("extraTitle"))}
          <div class="card liga">
            <h2>🏆 Sailkapena <span class="muted">· ${esc(t("rankTitle"))}</span></h2>
            ${lg ? `<div class="chips liga-tabs" role="tablist">${LIGA_BOARDS.map(([b, k]) => `<button class="chip${b === ligaBoard ? " on" : ""}" role="tab" aria-selected="${b === ligaBoard}" data-liga-board="${b}">${esc(t(k))}</button>`).join("")}</div>
              <div class="liga-box"><p class="small muted">…</p></div>
              <button class="link-btn danger" data-act="liga-leave">${esc(t("ligaLeave"))}</button>`
            : `<p class="small">${esc(t("ligaText"))}</p>
              <label class="small" for="ligaNick">${esc(t("ligaNick"))}</label>
              <form class="code-row" data-form="liga-join"><input id="ligaNick" size="8" maxlength="20" autocomplete="off" value="${esc(state.name || "")}"><button class="btn primary">${esc(t("ligaJoin"))}</button></form>
              <div class="liga-box"></div>`}
          </div>
          ${SOCIAL ? "" : `<p class="small muted">${esc(t("retoOffline"))}</p>`}`);
    if (!SOCIAL) return;
    loadLiga(lg);
    if (lg) ligaSoon();
  }
  /** Arriba del todo en Extra: tu puesto de la semana (o la invitación a apuntarte). */
  function rankHubCard() {
    if (!SOCIAL) return "";
    const lg = socialGet().liga;
    return `
          <button class="card x-rank" data-go="sailkapena">
            <span class="x-ic" aria-hidden="true">🏆</span>
            <span class="x-tx"><b>Sailkapena <span class="muted">· ${esc(t("rankTitle"))}</span></b><small class="x-rank-me">${esc(lg ? "…" : t("rankHubJoin"))}</small></span>
            <span class="x-arrow" aria-hidden="true">${document.documentElement.dir === "rtl" ? "‹" : "›"}</span>
          </button>`;
  }
  function loadRankHub() {
    const el = app.querySelector(".x-rank-me"), lg = socialGet().liga;
    if (!el || !lg) return;
    social("GET", `/v1/liga?sp=${ligaSp()}&week=${mondayOf()}`).then((r) => {
      if (!el.isConnected) return;
      if (!r.joined) { const o = socialGet(); delete o.liga; socialSet(o); el.textContent = t("rankHubJoin"); return; }
      el.textContent = r.me ? `${t("rankHubWeek", { n: r.me.rank, m: r.total })} · ${r.me.xp} XP` : t("ligaEmpty");
    }, () => { if (el.isConnected) el.textContent = t("rankTitle"); });
    ligaSoon();
  }

  /* Material extra ordenado: retos arriba en pequeño, gramática, novedades;
     lo ya terminado se pliega en «Hechas» para que la página no se llene. */
  function esaerakCard() {
    if (!ESAERAK.length) return "";
    const sample = ESAERAK.find((e) => e.id === "katurik") || ESAERAK[0];
    return `
          <div class="card esaera-card">
            <h3>📜 Esaera zaharrak <span class="muted">· ${t("esaerakSub")}</span></h3>
            ${sample ? `<p class="esaera-sample" dir="ltr" lang="eu">«${esc(sample.eu)}»</p>` : ""}
            <p class="small">${t("esaerakText")}</p>
            <button class="btn primary big" data-go="esaerak">${t("esaerakGo")}</button>
            <p class="small muted">${t("esaerakCount", { n: ESAERAK.length })}</p>
          </div>`;
  }
  function renderExtra() {
    return renderExtraHub();
  }

  function renderEsaerak() {
    const L = (arr) => inLang(arr);
    app.innerHTML = `
      <div class="screen">
        ${topbar()}
        <main class="page">
          <button class="link-btn back-link" data-go="extra/kultura">${document.documentElement.dir === "rtl" ? "→" : "←"} ${t("extraTitle")}</button>
          <div class="card hero">
            <h2>📜 Esaera zaharrak</h2>
            <p>${t("esaerakIntro")}</p>
          </div>
          ${EXTRA_FACTS.esaerak ? `<div class="card">${factBox(freshFact(extraFacts("esaerak")))}</div>` : ""}
          ${ESAERAK.map((e) => {
            const eq = L(e.eq);
            return `
          <div class="card esaera">
            <div class="esaera-head" dir="ltr">${speakerBtn(e.eu)}<b lang="eu">${esc(e.eu)}</b></div>
            <p class="kicker">${t("wordByWord")}</p>
            <div class="gloss" dir="ltr">${e.gl.map(([eu, tr]) => `<span class="gl"><b lang="eu">${esc(eu)}</b><small>${esc(L(tr) || tr[0])}</small></span>`).join("")}</div>
            ${eq ? `<p class="esaera-eq"><span class="kicker">${t("equivalent")}</span> ${esc(eq)}</p>` : ""}
            <p class="esaera-sense small muted">${eq ? "" : `<span class="kicker">${t("meaningIs")}</span> `}${esc(L(e.sense) || e.sense[0])}</p>
          </div>`; }).join("")}
          <p class="small muted center">${t("esaerakSource")}</p>
        </main>
        ${nav("extra")}
      </div>`;
  }

  /* ───────────────────────── Navegación y eventos ───────────────────────── */

  // La vista actual se guarda en una variable; la URL (#/...) solo se actualiza
  // cuando el navegador lo permite (en visores incrustados no se puede).
  let view = "";
  const hashView = () => { try { return location.hash.replace(/^#\/?/, ""); } catch (e) { return view; } };
  function setUrl(v) { try { if (location.hash !== "#/" + v) history.pushState(null, "", "#/" + v); } catch (e) { /* visor sin historial */ } }
  function go(v) { view = v; setUrl(v); route(); }
  function onUrlChange() { const h = hashView(); if (h !== view) { view = h; route(); } }

  function route() {
    hideSheet(); hideHint();
    const h = view;
    if (h === "sesion" && S) return renderSession();
    S = null;
    if (["repaso", "extra", "esaerak", "perfil", "extra/gramatika", "extra/jaiak", "extra/kultura", "erronkak", "sailkapena"].includes(h)) countOncePerDay(`seccion/${h}`);
    if (h === "repaso") renderReview();
    else if (h === "extra") renderExtra();
    else if (h === "extra/gramatika") renderExtraGram();
    else if (h === "extra/jaiak") renderJaiak();
    else if (h === "extra/kultura") renderKultura();
    else if (h === "erronkak") renderErronkak();
    else if (h === "sailkapena") renderSailkapena();
    else if (h === "esaerak") renderEsaerak();
    else if (h.startsWith("gram/")) renderGram(h.slice(5));
    else if (h === "perfil" || h.startsWith("perfil/")) renderProfile();
    else renderHome();
    window.scrollTo(0, 0);
  }

  function quitSession() {
    showSheet(`
      <div class="center">
        <h2>${t("quitTitle")}</h2>
        <p class="muted">${t("quitText")}</p>
        <div class="stack">
          <button class="btn primary big" data-act="close-sheet">${t("keepLearning")}</button>
          <button class="btn ghost danger" data-act="home">${t("quit")}</button>
        </div>
      </div>`, { modal: true });
  }

  document.addEventListener("click", (e) => {
    const tg = e.target;
    const hw = tg.closest(".hw");
    if (hw) { e.stopPropagation(); return pop && pop.textContent === hw.dataset.hint ? hideHint() : showHint(hw); }
    hideHint();

    const say = tg.closest("[data-say]");
    if (say) { e.stopPropagation(); return speak(say.dataset.say); }
    const slow = tg.closest("[data-say-slow]");
    if (slow) return speak(slow.dataset.saySlow, true);

    const gg = tg.closest("[data-gram-go]");
    if (gg) return startSession("gram", gramList().find((g) => g.id === gg.dataset.gramGo));
    const gk = tg.closest("[data-gram-ok]");
    if (gk) { state.seen["gr:" + gk.dataset.gramOk] = dayStr(); save(); persist(); return go("extra"); }
    const goto = tg.closest("[data-go]");
    if (goto) { if (goto.tagName === "A") e.preventDefault(); return go(goto.dataset.go); }
    const ot = tg.closest("[data-open-to]");
    if (ot) {
      const l = lessons.find((x) => x.id === ot.dataset.openTo);
      if (!l) return;
      if (l.index > lessonIdx(state.openTo)) state.openTo = l.id;
      save(); persist(); hideSheet(); toast(t("openedTo"));
      if (view === "") { const y = window.scrollY; renderHome(); window.scrollTo(0, y); }
      return lessonSheet(l);
    }
    const un = tg.closest("[data-unlock]");
    if (un) {
      state.unlockAll = true; save(); hideSheet(); toast(t("unlocked"));
      if (view === "") { const y = window.scrollY; renderHome(); window.scrollTo(0, y); }
      return lessonSheet(lessons.find((l) => l.id === un.dataset.unlock));
    }
    const node = tg.closest("[data-lesson]");
    if (node) return lessonSheet(lessons.find((l) => l.id === node.dataset.lesson));
    const pf = tg.closest("[data-profile]");
    if (pf) { if (pf.dataset.profile === PROFILES.active) return hideSheet(); return switchProfile(pf.dataset.profile); }
    const dp = tg.closest("[data-delprofile]");
    if (dp) return deleteProfileSheet(dp.dataset.delprofile);
    const dy = tg.closest("[data-delyes]");
    if (dy) {
      const id = dy.dataset.delyes;
      if (id !== PROFILES.active && id !== "0" || (id === "0" && PROFILES.active !== "0")) {
        try { localStorage.removeItem(storeOf(id)); } catch (e) { /* */ }
        PROFILES.ids = PROFILES.ids.filter((x) => x !== id);
        if (id === "0") PROFILES.ids.unshift("0"); // la ranura 0 queda vacía y se reutiliza
        writeProfiles();
      }
      return profilesSheet();
    }
    const lb = tg.closest("[data-lang]");
    if (lb) return setLang(lb.dataset.lang);
    const g = tg.closest("[data-guide]");
    if (g) return guideSheet(COURSE.units.find((u) => u.id === g.dataset.guide));
    const rc = tg.closest("[data-recap]");
    if (rc) return recapSheet(COURSE.units.find((u) => u.id === rc.dataset.recap));
    const rs = tg.closest("[data-recap-screen]");
    if (rs) return recapScreen(COURSE.units.find((u) => u.id === rs.dataset.recapScreen));
    const rsh = tg.closest("[data-reto-share]");
    if (rsh) return SOCIAL ? shareRetoCode(rsh.dataset.retoShare, rsh.dataset.retoCode) : shareReto(rsh.dataset.retoShare);
    const bj = tg.closest("[data-board-join]");
    if (bj) { const [code, sc, tt] = bj.dataset.boardJoin.split("|"); return retoBoardJoin(code, +sc, +tt, bj.closest(".reto-join")); }
    const ro = tg.closest("[data-reto-out]");
    if (ro) { const d = ro.closest(".my-reto"); return social("DELETE", "/v1/reto/" + ro.dataset.retoOut).then(() => loadMyBoard(d), () => toast(t("retoOffline"))); }
    const lgb = tg.closest("[data-liga-board]");
    if (lgb) {
      ligaBoard = lgb.dataset.ligaBoard;
      for (const c of app.querySelectorAll("[data-liga-board]")) { c.classList.toggle("on", c === lgb); c.setAttribute("aria-selected", c === lgb); }
      return loadLiga(socialGet().liga);
    }
    const ra = tg.closest("[data-reto-again]");
    if (ra) return shareCodeOnly(ra.dataset.retoAgain);
    const mr = tg.closest(".my-reto > summary");
    if (mr) { const d = mr.parentElement; setTimeout(() => d.open && loadMyBoard(d), 0); }
    const cd = tg.closest("[data-card]");
    if (cd) { const l = lessons.find((x) => x.id === cd.dataset.card); return l && shareCard(l).catch(() => toast("😕")); }
    const st = tg.closest("[data-start]");
    if (st) return startSession("lesson", lessons.find((l) => l.id === st.dataset.start));
    if (tg.closest("#check")) return onCheck();

    const act = tg.closest("[data-act]");
    if (!act) return;
    switch (act.dataset.act) {
      case "close-sheet": return hideSheet();
      case "jump": return app.querySelector(".node.current")?.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      case "quit": return quitSession();
      case "home": if (S && S.kind) count(S.kind === "lesson" ? `abandona/${S.lesson.id}` : `abandona/${S.kind}`, true); hideSheet(); S = null; if (window.__danokReloadIfPending) window.__danokReloadIfPending(); return go("");
      case "retry": { const s = S; hideSheet(); return s.kind === "reto" ? startChallenge(s.challenge) : startSession(s.kind, s.lesson); }
      case "reto-go": { const c = pendingReto(); if (c) c.code = pendingRetoCode(); return c ? startChallenge(c) : go(""); }
      case "reto-no": clearReto(); return go("");
      case "reto-app": return retoToApp();
      case "reto-make": {
        const id = (app.querySelector(".reto-pick") || {}).value;
        if (!retoSrc(id)) return;
        count("reto/creado", true);
        return startChallenge({ l: id, p: 1, s: null, n: 0, m: "" });
      }
      case "reto-paste": {
        try { return navigator.clipboard.readText().then((x) => retoPaste(x || ""), () => retoPaste(null)); } catch (e) { return retoPaste(null); }
      }
      case "liga-leave": return ligaLeave();
      case "reto-paste-go": { const v = (document.getElementById("retoIn") || {}).value || ""; return retoPaste(v); }
      case "practice": return startSession("practice");
      case "street": return startSession("street");
      case "gabonak": return startSession("gabonak");
      case "reset":
        return showSheet(`
          <div class="center">
            <h2>${t("resetTitle")}</h2>
            <p class="muted">${t("resetText")}</p>
            <div class="stack">
              <button class="btn ghost" data-act="close-sheet">${t("cancel")}</button>
              <button class="btn primary big danger-fill" data-act="reset-yes">${t("resetYes")}</button>
            </div>
          </div>`, { modal: true });
      case "can-listen": {
        const back = S && S.queue[0] && S.queue[0].listenBack;
        if (!back || S.answered) return;
        S.queue[0] = back;
        return renderSession();
      }
      case "type-hint": {
        const cur = S && S.queue[0];
        if (!cur || (cur.type !== "type" && cur.type !== "dict") || S.answered) return;
        S.queue[0] = hintEx(cur);
        return renderSession();
      }
      case "type-back": {
        const back = S && S.queue[0] && S.queue[0].hintBack;
        if (!back || S.answered) return;
        S.queue[0] = back;
        return renderSession();
      }
      case "install-sheet": return installSheet();
      case "browser-ok":
        try { localStorage.setItem(BROWSER_OK, "1"); localStorage.setItem(SHEET_KEY, dayStr()); } catch (e) { /* */ }
        return renderHome();
      case "install": {
        const ev = installEvent; if (!ev) return;
        hideSheet();
        ev.prompt();
        (ev.userChoice || Promise.resolve({})).then((c) => { installEvent = null; if (c.outcome === "accepted") { app.querySelector(".install")?.remove(); if (!document.querySelector(".installed-done")) afterInstalled(); } }).catch(() => {});
        return;
      }
      case "install-later":
        try { localStorage.setItem(INSTALL_KEY, String(Date.now())); } catch (e) { /* */ }
        return act.closest(".install").remove();
      case "toggle-autoplay": {
        state.autoplay = !state.autoplay; save();
        act.classList.toggle("on", state.autoplay);
        act.setAttribute("aria-pressed", String(state.autoplay));
        act.innerHTML = state.autoplay ? ICON.speaker : ICON.speakerOff;
        if (!state.autoplay) { if (playing) { playing.pause(); playing = null; } try { speechSynthesis.cancel(); } catch (e) { /* */ } }
        return toast(state.autoplay ? t("autoplayOn") : t("autoplayOff"));
      }
      case "profiles": return profilesSheet();
      case "new-profile": return newProfile();
      case "no-account": return route();
      case "name-skip": state.nameAsked = true; save(); return go("");
      case "news-ok": newLessons = 0; return act.closest(".news").remove();
      case "backup": return backupSheet();
      case "audio-download": count("audio-descargado", true); return downloadAudio();
      case "audio-delete": return deleteAudio();
      case "copy-code": {
        const ta = document.getElementById("code");
        const manual = () => {
          ta.removeAttribute("readonly"); ta.focus(); ta.setSelectionRange(0, ta.value.length);
          let done = false;
          try { done = document.execCommand("copy"); } catch (e) { done = false; }
          ta.setAttribute("readonly", "");
          toast(done ? t("copied") : t("copyFail"));
        };
        try { navigator.clipboard.writeText(ta.value).then(() => toast(t("copied")), manual); } catch (e) { manual(); }
        return;
      }
      case "download-code": return downloadBackup();
      case "restore": return restoreSheet();
      case "restore-yes": return restoreFrom(document.getElementById("code").value);
      case "cloud-on": return cloudEnable(act);
      case "cloud-link": return cloudLinkSheet();
      case "cloud-google": return cloudGoogleSheet();
      case "push-on": { const sel = document.querySelector("[data-push-time]"); return pushOn(sel ? fromHhmm(sel.value) : 19 * 60); }
      case "push-off": return pushOff();
      case "version-tap": { versionTaps = (versionTaps || 0) + 1; clearTimeout(versionTapT); versionTapT = setTimeout(() => { versionTaps = 0; }, 1500); if (versionTaps >= 5) { versionTaps = 0; setNoCount(!noCount()); } return; }
      case "cloud-link-yes": return cloudLink(document.getElementById("cloud-code").value, act);
      case "cloud-code": return cloudCodeSheet(false);
      case "cloud-off": return cloudOffSheet();
      case "cloud-off-local": return cloudDisable(false, act);
      case "cloud-off-delete": return cloudDisable(true, act);
      case "cloud-sync":
        busy(act, true);
        return cloudSync(true).then((ok) => { busy(act, false); toast(t(ok ? "cloudSynced" : "cloudFail")); const st = document.querySelector("[data-cloud-status]"); if (st && cloud) st.textContent = ok ? t("cloudStatus", { when: ago(cloud.at) }) : t("cloudErr"); });
      case "reset-yes":
        {
          const keep = { lang: state.lang, seenLessons: lessons.length, name: state.name, nameAsked: state.nameAsked };
          for (const k of Object.keys(state)) delete state[k];
          Object.assign(state, defaults(), keep);
          save();
          go("");
        }
    }
  });

  document.addEventListener("submit", (e) => {
    const sf = e.target.closest && e.target.closest("[data-form]");
    if (sf) {
      e.preventDefault();
      if (sf.dataset.form === "reto-code") {
        const c = retoCodeOf(sf.querySelector("input").value);
        return RETO_CODE_RE.test(c) ? openRetoCode(c) : toast(t("retoCodeBad"));
      }
      if (sf.dataset.form === "liga-join") return ligaJoin(sf.querySelector("input").value);
      return;
    }
    const f = e.target.closest && e.target.closest("[data-nameform]");
    if (!f) return;
    e.preventDefault();
    state.name = cleanName(f.elements.name.value);
    state.nameAsked = true;
    save();
    if (f.dataset.nameform === "first") return go("");
    f.elements.name.value = state.name;
    f.elements.name.blur();
    toast(state.name ? withName(t("nameSaved")) : t("nameSaved"));
  });

  document.addEventListener("change", (e) => {
    if (e.target.matches && e.target.matches("[data-push-time]")) {
      const m = fromHhmm(e.target.value);
      if (!push || m === push.time) return;
      push.time = m; pushStore();
      return pushRefresh(true).then(() => { toast(t("pushIsOn", { time: hhmm(push.time) })); if (view.startsWith("perfil")) renderProfile(); });
    }
    if (e.target.matches && e.target.matches("[data-setlang]")) return setLang(e.target.value);
    if (e.target.matches && e.target.matches("[data-setlevel]")) {
      state.level = ["soft", "normal", "hard"].includes(e.target.value) ? e.target.value : "normal";
      save();
      const sub = document.querySelector(".level-sub");
      if (sub) sub.textContent = t("levelSub_" + state.level);
      return;
    }
    const k = e.target.dataset && e.target.dataset.setting;
    if (!k) return;
    state[k] = e.target.checked;
    save();
    if (k === "unlockAll") toast(state[k] ? t("unlocked") : t("lockedOrder"));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { hideHint(); if (document.querySelector(".sheet-wrap:not(.modal)")) hideSheet(); return; }
    if (!S || document.querySelector(".sheet-wrap")) return;
    if (e.target.tagName === "TEXTAREA" || e.target.tagName === "INPUT") return;
    // Enter sobre otro botón (opción, ficha, salir…) hace lo de ese botón.
    if ((e.key === "Enter" || e.key === " ") && e.target.closest && e.target.closest("button, a, [tabindex]") && e.target.id !== "check") return;
    if (e.key === "Enter") { e.preventDefault(); onCheck(); return; }
    if (!S.answered && S.ctrl && S.ctrl.key) S.ctrl.key(e.key);
  });

  window.addEventListener("hashchange", onUrlChange);
  window.addEventListener("resize", () => { if (app.querySelector(".home")) drawTrails(); });
  window.addEventListener("popstate", onUrlChange);
  window.addEventListener("scroll", hideHint, { passive: true });

  if (!NATIVE && "serviceWorker" in navigator && location.protocol.startsWith("http") && !document.documentElement.dataset.single) {
    // Actualización automática: al volver a la app se busca versión nueva; cuando
    // el service worker nuevo toma el control, se recarga (salvo en mitad de una lección).
    const hadController = !!navigator.serviceWorker.controller;
    let pendingReload = false;
    const reloadNow = () => { if (S) { pendingReload = true; return; } try { location.reload(); } catch (e) { /* */ } };
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadController) reloadNow(); });
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((reg) => {
      const check = () => { if (document.visibilityState === "visible") reg.update().catch(() => {}); };
      document.addEventListener("visibilitychange", check);
      window.addEventListener("focus", check);
      window.__danokReloadIfPending = () => { if (pendingReload && !S) location.reload(); };
    }).catch(() => {});
  }

  // Solo para pruebas automáticas (?debug en la URL).
  if (window.DANOK_DEBUG || /[?&]debug\b/.test(location.search)) {
    window.__danok = { mergeProgress, cloudSync, cloud: () => cloud, renderSession, finishSession, nextExercise, buildEx, matchEx, current: () => S && S.queue[0], session: () => S, lessonExercises, practiceExercises, interleaved, recapScreen, audioSheet, audioStats, downloadAudio, wantedAudio, lessons, items, state, srsOf, dueItems, srsAnswer, startSession };
  }

  /* ───────────────────────── Actualizaciones de la app nativa ─────────────────────────
     La app (carpeta app/) trae la web dentro. Al abrirla mira app-update.json en la web (lo escribe
     deploy.mjs) y, si hay versión nueva, baja solo los ficheros que han cambiado (plugin
     @capgo/capacitor-updater, sin su nube ni estadísticas). La aplica al volver a la app o al abrirla,
     nunca en mitad de una lección. Si la versión nueva no llega a arrancar (notifyAppReady), el plugin
     vuelve solo a la anterior. Si el contenido necesita una app más nueva (minShell), no se actualiza. */
  const UPDATER = NATIVE && !SINGLE ? ((window.Capacitor || {}).Plugins || {}).CapacitorUpdater : null;
  const UPDATE_URL = "https://danokeuskaraz.github.io/app-update.json";
  const UPDATE_NEXT = "danok-dev:app-next";
  // Versión que se está estrenando y, si no llegó a arrancar (el plugin volvió atrás), la que falló:
  // esa no se vuelve a descargar (si no, se rompería en cada vuelta). La siguiente versión sí.
  const UPDATE_TRYING = "danok-dev:app-trying", UPDATE_FAILED = "danok-dev:app-failed";
  const newer = (a, b) => typeof a === "string" && typeof b === "string" && a > b; // "2026.12.29q" > "2026.12.29p"
  function appUpdateApply() {
    if (!UPDATER || S) return;
    let n = null;
    try { n = JSON.parse(localStorage.getItem(UPDATE_NEXT) || "null"); } catch (e) { /* */ }
    if (!n || !n.id || !newer(n.version, COURSE.version)) return;
    try { localStorage.removeItem(UPDATE_NEXT); localStorage.setItem(UPDATE_TRYING, n.version); } catch (e) { /* */ }
    UPDATER.set({ id: n.id }).catch(() => {}); // recarga la vista con la versión nueva
  }
  let updBusy = false;
  async function appUpdateCheck() {
    if (!UPDATER || updBusy || navigator.onLine === false) return;
    updBusy = true;
    try {
      let url = UPDATE_URL;
      try { if (BETA) url = localStorage.getItem("danok-dev:update-url") || url; } catch (e) { /* */ }
      const res = await fetch(url, { cache: "no-store", credentials: "omit" });
      if (!res.ok) return;
      const m = await res.json();
      if (!m || !Array.isArray(m.files) || !newer(m.version, COURSE.version)) return;
      try { if (localStorage.getItem(UPDATE_FAILED) === m.version) return; } catch (e) { /* */ }
      const builtin = ((await UPDATER.getBuiltinVersion()) || {}).version || "";
      if (m.minShell && newer(m.minShell, builtin)) return; // hace falta instalar la app nueva
      const { bundles = [] } = (await UPDATER.list()) || {};
      let b = bundles.find((x) => x.version === m.version && x.status !== "error");
      if (!b) b = await UPDATER.download({ version: m.version, url, manifest: m.files });
      if (!b || !b.id) return;
      try { localStorage.setItem(UPDATE_NEXT, JSON.stringify({ id: b.id, version: m.version })); } catch (e) { /* */ }
      // Las versiones descargadas que ya no sirven se borran.
      const cur = (((await UPDATER.current()) || {}).bundle || {}).id;
      for (const x of bundles) if (x.id !== b.id && x.id !== cur && x.id !== "builtin") UPDATER.delete({ id: x.id }).catch(() => {});
    } catch (e) { /* sin red o sin plugin: ya se intentará */ } finally { updBusy = false; }
  }
  if (UPDATER) {
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") { appUpdateApply(); setTimeout(appUpdateCheck, 3000); }
    });
  }

  view = hashView();
  if (view === "sesion") view = "";
  route();
  // La versión ha arrancado bien: el plugin ya no volverá a la anterior.
  if (UPDATER) {
    UPDATER.notifyAppReady().catch(() => {});
    try {
      const trying = localStorage.getItem(UPDATE_TRYING);
      if (trying) { localStorage.removeItem(UPDATE_TRYING); if (trying !== COURSE.version) localStorage.setItem(UPDATE_FAILED, trying); }
    } catch (e) { /* */ }
    appUpdateApply(); setTimeout(appUpdateCheck, 5000); }
  setTimeout(() => { try { maybeCloudSheet(); } catch (e) { /* */ } }, 2500);
  setTimeout(() => pushRefresh(), 4000);
  setTimeout(() => { try { if (state.lang) countReturn(); } catch (e) { /* */ } }, 3000);
  if (CLOUD_OK && cloud) cloudSync(true);
})();
