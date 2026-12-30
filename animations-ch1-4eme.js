/* Animations du chapitre 1 — 4ème — "Constitution de la matière"
   Une scène par sous-partie (a à g). Outils communs : S4 (animations-common.js). */

/* ---------- a. Les états de la matière : la seringue ---------- */
function initSyringeCompressibility(cfg) {
  const { C, T, rect, ligne, rond, nb } = S4;
  const readout = S4.$(cfg.readoutId), range = S4.$(cfg.rangeId);
  const ETATS = [
    { nom: "Solide", c: C.bleu, txt: "fixes les unes par rapport aux autres et très proches" },
    { nom: "Liquide", c: C.vert, txt: "proches les unes des autres, mais mobiles" },
    { nom: "Gaz", c: C.corail, txt: "éloignées les unes des autres et très mobiles", compressible: true }
  ];
  const X0 = 170, X1 = 450, Y0 = 82, H = 120, R = 10, BUTEE = 5; // corps de la seringue
  const boite = x => ({ x, y: Y0, w: X1 - x, h: H });
  const liquide = S4.particules(66, R, boite(X0 + 4), 26);
  const gaz = S4.particules(14, R, boite(X0 + 4), 130);
  let etat = 0, piston = X0;

  const sc = S4.scene(cfg.svgId, {
    h: 262, titre: "Seringue remplie de particules : solide, liquide ou gaz",
    dessin({ t, dt, e }) {
      const st = ETATS[etat], demande = Number(range.value);
      const force = !st.compressible && demande > BUTEE;
      const cible = X0 + (st.compressible ? demande : 0) / 100 * (X1 - X0) * 0.72;
      piston = e(piston, cible, 9);
      const px = piston + (force ? 1.6 * Math.sin(t * 45) : 0), c = force ? "#ec957e" : C.craie;
      let s = "";
      // corps, graduations, embout bouché
      s += rect(X0 - 4, Y0 - 4, X1 - X0 + 8, H + 8, "rgba(255,255,255,0.03)", `rx="8" stroke="${C.gris}" stroke-width="3"`);
      for (let i = 1; i < 10; i++) s += ligne(X0 + i * 28, Y0 + H + 4, X0 + i * 28, Y0 + H + (i % 5 ? 11 : 17), C.gris, 1.5);
      s += rect(X1 + 5, Y0 + H / 2 - 11, 26, 22, "none", `stroke="${C.gris}" stroke-width="3"`);
      s += rect(X1 + 31, Y0 + H / 2 - 16, 14, 32, C.orange, 'rx="3"') + T(X1 + 38, Y0 + H / 2 + 42, "bouchon", { s: 16 });
      // particules
      if (etat === 0) {
        for (let i = 0; i < 13; i++) for (let j = 0; j < 6; j++) {
          const f = i * 7.3 + j * 3.1;
          s += rond((X0 + 14.5 + i * 20.9 + 0.7 * Math.sin(t * 13 + f)).toFixed(1), (Y0 + 10 + j * 20 + 0.7 * Math.cos(t * 11 + f * 2)).toFixed(1), R - 0.5, st.c);
        }
      } else {
        const g = etat === 1 ? liquide : gaz;
        g.avance(dt, boite(etat === 1 ? X0 + 4 : piston + 6));
        for (const p of g.ps) s += rond(p.x.toFixed(1), p.y.toFixed(1), R - 0.5, st.c);
      }
      // piston
      s += rect(px - 10, Y0, 14, H, c, 'rx="4"') + rect(px - 134, Y0 + H / 2 - 7, 126, 14, c, 'opacity="0.75"') + rect(px - 144, Y0 + 14, 12, H - 28, c, 'rx="5"');
      if (force) s += T((X0 + X1) / 2, Y0 - 24, "Bloqué !", { s: 22, c, g: 1 });
      return s;
    }
  });
  function texte() {
    const st = ETATS[etat], v = Number(range.value);
    readout.innerHTML = `${S4.fort(st.nom, st.c)} : les particules sont ${st.txt}.<br>` + (st.compressible
      ? `Le gaz occupe ${S4.fort(nb(100 - v * 0.72) + " %")} de son volume de départ : un gaz est <strong>compressible</strong>.`
      : v > BUTEE ? `Le piston ne bouge pas : un ${st.nom.toLowerCase()} est <strong>incompressible</strong>.` : "Pousse le piston : que se passe-t-il ?");
    sc.maj();
  }
  S4.choix(cfg.buttonIds, i => { etat = i; range.value = 0; piston = X0; texte(); });
  range.addEventListener("input", texte);
  texte();
}

