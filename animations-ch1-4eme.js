/* Animations du chapitre 1 — 4ème — "Constitution de la matière"
   Une scène par sous-partie (a à g). Outils communs : S4 (animations-scenes-4eme.js). */

/* ---------- a. Les états de la matière : la seringue ---------- */
function initSyringeCompressibility(cfg) {
  const { C, T, rect, ligne, boule, nb } = S4;
  const readout = S4.$(cfg.readoutId), range = S4.$(cfg.rangeId);
  const ETATS = [
    { nom: "Solide", c: C.pale, dis: "fixes et serrées", t: "Dans un solide, les particules sont fixes et très proches" },
    { nom: "Liquide", c: C.ciel, dis: "mobiles et serrées", t: "Dans un liquide, les particules sont proches mais mobiles" },
    { nom: "Gaz", c: C.or, dis: "très mobiles, éloignées", t: "Dans un gaz, les particules sont éloignées et très mobiles", compressible: true }
  ];
  const X0 = 170, X1 = 450, Y0 = 62, H = 120, R = 10, BUTEE = 5; // corps de la seringue
  const boite = x => ({ x, y: Y0, w: X1 - x, h: H });
  const liquide = S4.particules(66, R, boite(X0 + 4), 26), gaz = S4.particules(14, R, boite(X0 + 4), 130);
  let etat = 0, piston = X0;
  const volume = () => ETATS[etat].compressible ? 100 - Number(range.value) * 0.72 : 100;
  const force = () => !ETATS[etat].compressible && Number(range.value) > BUTEE;

  const sc = S4.scene(cfg.svgId, {
    h: 292, sol: 240, titre: "Seringue bouchée remplie de particules : solide, liquide ou gaz",
    dessin({ t, dt, e }) {
      const st = ETATS[etat], f = force();
      piston = e(piston, X0 + (1 - volume() / 100) * (X1 - X0), 9);
      const px = piston + (f ? 1.6 * Math.sin(t * 45) : 0);
      let s = "";
      // supports
      for (const x of [215, 405]) s += rect(x - 6, Y0 + H, 12, 240 - Y0 - H, C.metal) + rect(x - 34, 234, 68, 9, C.metal2, 'rx="3"') + rect(x - 16, Y0 + H + 2, 32, 9, C.metal2, 'rx="2"');
      s += rect(X0 - 4, Y0 - 4, X1 - X0 + 8, H + 8, "rgba(255,255,255,0.6)", 'rx="8"');
      if (etat === 0) for (let i = 0; i < 13; i++) for (let j = 0; j < 6; j++) {
        const q = i * 7.3 + j * 3.1;
        s += boule(X0 + 14.5 + i * 20.9 + 0.7 * Math.sin(t * 13 + q), Y0 + 10 + j * 20 + 0.7 * Math.cos(t * 11 + q * 2), R - 0.5, st.c);
      } else {
        const g = etat === 1 ? liquide : gaz;
        g.avance(dt, boite(etat === 1 ? X0 + 4 : piston + 6));
        for (const p of g.ps) s += boule(p.x, p.y, R - 0.5, st.c);
      }
      // piston
      s += rect(px - 134, Y0 + H / 2 - 7, 128, 14, C.metal) + rect(px - 134, Y0 + H / 2 - 7, 128, 5, "#d5e2e8") + rect(px - 146, Y0 + 16, 13, H - 32, C.metal2, 'rx="4"') + rect(px - 11, Y0, 15, H, f ? C.rouge : C.encre, 'rx="3"');
      s += rect(X0 - 4, Y0 - 4, X1 - X0 + 8, H + 8, "none", `rx="8" stroke="${C.trait}" stroke-width="3"`) + ligne(X0 + 8, Y0 + 6, X1 - 40, Y0 + 6, "#fff", 4, 'opacity="0.7"');
      for (let i = 1; i < 10; i++) s += ligne(X0 + i * 28, Y0 + H + 2, X0 + i * 28, Y0 + H - (i % 5 ? 7 : 13), C.encre, 1.6, 'opacity="0.6"');
      s += rect(X1 + 4, Y0 + H / 2 - 11, 26, 22, "rgba(255,255,255,0.6)", `stroke="${C.trait}" stroke-width="3"`) + rect(X1 + 30, Y0 + H / 2 - 16, 16, 32, C.or, 'rx="3"') + T(X1 + 40, Y0 + H / 2 - 28, "bouchon");
      if (f) s += T((X0 + X1) / 2, 40, "bloqué !", { h: 1, s: 23, c: C.rouge });
      return s + T((X0 + X1) / 2, 276, "seringue bouchée");
    },
    fiche() {
      const st = ETATS[etat], v = volume(), a = st.compressible ? v < 96 : force();
      return { titre: st.nom, l: [{ p: "Les particules sont" }, { l: st.dis }, { sep: 1 }, { kv: ["Volume", nb(v) + " %"] }, { b: v / 100, c: C.ciel }, a ? { v: st.compressible ? "compressible" : "incompressible", non: !st.compressible } : { p: "Pousse le piston : le volume peut-il changer ?" }] };
    }
  });
  function maj() {
    const st = ETATS[etat];
    S4.texte(readout, st.t, st.compressible
      ? "Il y a beaucoup de vide entre les particules : on peut les rapprocher en poussant le piston. Leur nombre ne change pas."
      : force() ? `Le piston ne bouge pas : les particules se touchent déjà, on ne peut pas les rapprocher davantage. Un ${st.nom.toLowerCase()} est incompressible.`
      : "Pousse le piston avec le curseur et observe s'il avance.");
    sc.maj();
  }
  S4.choix(cfg.buttonIds, k => { etat = k; range.value = 0; piston = X0; maj(); });
  range.addEventListener("input", maj);
  maj();
}

