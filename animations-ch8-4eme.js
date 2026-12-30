/* Animations du chapitre 8 — 4ème — "Les signaux lumineux et les signaux sonores"
   Une scène par sous-partie (a à f). Outils communs : S4 (animations-scenes-4eme.js). */

/* oreille */
const ch8Oreille = (x, y, actif) => S4.groupe(`translate(${x} ${y})`, S4.forme("M-16 -6Q-18 -38 8 -40Q34 -38 32 -8Q30 8 18 16Q12 22 12 32Q8 46 -8 42Q-14 38 -12 28Z", S4.C.peau, `stroke="${S4.C.encre}" stroke-width="2.5"`) + S4.trait("M-4 -8Q-4 -24 9 -24Q21 -22 18 -8Q14 2 4 6Q0 10 4 16", S4.C.encre, 3) + (actif ? S4.trait("M-30 -18Q-38 0 -30 18M-42 -26Q-54 0 -42 26", S4.C.or, 4) : ""));
/* rayon lumineux avec des grains de lumière qui avancent */
function ch8Rayon(x1, y1, x2, y2, t, vit, c, op = 1) {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, pas = 46;
  let s = S4.ligne(x1, y1, x2, y2, c, 1.4, `opacity="${0.4 * op}"`);
  for (let d = (t * vit) % pas; d < L; d += pas) { const f = Math.min(L, d + 16); s += S4.ligne((x1 + ux * d).toFixed(1), (y1 + uy * d).toFixed(1), (x1 + ux * f).toFixed(1), (y1 + uy * f).toFixed(1), c, 4, `opacity="${op}"`); }
  return s;
}

/* ---------- a. Sources de lumière et vision des objets ---------- */
function initLightSourcesAndVision(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId);
  let diffusant = false;
  const sc = S4.scene(cfg.svgId, {
    h: 300, decor: "nuit", pose: 1, titre: "La lumière arrive dans l'œil depuis une source primaire ou un objet diffusant",
    dessin({ t }) {
      const V = 110, ox = 486, oy = 146;
      let s = "";
      if (!diffusant) {
        const x = 130, y = 92;
        s += S4.rect(0, 258, 826, 50, "#2c4a58") + S4.rect(0, 258, 826, 3, "#3d6070");
        for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6 + 0.42; if (Math.abs(a - 1.47) < 0.2) continue; s += ch8Rayon(x + 28 * Math.cos(a), y + 28 * Math.sin(a), x + 96 * Math.cos(a), y + 96 * Math.sin(a), t, V, C.jaune, 0.5); }
        s += ch8Rayon(x + 28, y + 4, ox - 34, oy - 2, t, V, C.jaune);
        // réverbère
        s += S4.rect(x - 5, y + 26, 10, 142, C.metal) + S4.rect(x + 1, y + 26, 4, 142, C.metal2) + S4.rect(x - 20, 250, 40, 11, C.metal2, 'rx="3"') + S4.rond(x, y, 24, C.jaune) + S4.rond(x, y, 17, "#fff3c4") + S4.forme(`M${x - 29} ${y - 18}Q${x} ${y - 42} ${x + 29} ${y - 18}Z`, C.metal2) + S4.rect(x - 14, y + 20, 28, 8, C.metal2, 'rx="2"') + T(x, 285, "réverbère");
      } else {
        const x = 254, y = 176, sx = 62, sy = 62, L = "#f3eedd";
        s += S4.soleil(sx, sy, 28, t);
        for (let k = -1; k < 2; k++) s += ch8Rayon(sx + 44 - k * 5, sy + 26 + k * 12, x - 32 - k * 8, y - 24 + k * 14, t, V, C.jaune);
        for (const a of [-2.0, -1.5, -1.0, -0.55, 0.45, 2.5, 3.0]) s += ch8Rayon(x + 40 * Math.cos(a), y + 40 * Math.sin(a), x + 100 * Math.cos(a), y + 100 * Math.sin(a), t, V, L, 0.5);
        s += ch8Rayon(x + 40, y - 3, ox - 34, oy + 1, t, V, L) + S4.rond(x, y, 35, L) + S4.rond(x - 10, y - 9, 8, "#d3cbb5") + S4.rond(x + 12, y + 7, 6.5, "#d3cbb5") + S4.rond(x - 5, y + 16, 5, "#d3cbb5");
        s += T(sx, 128, "Soleil", { c: C.jaune }) + T(x, y + 64, "Lune");
      }
      return s + S4.oeil(ox, oy, 1.15) + T(ox, oy + 58, "œil");
    },
    fiche() {
      return diffusant
        ? { titre: "La Lune", l: [{ p: "sa lumière vient" }, { l: "du Soleil" }, { p: "elle en renvoie une partie" }, { l: "dans toutes les directions" }, { sep: 1 }, { v: "objet diffusant" }] }
        : { titre: "Le réverbère", l: [{ p: "sa lumière vient" }, { l: "de lui-même" }, { p: "il l'émet" }, { l: "dans toutes les directions" }, { sep: 1 }, { v: "source primaire" }] };
    }
  });
  const maj = () => {
    if (diffusant) S4.texte(readout, "La Lune renvoie la lumière qu'elle reçoit du Soleil", "Elle ne produit pas de lumière. On la voit quand une partie de la lumière qu'elle diffuse entre dans l'œil.");
    else S4.texte(readout, "Le réverbère allumé émet sa propre lumière", "On le voit parce qu'une partie de cette lumière entre dans l'œil.");
    sc.maj();
  };
  S4.choix([cfg.btnPrimaireId, cfg.btnDiffusantId], k => { diffusant = k === 1; maj(); });
  maj();
}

