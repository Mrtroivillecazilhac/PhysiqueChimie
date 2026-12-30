/* Animations ajoutées aux chapitres 4 à 8 de 4ème, pour couvrir tout ce que traitent les fiches de cours.
   Outils communs : S4 (animations-scenes-4eme.js) ; symboles électriques : CH7 (animations-ch7-4eme.js). */

/* ---------- Ch. 4 : la vitesse moyenne ---------- */
function initVitesseMoyenne(cfg) {
  const { C, T, nb, i } = S4, readout = S4.$(cfg.readoutId), aR = S4.$(cfg.arretRangeId), ACC = 8;
  // 200 m en 20 s, un arrêt au feu, puis 200 m en 20 s
  const etat = (s, a) => s < 20 ? [s * 10, 10] : s < 20 + a ? [200, 0] : s < 40 + a ? [200 + (s - 20 - a) * 10, 10] : [400, 0];
  let vu = [0, 0, 0];
  const sc = S4.scene(cfg.svgId, {
    h: 300, sol: 200, decor: "route", pose: 3, titre: "Une voiture roule, s'arrête au feu, puis repart",
    dessin({ t }) {
      const a = Number(aR.value), tot = 40 + a, s = Math.min(tot, (t % (tot / ACC + 1.8)) * ACC), [d, v] = etat(s, a), x = 50 + d * 1.1, rouge = s >= 18 && s < 20 + a;
      vu = [d, v, s];
      let q = S4.arbre(30, 180, 0.7) + S4.arbre(400, 180, 0.9) + S4.ligne(8, 214, 818, 214, "#fff", 3, 'stroke-dasharray="26 22"');
      q += S4.rect(296, 96, 6, 96, C.encre) + S4.rect(286, 60, 26, 56, C.encre, 'rx="6"') + S4.rond(299, 74, 9, rouge && a ? C.rouge : "#5c3a35") + S4.rond(299, 101, 9, rouge && a ? "#33493f" : "#4fae7f");
      for (const [m, l] of [[0, "0 m"], [200, "200 m"], [400, "400 m"]]) q += S4.ligne(50 + m * 1.1, 228, 50 + m * 1.1, 242, C.encre, 2.5) + T(50 + m * 1.1, 264, l, { h: 1, s: 18 });
      q += S4.voiture(x, 206, 1, x * 0.1) + (v ? S4.fleche(x, 146, x + 60, 146, C.or, 6) : "");
      return q + S4.panneau(18, 14, 196, 56) + T(116, 40, `chrono : ${nb(s)} s`, { h: 1, s: 21 }) + T(116, 60, "film accéléré 8 fois", { s: 12.5, c: C.doux });
    },
    fiche() {
      const a = Number(aR.value), tot = 40 + a;
      return { titre: "Vitesse moyenne", l: [{ kv: ["au compteur", `${vu[1]} m/s`, vu[1] ? C.vert : C.rouge] }, { sep: 1 }, { p: "sur tout le trajet" }, { fr: [i("v") + " = ", "400 m", tot + " s"] }, { r: `${nb(400 / tot, 1)} m/s`, s: 27 }] };
    }
  });
  const maj = () => {
    const a = Number(aR.value);
    if (a) S4.texte(readout, "L'arrêt fait baisser la vitesse moyenne", `La voiture roule à 10 m/s, mais son arrêt de ${a} s compte dans la durée du trajet : ${40 + a} s au total.`);
    else S4.texte(readout, "Sans arrêt, la vitesse moyenne est égale à la vitesse au compteur", "La vitesse est la même pendant tout le trajet : 10 m/s.");
    sc.relance();
  };
  aR.addEventListener("input", maj); maj();
}

