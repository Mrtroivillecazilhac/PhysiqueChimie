/* Animations du chapitre 6 — 4ème — "L'énergie"
   Une scène par sous-partie (a à d). Outils communs : S4 (animations-common.js). */

/* ---------- a. Les formes d'énergie ---------- */
function initEnergyForms(cfg) {
  const { C, T, mix, lisse, borne } = S4, $ = S4.$;
  const jauge = (v, c) => S4.rect(488, 66, 26, 170, "rgba(255,255,255,0.04)", `rx="8" stroke="${C.gris}" stroke-width="1.5"`) + S4.rect(491, 233 - 164 * v, 20, 164 * v, c, 'rx="5"') + T(501, 260, "énergie", { s: 17 });
  const voiture = (x, y, c, k) => S4.groupe(`translate(${x} ${y}) scale(${k})`,
    S4.forme("M-34 -8V-20Q-33 -25 -24 -26L-14 -40H10L21 -26Q35 -24 35 -16V-8Z", c) + S4.forme("M-17 -27L-10 -36H-3V-27ZM1 -27V-36H8L14 -27Z", "#18261f") + [-20, 20].map(d => S4.rond(d, -8, 8, "#18261f", `stroke="${C.gris}" stroke-width="2.5"`)).join(""));
  const noyau = Array.from({ length: 26 }, (_, i) => { const r = 5.2 * Math.sqrt(i + 0.5) * 1.55, a = i * 2.4; return [r * Math.cos(a), r * Math.sin(a), i % 5 < 2]; });
  const FORMES = [
    { nom: "Énergie cinétique", txt: "Un objet en mouvement possède de l'énergie cinétique. Elle augmente lorsque la <strong>masse</strong> ou la <strong>vitesse</strong> de l'objet augmente.",
      d(t) {
        // la voiture accélère puis freine ; la jauge suit v²
        const u = (t % 8) / 8, v = Math.sin(Math.PI * u), dist = 8 / Math.PI * (1 - Math.cos(Math.PI * u)) * 170 + Math.floor(t / 8) * 866;
        let s = S4.rect(0, 206, 470, 40, "#24332c") + S4.ligne(0, 206, 470, 206, C.gris, 2);
        for (let i = 0; i < 9; i++) { const x = ((i * 66 - dist) % 594 + 594) % 594 - 60; s += S4.ligne(Math.min(470, x), 226, Math.min(470, x + 30), 226, C.gris, 2.5, 'opacity="0.6"'); }
        for (let i = 0; i < 3; i++) { const x = ((i * 210 - dist * 0.45) % 630 + 630) % 630 - 70; if (x < 445) s += S4.rect(x - 3, 168, 6, 38, "#745840") + S4.rond(x, 158, 21, "#4f6f5c"); }
        for (let i = 0; i < 4; i++) s += S4.ligne(172 - 60 * v - i * 8, 130 + i * 18, 172 - i * 8, 130 + i * 18, C.craie, 2.5, `opacity="${v * 0.6}"`);
        return s + voiture(240, 206, C.orange, 1.6) + jauge(v * v, C.jaune);
      } },
    { nom: "Énergie potentielle de position", txt: "Un objet situé en hauteur possède de l'énergie potentielle de position. Elle <strong>diminue</strong> lorsque l'objet se rapproche du sol, et elle est plus grande si l'objet est plus lourd.",
      d(t) {
        // une grue monte puis descend une charge
        const h = 0.5 - 0.5 * Math.cos(t * 0.9), y = mix(214, 104, h);
        let s = S4.ligne(20, 246, 470, 246, C.gris, 2) + S4.trait("M120 246V56H350M120 90L170 56M104 246H136", C.orange, 6) + S4.rect(92, 60, 28, 26, C.metal);
        s += S4.ligne(300, 56, 300, y - 14, C.gris, 2) + S4.trait(`M272 ${y}L300 ${y - 14}L328 ${y}`, C.gris, 2) + S4.rect(268, y, 64, 32, "#a8664f", 'rx="3"') + S4.ligne(268, y + 16, 332, y + 16, "#18261f", 1.2) + S4.ligne(300, y, 300, y + 16, "#18261f", 1.2);
        if (y < 196) s += S4.fleche(380, 144, 380, y + 34, C.gris, 2) + S4.fleche(380, y + 60, 380, 245, C.gris, 2) + T(392, (y + 32 + 246) / 2 + 6, "hauteur", { a: "start", s: 17 });
        return s + jauge(0.04 + 0.92 * h, C.jaune);
      } },
    { nom: "Énergie chimique", txt: "Les aliments, le pétrole, le charbon et le gaz contiennent de l'énergie chimique.",
      d(t) {
        const o = i => 4 * Math.sin(t * 1.4 + i * 1.6), l = (x, s) => T(x, 248, s, { s: 19 });
        let s = S4.ligne(30, 214, 530, 214, C.gris, 2);
        s += S4.groupe(`translate(90 ${168 + o(0)})`, S4.forme("M0 -28Q-14 -40 -32 -30Q-46 -14 -34 16Q-20 42 0 32Q20 42 34 16Q46 -14 32 -30Q14 -40 0 -28Z", C.corail) + S4.trait("M0 -28Q0 -42 8 -48", "#8b6b4e", 4) + S4.forme("M6 -42Q18 -56 30 -48Q22 -36 6 -42Z", "#7dbb8e")) + l(90, "aliments");
        s += S4.groupe(`translate(215 ${166 + o(1)})`, S4.rect(-28, -42, 56, 84, "#5d7f99", 'rx="6"') + S4.ligne(-28, -16, 28, -16, "#18261f", 3) + S4.ligne(-28, 14, 28, 14, "#18261f", 3) + S4.forme("M0 -13Q-9 0 0 6Q9 0 0 -13Z", "#18261f")) + l(215, "pétrole");
        s += S4.groupe(`translate(345 ${182 + o(2)})`, S4.forme("M-46 26L-40 0L-22 -12L-14 -34L12 -36L26 -12L44 0L48 26Z", "#39423d", 'stroke="#8d9992" stroke-width="2"') + S4.trait("M-22 -12L4 -6L26 -12M4 -6L-2 26", "#8d9992", 1.6)) + l(345, "charbon");
        return s + S4.groupe(`translate(470 ${172 + o(3)})`, S4.rect(-24, -28, 48, 66, C.vert, 'rx="14"') + S4.rect(-9, -40, 18, 13, C.metal, 'rx="3"') + S4.rect(-24, -4, 48, 18, "#18261f", 'opacity="0.35"')) + l(470, "gaz");
      } },
    { nom: "Énergie thermique", txt: "Le feu fournit de l'énergie <strong>thermique</strong> (de la chaleur) et de l'énergie <strong>lumineuse</strong>.",
      d(t) {
        let s = S4.ligne(100, 238, 460, 238, C.gris, 2) + S4.flamme(236, 226, 96, t) + S4.flamme(322, 226, 88, t + 3) + S4.flamme(280, 224, 152, t + 1.4);
        s += S4.trait("M206 234L354 214", "#745840", 17) + S4.trait("M206 214L354 234", "#8b6b4e", 17);
        for (const sg of [-1, 1]) for (let i = 0; i < 3; i++) { const u = (t * 0.45 + i / 3) % 1, x = 280 + sg * (88 + u * 90); s += S4.trait(`M${x} 190q${sg * 9} -14 0 -28t0 -28`, C.corail, 3.5, `opacity="${Math.sin(Math.PI * u).toFixed(2)}"`); }
        return s;
      } },
    { nom: "Énergie lumineuse", txt: "L'énergie lumineuse provenant du Soleil nous éclaire et nous chauffe.",
      d(t) {
        let s = S4.soleil(92, 112, 36, t) + S4.ligne(20, 246, 540, 246, C.gris, 2);
        for (let i = 0; i < 5; i++) for (let k = 0; k < 3; k++) {
          const u = ((t * 0.35 + k / 3 + i * 0.13) % 1), x1 = 150 + i * 6, y1 = 142 - i * 12, x2 = 372 + i * 26, y2 = 208 - i * 12;
          s += S4.ligne(mix(x1, x2, u), mix(y1, y2, u), mix(x1, x2, Math.min(1, u + 0.08)), mix(y1, y2, Math.min(1, u + 0.08)), C.jaune, 3.5, `opacity="${Math.sin(Math.PI * u).toFixed(2)}"`);
        }
        s += S4.trait("M440 246V200", "#7dbb8e", 6);
        const b = 3 * Math.sin(t * 1.2);
        [[-1, 226, 30], [1, 214, 30]].forEach(([sg, y, l]) => { s += S4.forme(`M440 ${y}Q${440 + sg * l * 0.6} ${y - 28 + b} ${440 + sg * l * 1.6} ${y - 16 + b}Q${440 + sg * l} ${y + 6} 440 ${y}Z`, "#7dbb8e"); });
        for (let i = 0; i < 9; i++) { const a = i * 0.698; s += `<ellipse cx="${440 + 21 * Math.cos(a)}" cy="${182 + 21 * Math.sin(a)}" rx="13" ry="7.5" transform="rotate(${i * 40} ${440 + 21 * Math.cos(a)} ${182 + 21 * Math.sin(a)})" fill="${C.jaune}"/>`; }
        return s + S4.rond(440, 182, 14, "#8b6b4e");
      } },
    { nom: "Énergie nucléaire", txt: "L'énergie nucléaire est contenue dans le noyau des atomes. Celle de l'<strong>uranium</strong> est utilisée dans les centrales nucléaires, où ses noyaux se cassent en deux.",
      d(t) {
        const u = t % 6, choc = 1.6, d = lisse((u - choc) / 1.4), op = Math.min(1, u / 0.3, (6 - u) / 0.4);
        const f = borne((u - choc) / 0.12) * borne((choc + 0.9 - u) / 0.7);
        let s = `<g opacity="${op}">`;
        if (u < choc) s += S4.rond(mix(40, 244, u / choc), 146, 7.5, C.craie) + T(70, 118, "neutron", { s: 18 });
        noyau.forEach(([x, y, p]) => { const sg = x + y * 0.3 > 0 ? 1 : -1, tr = u < choc ? 0.8 * Math.sin(t * 20 + x) : 0; s += S4.rond((280 + x + sg * d * 100 + tr).toFixed(1), (146 + y - sg * d * 14).toFixed(1), 8, p ? C.corail : "#93aec2", 'stroke="#101c16" stroke-width="1"'); });
        if (d > 0) [[-0.2, -0.72], [0.15, 0.82], [1.15, -0.45]].forEach(([a, b]) => { s += S4.rond(280 + a * d * 150, 146 + b * d * 108, 7.5, C.craie); });
        if (f > 0) for (let i = 0; i < 10; i++) { const a = i * 0.628; s += S4.ligne(280 + 52 * Math.cos(a), 146 + 52 * Math.sin(a), 280 + 84 * Math.cos(a), 146 + 84 * Math.sin(a), C.jaune, 4, `opacity="${f}"`); }
        s += T(280, 262, u < choc ? "noyau d'uranium" : "le noyau se casse et libère de l'énergie", { s: 19, c: u < choc ? C.gris : C.jaune });
        return s + "</g>";
      } }
  ];
  let n = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 290, pose: 3, titre: "Illustration animée de la forme d'énergie choisie",
    dessin({ t }) { return FORMES[n].d(t) + T(24, 34, FORMES[n].nom, { a: "start", s: 24, c: C.jaune, g: 1 }); }
  });
  const prec = $(cfg.prevBtnId), suiv = $(cfg.nextBtnId);
  function rendu() {
    $(cfg.explainId).innerHTML = FORMES[n].txt;
    $(cfg.stepId).textContent = `${n + 1} / 6`;
    prec.disabled = n === 0; suiv.disabled = n === 5;
    prec.style.opacity = n === 0 ? 0.4 : 1; suiv.style.opacity = n === 5 ? 0.4 : 1;
    sc.relance();
  }
  prec.addEventListener("click", () => { if (n > 0) { n--; rendu(); } });
  suiv.addEventListener("click", () => { if (n < 5) { n++; rendu(); } });
  rendu();
}