/* ---------- b. Corps purs et mélanges : le tri par glisser-déposer ---------- */
function initSortingGame(cfg) {
  const { C } = S4, svg = S4.$(cfg.svgId), readout = S4.$(cfg.readoutId);
  const N = 5, HAUT = { x: 20, y: 20, w: 520, h: 130 };
  const BACS = [{ x: 20, nom: "Corps pur A", c: C.vert }, { x: 290, nom: "Corps pur B", c: C.corail }].map(b => ({ ...b, y: 172, w: 250, h: 84 }));
  let formes = [], prise = null, dx = 0, dy = 0, relache = null;

  svg.setAttribute("viewBox", "0 0 560 292");
  svg.style.touchAction = "none";
  const place = f => f.el.setAttribute("transform", `translate(${f.x} ${f.y})`);
  const point = ev => new DOMPoint(ev.clientX, ev.clientY).matrixTransform(svg.getScreenCTM().inverse());
  const dans = (f, b) => f.x > b.x && f.x < b.x + b.w && f.y > b.y - 8 && f.y < b.y + b.h + 8;

  function nouveau() {
    clearTimeout(relache);
    const pos = [];
    for (let essai = 0; pos.length < 2 * N && essai < 3000; essai++) {
      const p = [HAUT.x + 26 + Math.random() * (HAUT.w - 52), HAUT.y + 26 + Math.random() * (HAUT.h - 52)];
      if (pos.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > 42)) pos.push(p);
    }
    while (pos.length < 2 * N) pos.push([40 + pos.length * 48, 85]);
    formes = pos.map(([x, y], i) => ({ type: i % 2, x, y, x0: x, y0: y, range: false }));
    let s = S4.rect(HAUT.x, HAUT.y, HAUT.w, HAUT.h, "rgba(255,255,255,0.03)", `rx="14" stroke="${C.gris}" stroke-width="2"`);
    s += S4.T(HAUT.x + 14, HAUT.y + 24, "mélange", { a: "start", i: 1 });
    BACS.forEach(b => { s += S4.rect(b.x, b.y, b.w, b.h, "rgba(255,255,255,0.03)", `rx="14" stroke="${b.c}" stroke-width="2.5"`) + S4.T(b.x + b.w / 2, b.y + b.h + 24, b.nom, { c: b.c, s: 18 }); });
    svg.innerHTML = s;
    formes.forEach(f => {
      f.el = document.createElementNS("http://www.w3.org/2000/svg", "g");
      f.el.style.cursor = "grab";
      f.el.innerHTML = f.type ? `<circle r="24" fill="transparent"/><polygon points="0,-18 17,13 -17,13" fill="${C.corail}" stroke-linejoin="round" stroke="${C.corail}" stroke-width="4"/>` : `<circle r="24" fill="transparent"/><circle r="17" fill="${C.vert}"/>`;
      f.el.addEventListener("pointerdown", ev => prend(ev, f));
      svg.appendChild(f.el); place(f);
    });
    readout.innerHTML = "Dans un mélange, les particules sont différentes. Glisse chaque particule dans le bon récipient.";
  }
  function prend(ev, f) {
    if (f.range || prise) return;
    ev.preventDefault();
    prise = f; svg.appendChild(f.el);
    f.el.setPointerCapture(ev.pointerId);
    f.el.style.transition = ""; f.el.style.cursor = "grabbing";
    const p = point(ev); dx = f.x - p.x; dy = f.y - p.y;
    f.el.onpointermove = e2 => { const q = point(e2); f.x = S4.borne(q.x + dx, 18, 542); f.y = S4.borne(q.y + dy, 18, 262); place(f); };
    f.el.onpointerup = f.el.onpointercancel = () => lache(f);
  }
  function lache(f) {
    f.el.onpointermove = f.el.onpointerup = f.el.onpointercancel = null;
    prise = null;
    const bon = dans(f, BACS[f.type]);
    if (bon) {
      const k = formes.filter(g => g.range && g.type === f.type).length;
      f.x = BACS[f.type].x + 35 + k * 45; f.y = BACS[f.type].y + 42; f.range = true;
    } else { f.x = f.x0; f.y = f.y0; }
    f.el.style.cursor = f.range ? "default" : "grab";
    f.el.style.transition = "transform .25s ease";
    relache = setTimeout(() => { f.el.style.transition = ""; }, 300);
    place(f);
    const reste = formes.filter(g => !g.range).length;
    readout.innerHTML = reste === 0
      ? `${S4.fort("Bravo !")} Dans chaque récipient, toutes les particules sont identiques : tu as obtenu deux <strong>corps purs</strong>.`
      : bon ? `Bien rangé. Encore ${reste} particule${reste > 1 ? "s" : ""} à trier.` : "Cette particule retourne dans le mélange : dans un corps pur, toutes les particules sont identiques.";
  }
  S4.$(cfg.shuffleBtnId).addEventListener("click", nouveau);
  S4.$(cfg.resetBtnId).addEventListener("click", nouveau);
  nouveau();
}

