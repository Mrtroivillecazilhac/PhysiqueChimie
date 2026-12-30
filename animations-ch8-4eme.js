/* Animations du chapitre 8 — 4ème — "Les signaux lumineux et les signaux sonores"
   Une scène par sous-partie (a à f). Outils communs : S4 (animations-common.js). */

/* œil vu de profil, qui regarde vers la gauche */
const ch8Oeil = (x, y, k = 1) => S4.groupe(`translate(${x} ${y}) scale(${k})`,
  S4.forme("M-26 0Q-14 -22 14 -24Q30 -22 32 0Q30 22 14 24Q-14 22 -26 0Z", S4.C.craie) + S4.forme("M-20 -9Q-12 0 -20 9Q-26 4 -26 0T-20 -9Z", "#18261f") + S4.trait("M-13 -13Q-4 0 -13 13", "#5f9bd1", 6) + S4.trait("M-30 -8Q-14 -32 20 -32", S4.C.gris, 3));
/* oreille */
const ch8Oreille = (x, y, c = S4.C.craie) => S4.groupe(`translate(${x} ${y})`, S4.trait("M-14 -8Q-14 -34 8 -34Q30 -32 28 -8Q26 6 16 14Q10 20 10 28Q8 40 -4 38", c, 5) + S4.trait("M-2 -8Q-2 -20 8 -20Q17 -18 15 -6Q12 2 4 4", c, 4));
/* rayon lumineux avec un grain de lumière qui avance */
function ch8Rayon(x1, y1, x2, y2, t, vit, c, op = 1) {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, pas = 46;
  let s = S4.ligne(x1, y1, x2, y2, c, 1.3, `opacity="${0.35 * op}"`);
  for (let d = (t * vit) % pas; d < L; d += pas) { const f = Math.min(L, d + 16); s += S4.ligne((x1 + ux * d).toFixed(1), (y1 + uy * d).toFixed(1), (x1 + ux * f).toFixed(1), (y1 + uy * f).toFixed(1), c, 3.5, `opacity="${op}"`); }
  return s;
}

/* ---------- a. Sources de lumière et vision des objets ---------- */
function initLightSourcesAndVision(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId);
  let diffusant = false;
  const sc = S4.scene(cfg.svgId, {
    h: 290, pose: 1, titre: "La lumière arrive dans l'œil depuis une source primaire ou un objet diffusant",
    dessin({ t }) {
      const V = 110, ox = 490, oy = 150;
      let s = "";
      if (!diffusant) {
        const x = 130, y = 92;
        for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + 0.42; if (Math.abs(a - 1.47) < 0.2) continue; s += ch8Rayon(x + 24 * Math.cos(a), y + 24 * Math.sin(a), x + 92 * Math.cos(a), y + 92 * Math.sin(a), t, V, C.jaune, 0.45); }
        s += ch8Rayon(x + 24, y + 4, ox - 30, oy - 2, t, V, C.jaune);
        // réverbère
        s += S4.ligne(30, 262, 530, 262, C.gris, 2) + S4.rect(x - 4, y + 18, 8, 152, C.metal) + S4.rect(x - 16, 254, 32, 8, C.metal, 'rx="2"') + S4.rond(x, y, 20, C.jaune) + S4.forme(`M${x - 24} ${y - 16}Q${x} ${y - 34} ${x + 24} ${y - 16}Z`, C.metal) + S4.rect(x - 11, y + 16, 22, 7, C.metal);
        s += T(x + 26, 238, "réverbère", { s: 19, a: "start" });
      } else {
        const x = 250, y = 176, sx = 66, sy = 66;
        s += S4.soleil(sx, sy, 27, t);
        for (let i = -1; i < 2; i++) s += ch8Rayon(sx + 44 - i * 5, sy + 26 + i * 12, x - 30 - i * 8, y - 22 + i * 14, t, V, C.jaune);
        for (const a of [-2.0, -1.5, -1.0, -0.55, 0.45, 2.5, 3.0]) s += ch8Rayon(x + 36 * Math.cos(a), y + 36 * Math.sin(a), x + 96 * Math.cos(a), y + 96 * Math.sin(a), t, V, "#e9e2cc", 0.45);
        s += ch8Rayon(x + 36, y - 3, ox - 30, oy + 1, t, V, "#e9e2cc");
        s += S4.rond(x, y, 31, "#dcd6c4") + S4.rond(x - 9, y - 8, 7, "#c3bca8") + S4.rond(x + 10, y + 6, 5.5, "#c3bca8") + S4.rond(x - 4, y + 14, 4, "#c3bca8");
        s += T(sx, 128, "Soleil", { s: 19, c: C.jaune }) + T(x, y + 66, "Lune", { s: 19 });
      }
      return s + ch8Oeil(ox, oy) + T(ox, oy + 56, "œil", { s: 19 });
    }
  });
  const texte = () => {
    readout.innerHTML = diffusant
      ? `La Lune est un ${S4.fort("objet diffusant")} : elle ne produit pas de lumière, elle renvoie dans toutes les directions une partie de la lumière reçue du Soleil. On la voit quand cette lumière entre dans l'œil.`
      : `Le réverbère allumé est une ${S4.fort("source primaire")} : il émet sa propre lumière, dans toutes les directions. On le voit parce qu'une partie de cette lumière entre dans l'œil.`;
    sc.maj();
  };
  S4.choix([cfg.btnPrimaireId, cfg.btnDiffusantId], i => { diffusant = i === 1; texte(); });
  texte();
}

