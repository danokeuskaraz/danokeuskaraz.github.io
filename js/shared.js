/*
 * Utilidades compartidas de Danok entre la app, la página de revisión, la de grabación
 * y los scripts de Node. No depende del DOM.
 */
(function (root) {
  "use strict";

  const PUNCT = /[¿?¡!.,;:"“”„«»‹›()…؟،؛]/g;

  /** Normaliza un texto para comparar respuestas. */
  function normalize(s) {
    return String(s)
      .toLowerCase()
      .replace(/œ/g, "oe").replace(/æ/g, "ae").replace(/ß/g, "ss")
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      // Árabe: sin vocales cortas ni tatweel, y hamza/ta marbuta/alif maqsura unificadas.
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
      .replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627").replace(/\u0629/g, "\u0647").replace(/\u0649/g, "\u064A")
      .replace(PUNCT, " ")
      .replace(/[-–—]/g, " ")
      .replace(/['’]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  /** Nombre de fichero de audio para un texto en euskera: "Egun on!" → "egun-on". */
  function audioSlug(s) {
    return normalize(s).replace(/ñ/g, "n").replace(/[^a-z0-9 ]/g, "").trim().replace(/ /g, "-");
  }

  const split = (s) => String(s).split("|").map((x) => x.trim()).filter(Boolean);

  /**
   * Devuelve una lista plana de lecciones y elementos (palabras y frases)
   * con claves estables, a partir de window.COURSE.
   */
  function flatten(course) {
    const lessons = [];
    const items = [];
    course.units.forEach((unit, ui) => {
      unit.index = ui;
      unit.lessons.forEach((lesson, li) => {
        lesson.unit = unit;
        lesson.indexInUnit = li;
        lesson.index = lessons.length;
        lesson.facts = [].concat(lesson.fact || []).filter(Boolean);
        const sm = (course.summits || [])[lesson.index];
        lesson.summit = sm ? { name: sm[0], m: sm[1], where: sm[2], note: sm[3] || "" } : null;
        const mk = (kind) => (arr, i) => {
          const item = {
            key: `${lesson.id}:${kind}${i + 1}`,
            kind: kind === "w" ? "word" : "sentence",
            eu: split(arr[0]),
            es: split(arr[1]),
            hint: arr[2] || "",
            lesson
          };
          items.push(item);
          return item;
        };
        lesson.wordItems = lesson.words.map(mk("w"));
        lesson.sentenceItems = lesson.sentences.map(mk("s"));
        lessons.push(lesson);
      });
    });
    return { lessons, items };
  }

  /** Lista única de textos en euskera que necesitan audio. */
  function audioTexts(course) {
    const { items } = flatten(course);
    const seen = new Map();
    // Todas las formas aceptadas en euskera (la principal y las alternativas «a|b»): cada una con su audio.
    for (const it of items) for (const text of it.eu) {
      const slug = audioSlug(text);
      if (slug && !seen.has(slug)) seen.set(slug, { slug, text, es: it.es[0], key: it.key, unit: it.lesson.unit.index });
    }
    return [...seen.values()];
  }

  /** Markdown mínimo para las explicaciones de cada unidad. */
  function miniMarkdown(src, esc) {
    const inline = (t) => esc(t)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>");
    const out = [];
    let list = null;
    for (const raw of String(src).split("\n")) {
      const line = raw.trim();
      if (line.startsWith("- ")) {
        if (!list) { list = []; }
        list.push(`<li>${inline(line.slice(2))}</li>`);
        continue;
      }
      if (list) { out.push(`<ul>${list.join("")}</ul>`); list = null; }
      if (line) out.push(`<p>${inline(line)}</p>`);
    }
    if (list) out.push(`<ul>${list.join("")}</ul>`);
    return out.join("");
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  /** Distancia de edición (para perdonar pequeñas erratas al escribir). */
  function levenshtein(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[n];
  }

  /**
   * Pone el curso en otro idioma de origen: sustituye los textos en castellano
   * (significados, pistas, explicaciones, datos curiosos y notas de las cimas)
   * por los de la traducción T (formato de i18n/xx.json). Lo que falte se queda en castellano.
   */
  function localize(course, T) {
    if (!T) return course;
    const pick = (v, d) => (v == null || v === "" ? d : v);
    for (const u of course.units) {
      const tu = (T.units || {})[u.id] || {};
      u.subtitle = pick(tu.subtitle, u.subtitle);
      u.tip = pick(tu.tip, u.tip);
      if (u.recap && Array.isArray(tu.recap)) u.recap.points.forEach((pt, i) => { pt[1] = pick(tu.recap[i], pt[1]); });
      for (const l of u.lessons) {
        const tl = (T.lessons || {})[l.id] || {};
        l.es = pick(tl.subtitle, l.es);
        if (Array.isArray(tl.facts) && tl.facts.length) l.fact = tl.facts.slice();
        l.words.forEach((w, i) => {
          const k = `${l.id}:w${i + 1}`;
          w[1] = pick((T.items || {})[k], w[1]);
          if (w[2]) w[2] = pick((T.hints || {})[k], w[2]);
        });
        l.sentences.forEach((s, i) => { s[1] = pick((T.items || {})[`${l.id}:s${i + 1}`], s[1]); });
      }
    }
    for (const s of course.summits || []) if (s[3]) s[3] = pick((T.summits || {})[s[0]], s[3]);
    return course;
  }

  root.Danok = { normalize, audioSlug, split, flatten, audioTexts, miniMarkdown, escapeHtml, levenshtein, localize };
})(typeof window !== "undefined" ? window : globalThis);