/* ---------- Glace qui fond dans un bécher (partagé par c et d) ----------
   p = 0 : tout solide, p = 1 : tout liquide. Volumes en mL, k = pixels par mL. */
function ch1GlaceEau(x, y, w, h, p, t, vGlace, vEau, k) {
  const { C } = S4, hE = p * vEau * k, hG = (1 - p) * vGlace * k;
  let s = S4.liquide(x, y, w, h, hE);
  if (hG > 1) {
    const yb = y + h - Math.max(3, hE), flotte = hE > 4 ? 1.2 * Math.sin(t * 1.6) : 0, r = Math.min(8, hG / 3), m = 4 + 7 * p;
    s += S4.rect(x + m, yb - hG + flotte, w - 2 * m, hG, "#cfe6f5", `rx="${r}" stroke="#eef7fc" stroke-width="1.5"`);
    if (hG > 26) s += S4.trait(`M${x + w * 0.24} ${yb - hG + 10 + flotte}l16 14l-7 12M${x + w * 0.66} ${yb - hG + 12 + flotte}l-10 12`, "#9cc3dc", 2);
  }
  return s + S4.becher(x, y, w, h);
}

/* ---------- c. Changements d'état : masse et volume ---------- */
function initStateChangeMassVolume(cfg) {
  const { C, T, mix, nb } = S4, readout = S4.$(cfg.readoutId), range = S4.$(cfg.progressRangeId);
  const MASSE = 82.3, V_GLACE = 89.7, V_EAU = 82.3, K = 1.55; // 82,3 g de glace occupent 89,7 mL
  // mêmes 24 particules : bien rangées et espacées (glace), puis désordonnées et plus serrées (eau)
  const grille = Array.from({ length: 24 }, (_, k) => ({ i: k % 6 - 2.5, j: Math.floor(k / 6), dx: 9 * Math.random() - 4.5, dy: 7 * Math.random() - 3.5 }));
  const phases = grille.map((_, k) => k * 2.3);
  let p = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 300, titre: "Glace qui fond dans un bécher posé sur une balance, avec les particules à droite",
    dessin({ t, dt, e }) {
      p = e(p, Number(range.value) / 100, 6);
      const x = 70, y = 44, w = 150, h = 178, y0 = y + h - V_GLACE * K, V = mix(V_GLACE, V_EAU, p);
      let s = ch1GlaceEau(x, y, w, h, p, t, V_GLACE, V_EAU, K);
      s += S4.ligne(x - 16, y0, x + w + 14, y0, C.jaune, 2, 'stroke-dasharray="3 6"');
      s += T(x + w + 20, y0 + 5, "départ", { a: "start", c: C.jaune, s: 16, i: 1 });
      s += S4.balance(x + w / 2, y + h + 3, nb(MASSE, 1) + " g", 170);
      s += T(x + w / 2, 26, "V = " + nb(V, 0) + " mL", { s: 20, c: C.bleu });
      // vue microscopique
      s += S4.rect(312, 64, 212, 148, "#16241d", `rx="16" stroke="${C.gris}" stroke-width="2"`);
      grille.forEach((q, k) => {
        const u = S4.lisse(p), a = mix(0.8, 5, u), f = mix(12, 1.6, u);
        phases[k] += dt * f * (0.8 + (k % 5) * 0.12);
        const px = 411 + q.i * mix(31, 27, u) + (q.j % 2) * 14 + q.dx * u + a * Math.sin(phases[k]);
        const py = 194 - (3 - q.j) * mix(33, 27, u) + q.dy * u + a * Math.cos(phases[k] * 0.8 + k);
        s += S4.rond(px.toFixed(1), py.toFixed(1), 10.5, C.bleu);
      });
      s += T(418, 240, "24 particules", { s: 18 }) + T(418, 262, "du début à la fin", { s: 16, i: 1 });
      return s;
    }
  });
  function texte() {
    const v = Number(range.value);
    const etat = v === 0 ? "solide" : v === 100 ? "liquide" : "solide + liquide";
    readout.innerHTML = `État : ${S4.fort(etat, C.bleu)}. La masse reste ${S4.fort(nb(MASSE, 1) + " g")} : il y a toujours le même nombre de particules.<br>Le <strong>volume change</strong> : les particules ne sont plus à la même distance les unes des autres. (L'eau est un cas particulier : elle prend moins de place liquide que solide.)`;
    sc.maj();
  }
  range.addEventListener("input", texte);
  texte();
}