/* ---------- Ch. 4 : la distance d'arrêt ---------- */
function initDistanceArret(cfg) {
  const { C, T, nb } = S4, readout = S4.$(cfg.readoutId), vR = S4.$(cfg.vRangeId);
  const calc = () => { const k = Number(vR.value), v = k / 3.6; return { k, v, r: v, f: v * v / 14 }; }; // réaction : 1 s ; freinage : 7 m/s² (route sèche)
  const sc = S4.scene(cfg.svgId, {
    h: 300, sol: 196, decor: "route", pose: 9, titre: "Une voiture roule pendant la réaction du conducteur, puis freine",
    dessin({ t }) {
      const { v, r, f } = calc(), tf = v / 7, u = Math.min(1 + tf, Math.max(0, (t % (1 + tf + 2.2)) - 0.3)), d = u < 1 ? v * u : r + v * (u - 1) - 3.5 * (u - 1) * (u - 1), E = 3.55, x0 = 56, X = m => x0 + m * E;
      let q = S4.ligne(8, 210, 818, 210, "#fff", 3, 'stroke-dasharray="26 22"');
      q += S4.rect(X(0), 232, r * E, 20, C.jaune, `stroke="${C.encre}" stroke-width="1.5"`) + S4.rect(X(r), 232, f * E, 20, C.rouge, `stroke="${C.encre}" stroke-width="1.5"`);
      q += T(X(0), 274, `réaction : ${nb(r)} m`, { a: "start", c: C.brun }) + T(X(0), 292, `freinage : ${nb(f)} m`, { a: "start", c: C.rouge });
      q += S4.voiture(X(d), 202, 0.62, d * 0.8) + (u >= 1 && u < 1 + tf ? S4.rond(X(d) - 27, 190, 5, "#ff4b2e") : "");
      q += S4.panneau(18, 14, 250, 44) + T(143, 42, u < 0.02 ? "un ballon traverse !" : u < 1 ? "le conducteur réagit" : u < 1 + tf ? "la voiture freine" : "la voiture est arrêtée", { h: 1, s: 20 });
      return q;
    },
    fiche() {
      const { k, v, r, f } = calc();
      return { titre: "Distance d'arrêt", l: [{ f: `${k} km/h = ${nb(v, 1)} m/s` }, { sep: 1 }, { kv: ["réaction (1 s)", nb(r) + " m", C.brun] }, { kv: ["freinage", nb(f) + " m", C.rouge] }, { r: nb(Math.round(r) + Math.round(f)) + " m", s: 30 }, { p: "sur route sèche" }] };
    }
  });
  const maj = () => {
    const { k } = calc();
    S4.texte(readout, "Distance d'arrêt = distance de réaction + distance de freinage", k >= 100 ? "Quand la vitesse double, la distance de freinage est multipliée par 4." : "Pendant la réaction, la voiture roule encore à vitesse constante. Augmente la vitesse et compare les deux barres.");
    sc.relance();
  };
  vR.addEventListener("input", maj); maj();
}

