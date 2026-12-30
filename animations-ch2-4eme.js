/* Animations du chapitre 2 — 4ème — "Transformations chimiques"
   Une scène par sous-partie (a à e). Outils communs : S4 (animations-common.js). */

/* molécules en vue simple : liste d'atomes [élément, dx, dy] */
const CH2_MOL = {
  O2: [["O", -9, 0], ["O", 9, 0]],
  C: [["C", 0, 0]],
  CO2: [["O", -20, 0], ["O", 20, 0], ["C", 0, 0]],
  H2O: [["H", -12, 9], ["H", 12, 9], ["O", 0, 0]]
};
function ch2Molecule(nom, x, y, rot, r = 11, k = 1) {
  const a = rot * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  return CH2_MOL[nom].map(([el, dx, dy]) => S4.atome((x + (dx * c - dy * s) * k).toFixed(1), (y + (dx * s + dy * c) * k).toFixed(1), el === "H" ? r * 0.68 : r, el, false)).join("");
}

/* ---------- a. Transformation chimique ou transformation physique ---------- */
function initChemicalOrPhysical(cfg) {
  const { C, T, mix, lisse, rond, rect } = S4, readout = S4.$(cfg.readoutId);
  let chimique = false;
  const CYCLE = 9;
  const id = cfg.svgId + "-loupe";
  const eau = Array.from({ length: 12 }, (_, i) => ({
    a: [338 + (i % 4) * 50 + (Math.floor(i / 4) % 2) * 22, 88 + Math.floor(i / 4) * 52], r: (i * 77) % 360,
    b: [[346, 392, 438, 484][i % 4] + [4, -8, 8][Math.floor(i / 4)], 140 + Math.floor(i / 4) * 37 + (i % 2) * 9]
  }));
  // 4 C + 4 O2 -> 4 CO2
  const carbone = Array.from({ length: 4 }, (_, i) => ({ c: [385 + (i % 2) * 24, 128 + Math.floor(i / 2) * 24], o: [[335, 95], [472, 92], [336, 196], [478, 192]][i], f: [[362, 98], [452, 104], [366, 182], [456, 178]][i] }));

  const sc = S4.scene(cfg.svgId, {
    h: 290, pose: 4, titre: "Glaçon qui fond ou charbon qui brûle, avec une loupe sur les particules",
    dessin({ t }) {
      const u = t % CYCLE, p = lisse((u - 1.5) / 5);
      const op = u > CYCLE - 0.5 ? (CYCLE - u) * 2 : u < 0.4 ? u / 0.4 : 1;
      let g = "", z = "";
      if (!chimique) {
        // glaçon qui fond sur une soucoupe
        const h = 78 * (1 - p), w = mix(84, 56, p);
        g += S4.forme(`M${135 - mix(20, 88, p)} 206Q135 ${206 - mix(2, 20, p)} ${135 + mix(20, 88, p)} 206Z`, C.bleu, 'opacity="0.55"');
        if (h > 2) g += rect(135 - w / 2, 205 - h, w, h, "#cfe6f5", `rx="${Math.min(9, h / 2)}" stroke="#eef7fc" stroke-width="1.5"`);
        if (h > 40) g += S4.trait(`M${120} ${218 - h}l14 14l-6 12`, "#9cc3dc", 2);
        eau.forEach((m, i) => {
          const v = mix(1, 9, p);
          z += ch2Molecule("H2O", mix(m.a[0], m.b[0], p) + v * Math.sin(t * 1.3 + i * 2), mix(m.a[1], m.b[1], p) + v * Math.cos(t * 1.1 + i), m.r + 40 * p * Math.sin(t * 0.8 + i), 11);
        });
      } else {
        // charbon qui brûle dans le dioxygène
        const k = mix(1, 0.42, p), feu = S4.borne(u < 1.2 ? (u - 0.5) / 0.7 : (7.2 - u) / 0.8);
        if (feu > 0.05) g += S4.flamme(112, 196, 84 * feu * k, t) + S4.flamme(158, 196, 74 * feu * k, t + 2) + S4.flamme(135, 192, 112 * feu * k, t + 1);
        g += S4.groupe(`translate(135 206) scale(${k})`, S4.forme("M-54 0L-46 -30L-14 -44L20 -38L50 -22L56 0Z", "#39423d", 'stroke="#8d9992" stroke-width="2"') + S4.trait("M-46 -30L-8 -20L20 -38M-8 -20L-2 0M-8 -20L50 -22", "#8d9992", 1.5));
        carbone.forEach((m, i) => {
          const q = lisse(p * 1.9 - i * 0.28), x = mix(m.o[0], m.f[0], q), y = mix(m.o[1], m.f[1], q), w = 2.5 * Math.sin(t * 2 + i);
          const ec = mix(9, 20, lisse(q * 2 - 1)), a = (30 + i * 50 + 25 * Math.sin(t * 0.7 + i)) * Math.PI / 180;
          for (const sg of [-1, 1]) z += S4.atome(x + sg * ec * Math.cos(a) + w, y + sg * ec * Math.sin(a), 11, "O", false);
          z += S4.atome(mix(m.c[0], m.f[0], q) + w * q, mix(m.c[1], m.f[1], q), 11, "C", false);
        });
      }
      let s = rect(38, 207, 194, 8, C.metal, 'rx="4"');
      s += `<g opacity="${op}">${g}</g>`;
      s += S4.ligne(176, 170, 316, 110, C.gris, 1.5, 'stroke-dasharray="3 6"');
      s += S4.loupe(id, 415, 144, 112, `<g opacity="${op}">${z}</g>`);
      s += T(135, 246, chimique ? "charbon qui brûle" : "glaçon qui fond", { s: 19 });
      // légende des espèces présentes
      if (chimique) {
        const m = S4.borne((p - 0.45) * 5);
        s += `<g opacity="${op * S4.borne(1 - 2 * m)}">${T(415, 279, "carbone et dioxygène", { s: 19 })}</g><g opacity="${op * S4.borne(2 * m - 1)}">${T(415, 279, "dioxyde de carbone", { s: 19, c: C.jaune, g: 1 })}</g>`;
      } else s += T(415, 279, "eau, du début à la fin", { s: 19 });
      return s;
    }
  });
  const texte = () => {
    readout.innerHTML = chimique
      ? `Transformation ${S4.fort("chimique")} : le carbone et le dioxygène <strong>disparaissent</strong>, une nouvelle espèce chimique <strong>apparaît</strong>, le dioxyde de carbone.`
      : `Transformation ${S4.fort("physique")} : le glaçon change d'état, mais ce sont toujours les mêmes molécules d'eau. <strong>Aucune nouvelle espèce</strong> chimique n'apparaît.`;
    sc.relance();
  };
  S4.choix([cfg.btnPhysiqueId, cfg.btnChimiqueId], i => { chimique = i === 1; texte(); });
  texte();
}