/* ---------- d. Changements d'état et température : chauffer en direct ---------- */
function initHeatingCurve(cfg) {
  const { C, T, ligne, rect, mix, nb, borne } = S4;
  const readout = S4.$(cfg.readoutId), bouton = S4.$(cfg.heatBtnId);
  const TMIN = -10, TMAX = 40, DUREE = 8, A = 0.25, B = 0.65; // la fusion a lieu entre A et B
  let melange = false, u = 0, chauffe = false, etat = "";
  const temp = x => melange
    ? (x < A ? mix(-10, -7, x / A) : x < B ? mix(-7, 4, (x - A) / (B - A)) : mix(4, 40, (x - B) / (1 - B)))
    : (x < A ? mix(-10, 0, x / A) : x < B ? 0 : mix(0, 40, (x - B) / (1 - B)));
  const X = v => 268 + v * 258, Y = v => 228 - (v - TMIN) / (TMAX - TMIN) * 172;

  const sc = S4.scene(cfg.svgId, {
    h: 292, pause: false, titre: "Bécher de glace chauffé et courbe de température en fonction du temps",
    dessin({ t, dt }) {
      if (chauffe) { u = Math.min(1, u + dt / DUREE); if (u >= 1) chauffe = false; texte(); }
      const T0 = temp(u), fond = borne((u - A) / (B - A)), c = melange ? C.corail : C.vert;
      // plaque chauffante, bécher, thermomètre
      let s = rect(34, 238, 150, 14, chauffe ? "#e0714f" : C.metal, 'rx="5"') + rect(48, 252, 122, 20, C.sombre, `rx="4" stroke="${C.gris}" stroke-width="1.5"`);
      if (chauffe) for (let i = 0; i < 4; i++) s += ligne(66 + i * 29, 246, 82 + i * 29, 246, "#f3cf7a", 3);
      s += ch1GlaceEau(48, 84, 122, 152, fond, t, 90, 82, 1.05);
      const yT = v => 194 - (v - TMIN) / (TMAX - TMIN) * 132;
      s += rect(136, 44, 14, 166, C.nuit, `rx="7" stroke="${C.gris}" stroke-width="2"`) + S4.rond(143, 210, 11, "#e0714f", `stroke="${C.gris}" stroke-width="2"`);
      s += rect(140, yT(T0), 6, 208 - yT(T0), "#e0714f", 'rx="3"');
      s += T(143, 32, nb(T0, 0).replace("-", "−") + " °C", { s: 21, c: C.jaune, g: 1 });
      // graphique
      s += S4.fleche(268, 228, 268, 34, C.gris, 2) + S4.fleche(268, 228, 540, 228, C.gris, 2);
      for (const v of [0, 20, 40]) s += ligne(263, Y(v), 268, Y(v)) + T(257, Y(v) + 6, v, { a: "end", s: 16 });
      s += T(278, 34, "température (°C)", { a: "start", s: 17 }) + T(536, 252, "durée", { a: "end", s: 17 });
      if (!melange && u > A) s += ligne(268, Y(0), 530, Y(0), C.jaune, 1.5, 'stroke-dasharray="3 6"');
      let d = `M${X(0)} ${Y(temp(0))}`;
      for (const k of [A, B]) if (u > k) d += `L${X(k)} ${Y(temp(k))}`;
      d += `L${X(u).toFixed(1)} ${Y(T0).toFixed(1)}`;
      s += S4.trait(d, c, 4) + S4.rond(X(u), Y(T0), 6, C.craie);
      if (!melange && u >= B) s += T((X(A) + X(B)) / 2, Y(0) - 14, "palier", { s: 20, c: C.jaune, i: 1 });
      return s;
    }
  });
  function texte() {
    const k = u === 0 ? "debut" : u >= 1 ? "fin" : u < A ? "solide" : u < B ? "fusion" : "liquide";
    if (k + melange === etat) return;
    etat = k + melange;
    readout.innerHTML = {
      debut: "Maintiens le bouton 🔥 appuyé pour chauffer la glace.",
      solide: "Tout est encore <strong>solide</strong> : la température augmente.",
      fusion: melange
        ? `${S4.fort("Fusion en cours", C.corail)} : le mélange fond et sa température <strong>continue d'augmenter</strong>.`
        : `${S4.fort("Fusion en cours")} : tant qu'il reste du solide, la température <strong>reste constante</strong> à 0 °C.`,
      liquide: "Tout est <strong>liquide</strong> : la température augmente.",
      fin: melange
        ? "Pour un <strong>mélange</strong>, la courbe ne présente pas de palier : la température change pendant la fusion."
        : `Pour un <strong>corps pur</strong>, le changement d'état se voit sur la courbe : c'est le ${S4.fort("palier")} de température.`
    }[k];
  }
  const debut = ev => { ev.preventDefault(); if (u < 1) chauffe = true; };
  const fin = () => { chauffe = false; };
  bouton.style.touchAction = "none";
  bouton.addEventListener("pointerdown", debut);
  ["pointerup", "pointerleave", "pointercancel", "blur"].forEach(n => bouton.addEventListener(n, fin));
  bouton.addEventListener("contextmenu", ev => ev.preventDefault());
  bouton.addEventListener("keydown", ev => { if ((ev.key === " " || ev.key === "Enter") && !ev.repeat) debut(ev); });
  bouton.addEventListener("keyup", fin);
  const zero = () => { u = 0; chauffe = false; texte(); sc.maj(); };
  S4.$(cfg.resetBtnId).addEventListener("click", zero);
  S4.choix([cfg.btnPureId, cfg.btnMixId], i => { melange = i === 1; zero(); });
  texte();
}