/* ---------- Ch. 5 : le diagramme objet-interactions ---------- */
function initDOI(cfg) {
  const { C, T, borne } = S4, readout = S4.$(cfg.readoutId);
  const CAS = [
    { n: "livre", s: "posé sur une table", o: [["table", 0], ["Terre", 1]], r: "La table touche le livre. La Terre l'attire sans le toucher." },
    { n: "ballon", s: "en l'air, après le tir", o: [["Terre", 1]], r: "Le pied ne touche plus le ballon : il n'agit plus. On néglige ici l'action de l'air." },
    { n: "cerf-volant", s: "dans le vent", o: [["air", 0], ["fil", 0], ["Terre", 1]], r: "L'air et le fil touchent le cerf-volant. La Terre l'attire à distance." }
  ];
  let k = 0;
  const bulle = (x, y, n, c) => S4.oval(x, y, 68, 29, c, `stroke="${C.encre}" stroke-width="2.5"`) + T(x, y + 7, n, { h: 1, s: 21 });
  const dessinObjet = [
    () => S4.rect(58, 200, 134, 9, C.bois, 'rx="3"') + S4.rect(72, 209, 9, 42, C.bois) + S4.rect(170, 209, 9, 42, C.bois) + S4.rect(88, 176, 74, 24, C.bleu, 'rx="3"') + S4.rect(94, 181, 68, 14, "#fff"),
    () => S4.ballon(126, 148, 30),
    t => S4.groupe(`translate(126 ${128 + 6 * Math.sin(t * 2)})`, S4.forme("M0 -46L34 0L0 52L-34 0Z", C.or, `stroke="${C.encre}" stroke-width="2.5"`) + S4.ligne(0, -46, 0, 52, C.encre, 1.8) + S4.ligne(-34, 0, 34, 0, C.encre, 1.8) + S4.trait("M0 52Q-14 82 -40 128", C.encre, 2))
  ];
  const sc = S4.scene(cfg.svgId, {
    h: 300, sol: 252, decor: "ciel", pose: 5, titre: "Un objet et son diagramme objet-interactions",
    dessin({ t }) {
      const c = CAS[k], cx = 387, cy = 152, P = [[293, 56], [293, 248], [481, 56]];
      let q = S4.rect(0, 252, 826, 50, C.herbe) + dessinObjet[k](t) + S4.panneau(218, 14, 338, 274);
      c.o.forEach(([n, d], j) => {
        const [x, y] = d ? P[2] : P[j], a = borne((t - 0.7 - j * 0.9) / 0.4), u = Math.hypot(x - cx, y - cy), ux = (x - cx) / u, uy = (y - cy) / u, l = d ? C.rouge : C.bleu, pt = d ? 'stroke-dasharray="9 7"' : "";
        const x1 = cx + ux * 42, y1 = cy + uy * 31, x2 = x - ux * 42, y2 = y - uy * 31, mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        q += `<g opacity="${a}">` + S4.ligne(x1, y1, x2, y2, l, 4, pt) + S4.fleche(mx, my, x2, y2, l, 0.1) + S4.fleche(mx, my, x1, y1, l, 0.1);
        const f = (px, py, s) => { const vx = ux * s, vy = uy * s; return S4.forme(`M${px} ${py}L${px - vx * 14 - vy * 7} ${py - vy * 14 + vx * 7}L${px - vx * 14 + vy * 7} ${py - vy * 14 - vx * 7}Z`, l); };
        q += f(x2, y2, 1) + f(x1, y1, -1) + bulle(x, y, n, d ? "#f6d9cd" : "#d9e9f4") + "</g>";
      });
      return q + bulle(cx, cy, c.n, "#fbe7b0");
    },
    fiche: () => ({ titre: "Mode d'emploi", l: [{ p: "système étudié" }, { l: CAS[k].n, c: C.brun }, { p: CAS[k].s }, { sep: 1 }, { h: 26, g: (y, x) => S4.ligne(x, y + 12, x + 40, y + 12, C.bleu, 4) + T(x + 50, y + 17, "contact", { a: "start" }) }, { h: 26, g: (y, x) => S4.ligne(x, y + 12, x + 40, y + 12, C.rouge, 4, 'stroke-dasharray="9 7"') + T(x + 50, y + 17, "à distance", { a: "start" }) }] })
  });
  const maj = () => { S4.texte(readout, `Le ${CAS[k].n} est en interaction avec ${CAS[k].o.length} objet${CAS[k].o.length > 1 ? "s" : ""}`, CAS[k].r); sc.relance(); };
  S4.choix(cfg.buttonIds, j => { k = j; maj(); }); maj();
}

