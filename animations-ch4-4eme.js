/* Animations du chapitre 4 — 4ème — "Les mouvements"
   Une scène par sous-partie (a à d). Outils communs : S4 (animations-scenes-4eme.js). */

/* ---------- a. La relativité du mouvement ---------- */
function initRelativityOfMotion(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId);
  const CYCLE = 8, V = 19;
  let refB = false, cam = 0;
  const para = (x, y, c, nom) => {
    let s = S4.forme(`M${x - 46} ${y - 66}Q${x - 44} ${y - 112} ${x} ${y - 114}Q${x + 44} ${y - 112} ${x + 46} ${y - 66}Q${x + 34} ${y - 76} ${x + 23} ${y - 66}Q${x + 12} ${y - 76} ${x} ${y - 66}Q${x - 12} ${y - 76} ${x - 23} ${y - 66}Q${x - 34} ${y - 76} ${x - 46} ${y - 66}Z`, c) +
      S4.forme(`M${x} ${y - 114}Q${x + 44} ${y - 112} ${x + 46} ${y - 66}Q${x + 34} ${y - 76} ${x + 23} ${y - 66}Q${x + 20} ${y - 100} ${x} ${y - 114}Z`, "rgba(33,52,61,0.14)");
    [-46, -23, 23, 46].forEach(d => { s += S4.ligne(x + d, y - 66, x, y - 30, C.encre, 1); });
    return s + S4.perso(x, y + 4, 44, { c }) + T(x - 4, y - 82, nom, { h: 1, s: 24, c: "#fff" });
  };
  const sc = S4.scene(cfg.svgId, {
    h: 340, decor: "mur", pose: 3, titre: "Deux parachutistes A et B qui descendent ensemble",
    dessin({ t, e }) {
      cam = e(cam, refB ? 1 : 0, 5);
      const u = t % CYCLE, h = u * V, op = Math.min(1, u / 0.35, (CYCLE - u) / 0.35), dec = -h * cam, L = 826; // la caméra suit B quand cam = 1
      let s = `<g opacity="${op}">` + S4.nuage(90, 90 + dec, 1.2) + S4.nuage(470, 170 + dec, 1.3) + S4.nuage(275, 50 + dec, 0.8) + S4.nuage(60, 210 + dec, 0.9);
      s += S4.forme(`M0 ${300 + dec}Q200 ${270 + dec} 420 ${292 + dec}T${L} ${280 + dec}V640H0Z`, "#bcd6c0") + S4.forme(`M0 ${312 + dec}Q210 ${298 + dec} 420 ${308 + dec}T${L} ${304 + dec}V640H0Z`, C.herbe);
      s += S4.rect(52, 268 + dec, 60, 40, C.papier) + S4.rect(98, 268 + dec, 14, 40, C.papier2) + S4.forme(`M42 ${270 + dec}l40 -28l40 28Z`, C.rouge) + S4.rect(74, 284 + dec, 14, 24, C.bois) + S4.arbre(150, 309 + dec, 0.6) + S4.arbre(500, 308 + dec, 0.75);
      // positions successives de A dans le référentiel choisi
      for (let k = 0; k < Math.floor(u / 0.8) + 1; k++) s += S4.rond(264, 154 + k * 0.8 * V * (1 - cam), 4, C.or, `stroke="${C.encre}" stroke-width="1.2"`);
      return s + para(205, 154 + h * (1 - cam), C.or, "A") + para(385, 126 + h * (1 - cam), C.ciel, "B") + "</g>";
    },
    fiche() { return { titre: "Référentiel", l: [{ r: refB ? "parachutiste B" : "sol", s: 25 }, { sep: 1 }, { p: "Les points orange montrent les positions successives de A." }, { p: "Le parachutiste A est" }, { v: refB ? "immobile" : "en mouvement" }] }; }
  });
  const maj = () => {
    if (refB) S4.texte(readout, "Par rapport à B, le parachutiste A est immobile", "A reste toujours à la même place par rapport à B. Vu depuis B, c'est le sol qui monte !");
    else S4.texte(readout, "Par rapport au sol, le parachutiste A est en mouvement", "Il occupe des positions de plus en plus basses. Change de référentiel : que devient son mouvement ?");
    sc.maj();
  };
  S4.choix([cfg.btnSolId, cfg.btnParachutisteId], k => { refB = k === 1; maj(); });
  maj();
}