/* ---------- b. Corps purs et mélanges : le tri par glisser-déposer ---------- */
function initSortingGame(cfg) {
  const { C, T, rect } = S4, readout = S4.$(cfg.readoutId);
  const N = 5, HAUT = { x: 22, y: 18, w: 516, h: 118 };
  const BACS = [{ x: 22, nom: "corps pur A", c: C.ciel }, { x: 288, nom: "corps pur B", c: C.or }].map(b => ({ ...b, y: 156, w: 250, h: 86 }));
  let formes = [], prise = null, dx = 0, dy = 0, info = "";
  const reste = () => formes.filter(f => !f.range).length;
  const sc = S4.scene(cfg.svgId, {
    h: 292, sol: 240, pause: false, titre: "Particules mélangées à trier dans deux récipients",
    dessin() {
      let s = S4.panneau(HAUT.x, HAUT.y, HAUT.w, HAUT.h) + T(HAUT.x + 14, HAUT.y + 23, "mélange", { h: 1, a: "start" });
      BACS.forEach(b => { s += rect(b.x, b.y, b.w, b.h, "rgba(255,255,255,0.7)", 'rx="10"') + S4.trait(`M${b.x} ${b.y}V${b.y + b.h - 10}Q${b.x} ${b.y + b.h} ${b.x + 10} ${b.y + b.h}H${b.x + b.w - 10}Q${b.x + b.w} ${b.y + b.h} ${b.x + b.w} ${b.y + b.h - 10}V${b.y}`, C.trait, 3.5) + T(b.x + b.w / 2, 277, b.nom); });
      return s;
    },
    fiche() {
      const r = reste();
      return { titre: "Le tri", l: [{ kv: ["Particules à trier", String(r)] }, { b: 1 - r / (2 * N) || 0, c: C.vert }, { p: "Corps pur : une seule sorte de particules." }, { p: "Mélange : plusieurs sortes de particules." }, r === 0 && { v: "deux corps purs" }] };
    }
  });
  const svg = sc.svg;
  svg.style.touchAction = "none";
  const place = f => f.el.setAttribute("transform", `translate(${f.x} ${f.y})`);
  const point = ev => new DOMPoint(ev.clientX, ev.clientY).matrixTransform(svg.getScreenCTM().inverse());
  const dans = (f, b) => f.x > b.x && f.x < b.x + b.w && f.y > b.y - 10 && f.y < b.y + b.h + 20;
  function nouveau() {
    const pos = [];
    for (let k = 0; pos.length < 2 * N && k < 4000; k++) {
      const p = [HAUT.x + 24 + Math.random() * (HAUT.w - 48), HAUT.y + 24 + Math.random() * (HAUT.h - 48)];
      if ((p[0] > 125 || p[1] > 66) && pos.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > 41)) pos.push(p);
    }
    while (pos.length < 2 * N) pos.push([140 + pos.length * 40, 80]);
    sc.libre.innerHTML = "";
    formes = pos.map(([x, y], k) => ({ type: k % 2, x, y, x0: x, y0: y, range: false }));
    formes.forEach(f => {
      f.el = document.createElementNS("http://www.w3.org/2000/svg", "g");
      f.el.style.cursor = "grab";
      f.el.innerHTML = `<circle r="24" fill="transparent"/>` + (f.type ? `<polygon points="0,-18 17,13 -17,13" fill="${C.or}" stroke="${C.encre}" stroke-width="2.5" stroke-linejoin="round"/>` : S4.boule(0, 0, 17, C.ciel));
      f.el.addEventListener("pointerdown", ev => prend(ev, f));
      sc.libre.appendChild(f.el); place(f);
    });
    info = "";
    maj();
  }
  function prend(ev, f) {
    if (f.range || prise) return;
    ev.preventDefault();
    prise = f; sc.libre.appendChild(f.el);
    f.el.setPointerCapture(ev.pointerId);
    f.el.style.transition = ""; f.el.style.cursor = "grabbing";
    const p = point(ev); dx = f.x - p.x; dy = f.y - p.y;
    f.el.onpointermove = e2 => { const q = point(e2); f.x = S4.borne(q.x + dx, 18, 542); f.y = S4.borne(q.y + dy, 18, 274); place(f); };
    f.el.onpointerup = f.el.onpointercancel = () => lache(f);
  }
  function lache(f) {
    f.el.onpointermove = f.el.onpointerup = f.el.onpointercancel = null;
    prise = null;
    const bon = dans(f, BACS[f.type]);
    if (bon) {
      const k = formes.filter(g => g.range && g.type === f.type).length;
      f.x = BACS[f.type].x + 34 + k * 45.5; f.y = BACS[f.type].y + 62; f.range = true;
    } else { f.x = f.x0; f.y = f.y0; }
    f.el.style.cursor = f.range ? "default" : "grab";
    f.el.style.transition = "transform .25s ease";
    setTimeout(() => { f.el.style.transition = ""; }, 300);
    place(f);
    info = bon ? "" : "Celle-ci retourne dans le mélange : dans un corps pur, toutes les particules sont identiques.";
    maj();
  }
  function maj() {
    const r = reste();
    if (r === 0) S4.texte(readout, "Bravo : tu as obtenu deux corps purs", "Dans chaque récipient, toutes les particules sont identiques.");
    else S4.texte(readout, "Dans un mélange, les particules sont différentes", info || (r === 2 * N ? "Glisse chaque particule dans le bon récipient." : `Encore ${r} particule${r > 1 ? "s" : ""} à trier.`));
    sc.maj();
  }
  S4.$(cfg.shuffleBtnId).addEventListener("click", nouveau);
  S4.$(cfg.resetBtnId).addEventListener("click", nouveau);
  nouveau();
}

