/* Animations du chapitre 6 — 4ème — "L'énergie"
   Une scène par sous-partie (a à d). Outils communs : S4 (animations-scenes-4eme.js). */

/* ---------- a. Les formes d'énergie ---------- */
function initEnergyForms(cfg) {
  const { C, T, mix, lisse, borne, rect } = S4, $ = S4.$;
  const noyau = Array.from({ length: 26 }, (_, k) => { const r = 5.2 * Math.sqrt(k + 0.5) * 1.55, a = k * 2.4; return [r * Math.cos(a), r * Math.sin(a), k % 5 < 2]; });
  let jauge = 0, phase = 0;
  const modulo = (a, b) => ((a % b) + b) % b;
  const FORMES = [
    { nom: "Énergie cinétique", decor: "route", sol: 214, t: "Un objet en mouvement possède de l'énergie cinétique", x: "Elle augmente lorsque la masse ou la vitesse de l'objet augmente.",
      l: () => [{ p: "énergie de la voiture" }, { b: jauge, c: C.or }, { sep: 1 }, { p: "Elle dépend de" }, { l: "la masse" }, { l: "la vitesse" }],
      d(t) {
        // la voiture accélère puis freine ; la jauge suit v²
        const u = (t % 8) / 8, v = Math.sin(Math.PI * u), dist = 8 / Math.PI * (1 - Math.cos(Math.PI * u)) * 170 + Math.floor(t / 8) * 866;
        jauge = v * v;
        let s = "";
        for (let k = 0; k < 6; k++) s += S4.arbre(modulo(k * 170 - dist * 0.6, 1020) - 90, 192, 0.85 + (k % 3) * 0.15);
        for (let k = 0; k < 14; k++) { const x = modulo(k * 70 - dist, 980) - 70; s += S4.ligne(x, 228, x + 32, 228, "#fff", 3.5); }
        for (let k = 0; k < 4; k++) s += S4.ligne(150 - 80 * v - k * 8, 150 + k * 16, 170 - k * 8, 150 + k * 16, "#fff", 3.5, `opacity="${v * 0.9}"`);
        return s + S4.voiture(270, 226, 1.9, dist * 0.07) + S4.fleche(270, 178, 270 + 20 + 110 * v, 178, C.rouge, 7) + T(270 + 34 + 110 * v, 170, "v", { i: 1, s: 28, c: C.rouge });
      } },
    { nom: "Énergie de position", decor: "ciel", t: "Un objet en hauteur possède de l'énergie potentielle de position", x: "Elle diminue lorsque l'objet se rapproche du sol, et elle est plus grande si l'objet est plus lourd.",
      l: () => [{ p: "énergie de la caisse" }, { b: jauge, c: C.bleu }, { sep: 1 }, { p: "Elle dépend de" }, { l: "la hauteur" }, { l: "la masse" }],
      d(t) {
        // une grue monte puis descend une caisse
        const h = 0.5 - 0.5 * Math.cos(t * 0.9), y = mix(206, 100, h), sol = 252;
        jauge = 0.04 + 0.92 * h;
        let s = rect(0, sol, 826, 60, "#e2c99b") + rect(0, sol, 826, 3, "#cbb07d");
        s += rect(112, 46, 22, sol - 46, C.jaune); for (let k = 0; k < 7; k++) s += S4.ligne(114, 62 + k * 27, 132, 82 + k * 27, C.encre, 2.5);
        s += rect(70, 40, 330, 13, C.jaune) + rect(74, 53, 34, 30, C.metal2) + rect(98, sol - 6, 50, 8, C.encre, 'rx="2"') + S4.ligne(310, 53, 310, y - 16, C.encre, 2) + S4.trait(`M278 ${y}L310 ${y - 16}L342 ${y}`, C.encre, 2);
        s += rect(276, y, 68, 46, C.or2) + S4.trait(`M276 ${y}H344V${y + 46}H276ZM276 ${y}L344 ${y + 46}M344 ${y}L276 ${y + 46}`, C.bois, 3.5);
        if (y < 190) s += S4.fleche(400, (y + 46 + sol) / 2, 400, y + 48, C.bleu, 3) + S4.fleche(400, (y + 46 + sol) / 2, 400, sol - 2, C.bleu, 3) + T(412, (y + 46 + sol) / 2 + 5, "hauteur", { a: "start", c: C.bleu });
        return s;
      } },
    { nom: "Énergie chimique", decor: "labo", sol: 244, t: "Les aliments et les combustibles contiennent de l'énergie chimique", x: "C'est le cas des aliments, du pétrole, du charbon et du gaz.",
      l: () => [{ p: "On la libère" }, { l: "en mangeant" }, { l: "en brûlant un combustible" }],
      d(t) {
        const o = k => 4 * Math.abs(Math.sin(t * 1.2 + k * 0.8)), l = (x, s) => S4.ombre(x, 246, 46, "rgba(207,124,63,0.5)") + T(x, 284, s), Y = 246;
        let s = l(80, "aliments") + l(212, "pétrole") + l(346, "charbon") + l(476, "gaz");
        s += S4.groupe(`translate(80 ${Y - 38 - o(0)})`, S4.forme("M0 -26Q-14 -40 -34 -30Q-48 -14 -36 18Q-20 44 0 34Q20 44 36 18Q48 -14 34 -30Q14 -40 0 -26Z", C.rouge) + S4.forme("M20 -34Q34 -28 34 -10Q32 24 4 35Q22 42 36 18Q48 -14 34 -30Q28 -36 20 -34Z", "rgba(33,52,61,0.16)") + S4.oval(-20, -12, 6, 11, "#fff", 'opacity="0.5"') + S4.trait("M0 -26Q0 -42 8 -50", C.bois, 4.5) + S4.forme("M6 -44Q20 -58 32 -50Q22 -36 6 -44Z", C.feuille));
        s += S4.groupe(`translate(212 ${Y - 46 - o(1)})`, rect(-34, -48, 68, 94, C.bleu, 'rx="7"') + rect(16, -48, 18, 94, "rgba(33,52,61,0.18)", 'rx="7"') + [-48, -18, 12, 40].map(y => rect(-37, y, 74, 6, "#25618f", 'rx="3"')).join("") + S4.forme("M0 -9Q-9 3 0 9Q9 3 0 -9Z", C.encre));
        s += S4.groupe(`translate(346 ${Y - 28 - o(2)})`, S4.forme("M-54 28L-46 0L-26 -14L-14 -42L14 -44L30 -14L50 0L54 28Z", "#3d4b52") + S4.forme("M-46 0L-26 -14L-14 -42L4 -8Z", "#5a6a73") + S4.forme("M14 -44L30 -14L50 0L54 28H0L4 -8Z", "#2b373d"));
        return s + S4.groupe(`translate(476 ${Y - 44 - o(3)})`, rect(-32, -36, 64, 80, C.or, 'rx="16"') + rect(14, -36, 18, 80, "rgba(33,52,61,0.14)", 'rx="12"') + rect(-12, -52, 24, 18, C.metal2, 'rx="4"') + rect(-22, -6, 40, 24, "#fff", 'rx="3"') + T(-2, 12, "gaz", { h: 1, s: 17 }));
      } },
    { nom: "Énergie thermique", decor: "herbe", sol: 236, t: "Le feu fournit de l'énergie thermique", x: "C'est la chaleur que l'on ressent. Le feu fournit aussi de l'énergie lumineuse.",
      l: () => [{ p: "Le feu fournit" }, { l: "de la chaleur", c: C.rouge }, { l: "de la lumière", c: C.brun }],
      d(t) {
        let s = S4.arbre(40, 246, 1) + S4.arbre(526, 246, 1.15) + S4.oval(280, 258, 130, 13, "rgba(33,52,61,0.2)") + S4.flamme(232, 246, 100, t) + S4.flamme(328, 246, 92, t + 3) + S4.flamme(280, 244, 160, t + 1.4);
        s += S4.ligne(202, 254, 356, 234, "#7d5228", 19) + S4.ligne(202, 234, 356, 254, C.bois, 19) + S4.rond(202, 234, 6, "#d9a766") + S4.rond(356, 234, 6, "#c08a4c");
        for (const sg of [-1, 1]) for (let k = 0; k < 3; k++) { const u = (t * 0.45 + k / 3) % 1, x = 280 + sg * (96 + u * 90); s += S4.trait(`M${x} 204q${sg * 9} -14 0 -28t0 -28`, C.rouge, 4.5, `opacity="${Math.sin(Math.PI * u).toFixed(2)}"`); }
        return s;
      } },
    { nom: "Énergie lumineuse", decor: "herbe", sol: 240, t: "La lumière du Soleil transporte de l'énergie", x: "L'énergie lumineuse provenant du Soleil nous éclaire et nous chauffe.",
      l: () => [{ p: "source" }, { l: "le Soleil" }, { sep: 1 }, { p: "Elle nous" }, { l: "éclaire" }, { l: "chauffe" }],
      d(t) {
        let s = S4.soleil(84, 80, 38, t);
        for (let k = 0; k < 5; k++) for (let q = 0; q < 3; q++) {
          const u = (t * 0.35 + q / 3 + k * 0.13) % 1, x1 = 146 + k * 6, y1 = 116 - k * 13, x2 = 376 + k * 26, y2 = 204 - k * 14, v = Math.min(1, u + 0.08);
          s += S4.ligne(mix(x1, x2, u), mix(y1, y2, u), mix(x1, x2, v), mix(y1, y2, v), C.jaune, 5, `opacity="${Math.sin(Math.PI * u).toFixed(2)}"`);
        }
        const b = 3 * Math.sin(t * 1.2);
        s += S4.trait("M450 250V180", "#5d9450", 7);
        [[-1, 232], [1, 218]].forEach(([g, y]) => { s += S4.forme(`M450 ${y}Q${450 + g * 20} ${y - 32 + b} ${450 + g * 54} ${y - 18 + b}Q${450 + g * 34} ${y + 8} 450 ${y}Z`, C.feuille); });
        for (let k = 0; k < 11; k++) { const a = k * 0.5712; s += S4.oval(450 + 25 * Math.cos(a), 164 + 25 * Math.sin(a), 15, 7.5, C.jaune, `transform="rotate(${k * 32.73} ${450 + 25 * Math.cos(a)} ${164 + 25 * Math.sin(a)})" stroke="#d9a21c" stroke-width="1"`); }
        return s + S4.rond(450, 164, 17, "#7d5228") + S4.rond(450, 164, 10, "#996536");
      } },
    { nom: "Énergie nucléaire", decor: "mur", t: "L'énergie nucléaire est contenue dans le noyau des atomes", x: "Dans les centrales nucléaires, des noyaux d'uranium se cassent en deux et libèrent de l'énergie.",
      l: () => [{ p: "combustible" }, { l: "l'uranium" }, { sep: 1 }, { p: "Le noyau se casse et" }, phase ? { v: "libère de l'énergie" } : { l: "..." }],
      d(t) {
        const u = t % 6, choc = 1.6, d = lisse((u - choc) / 1.4), op = Math.min(1, u / 0.3, (6 - u) / 0.4), f = borne((u - choc) / 0.12) * borne((choc + 0.9 - u) / 0.7), cy = 140;
        phase = u >= choc ? 1 : 0;
        let s = S4.panneau(18, 16, 524, 262, "#fff") + `<g opacity="${op}">`;
        if (f > 0) for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; s += S4.ligne(280 + 52 * Math.cos(a), cy + 52 * Math.sin(a), 280 + 88 * Math.cos(a), cy + 88 * Math.sin(a), C.jaune, 6, `opacity="${f}"`); }
        if (u < choc) s += S4.boule(mix(50, 242, u / choc), cy, 8.5, C.metal) + T(84, cy - 22, "neutron");
        noyau.forEach(([x, y, p]) => { const sg = x + y * 0.3 > 0 ? 1 : -1, tr = u < choc ? 0.8 * Math.sin(t * 20 + x) : 0; s += S4.boule(280 + x + sg * d * 104 + tr, cy + y - sg * d * 14, 8.8, p ? C.rouge : C.metal); });
        if (d > 0) [[-0.2, -0.72], [0.15, 0.78], [1.2, -0.45]].forEach(([a, b]) => { s += S4.boule(280 + a * d * 150, cy + b * d * 108, 8.5, C.metal); });
        return s + "</g>" + T(280, 262, u < choc ? "noyau d'uranium" : "deux noyaux plus petits et des neutrons");
      } }
  ];
  let n = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 300, sol: () => FORMES[n].sol, decor: () => FORMES[n].decor, pose: 3, titre: "Illustration animée de la forme d'énergie choisie",
    dessin({ t }) { return FORMES[n].d(t); },
    fiche() { return { titre: FORMES[n].nom, l: FORMES[n].l() }; }
  });
  const prec = $(cfg.prevBtnId), suiv = $(cfg.nextBtnId);
  function maj() {
    S4.texte($(cfg.explainId), FORMES[n].t, FORMES[n].x);
    $(cfg.stepId).textContent = `${n + 1} / 6`;
    prec.disabled = n === 0; suiv.disabled = n === 5;
    sc.relance();
  }
  prec.addEventListener("click", () => { if (n > 0) { n--; maj(); } });
  suiv.addEventListener("click", () => { if (n < 5) { n++; maj(); } });
  maj();
}