/* ---------- b. Propagation de la lumière et année-lumière ---------- */
function initLightPropagation(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId), range = S4.$(cfg.dRangeId);
  const AN = 0.45; // une année dure 0,45 s dans l'animation
  let ans = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 290, decor: "nuit", pose: 0.9, titre: "La lumière d'une étoile voyage en ligne droite jusqu'à la Terre",
    dessin({ t }) {
      const d = Number(range.value), xt = 56, pas = 21, x0 = xt + 34, xe = x0 + d * pas, y = 140, u = t % (d * AN + 1.6);
      ans = Math.min(d, u / AN);
      const x = xe - ans * pas;
      let s = T(280, 40, "la lumière se propage en ligne droite", { c: "#c9d6e4" });
      for (let k = 0; k <= d; k++) { const g = xe - k * pas; s += S4.ligne(g, y + 40, g, y + (k % 5 ? 47 : 53), "#fff", 1.5); }
      s += S4.ligne(x0, y + 40, xe, y + 40, "#fff", 1.5) + T(Math.max(70, (xe + x0) / 2), y + 76, d + " al", { h: 1, s: 23 });
      s += S4.ligne(x0, y, xe, y, "#fff", 1.2, 'stroke-dasharray="3 7" opacity="0.5"') + S4.ligne(x, y, xe, y, C.jaune, 2.5, 'opacity="0.6"') + S4.fleche(Math.min(xe, x + 20), y, x, y, C.jaune, 5.5);
      s += S4.terre(xt, y, 28) + T(xt, y - 42, "Terre");
      return s + S4.forme(`M${xe + 8} ${y - 24}L${xe + 14} ${y - 6}L${xe + 32} ${y}L${xe + 14} ${y + 6}L${xe + 8} ${y + 24}L${xe + 2} ${y + 6}L${xe - 16} ${y}L${xe + 2} ${y - 6}Z`, "#dcecff") + T(Math.max(xe + 8, 126), y - 42, "étoile");
    },
    fiche() {
      const d = Number(range.value), a = Math.floor(ans + 1e-6), an = q => `${q} an${q > 1 ? "s" : ""}`;
      return { titre: "Trajet de la lumière", l: [{ kv: ["distance", d + " al"] }, { p: "temps écoulé" }, { r: an(a) }, { b: ans / d, c: C.or }, { sep: 1 }, ans >= d ? { v: `arrivée après ${an(d)}` } : { p: "1 al : distance parcourue par la lumière en 1 an" }] };
    }
  });
  const maj = () => {
    const d = Number(range.value);
    S4.texte(readout, `Une étoile à ${d} al : sa lumière met ${d} an${d > 1 ? "s" : ""} à nous parvenir`, (d === 4 ? "C'est à peu près la distance de Proxima du Centaure, l'étoile la plus proche du Soleil. " : "") + "On modélise le trajet de la lumière par un rayon lumineux : une demi-droite fléchée.");
    sc.relance();
  };
  range.addEventListener("input", maj);
  maj();
}

