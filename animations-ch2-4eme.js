/* Animations du chapitre 2 — 4ème — "Transformations chimiques"
   Une scène par sous-partie (a à e). Outils communs : S4 (animations-scenes-4eme.js). */

/* molécule d'eau vue à la loupe */
function ch2Eau(x, y, rot) {
  const a = rot * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  return [["H", -12, 9], ["H", 12, 9], ["O", 0, 0]].map(([el, dx, dy]) => S4.atome(x + dx * c - dy * s, y + dx * s + dy * c, el === "H" ? 7.5 : 11, el, false)).join("");
}
const ch2Pastille = (x, y, el, txt, v) => S4.atome(x + 11, y, 10, el, true) + S4.T(x + 30, y + 5, txt, { a: "start", s: 15 }) + (v ? S4.T(x + 200, y + 6, v, { a: "end", h: 1, s: 19 }) : "");

/* ---------- a. Transformation chimique ou transformation physique ---------- */
function initChemicalOrPhysical(cfg) {
  const { C, T, mix, lisse, rect, borne } = S4, readout = S4.$(cfg.readoutId);
  const CYCLE = 9;
  let chimique = false, apres = false;
  const eau = Array.from({ length: 12 }, (_, i) => ({
    a: [342 + (i % 4) * 47 + (Math.floor(i / 4) % 2) * 20, 80 + Math.floor(i / 4) * 50], r: (i * 77) % 360,
    b: [[348, 391, 434, 477][i % 4] + [4, -8, 8][Math.floor(i / 4)], 122 + Math.floor(i / 4) * 36 + (i % 2) * 9]
  }));
  // 4 C + 4 O2 -> 4 CO2
  const carbone = Array.from({ length: 4 }, (_, i) => ({ c: [403 + (i % 2) * 24, 116 + Math.floor(i / 2) * 24], o: [[352, 84], [478, 80], [348, 184], [484, 176]][i], f: [[374, 86], [462, 92], [376, 172], [460, 168]][i] }));
  const sc = S4.scene(cfg.svgId, {
    h: 300, sol: 246, pose: 4, titre: "Glaçon qui fond ou charbon qui brûle, avec une loupe sur les particules",
    dessin({ t }) {
      const u = t % CYCLE, p = lisse((u - 1.5) / 5), op = u > CYCLE - 0.5 ? (CYCLE - u) * 2 : u < 0.4 ? u / 0.4 : 1, X = 132, Y = 232, L = [414, 130, 106];
      apres = p > 0.75;
      let g = "", z = "";
      if (!chimique) {
        const h = 78 * (1 - p), w = mix(84, 56, p), a = mix(20, 84, p);
        g += S4.forme(`M${X - a} ${Y}Q${X} ${Y - mix(2, 20, p)} ${X + a} ${Y}Z`, "#8fc3e6");
        if (h > 2) g += rect(X - w / 2, Y - h, w, h, "#f2fafe", `rx="${Math.min(9, h / 2)}" stroke="${C.trait}" stroke-width="2"`) + rect(X + w * 0.2, Y - h + 1, w * 0.3 - 1, h - 2, "rgba(75,145,195,0.16)", `rx="${Math.min(9, h / 2)}"`);
        if (h > 40) g += S4.trait(`M${X - 18} ${Y + 14 - h}l14 14l-6 12`, C.pale, 2.5);
        eau.forEach((m, i) => { const v = mix(1, 6, p); z += ch2Eau(mix(m.a[0], m.b[0], p) + v * Math.sin(t * 1.3 + i * 2), mix(m.a[1], m.b[1], p) + v * Math.cos(t * 1.1 + i), m.r + 40 * p * Math.sin(t * 0.8 + i)); });
      } else {
        const k = mix(1, 0.42, p), feu = borne(u < 1.2 ? (u - 0.5) / 0.7 : (7.2 - u) / 0.8);
        if (feu > 0.05) g += S4.flamme(X - 23, Y - 10, 80 * feu * k, t) + S4.flamme(X + 23, Y - 10, 70 * feu * k, t + 2) + S4.flamme(X, Y - 14, 108 * feu * k, t + 1);
        g += S4.groupe(`translate(${X} ${Y}) scale(${k})`, S4.forme("M-54 0L-46 -30L-14 -44L20 -38L50 -22L56 0Z", "#3d4b52") + S4.forme("M-46 -30L-14 -44L20 -38L-8 -20Z", "#5a6a73") + S4.forme("M20 -38L50 -22L56 0H-2L-8 -20Z", "#2b373d"));
        carbone.forEach((m, i) => {
          const q = lisse(p * 1.9 - i * 0.28), x = mix(m.o[0], m.f[0], q), y = mix(m.o[1], m.f[1], q), w = 2.5 * Math.sin(t * 2 + i), ec = mix(9, 20, lisse(q * 2 - 1)), a = (30 + i * 50 + 25 * Math.sin(t * 0.7 + i)) * Math.PI / 180;
          for (const sg of [-1, 1]) z += S4.atome(x + sg * ec * Math.cos(a) + w, y + sg * ec * Math.sin(a), 11, "O", false);
          z += S4.atome(mix(m.c[0], m.f[0], q) + w * q, mix(m.c[1], m.f[1], q), 11, "C", false);
        });
      }
      let s = S4.ombre(X, 249, 100, "rgba(207,124,63,0.5)") + S4.forme(`M${X - 96} 230H${X + 96}Q${X + 84} 248 ${X + 56} 248H${X - 56}Q${X - 84} 248 ${X - 96} 230Z`, C.papier) + S4.forme(`M${X + 40} 230H${X + 96}Q${X + 84} 248 ${X + 56} 248H${X + 20}Z`, C.papier2);
      s += `<g opacity="${op}">${g}</g>` + S4.visee(X + 34, 196, ...L) + S4.loupe(cfg.svgId + "-l", ...L, `<g opacity="${op}">${z}</g>`);
      return s + T(X, 283, chimique ? "charbon qui brûle" : "glaçon qui fond") + T(L[0], 283, "les particules à la loupe");
    },
    fiche() {
      return chimique
        ? { titre: "Espèces présentes", l: [{ p: "au début" }, { l: "carbone" }, { l: "dioxygène" }, { sep: 1 }, { p: "à la fin" }, { l: apres ? "dioxyde de carbone" : "?", c: C.brun }, apres && { v: "nouvelle espèce" }] }
        : { titre: "Espèces présentes", l: [{ p: "au début" }, { l: "eau (solide)" }, { sep: 1 }, { p: "à la fin" }, { l: apres ? "eau (liquide)" : "?", c: C.brun }, apres && { v: "même espèce" }] };
    }
  });
  const maj = () => {
    if (chimique) S4.texte(readout, "Transformation chimique : une nouvelle espèce apparaît", "Le carbone et le dioxygène disparaissent, le dioxyde de carbone apparaît. Dans la loupe, les atomes se sont associés autrement.");
    else S4.texte(readout, "Transformation physique : l'espèce chimique reste la même", "Le glaçon change d'état, mais ce sont toujours les mêmes molécules d'eau. Aucune nouvelle espèce chimique n'apparaît.");
    sc.relance();
  };
  S4.choix([cfg.btnPhysiqueId, cfg.btnChimiqueId], k => { chimique = k === 1; maj(); });
  maj();
}

