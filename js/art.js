/*
 * Ilustraciones de Danok: Betizu (la mascota) y el pastor vasco (el guía).
 * Todo en SVG, sin ficheros externos.
 */
(function (root) {
  "use strict";

  const C = {
    coat: "#B4532A", coatDark: "#8E3D1C", muzzle: "#EDCBA6", horn: "#F4E7CC", hornLine: "#D8C29B",
    ink: "#2A1A12", cheek: "#F08A6B", bell: "#E2B23C", bellDark: "#B88A1E",
    dog: "#C98A45", dogDark: "#A8692C", dogLight: "#F2DAB2", dogInner: "#E9B98B", scarf: "#C83A2E", tongue: "#E8697A"
  };

  const eyes = (mood, lx, rx, y, r) => {
    if (mood === "happy") {
      return `<path d="M${lx - r} ${y + 1} Q${lx} ${y - r - 1} ${lx + r} ${y + 1}" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>
              <path d="M${rx - r} ${y + 1} Q${rx} ${y - r - 1} ${rx + r} ${y + 1}" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`;
    }
    const rr = mood === "wow" ? r + 1 : r;
    let out = `<circle cx="${lx}" cy="${y}" r="${rr}" fill="${C.ink}"/><circle cx="${rx}" cy="${y}" r="${rr}" fill="${C.ink}"/>
               <circle cx="${lx + 1.6}" cy="${y - 1.8}" r="1.7" fill="#fff"/><circle cx="${rx + 1.6}" cy="${y - 1.8}" r="1.7" fill="#fff"/>`;
    if (mood === "sad") {
      out += `<path d="M${lx - 6} ${y - 6} L${lx + 5} ${y - 10}" stroke="${C.ink}" stroke-width="2.6" stroke-linecap="round"/>
              <path d="M${rx + 6} ${y - 6} L${rx - 5} ${y - 10}" stroke="${C.ink}" stroke-width="2.6" stroke-linecap="round"/>`;
    }
    return out;
  };

  /** Betizu. mood: neutral | happy | sad | wow */
  function betizu(mood = "neutral", size = 64, title = "Betizu") {
    const mouth = {
      neutral: `<path d="M53 90 Q60 94 67 90" fill="none" stroke="${C.ink}" stroke-width="2.6" stroke-linecap="round"/>`,
      happy: `<path d="M51 88 Q60 97 69 88" fill="none" stroke="${C.ink}" stroke-width="2.8" stroke-linecap="round"/>`,
      sad: `<path d="M53 93 Q60 87 67 93" fill="none" stroke="${C.ink}" stroke-width="2.6" stroke-linecap="round"/>`,
      wow: `<ellipse cx="60" cy="91" rx="5" ry="4.5" fill="${C.ink}"/>`
    }[mood] || "";
    const cheeks = mood === "happy" || mood === "wow"
      ? `<circle cx="38" cy="70" r="4.5" fill="${C.cheek}" opacity=".45"/><circle cx="82" cy="70" r="4.5" fill="${C.cheek}" opacity=".45"/>` : "";
    return `<svg class="art betizu ${mood}" width="${size}" height="${size}" viewBox="0 0 120 120" role="img" aria-label="${title}">
      <path d="M42 34 C30 31 21 22 20 8 C26 17 34 21 46 25 Z" fill="${C.horn}" stroke="${C.hornLine}" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M78 34 C90 31 99 22 100 8 C94 17 86 21 74 25 Z" fill="${C.horn}" stroke="${C.hornLine}" stroke-width="1.5" stroke-linejoin="round"/>
      <ellipse cx="23" cy="50" rx="13" ry="6.5" transform="rotate(-18 23 50)" fill="${C.coatDark}"/>
      <ellipse cx="24" cy="50" rx="7" ry="3" transform="rotate(-18 24 50)" fill="${C.muzzle}" opacity=".7"/>
      <ellipse cx="97" cy="50" rx="13" ry="6.5" transform="rotate(18 97 50)" fill="${C.coatDark}"/>
      <ellipse cx="96" cy="50" rx="7" ry="3" transform="rotate(18 96 50)" fill="${C.muzzle}" opacity=".7"/>
      <path d="M58 104 L58 96 M62 104 L62 96" stroke="${C.coatDark}" stroke-width="2"/>
      <path d="M52 103 h16 l-2 10 h-12 z" fill="${C.bell}" stroke="${C.bellDark}" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M30 48 C30 30 44 22 60 22 C76 22 90 30 90 48 L88 76 C86 88 76 98 60 98 C44 98 34 88 32 76 Z" fill="${C.coat}"/>
      <path d="M49 27 C52 17 57 24 60 16 C63 24 68 17 71 27 Z" fill="${C.coatDark}"/>
      <ellipse cx="60" cy="84" rx="23" ry="15" fill="${C.muzzle}"/>
      <ellipse cx="52" cy="81" rx="2.8" ry="3.6" fill="${C.coatDark}"/>
      <ellipse cx="68" cy="81" rx="2.8" ry="3.6" fill="${C.coatDark}"/>
      ${eyes(mood, 47, 73, 57, 5)}
      ${cheeks}
      ${mouth}
    </svg>`;
  }

  /** El pastor vasco (euskal artzain txakurra). mood: happy | neutral */
  function txakur(mood = "happy", size = 64, title = "Artzain txakurra") {
    return `<svg class="art txakur ${mood}" width="${size}" height="${size}" viewBox="0 0 120 120" role="img" aria-label="${title}">
      <path d="M37 46 L25 12 L55 30 Z" fill="${C.dogDark}" stroke-linejoin="round"/>
      <path d="M37 41 L31 22 L48 32 Z" fill="${C.dogInner}"/>
      <path d="M83 46 L95 12 L65 30 Z" fill="${C.dogDark}" stroke-linejoin="round"/>
      <path d="M83 41 L89 22 L72 32 Z" fill="${C.dogInner}"/>
      <path d="M25 12 L33 24 L37 16 Z" fill="${C.dog}"/>
      <path d="M95 12 L87 24 L83 16 Z" fill="${C.dog}"/>
      <path d="M40 92 L80 92 L60 112 Z" fill="${C.scarf}" stroke="#A52A20" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M31 54 C31 36 44 27 60 27 C76 27 89 36 89 54 C89 75 78 94 60 94 C42 94 31 75 31 54 Z" fill="${C.dog}"/>
      <path d="M60 27 C55 36 55 46 60 58 C65 46 65 36 60 27 Z" fill="${C.dogLight}" opacity=".55"/>
      <ellipse cx="60" cy="76" rx="18" ry="14" fill="${C.dogLight}"/>
      ${eyes(mood === "happy" ? "neutral" : mood, 47, 73, 54, 4.6)}
      <ellipse cx="60" cy="67" rx="6.5" ry="4.8" fill="${C.ink}"/>
      <path d="M60 71 L60 77 M60 77 Q54 82 49 78 M60 77 Q66 82 71 78" fill="none" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round"/>
      ${mood === "happy" ? `<path d="M55.5 80 Q60 92 64.5 80 Z" fill="${C.tongue}"/>` : ""}
    </svg>`;
  }

  /** Silueta de montes para decorar las cabeceras de unidad. */
  function mountains() {
    return `<svg class="mountains" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 60 L0 42 L28 22 L46 34 L76 8 L104 30 L122 18 L150 40 L172 26 L200 38 L200 60 Z" fill="currentColor" opacity=".18"/>
      <path d="M0 60 L0 50 L34 36 L58 46 L92 28 L126 48 L160 36 L200 50 L200 60 Z" fill="currentColor" opacity=".22"/>
    </svg>`;
  }

  /** Logotipo: Betizu + «Danok». */
  function logo(size = 34) {
    return `<span class="logo-mark" style="width:${size}px;height:${size}px">${betizu("happy", size * 0.86, "Danok")}</span>`;
  }

  root.DanokArt = { betizu, txakur, mountains, logo };
})(typeof window !== "undefined" ? window : globalThis);