/* ---------- c. Rayonnements visibles et invisibles ---------- */
function initRadiationTypes(cfg) {
  const { C, T, rect } = S4, readout = S4.$(cfg.readoutId);
  const TYPES = [
    { titre: "Lumière visible", c: "#e0a81c", L: 34, zone: [196, 364], src: "une ampoule", nom: "ampoule", t: "La lumière visible est la seule que notre œil détecte", x: "Elle contient toutes les couleurs, du rouge au violet." },
    { titre: "Infrarouge (IR)", c: "#b0402a", L: 62, zone: [30, 196], src: "une télécommande", nom: "télécommande", t: "L'infrarouge est invisible pour l'œil humain", x: "Une télécommande envoie ses ordres au téléviseur avec un rayonnement infrarouge." },
    { titre: "Ultraviolet (UV)", c: C.violet, L: 17, zone: [364, 530], src: "le Soleil", nom: "Soleil", t: "L'ultraviolet est invisible, et dangereux à forte dose", x: "Le Soleil en émet. Une exposition prolongée est dangereuse pour la peau et les yeux." }
  ];
  const ARC = ["#d9423a", "#ee8434", "#f2c23e", "#6fb35f", "#3f9bc9", "#3d62bd", "#7d4bb0"];
  let n = 0, zg = 196, zd = 364;
  const onde = (x1, x2, y, L, t, c) => { let d = ""; for (let x = x1; x <= x2; x += 2) d += `${d ? "L" : "M"}${x} ${(y + 14 * Math.sin((x - t * 90) * 2 * Math.PI / L)).toFixed(1)}`; return S4.trait(d, c, 4); };
  const sc = S4.scene(cfg.svgId, {
    h: 296, sol: 180, pose: 1, titre: "Infrarouge, visible et ultraviolet : ce que l'œil détecte ou non",
    dessin({ t, e }) {
      const q = TYPES[n], y = 92;
      zg = e(zg, q.zone[0], 8); zd = e(zd, q.zone[1], 8);
      let s = "";
      if (n === 0) s += S4.oval(82, 183, 40, 6, "rgba(207,124,63,0.5)") + rect(66, y + 24, 32, 26, C.metal2, 'rx="4"') + rect(74, y + 50, 16, 42, C.encre) + rect(52, 176, 60, 9, C.encre, 'rx="4"') + S4.rond(82, y - 6, 34, C.jaune, `stroke="${C.encre}" stroke-width="2.5"`) + S4.trait(`M72 ${y + 22}L76 ${y - 8}L88 ${y - 8}L92 ${y + 22}`, C.encre, 2.5);
      if (n === 1) s += S4.groupe(`translate(76 ${y})`, rect(-54, -20, 96, 40, C.encre, 'rx="10"') + rect(42, -9, 9, 18, C.rouge, 'rx="3"') + [-38, -20, -2, 16].map((d, k) => S4.rond(d, k % 2 ? -6 : 6, 5.5, k ? "#dbe7ed" : C.rouge)).join(""));
      if (n === 2) s += S4.soleil(82, y, 30, t);
      s += onde(138, 412, y, q.L, t, q.c) + S4.oeil(466, y, 1.15);
      if (n > 0) s += S4.ligne(428, y + 44, 508, y - 44, C.rouge, 7);
      s += (n ? T(82, 154, q.nom) : "") + T(466, 154, n === 0 ? "détecté" : "non détecté", { c: n === 0 ? C.vert : C.rouge });
      // bande : infrarouge, visible, ultraviolet
      s += S4.panneau(16, 208, 528, 78) + rect(30, 222, 166, 32, "#8c3a2a") + rect(364, 222, 166, 32, "#5a4580");
      ARC.forEach((c, k) => { s += rect(196 + k * 24, 222, 24.5, 32, c); });
      return s + T(113, 243, "infrarouge", { c: "#fff" }) + T(447, 243, "ultraviolet", { c: "#fff" }) + T(280, 276, "visible") + rect(zg - 2, 218, zd - zg + 4, 40, "none", `rx="7" stroke="${C.encre}" stroke-width="4"`);
    },
    fiche() { const q = TYPES[n]; return { titre: q.titre, l: [{ p: "exemple de source" }, { l: q.src }, { sep: 1 }, { p: "pour l'œil humain" }, { v: n === 0 ? "visible" : "invisible", non: n > 0 }, n === 2 && { p: "Protège ta peau et tes yeux." }] }; }
  });
  const maj = () => { S4.texte(readout, TYPES[n].t, TYPES[n].x); sc.maj(); };
  S4.choix(cfg.buttonIds, k => { n = k; maj(); });
  maj();
}