/* ---------- b. Les signes d'une transformation chimique, la conservation de la masse ----------
   Le flacon est fermé par un ballon : le gaz formé reste sur la balance. */
function initSignsAndMassConservation(cfg) {
  const { C, T, mix, lisse, borne } = S4, readout = S4.$(cfg.readoutId);
  const MASSE = 232.9;
  let reaction = false, p = 0;
  const bulles = Array.from({ length: 34 }, (_, i) => ({ x: (i * 37 % 100) / 100 - 0.5, v: 0.55 + (i * 13 % 10) / 18, f: i * 0.61, r: 2.5 + i % 4 }));
  const sc = S4.scene(cfg.svgId, {
    h: 330, pose: 5, titre: "Flacon fermé par un ballon, posé sur une balance : la masse ne change pas",
    dessin({ t }) {
      p = reaction ? lisse(t / 6) : 0;
      const cx = 280, yb = 264, actif = reaction ? borne(t / 0.6) * (t < 7 ? 1 : Math.max(0.12, 1 - (t - 7) / 2)) : 0;
      let s = "";
      // ballon : se gonfle avec le gaz formé
      const R = mix(0, 44, p);
      if (p < 0.06) s += S4.forme(`M${cx - 13} 122Q${cx - 18} 96 ${cx - 4} 92Q${cx + 24} 84 ${cx + 26} 108Q${cx + 26} 116 ${cx + 13} 122Z`, C.corail);
      else s += `<ellipse cx="${cx}" cy="${112 - R}" rx="${mix(15, 42, p)}" ry="${mix(18, 48, p)}" fill="${C.corail}"/>` + S4.forme(`M${cx - 13} 124L${cx - 9} 100H${cx + 9}L${cx + 13} 124Z`, C.corail);
      // poudre (dans le ballon avant, dans l'eau ensuite)
      const poudre = reaction ? borne(1 - t / 1.2) : 1;
      // liquide et bulles
      s += S4.forme(`M${cx - 52} 212L${cx - 72} 252Q${cx - 76} 262 ${cx - 64} 262H${cx + 64}Q${cx + 76} 262 ${cx + 72} 252L${cx + 52} 212Z`, C.bleu, 'opacity="0.4"') + S4.ligne(cx - 52, 212, cx + 52, 212, C.bleu, 2);
      if (reaction && poudre > 0) for (let i = 0; i < 16; i++) { const y = 118 + ((t * 170 + i * 23) % 130); s += S4.rond(cx - 6 + (i * 5 % 13), y, 2, C.craie, `opacity="${poudre}"`); }
      if (actif > 0) for (const b of bulles) {
        const u = (t * b.v + b.f) % 1, y = 258 - u * 46, demi = mix(66, 48, u);
        s += `<circle cx="${(cx + b.x * 2 * demi).toFixed(1)}" cy="${y.toFixed(1)}" r="${b.r}" fill="none" stroke="${C.craie}" stroke-width="1.5" opacity="${(actif * Math.min(1, u * 5)).toFixed(2)}"/>`;
      }
      s += S4.trait(`M${cx - 14} 120V168L${cx - 73} 250Q${cx - 78} 264 ${cx - 63} 264H${cx + 63}Q${cx + 78} 264 ${cx + 73} 250L${cx + 14} 168V120`, C.gris, 3);
      s += S4.rect(cx - 18, 118, 36, 8, C.corail, 'rx="4"');
      s += S4.balance(cx, yb + 3, S4.nb(MASSE, 1) + " g", 190);
      // légendes
      if (!reaction) s += T(cx + 44, 102, "poudre dans le ballon", { a: "start", s: 18 }) + T(cx + 88, 226, "eau", { a: "start", s: 18, c: C.bleu });
      else s += T(cx + 88, 226, "bulles de gaz", { a: "start", s: 18, o: borne(t - 0.8) }) + T(cx + 58, 70, "gaz formé", { a: "start", s: 18, o: borne((p - 0.4) * 4) });
      return s;
    }
  });
  const texte = () => {
    readout.innerHTML = reaction
      ? `Des bulles apparaissent : c'est un <strong>signe</strong> de transformation chimique. Le gaz formé reste dans le ballon, rien ne s'échappe, et la balance affiche toujours ${S4.fort("232,9 g")}.<br>La masse des produits formés est égale à la masse des réactifs consommés.`
      : `Avant la transformation, la balance affiche ${S4.fort("232,9 g")} pour l'ensemble : flacon, eau, poudre et ballon.`;
    sc.relance();
  };
  S4.choix([cfg.btnBeforeId, cfg.btnAfterId], i => { reaction = i === 1; texte(); });
  texte();
}