/* ---------- b. Propagation de la lumière et année-lumière ---------- */
function initLightPropagation(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId), range = S4.$(cfg.dRangeId);
  const ETOILES = Array.from({ length: 50 }, (_, i) => [(i * 197.3) % 560, (i * 113.7 + (i % 7) * 31) % 280]);
  const AN = 0.45; // une année dure 0,45 s dans l'animation
  const sc = S4.scene(cfg.svgId, {
    h: 260, pose: 0.9, titre: "La lumière d'une étoile voyage en ligne droite jusqu'à la Terre",
    dessin({ t }) {
      const d = Number(range.value), xt = 56, pas = 21.6, xe = xt + 30 + d * pas - 6, y = 122;
      const duree = d * AN, u = t % (duree + 1.6), ans = Math.min(d, u / AN), x = xe - ans * pas;
      let s = "";
      for (let i = 0; i <= d; i++) { const g = xe - i * pas; s += S4.ligne(g, y + 34, g, y + (i % 5 ? 41 : 46), C.gris, 1.5); }
      s += S4.ligne(xe - d * pas, y + 34, xe, y + 34, C.gris, 1.5) + T((xe + xe - d * pas) / 2, y + 68, d + " al", { s: 21, c: C.craie });
      s += S4.ligne(xe - d * pas, y, xe, y, C.gris, 1.2, 'stroke-dasharray="2 7"');
      s += S4.ligne(x, y, xe, y, C.jaune, 2, 'opacity="0.55"') + S4.fleche(Math.min(xe, x + 18), y, x, y, C.jaune, 4.5);
      s += S4.terre(xt, y, 24) + T(xt, y - 38, "Terre", { s: 18 });
      s += S4.forme(`M${xe + 8} ${y - 22}L${xe + 13} ${y - 5}L${xe + 30} ${y}L${xe + 13} ${y + 5}L${xe + 8} ${y + 22}L${xe + 3} ${y + 5}L${xe - 14} ${y}L${xe + 3} ${y - 5}Z`, "#cfe0f5") + T(Math.max(xe + 8, 150), y - 38, "étoile", { s: 18 });
      const a = Math.floor(ans + 1e-6);
      s += T(280, 238, ans >= d ? "La lumière arrive !" : `Durée du trajet : ${a} an${a > 1 ? "s" : ""}`, { s: 22, c: ans >= d ? C.jaune : C.craie });
      return [S4.points(ETOILES, 1.6, C.craie, 0.3), s];
    }
  });
  const texte = () => {
    const d = Number(range.value);
    readout.innerHTML = `La lumière se propage en <strong>ligne droite</strong> : on la modélise par un rayon lumineux. L'étoile est à ${S4.fort(d + " al")}, sa lumière met donc ${S4.fort(d + " an" + (d > 1 ? "s" : ""))} à nous parvenir.${d === 4 ? "<br>C'est à peu près la distance de Proxima du Centaure, l'étoile la plus proche du Soleil." : ""}`;
    sc.relance();
  };
  range.addEventListener("input", texte);
  texte();
}