/* grande roue ; a : angle en radians (sens des aiguilles d'une montre) */
function ch4Roue(cx, cy, r, a, sol) {
  const { C } = S4;
  let s = S4.trait(`M${cx - 52} ${sol}L${cx} ${cy}L${cx + 52} ${sol}`, C.metal2, 8) + S4.rond(cx, cy, r, "none", `stroke="${C.bleu}" stroke-width="6"`) + S4.rond(cx, cy, r - 12, "none", `stroke="${C.ciel}" stroke-width="2"`);
  for (let k = 0; k < 8; k++) {
    const b = a + k * Math.PI / 4, x = cx + r * Math.cos(b), y = cy + r * Math.sin(b);
    s += S4.ligne(cx, cy, x, y, C.ciel, 2);
    s += S4.trait(`M${x - 10} ${y + 8}L${x} ${y}L${x + 10} ${y + 8}`, C.encre, 2) + S4.forme(`M${x - 12} ${y + 8}h24v9q0 8 -8 8h-8q-8 0 -8 -8Z`, k ? C.papier : C.or, `stroke="${C.encre}" stroke-width="1.8"`);
  }
  return s + S4.rond(cx, cy, 9, C.or, `stroke="${C.encre}" stroke-width="2"`);
}

/* ---------- b. Les trajectoires ---------- */
function initTrajectoryShapes(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId);
  // montagnes russes : courbe douce, échantillonnée pour connaître la pente
  const courbe = u => [30 + u * 500, 150 - 62 * Math.sin(u * 9.2 + 0.7) * (1 - 0.45 * u) + 20 * u];
  const rails = Array.from({ length: 91 }, (_, k) => courbe(k / 90));
  const FORMES = [
    { nom: "rectiligne", ligne: "une portion de droite", c: C.vert, pos: u => [50 + u * 460, 188], t: "Trajectoire droite : mouvement rectiligne", x: "La voiture occupe des positions successives alignées." },
    { nom: "circulaire", ligne: "un cercle", c: C.rouge, pos: u => [280 + 100 * Math.cos(-Math.PI / 2 + u * 2 * Math.PI), 126 + 100 * Math.sin(-Math.PI / 2 + u * 2 * Math.PI)], t: "Trajectoire en cercle : mouvement circulaire", x: "La nacelle orange reste toujours à la même distance du centre de la roue. Une portion de cercle donne aussi un mouvement circulaire." },
    { nom: "curviligne", ligne: "une portion de courbe", c: C.violet, pos: courbe, t: "Trajectoire courbe : mouvement curviligne", x: "Le wagon suit une portion de courbe, qui n'est ni une droite ni un cercle." }
  ];
  let n = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 296, sol: () => n === 0 ? 220 : 262, decor: () => n === 0 ? "route" : "herbe", pose: 4, titre: "Un objet en mouvement laisse derrière lui sa trajectoire",
    dessin({ t }) {
      const f = FORMES[n], u = S4.borne((t % 7) / 5.8), op = S4.borne((7 - t % 7) / 0.4), [x, y] = f.pos(u);
      let s = "";
      if (n === 0) s += S4.arbre(70, 200, 0.9) + S4.arbre(500, 200, 1.05) + S4.arbre(330, 198, 0.75) + S4.ligne(8, 236, 818, 236, "#fff", 3, 'stroke-dasharray="26 22"') + S4.voiture(x, 224, 1.25, u * 50);
      if (n === 1) s += S4.rect(0, 262, 826, 40, C.herbe) + S4.arbre(60, 266, 0.8) + S4.arbre(512, 266, 0.9) + ch4Roue(280, 126, 100, -Math.PI / 2 + u * 2 * Math.PI, 268);
      if (n === 2) {
        s += S4.rect(0, 262, 826, 40, C.herbe);
        for (let k = 4; k < 90; k += 9) s += S4.ligne(rails[k][0], rails[k][1] + 8, rails[k][0], 268, C.metal2, 4);
        s += S4.trait("M" + rails.map(p => `${p[0].toFixed(1)} ${(p[1] + 7).toFixed(1)}`).join("L"), C.bleu, 7);
      }
      // positions successives à intervalles réguliers, puis tracé
      const pts = []; for (let k = 0; k <= 80; k++) if (k / 80 <= u) pts.push(f.pos(k / 80)); pts.push([x, y]);
      let tr = S4.trait("M" + pts.map(p => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("L"), f.c, 4);
      for (let k = 0; k <= 12; k++) if (k / 12 <= u) { const p = f.pos(k / 12); tr += S4.rond(p[0], p[1], 6, f.c, 'stroke="#fff" stroke-width="1.5"'); }
      s += `<g opacity="${op}">${tr}</g>`;
      if (n === 2) {
        const q = f.pos(Math.min(1, u + 0.01)), q0 = f.pos(Math.max(0, u - 0.01)), a = Math.atan2(q[1] - q0[1], q[0] - q0[0]) * 180 / Math.PI;
        s += S4.groupe(`translate(${x} ${y}) rotate(${a})`, S4.perso(-4, -8, 38, { c: C.rouge, main: [16, -26] }) + S4.forme("M-28 -4V-20Q-28 -25 -21 -25H-18L-12 -15H24Q30 -15 30 -8V-4Z", C.or, `stroke="${C.encre}" stroke-width="1.8"`) + S4.rond(-15, -1, 5.5, C.encre) + S4.rond(17, -1, 5.5, C.encre));
      }
      return s;
    },
    fiche() { const f = FORMES[n]; return { titre: "La trajectoire", l: [{ p: "Les positions successives dessinent" }, { l: f.ligne, c: f.c }, { sep: 1 }, { p: "Le mouvement est" }, { v: f.nom }] }; }
  });
  const maj = () => { S4.texte(readout, FORMES[n].t, FORMES[n].x); sc.relance(); };
  S4.choix(cfg.buttonIds, k => { n = k; maj(); });
  maj();
}

