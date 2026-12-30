/* Animations du chapitre 2 — 4ème — "Atomes et molécules"
   Atomes, molécules, équations, conservation de la masse. Outils communs : S4 (animations-scenes-4eme.js). */

const ch2Pastille = (x, y, el, txt, v) => S4.atome(x + 11, y, 10, el, true) + S4.T(x + 30, y + 5, txt, { a: "start", s: 15 }) + (v ? S4.T(x + 200, y + 6, v, { a: "end", h: 1, s: 19 }) : "");

/* ---------- Les signes d'une transformation chimique, la conservation de la masse ----------
   Le flacon est fermé par un ballon : le gaz formé reste sur la balance. */
function initSignsAndMassConservation(cfg) {
  const { C, T, mix, lisse, borne, forme } = S4, readout = S4.$(cfg.readoutId);
  const MASSE = 232.9;
  let reaction = false, p = 0;
  const bulles = Array.from({ length: 30 }, (_, i) => ({ x: (i * 37 % 100) / 100 - 0.5, v: 0.55 + (i * 13 % 10) / 18, f: i * 0.61, r: 2.5 + i % 4 }));
  const sc = S4.scene(cfg.svgId, {
    h: 334, sol: 282, pose: 5, titre: "Flacon fermé par un ballon, posé sur une balance : la masse ne change pas",
    dessin({ t }) {
      p = reaction ? lisse(t / 6) : 0;
      const cx = 280, actif = reaction ? borne(t / 0.6) * (t < 7 ? 1 : Math.max(0.12, 1 - (t - 7) / 2)) : 0;
      let s = S4.balance(cx, 285, S4.nb(MASSE, 1) + " g", 0.55), R = mix(0, 40, p);
      s = S4.groupe("translate(0 -24)", (() => {
        let q = "";
        if (p < 0.06) q += forme(`M${cx - 13} 122Q${cx - 18} 96 ${cx - 4} 92Q${cx + 24} 84 ${cx + 26} 108Q${cx + 26} 116 ${cx + 13} 122Z`, C.rouge);
        else q += S4.oval(cx, 116 - R, mix(15, 38, p), mix(18, 43, p), C.rouge) + S4.oval(cx - mix(5, 14, p), 116 - R * 1.35, mix(3, 8, p), mix(4, 13, p), "#fff", 'opacity="0.35"') + forme(`M${cx - 13} 124L${cx - 9} 104H${cx + 9}L${cx + 13} 124Z`, C.rouge);
        const poudre = reaction ? borne(1 - t / 1.2) : 1, verre = `M${cx - 14} 120V160L${cx - 73} 235Q${cx - 80} 250 ${cx - 63} 250H${cx + 63}Q${cx + 80} 250 ${cx + 73} 235L${cx + 14} 160V120`;
        q += forme(verre + "Z", LAB.glass) + forme(`M${cx - 50} 206L${cx - 71} 236Q${cx - 76} 248 ${cx - 63} 248H${cx + 63}Q${cx + 76} 248 ${cx + 71} 236L${cx + 50} 206Q${cx} 210 ${cx - 50} 206Z`, "#8fc3e6");
        if (reaction && poudre > 0) for (let i = 0; i < 16; i++) q += S4.rond(cx - 6 + (i * 5 % 13), 118 + ((t * 170 + i * 23) % 120), 2.2, "#fff", `stroke="${C.trait}" stroke-width="0.8" opacity="${poudre}"`);
        if (actif > 0) for (const b of bulles) { const u = (t * b.v + b.f) % 1; q += `<circle cx="${(cx + b.x * 2 * mix(62, 46, u)).toFixed(1)}" cy="${(244 - u * 36).toFixed(1)}" r="${b.r}" fill="rgba(255,255,255,0.55)" stroke="#fff" stroke-width="1.5" opacity="${(actif * Math.min(1, u * 5)).toFixed(2)}"/>`; }
        return q + S4.trait(verre, C.trait, 3.5) + S4.ligne(cx - 40, 208, cx - 56, 230, "#fff", 4, 'opacity="0.85"') + S4.rect(cx - 18, 117, 36, 8, "#a8361f", 'rx="4"');
      })()) + s;
      const et = (x, y, m, x2, y2) => T(x, y, m, { a: "start" }) + S4.ligne(x - 6, y - 5, x2, y2, C.encre, 1.3);
      if (!reaction) s += et(360, 72, "poudre dans le ballon", 312, 78) + et(400, 176, "eau", 348, 200);
      else { if (p > 0.45) s += et(392, 56, "gaz formé", 324, 66); if (t > 1) s += et(400, 176, "bulles de gaz", 348, 200); }
      return s + T(cx, 319, "l'ensemble est posé sur la balance");
    },
    fiche() {
      return { titre: "La masse", l: [{ kv: ["avant", "232,9 g"] }, { kv: ["pendant", reaction ? "232,9 g" : "?", C.brun] }, { sep: 1 }, reaction ? { p: "signe observé" } : { p: "Que va afficher la balance ?" }, reaction && { l: "formation d'un gaz" }, reaction && { v: "masse conservée" }] };
    }
  });
  const maj = () => {
    if (reaction) S4.texte(readout, "La balance affiche toujours 232,9 g", "Les bulles sont un signe de transformation chimique. Le gaz formé reste dans le ballon, rien ne s'échappe : la masse des produits formés est égale à la masse des réactifs consommés.");
    else S4.texte(readout, "La masse va-t-elle changer pendant la réaction ?", "La poudre est encore dans le ballon. Lance la réaction et surveille la balance.");
    sc.relance();
  };
  S4.choix([cfg.btnBeforeId, cfg.btnAfterId], k => { reaction = k === 1; maj(); });
  maj();
}