/* ---------- c. Rayonnements visibles et invisibles ---------- */
function initRadiationTypes(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId);
  const TYPES = [
    { nom: "lumière visible", c: C.jaune, L: 34, zone: [180, 380], txt: `La ${S4.fort("lumière visible")} est le seul rayonnement que notre œil détecte. Elle contient toutes les couleurs, du rouge au violet.` },
    { nom: "infrarouge", c: "#c4553f", L: 62, zone: [20, 180], txt: `L'${S4.fort("infrarouge (IR)", C.corail)} est invisible pour l'œil humain. Une télécommande envoie ses ordres au téléviseur avec un rayonnement infrarouge.` },
    { nom: "ultraviolet", c: "#a487dd", L: 17, zone: [380, 540], txt: `L'${S4.fort("ultraviolet (UV)", "#b9a0ea")} est invisible pour l'œil humain. Le Soleil en émet : une exposition prolongée est <strong>dangereuse</strong> pour la peau et les yeux.` }
  ];
  const ARC = ["#d9534a", "#e58a4a", "#e8c468", "#83b872", "#5aa0c8", "#5b72c0", "#8a5fc0"];
  let n = 0, zg = 180, zd = 380;
  const onde = (x1, x2, y, L, t, c) => { let d = ""; for (let x = x1; x <= x2; x += 2) d += `${d ? "L" : "M"}${x} ${(y + 13 * Math.sin((x - t * 90) * 2 * Math.PI / L)).toFixed(1)}`; return S4.trait(d, c, 3.5); };
  const sc = S4.scene(cfg.svgId, {
    h: 290, pose: 1, titre: "Infrarouge, visible et ultraviolet : ce que l'œil détecte ou non",
    dessin({ t, e }) {
      const q = TYPES[n], y = 92;
      zg = e(zg, q.zone[0], 8); zd = e(zd, q.zone[1], 8);
      let s = "";
      // source
      if (n === 0) s += S4.rond(78, y - 6, 27, C.jaune) + S4.rect(65, y + 20, 26, 19, C.metal, 'rx="4"') + S4.trait(`M70 ${y + 4}L74 ${y - 10}L82 ${y - 10}L86 ${y + 4}`, "#18261f", 2.5) + T(78, y + 66, "ampoule", { s: 18 });
      if (n === 1) s += S4.groupe(`translate(78 ${y})`, S4.rect(-46, -17, 80, 34, C.sombre, `rx="9" stroke="${C.gris}" stroke-width="2"`) + S4.rect(33, -8, 9, 16, "#c4553f", 'rx="3"') + [-32, -16, 0, 16].map((d, i) => S4.rond(d, i % 2 ? -5 : 5, 4.5, i ? C.gris : C.corail)).join("")) + T(78, y + 66, "télécommande", { s: 18 });
      if (n === 2) s += S4.soleil(78, y, 25, t) + T(78, y + 66, "Soleil", { s: 18 });
      s += onde(126, 404, y, q.L, t, q.c);
      // l'œil détecte ou pas
      s += ch8Oeil(456, y, 1.05) + T(456, y + 66, n === 0 ? "détecté par l'œil" : "invisible pour l'œil", { s: 18, c: n === 0 ? C.vert : C.corail });
      if (n > 0) s += S4.ligne(420, y + 40, 496, y - 40, C.corail, 5);
      // bande : infrarouge, visible, ultraviolet
      const yb = 200;
      s += S4.rect(20, yb, 160, 34, "#5a2f28") + S4.rect(380, yb, 160, 34, "#3b3158");
      ARC.forEach((c, i) => { s += S4.rect(180 + i * 200 / 7, yb, 200 / 7 + 0.5, 34, c); });
      s += T(100, yb + 23, "infrarouge", { s: 18, c: "#f0b8aa" }) + T(460, yb + 23, "ultraviolet", { s: 18, c: "#cfc0f2" }) + T(280, yb + 60, "visible", { s: 18, c: C.craie });
      s += S4.rect(zg - 2, yb - 5, zd - zg + 4, 44, "none", `rx="7" stroke="${C.craie}" stroke-width="3.5"`);
      return s;
    }
  });
  const texte = () => { readout.innerHTML = TYPES[n].txt; sc.maj(); };
  S4.choix(cfg.buttonIds, i => { n = i; texte(); });
  texte();
}