/* ---------- Ch. 6 : énergie, puissance et durée ---------- */
function initEnergieDuree(cfg) {
  const { C, T, nb, i } = S4, readout = S4.$(cfg.readoutId), hR = S4.$(cfg.hRangeId);
  const APP = [["lampe à DEL", 10], ["télévision", 100], ["micro-ondes", 800], ["radiateur", 1500]];
  let k = 3;
  const fig = [
    () => S4.rond(130, 120, 40, C.jaune, `stroke="${C.encre}" stroke-width="3"`) + S4.rect(114, 156, 32, 26, C.metal2, `rx="4" stroke="${C.encre}" stroke-width="2.5"`) + [0, 1, 2, 3, 4].map(n => { const a = -Math.PI + n * Math.PI / 4; return S4.ligne(130 + 50 * Math.cos(a), 116 + 50 * Math.sin(a), 130 + 66 * Math.cos(a), 116 + 66 * Math.sin(a), C.jaune, 5); }).join(""),
    () => S4.rect(52, 70, 156, 98, C.encre, 'rx="8"') + S4.rect(60, 78, 140, 82, C.ciel, 'rx="3"') + S4.forme("M60 140L104 100L134 130L158 110L200 146V160H60Z", C.feuille) + S4.rect(104, 168, 52, 10, C.encre) + S4.rect(84, 178, 92, 8, C.encre, 'rx="3"'),
    () => S4.rect(46, 84, 168, 98, C.metal, `rx="8" stroke="${C.encre}" stroke-width="3"`) + S4.rect(58, 96, 104, 74, "#f8d56a", `rx="5" stroke="${C.encre}" stroke-width="2.5"`) + S4.rond(188, 112, 10, C.encre) + S4.rond(188, 146, 10, C.encre) + S4.oval(110, 154, 34, 9, "#fff", `stroke="${C.encre}" stroke-width="2"`),
    t => S4.rect(56, 90, 150, 88, "#fff", `rx="8" stroke="${C.encre}" stroke-width="3"`) + [0, 1, 2, 3, 4, 5].map(n => S4.rect(68 + n * 21, 100, 13, 68, C.metal, 'rx="5"')).join("") + [0, 1, 2].map(n => S4.trait(`M${84 + n * 46} ${78 - 4 * Math.sin(t * 3 + n)}q-9 -10 0 -20t0 -20`, C.or, 4)).join("")
  ];
  const sc = S4.scene(cfg.svgId, {
    h: 296, sol: 192, decor: "mur", titre: "Un appareil électrique et son compteur d'énergie",
    dessin({ t }) {
      const [n, P] = APP[k], h = Number(hR.value), a = t % 5, u = Math.min(1, a / 3.2), E = P * h / 1000;
      let q = S4.rect(0, 182, 826, 120, "rgba(33,52,61,0.1)") + fig[k](t) + T(130, 216, n, { h: 1, s: 21 }) + T(130, 242, `${i("P")} = ${nb(P)} W`, { h: 1, s: 20, c: C.brun });
      q += S4.trait("M212 130H300", C.encre, 4) + S4.panneau(300, 54, 220, 154) + T(410, 84, "compteur", { h: 1, s: 20 }) + S4.rect(322, 98, 176, 46, C.nuit, 'rx="6"') + T(410, 130, `${nb(E * u, k === 0 ? 2 : 1)} kWh`, { h: 1, s: 25, c: "#f8d56a" }) + T(410, 180, `après ${nb(h * u, 1)} h`, { h: 1, s: 20 });
      return q;
    },
    fiche() {
      const P = APP[k][1], h = Number(hR.value), d = k === 0 ? 2 : 1;
      return { titre: "Énergie convertie", l: [{ f: `${i("E")} = ${i("P")} × ${i("t")}` }, { f: `= ${nb(P / 1000, k === 0 ? 2 : 1)} kW × ${h} h` }, { r: `${nb(P * h / 1000, d)} kWh`, s: 28 }, { sep: 1 }, { p: "soit, en joules" }, { l: `${nb(P * h * 3600)} J` }] };
    }
  });
  const maj = () => { S4.texte(readout, "Plus l'appareil est puissant et plus il fonctionne longtemps, plus il convertit d'énergie", "Avec P en kW et t en h, on obtient E en kWh. Pour obtenir des joules, il faut P en W et t en s."); sc.relance(); };
  S4.choix(cfg.buttonIds, j => { k = j; maj(); }, 3); hR.addEventListener("input", maj); maj();
}