/* ---------- e. La composition de l'air : 100 molécules ---------- */
function initAirComposition(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId);
  const GAZ = [
    { nom: "Diazote (N₂)", n: 78, c: C.bleu, txt: "C'est le gaz le plus abondant. Notre corps ne l'utilise pas pour respirer." },
    { nom: "Dioxygène (O₂)", n: 21, c: C.corail, txt: "C'est le seul gaz de l'air indispensable à la respiration." },
    { nom: "Autres gaz", n: 1, c: C.jaune, txt: "Argon, dioxyde de carbone, etc. : une toute petite part de l'air." }
  ];
  const g = S4.particules(100, 9.5, { x: 22, y: 20, w: 472, h: 184 }, 42);
  let actif = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 290, titre: "Cent molécules d'air en mouvement : 78 de diazote, 21 de dioxygène, 1 d'un autre gaz",
    dessin({ t, dt }) {
      g.avance(dt);
      let s = S4.rect(20, 18, 476, 188, "rgba(255,255,255,0.03)", `rx="14" stroke="${C.gris}" stroke-width="2"`);
      const couches = ["", "", ""];
      g.ps.forEach((p, i) => {
        const k = i < 78 ? 0 : i < 99 ? 1 : 2, a = t * (0.6 + (i % 7) * 0.2) + i;
        const ox = 4.3 * Math.cos(a), oy = 4.3 * Math.sin(a), x = p.x, y = p.y, c = GAZ[k].c;
        couches[k] += k === 2 ? S4.rond(x.toFixed(1), y.toFixed(1), 8, c)
          : S4.rond((x - ox).toFixed(1), (y - oy).toFixed(1), 5.6, c) + S4.rond((x + ox).toFixed(1), (y + oy).toFixed(1), 5.6, c);
      });
      couches.forEach((c, k) => { s += `<g opacity="${k === actif ? 1 : 0.2}">${c}</g>`; });
      let x = 20;
      GAZ.forEach((q, k) => {
        const w = 520 * q.n / 100;
        s += S4.rect(x, 226, w, 22, q.c, `opacity="${k === actif ? 1 : 0.3}" stroke="#101c16" stroke-width="1.5"`);
        const xt = [x + w / 2, x + w / 2, 540][k];
        s += T(xt, 274, q.n + " %", { s: k === actif ? 21 : 17, c: q.c, g: k === actif, a: k === 2 ? "end" : "middle", o: k === actif ? 1 : 0.6 });
        x += w;
      });
      return s;
    }
  });
  const texte = () => {
    const q = GAZ[actif];
    readout.innerHTML = `Sur 100 molécules d'air, ${S4.fort(q.n === 1 ? "1 seule est celle d'un autre gaz" : q.n + " sont des molécules de " + (actif ? "dioxygène (O₂)" : "diazote (N₂)"), q.c)}.<br>${q.txt}`;
    sc.maj();
  };
  S4.choix(cfg.buttonIds, i => { actif = i; texte(); });
  texte();
}