/* ---------- d. Signaux sonores : propagation et vitesse ---------- */
function initSoundPropagation(cfg) {
  const { C, T, nb, borne } = S4, $ = S4.$, readout = $(cfg.readoutId), dR = $(cfg.dRangeId), tR = $(cfg.tRangeId);
  // particules d'air au repos ; le son les fait vibrer sur place, elles ne voyagent pas
  const AIR = Array.from({ length: 620 }, (_, i) => [108 + (i % 62) * 5.6 + (Math.random() - 0.5) * 4.6, 62 + Math.floor(i / 62) * 13 + (Math.random() - 0.5) * 11]);
  let vide = false;
  const sc = S4.scene(cfg.svgId, {
    h: 290, pose: 0.6, titre: "Une cloche vibre : le son se propage dans l'air, pas dans le vide",
    dessin({ t }) {
      const d = Number(dR.value), T0 = Number(tR.value), xa = 104, xb = 458;
      const cyc = vide ? 4 : T0 + 1.6, u = t % cyc, front = xa + (xb - xa) * u / T0;
      const vib = Math.exp(-u * 1.1) * 7 * Math.sin(u * 42);
      let s = "";
      if (!vide) {
        // trois compressions qui suivent le front (en jaune)
        const repos = [], vibre = [];
        for (const [x, y] of AIR) {
          const q = (front - x) / 132;
          if (q > 0 && q < 1) vibre.push([x + Math.sin(Math.PI * q) * 7 * Math.sin(2 * Math.PI * 3 * q), y]); else repos.push([x, y]);
        }
        s += S4.points(repos, 3.4, "#a9cfc4", 0.6) + (vibre.length ? S4.points(vibre, 4, C.jaune, 0.95) : "");
      }
      s += S4.rect(104, 52, 354, 140, "none", `rx="10" stroke="${C.gris}" stroke-width="1.5" stroke-dasharray="${vide ? "4 6" : "none"}"`);
      // cloche
      s += S4.groupe(`translate(58 82) rotate(${vib})`, S4.trait("M0 -8V4", C.gris, 4) + S4.forme("M-30 62Q-20 50 -20 28Q-18 2 0 2Q18 2 20 28Q20 50 30 62Z", C.jaune) + S4.rond(0, 68, 6, C.metal));
      // oreille ou astronaute
      const recu = !vide && u > T0 && u < T0 + 0.9;
      if (!vide) s += ch8Oreille(504, 122, recu ? C.jaune : C.craie) + S4.fleche(280, 216, xa + 2, 216, C.gris, 1.8) + S4.fleche(280, 216, xb - 2, 216, C.gris, 1.8) + T(280, 242, `d = ${d} m`, { s: 21, c: C.craie });
      else {
        s += S4.groupe("translate(506 122)", S4.rect(-22, -6, 44, 56, C.craie, 'rx="12"') + S4.rond(0, -24, 25, C.craie) + S4.rect(-16, -36, 32, 24, "#2c4a66", 'rx="10"') + S4.rect(-14, 46, 11, 24, C.craie, 'rx="4"') + S4.rect(3, 46, 11, 24, C.craie, 'rx="4"') + S4.rect(-9, 12, 18, 11, C.corail, 'rx="2"'));
        s += T(280, 128, "vide", { s: 24, i: 1 });
      }
      s += T(280, vide ? 250 : 274, vide ? "aucun son reçu" : recu ? "Le son est reçu !" : `t = ${nb(Math.min(u, T0), 1)} s`, { s: 22, c: vide ? C.corail : recu ? C.jaune : C.craie });
      return s;
    }
  });
  const texte = () => {
    const d = Number(dR.value), t = Number(tR.value);
    for (const r of [dR, tR]) { r.disabled = vide; r.style.opacity = vide ? 0.35 : 1; }
    readout.innerHTML = vide
      ? `Sans milieu matériel, la vibration n'a rien à faire vibrer : le son ${S4.fort("ne se propage pas dans le vide", C.corail)}.`
      : `Le son est une <strong>vibration</strong> transmise de proche en proche par l'air.<br>v = d / t = ${d} / ${t} = ${S4.fort(nb(d / t) + " m/s")}${Math.abs(d / t - 340) < 6 ? " : c'est la vitesse du son dans l'air." : " (dans l'air, le son se propage à environ 340 m/s)."}`;
    sc.relance();
  };
  dR.addEventListener("input", texte); tR.addEventListener("input", texte);
  S4.choix([cfg.btnMilieuId, cfg.btnVideId], i => { vide = i === 1; texte(); });
  texte();
}