/* ---------- Ch. 7 : conducteurs et isolants ---------- */
function initConducteurs(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId), B = S4.chemin([[110, 124], [110, 60], [452, 60], [452, 194], [110, 194], [110, 124]]);
  const OBJ = [
    ["clou en fer", 1, "le fer est un métal", () => S4.rect(-46, -5, 82, 10, C.metal2, `stroke="${C.encre}" stroke-width="2"`) + S4.rect(-54, -13, 8, 26, C.metal2, `stroke="${C.encre}" stroke-width="2"`) + S4.forme("M36 -5L52 0L36 5Z", C.metal2, `stroke="${C.encre}" stroke-width="2"`)],
    ["règle en plastique", 0, "le plastique est un isolant", () => S4.rect(-54, -11, 108, 22, "#f2e29a", `rx="3" stroke="${C.encre}" stroke-width="2"`) + [-42, -28, -14, 0, 14, 28, 42].map(x => S4.ligne(x, -11, x, -3, C.encre, 1.8)).join("")],
    ["pièce de monnaie", 1, "la pièce est en métal", () => S4.rond(0, 0, 25, C.jaune, `stroke="${C.encre}" stroke-width="2.5"`) + T(0, 7, "1", { h: 1, s: 22 }) + S4.ligne(-54, 0, -25, 0, C.encre, 3.5) + S4.ligne(25, 0, 54, 0, C.encre, 3.5)],
    ["bois sec", 0, "le bois sec est un isolant", () => S4.rect(-54, -10, 108, 20, C.bois, `rx="3" stroke="${C.encre}" stroke-width="2"`) + S4.trait("M-44 -2Q-10 -7 44 -1M-44 5Q0 0 44 5", "#7d5228", 1.6)],
    ["mine de crayon", 1, "la mine contient du graphite, un conducteur", () => S4.rect(-54, -4, 108, 8, C.encre, 'rx="3"')],
    ["verre", 0, "le verre est un isolant", () => S4.rect(-54, -9, 108, 18, "#d3ebf5", `rx="8" stroke="${C.encre}" stroke-width="2"`)]
  ];
  let k = 0, s0 = 0, f = 1;
  const sc = S4.scene(cfg.svgId, {
    h: 292, sol: 240, titre: "Un objet placé dans un circuit avec une pile et une lampe",
    dessin({ dt, e }) {
      const o = OBJ[k]; f = e(f, o[1], 12); if (o[1]) s0 += dt * 75;
      return CH7.feuille() + CH7.fil(B) + CH7.courant(B, 13, s0, o[1] ? 1 : 0.25) + CH7.pile(110, 124) + CH7.lampe(452, 124, f, false, 27) + S4.rect(226, 30, 108, 60, C.papier) + S4.groupe("translate(280 60)", o[3]()) + S4.rond(226, 60, 6, C.or, `stroke="${C.encre}" stroke-width="2"`) + S4.rond(334, 60, 6, C.or, `stroke="${C.encre}" stroke-width="2"`) + T(280, 118, o[0], { h: 1, s: 20 }) + T(110, 278, "pile") + T(452, 278, "lampe");
    },
    fiche: () => ({ titre: "Le test", l: [{ p: "objet testé" }, { l: OBJ[k][0] }, { sep: 1 }, { p: "la lampe est" }, CH7.etat(OBJ[k][1]), { v: OBJ[k][1] ? "conducteur" : "isolant", non: !OBJ[k][1] }] })
  });
  const maj = () => { S4.texte(readout, OBJ[k][1] ? "Le courant passe : c'est un conducteur" : "Le courant ne passe pas : c'est un isolant", OBJ[k][2][0].toUpperCase() + OBJ[k][2].slice(1) + "."); sc.maj(); };
  S4.choix(cfg.buttonIds, j => { k = j; maj(); }); maj();
}