/* ---------- b. Les sources d'énergie ---------- */
function initEnergySources(cfg) {
  const { C, T, borne, rect } = S4, readout = S4.$(cfg.readoutId);
  let renouv = false, reste = 1;
  const STOCKS = [["pétrole", "#3d4b52"], ["gaz", C.pale], ["charbon", "#6a777d"], ["uranium", "#9ec45f"]];
  const VIG = [
    ["éolien", (x, t) => {
      let s = S4.forme(`M${x - 5} 232L${x - 2.5} 116H${x + 2.5}L${x + 5} 232Z`, "#fff", `stroke="${C.trait}" stroke-width="1.5"`);
      for (let k = 0; k < 3; k++) s += S4.groupe(`translate(${x} 114) rotate(${t * 90 + k * 120})`, S4.forme("M-3 0Q-8 -24 0 -52Q7 -24 3 0Z", "#fff", `stroke="${C.trait}" stroke-width="1.5"`));
      return s + S4.rond(x, 114, 6, C.or);
    }],
    ["solaire", (x, t) => S4.soleil(x - 14, 104, 18, t) + S4.groupe(`translate(${x} 200)`, S4.ligne(0, 8, 0, 32, C.metal2, 6) + S4.forme("M-42 12L-26 -30H44L30 12Z", C.bleu, 'stroke="#fff" stroke-width="3"') + S4.trait("M-34 -9H37M-3 -30L-10 12M20 -30L10 12", "#fff", 1.6))],
    ["hydraulique", (x, t) => {
      let s = rect(x - 48, 130, 40, 102, C.ciel) + S4.forme(`M${x - 8} 120H${x + 6}L${x + 24} 232H${x - 8}Z`, C.metal) + S4.forme(`M${x + 2} 120H${x + 6}L${x + 24} 232H${x + 14}Z`, C.metal2) + rect(x + 22, 216, 26, 16, C.ciel);
      for (let k = 0; k < 6; k++) { const u = (t * 0.7 + k / 6) % 1; s += S4.rond(x + 10 + 27 * u, 130 + 82 * u * u + 6 * u, 4, "#fff", `stroke="${C.ciel}" stroke-width="1.5"`); }
      return s;
    }],
    ["biomasse", (x, t) => {
      const b = 2.5 * Math.sin(t * 1.3);
      let s = S4.ligne(x, 232, x + b * 0.5, 136, "#5d9450", 6);
      [[212, 1], [194, -1], [174, 1], [156, -1]].forEach(([y, g], k) => { const l = 36 - k * 4; s += S4.forme(`M${x} ${y}Q${x + g * l * 0.5} ${y - 27 + b} ${x + g * l} ${y - 15 + b}Q${x + g * l * 0.7} ${y + 6} ${x} ${y}Z`, C.feuille); });
      return s + S4.forme(`M${x + b * 0.5} 140Q${x - 10} 122 ${x + b} 106Q${x + 12} 122 ${x + b * 0.5} 140Z`, C.feuille);
    }],
    ["géothermie", (x, t) => {
      let s = "";
      for (let k = 0; k < 4; k++) { const u = (t * 0.4 + k / 4) % 1; s += S4.rond(x + 8 * Math.sin(u * 7 + k), 168 - 70 * u, 7 + 12 * u, "#fff", `opacity="${(0.95 * (1 - u)).toFixed(2)}"`); }
      return s + S4.forme(`M${x - 26} 232L${x - 15} 172H${x + 15}L${x + 26} 232Z`, C.papier) + S4.forme(`M${x + 4} 172H${x + 15}L${x + 26} 232H${x + 8}Z`, C.papier2) + rect(x - 18, 168, 36, 7, C.or, 'rx="2"') + S4.trait(`M${x - 8} 258q4 -6 0 -12M${x + 8} 258q4 -6 0 -12`, C.rouge, 3.5);
    }]
  ];
  const sc = S4.scene(cfg.svgId, {
    h: 296, sol: 232, decor: () => renouv ? "herbe" : "ciel", pose: 3.5, titre: "Stocks qui se vident, ou sources qui se renouvellent",
    dessin({ t }) {
      if (renouv) return VIG.map(([nom, f], k) => { const x = 60 + k * 110; return f(x, t) + T(x, 284, nom, { s: 15 }); }).join("");
      // coupe du sous-sol : les gisements se vident, puis la scène recommence
      const u = t % 10, p = borne((u - 0.8) / 7), op = Math.min(1, u / 0.3, (10 - u) / 0.4);
      reste = 1 - p;
      let s = rect(0, 110, 826, 200, "#b98d63") + rect(0, 110, 826, 12, C.herbe) + rect(0, 122, 826, 34, "#cda677") + S4.trait("M0 190Q200 176 420 194T826 186", "#a87d54", 3);
      STOCKS.forEach(([nom, c], k) => {
        const x = 76 + k * 136, h = Math.max(0, 74 * (1 - p * [1.05, 1, 0.82, 0.95][k])), id = `${cfg.svgId}-s${k}`;
        // tour d'extraction et puits
        const pompe = p > 0 && h > 1 ? Math.sin(t * 4 + k) * 5 : 0;
        s += S4.trait(`M${x - 16} 112L${x} 62L${x + 16} 112M${x - 10} 94H${x + 10}M${x - 5} 78H${x + 5}`, C.encre, 3.5) + rect(x - 5, 54 + pompe, 10, 10, C.or) + S4.ligne(x, 64 + pompe, x, 176, C.metal, 4);
        s += `<clipPath id="${id}"><rect x="${x - 54}" y="172" width="108" height="78" rx="30"/></clipPath>` + rect(x - 54, 172, 108, 78, "#8f6540", 'rx="30"') + `<g clip-path="url(#${id})" opacity="${op}">${rect(x - 54, 250 - h, 108, h, c)}</g>` + rect(x - 54, 172, 108, 78, "none", `rx="30" stroke="${C.encre}" stroke-width="2.5"`);
        s += T(x, 278, nom, { s: 16.5 });
      });
      return s;
    },
    fiche() {
      return renouv
        ? { titre: "Renouvelables", l: [{ p: "Elles se renouvellent en permanence." }, { sep: 1 }, { p: "à l'échelle humaine" }, { v: "utilisables sans limite de durée" }] }
        : { titre: "Non renouvelables", l: [{ p: "stock restant" }, { b: reste, c: reste < 0.25 ? C.rouge : C.or }, { sep: 1 }, { p: "stocks limités, ou renouvelés trop lentement" }, { v: "disparaîtront un jour", non: 1 }] };
    }
  });
  const maj = () => {
    if (renouv) S4.texte(readout, "Les sources renouvelables ne s'épuisent pas à l'échelle humaine", "Le vent, le Soleil, l'eau en mouvement, les végétaux et la chaleur de la Terre.");
    else S4.texte(readout, "Les stocks de ces sources sont limités", "Le pétrole, le gaz et le charbon sont des sources fossiles. Avec l'uranium, ces sources disparaîtront un jour à cause de l'exploitation humaine.");
    sc.relance();
  };
  S4.choix([cfg.btnNonRenouvId, cfg.btnRenouvId], k => { renouv = k === 1; maj(); });
  maj();
}

