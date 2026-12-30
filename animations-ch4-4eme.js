/* Animations du chapitre 4 — 4ème — "Les mouvements"
   Une scène par sous-partie (a à d). Outils communs : S4 (animations-common.js). */

/* ---------- a. La relativité du mouvement ---------- */
function initRelativityOfMotion(cfg) {
  const { C, T, mix } = S4, readout = S4.$(cfg.readoutId);
  const CYCLE = 8;
  let refB = false, cam = 0;
  const nuage = (x, y, k) => S4.groupe(`translate(${x} ${y}) scale(${k})`, S4.forme("M-40 12Q-52 12 -50 0Q-46 -12 -32 -9Q-26 -26 -8 -22Q6 -34 20 -20Q40 -22 40 -4Q52 0 46 12Z", "#dfe7e2", 'opacity="0.16"'));
  const para = (x, y, c, nom) => {
    let s = S4.forme(`M${x - 46} ${y - 62}Q${x - 44} ${y - 108} ${x} ${y - 110}Q${x + 44} ${y - 108} ${x + 46} ${y - 62}Q${x + 34} ${y - 72} ${x + 23} ${y - 62}Q${x + 12} ${y - 72} ${x} ${y - 62}Q${x - 12} ${y - 72} ${x - 23} ${y - 62}Q${x - 34} ${y - 72} ${x - 46} ${y - 62}Z`, c);
    [-46, -23, 23, 46].forEach(d => { s += S4.ligne(x + d, y - 62, x, y - 24, C.gris, 1.2); });
    return s + S4.perso(x, y + 4, 38, C.craie) + T(x, y - 80, nom, { s: 22, c: "#18261f", g: 1 });
  };
  const sc = S4.scene(cfg.svgId, {
    h: 340, pose: 3, titre: "Deux parachutistes A et B qui descendent ensemble",
    dessin({ t, e }) {
      cam = e(cam, refB ? 1 : 0, 5);
      const u = t % CYCLE, h = u * 19, op = Math.min(1, u / 0.35, (CYCLE - u) / 0.35);
      const dec = -h * cam;                    // la caméra suit B quand cam = 1
      let s = `<g opacity="${op}">`;
      s += nuage(90, 90 + dec, 1) + nuage(470, 170 + dec, 1.1) + nuage(275, 60 + dec, 0.7) + nuage(60, 330 + dec, 0.9) + nuage(500, 380 + dec, 0.8);
      s += S4.forme(`M0 ${312 + dec}Q140 ${296 + dec} 280 ${308 + dec}T560 ${302 + dec}V620H0Z`, "#4f6f5c");
      s += S4.forme(`M50 ${304 + dec}v-30h60v30Z`, "#8a7863") + S4.forme(`M42 ${275 + dec}l38 -26l38 26Z`, "#a8664f") + S4.rect(74, 284 + dec, 13, 20, "#3a332b");
      // positions successives de A dans le référentiel choisi
      for (let i = 0; i < Math.floor(u / 0.8) + 1; i++) {
        const y = 154 + i * 0.8 * 19 * (1 - cam);
        s += S4.rond(256, y, 3.5, C.orange, 'opacity="0.9"');
      }
      s += para(205, 154 + h * (1 - cam), C.orange, "A") + para(365, 124 + h * (1 - cam), C.bleu, "B") + "</g>";
      const nomRef = refB ? "référentiel : parachutiste B" : "référentiel : sol";
      return s + S4.rect(12, 12, refB ? 236 : 158, 32, C.nuit, `rx="8" opacity="0.8"`) + T(24, 34, nomRef, { a: "start", s: 18, c: C.jaune, i: 1 });
    }
  });
  const texte = () => {
    readout.innerHTML = refB
      ? `Dans le référentiel ${S4.fort("parachutiste B")}, A reste toujours à la même place : il est <strong>immobile</strong>. C'est le sol qui monte !`
      : `Dans le référentiel ${S4.fort("sol")}, A occupe des positions de plus en plus basses : il est <strong>en mouvement</strong>.`;
    sc.maj();
  };
  S4.choix([cfg.btnSolId, cfg.btnParachutisteId], i => { refB = i === 1; texte(); });
  texte();
}