/* ---------- d. Signaux sonores : propagation et vitesse ---------- */
function initSoundPropagation(cfg) {
  const { C, T, nb, i, rect } = S4, $ = S4.$, readout = $(cfg.readoutId), dR = $(cfg.dRangeId), tR = $(cfg.tRangeId);
  // particules d'air au repos ; le son les fait vibrer sur place, elles ne voyagent pas
  const AIR = Array.from({ length: 540 }, (_, k) => [112 + (k % 60) * 5.6 + (Math.random() - 0.5) * 4.6, 52 + Math.floor(k / 60) * 14 + (Math.random() - 0.5) * 11]);
  let vide = false, chrono = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 296, sol: 236, pose: 0.6, titre: "Une cloche vibre : le son se propage dans l'air, pas dans le vide",
    dessin({ t }) {
      const d = Number(dR.value), T0 = Number(tR.value), xa = 106, xb = 450, u = t % (vide ? 4 : T0 + 1.6), front = xa + (xb - xa) * u / T0, vib = Math.exp(-u * 1.1) * 7 * Math.sin(u * 42);
      chrono = u;
      let s = rect(xa, 40, xb - xa, 136, vide ? C.nuit : "rgba(255,255,255,0.8)", `rx="10" stroke="${C.trait}" stroke-width="3"`);
      if (!vide) {
        const repos = [], vibre = [];
        for (const [x, y] of AIR) { const q = (front - x) / 132; if (q > 0 && q < 1) vibre.push([x + Math.sin(Math.PI * q) * 7 * Math.sin(2 * Math.PI * 3 * q), y]); else repos.push([x, y]); }
        s += S4.points(repos, 4, C.ciel, 0.75) + (vibre.length ? S4.points(vibre, 5, C.or, 1) : "");
      } else s += T(278, 116, "vide", { i: 1, s: 28, c: "#f4efe2" });
      // cloche suspendue
      s += S4.trait("M16 238V46H62", C.metal2, 7) + rect(2, 232, 34, 8, C.metal2, 'rx="3"') + S4.groupe(`translate(60 66) rotate(${vib})`, S4.ligne(0, -18, 0, 4, C.encre, 3) + S4.rond(0, 72, 7, C.metal2) + S4.forme("M-33 66Q-22 52 -22 28Q-20 0 0 0Q20 0 22 28Q22 52 33 66Z", C.jaune, `stroke="${C.encre}" stroke-width="2.2"`) + S4.forme("M6 1Q20 4 22 28Q22 52 33 66H16Q12 40 6 1Z", "rgba(33,52,61,0.14)"));
      const recu = !vide && u > T0 && u < T0 + 0.9;
      if (!vide) s += ch8Oreille(506, 112, recu) + S4.fleche(278, 200, xa + 2, 200, C.encre, 2) + S4.fleche(278, 200, xb - 2, 200, C.encre, 2) + rect(214, 188, 128, 24, LAB.wall2) + T(278, 207, `${i("d")} = ${d} m`, { h: 1, s: 20 });
      else s += S4.groupe("translate(506 116)", rect(-26, -8, 52, 66, "#fff", `rx="13" stroke="${C.encre}" stroke-width="2.2"`) + S4.rond(0, -30, 29, "#fff", `stroke="${C.encre}" stroke-width="2.2"`) + rect(-19, -44, 38, 28, C.nuit, 'rx="12"') + S4.trait("M-11 -36Q-8 -40 0 -40", "#fff", 3) + rect(-17, 54, 14, 28, "#fff", `rx="4" stroke="${C.encre}" stroke-width="2.2"`) + rect(3, 54, 14, 28, "#fff", `rx="4" stroke="${C.encre}" stroke-width="2.2"`) + rect(-11, 14, 22, 14, C.or, 'rx="2"'));
      return s + T(60, 282, "cloche") + T(506, 282, vide ? "astronaute" : "oreille") + T(278, 282, vide ? "aucun milieu matériel" : "air (milieu matériel)");
    },
    fiche() {
      if (vide) return { titre: "Dans le vide", l: [{ p: "La cloche vibre, mais il n'y a pas de milieu matériel." }, { sep: 1 }, { p: "son reçu" }, { v: "aucun", non: 1 }] };
      const d = Number(dR.value), t = Number(tR.value);
      return { titre: "Vitesse du son", l: [{ kv: ["chrono", nb(Math.min(chrono, t), 1) + " s", chrono > t ? C.vert : C.encre] }, { b: chrono / t, c: C.or }, { fr: [i("v") + " = ", i("d"), i("t")] }, { fr: ["= ", d + " m", t + " s"] }, { r: `${i("v")} = ${nb(d / t)} m/s`, s: 26 }] };
    }
  });
  const maj = () => {
    const v = Number(dR.value) / Number(tR.value);
    for (const r of [dR, tR]) { r.disabled = vide; r.style.opacity = vide ? 0.35 : 1; }
    if (vide) S4.texte(readout, "Le son ne se propage pas dans le vide", "La vibration a besoin d'un milieu matériel, gazeux, liquide ou solide. L'astronaute n'entend rien.");
    else S4.texte(readout, "Le son est une vibration transmise de proche en proche", (Math.abs(v - 340) < 6 ? "On trouve la vitesse du son dans l'air. " : "Dans l'air, le son se propage à environ 340 m/s. ") + "Les particules d'air vibrent sur place, elles ne vont pas jusqu'à l'oreille.");
    sc.relance();
  };
  dR.addEventListener("input", maj); tR.addEventListener("input", maj);
  S4.choix([cfg.btnMilieuId, cfg.btnVideId], k => { vide = k === 1; maj(); });
  maj();
}