/* ---------- Glace qui fond dans un bécher (partagé par c et d) ----------
   p = 0 : tout solide, p = 1 : tout liquide. Volumes en mL, k = pixels par mL. */
function ch1GlaceEau(x, y, w, h, p, t, vGlace, vEau, k) {
  const { C, rect, trait } = S4, hE = p * vEau * k, hG = (1 - p) * vGlace * k;
  let g = "";
  if (hG > 1) {
    const yb = y + h - Math.max(3, hE), fl = hE > 4 ? 1.2 * Math.sin(t * 1.6) : 0, r = Math.min(8, hG / 3), m = 4 + 7 * p;
    g = rect(x + m, yb - hG + fl, w - 2 * m, hG, "#f2fafe", `rx="${r}" stroke="${C.trait}" stroke-width="2"`) + rect(x + w * 0.66, yb - hG + fl + 1, w * 0.34 - m - 1, hG - 2, "rgba(75,145,195,0.16)", `rx="${r}"`);
    if (hG > 26) g += trait(`M${x + w * 0.26} ${yb - hG + 10 + fl}l15 13l-7 11M${x + w * 0.6} ${yb - hG + 12 + fl}l-9 11`, C.pale, 2.5);
  }
  return S4.becher(x, y, w, h, hE, "#8fc3e6", g);
}

/* ---------- c. Changements d'état : masse et volume ---------- */
function initStateChangeMassVolume(cfg) {
  const { C, T, mix, nb } = S4, readout = S4.$(cfg.readoutId), range = S4.$(cfg.progressRangeId);
  const MASSE = 82.3, V_GLACE = 89.7, V_EAU = 82.3, K = 1.42; // 82,3 g de glace occupent 89,7 mL
  // mêmes 24 particules : bien rangées et espacées (glace), puis désordonnées et plus serrées (eau)
  const grille = Array.from({ length: 24 }, (_, k) => ({ i: k % 6 - 2.5, j: Math.floor(k / 6), dx: 8 * Math.random() - 4, dy: 6 * Math.random() - 3 }));
  const phases = grille.map((_, k) => k * 2.3);
  let p = 0;
  const vol = () => mix(V_GLACE, V_EAU, Number(range.value) / 100);
  const sc = S4.scene(cfg.svgId, {
    h: 306, sol: 254, titre: "Glace qui fond dans un bécher posé sur une balance, avec une loupe sur les particules",
    dessin({ t, dt, e }) {
      p = e(p, Number(range.value) / 100, 6);
      const x = 70, y = 32, w = 132, h = 170, y0 = y + h - V_GLACE * K, L = [418, 128, 104];
      let s = S4.balance(x + w / 2, 257, nb(MASSE, 1) + " g", 0.52) + ch1GlaceEau(x, y, w, h, p, t, V_GLACE, V_EAU, K);
      s += S4.ligne(x - 18, y0, x + w + 14, y0, C.rouge, 2, 'stroke-dasharray="6 5"') + T(x + w + 20, y0 - 6, "niveau", { a: "start", c: C.rouge, s: 14.5 }) + T(x + w + 20, y0 + 12, "de départ", { a: "start", c: C.rouge, s: 14.5 });
      s += S4.visee(x + w - 26, 172, ...L);
      let g = "";
      grille.forEach((q, k) => {
        const u = S4.lisse(p), a = mix(0.8, 4.5, u);
        phases[k] += dt * mix(12, 1.6, u) * (0.8 + (k % 5) * 0.12);
        g += S4.boule(L[0] - 7 + q.i * mix(31, 26.5, u) + (q.j % 2) * 14 + q.dx * u + a * Math.sin(phases[k]), L[1] + 48 + (q.j - 3) * mix(33, 26.5, u) + q.dy * u + a * Math.cos(phases[k] * 0.8 + k), 10.5, C.ciel);
      });
      return s + S4.loupe(cfg.svgId + "-l", ...L, g) + T(L[0], 291, "24 particules, du début à la fin") + T(x + w / 2, 291, "balance");
    },
    fiche() {
      const v = Number(range.value);
      return { titre: "Fusion de la glace", l: [{ p: "état" }, { l: v === 0 ? "solide" : v === 100 ? "liquide" : "solide et liquide" }, { sep: 1 }, { kv: ["Masse", nb(MASSE, 1) + " g", C.brun] }, { kv: ["Volume", nb(vol()) + " mL", C.bleu] }, { kv: ["Particules", "24"] }, v > 0 && { v: "masse conservée" }] };
    }
  });
  const maj = () => {
    if (Number(range.value) === 0) S4.texte(readout, "Que devient la masse quand la glace fond ?", "Fais avancer la fusion et compare la balance, le niveau et les particules.");
    else S4.texte(readout, "La masse ne change pas, le volume si", "Il y a toujours le même nombre de particules, mais la distance entre elles a changé. L'eau est un cas particulier : elle prend un peu moins de place liquide que solide.");
    sc.maj();
  };
  range.addEventListener("input", maj);
  maj();
}