/* ---------- b. Les signes d'une transformation chimique, la conservation de la masse ----------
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

/* ---------- c. Les espèces chimiques : modèles moléculaires qui tournent ---------- */
function initChemicalSpecies(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId);
  const NOMS = { O: "oxygène", H: "hydrogène", N: "azote", C: "carbone" }, R = { O: 50, N: 50, C: 54, H: 38 };
  const ESP = [
    { nom: "Dioxygène", art: "du dioxygène", f: [["O", 2]], at: [["O", -37, 0], ["O", 37, 0]] },
    { nom: "Dihydrogène", art: "du dihydrogène", f: [["H", 2]], at: [["H", -27, 0], ["H", 27, 0]] },
    { nom: "Diazote", art: "du diazote", f: [["N", 2]], at: [["N", -35, 0], ["N", 35, 0]] },
    { nom: "Eau", art: "de l'eau", f: [["H", 2], ["O", 1]], at: [["O", 0, -14], ["H", -51, 26], ["H", 51, 26]] },
    { nom: "Dioxyde de carbone", art: "du dioxyde de carbone", f: [["C", 1], ["O", 2]], at: [["C", 0, 0], ["O", -66, 0], ["O", 66, 0]] }
  ];
  const formule = (e, tag) => e.f.map(([el, k]) => el + (k > 1 ? (tag ? `<sub>${k}</sub>` : "₂") : "")).join("");
  let n = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 290, sol: 238, titre: "Modèle moléculaire en rotation",
    dessin({ t }) {
      const e = ESP[n], a = 0.75 * Math.sin(t * 0.8), incl = 0.12 * Math.sin(t * 0.5);
      return S4.oval(280, 241, 110, 8, "rgba(207,124,63,0.45)") + e.at.map(([el, x, y]) => ({ el, x: x * Math.cos(a), y: y + x * incl, z: x * Math.sin(a) })).sort((p, q) => p.z - q.z)
        .map(p => S4.atome(280 + p.x, 118 + p.y, (R[p.el] * (1 + p.z / 700)).toFixed(1), p.el)).join("") + T(280, 274, "modèle moléculaire " + ESP[n].art);
    },
    fiche() {
      const e = ESP[n];
      return { titre: e.nom, l: [{ r: formule(e), s: 46, c: C.encre }, { sep: 1 }, { p: "Dans une molécule" }, { h: e.f.length * 30 + 6, g: (y, x) => e.f.map(([el, k], i) => ch2Pastille(x, y + 16 + i * 30, el, NOMS[el], String(k))).join("") }] };
    }
  });
  const maj = () => {
    const e = ESP[n], l = e.f.map(([el, k]) => `${k} atome${k > 1 ? "s" : ""} ${/^[aoh]/.test(NOMS[el]) ? "d'" : "de "}${NOMS[el]}`).join(" et ");
    S4.texte(readout, `${e.nom} : ${formule(e, 1)}`, `Une molécule est formée de ${l}. Le petit nombre en bas à droite d'un symbole indique combien il y a d'atomes ; quand il n'y en a qu'un, on n'écrit pas le 1.`);
    sc.maj();
  };
  S4.choix(cfg.buttonIds, k => { n = k; maj(); });
  maj();
}