/* ---------- f. La masse volumique : flotte ou coule ? ---------- */
function initVolumicMass(cfg) {
  const { C, T, rect, nb } = S4, $ = S4.$;
  const readout = $(cfg.readoutId), range = $(cfg.mRangeId);
  const MAT = [
    { nom: "Bois", rho: 0.60, c: "#b98550" }, { nom: "Huile", rho: 0.92, c: "#e8c468", liquide: true },
    { nom: "Aluminium", rho: 2.70, c: "#c3c9ce" }, { nom: "Fer", rho: 7.87, c: "#8b939a" }
  ];
  const EAU = 104, FOND = 268, CX = 280; // surface et fond de la cuve
  let mat = 0, defi = false, mys = null, y = 40, vy = 0;

  function tirage() {
    const flotte = Math.random() < 0.5;
    const rho = flotte ? 0.3 + Math.random() * 0.5 : 1.3 + Math.random() * 6;
    const V = Math.round((0.1 + Math.random() * 0.4) * 100) / 100;
    mys = { V, m: Math.round(rho * V * 200) * 5, vu: false };
  }
  function objet() {
    if (defi) return { m: mys.m, V: mys.V, rho: mys.m / 1000 / mys.V, c: mys.vu ? "#c79bd2" : "#8f7f98" };
    const o = MAT[mat], m = Number(range.value);
    return { ...o, m, V: m / 1000 / o.rho };
  }
  const sc = S4.scene(cfg.svgId, {
    h: 290, pause: false, titre: "Objet plongé dans une cuve d'eau : il flotte ou il coule",
    dessin({ t, dt }) {
      const o = objet(), a = Math.max(16, Math.cbrt(o.V) * 82), suspendu = defi && !mys.vu;
      // y = haut de l'objet ; position d'équilibre selon la masse volumique
      const but = suspendu ? 22 : o.rho < 1 ? EAU - a * (1 - o.rho) : FOND - a - 2;
      if (dt === 0 || suspendu) { if (suspendu) { y = but; vy = 0; } }
      else for (let i = 0; i < 4; i++) {
        const h = dt / 4, imm = S4.borne((y + a - EAU) / a);
        vy += (560 * (1 - imm / o.rho) - vy * (imm > 0 ? 3.2 : 0.2)) * h;
        y += vy * h;
        if (y > FOND - a - 2) { y = FOND - a - 2; vy = 0; }
      }
      const onde = 1.2 * Math.sin(t * 1.7);
      let s = "";
      if (o.liquide) {
        const h = Math.max(5, o.V * 26);
        s += rect(122, EAU - h, 316, h, o.c, 'opacity="0.85"') + T(280, EAU - h - 12, "huile", { c: o.c, s: 18 });
      } else {
        if (suspendu) s += S4.ligne(CX, 0, CX, y, C.gris, 2);
        s += rect(CX - a / 2, y + (o.rho < 1 && !suspendu ? onde : 0), a, a, o.c, `rx="4" stroke="${C.nuit}" stroke-width="1.5"`);
        if (suspendu) s += T(CX, y + a / 2 + 10, "?", { s: 30, c: "#18261f", g: 1 });
      }
      s += rect(122, EAU, 316, FOND - EAU + 6, C.bleu, 'opacity="0.34"') + S4.ligne(122, EAU, 438, EAU, C.bleu, 2);
      s += S4.trait(`M120 66V${FOND + 8}H440V66`, C.gris, 3);
      s += T(430, FOND - 28, "eau", { a: "end", c: "#a9d0ef", s: 17 }) + T(430, FOND - 7, "1,00 kg/L", { a: "end", c: "#a9d0ef", s: 17 });
      s += T(60, 130, "m = " + nb(o.m) + " g", { s: 20, c: C.craie }) + T(500, 130, "V = " + nb(o.V, 2) + " L", { s: 20, c: C.craie });
      return s;
    }
  });
  function texte() {
    const o = objet(), f = o.rho < 1;
    const calcul = `ρ = m / V = ${nb(o.m / 1000, 3)} / ${nb(o.V, defi ? 2 : 3)} = ${S4.fort(nb(o.rho, 2) + " kg/L")}`;
    if (defi && !mys.vu) readout.innerHTML = "Calcule la masse volumique de l'objet mystère (attention : m en kg), compare-la à celle de l'eau, puis choisis : ça flotte ou ça coule ?";
    else readout.innerHTML = `${calcul}<br>${defi ? (mys.juste ? "✅ Bien vu ! " : "Pas cette fois. ") : ""}${defi ? "La" : o.nom + " : la"} masse volumique est <strong>${f ? "inférieure" : "supérieure"}</strong> à celle de l'eau, donc ça ${S4.fort(f ? "flotte" : "coule", f ? C.vert : C.corail)}.`;
    sc.maj();
  }
  const lache = () => { y = 10; vy = 0; };
  const prevoit = f => { if (!mys || mys.vu) return; mys.vu = true; mys.juste = f === (objet().rho < 1); lache(); texte(); };
  range.addEventListener("input", texte);
  S4.choix(cfg.buttonIds, i => { mat = i; lache(); texte(); });
  $(cfg.predictFloatBtnId).addEventListener("click", () => prevoit(true));
  $(cfg.predictSinkBtnId).addEventListener("click", () => prevoit(false));
  $(cfg.newChallengeBtnId).addEventListener("click", () => { tirage(); texte(); });
  S4.choix([cfg.modeLibreBtnId, cfg.modeDefiBtnId], i => {
    defi = i === 1; if (defi) tirage(); else lache();
    $(cfg.sliderWrapId).style.display = $(cfg.materialButtonsWrapId).style.display = defi ? "none" : "";
    $(cfg.defiControlsWrapId).style.display = defi ? "" : "none";
    texte();
  });
  texte();
}