/* ---------- c. Les espèces chimiques : modèles moléculaires qui tournent ---------- */
function initChemicalSpecies(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId);
  const NOMS = { O: "oxygène", H: "hydrogène", N: "azote", C: "carbone" };
  const R = { O: 44, N: 44, C: 46, H: 32 };
  const COULEUR = { ...S4.COUL, C: "#b9c2bc" };
  const ESP = [
    { nom: "Dioxygène", f: [["O", 2]], at: [["O", -32, 0], ["O", 32, 0]] },
    { nom: "Dihydrogène", f: [["H", 2]], at: [["H", -22, 0], ["H", 22, 0]] },
    { nom: "Diazote", f: [["N", 2]], at: [["N", -30, 0], ["N", 30, 0]] },
    { nom: "Eau", f: [["H", 2], ["O", 1]], at: [["O", 0, -10], ["H", -43, 24], ["H", 43, 24]] },
    { nom: "Dioxyde de carbone", f: [["C", 1], ["O", 2]], at: [["C", 0, 0], ["O", -56, 0], ["O", 56, 0]] }
  ];
  let n = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 250, pose: 0, titre: "Modèle moléculaire en rotation et formule chimique",
    dessin({ t }) {
      const e = ESP[n], a = 0.75 * Math.sin(t * 0.8), incl = 0.12 * Math.sin(t * 0.5);
      let s = e.at.map(([el, x, y]) => ({ el, x: x * Math.cos(a), y: y + x * incl, z: x * Math.sin(a) }))
        .sort((p, q) => p.z - q.z)
        .map(p => S4.atome((165 + p.x).toFixed(1), (125 + p.y).toFixed(1), (R[p.el] * (1 + p.z / 700)).toFixed(1), p.el)).join("");
      s += T(415, 84, e.f.map(([el, k]) => `<tspan fill="${COULEUR[el]}">${el}</tspan>${k > 1 ? `<tspan font-size="34" dy="13" fill="${COULEUR[el]}">${k}</tspan><tspan dy="-13">\u200b</tspan>` : ""}`).join(""), { s: 60 });
      e.f.forEach(([el, k], i) => {
        const y = 138 + i * 40;
        s += T(330, y + 6, k + " ×", { s: 21, c: C.craie, a: "end" }) + S4.atome(352, y, 13, el, false) + T(374, y + 6, "atome" + (k > 1 ? "s" : "") + " d'" + NOMS[el], { s: 19, a: "start" }).replace("d'carbone", "de carbone");
      });
      return s;
    }
  });
  const texte = () => {
    const e = ESP[n];
    const f = e.f.map(([el, k]) => `<span style="color:${COULEUR[el]}">${el}${k > 1 ? `<sub>${k}</sub>` : ""}</span>`).join("");
    readout.innerHTML = `${S4.fort(e.nom)} : formule chimique <strong>${f}</strong>.<br>La formule indique la nature et le nombre des atomes de la molécule (quand il y en a un seul, on n'écrit pas le 1).`;
    sc.maj();
  };
  S4.choix(cfg.buttonIds, i => { n = i; texte(); });
  texte();
}