/* ---------- e. La fréquence et les sons audibles ---------- */
function initSoundFrequency(cfg) {
  const { C, T, nb, rect } = S4, readout = S4.$(cfg.readoutId), range = S4.$(cfg.fRangeId);
  const pos = f => (Math.log10(f) - Math.log10(20)) / 3; // 0 pour 20 Hz, 1 pour 20 000 Hz
  let p = pos(Number(range.value)), phase = 0;
  const nature = f => f < 300 ? "plutôt grave" : f > 2000 ? "plutôt aigu" : "ni grave, ni aigu";
  const sc = S4.scene(cfg.svgId, {
    h: 300, sol: 180, titre: "Haut-parleur qui vibre et signal sonore plus ou moins resserré",
    dessin({ dt, e }) {
      const f = Number(range.value), y = 100, xe = 526;
      p = e(p, pos(f), 8);
      const k = (1.5 + 18 * p * p) * 2 * Math.PI / 350;
      phase += dt * 2 * Math.PI * (1.1 + 3.4 * p); // vibration très ralentie pour être visible
      const x0 = 5 * Math.sin(phase);
      // haut-parleur
      let s = S4.oval(76, 184, 62, 7, "rgba(207,124,63,0.5)") + rect(24, 20, 104, 164, C.encre, 'rx="10"') + rect(32, 28, 88, 148, "#33505f", 'rx="7"') + S4.rond(76, 52, 13, C.metal) + S4.rond(76, 52, 6, C.encre) + S4.rond(76, 120, 42, C.metal2) + S4.rond(76, 120, 35 + x0 * 0.5, C.or) + S4.rond(76, 120, 14 + x0 * 0.5, C.encre);
      // signal, tracé sur une feuille
      s += S4.panneau(150, 20, 392, 160) + S4.ligne(164, y, xe, y, C.papier2, 2.5);
      let d = ""; for (let x = 0; x <= 350; x += 1.5) d += `${d ? "L" : "M"}${(168 + x).toFixed(1)} ${(y - 46 * Math.sin(phase - x * k)).toFixed(1)}`;
      s += S4.trait(d, C.bleu, 3.5) + T(162, 40, "vibration de l'air", { a: "start", s: 14.5, c: C.doux });
      // échelle des sons audibles
      const X = v => 50 + 460 * pos(v), yb = 234;
      s += S4.panneau(16, 208, 528, 82) + rect(50, yb - 6, 460, 12, C.papier2, 'rx="6"') + rect(50, yb - 6, 460 * p, 12, C.ciel, 'rx="6"') + S4.rond(50 + 460 * p, yb, 11, C.or, `stroke="${C.encre}" stroke-width="2.5"`);
      for (const v of [20, 200, 2000, 20000]) s += T(X(v), yb + 28, nb(v), { s: 14.5, w: 500 });
      return s + T(36, yb + 48, "grave", { h: 1, a: "start", s: 19 }) + T(524, yb + 48, "aigu", { h: 1, a: "end", s: 19 }) + T(280, yb + 48, "sons audibles, en Hz", { s: 14.5, c: C.doux });
    },
    fiche() { const f = Number(range.value); return { titre: "Fréquence", l: [{ r: nb(f) + " Hz", s: 32 }, { p: "La vibration se reproduit" }, { l: `${nb(f)} fois par seconde` }, { sep: 1 }, { p: "Le son est" }, { v: nature(f) }] }; }
  });
  const maj = () => { S4.texte(readout, "Plus la fréquence est grande, plus le son est aigu", "La fréquence des sons graves est plus faible que celle des sons aigus. Ici, la vibration est très ralentie pour qu'on puisse la voir."); sc.maj(); };
  range.addEventListener("input", maj);
  maj();
}