/* ---------- b. Les sources d'énergie ---------- */
function initEnergySources(cfg) {
  const { C, T, mix, borne } = S4, readout = S4.$(cfg.readoutId);
  let renouv = false;
  const STOCKS = [["pétrole", "#5d7f99"], ["gaz", C.vert], ["charbon", "#6d7771"], ["uranium", C.jaune]];
  const VIG = [
    ["éolien", (x, t) => {
      let s = S4.forme(`M${x - 4} 218L${x - 2} 116H${x + 2}L${x + 4} 218Z`, C.craie);
      for (let i = 0; i < 3; i++) s += S4.groupe(`translate(${x} 114) rotate(${t * 90 + i * 120})`, S4.forme("M-3 0Q-7 -22 0 -48Q6 -22 3 0Z", C.craie));
      return s + S4.rond(x, 114, 5, C.orange);
    }],
    ["solaire", (x, t) => S4.soleil(x - 14, 104, 17, t) + S4.groupe(`translate(${x} 188)`, S4.forme("M-38 12L-22 -26H40L26 12Z", "#5d86b5", `stroke="${C.craie}" stroke-width="2"`) + S4.trait("M-30 -7H33M-1 -26L-8 12M20 -26L9 12", C.craie, 1.2) + S4.ligne(0, 12, 0, 30, C.gris, 4))],
    ["hydraulique", (x, t) => {
      let s = S4.rect(x - 42, 120, 34, 98, C.bleu, 'opacity="0.55"') + S4.forme(`M${x - 8} 112H${x + 4}L${x + 20} 218H${x - 8}Z`, C.metal) + S4.rect(x + 18, 204, 26, 14, C.bleu, 'opacity="0.55"');
      for (let i = 0; i < 5; i++) { const u = (t * 0.7 + i / 5) % 1; s += S4.rond(x + 8 + 26 * u, 124 + 82 * u * u + 6 * u, 3.6, "#cfe6f5"); }
      return s;
    }],
    ["biomasse", (x, t) => {
      const b = 2.5 * Math.sin(t * 1.3);
      let s = S4.ligne(x, 218, x + b * 0.5, 130, "#7dbb8e", 5);
      [[200, 1], [184, -1], [166, 1], [150, -1]].forEach(([y, g], i) => { const l = 32 - i * 4; s += S4.forme(`M${x} ${y}Q${x + g * l * 0.5} ${y - 24 + b} ${x + g * l} ${y - 14 + b}Q${x + g * l * 0.7} ${y + 5} ${x} ${y}Z`, "#7dbb8e"); });
      return s + S4.forme(`M${x + b * 0.5} 134Q${x - 9} 118 ${x + b} 104Q${x + 11} 118 ${x + b * 0.5} 134Z`, "#7dbb8e");
    }],
    ["géothermique", (x, t) => {
      let s = S4.rect(x - 42, 200, 84, 18, "#745840") + S4.forme(`M${x - 42} 218Q${x} 206 ${x + 42} 218Z`, C.corail) + S4.rect(x - 7, 168, 14, 42, C.metal);
      for (let i = 0; i < 4; i++) { const u = (t * 0.4 + i / 4) % 1; s += S4.rond(x + 8 * Math.sin(u * 7 + i), 164 - 70 * u, 6 + 11 * u, C.craie, `opacity="${(0.55 * (1 - u)).toFixed(2)}"`); }
      return s;
    }]
  ];
  const sc = S4.scene(cfg.svgId, {
    h: 270, pose: 3.5, titre: "Stocks qui se vident, ou sources qui se renouvellent",
    dessin({ t }) {
      if (renouv) return S4.ligne(16, 218, 544, 218, C.gris, 2) + VIG.map(([nom, f], i) => { const x = 62 + i * 109; return f(x, t) + T(x, 246, nom, { s: 17 }); }).join("");
      // stocks limités : les réservoirs se vident puis la scène recommence
      const u = t % 10, p = borne((u - 0.8) / 7), op = Math.min(1, u / 0.3, (10 - u) / 0.4);
      let s = "";
      STOCKS.forEach(([nom, c], i) => {
        const x = 78 + i * 135, H = 120, h = Math.max(0, H * (0.94 - p * [1.06, 1, 0.8, 0.94][i]));
        s += S4.rect(x - 42, 82, 84, H, "rgba(255,255,255,0.03)", `rx="10" stroke="${C.gris}" stroke-width="2.5"`);
        s += `<g opacity="${op}">${S4.rect(x - 38, 82 + H - 4 - h * 0.95, 76, h * 0.95, c, 'rx="6"')}</g>`;
        s += T(x, 232, nom, { s: 19 });
      });
      return s + T(280, 44, p >= 1 ? "les stocks s'épuisent" : "stocks sur Terre", { s: 20, c: p >= 1 ? C.corail : C.craie, i: 1 });
    }
  });
  const texte = () => {
    readout.innerHTML = renouv
      ? `Une source ${S4.fort("renouvelable", C.vert)} est exploitable sans limite de durée à l'échelle humaine : le vent, le Soleil, l'eau en mouvement, les végétaux et la chaleur de la Terre.`
      : `Une source ${S4.fort("non renouvelable", C.corail)} disparaîtra un jour à cause de l'exploitation humaine : ses stocks sont limités ou se renouvellent beaucoup trop lentement.`;
    sc.relance();
  };
  S4.choix([cfg.btnNonRenouvId, cfg.btnRenouvId], i => { renouv = i === 1; texte(); });
  texte();
}