/* ---------- d. Les équations de réaction : les atomes se réorganisent ---------- */
function initReactionEquation(cfg) {
  const { C, T, mix, lisse } = S4, readout = S4.$(cfg.readoutId);
  const CYCLE = 9;
  // chaque atome : élément, position de départ (réactifs), position d'arrivée (produits)
  const REACT = [
    {
      at: [["C", 62, 105, 420, 105], ["O", 154, 105, 387, 105], ["O", 186, 105, 453, 105]], r: 19,
      eq: [["C", 62, C.craie], ["+", 114], ["O₂", 170, C.craie], ["→", 280, C.jaune], ["CO₂", 420, C.craie]],
      noms: [["carbone", 62], ["dioxygène", 170], ["dioxyde de carbone", 420]],
      compte: [["C", 1], ["O", 2]]
    },
    {
      at: [["O", 162, 72, 340, 72], ["O", 190, 72, 340, 138], ["O", 162, 138, 474, 72], ["O", 190, 138, 474, 138],
        ["H", 32, 85, 456, 86], ["H", 88, 85, 492, 86], ["H", 32, 125, 456, 152], ["H", 88, 125, 492, 152], ["C", 60, 105, 340, 105]], r: 17,
      eq: [["CH₄", 60, C.craie], ["+", 118], ["2 O₂", 176, C.craie], ["→", 258, C.jaune], ["CO₂", 340, C.craie], ["+", 408], ["2 H₂O", 474, C.craie]],
      noms: [["méthane", 60], ["dioxygène", 176], ["dioxyde de carbone", 340], ["eau", 474]],
      compte: [["C", 1], ["H", 4], ["O", 4]]
    }
  ];
  let k = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 290, pose: 7.5, titre: "Les atomes des réactifs se réorganisent pour former les produits",
    dessin({ t }) {
      const re = REACT[k], u = t % CYCLE;
      const op = u > CYCLE - 0.5 ? (CYCLE - u) * 2 : u < 0.4 ? u / 0.4 : 1;
      let fond = "", s = "";
      const rr = el => el === "H" ? re.r * 0.68 : re.r;
      re.at.forEach(([el, x, y]) => { fond += `<circle cx="${x}" cy="${y}" r="${rr(el)}" fill="none" stroke="${C.gris}" stroke-width="1.5" stroke-dasharray="2 5" opacity="0.55"/>`; });
      fond += T(258 + (k ? 0 : 22), 113, "→", { s: 34, c: C.jaune });
      re.eq.forEach(([x, p, c]) => { fond += T(p, 200, x, { s: k ? 25 : 29, c: c || C.gris }); });
      re.noms.forEach(([x, p]) => { fond += T(p, 222, x, { s: k ? 14.5 : 17, i: 1 }); });
      re.at.forEach(([el, x0, y0, x1, y1], i) => {
        const p = lisse((u - 1.6 - i * 0.16) / 2.6), arc = Math.sin(Math.PI * p) * (i % 2 ? -34 : 34);
        s += S4.atome(mix(x0, x1, p).toFixed(1), (mix(y0, y1, p) + arc + 1.2 * Math.sin(t * 2 + i)).toFixed(1), rr(el), el);
      });
      // décompte : mêmes atomes des deux côtés
      const w = 520 / re.compte.length;
      re.compte.forEach(([el, n], i) => {
        const x = 20 + w * (i + 0.5);
        fond += T(x - 32, 264, n, { s: 22, c: C.craie, a: "end" }) + S4.atome(x - 14, 257, 12, el) + T(x + 8, 264, "=", { s: 22, c: C.jaune }) + T(x + 32, 264, n, { s: 22, c: C.craie, a: "end" }) + S4.atome(x + 50, 257, 12, el);
      });
      fond += S4.ligne(40, 236, 520, 236, "rgba(242,232,212,0.18)", 1);
      return [fond, `<g opacity="${op}">${s}</g>`];
    }
  });
  const texte = () => {
    readout.innerHTML = k === 0
      ? "Le carbone réagit avec le dioxygène pour donner du dioxyde de carbone. Les atomes se <strong>réorganisent</strong> : aucun n'apparaît, aucun ne disparaît."
      : "Le méthane réagit avec le dioxygène pour donner du dioxyde de carbone et de l'eau. L'équation est équilibrée : il y a le <strong>même nombre d'atomes de chaque sorte</strong> des deux côtés de la flèche.";
    sc.relance();
  };
  S4.choix([cfg.btnSimpleId, cfg.btnMethaneId], i => { k = i; texte(); });
  texte();
}