/* ---------- f. La transmission d'informations ---------- */
function initInformationTransmission(cfg) {
  const { C, T, rect } = S4, readout = S4.$(cfg.readoutId);
  let lumiere = false;
  const sc = S4.scene(cfg.svgId, {
    h: 300, sol: 212, decor: () => lumiere ? "nuit" : "herbe", pose: 1.2, titre: "Chaîne de transmission : émetteur, milieu de transmission, récepteur",
    dessin({ t }) {
      let s = "";
      if (!lumiere) {
        // deux personnes : le son s'affaiblit en s'éloignant
        s += S4.arbre(280, 214, 0.9) + S4.ombre(78, 219, 34) + S4.ombre(482, 219, 34) + S4.perso(78, 218, 136, { c: C.ciel, main: [100, 98] }) + S4.perso(482, 218, 136, { c: C.or, main: [466, 90], dos: 1 });
        for (let k = 0; k < 6; k++) { const u = (t * 0.24 + k / 6) % 1, x = 112 + u * 332, h = 16 + 26 * u; s += S4.trait(`M${x} ${100 - h}Q${x + 16} 100 ${x} ${100 + h}`, C.rouge, 5 * (1 - u) + 1, `opacity="${(1 - u * 0.85).toFixed(2)}"`); }
      } else {
        // un phare envoie des éclats de lumière à un bateau
        const mer = (y, k, c) => { let d = `M0 ${y}`; for (let x = 0; x <= 840; x += 14) d += `L${x} ${(y + 3 * Math.sin(x * 0.05 + t * k)).toFixed(1)}`; return S4.forme(d + "V310H0Z", c); };
        const c = t % 3.2, on = c < 0.35 || (c > 0.7 && c < 1.05) || (c > 1.4 && c < 2.2), by = 3 * Math.sin(t * 1.3);
        if (on) s += S4.forme("M96 54L480 92V130L96 68Z", C.jaune, 'opacity="0.55"');
        s += S4.forme("M50 206L64 80H100L114 206Z", "#fff") + S4.forme("M88 80H100L114 206H98Z", "rgba(33,52,61,0.14)") + S4.forme("M60.5 116L62.5 96H101.5L103.5 116ZM55 164L57.5 140H106.5L109 164Z", C.rouge) + rect(66, 50, 32, 26, on ? "#ffe9a0" : "#33505f", `stroke="${C.encre}" stroke-width="2.5"`) + rect(58, 75, 48, 7, C.metal2, 'rx="2"') + S4.forme("M60 50L82 32L104 50Z", C.rouge);
        s += S4.forme("M0 222Q24 192 82 196Q140 192 164 222Z", "#5d7079") + mer(202, 1, "#25618f");
        s += S4.groupe(`translate(482 ${by})`, rect(-24, 138, 48, 28, "#fff", 'rx="3"') + rect(-16, 145, 13, 11, C.nuit) + rect(4, 145, 13, 11, C.nuit) + S4.ligne(0, 138, 0, 106, C.metal, 4) + S4.forme("M0 106L22 113L0 120Z", C.or) + S4.forme("M-60 166H60L40 212H-40Z", C.rouge) + rect(-60, 166, 120, 7, "#fff")) + mer(210, 1.6, C.bleu);
      }
      // chaîne de transmission
      const Y = 264;
      [[80, "émetteur", C.ciel, 118], [280, "milieu de transmission", C.papier, 200], [480, "récepteur", C.or2, 118]].forEach(([x, m, c, w]) => { s += rect(x - w / 2, Y - 18, w, 36, c, `rx="18" stroke="${C.encre}" stroke-width="2.5"`) + T(x, Y + 5, m, { s: 16, c: C.encre }); });
      const fl = lumiere ? "#fff" : C.encre;
      return s + S4.fleche(142, Y, 177, Y, fl, 4) + S4.fleche(382, Y, 418, Y, fl, 4);
    },
    fiche() {
      return lumiere
        ? { titre: "Signal lumineux", l: [{ kv: ["émetteur", "le phare"] }, { kv: ["milieu", "l'air"] }, { kv: ["récepteur", "le bateau"] }, { sep: 1 }, { p: "vitesse" }, { l: "bien plus rapide que le son" }, { v: "longues distances" }] }
        : { titre: "Signal sonore", l: [{ kv: ["émetteur", "la voix"] }, { kv: ["milieu", "l'air"] }, { kv: ["récepteur", "l'oreille"] }, { sep: 1 }, { p: "Le signal s'affaiblit en s'éloignant." }, { v: "courtes distances", non: 1 }] };
    }
  });
  const maj = () => {
    if (lumiere) S4.texte(readout, "La lumière transmet une information loin et vite", "Les ondes radio d'un téléphone ont le même avantage que les éclats du phare.");
    else S4.texte(readout, "Le son transmet une information à courte distance", "Il s'affaiblit en s'éloignant de l'émetteur : sur de longues distances, il faudrait multiplier les intermédiaires.");
    sc.maj();
  };
  S4.choix([cfg.btnSonId, cfg.btnLumiereId], k => { lumiere = k === 1; maj(); });
  maj();
}