/* ---------- d. Les équations de réaction : les atomes se réorganisent ---------- */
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
  let k = 0;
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
  S4.choix([cfg.btnSimpleId, cfg.btnMethaneId], q => { k = q; maj(); });
  maj();
}

/* ---------- e. Le pH ---------- */
function initPhScale(cfg) {
  const { C, T, rect, nb } = S4, readout = S4.$(cfg.readoutId), range = S4.$(cfg.phRangeId);
  // couleurs du papier indicateur, de pH 0 à pH 14
  const TEINTES = [[205, 60, 60], [218, 84, 58], [231, 116, 58], [238, 150, 62], [242, 186, 74], [226, 206, 88], [168, 198, 90], [96, 178, 104], [66, 166, 140], [62, 150, 176], [70, 130, 192], [84, 112, 190], [102, 94, 182], [118, 82, 170], [128, 72, 156]];
  const teinte = v => { const i = Math.min(13, Math.floor(v)), f = v - i; return `rgb(${TEINTES[i].map((c, j) => Math.round(S4.mix(c, TEINTES[i + 1][j], f))).join()})`; };
  let ph = Number(range.value);
  const X = v => 46 + v / 14 * 468;
  const nature = v => v < 7 ? "acide" : v > 7 ? "basique" : "neutre";
  const sc = S4.scene(cfg.svgId, {
    h: 304, sol: 190, pause: false, titre: "pH-mètre plongé dans une solution et échelle de pH de 0 à 14",
    dessin({ e }) {
      ph = e(ph, Number(range.value), 8);
      if (Math.abs(ph - Number(range.value)) < 0.004) ph = Number(range.value);
      const c = teinte(ph);
      let s = S4.ombre(190, 193, 84, "rgba(207,124,63,0.5)") + S4.trait("M226 40C226 4 330 4 350 48", C.encre, 4);
      s += S4.becher(116, 42, 148, 150, 96, c, rect(219, 34, 14, 118, "#dfeaf0", `rx="6" stroke="${C.encre}" stroke-width="2"`) + S4.rond(226, 154, 8, "#fff", `stroke="${C.encre}" stroke-width="2"`));
      s += S4.ombre(396, 193, 70, "rgba(207,124,63,0.5)") + rect(332, 46, 128, 146, C.or, 'rx="12"') + rect(446, 46, 14, 146, "rgba(33,52,61,0.14)", 'rx="8"') + rect(346, 62, 96, 50, C.encre, 'rx="6"') + T(394, 98, nb(ph, 1), { h: 1, s: 32, c: LAB.or2 }) + T(394, 138, "pH-mètre", { c: "#fff" }) + S4.rond(374, 164, 8, "#fff") + S4.rond(414, 164, 8, "#fff");
      // échelle
      s += S4.panneau(18, 222, 524, 74);
      for (let v = 0; v < 14; v += 0.25) s += rect(X(v), 240, 468 / 56 + 0.6, 22, teinte(v + 0.125));
      for (let v = 0; v <= 14; v++) s += T(X(v), 283, v, { s: v === 7 ? 17 : 14.5, w: v === 7 ? 700 : 500 });
      return s + S4.forme(`M${X(ph)} 240l-9 -13h18Z`, C.encre) + rect(X(ph) - 1.5, 238, 3, 26, C.encre);
    },
    fiche() {
      const v = Number(range.value), n = nature(v);
      return { titre: "Lecture du pH", l: [{ r: "pH = " + nb(v, 1), s: 32, c: C.encre }, { h: 50, g: (y, x, cx) => rect(x - 3, y + 6, 206, 36, teinte(v), `rx="6" stroke="${C.encre}" stroke-width="1.5"`) + T(cx, y + 31, "solution " + n, { h: 1, s: 20, c: v >= 3 && v <= 6.5 ? C.encre : "#fff" }) }, { sep: 1 }, { kv: ["pH &lt; 7", "acide"] }, { kv: ["pH = 7", "neutre"] }, { kv: ["pH &gt; 7", "basique"] }, { p: "à 25 °C" }] };
    }
  });
  const maj = () => {
    const n = nature(Number(range.value));
    S4.texte(readout, `La solution est ${n}`, n === "neutre" ? "Le pH est égal à 7. Déplace le curseur de chaque côté." : n === "acide" ? "Le pH est inférieur à 7. Plus il est petit, plus la solution est acide." : "Le pH est supérieur à 7. Plus il est grand, plus la solution est basique.");
    sc.maj();
  };
  range.addEventListener("input", maj);
  maj();
}