/* petite voiture, roues posées en (x, y) */
function ch4Voiture(x, y, c, roue) {
  let s = S4.forme(`M${x - 34} ${y - 8}V${y - 20}Q${x - 33} ${y - 25} ${x - 24} ${y - 26}L${x - 14} ${y - 40}H${x + 10}L${x + 21} ${y - 26}Q${x + 35} ${y - 24} ${x + 35} ${y - 16}V${y - 8}Z`, c);
  s += S4.forme(`M${x - 17} ${y - 27}L${x - 10} ${y - 36}H${x - 3}V${y - 27}ZM${x + 1} ${y - 27}V${y - 36}H${x + 8}L${x + 14} ${y - 27}Z`, "#18261f");
  for (const d of [-20, 20]) s += S4.rond(x + d, y - 8, 8, "#18261f", `stroke="${S4.C.gris}" stroke-width="2.5"`) + S4.ligne(x + d - 5 * Math.cos(roue), y - 8 - 5 * Math.sin(roue), x + d + 5 * Math.cos(roue), y - 8 + 5 * Math.sin(roue), S4.C.gris, 2);
  return s;
}
/* grande roue ; a : angle en radians (sens des aiguilles d'une montre) */
function ch4Roue(cx, cy, r, a, sol) {
  const { C } = S4;
  let s = S4.ligne(cx, cy, cx - 46, sol, C.gris, 4) + S4.ligne(cx, cy, cx + 46, sol, C.gris, 4) + S4.rond(cx, cy, r, "none", `stroke="${C.gris}" stroke-width="3"`);
  for (let i = 0; i < 8; i++) {
    const b = a + i * Math.PI / 4, x = cx + r * Math.cos(b), y = cy + r * Math.sin(b);
    s += S4.ligne(cx, cy, x, y, C.gris, 1, 'opacity="0.6"');
    s += S4.forme(`M${x - 9} ${y + 6}h18v8q0 6 -6 6h-6q-6 0 -6 -6Z`, i ? "#5c7a6b" : C.orange) + S4.trait(`M${x - 8} ${y + 7}L${x} ${y}L${x + 8} ${y + 7}`, i ? C.gris : C.orange, 1.5);
  }
  return s + S4.rond(cx, cy, 6, C.gris);
}

/* ---------- b. Les trajectoires ---------- */
function initTrajectoryShapes(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId);
  const SOL = 262;
  // montagnes russes : courbe douce, échantillonnée pour connaître la pente
  const courbe = u => [30 + u * 500, 158 - 62 * Math.sin(u * 9.2 + 0.7) * (1 - 0.45 * u) + 20 * u];
  const rails = Array.from({ length: 91 }, (_, i) => courbe(i / 90));
  const FORMES = [
    { nom: "rectiligne", c: C.vert, pos: u => [45 + u * 470, 205], txt: "La trajectoire de la voiture est une portion de <strong>droite</strong>." },
    { nom: "circulaire", c: C.corail, pos: u => [280 + 100 * Math.cos(-Math.PI / 2 + u * 2 * Math.PI), 130 + 100 * Math.sin(-Math.PI / 2 + u * 2 * Math.PI)], txt: "La trajectoire de la nacelle orange est un <strong>cercle</strong>." },
    { nom: "curviligne", c: C.jaune, pos: courbe, txt: "La trajectoire du wagon est une portion de <strong>courbe</strong>." }
  ];
  let n = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 290, pose: 4, titre: "Un objet en mouvement laisse derrière lui sa trajectoire",
    dessin({ t }) {
      const f = FORMES[n], u = S4.borne((t % 7) / 5.8), op = S4.borne((7 - t % 7) / 0.4);
      let fond = "", s = "";
      const [x, y] = f.pos(u);
      if (n === 0) fond = S4.rect(0, 226, 560, 34, "#24332c") + S4.ligne(0, 226, 560, 226, C.gris, 2) + S4.ligne(8, 244, 552, 244, C.gris, 2, 'stroke-dasharray="18 16" opacity="0.5"');
      if (n === 1) { fond = S4.ligne(60, 272, 500, 272, C.gris, 2); s += ch4Roue(280, 130, 100, -Math.PI / 2 + u * 2 * Math.PI, 272); }
      if (n === 2) {
        fond = S4.ligne(10, SOL + 8, 550, SOL + 8, C.gris, 2);
        for (let i = 4; i < 90; i += 9) fond += S4.ligne(rails[i][0], rails[i][1] + 6, rails[i][0], SOL + 8, C.gris, 2, 'opacity="0.4"');
        fond += S4.trait("M" + rails.map(p => `${p[0].toFixed(1)} ${(p[1] + 5).toFixed(1)}`).join("L"), C.gris, 4);
      }
      // positions successives à intervalles réguliers, puis tracé
      const pts = []; for (let i = 0; i <= 80; i++) if (i / 80 <= u) pts.push(f.pos(i / 80)); pts.push([x, y]);
      let trace = S4.trait("M" + pts.map(p => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("L"), f.c, 3.5);
      for (let i = 0; i <= 12; i++) if (i / 12 <= u) { const p = f.pos(i / 12); trace += S4.rond(p[0], p[1], 5.5, f.c); }
      if (n === 0) s += ch4Voiture(x, 226, C.orange, u * 60);
      if (n === 2) {
        const q = f.pos(Math.min(1, u + 0.01)), q0 = f.pos(Math.max(0, u - 0.01)), a = Math.atan2(q[1] - q0[1], q[0] - q0[0]) * 180 / Math.PI;
        s += S4.groupe(`translate(${x} ${y}) rotate(${a})`, S4.forme("M-24 -4V-18Q-24 -22 -18 -22H-14L-10 -14H22Q26 -14 26 -8V-4Z", C.orange) + S4.rond(-14, -1, 5, C.gris) + S4.rond(15, -1, 5, C.gris));
      }
      return [fond, s + `<g opacity="${op}">${trace}</g>`];
    }
  });
  const texte = () => { const f = FORMES[n]; readout.innerHTML = `${f.txt}<br>Le mouvement est ${S4.fort(f.nom, f.c)}.`; sc.relance(); };
  S4.choix(cfg.buttonIds, i => { n = i; texte(); });
  texte();
}