/* ---------- c. La chaîne énergétique : la largeur des flèches suit l'énergie ---------- */
function initEnergyChain(cfg) {
  const { C, T, nb } = S4, readout = S4.$(cfg.readoutId), range = S4.$(cfg.eRangeId);
  const EX = [
    { conv: ["pile"], entree: "chimique", taux: 0.8 },
    { conv: ["centrale", "nucléaire"], entree: "nucléaire", taux: 0.33 }
  ];
  let n = 0, E = Number(range.value), k = EX[0].taux;
  const sc = S4.scene(cfg.svgId, {
    h: 300, pose: 1, titre: "Chaîne énergétique : énergie exploitée, énergie utile et énergie dissipée",
    dessin({ t, e }) {
      E = e(E, Number(range.value), 8); k = e(k, EX[n].taux, 6);
      const w = E * 0.09, wu = w * k, wd = w - wu, y = 140, x1 = 210, x2 = 330;
      const yu = y - w / 2 + wu / 2, yd = y + w / 2 - wd / 2, YU = 82, YD = 218;
      const ruban = (yA, yB, l, c) => S4.forme(`M${x2} ${yA - l / 2}C${x2 + 60} ${yA - l / 2} ${x2 + 50} ${yB - l / 2} 430 ${yB - l / 2}V${yB - l / 2 - 9}L${446 + l * 0.22} ${yB}L430 ${yB + l / 2 + 9}V${yB + l / 2}C${x2 + 50} ${yB + l / 2} ${x2 + 60} ${yA + l / 2} ${x2} ${yA + l / 2}Z`, c, 'opacity="0.8"');
      let s = S4.rect(20, y - w / 2, x1 - 20, w, C.bleu, 'opacity="0.8"') + ruban(yu, YU, wu, C.vert) + ruban(yd, YD, wd, C.corail);
      // grains d'énergie : 1 grain sur 3 (centrale) ou 4 grains sur 5 (pile) devient utile
      const bez = (a, b, u) => { const v = 1 - u; return [v * v * v * x2 + 3 * v * v * u * (x2 + 55) + 3 * v * u * u * (x2 + 55) + u * u * u * 432, v * v * v * a + 3 * v * v * u * a + 3 * v * u * u * b + u * u * u * b]; };
      const G = 15, util = i => Math.floor((i + 1) * EX[n].taux + 1e-9) > Math.floor(i * EX[n].taux + 1e-9);
      for (let i = 0; i < G; i++) {
        const u = (t * 0.16 + i / G) % 1, dec = ((i * 7) % 5 - 2) / 6;
        let p;
        if (u < 0.42) p = [20 + (x1 - 20) * u / 0.42, y + dec * w];
        else if (u < 0.58) continue;
        else p = util(i) ? bez(yu + dec * wu, YU + dec * wu, (u - 0.58) / 0.42) : bez(yd + dec * wd, YD + dec * wd, (u - 0.58) / 0.42);
        s += S4.rond(p[0].toFixed(1), p[1].toFixed(1), 3.2, "#18261f", 'opacity="0.75"');
      }
      // convertisseur
      s += `<ellipse cx="270" cy="${y}" rx="72" ry="54" fill="#22362c" stroke="${C.craie}" stroke-width="2.5"/>`;
      EX[n].conv.forEach((m, i, l) => { s += T(270, y + 7 + (i - (l.length - 1) / 2) * 22, m, { s: 21, c: C.craie, g: 1 }); });
      s += T(110, 222, "énergie " + EX[n].entree, { s: 18, c: C.bleu }) + T(110, 246, nb(E) + " J", { s: 21, c: C.craie });
      s += T(470, 34, "énergie électrique", { s: 18, c: C.vert, a: "end" }) + T(476 + 0, 90, nb(E * k) + " J", { s: 21, c: C.craie, a: "start" });
      s += T(470, 290, "énergie dissipée", { s: 18, c: C.corail, a: "end" }) + T(476, 226, nb(E - E * k) + " J", { s: 21, c: C.craie, a: "start" });
      return s;
    }
  });
  const texte = () => {
    const e0 = Number(range.value), eu = Math.round(e0 * EX[n].taux);
    readout.innerHTML = `E<sub>exploitée</sub> = E<sub>utile</sub> + E<sub>dissipée</sub><br>${S4.fort(nb(e0) + " J", C.bleu)} = ${S4.fort(nb(eu) + " J", C.vert)} + ${S4.fort(nb(e0 - eu) + " J", C.corail)} : l'énergie est <strong>conservée</strong>, elle n'est ni créée ni détruite.`;
    sc.maj();
  };
  range.addEventListener("input", texte);
  S4.choix([cfg.btnPileId, cfg.btnCentraleId], i => { n = i; texte(); });
  texte();
}