/* ---------- d. Changements d'état et température : chauffer en direct ---------- */
function initHeatingCurve(cfg) {
  const { C, T, ligne, rect, mix, nb, borne } = S4;
  const readout = S4.$(cfg.readoutId), bouton = S4.$(cfg.heatBtnId);
  const DUREE = 8, A = 0.25, B = 0.65; // la fusion a lieu entre A et B
  let melange = false, u = 0, chauffe = false;
  const temp = x => melange
    ? (x < A ? mix(-10, -7, x / A) : x < B ? mix(-7, 4, (x - A) / (B - A)) : mix(4, 40, (x - B) / (1 - B)))
    : (x < A ? mix(-10, 0, x / A) : x < B ? 0 : mix(0, 40, (x - B) / (1 - B)));
  const X = v => 282 + v * 244, Y = v => 202 - (v + 10) / 50 * 150;
  const phase = () => u === 0 ? 0 : u >= 1 ? 4 : u < A ? 1 : u < B ? 2 : 3;

  const sc = S4.scene(cfg.svgId, {
    h: 300, sol: 250, pause: false, titre: "Glace chauffée dans un bécher et courbe de température en fonction du temps",
    dessin({ t, dt }) {
      if (chauffe) { u = Math.min(1, u + dt / DUREE); if (u >= 1) chauffe = false; maj(true); }
      const T0 = temp(u), c = melange ? C.or : C.bleu;
      // plaque chauffante
      let s = S4.ombre(108, 252, 90, "rgba(207,124,63,0.5)") + rect(26, 214, 164, 36, C.papier, 'rx="6"') + rect(26, 240, 164, 10, C.papier2, 'rx="5"') + rect(34, 206, 148, 9, chauffe ? C.rouge : C.metal2, 'rx="3"') + S4.rond(164, 229, 6, chauffe ? C.rouge : C.metal);
      if (chauffe) for (let k = 0; k < 3; k++) { const q = (t * 0.9 + k / 3) % 1; s += S4.trait(`M${70 + k * 38} ${200 - q * 14}q4 -5 0 -10t0 -10`, C.or, 3, `opacity="${(0.8 * (1 - q)).toFixed(2)}"`); }
      s += ch1GlaceEau(50, 66, 116, 140, borne((u - A) / (B - A)), t, 90, 82, 0.98);
      // thermomètre
      const yT = v => 168 - (v + 10) / 50 * 118;
      s += rect(133, 32, 14, 150, "#fff", `rx="7" stroke="${C.encre}" stroke-width="2.5"`) + S4.rond(140, 184, 10.5, C.rouge, `stroke="${C.encre}" stroke-width="2.5"`) + rect(137, yT(T0), 6, 182 - yT(T0), C.rouge, 'rx="3"');
      // graphique
      s += S4.panneau(228, 14, 320, 224);
      for (const v of [0, 20, 40]) s += ligne(282, Y(v), 530, Y(v), C.papier2, 2) + T(274, Y(v) + 5, v, { a: "end", s: 14.5 });
      s += S4.fleche(282, 202, 282, 32, C.encre, 2) + S4.fleche(282, 202, 540, 202, C.encre, 2) + T(292, 38, `${S4.i("T")} (°C)`, { a: "start", h: 1, s: 18 }) + T(536, 224, "durée", { a: "end" });
      let d = `M${X(0)} ${Y(temp(0))}`;
      for (const k of [A, B]) if (u > k) d += `L${X(k)} ${Y(temp(k))}`;
      s += S4.trait(d + `L${X(u).toFixed(1)} ${Y(T0).toFixed(1)}`, c, 4) + S4.rond(X(u), Y(T0), 6, C.or, `stroke="${C.encre}" stroke-width="2"`);
      if (u > A + 0.02 && !melange) { const xf = X(Math.min(u, B)); s += ligne(X(A), Y(0) + 14, xf, Y(0) + 14, C.rouge, 2.5); if (u > A + 0.2) s += T((X(A) + xf) / 2, Y(0) - 12, "palier", { h: 1, s: 20, c: C.rouge }); }
      return s + T(108, 286, "dans le bécher") + T(388, 286, "la courbe se trace en direct");
    },
    fiche() {
      const k = phase();
      return { titre: melange ? "Mélange" : "Corps pur", l: [{ p: "température" }, { r: nb(temp(u)) + " °C" }, { p: "état" }, { l: k < 2 ? "solide" : k === 2 ? "solide et liquide" : "liquide" }, k >= 2 && { v: melange ? "pas de palier" : k === 2 ? "température constante" : "un palier à 0 °C", non: melange }] };
    }
  });
  const TXT = [
    ["Que fait la température pendant la fusion ?", "Maintiens le bouton 🔥 appuyé pour chauffer la glace."],
    ["Le solide s'échauffe", "Tout est encore solide : la température augmente."],
    ["Fusion en cours : la température reste constante", "Tant qu'il reste du solide, la température d'un corps pur ne change pas."],
    ["Le liquide s'échauffe", "Il n'y a plus de solide : la température augmente de nouveau."],
    ["Un corps pur change d'état à température constante", "On le voit sur la courbe : c'est le palier de température."]
  ];
  let der = "";
  function maj(auto) {
    const k = phase(), cle = k + "" + melange;
    if (auto && cle === der) return;
    der = cle;
    const m = melange && { 2: ["Fusion en cours : la température continue d'augmenter", "Le mélange fond peu à peu, sans palier."], 4: ["Pour un mélange, il n'y a pas de palier", "La température change pendant toute la durée de la fusion."] }[k];
    S4.texte(readout, ...(m || TXT[k]));
    if (!auto) sc.maj();
  }
  const debut = ev => { ev.preventDefault(); if (u < 1) chauffe = true; };
  const fin = () => { chauffe = false; };
  bouton.style.touchAction = "none";
  bouton.addEventListener("pointerdown", debut);
  ["pointerup", "pointerleave", "pointercancel", "blur"].forEach(n => bouton.addEventListener(n, fin));
  bouton.addEventListener("contextmenu", ev => ev.preventDefault());
  bouton.addEventListener("keydown", ev => { if ((ev.key === " " || ev.key === "Enter") && !ev.repeat) debut(ev); });
  bouton.addEventListener("keyup", fin);
  const zero = () => { u = 0; chauffe = false; maj(); };
  S4.$(cfg.resetBtnId).addEventListener("click", zero);
  S4.choix([cfg.btnPureId, cfg.btnMixId], k => { melange = k === 1; zero(); });
  maj();
}