/* ---------- c. La vitesse : valeur, direction et sens ---------- */
function initSpeedValueAndDirection(cfg) {
  const { C, T, nb, i } = S4, $ = S4.$, readout = $(cfg.readoutId), dR = $(cfg.dRangeId), tR = $(cfg.tRangeId);
  const ACC = 3; // le film passe 3 fois plus vite que la réalité
  let roue = false, angle = -Math.PI / 2;
  const sc = S4.scene(cfg.svgId, {
    h: 312, sol: 200, decor: () => roue ? "mur" : "route", pose: 1.2, titre: "Une voiture va de A à B ; une nacelle de grande roue tourne",
    dessin({ t, dt }) {
      const d = Number(dR.value), T0 = Number(tR.value), v = d / T0, L = 40 + 76 * Math.sqrt(S4.borne(v / 60)); // longueur de la flèche : augmente avec v
      let s = "";
      if (!roue) {
        const xa = 56, xb = xa + 60 + d / 200 * 310, ts = Math.min(T0, (t % (T0 / ACC + 1.4)) * ACC), x = xa + (xb - xa) * ts / T0;
        s += S4.arbre(34, 180, 0.8) + S4.arbre(470, 180, 0.95) + S4.ligne(8, 214, 818, 214, "#fff", 3, 'stroke-dasharray="26 22"');
        for (const [p, q] of [[xa, "A"], [xb, "B"]]) s += S4.ligne(p, 192, p, 236, C.encre, 2.5) + T(p, 260, q, { h: 1, s: 25 });
        s += S4.fleche((xa + xb) / 2, 252, xa + 16, 252, C.encre, 1.8) + S4.fleche((xa + xb) / 2, 252, xb - 16, 252, C.encre, 1.8) + T((xa + xb) / 2, 282, `${i("d")} = ${d} m`, { h: 1, s: 20 });
        s += S4.voiture(x, 206, 1.2, x * 0.1) + S4.fleche(x, 176, x + L, 176, C.or, 6) + T(x + L + 4, 164, "v", { i: 1, s: 27, c: C.brun });
        s += S4.panneau(18, 16, 150, 56) + T(93, 42, `${i("t")} = ${nb(ts, 1)} s`, { h: 1, s: 22 }) + T(93, 61, "film accéléré 3 fois", { s: 12.5, c: C.doux });
      } else {
        angle += dt * S4.borne(0.12 + v / 25, 0.15, 2.6);
        const cx = 280, cy = 138, r = 96, x = cx + r * Math.cos(angle), y = cy + r * Math.sin(angle), l = L * 0.75;
        s += S4.nuage(110, 60, 1) + S4.nuage(470, 50, 0.8) + S4.rect(0, 266, 826, 40, C.herbe) + S4.arbre(60, 272, 0.8) + S4.arbre(506, 272, 0.9) + ch4Roue(cx, cy, r, angle, 272);
        s += S4.fleche(x, y, x - l * Math.sin(angle), y + l * Math.cos(angle), C.rouge, 6) + T(x - (l + 17) * Math.sin(angle), y + (l + 17) * Math.cos(angle) + 8, "v", { i: 1, s: 27, c: C.rouge });
      }
      return s;
    },
    fiche() {
      const d = Number(dR.value), t = Number(tR.value);
      return { titre: "Valeur de la vitesse", l: [{ fr: [i("v") + " = ", i("d"), i("t")] }, { fr: ["= ", d + " m", t + " s"] }, { r: `${i("v")} = ${nb(d / t, 1)} m/s`, s: 27 }, { sep: 1 }, { p: "direction de la vitesse" }, { v: roue ? "change sans cesse" : "la droite (AB)", non: roue }] };
    }
  });
  const maj = () => {
    if (roue) S4.texte(readout, "La direction de la vitesse change à chaque instant", "La trajectoire n'est pas rectiligne : la flèche tourne avec la nacelle, ici dans le sens des aiguilles d'une montre.");
    else S4.texte(readout, "La vitesse a une valeur, une direction et un sens", "Ici, sa direction est la droite (AB) et son sens va de A vers B. Change d ou t : la valeur change, la direction reste la même.");
  };
  dR.addEventListener("input", () => { maj(); sc.relance(); });
  tR.addEventListener("input", () => { maj(); sc.relance(); });
  S4.choix([cfg.btnRectiligneId, cfg.btnNonRectiligneId], k => { roue = k === 1; maj(); sc.relance(); });
  maj();
}