/* ---------- c. La chaîne énergétique : la largeur des flèches suit l'énergie ---------- */
function initEnergyChain(cfg) {
  const { C, T, nb } = S4, readout = S4.$(cfg.readoutId), range = S4.$(cfg.eRangeId);
  const EX = [{ nom: "La pile", conv: ["pile"], entree: "chimique", taux: 0.8 }, { nom: "La centrale nucléaire", conv: ["centrale", "nucléaire"], entree: "nucléaire", taux: 0.33 }];
  let n = 0, E = Number(range.value), k = EX[0].taux;
  const val = () => { const e = Number(range.value), u = Math.round(e * EX[n].taux); return [e, u, e - u]; };
  const sc = S4.scene(cfg.svgId, {
    h: 296, decor: "mur", pose: 1, titre: "Chaîne énergétique : énergie exploitée, énergie utile et énergie dissipée",
    dessin({ t, e }) {
      E = e(E, Number(range.value), 8); k = e(k, EX[n].taux, 6);
      const w = E * 0.09, wu = w * k, wd = w - wu, y = 146, x1 = 190, x2 = 320, yu = y - w / 2 + wu / 2, yd = y + w / 2 - wd / 2, YU = 88, YD = 214;
      const ruban = (yA, yB, l, c) => S4.forme(`M${x2} ${yA - l / 2}C${x2 + 60} ${yA - l / 2} ${x2 + 50} ${yB - l / 2} 430 ${yB - l / 2}V${yB - l / 2 - 10}L${450 + l * 0.22} ${yB}L430 ${yB + l / 2 + 10}V${yB + l / 2}C${x2 + 50} ${yB + l / 2} ${x2 + 60} ${yA + l / 2} ${x2} ${yA + l / 2}Z`, c);
      let s = S4.panneau(16, 14, 528, 268) + S4.rect(30, y - w / 2, x1 - 30, w, C.ciel) + ruban(yu, YU, wu, "#4fa57d") + ruban(yd, YD, wd, C.or);
      // grains d'énergie : 1 sur 3 (centrale) ou 4 sur 5 (pile) devient utile
      const bez = (a, b, u) => { const v = 1 - u; return [v * v * v * x2 + 3 * v * v * u * (x2 + 55) + 3 * v * u * u * (x2 + 55) + u * u * u * 432, v * v * v * a + 3 * v * v * u * a + 3 * v * u * u * b + u * u * u * b]; };
      const G = 15, util = q => Math.floor((q + 1) * EX[n].taux + 1e-9) > Math.floor(q * EX[n].taux + 1e-9);
      for (let q = 0; q < G; q++) {
        const u = (t * 0.16 + q / G) % 1, dec = ((q * 7) % 5 - 2) / 6;
        let p;
        if (u < 0.42) p = [30 + (x1 - 30) * u / 0.42, y + dec * w];
        else if (u < 0.58) continue;
        else p = util(q) ? bez(yu + dec * wu, YU + dec * wu, (u - 0.58) / 0.42) : bez(yd + dec * wd, YD + dec * wd, (u - 0.58) / 0.42);
        s += S4.rond(p[0].toFixed(1), p[1].toFixed(1), 3.6, "#fff");
      }
      // convertisseur
      s += S4.oval(258, y + 4, 80, 56, "rgba(33,52,61,0.16)") + S4.oval(255, y, 80, 56, C.papier2, `stroke="${C.encre}" stroke-width="3"`);
      EX[n].conv.forEach((m, q, l) => { s += T(255, y + 8 + (q - (l.length - 1) / 2) * 24, m, { h: 1, s: 22 }); });
      s += T(100, 212, "énergie", { c: C.bleu }) + T(100, 230, EX[n].entree, { c: C.bleu }) + T(400, 36, "énergie électrique", { c: C.vert }) + T(400, 274, "énergie dissipée", { c: C.brun });
      return s + T(500, YU + 7, nb(E * k) + " J", { h: 1, s: 20 }) + T(500, YD + 7, nb(E - E * k) + " J", { h: 1, s: 20 });
    },
    fiche() {
      const [e, u, d] = val(), W = 200;
      return { titre: EX[n].nom, l: [{ kv: ["exploitée", nb(e) + " J", C.bleu] }, { kv: ["utile", nb(u) + " J", C.vert] }, { kv: ["dissipée", nb(d) + " J", C.brun] }, { sep: 1 }, { h: 46, g: (y, x) => S4.rect(x, y + 4, W, 14, C.ciel, 'rx="3"') + S4.rect(x, y + 22, W * u / e - 1, 14, "#4fa57d", 'rx="3"') + S4.rect(x + W * u / e + 1, y + 22, W * d / e - 1, 14, C.or, 'rx="3"') }, { f: `${nb(u)} + ${nb(d)} = ${nb(e)}` }, { v: "énergie conservée" }] };
    }
  });
  const maj = () => {
    S4.texte(readout, "Énergie exploitée = énergie utile + énergie dissipée", `${EX[n].nom} convertit l'énergie ${EX[n].entree} en énergie électrique. L'énergie n'est ni créée ni détruite : on retrouve tout à la sortie.`);
    sc.maj();
  };
  range.addEventListener("input", maj);
  S4.choix([cfg.btnPileId, cfg.btnCentraleId], q => { n = q; maj(); });
  maj();
}