/* ---------- Les atomes : symbole, couleur, nombre de liaisons ---------- */
function initAtomes(cfg) {
  const { C, T, ligne } = S4, readout = S4.$(cfg.readoutId);
  const AT = [
    { el: "H", nom: "Hydrogène", de: "L'hydrogène", c: "blanc", n: 1, r: 40 }, { el: "C", nom: "Carbone", de: "Le carbone", c: "noir", n: 4, r: 56 }, { el: "O", nom: "Oxygène", de: "L'oxygène", c: "rouge", n: 2, r: 52 },
    { el: "N", nom: "Azote", de: "L'azote", c: "bleu", n: 3, r: 52 }, { el: "Cl", nom: "Chlore", de: "Le chlore", c: "vert", n: 1, r: 56 }
  ];
  const DIR = { 1: [0], 2: [38, 142], 3: [30, 150, 270], 4: [0, 90, 180, 270] };
  let k = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 300, sol: 246, titre: "Un atome et les liaisons qu'il peut former",
    dessin({ t }) {
      const a = AT[k], rot = 7 * Math.sin(t * 0.9);
      let s = S4.ombre(190, 249, 74, "rgba(207,124,63,0.45)") + `<g transform="rotate(${rot.toFixed(2)} 190 132)">` + DIR[a.n].map(d => { const u = d * Math.PI / 180, L = a.r + 38; return ligne(190, 132, 190 + L * Math.cos(u), 132 + L * Math.sin(u), C.encre, 13) + ligne(190, 132, 190 + L * Math.cos(u), 132 + L * Math.sin(u), C.metal, 8); }).join("") + "</g>";
      s += S4.atome(190, 132, a.r, a.el) + T(190, 282, "un atome " + (/^[HOA]/.test(a.nom) ? "d'" : "de ") + a.nom.toLowerCase());
      AT.forEach((b, i) => { const x = 372 + (i % 3) * 66 + (i > 2 ? 33 : 0), y = 92 + (i > 2 ? 84 : 0); s += `<g opacity="${i === k ? 1 : 0.45}">` + (i === k ? S4.rond(x, y, 31, "none", `stroke="${C.or}" stroke-width="4"`) : "") + S4.atome(x, y, 23, b.el) + "</g>"; });
      return s;
    },
    fiche() { const a = AT[k]; return { titre: a.nom, l: [{ r: a.el, s: 46, c: C.encre }, { sep: 1 }, { kv: ["symbole", a.el] }, { kv: ["couleur", a.c] }, { kv: ["liaisons", String(a.n), C.brun] }] }; }
  });
  const maj = () => {
    const a = AT[k];
    S4.texte(readout, `${a.de} forme toujours ${a.n} liaison${a.n > 1 ? "s" : ""}`, a.el === "Cl" ? "Son symbole a deux lettres : une majuscule, puis une minuscule." : `Son symbole est la lettre majuscule ${a.el}. Dans les modèles, on le représente par une boule de couleur ${a.c === "blanc" ? "blanche" : a.c === "noir" ? "noire" : a.c === "bleu" ? "bleue" : a.c} : un vrai atome n'est pas coloré.`);
    sc.maj();
  };
  S4.choix(cfg.buttonIds, i => { k = i; maj(); });
  maj();
}