/* ---------- e. La fréquence et les sons audibles ---------- */
function initSoundFrequency(cfg) {
  const { C, T, nb } = S4, readout = S4.$(cfg.readoutId), range = S4.$(cfg.fRangeId);
  const pos = f => (Math.log10(f) - Math.log10(20)) / 3; // 0 pour 20 Hz, 1 pour 20 000 Hz
  let p = pos(Number(range.value)), phase = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 290, titre: "Haut-parleur qui vibre et signal sonore plus ou moins resserré",
    dessin({ dt, e }) {
      const f = Number(range.value), y = 112;
      p = e(p, pos(f), 8);
      const motifs = 1.5 + 20 * p * p, k = motifs * 2 * Math.PI / 370;
      phase += dt * 2 * Math.PI * (1.1 + 3.4 * p); // vibration très ralentie pour être visible
      const x0 = 5 * Math.sin(phase);
      // haut-parleur
      let s = S4.rect(26, y - 62, 74, 124, C.sombre, `rx="8" stroke="${C.gris}" stroke-width="2"`) + S4.forme(`M52 ${y - 16}L${88 + x0} ${y - 46}V${y + 46}L52 ${y + 16}Z`, C.orange) + S4.rect(38, y - 16, 14, 32, C.metal);
      // signal
      let d = ""; for (let x = 0; x <= 370; x += 1.5) d += `${d ? "L" : "M"}${(150 + x).toFixed(1)} ${(y - 42 * Math.sin(phase - x * k)).toFixed(1)}`;
      s += S4.ligne(150, y, 526, y, C.gris, 1, 'opacity="0.5"') + S4.trait(d, C.vert, 3);
      s += T(334, 34, nb(f) + " Hz", { s: 27, c: C.jaune, g: 1 });
      // échelle
      const X = v => 50 + 460 * pos(v), yb = 222;
      s += S4.rect(50, yb - 5, 460, 10, C.sombre, 'rx="5"') + S4.rect(50, yb - 5, 460 * p, 10, C.vert, 'rx="5"') + S4.rond(50 + 460 * p, yb, 10, C.jaune);
      for (const v of [20, 200, 2000, 20000]) s += S4.ligne(X(v), yb + 14, X(v), yb + 20, C.gris, 1.5) + T(X(v), yb + 38, nb(v), { s: 16 });
      return s + T(50, yb + 60, "grave", { s: 20, c: C.craie, a: "start" }) + T(510, yb + 60, "aigu", { s: 20, c: C.craie, a: "end" }) + T(280, yb + 60, "sons audibles (Hz)", { s: 17, i: 1 });
    }
  });
  const texte = () => {
    const f = Number(range.value), n = f < 300 ? "plutôt grave" : f > 2000 ? "plutôt aigu" : "ni très grave, ni très aigu";
    readout.innerHTML = `À ${S4.fort(nb(f) + " Hz")}, la vibration se reproduit ${nb(f)} fois par seconde : le son est ${S4.fort(n, C.vert)}. Plus la fréquence est grande, plus le son est aigu.<br><span style="color:var(--chalk-dim)">Ici, la vibration est très ralentie pour qu'on puisse la voir.</span>`;
    sc.maj();
  };
  range.addEventListener("input", texte);
  texte();
}