/* ---------- c. La vitesse : valeur, direction et sens ---------- */
function initSpeedValueAndDirection(cfg) {
  const { C, T, nb } = S4, $ = S4.$, readout = $(cfg.readoutId), dR = $(cfg.dRangeId), tR = $(cfg.tRangeId);
  const ACC = 3; // le film passe 3 fois plus vite que la réalité
  let roue = false, angle = -Math.PI / 2;
  const sc = S4.scene(cfg.svgId, {
    h: 290, pose: 1.2, titre: "Une voiture va de A à B ; une nacelle de grande roue tourne",
    dessin({ t, dt }) {
      const d = Number(dR.value), T0 = Number(tR.value), v = d / T0;
      const L = 34 + 80 * Math.sqrt(S4.borne(v / 60)); // longueur de la flèche : augmente avec v
      let fond = "", s = "";
      if (!roue) {
        const xa = 52, xb = xa + 60 + d / 200 * 320, ts = Math.min(T0, (t % (T0 / ACC + 1.4)) * ACC), x = xa + (xb - xa) * ts / T0;
        fond = S4.rect(0, 196, 560, 32, "#24332c") + S4.ligne(0, 196, 560, 196, C.gris, 2);
        for (const [p, q] of [[xa, "A"], [xb, "B"]]) fond += S4.ligne(p, 196, p, 214, C.craie, 2.5) + T(p, 252, q, { s: 24, c: C.craie, g: 1 });
        fond += S4.fleche((xa + xb) / 2, 240, xa + 14, 240, C.gris, 1.5) + S4.fleche((xa + xb) / 2, 240, xb - 14, 240, C.gris, 1.5) + T((xa + xb) / 2, 268, "d = " + d + " m", { s: 20 });
        s += ch4Voiture(x, 196, C.orange, x * 0.12) + S4.fleche(x, 134, x + L, 134, C.jaune, 5) + T(x + L / 2, 120, "v", { s: 24, c: C.jaune, i: 1 });
        s += T(30, 46, "t = " + nb(ts, 1) + " s", { s: 25, c: C.craie, a: "start" }) + T(30, 68, "film accéléré 3 fois", { s: 15, i: 1, a: "start" });
      } else {
        const Lr = L * 0.75;
        angle += dt * S4.borne(0.12 + v / 25, 0.15, 2.6);
        const cx = 280, cy = 138, r = 100, x = cx + r * Math.cos(angle), y = cy + r * Math.sin(angle);
        fond = S4.ligne(60, 280, 500, 280, C.gris, 2);
        s += ch4Roue(cx, cy, r, angle, 280) + S4.fleche(x, y, x - Lr * Math.sin(angle), y + Lr * Math.cos(angle), C.jaune, 5);
        s += T(x - (Lr + 16) * Math.sin(angle), y + (Lr + 16) * Math.cos(angle) + 7, "v", { s: 24, c: C.jaune, i: 1 });
      }
      return [fond, s];
    }
  });
  const texte = () => {
    const d = Number(dR.value), t = Number(tR.value);
    readout.innerHTML = `v = d / t = ${d} / ${t} = ${S4.fort(nb(d / t, 1) + " m/s")}<br>` + (roue
      ? "Trajectoire non rectiligne : la <strong>direction</strong> de la vitesse change à chaque instant (ici, dans le sens des aiguilles d'une montre)."
      : "Trajectoire rectiligne : la <strong>direction</strong> de la vitesse est la droite (AB), son <strong>sens</strong> va de A vers B.");
  };
  dR.addEventListener("input", () => { texte(); sc.relance(); });
  tR.addEventListener("input", () => { texte(); sc.relance(); });
  S4.choix([cfg.btnRectiligneId, cfg.btnNonRectiligneId], i => { roue = i === 1; texte(); sc.relance(); });
  texte();
}