/* ---------- Les molécules : modèles en boules et tiges, comme dans la boîte ---------- */
function initMolecules(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId);
  const NOMS = { O: "oxygène", H: "hydrogène", N: "azote", C: "carbone" }, R = { O: 32, N: 32, C: 34, H: 24 };
  // at : élément, x, y, z ; li : liaisons [atome, atome, nombre de tiges]
  const ESP = [
    { nom: "Dioxygène", art: "du dioxygène", ou: "l'air qu'on respire", f: [["O", 2]], at: [["O", -48, 0, 0], ["O", 48, 0, 0]], li: [[0, 1, 2]] },
    { nom: "Eau", art: "de l'eau", ou: "le verre d'eau", f: [["H", 2], ["O", 1]], at: [["O", 0, -22, 0], ["H", -68, 32, 0], ["H", 68, 32, 0]], li: [[0, 1, 1], [0, 2, 1]] },
    { nom: "Dioxyde de carbone", art: "du dioxyde de carbone", ou: "les bulles d'une boisson gazeuse", f: [["C", 1], ["O", 2]], at: [["C", 0, 0, 0], ["O", -98, 0, 0], ["O", 98, 0, 0]], li: [[0, 1, 2], [0, 2, 2]] },
    { nom: "Méthane", art: "du méthane", ou: "la flamme de la gazinière", f: [["C", 1], ["H", 4]], at: [["C", 0, 0, 0], ["H", 0, -80, 0], ["H", 75, 27, 0], ["H", -38, 27, 65], ["H", -38, 27, -65]], li: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]] },
    { nom: "Diazote", art: "du diazote", ou: "l'air (78 %)", f: [["N", 2]], at: [["N", -48, 0, 0], ["N", 48, 0, 0]], li: [[0, 1, 3]] },
    { nom: "Ammoniac", art: "de l'ammoniac", ou: "certains produits ménagers", f: [["N", 1], ["H", 3]], at: [["N", 0, -20, 0], ["H", 72, 18, 0], ["H", -36, 18, 62], ["H", -36, 18, -62]], li: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] }
  ];
  const ind = "₀₁₂₃₄₅₆", formule = (e, tag) => e.f.map(([el, k]) => el + (k > 1 ? (tag ? `<sub>${k}</sub>` : ind[k]) : "")).join("");
  let n = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 296, sol: 244, titre: "Modèle moléculaire en boules et tiges, en rotation",
    dessin({ t }) {
      const e = ESP[n], a = 0.8 * Math.sin(t * 0.7) + (e.at.length > 3 ? 0.5 : 0), b = 0.16 * Math.sin(t * 0.5);
      const P = e.at.map(([el, x, y, z]) => { const X = x * Math.cos(a) + z * Math.sin(a), Z = z * Math.cos(a) - x * Math.sin(a); return { el, x: 280 + X, y: 126 + y * Math.cos(b) - Z * Math.sin(b), z: Z * Math.cos(b) + y * Math.sin(b) }; });
      const objets = P.map(p => ({ z: p.z, s: S4.atome(p.x, p.y, (R[p.el] * (1 + p.z / 600)).toFixed(1), p.el) }));
      e.li.forEach(([i, j, k]) => {
        const p = P[i], q = P[j], L = Math.hypot(q.x - p.x, q.y - p.y) || 1, nx = -(q.y - p.y) / L, ny = (q.x - p.x) / L;
        const ec = k === 1 ? [0] : k === 2 ? [-9, 9] : [-13, 0, 13], w = k === 1 ? 11 : 7;
        objets.push({ z: Math.min(p.z, q.z) - 1, s: ec.map(d => { const c = [p.x + nx * d, p.y + ny * d, q.x + nx * d, q.y + ny * d].map(v => v.toFixed(1)); return S4.ligne(...c, C.encre, w + 3) + S4.ligne(...c, C.metal, w - 1); }).join("") });
      });
      return S4.oval(280, 247, 110, 8, "rgba(207,124,63,0.45)") + objets.sort((p, q) => p.z - q.z).map(o => o.s).join("") + T(280, 280, e.ou);
    },
    fiche() {
      const e = ESP[n];
      return { titre: e.nom, l: [{ r: formule(e), s: 46, c: C.encre }, { sep: 1 }, { p: "Dans une molécule" }, { h: e.f.length * 30 + 6, g: (y, x) => e.f.map(([el, k], i) => ch2Pastille(x, y + 16 + i * 30, el, NOMS[el], String(k))).join("") }] };
    }
  });
  const maj = () => {
    const e = ESP[n], l = e.f.map(([el, k]) => `${k} atome${k > 1 ? "s" : ""} ${/^[aoh]/.test(NOMS[el]) ? "d'" : "de "}${NOMS[el]}`).join(" et ");
    S4.texte(readout, `${e.nom} : ${formule(e, 1)}`, `Une molécule est formée de ${l}. ` + (e.li[0][2] > 1 ? `Les atomes sont reliés par ${e.li[0][2] === 2 ? "une double" : "une triple"} liaison${e.li.length > 1 ? " de chaque côté" : ""}.` : e.nom === "Eau" ? "Elle a une forme coudée." : "Le petit nombre en bas à droite d'un symbole (l'indice) indique le nombre d'atomes."));
    sc.maj();
  };
  S4.choix(cfg.buttonIds, k => { n = k; maj(); });
  maj();
}