/* ---------- Ch. 7 : la tension ---------- */
function initTension(cfg) {
  const { C, T, i } = S4, readout = S4.$(cfg.readoutId), F = C.papier;
  const S = S4.chemin([[132, 138], [132, 74], [490, 74], [490, 222], [132, 222], [132, 138]]);
  const D1 = S4.chemin([[126, 138], [126, 66], [336, 66], [336, 222], [126, 222], [126, 138]]), D2 = S4.chemin([[126, 138], [126, 66], [486, 66], [486, 222], [126, 222], [126, 138]]);
  const volt = (x, y) => S4.rond(x, y, 19, "#d9e9f4", `stroke="${C.encre}" stroke-width="3"`) + T(x, y + 7, "V", { h: 1, s: 21, c: C.bleu });
  const moteur = (x, y, r = 22) => S4.rond(x, y, r, "#fff", `stroke="${C.encre}" stroke-width="3.5"`) + T(x, y + 8, "M", { h: 1, s: 22 });
  const fin = d => S4.trait(d, C.bleu, 2.5), val = (x, y, v, a = "middle") => T(x, y, v, { h: 1, s: 20, c: C.brun, a });
  let der = false, ouv = false, s0 = 0, o = 0, f = 1;
  const V = () => ouv ? ["9 V", "0 V", "0 V"] : der ? ["9 V", "9 V", "9 V"] : ["9 V", "3,5 V", "5,5 V"];
  const sc = S4.scene(cfg.svgId, {
    h: 314, sol: 262, titre: "Des voltmètres mesurent la tension aux bornes de la pile, de la lampe et du moteur",
    dessin({ dt, e }) {
      const v = V(); o = e(o, ouv ? 1 : 0, 10); f = e(f, ouv ? 0 : der ? 1 : 0.6, 12); if (!ouv) s0 += dt * 60;
      let q = S4.panneau(12, 12, 536, 238);
      if (!der) {
        q += fin("M132 104H46V176H132") + volt(46, 140) + fin("M208 74V34H282V74") + volt(245, 34) + fin("M352 74V34H426V74") + volt(389, 34);
        q += CH7.fil(S) + CH7.courant(S, 14, s0, ouv ? 0.25 : 1) + CH7.pile(132, 139) + CH7.lampe(245, 74, f) + moteur(389, 74) + CH7.inter(310, 222, o);
        q += val(46, 200, v[0]) + val(245, 124, v[1]) + val(389, 124, v[2]);
      } else {
        q += fin("M126 104H42V176H126") + volt(42, 140) + fin("M336 104H276V172H336") + volt(276, 138) + fin("M486 104H426V172H486") + volt(426, 138);
        q += CH7.fil(D2) + CH7.fil(D1) + CH7.courant(D1, 10, s0, ouv ? 0.25 : 1) + CH7.courant(D2, 14, s0 + 9, ouv ? 0.25 : 1) + S4.rond(336, 66, 6, C.encre) + S4.rond(336, 222, 6, C.encre) + CH7.pile(126, 139) + CH7.lampe(336, 138, f) + moteur(486, 138) + CH7.inter(228, 66, o);
        q += val(42, 200, v[0]) + val(276, 196, v[1]) + val(426, 196, v[2]);
      }
      return q + T(280, 303, "V : voltmètre, branché en dérivation");
    },
    fiche() {
      const v = V();
      return { titre: ouv ? "Circuit ouvert" : der ? "En dérivation" : "En série", l: [{ kv: ["pile", v[0], C.brun] }, { kv: ["lampe", v[1], C.brun] }, { kv: ["moteur", v[2], C.brun] }, { sep: 1 }, ouv ? { v: "la pile garde sa tension" } : der ? { f: `${i("U")} = ${i("U")}₁ = ${i("U")}₂` } : { f: `${i("U")} = ${i("U")}₁ + ${i("U")}₂` }, !ouv && { v: der ? "loi d'unicité" : "loi d'additivité" }] };
    }
  });
  const btn = S4.$(cfg.btnInterId);
  const maj = () => {
    btn.textContent = ouv ? "Fermer l'interrupteur" : "Ouvrir l'interrupteur";
    if (ouv) S4.texte(readout, "Sans courant, la pile a encore une tension de 9 V", "La tension est nulle aux bornes de la lampe et du moteur, car le courant ne circule plus.");
    else if (der) S4.texte(readout, "En dérivation, la tension est la même pour chaque branche", "La lampe et le moteur sont reliés tous les deux aux bornes de la pile : 9 V chacun.");
    else S4.texte(readout, "En série, les tensions s'additionnent", "La tension de la pile se partage entre la lampe et le moteur : 9 = 3,5 + 5,5.");
    sc.maj();
  };
  S4.choix([cfg.btnSerieId, cfg.btnDerivationId], j => { der = j === 1; maj(); });
  btn.addEventListener("click", () => { ouv = !ouv; maj(); }); maj();
}