/* ---------- d. Les mouvements : accéléré, décéléré, uniforme ---------- */
function initMotionType(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId);
  const N = 6, DUREE = 4.8, XA = 50, LONG = 460;
  // position (de 0 à 1) et vitesse relative en fonction du temps réduit u
  const MVT = [
    { nom: "accéléré", x: u => 0.12 * u + 0.88 * u * u, v: u => 0.12 + 1.76 * u, dist: "augmente", vit: "augmente" },
    { nom: "décéléré (ou ralenti)", x: u => 1.88 * u - 0.88 * u * u, v: u => 1.88 - 1.76 * u, dist: "diminue", vit: "diminue" },
    { nom: "uniforme", x: u => u, v: () => 1, dist: "reste la même", vit: "reste constante" }
  ];
  let n = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 240, pose: DUREE, titre: "Positions d'une voiture à intervalles de temps égaux",
    dessin({ t }) {
      const m = MVT[n], w = t % (DUREE + 2.4), u = Math.min(1, w / DUREE), x = XA + LONG * m.x(u), op = S4.borne((DUREE + 2.4 - w) / 0.4);
      const fond = S4.rect(0, 140, 560, 32, "#24332c") + S4.ligne(0, 140, 560, 140, C.gris, 2);
      let s = `<g opacity="${op}">`;
      for (let i = 0; i <= N; i++) if (i / N <= u + 1e-6) {
        const px = XA + LONG * m.x(i / N), neuf = S4.borne((u * N - i) * 3);
        s += S4.rond(px, 156, 6 + 5 * (1 - neuf), C.corail);
        if (i > 0) { const p0 = XA + LONG * m.x((i - 1) / N); s += S4.trait(`M${p0 + 2} 186Q${(p0 + px) / 2} 204 ${px - 2} 186`, C.jaune, 2.5); }
      }
      s += "</g>";
      s += ch4Voiture(x, 140, C.orange, x * 0.12);
      const L = 58 * m.v(u);
      s += S4.fleche(x, 80, x + Math.max(10, L), 80, C.jaune, 5) + T(x - 12, 87, "v", { s: 24, c: C.jaune, i: 1 });
      return [fond + T(280, 228, "même durée entre deux points", { s: 17, i: 1 }), s];
    }
  });
  const texte = () => {
    const m = MVT[n];
    readout.innerHTML = `La distance entre deux positions successives ${m.dist} : la valeur de la vitesse <strong>${m.vit}</strong>.<br>Le mouvement est ${S4.fort(m.nom)}.`;
    sc.relance();
  };
  S4.choix([cfg.btnAccelId, cfg.btnDecelId, cfg.btnUniformId], i => { n = i; texte(); });
  texte();
}