/* ---------- d. La puissance : deux pompes vident la même cave ---------- */
function initPowerComparison(cfg) {
  const { C, T, nb, borne, rect } = S4, readout = S4.$(cfg.readoutId), range = S4.$(cfg.pRangeId);
  const TRAVAIL = 3000, REF = 250; // énergie à convertir (J) et puissance de la pompe témoin (W)
  function cave(x, P, t, c) {
    const T0 = TRAVAIL / P, p = borne(t / T0), h = 92 * (1 - p), fini = p >= 1;
    let s = rect(x + 20, 104, 190, 128, "#e9d8bf") + rect(x + 20, 104, 190, 128, "none", `stroke="#8f6540" stroke-width="6"`) + rect(x + 26, 100, 178, 10, LAB.wall);
    for (let k = 0; k < 4; k++) s += rect(x + 24 + k * 12, 206 - k * 24, 13, 24 + k * 24 - 1, "#c7ab84");
    if (h > 0.5) s += rect(x + 23, 229 - h, 184, h, C.ciel, 'opacity="0.72"') + S4.ligne(x + 23, 229 - h, x + 207, 229 - h, C.bleu, 2.5);
    // pompe et tuyau
    s += S4.trait(`M${x + 135} 206V80Q${x + 135} 66 ${x + 149} 66H${x + 220}Q${x + 234} 66 ${x + 234} 80V86`, C.metal2, 11) + rect(x + 106, 196, 58, 33, c, `rx="7" stroke="${C.encre}" stroke-width="2"`);
    const a = (fini ? T0 : t) * P / 90;
    s += S4.rond(x + 135, 212, 10.5, "#fff", `stroke="${C.encre}" stroke-width="2"`) + S4.ligne(x + 135 - 7 * Math.cos(a), 212 - 7 * Math.sin(a), x + 135 + 7 * Math.cos(a), 212 + 7 * Math.sin(a), C.encre, 3);
    if (!fini) { const n = Math.round(2 + P / 160); for (let k = 0; k < n; k++) { const u = (t * 2.2 + k / n) % 1; s += S4.rond(x + 234 + (k % 3 - 1) * 4, 90 + 14 * u, 3.5, C.bleu); } }
    return s + T(x + 120, 48, nb(P) + " W", { h: 1, s: 26, c: c === C.or ? C.brun : C.encre }) + S4.panneau(x + 66, 246, 98, 38, fini ? "#cfe6d3" : C.papier) + T(x + 115, 273, nb(Math.min(t, T0), 1) + " s", { h: 1, s: 25, c: fini ? "#1d5c45" : C.encre });
  }
  const sc = S4.scene(cfg.svgId, {
    h: 296, decor: "mur", pose: 2, titre: "Deux pompes de puissances différentes vident la même cave",
    dessin({ t }) {
      const P = Number(range.value), fin = TRAVAIL / Math.min(P, REF) + 2.5, u = t % fin;
      return rect(0, 104, 826, 200, "#b98d63") + rect(0, 104, 826, 11, C.herbe) + cave(16, REF, u, C.metal) + cave(288, P, u, C.or);
    },
    fiche() {
      const P = Number(range.value), r = P / REF;
      return { titre: "Vider la cave", l: [{ p: "même énergie à convertir" }, { f: nb(TRAVAIL) + " J" }, { sep: 1 }, { kv: ["250 W", "12,0 s"] }, { kv: [nb(P) + " W", nb(TRAVAIL / P, 1) + " s", C.brun] }, { v: r === 1 ? "même durée" : r > 1 ? `${nb(r, r % 1 ? 1 : 0)} fois plus vite` : "plus lentement", non: r < 1 }] };
    }
  });
  const maj = () => {
    const P = Number(range.value);
    S4.texte(readout, P === REF ? "Même puissance, même durée" : "Plus la puissance est grande, plus la conversion est rapide", "Les deux pompes doivent convertir la même quantité d'énergie. Change la puissance de la pompe orange et compare les chronomètres.");
    sc.relance();
  };
  range.addEventListener("input", maj);
  maj();
}