/* ---------- Les équations de réaction : les atomes se réorganisent ---------- */
function initReactionEquation(cfg) {
  const { C, T, mix, lisse } = S4, readout = S4.$(cfg.readoutId);
  const CYCLE = 9;
  // chaque atome : élément, position de départ (réactifs), position d'arrivée (produits)
  const REACT = [
    { titre: "Combustion du carbone", r: 21, fl: 292,
      at: [["C", 88, 108, 432, 108], ["O", 176, 108, 396, 108], ["O", 212, 108, 468, 108]],
      eq: [["C", 88], ["+", 138], ["O₂", 194], ["→", 292], ["CO₂", 432]], noms: [["carbone", 88], ["dioxygène", 194], ["dioxyde de carbone", 432]], compte: [["C", 1], ["O", 2]] },
    { titre: "Combustion du méthane", r: 17, fl: 262,
      at: [["O", 168, 76, 346, 76], ["O", 196, 76, 346, 142], ["O", 168, 140, 480, 74], ["O", 196, 140, 480, 140], ["H", 40, 89, 462, 88], ["H", 96, 89, 498, 88], ["H", 40, 129, 462, 154], ["H", 96, 129, 498, 154], ["C", 68, 109, 346, 109]],
      eq: [["CH₄", 68], ["+", 124], ["2 O₂", 182], ["→", 262], ["CO₂", 346], ["+", 414], ["2 H₂O", 480]], noms: [["méthane", 68], ["dioxygène", 182], ["dioxyde de carbone", 346], ["eau", 480]], compte: [["C", 1], ["H", 4], ["O", 4]] }
  ];
  let k = 1; // le méthane d'abord, comme en classe
  const sc = S4.scene(cfg.svgId, {
    h: 292, sol: 240, pose: 7.5, titre: "Les atomes des réactifs se réorganisent pour former les produits",
    dessin({ t }) {
      const re = REACT[k], u = t % CYCLE, op = u > CYCLE - 0.5 ? (CYCLE - u) * 2 : u < 0.4 ? u / 0.4 : 1, rr = el => el === "H" ? re.r * 0.68 : re.r;
      let s = S4.panneau(16, 14, 528, 214, "#ffffff"), a = "";
      s += T((16 + re.fl) / 2, 38, "réactifs", { c: C.doux }) + T((544 + re.fl) / 2, 38, "produits", { c: C.doux });
      re.at.forEach(([el, x, y]) => { s += `<circle cx="${x}" cy="${y}" r="${rr(el)}" fill="none" stroke="${C.trait}" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.8"/>`; });
      s += S4.fleche(re.fl - 18, 108, re.fl + 18, 108, C.or, 5);
      re.eq.forEach(([x, p]) => { s += T(p, 202, x, { h: 1, s: k ? 25 : 30, c: x === "→" ? C.or : C.encre }); });
      re.noms.forEach(([x, p]) => { s += T(p, 274, x, { s: k ? 14 : 15.5 }); });
      re.at.forEach(([el, x0, y0, x1, y1], i) => {
        const p = lisse((u - 1.6 - i * 0.16) / 2.6), arc = Math.sin(Math.PI * p) * (i % 2 ? -30 : 30);
        a += S4.atome(mix(x0, x1, p), mix(y0, y1, p) + arc + 1.2 * Math.sin(t * 2 + i), rr(el), el);
      });
      return s + `<g opacity="${op}">${a}</g>`;
    },
    fiche() {
      const re = REACT[k];
      return { titre: "On compte les atomes", l: [{ h: re.compte.length * 32 + 30, g: (y, x, cx, xd) => T(x + 98, y + 14, "réactifs", { s: 13.5, c: C.doux }) + T(xd - 26, y + 14, "produits", { s: 13.5, c: C.doux }) + re.compte.map(([el, n], i) => { const Y = y + 40 + i * 32; return S4.atome(x + 15, Y, 12, el) + T(x + 98, Y + 8, n, { h: 1, s: 23 }) + T(x + 136, Y + 8, "=", { h: 1, s: 21, c: C.or }) + T(xd - 26, Y + 8, n, { h: 1, s: 23 }); }).join("") }, { v: "équation équilibrée" }] };
    }
  });
  const maj = () => {
    if (k === 0) S4.texte(readout, "Les atomes se réorganisent", "Le carbone réagit avec le dioxygène pour donner du dioxyde de carbone. Aucun atome n'apparaît, aucun ne disparaît.");
    else S4.texte(readout, "Le même nombre d'atomes de chaque sorte des deux côtés", "Le méthane réagit avec le dioxygène pour donner du dioxyde de carbone et de l'eau. Il faut 2 molécules de dioxygène, et il se forme 2 molécules d'eau.");
    sc.relance();
  };
  S4.choix([cfg.btnSimpleId, cfg.btnMethaneId], q => { k = q; maj(); }, 1);
  maj();
}