/* ---------- e. La composition de l'air : 100 molécules ---------- */
function initAirComposition(cfg) {
  const { C, T, rect } = S4, readout = S4.$(cfg.readoutId);
  const GAZ = [
    { nom: "Diazote N₂", n: 78, c: S4.COUL.N, t: "Le diazote est le gaz le plus abondant de l'air", x: "Notre corps ne l'utilise pas pour respirer : il entre et ressort des poumons." },
    { nom: "Dioxygène O₂", n: 21, c: S4.COUL.O, t: "Le dioxygène est indispensable à la respiration", x: "C'est le seul gaz de l'air dont notre corps a besoin pour respirer.", v: "indispensable à la respiration" },
    { nom: "Autres gaz", n: 1, c: C.jaune, t: "Les autres gaz ne représentent qu'une toute petite part", x: "Argon, dioxyde de carbone, etc." }
  ];
  const g = S4.particules(100, 9.5, { x: 24, y: 20, w: 512, h: 168 }, 42);
  let actif = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 292, sol: 214, titre: "Cent molécules d'air en mouvement : 78 de diazote, 21 de dioxygène, 1 d'un autre gaz",
    dessin({ t, dt }) {
      g.avance(dt);
      let s = rect(20, 16, 520, 176, "rgba(255,255,255,0.75)", `rx="10" stroke="${C.trait}" stroke-width="3"`) + S4.ligne(34, 28, 300, 28, "#fff", 5);
      const couches = ["", "", ""], b = `stroke="${C.encre}" stroke-width="1.2"`;
      g.ps.forEach((p, i) => {
        const k = i < 78 ? 0 : i < 99 ? 1 : 2, a = t * (0.6 + (i % 7) * 0.2) + i, ox = 4.3 * Math.cos(a), oy = 4.3 * Math.sin(a), c = GAZ[k].c;
        couches[k] += k === 2 ? S4.rond(p.x.toFixed(1), p.y.toFixed(1), 8, c, b)
          : S4.rond((p.x - ox).toFixed(1), (p.y - oy).toFixed(1), 5.6, c, b) + S4.rond((p.x + ox).toFixed(1), (p.y + oy).toFixed(1), 5.6, c, b);
      });
      couches.forEach((c, k) => { s += `<g opacity="${k === actif ? 1 : 0.22}">${c}</g>`; });
      // barre des proportions
      let x = 20;
      s += rect(16, 240, 528, 42, C.papier, 'rx="8"');
      GAZ.forEach((q, k) => { const w = 520 * q.n / 100; s += rect(x, 244, w, 34, q.c, `opacity="${k === actif ? 1 : 0.35}" stroke="${C.papier}" stroke-width="1.5"`) + (k < 2 ? T(x + w / 2, 267, q.n + " %", { h: 1, s: 19, c: "#fff" }) : ""); x += w; });
      return s;
    },
    fiche() { const q = GAZ[actif]; return { titre: q.nom, l: [{ r: q.n + " %", s: 38, c: actif === 1 ? C.rouge : actif ? C.brun : C.bleu }, { sep: 1 }, { p: "Sur 100 molécules d'air" }, { l: q.n + (q.n > 1 ? " molécules" : " molécule") }, q.v && { v: q.v }] }; }
  });
  const maj = () => { S4.texte(readout, GAZ[actif].t, GAZ[actif].x); sc.maj(); };
  S4.choix(cfg.buttonIds, k => { actif = k; maj(); });
  maj();
}

