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

  /** Negrita y cursiva bien anidadas aunque se mezclen («*Bilbo**n***»): para Gramatika-txokoa.
      Se pasa como «esc» a miniMarkdown, que ya no encuentra asteriscos que tocar. */
  function richInline(t) {
    const open = [], out = [];
    const tag = { "**": "strong", "*": "em" };
    const src = escapeHtml(String(t));
    for (let i = 0; i < src.length; i++) {
      const mk = src.startsWith("**", i) ? "**" : src[i] === "*" ? "*" : null;
      if (!mk) { out.push(src[i]); continue; }
      if (mk === "**") i++;
      const at = open.lastIndexOf(mk);
      if (at < 0) { open.push(mk); out.push(`<${tag[mk]}>`); continue; }
      const reopen = open.slice(at + 1);
      for (const m of open.slice(at).reverse()) out.push(`</${tag[m]}>`);
      open.length = at;
      for (const m of reopen) { open.push(m); out.push(`<${tag[m]}>`); }
    }
    for (const m of open.reverse()) out.push(`</${tag[m]}>`);
    return out.join("").replace(/<(strong|em)><\/\1>/g, "");
  }

  /* El euskera no marca género: «pozik nago» vale para «contento» y «contenta».
     Si las alternativas de la traducción traen las dos formas, se enseñan juntas
     («Estoy contento/a.») y se aceptan las dos al corregir, como siempre. */
  const GENDER = {
    es: { ends: [["o", "a"], ["os", "as"], ["", "a"], ["es", "as"], ["ón", "ona", "a"], ["ín", "ina", "a"], ["és", "esa", "a"]], words: [["el", "la"], ["los", "las"], ["lo", "la"], ["ellos", "ellas"], ["él", "ella"]], not: "perdón partido eso esto llevarlo tomarlo" },
    it: { ends: [["o", "a"], ["i", "e"]], words: [["il", "la"], ["lo", "la"], ["i", "le"], ["gli", "le"]], not: "preferisci prendi senti vieni vivi previsioni cioccolato legno portarlo prenderlo" },
    fr: { ends: [["", "e"], ["s", "es"], ["x", "se"], ["f", "ve"], ["", "ne"], ["er", "ère"], ["eur", "euse"]], words: [["le", "la"], ["il", "elle"], ["ils", "elles"]] },
    de: { ends: [["", "in"], ["", "innen"]], words: [] },
    ar: { ends: [["", "ة"], ["ون", "ات"], ["ين", "ات"], ["ا", "ة"]], words: [["هم", "هن"], ["هو", "هي"]], not: "تفاح التفاح جبن الجبن وجبنا الدجاج دجاج سمك حفل ليل رقص" }
  };
  const LETTER = /[\p{L}\p{M}]/u;
  /** Si a (masculino) y b (femenino) son la misma palabra en los dos géneros, devuelve «a/sufijo». */
  function genderWord(a, b, g) {
    if (a === b) return a;
    const la = a.toLowerCase(), lb = b.toLowerCase();
    const whole = g.words.some(([m, f]) => la === m && lb === f) ? a + "/" + b : null;
    let p = 0;
    while (p < a.length && p < b.length && a[p] === b[p]) p++;
    let s = 0;
    while (s < a.length - p && s < b.length - p && a[a.length - 1 - s] === b[b.length - 1 - s]) s++;
    // Lo común del final que todavía es palabra va con la terminación (nuev-os / nuev-as).
    while (s > 0 && LETTER.test(a[a.length - s])) s--;
    const ma = a.slice(p, a.length - s), fb = b.slice(p, b.length - s);
    const bare = la.replace(/[^\p{L}\p{M}']/gu, "");
    if (g.not && (" " + g.not + " ").includes(" " + bare + " ")) return whole;
    const end = p >= 2 && LETTER.test(a[p - 1]) && g.ends.find(([m, f]) => ma === m && fb === f);
    if (!end) return whole;
    return a.slice(0, a.length - s) + "/" + (end[2] || fb) + a.slice(a.length - s);
  }
  function genderPair(a, b, lang) {
    const g = GENDER[lang];
    if (!g) return null;
    const ta = a.split(" "), tb = b.split(" ");
    if (ta.length !== tb.length || a === b) return null;
    const out = [];
    for (let i = 0; i < ta.length; i++) {
      const w = genderWord(ta[i], tb[i], g);
      if (w == null) return null;
      out.push(w);
    }
    return out.join(" ");
  }
  /** Lista de significados para enseñar: las parejas masculino/femenino van juntas. */
  function genderJoin(list, lang) {
    const used = new Set(), out = [];
    list.forEach((a, i) => {
      if (used.has(i)) return;
      for (let j = i + 1; j < list.length; j++) {
        if (used.has(j)) continue;
        const both = genderPair(a, list[j], lang) || genderPair(list[j], a, lang);
        if (both) { used.add(j); out.push(both); return; }
      }
      out.push(a);
    });
    return out;
  }

  root.Danok = { normalize, audioSlug, split, flatten, audioTexts, miniMarkdown, escapeHtml, levenshtein, localize, genderJoin, richInline };
})(typeof window !== "undefined" ? window : globalThis);