/* ---------- e. Le pH ---------- */
function initPhScale(cfg) {
  const { C, T, rect, nb } = S4, readout = S4.$(cfg.readoutId), range = S4.$(cfg.phRangeId);
  // couleurs du papier indicateur, de pH 0 à pH 14
  const TEINTES = [[212, 74, 74], [222, 96, 70], [231, 125, 70], [237, 155, 74], [240, 184, 86], [228, 206, 98], [176, 200, 98], [112, 184, 112], [84, 172, 146], [78, 156, 176], [82, 136, 190], [92, 118, 190], [108, 102, 184], [122, 90, 172], [132, 80, 158]];
  const teinte = v => { const i = Math.min(13, Math.floor(v)), f = v - i; return `rgb(${TEINTES[i].map((c, j) => Math.round(S4.mix(c, TEINTES[i + 1][j], f))).join()})`; };
  let ph = Number(range.value);
  const X = v => 40 + v / 14 * 480;
  const sc = S4.scene(cfg.svgId, {
    h: 300, pause: false, titre: "pH-mètre plongé dans une solution et échelle de pH de 0 à 14",
    dessin({ t, e }) {
      ph = e(ph, Number(range.value), 8);
      if (Math.abs(ph - Number(range.value)) < 0.004) ph = Number(range.value);
      const c = teinte(ph), nature = ph < 6.98 ? "acide" : ph > 7.02 ? "basique" : "neutre";
      let s = S4.liquide(200, 40, 160, 150, 98, c, 0.8) + S4.becher(200, 40, 160, 150);
      // sonde et pH-mètre
      s += S4.trait("M318 42C318 8 400 6 420 44", C.gris, 3);
      s += rect(311, 40, 14, 112, C.sombre, `rx="6" stroke="${C.gris}" stroke-width="1.5"`) + S4.rond(318, 153, 7, "#dfeaf0");
      s += rect(388, 44, 112, 92, C.sombre, `rx="10" stroke="${C.gris}" stroke-width="1.5"`) + rect(400, 56, 88, 42, C.nuit, 'rx="5"');
      s += T(444, 86, nb(ph, 1), { s: 27, c: C.jaune, g: 1 }) + T(444, 122, "pH-mètre", { s: 16 });
      s += T(104, 128, "solution", { s: 19 }) + T(104, 154, nature, { s: 25, c, g: 1 });
      // échelle
      for (let v = 0; v < 14; v += 0.25) s += rect(X(v), 226, 480 / 56 + 0.6, 20, teinte(v + 0.125));
      for (let v = 0; v <= 14; v++) s += T(X(v), 268, v, { s: v === 7 ? 19 : 16, g: v === 7, c: v === 7 ? C.craie : C.gris });
      s += T(X(3.2), 292, "acide", { s: 18, c: teinte(2) }) + T(X(7), 292, "neutre", { s: 18, c: teinte(7) }) + T(X(10.8), 292, "basique", { s: 18, c: "#9fa3dd" });
      s += S4.forme(`M${X(ph)} 224l-9 -14h18Z`, C.craie) + rect(X(ph) - 1.5, 224, 3, 24, C.craie);
      return s;
    }
  });
  const texte = () => {
    const v = Number(range.value), n = v < 7 ? "acide" : v > 7 ? "basique" : "neutre";
    readout.innerHTML = `pH = ${nb(v, 1)} ${v < 7 ? "&lt; 7" : v > 7 ? "&gt; 7" : ""} : à 25 °C, la solution est ${S4.fort(n, v > 11 ? "#9fa3dd" : teinte(v))}.`;
    sc.maj();
  };
  range.addEventListener("input", texte);
  texte();
}