/* ---------- f. La masse volumique : flotte ou coule ? ---------- */
function initVolumicMass(cfg) {
  const { C, T, rect, nb, i } = S4, $ = S4.$;
  const readout = $(cfg.readoutId), range = $(cfg.mRangeId);
  const MAT = [
    { nom: "Bois", le: "Le bois", rho: 0.60, c: "#c48a4e" }, { nom: "Huile", le: "L'huile", rho: 0.92, c: "#f0c64a", liquide: true },
    { nom: "Aluminium", le: "L'aluminium", rho: 2.70, c: "#c9d3d9" }, { nom: "Fer", le: "Le fer", rho: 7.87, c: "#7f8c95" }
  ];
  const EAU = 104, FOND = 240, G = 90, D = 470; // surface et fond de la cuve
  let mat = 0, defi = false, mys = null, y = 40, vy = 0;

  function tirage() {
    const flotte = Math.random() < 0.5, rho = flotte ? 0.3 + Math.random() * 0.5 : 1.3 + Math.random() * 6, V = Math.round((0.1 + Math.random() * 0.4) * 100) / 100;
    mys = { V, m: Math.round(rho * V * 200) * 5, vu: false };
  }
  function objet() {
    if (defi) return { nom: "Objet mystère", m: mys.m, V: mys.V, rho: mys.m / 1000 / mys.V, c: C.violet };
    const o = MAT[mat], m = Number(range.value);
    return { ...o, m, V: m / 1000 / o.rho };
  }
  const sc = S4.scene(cfg.svgId, {
    h: 292, sol: 242, pause: false, titre: "Objet plongé dans une cuve d'eau : il flotte ou il coule",
    dessin({ t, dt }) {
      const o = objet(), a = Math.max(16, Math.cbrt(o.V) * 80), suspendu = defi && !mys.vu, cx = (G + D) / 2;
      const but = suspendu ? 12 : o.rho < 1 ? EAU - a * (1 - o.rho) : FOND - a - 3;
      if (suspendu) { y = but; vy = 0; }
      else for (let k = 0; k < 4 && dt; k++) {
        const h = dt / 4, imm = S4.borne((y + a - EAU) / a);
        vy += (560 * (1 - imm / o.rho) - vy * (imm > 0 ? 3.2 : 0.2)) * h; y += vy * h;
        if (y > FOND - a - 3) { y = FOND - a - 3; vy = 0; }
      }
      let s = rect(G, 60, D - G, FOND - 60, "rgba(255,255,255,0.42)"), obj;
      if (o.liquide) { const h = Math.max(6, o.V * 28); obj = rect(G + 2, EAU - h, D - G - 4, h, o.c) + T(cx, EAU - h - 10, "huile"); }
      else {
        obj = (suspendu ? S4.ligne(cx, 0, cx, y, C.encre, 2) : "") + S4.groupe(`translate(${cx - a / 2} ${y + (o.rho < 1 && !suspendu ? 1.2 * Math.sin(t * 1.7) : 0)})`,
          rect(0, 0, a, a, o.c, 'rx="4"') + rect(a * 0.74, 0, a * 0.26, a, "rgba(33,52,61,0.16)", 'rx="4"') + (mat === 0 && !defi ? S4.trait(`M${a * 0.12} ${a * 0.3}H${a * 0.6}M${a * 0.12} ${a * 0.55}H${a * 0.68}M${a * 0.12} ${a * 0.8}H${a * 0.5}`, "#a06f3a", 2) : "") + rect(0, 0, a, a, "none", `rx="4" stroke="${C.encre}" stroke-width="2"`) + (suspendu ? T(a / 2, a / 2 + 11, "?", { h: 1, s: 32, c: "#fff" }) : ""));
      }
      s += obj + rect(G + 2, EAU, D - G - 4, FOND - EAU - 1, "#5fa8d8", 'opacity="0.5"') + S4.ligne(G + 2, EAU, D - 2, EAU, C.bleu, 2);
      s += S4.trait(`M${G} 60V${FOND}H${D}V60`, C.trait, 4) + S4.ligne(G + 12, 78, G + 12, FOND - 26, "#fff", 4, 'opacity="0.8"');
      return s + T(D - 14, FOND - 12, "eau : 1,00 kg/L", { a: "end", c: C.encre }) + T(cx, 279, suspendu ? "objet mystère, avant de le lâcher" : "cuve d'eau");
    },
    fiche() {
      const o = objet(), f = o.rho < 1;
      if (defi && !mys.vu) return { titre: "Objet mystère", l: [{ kv: ["masse", nb(o.m) + " g"] }, { kv: ["volume", nb(o.V, 2) + " L"] }, { sep: 1 }, { fr: ["ρ = ", i("m"), i("V")] }, { r: "ρ = ?" }, { p: "Convertis d'abord m en kg." }] };
      return { titre: o.nom, l: [{ kv: ["masse", nb(o.m) + " g"] }, { kv: ["volume", nb(o.V, 2) + " L"] }, { sep: 1 }, { fr: ["ρ = ", nb(o.m / 1000, 3), nb(o.V, defi ? 2 : 3)] }, { r: "ρ = " + nb(o.rho, 2) + " kg/L", s: 24 }, { v: `${nb(o.rho, 2)} ${f ? "&lt;" : "&gt;"} 1,00 : ça ${f ? "flotte" : "coule"}`, non: !f }] };
    }
  });
  function maj() {
    const o = objet(), f = o.rho < 1;
    if (defi && !mys.vu) S4.texte(readout, "Ça flotte ou ça coule ?", "Calcule ρ = m / V, compare avec la masse volumique de l'eau (1,00 kg/L), puis choisis ta réponse.");
    else {
      const x = `masse volumique est ${f ? "inférieure" : "supérieure"} à celle de l'eau.`;
      if (defi) S4.texte(readout, mys.juste ? "✅ Bien vu, ça " + (f ? "flotte" : "coule") : "Pas cette fois : ça " + (f ? "flotte" : "coule"), "Sa " + x);
      else S4.texte(readout, `${o.le} ${f ? "flotte sur" : "coule dans"} l'eau`, `Sa ${x} Change la masse : le volume change aussi, mais ρ reste la même. Elle est caractéristique de la matière.`);
    }
    sc.maj();
  }
  const lache = () => { y = 6; vy = 0; };
  const prevoit = f => { if (!mys || mys.vu) return; mys.vu = true; mys.juste = f === (objet().rho < 1); vy = 0; maj(); };
  range.addEventListener("input", maj);
  S4.choix(cfg.buttonIds, k => { mat = k; lache(); maj(); });
  $(cfg.predictFloatBtnId).addEventListener("click", () => prevoit(true));
  $(cfg.predictSinkBtnId).addEventListener("click", () => prevoit(false));
  $(cfg.newChallengeBtnId).addEventListener("click", () => { tirage(); maj(); });
  S4.choix([cfg.modeLibreBtnId, cfg.modeDefiBtnId], k => {
    defi = k === 1; if (defi) tirage(); else lache();
    $(cfg.sliderWrapId).style.display = $(cfg.materialButtonsWrapId).style.display = defi ? "none" : "";
    $(cfg.defiControlsWrapId).style.display = defi ? "" : "none";
    maj();
  });
  maj();
}