/* ---------- d. La puissance : deux pompes vident la même cave ---------- */
function initPowerComparison(cfg) {
  const { C, T, nb, borne } = S4, readout = S4.$(cfg.readoutId), range = S4.$(cfg.pRangeId);
  const TRAVAIL = 3000, REF = 250; // énergie à convertir (J) et puissance de la pompe témoin (W)
  function cave(x, P, t, c) {
    const T0 = TRAVAIL / P, p = borne(t / T0), h = 96 * (1 - p), fini = p >= 1, tourne = fini ? 0 : t;
    let s = S4.trait(`M${x} 106H${x + 24}V232H${x + 216}V106H${x + 240}`, C.gris, 3);
    if (h > 0.5) s += S4.rect(x + 26, 230 - h, 188, h, C.bleu, 'opacity="0.42"') + S4.ligne(x + 26, 230 - h, x + 214, 230 - h, C.bleu, 2);
    // pompe et tuyau
    s += S4.trait(`M${x + 120} 206V82Q${x + 120} 70 ${x + 132} 70H${x + 222}Q${x + 232} 70 ${x + 232} 80V88`, C.metal, 9) + S4.rect(x + 94, 200, 52, 30, c, 'rx="7"');
    const a = tourne * P / 90;
    s += S4.rond(x + 120, 215, 10, "#18261f") + S4.ligne(x + 120 - 8 * Math.cos(a), 215 - 8 * Math.sin(a), x + 120 + 8 * Math.cos(a), 215 + 8 * Math.sin(a), C.craie, 2.5);
    if (!fini) { const n = Math.round(2 + P / 160); for (let i = 0; i < n; i++) { const u = (t * 2.2 + i / n) % 1; s += S4.rond(x + 232 + (i % 3 - 1) * 3.5, 90 + 16 * u, 3, C.bleu); } }
    s += T(x + 120, 36, nb(P) + " W", { s: 25, c, g: 1 });
    return s + T(x + 120, 268, nb(Math.min(t, T0), 1) + " s", { s: 26, c: fini ? C.jaune : C.craie, g: fini });
  }
  const sc = S4.scene(cfg.svgId, {
    h: 285, pose: 2, titre: "Deux pompes de puissances différentes vident la même cave",
    dessin({ t }) {
      const P = Number(range.value), fin = TRAVAIL / Math.min(P, REF) + 2.5, u = t % fin;
      return cave(20, REF, u, C.metal) + cave(288, P, u, C.orange);
    }
  });
  const texte = () => {
    const P = Number(range.value), t = TRAVAIL / P, r = P / REF;
    readout.innerHTML = `Les deux pompes doivent convertir la même énergie : ${nb(TRAVAIL)} J. Celle de ${S4.fort(nb(P) + " W", "var(--orange)")} met ${S4.fort(nb(t, 1) + " s")}, celle de 250 W met 12,0 s.<br>` +
      (r === 1 ? "Même puissance, même durée. Change la puissance pour comparer." : `Plus la puissance est grande, plus la conversion est <strong>rapide</strong>.`);
    sc.relance();
  };
  range.addEventListener("input", texte);
  texte();
}