/* ---------- d. Les mouvements : accéléré, décéléré, uniforme ---------- */
function initMotionType(cfg) {
  const { C, T, i } = S4, readout = S4.$(cfg.readoutId);
  const N = 6, DUREE = 4.8, XA = 60, LONG = 430;
  // position (de 0 à 1) et vitesse relative en fonction du temps réduit u
  const MVT = [
    { nom: "accéléré", x: u => 0.12 * u + 0.88 * u * u, v: u => 0.12 + 1.76 * u, dist: "augmente", vit: "augmente", t: "Les positions s'écartent : le mouvement est accéléré" },
    { nom: "décéléré", x: u => 1.88 * u - 0.88 * u * u, v: u => 1.88 - 1.76 * u, dist: "diminue", vit: "diminue", t: "Les positions se resserrent : le mouvement est décéléré (ou ralenti)" },
    { nom: "uniforme", x: u => u, v: () => 1, dist: "reste la même", vit: "reste constante", t: "Les positions sont régulières : le mouvement est uniforme" }
  ];
  let n = 0, vit = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 290, sol: 164, decor: "route", pose: DUREE, titre: "Positions d'une voiture à intervalles de temps égaux",
    dessin({ t }) {
      const m = MVT[n], w = t % (DUREE + 2.4), u = Math.min(1, w / DUREE), x = XA + LONG * m.x(u), op = S4.borne((DUREE + 2.4 - w) / 0.4);
      vit = m.v(u);
      let s = S4.arbre(40, 144, 0.8) + S4.arbre(300, 144, 0.7) + S4.arbre(516, 144, 0.9) + S4.ligne(8, 178, 818, 178, "#fff", 3, 'stroke-dasharray="26 22"') + S4.panneau(18, 212, 524, 68) + `<g opacity="${op}">`;
      for (let k = 0; k <= N; k++) if (k / N <= u + 1e-6) {
        const px = XA + LONG * m.x(k / N), neuf = S4.borne((u * N - k) * 3);
        s += S4.ligne(px, 172, px, 228, C.rouge, 1.3, 'stroke-dasharray="3 4"') + S4.rond(px, 232, 6 + 4 * (1 - neuf), C.rouge, `stroke="${C.encre}" stroke-width="1.5"`);
        if (k > 0) { const p0 = XA + LONG * m.x((k - 1) / N); s += S4.trait(`M${p0 + 2} 244Q${(p0 + px) / 2} 262 ${px - 2} 244`, C.bleu, 2.5); }
      }
      s += "</g>" + T(280, 274, "même durée entre deux points", { s: 14, c: C.doux });
      return s + S4.voiture(x, 170, 1.2, x * 0.1) + S4.fleche(x, 106, x + Math.max(12, 62 * vit), 106, C.or, 6) + T(x - 16, 114, "v", { i: 1, s: 27, c: C.brun });
    },
    fiche() { const m = MVT[n]; return { titre: "La vitesse", l: [{ p: "écart entre deux positions" }, { l: m.dist, c: C.bleu }, { p: "valeur de la vitesse" }, { l: m.vit, c: C.brun }, { b: vit / 1.9 }, { sep: 1 }, { v: "mouvement " + m.nom }] }; }
  });
  const maj = () => { S4.texte(readout, MVT[n].t, "La durée est la même entre deux points : plus la distance parcourue est grande, plus la vitesse est grande."); sc.relance(); };
  S4.choix([cfg.btnAccelId, cfg.btnDecelId, cfg.btnUniformId], k => { n = k; maj(); });
  maj();
}