/* ---------- f. La transmission d'informations ---------- */
function initInformationTransmission(cfg) {
  const { C, T, borne } = S4, readout = S4.$(cfg.readoutId);
  let lumiere = false;
  const sc = S4.scene(cfg.svgId, {
    h: 290, pose: 1.2, titre: "Chaîne de transmission : émetteur, milieu de transmission, récepteur",
    dessin({ t }) {
      const sol = 206;
      let s = "";
      if (!lumiere) {
        // deux personnes : le son s'affaiblit en s'éloignant
        s += S4.ligne(20, sol, 540, sol, C.gris, 2) + S4.perso(80, sol, 124, C.bleu, [104, 112]) + S4.perso(480, sol, 124, C.vert, [464, 104]);
        for (let i = 0; i < 6; i++) {
          const u = (t * 0.24 + i / 6) % 1, x = 112 + u * 336, h = 16 + 26 * u;
          s += S4.trait(`M${x} ${98 - h}Q${x + 16} 98 ${x} ${98 + h}`, C.jaune, 4 * (1 - u) + 1, `opacity="${(1 - u * 0.85).toFixed(2)}"`);
        }
        s += T(280, 180, "air", { s: 20, i: 1 });
      } else {
        // un phare envoie des éclats de lumière à un bateau
        const mer = (y, k, o) => { let d = `M0 ${y}`; for (let x = 0; x <= 560; x += 14) d += `L${x} ${(y + 3 * Math.sin(x * 0.05 + t * k)).toFixed(1)}`; return S4.forme(d + "V216H0Z", "#2f5570", `opacity="${o}"`); };
        const c = t % 3.2, on = (c < 0.35 || (c > 0.7 && c < 1.05) || (c > 1.4 && c < 2.2)) ? 1 : 0;
        if (on) s += S4.forme("M96 60L476 104V136L96 72Z", C.jaune, 'opacity="0.6"');
        const by = 3 * Math.sin(t * 1.3);
        s += S4.forme("M52 200L64 82H100L112 200Z", C.craie) + S4.forme("M60.5 118L62.5 98H101.5L103.5 118ZM56 162L58.5 138H105.5L108 162Z", C.corail) + S4.rect(66, 54, 32, 24, on ? C.jaune : C.sombre, `stroke="${C.gris}" stroke-width="2"`) + S4.rect(60, 77, 44, 6, C.metal) + S4.forme("M62 54L82 38L102 54Z", C.corail);
        s += S4.forme("M10 216Q30 190 82 192Q134 190 154 216Z", "#6b7a70");
        s += S4.groupe(`translate(482 ${by})`, S4.forme("M-50 164H50L34 200H-34Z", C.vert) + S4.rect(-20, 140, 40, 24, C.craie, 'rx="3"') + S4.rect(-12, 146, 10, 9, "#2c4a66") + S4.rect(4, 146, 10, 9, "#2c4a66") + S4.ligne(0, 140, 0, 112, C.gris, 3));
        s += mer(192, 1.3, 0.75) + mer(203, 1.8, 1) + T(286, 170, "air", { s: 20, i: 1 });
      }
      // chaîne
      const Y = 256;
      [[80, "émetteur", C.bleu, 124], [280, "milieu de transmission", C.jaune, 196], [480, "récepteur", C.vert, 124]].forEach(([x, m, c, w]) => { s += S4.rect(x - w / 2, Y - 20, w, 34, "rgba(255,255,255,0.03)", `rx="17" stroke="${c}" stroke-width="2"`) + T(x, Y + 3, m, { s: 18, c }); });
      return s + S4.fleche(146, Y - 3, 178, Y - 3, C.gris, 3) + S4.fleche(382, Y - 3, 414, Y - 3, C.gris, 3);
    }
  });
  const texte = () => {
    readout.innerHTML = lumiere
      ? `Le phare transmet une information au bateau par un signal ${S4.fort("lumineux")}. La lumière porte sur de <strong>longues distances</strong> et va beaucoup plus vite que le son. Les ondes radio d'un téléphone ont le même avantage.`
      : `La voix transmet une information par un signal ${S4.fort("sonore")}. Le son s'affaiblit en s'éloignant de l'émetteur : il ne permet pas de communiquer sur de longues distances sans intermédiaires.`;
    sc.maj();
  };
  S4.choix([cfg.btnSonId, cfg.btnLumiereId], i => { lumiere = i === 1; texte(); });
  texte();
}