/* ---------- Ch. 8 : l'écho ---------- */
function initEcho(cfg) {
  const { C, T, nb, i } = S4, readout = S4.$(cfg.readoutId), dR = S4.$(cfg.dRangeId);
  const sc = S4.scene(cfg.svgId, {
    h: 296, sol: 236, decor: "herbe", pose: 1, titre: "Un cri part vers la falaise, puis l'écho revient",
    dessin({ t }) {
      const d = Number(dR.value), tt = 2 * d / 340, u = Math.min(tt, t % (tt + 1.6)), xa = 104, xb = 460, al = u < tt / 2, p = al ? u / (tt / 2) : 2 - u / (tt / 2), x = xa + (xb - xa) * p, fini = u >= tt;
      let q = S4.forme("M466 236L460 96L482 60L560 44V240Z", "#a59482") + S4.forme("M466 236L460 96L482 60L494 130L488 236Z", "#8d7c6a") + S4.perso(62, 242, 130, { main: [92, 140] });
      if (!fini) for (let k = 0; k < 4; k++) { const xx = al ? x - k * 13 : x + k * 13; if (xx > xa - 4 && xx < xb + 2) q += S4.trait(al ? `M${xx} ${150 - 22 + k * 3}Q${xx + 12} 150 ${xx} ${150 + 22 - k * 3}` : `M${xx} ${150 - 22 + k * 3}Q${xx - 12} 150 ${xx} ${150 + 22 - k * 3}`, al ? C.or : C.bleu, 4.5 - k * 0.7); }
      q += S4.fleche(280, 262, xa, 262, C.encre, 2) + S4.fleche(280, 262, xb, 262, C.encre, 2) + T(280, 284, `${i("d")} = ${d} m`, { h: 1, s: 20 });
      return q + S4.panneau(170, 14, 230, 62) + T(285, 40, `chrono : ${nb(u, 1)} s`, { h: 1, s: 21 }) + T(285, 62, fini ? "l'écho est entendu" : al ? "le son va vers la falaise" : "le son revient", { s: 14, c: fini ? C.vert : C.doux });
    },
    fiche() {
      const d = Number(dR.value), tt = 2 * d / 340;
      return { titre: "L'écho", l: [{ p: "durée de l'aller-retour" }, { f: `${i("t")} = ${nb(tt, 1)} s` }, { sep: 1 }, { p: "distance parcourue" }, { f: `340 × ${nb(tt, 1)} = ${nb(2 * d)} m` }, { p: "distance de la falaise" }, { r: `${nb(2 * d)} / 2 = ${nb(d)} m`, s: 24 }] };
    }
  });
  const maj = () => { S4.texte(readout, "Le son fait un aller-retour : on divise la distance par 2", "Avec v = 340 m/s, on calcule la distance parcourue par le son, puis on prend la moitié pour trouver la distance de l'obstacle."); sc.relance(); };
  dR.addEventListener("input", maj); maj();
}