/* ---------- g. La solubilité : doser jusqu'à la saturation ---------- */
function initSolubility(cfg) {
  const { C, T, rect, i } = S4, $ = S4.$, readout = $(cfg.readoutId);
  const petit = $(cfg.addSmallBtnId), grand = $(cfg.addBigBtnId);
  const MAX = 360; // g dans 1 L d'eau
  const BX = 250, BY = 58, BW = 190, BH = 186, EAU = 142, CX = BX + BW / 2, FD = BY + BH;
  const ions = S4.particules(72, 4, { x: BX + 10, y: FD - EAU + 8, w: BW - 20, h: EAU - 30 }, 20);
  let m = 0, grains = [], tas = 0, geste = 9;
  const sc = S4.scene(cfg.svgId, {
    h: 294, sol: 244, pause: false, titre: "Sel versé dans un litre d'eau, jusqu'à la saturation",
    dessin({ t, dt, e }) {
      ions.avance(dt); geste += dt;
      tas = e(tas, Math.max(0, m - MAX), 3);
      // pot de sel
      let s = S4.ombre(110, 247, 58, "rgba(207,124,63,0.5)") + rect(62, 150, 96, 97, C.papier, 'rx="10"') + rect(140, 150, 18, 97, C.papier2, 'rx="8"') + rect(70, 128, 80, 24, C.or, 'rx="5"') + rect(72, 176, 66, 36, "#fff") + T(105, 201, "sel", { h: 1, s: 21 });
      let d = S4.points(ions.ps.slice(0, Math.min(72, Math.round(m / 5))).map(p => [p.x, p.y]), 7, C.or, 0.9);
      if (tas > 0.5) { const w = 28 + Math.min(56, tas * 0.9), h = 8 + Math.min(18, tas * 0.35); d += S4.forme(`M${CX - w} ${FD - 3}Q${CX - w * 0.3} ${FD - 3 - h * 1.5} ${CX} ${FD - 3 - h}Q${CX + w * 0.4} ${FD - 3 - h * 1.3} ${CX + w} ${FD - 3}Z`, "#fff", `stroke="${C.trait}" stroke-width="1.5"`); }
      const restant = [];
      for (const g of grains) {
        g.t += dt; if (g.t < 0) { restant.push(g); continue; }
        const y = 44 + 240 * g.t * Math.min(1, g.t / 0.35), fin = g.reste ? FD - 10 : FD - EAU + 62;
        if (y < fin) { restant.push(g); d += rect(g.x - 3, y, 6, 6, "#fff", `stroke="${C.trait}" stroke-width="1" opacity="${g.reste ? 1 : S4.borne((fin - y) / 60)}"`); }
      }
      grains = restant;
      s += S4.ombre(CX, 247, 104, "rgba(207,124,63,0.5)") + S4.becher(BX, BY, BW, BH, EAU, "#a9d3ec", d);
      // cuillère qui se penche quand on verse
      const p = S4.borne(1 - Math.abs(geste - 0.45) / 0.55), a = -8 - 34 * S4.lisse(p);
      s += S4.groupe(`translate(${CX + 14} 32) rotate(${a})`, S4.trait("M16 -2L120 -26", C.metal2, 7) + S4.forme("M-26 -4Q-22 12 -2 12Q16 12 20 -6Z", C.metal, `stroke="${C.trait}" stroke-width="2"`) + (m <= MAX ? S4.forme("M-22 -4Q-6 -16 14 -5Z", "#fff") : ""));
      if (m > MAX) s += T(500, 214, "dépôt", { c: C.rouge }) + S4.trait("M474 210Q430 214 392 228", C.rouge, 1.8);
      return s + T(CX, 280, "1 L d'eau");
    },
    fiche() {
      const l = [{ kv: ["sel versé", m + " g", C.brun] }, { kv: ["volume d'eau", "1 L"] }, m !== MAX && { b: Math.min(1, m / 400), c: m > MAX ? C.rouge : C.or }, { sep: 1 }];
      if (m === MAX) l.push({ fr: [i("s") + " = ", i("m") + "<tspan font-size=\"13\" dy=\"4\">max</tspan>", i("V")] }, { r: "360 g/L" }, { v: "solution saturée" });
      else if (m > MAX) l.push({ v: "saturée, avec un dépôt", non: 1 }, { p: "Le sel en trop reste au fond." });
      else l.push({ r: i("s") + " = ?" }, m > 0 && { p: "Tout est dissous." });
      return { titre: "Solubilité du sel", l };
    }
  });
  function maj() {
    petit.disabled = grand.disabled = m > MAX;
    if (m > MAX) S4.texte(readout, "Trop de sel : un dépôt apparaît", "La solution est saturée, le sel en trop ne se dissout plus. Recommence et arrête-toi juste avant.");
    else if (m === MAX) S4.texte(readout, "Exactement à la limite", "La solution est saturée, sans dépôt : on a dissous la masse maximale de sel dans 1 L d'eau.");
    else S4.texte(readout, m ? "Tout le sel est dissous" : "Combien de sel peut-on dissoudre dans 1 L d'eau ?", m ? "Aucun dépôt au fond : continue à verser." : "Verse du sel avec la cuillère, sans dépasser la limite.");
    sc.maj();
  }
  const verse = q => {
    m += q; geste = 0;
    for (let k = 0; k < q / 5 + 4; k++) grains.push({ t: -0.25 - k * 0.04, x: CX - 16 + Math.random() * 28, reste: m > MAX && k % 2 === 0 });
    maj();
  };
  petit.addEventListener("click", () => verse(10));
  grand.addEventListener("click", () => verse(50));
  $(cfg.resetBtnId).addEventListener("click", () => { m = 0; grains = []; maj(); });
  maj();
}