/* ---------- g. La solubilité : doser jusqu'à la saturation ---------- */
function initSolubility(cfg) {
  const { C, T } = S4, $ = S4.$, readout = $(cfg.readoutId);
  const petit = $(cfg.addSmallBtnId), grand = $(cfg.addBigBtnId);
  const MAX = 360; // g dans 1 L d'eau
  const BX = 180, BY = 40, BW = 200, BH = 210, EAU = 165;
  const ions = S4.particules(72, 4, { x: BX + 8, y: BY + BH - EAU + 6, w: BW - 16, h: EAU - 26 }, 20);
  let m = 0, grains = [], tas = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 285, pause: false, titre: "Sel versé dans un litre d'eau, jusqu'à la saturation",
    dessin({ t, dt, e }) {
      ions.avance(dt);
      tas = e(tas, Math.max(0, m - MAX), 3);
      let s = S4.liquide(BX, BY, BW, BH, EAU);
      const n = Math.min(72, Math.round(m / 5));
      s += S4.points(ions.ps.slice(0, n).map(p => [p.x, p.y]), 6, C.jaune, 0.8);
      if (tas > 0.5) {
        const w = 26 + Math.min(58, tas * 0.9), h = 7 + Math.min(18, tas * 0.35);
        s += S4.forme(`M${280 - w} ${BY + BH - 3}Q${280 - w * 0.3} ${BY + BH - 3 - h * 1.5} 280 ${BY + BH - 3 - h}Q${280 + w * 0.4} ${BY + BH - 3 - h * 1.3} ${280 + w} ${BY + BH - 3}Z`, C.craie);
      }
      // grains en train de tomber : ils disparaissent en se dissolvant
      const restant = [];
      for (const g of grains) {
        g.t += dt; if (g.t < 0) { restant.push(g); continue; }
        const y = 14 + 230 * g.t * (g.t < 0.35 ? g.t / 0.35 : 1), fin = g.reste ? BY + BH - 10 : 170;
        if (y < fin) { restant.push(g); s += S4.rect(g.x - 3, y, 6, 6, C.craie, `opacity="${g.reste ? 1 : S4.borne((fin - y) / 60)}"`); }
      }
      grains = restant;
      s += S4.becher(BX, BY, BW, BH, m > MAX ? C.corail : C.gris);
      s += T(90, 150, "m = " + m + " g", { s: 23, c: C.jaune }) + T(90, 176, "de sel versé", { s: 16 });
      s += T(470, 150, "V = 1 L", { s: 23, c: C.bleu }) + T(470, 176, "d'eau", { s: 16 });
      if (m > MAX) s += T(470, 240, "dépôt", { s: 19, c: C.corail, i: 1 }) + S4.trait("M440 236Q390 232 340 242", C.corail, 1.5);
      return s;
    }
  });
  function texte() {
    petit.disabled = grand.disabled = m > MAX;
    petit.style.opacity = grand.style.opacity = m > MAX ? 0.4 : 1;
    readout.innerHTML = m > MAX
      ? `${S4.fort("Solution saturée", C.corail)} : un dépôt apparaît, le sel en trop ne se dissout plus. Recommence et arrête-toi juste avant.`
      : m === MAX ? `${S4.fort("Exactement à la limite !")} La solution est saturée, sans dépôt.<br>s = m<sub>max</sub> / V = 360 / 1 = ${S4.fort("360 g/L")}`
      : m === 0 ? "Verse du sel avec la cuillère." : "Tout le sel est dissous : aucun dépôt au fond. Continue à verser.";
    sc.maj();
  }
  const verse = q => {
    m += q;
    for (let i = 0; i < q / 5 + 4; i++) grains.push({ t: -i * 0.04, x: 262 + Math.random() * 36, reste: m > MAX && i % 2 === 0 });
    texte();
  };
  petit.addEventListener("click", () => verse(10));
  grand.addEventListener("click", () => verse(50));
  $(cfg.resetBtnId).addEventListener("click", () => { m = 0; grains = []; texte(); });
  texte();
}
