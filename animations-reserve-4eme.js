/* 4ème : scènes mises de côté (Univers, pH), pages univers-4eme.html et ph-4eme.html.
   Pas encore au programme de l'année : ces pages ne sont liées nulle part. */

/* curseur qui avance tout seul tant que l'élève n'y touche pas */
function ch3Lecture(range, vitesse) {
  const max = Number(range.max), l = { v: Number(range.value), auto: true };
  range.addEventListener("input", () => { l.auto = false; l.v = Number(range.value); });
  l.avance = dt => { if (l.auto && dt > 0) { l.v = (l.v + dt * vitesse) % max; range.value = l.v; } };
  l.repart = () => { l.auto = true; l.v = 0; range.value = 0; };
  return l;
}
const CH3_CLAIR = "#c9d6e4", CH3_ORBITE = "rgba(255,255,255,0.4)";
/* petite fenêtre de ciel dans la fiche */
const ch3Fenetre = (y, x, h, s) => S4.rect(x - 3, y + 4, 206, h, S4.C.nuit, 'rx="7"') + s;

/* ---------- a. La Terre : rotation et révolution ---------- */
function initEarthMotion(cfg) {
  const { C, T, nb } = S4, readout = S4.$(cfg.readoutId), l = ch3Lecture(S4.$(cfg.timeRangeId), 9);
  let revolution = false;
  const heure = () => l.v / 100 * 24;
  const moment = () => { const h = heure(); return h < 5.5 || h > 18.5 ? "il fait nuit" : h < 6.5 ? "le Soleil se lève" : h > 17.5 ? "le Soleil se couche" : "il fait jour"; };
  const sc = S4.scene(cfg.svgId, {
    h: 330, decor: "nuit", pose: 0, titre: "La Terre qui tourne sur elle-même, puis autour du Soleil",
    dessin({ t, dt }) {
      l.avance(dt);
      const u = l.v / 100;
      let s = "";
      if (!revolution) {
        // Soleil très loin à gauche ; le personnage part de minuit (côté opposé au Soleil)
        const cx = 340, cy = 162, r = 96, a = u * 2 * Math.PI, ox = cx + r * Math.cos(a), oy = cy - r * Math.sin(a);
        for (let k = 0; k < 6; k++) s += S4.fleche(22, 57 + k * 42, 172, 57 + k * 42, C.jaune, 3);
        s += T(97, 34, "lumière du Soleil", { c: C.jaune }) + S4.terre(cx, cy, r, u * 360);
        s += S4.forme(`M${cx} ${cy - r}A${r} ${r} 0 0 1 ${cx} ${cy + r}Z`, "#0b1524", 'opacity="0.6"');
        s += S4.groupe(`translate(${ox} ${oy}) rotate(${90 - u * 360})`, S4.perso(0, 1, 46, { c: C.or }));
        s += T(cx - 48, cy + r + 36, "jour", { c: C.jaune }) + T(cx + 48, cy + r + 36, "nuit", { c: CH3_CLAIR });
        s += S4.trait(`M${cx + 142} ${cy + 50}A150 150 0 0 0 ${cx + 142} ${cy - 40}`, "#fff", 2.5) + S4.fleche(cx + 143, cy - 38, cx + 135, cy - 58, "#fff", 3);
      } else {
        const cx = 280, cy = 165, r = 126, a = u * 2 * Math.PI, x = cx + r * Math.cos(a), y = cy - r * Math.sin(a);
        s += S4.rond(cx, cy, r, "none", `stroke="${CH3_ORBITE}" stroke-width="1.5" stroke-dasharray="4 6"`);
        if (u > 0.003) s += S4.trait(`M${cx + r} ${cy}A${r} ${r} 0 ${u > 0.5 ? 1 : 0} 0 ${x} ${y}`, C.or, 4);
        s += S4.ligne(cx, cy, x, y, C.jaune, 1.5, 'stroke-dasharray="4 5"') + S4.soleil(cx, cy, 27, t) + S4.terre(x, y, 16, l.v * 40) + T(cx, cy + 62, "Soleil", { c: C.jaune }) + T(x + (x > cx ? 24 : -24), y + 5, "Terre", { a: x > cx ? "start" : "end" });
      }
      return s;
    },
    fiche() {
      if (revolution) return { titre: "Révolution", l: [{ p: "autour du Soleil" }, { r: "jour " + nb(l.v * 3.65) }, { b: l.v / 100 }, { sep: 1 }, { kv: ["un tour", "1 an", C.brun] }, { p: "distance Terre-Soleil" }, { f: "150 000 000 km", s: 20 }] };
      const h = Math.floor(heure()), m = Math.floor((heure() - h) * 60);
      return { titre: "Rotation", l: [{ p: "sur elle-même" }, { r: `${String(h % 24).padStart(2, "0")} h ${String(m).padStart(2, "0")}` }, { b: l.v / 100 }, { sep: 1 }, { kv: ["un tour", "24 h", C.brun] }, { p: "Pour le personnage" }, { v: moment() }] };
    }
  });
  const maj = () => {
    if (revolution) S4.texte(readout, "La Terre fait le tour du Soleil en 1 an", "Cette révolution suit une orbite quasi circulaire. Pendant ce temps, la Terre continue de tourner sur elle-même.");
    else S4.texte(readout, "La Terre tourne sur elle-même en 24 h", "C'est cette rotation qui fait alterner le jour et la nuit : le personnage passe du côté éclairé au côté sombre.");
    sc.maj();
  };
  S4.choix([cfg.btnRotationId, cfg.btnRevolutionId], k => { revolution = k === 1; l.repart(); maj(); });
  S4.$(cfg.timeRangeId).addEventListener("input", maj);
  maj();
}

/* ---------- b. La Lune : révolution, rotation et phases ---------- */
function initMoonPhases(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId), range = S4.$(cfg.angleRangeId), l = ch3Lecture(range, 22);
  const NOMS = ["Nouvelle lune", "Premier croissant", "Premier quartier", "Gibbeuse croissante", "Pleine lune", "Gibbeuse décroissante", "Dernier quartier", "Dernier croissant"];
  const MERS = [[-18, -20, 15], [12, -26, 11], [24, -4, 10], [-26, 8, 12], [4, 24, 8], [-6, -2, 7]];
  // Lune vue depuis la Terre (hémisphère Nord) : le bord de l'ombre est une demi-ellipse
  function phase(vx, vy, R) {
    const a = l.v * Math.PI / 180, k = Math.cos(a), bord = Math.sin(a) >= 0 ? 1 : 0, sens = k > 0 ? 1 - bord : bord, id = cfg.svgId + "-lune";
    return `<clipPath id="${id}"><path d="M${vx} ${vy - R}A${R} ${R} 0 0 ${bord} ${vx} ${vy + R}A${Math.max(0.01, Math.abs(k) * R)} ${R} 0 0 ${sens} ${vx} ${vy - R}Z"/></clipPath>` + S4.rond(vx, vy, R, "#34465e") +
      `<g clip-path="url(#${id})">` + S4.rond(vx, vy, R, "#f3eedd") + MERS.map(m => S4.rond(vx + m[0] * R / 62, vy + m[1] * R / 62, m[2] * R / 62, "#d3cbb5")).join("") + "</g>" + S4.rond(vx, vy, 4.5, C.rouge);
  }
  const nom = () => NOMS[Math.round(l.v / 45) % 8];
  const sc = S4.scene(cfg.svgId, {
    h: 330, decor: "nuit", pose: 0, titre: "La Lune vue de dessus sur son orbite autour de la Terre",
    dessin({ dt }) {
      l.avance(dt);
      const a = l.v * Math.PI / 180, cx = 236, cy = 172, r = 122, x = cx + r * Math.cos(a), y = cy - r * Math.sin(a);
      let s = T(24, 32, "vue de dessus", { a: "start", c: CH3_CLAIR });
      for (let k = 0; k < 6; k++) s += S4.fleche(544, 67 + k * 42, 424, 67 + k * 42, C.jaune, 3);
      s += T(484, 44, "lumière du Soleil", { c: C.jaune }) + S4.rond(cx, cy, r, "none", `stroke="${CH3_ORBITE}" stroke-width="1.5" stroke-dasharray="4 6"`);
      s += S4.ligne(cx, cy, x, y, CH3_ORBITE, 1.2, 'stroke-dasharray="3 6"') + S4.terre(cx, cy, 34) + S4.forme(`M${cx} ${cy - 34}A34 34 0 0 0 ${cx} ${cy + 34}Z`, "#0b1524", 'opacity="0.6"') + T(cx, cy + 58, "Terre");
      s += S4.rond(x, y, 19, "#4b5d75") + S4.forme(`M${x} ${y - 19}A19 19 0 0 1 ${x} ${y + 19}Z`, "#f3eedd");
      // point posé sur la Lune, toujours tourné vers la Terre
      return s + S4.rond(x - 19 * Math.cos(a), y + 19 * Math.sin(a), 5, C.rouge, 'stroke="#fff" stroke-width="1.2"');
    },
    fiche() { return { titre: "Vue depuis la Terre", l: [{ h: 150, g: (y, x, cx) => ch3Fenetre(y, x, 140, phase(cx, y + 74, 56)) }, { r: nom(), s: 22 }, { sep: 1 }, { p: "un tour autour de la Terre" }, { l: "environ 1 mois" }] }; }
  });
  const maj = () => {
    S4.texte(readout, "La phase dépend de la position de la Lune", "Le Soleil éclaire toujours une moitié de la Lune ; depuis la Terre, on n'en voit qu'une partie. Le point rouge posé sur la Lune reste face à nous : sa période de rotation est égale à sa période de révolution.");
    sc.maj();
  };
  range.addEventListener("input", maj);
  maj();
}

/* ---------- c. Le Système solaire ---------- */
function initSolarSystem(cfg) {
  const { C, T } = S4, $ = S4.$;
  // r : rayon du grand dessin, p : période en années, i : inclinaison de l'axe
  const PL = [
    { nom: "Mercure", c: "#aaa39b", r: 28, p: 0.24, i: 0, v: "la plus petite", txt: "C'est la planète la plus proche du Soleil, et la plus petite." },
    { nom: "Vénus", c: "#e8c07a", r: 42, p: 0.62, i: 3, v: "la plus chaude", txt: "C'est la planète la plus chaude du Système solaire." },
    { nom: "La Terre", c: C.ciel, r: 44, p: 1, i: 23, v: "abrite la vie", txt: "C'est la seule planète connue où la vie existe." },
    { nom: "Mars", c: "#cf6a43", r: 34, p: 1.9, i: 25, v: "la planète rouge", txt: "Sa couleur vient de l'oxyde de fer présent à sa surface." },
    { nom: "Jupiter", c: "#e0bb90", r: 60, p: 11.9, i: 3, v: "la plus grosse", txt: "C'est la plus grosse planète du Système solaire." },
    { nom: "Saturne", c: "#ecd39a", r: 38, p: 29.5, i: 27, v: "de grands anneaux", txt: "Ses anneaux sont formés de glace et de roches." },
    { nom: "Uranus", c: "#a9dbe2", r: 46, p: 84, i: 82, v: "couchée sur son orbite", txt: "Elle tourne sur elle-même presque « couchée » sur son orbite." },
    { nom: "Neptune", c: "#5d86cf", r: 46, p: 165, i: 28, v: "la plus éloignée", txt: "C'est la planète la plus éloignée du Soleil." }
  ];
  const BANDES = { "Jupiter": ["#bd8a60", "#f3e0c4", "#bd8a60"], "Saturne": ["#d1b276", "#f6e7c0", "#d1b276"], "Vénus": ["#d5a962", "#f2d9a5"], "Neptune": ["#4a70b6", "#7fa3e0"], "Uranus": ["#92c9d2"] };
  const RX = [50, 76, 104, 132, 166, 198, 228, 256];
  let n = 0, T1 = 0;
  function globe(p, x, y, r, t) {
    const id = cfg.svgId + "-globe", anneau = haut => S4.trait(`M${-r * 1.9} 0A${r * 1.9} ${r * 0.42} 0 0 ${haut ? 1 : 0} ${r * 1.9} 0`, "#cbb27c", r * 0.2);
    let s = p.nom === "Saturne" ? anneau(true) : "";
    s += `<clipPath id="${id}"><circle r="${r}"/></clipPath>` + S4.rond(0, 0, r, p.c) + `<g clip-path="url(#${id})">`;
    const b = BANDES[p.nom];
    if (b) b.forEach((c, k) => { const yb = -r * 0.62 + (k + 0.5) * r * 1.24 / b.length; s += S4.rect(-r, yb - r * 0.1, 2 * r, r * 0.2, c, 'opacity="0.8"'); });
    // taches qui défilent : elles montrent la rotation
    const terre = p.nom === "La Terre", jup = p.nom === "Jupiter", tache = terre ? "#8fc07e" : jup ? "#c4573a" : "#00000022";
    (jup ? [[0, 0.32, 0.24, 0.13]] : terre ? [[0, -0.35, 0.42, 0.26], [0.25, 0.3, 0.26, 0.4], [1.1, -0.1, 0.5, 0.34], [1.5, 0.5, 0.3, 0.16]] : b ? [] : [[0, -0.3, 0.2, 0.18], [0.5, 0.25, 0.28, 0.22], [1.1, -0.1, 0.16, 0.14], [1.5, 0.45, 0.2, 0.16]])
      .forEach(([u, v, a, h]) => { s += S4.oval((((u + t * 0.22) % 2) * 2 - 2) * r, v * r, a * r, h * r, tache); });
    s += S4.forme(`M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${r * 1.3} ${r * 1.3} 0 0 0 0 ${-r}Z`, "rgba(11,21,36,0.18)") + "</g>";
    if (p.nom === "Saturne") s += anneau(false);
    return S4.groupe(`translate(${x} ${y}) rotate(${p.i})`, s);
  }
  const sc = S4.scene(cfg.svgId, {
    h: 330, decor: "nuit", pose: 0, titre: "Les huit planètes en orbite autour du Soleil",
    dessin({ t }) {
      T1 = t;
      const cx = 280, cy = 158;
      let s = "", dev = "";
      PL.forEach((q, k) => {
        const a = 1.1 + k * 2.2 + t * 0.55 / Math.sqrt(q.p), rx = RX[k], ry = rx * 0.55, x = cx + rx * Math.cos(a), y = cy - ry * Math.sin(a), on = k === n;
        s += S4.oval(cx, cy, rx, ry, "none", `stroke="${on ? C.or : "#fff"}" stroke-width="${on ? 3 : 1}" opacity="${on ? 1 : 0.28}"`);
        dev += S4.rond(x, y, on ? 11 : 4 + q.r / 16, q.c, on ? 'stroke="#fff" stroke-width="2.5"' : "") + (on ? T(x, y - 18, q.nom) : "");
      });
      return s + S4.soleil(cx, cy, 17, t) + dev + T(280, 319, "distances et tailles non respectées", { s: 14, c: CH3_CLAIR });
    },
    fiche() { const p = PL[n]; return { titre: p.nom, l: [{ h: 146, g: (y, x, cx) => ch3Fenetre(y, x, 136, globe(p, cx, y + 72, p.r, T1)) }, { f: `${n + 1}<tspan font-size="15" dy="-7">${n ? "e" : "re"}</tspan><tspan dy="7"> planète</tspan>` }, { p: "en partant du Soleil" }, { v: p.v }] }; }
  });
  const prec = $(cfg.prevBtnId), suiv = $(cfg.nextBtnId);
  function maj() {
    S4.texte($(cfg.explainId), `${PL[n].nom}, ${n === 0 ? "1<sup>re</sup>" : n + 1 + "<sup>e</sup>"} planète en partant du Soleil`, PL[n].txt);
    $(cfg.stepId).textContent = `${n + 1} / 8`;
    prec.disabled = n === 0; suiv.disabled = n === 7;
    sc.maj();
  }
  prec.addEventListener("click", () => { if (n > 0) { n--; maj(); } });
  suiv.addEventListener("click", () => { if (n < 7) { n++; maj(); } });
  maj();
}

/* ---------- d. L'Univers : un zoom arrière en trois échelles ---------- */
function initUniverseScales(cfg) {
  const { C, T, mix } = S4, readout = S4.$(cfg.readoutId);
  const INFO = [
    { titre: "Système solaire", l: [{ p: "autour d'une étoile" }, { l: "le Soleil" }, { sep: 1 }, { p: "planètes, comètes, astéroïdes" }, { p: "âge" }, { r: "4,6 milliards d'années", s: 20 }], t: "Le Système solaire : tout ce qui gravite autour du Soleil", x: "Des planètes, des comètes et des astéroïdes. Il s'est formé il y a environ 4,6 milliards d'années." },
    { titre: "Voie lactée", l: [{ p: "notre galaxie" }, { l: "des étoiles, du gaz, des poussières" }, { sep: 1 }, { p: "diamètre" }, { r: "100 000 al", s: 26 }, { v: "le Soleil en fait partie" }], t: "Notre galaxie : la Voie lactée", x: "Elle regroupe un très grand nombre d'étoiles, de gaz et de poussières. Le Soleil est l'une de ces étoiles, loin du centre. Diamètre : environ 100 000 années-lumière." },
    { titre: "Univers", l: [{ l: "un très grand nombre de galaxies" }, { sep: 1 }, { p: "Chaque galaxie contient" }, { l: "un très grand nombre d'étoiles" }], t: "L'Univers : un très grand nombre de galaxies", x: "Chacune contient un très grand nombre d'étoiles. La Voie lactée n'est que l'une d'entre elles." }
  ];
  // deux bras spiraux, en coordonnées réduites (rayon 1)
  const bras = (n, flou) => Array.from({ length: n }, (_, k) => { const u = Math.sqrt((k + 1) / n), a = u * 5.2 + (k % 2) * Math.PI, q = flou * (0.35 + u); return [u * Math.cos(a) + q * (Math.random() - 0.5), u * Math.sin(a) + q * (Math.random() - 0.5)]; });
  const disque = (n, r0) => Array.from({ length: n }, () => { const r = Math.sqrt(Math.random()) * r0, a = 6.28 * Math.random(); return [r * Math.cos(a), r * Math.sin(a)]; });
  const ETOILES = bras(760, 0.3).concat(disque(260, 0.95)), COEUR = disque(120, 0.2), mini = [bras(70, 0.3), bras(60, 0.3)], TEINTES = ["#f2ede1", "#9cc3e6", "#f7b477", "#cfe0c0"], GAL = [];
  for (let k = 0; k < 400 && GAL.length < 34; k++) {
    const g = { x: 24 + (k * 89.3) % 512, y: 24 + (k * 57.7) % 276, r: 9 + (k * 7) % 14, k: 0.35 + ((k * 31) % 60) / 100, a: (k * 67) % 180, c: TEINTES[k % 4], m: k % 2 };
    if (GAL.every(h => Math.hypot(g.x - h.x, g.y - h.y) > g.r + h.r + 14) && Math.hypot((g.x - 280) / 1.6, g.y - 180) > 58) GAL.push(g);
  }
  const spirale = (pts, r, d, c) => S4.points(pts.map(p => [p[0] * r, p[1] * r]), d, c, 0.9), CX = 280, CY = 165;
  let but = 0, z = 0;
  const FOYER = [[CX, CY], [354, 191], [CX, CY]]; // point commun avec l'échelle précédente
  const COUCHES = [
    t => S4.soleil(CX, CY, 22, t) + [52, 78, 106, 138].map((r, k) => { const a = k * 1.9 + t * (0.9 - k * 0.18); return S4.rond(CX, CY, r, "none", `stroke="${CH3_ORBITE}" stroke-width="1.4"`) + S4.rond(CX + r * Math.cos(a), CY - r * Math.sin(a), 5 + (k === 3 ? 6 : k), ["#aaa39b", "#e8c07a", C.ciel, "#e0bb90"][k]); }).join(""),
    t => S4.groupe(`translate(${CX} ${CY}) scale(1 0.72) rotate(${-t * 1.5})`, spirale(ETOILES, 188, 2.6, "#d6e4f2") + spirale(COEUR, 188, 4, "#f7cf8a")) + S4.rond(354, 191, 6, C.jaune, 'stroke="#fff" stroke-width="1.5"') + S4.ligne(360, 196, 424, 252, C.jaune, 1.5) + T(428, 266, "le Soleil", { a: "start", c: C.jaune, s: 17 }),
    t => GAL.map(g => S4.groupe(`translate(${g.x} ${g.y}) rotate(${g.a}) scale(1 ${g.k}) rotate(${-t * 4})`, spirale(mini[g.m], g.r, 1.7, g.c) + S4.rond(0, 0, g.r * 0.2, g.c))).join("") +
      S4.groupe(`translate(${CX} ${CY}) scale(1 0.72) rotate(${-t * 4})`, spirale(mini[0], 28, 2.2, "#d6e4f2") + S4.rond(0, 0, 6, "#f7cf8a")) + T(CX, CY + 46, "la Voie lactée", { c: C.jaune, s: 17 })
  ];
  const sc = S4.scene(cfg.svgId, {
    h: 330, decor: "nuit", pose: 0, titre: "Zoom arrière : du Système solaire à la Voie lactée, puis à l'Univers",
    dessin({ t, e }) {
      z = e(z, but, 2.6); if (Math.abs(z - but) < 0.004) z = but;
      return COUCHES.map((f, k) => {
        const d = z - k; if (Math.abs(d) >= 1) return "";
        // on arrive en zoomant sur le foyer commun, on repart en rétrécissant vers le foyer suivant
        const F = d <= 0 ? FOYER[k] : [CX, CY], G = d <= 0 ? FOYER[k] : FOYER[k + 1], q = d <= 0 ? 1 + d : d;
        return S4.groupe(`translate(${mix(CX, G[0], q)} ${mix(CY, G[1], q)}) scale(${Math.pow(14, -d)}) translate(${-F[0]} ${-F[1]})`, f(t), `opacity="${S4.borne(1.35 - Math.abs(d) * 1.35)}"`);
      }).join("");
    },
    fiche() { return INFO[but]; }
  });
  const maj = () => { S4.texte(readout, INFO[but].t, INFO[but].x); sc.maj(); };
  S4.choix(cfg.buttonIds, k => { but = k; maj(); });
  maj();
}

/* ---------- e. Les unités de distance : le trajet de la lumière ---------- */
function initAstronomicalUnits(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId);
  const EX = [
    { nom: "Lune", km: "400 000 km", r: "400 000 km", duree: "un peu plus de 1 s", s: 1.3, v: "le kilomètre convient",
      but: (x, y) => S4.rond(x, y, 17, "#e4decb") + S4.rond(x - 5, y - 4, 4, "#c9c1aa") + S4.rond(x + 6, y + 4, 3, "#c9c1aa"),
      t: "De la Terre à la Lune, le kilomètre reste pratique", x: "Le nombre est encore facile à lire et à écrire." },
    { nom: "Soleil", km: "150 000 000 km", r: "1 ua", duree: "environ 8 min", s: 3, v: "l'unité astronomique",
      but: (x, y, t) => S4.soleil(x, y, 28, t),
      t: "La distance Terre-Soleil sert d'unité : 1 ua", x: "L'unité astronomique est bien adaptée aux distances dans le Système solaire." },
    { nom: "étoile", km: "95 000 000 000 000 km", r: "10 al", duree: "10 ans", s: 5, v: "l'année-lumière",
      but: (x, y) => S4.forme(`M${x} ${y - 26}L${x + 7} ${y - 7}L${x + 26} ${y}L${x + 7} ${y + 7}L${x} ${y + 26}L${x - 7} ${y + 7}L${x - 26} ${y}L${x - 7} ${y - 7}Z`, "#dcecff"),
      t: "Pour les étoiles, on compte en années-lumière", x: "L'année-lumière est la distance parcourue par la lumière en un an. Cette étoile est à 10 al : on la voit telle qu'elle était il y a 10 ans." }
  ];
  let n = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 300, decor: "nuit", pose: 1, titre: "Distance entre la Terre et un astre, et durée du trajet de la lumière",
    dessin({ t }) {
      const x = EX[n], xt = 74, xb = 484, y = 164, u = (t % (x.s + 1.2)) / x.s, k = Math.min(1, u), a = xb - 38, b = xt + 38, px = a + (b - a) * k;
      let s = S4.ligne(xt, 74, xt, 108, "#fff", 1.5) + S4.ligne(xb, 74, xb, 108, "#fff", 1.5) + S4.fleche(280, 88, xt + 3, 88, "#fff", 2) + S4.fleche(280, 88, xb - 3, 88, "#fff", 2) + T(280, 74, x.km, { h: 1, s: 24 });
      s += S4.ligne(a, y, b, y, "#fff", 1.3, 'stroke-dasharray="3 7" opacity="0.5"') + S4.ligne(px, y, Math.min(a, px + 60), y, C.jaune, 5, `opacity="${u > 1 ? S4.borne(1 - (u - 1) * x.s) : 1}"`);
      return s + S4.terre(xt, y, 31) + x.but(xb, y, t) + T(xt, y + 62, "Terre") + T(xb, y + 62, x.nom) + T(280, y + 32, "la lumière voyage vers la Terre", { c: C.jaune });
    },
    fiche() { const x = EX[n]; return { titre: n === 0 ? "Terre-Lune" : n === 1 ? "Terre-Soleil" : "Terre-étoile", l: [{ p: "distance" }, { r: x.r, s: 27 }, { sep: 1 }, { p: "trajet de la lumière" }, { l: x.duree }, { p: "unité adaptée" }, { v: x.v }] }; }
  });
  const maj = () => { S4.texte(readout, EX[n].t, EX[n].x); sc.relance(); };
  S4.choix(cfg.buttonIds, k => { n = k; maj(); });
  maj();
}

/* ---------- Le pH ---------- */
function initPhScale(cfg) {
  const { C, T, rect, nb } = S4, readout = S4.$(cfg.readoutId), range = S4.$(cfg.phRangeId);
  // couleurs du papier indicateur, de pH 0 à pH 14
  const TEINTES = [[205, 60, 60], [218, 84, 58], [231, 116, 58], [238, 150, 62], [242, 186, 74], [226, 206, 88], [168, 198, 90], [96, 178, 104], [66, 166, 140], [62, 150, 176], [70, 130, 192], [84, 112, 190], [102, 94, 182], [118, 82, 170], [128, 72, 156]];
  const teinte = v => { const i = Math.min(13, Math.floor(v)), f = v - i; return `rgb(${TEINTES[i].map((c, j) => Math.round(S4.mix(c, TEINTES[i + 1][j], f))).join()})`; };
  let ph = Number(range.value);
  const X = v => 46 + v / 14 * 468;
  const nature = v => v < 7 ? "acide" : v > 7 ? "basique" : "neutre";
  const sc = S4.scene(cfg.svgId, {
    h: 304, sol: 190, pause: false, titre: "pH-mètre plongé dans une solution et échelle de pH de 0 à 14",
    dessin({ e }) {
      ph = e(ph, Number(range.value), 8);
      if (Math.abs(ph - Number(range.value)) < 0.004) ph = Number(range.value);
      const c = teinte(ph);
      let s = S4.ombre(190, 193, 84, "rgba(207,124,63,0.5)") + S4.trait("M226 40C226 4 330 4 350 48", C.encre, 4);
      s += S4.becher(116, 42, 148, 150, 96, c, rect(219, 34, 14, 118, "#dfeaf0", `rx="6" stroke="${C.encre}" stroke-width="2"`) + S4.rond(226, 154, 8, "#fff", `stroke="${C.encre}" stroke-width="2"`));
      s += S4.ombre(396, 193, 70, "rgba(207,124,63,0.5)") + rect(332, 46, 128, 146, C.or, 'rx="12"') + rect(446, 46, 14, 146, "rgba(33,52,61,0.14)", 'rx="8"') + rect(346, 62, 96, 50, C.encre, 'rx="6"') + T(394, 98, nb(ph, 1), { h: 1, s: 32, c: LAB.or2 }) + T(394, 138, "pH-mètre", { c: "#fff" }) + S4.rond(374, 164, 8, "#fff") + S4.rond(414, 164, 8, "#fff");
      // échelle
      s += S4.panneau(18, 222, 524, 74);
      for (let v = 0; v < 14; v += 0.25) s += rect(X(v), 240, 468 / 56 + 0.6, 22, teinte(v + 0.125));
      for (let v = 0; v <= 14; v++) s += T(X(v), 283, v, { s: v === 7 ? 17 : 14.5, w: v === 7 ? 700 : 500 });
      return s + S4.forme(`M${X(ph)} 240l-9 -13h18Z`, C.encre) + rect(X(ph) - 1.5, 238, 3, 26, C.encre);
    },
    fiche() {
      const v = Number(range.value), n = nature(v);
      return { titre: "Lecture du pH", l: [{ r: "pH = " + nb(v, 1), s: 32, c: C.encre }, { h: 50, g: (y, x, cx) => rect(x - 3, y + 6, 206, 36, teinte(v), `rx="6" stroke="${C.encre}" stroke-width="1.5"`) + T(cx, y + 31, "solution " + n, { h: 1, s: 20, c: v >= 3 && v <= 6.5 ? C.encre : "#fff" }) }, { sep: 1 }, { kv: ["pH &lt; 7", "acide"] }, { kv: ["pH = 7", "neutre"] }, { kv: ["pH &gt; 7", "basique"] }, { p: "à 25 °C" }] };
    }
  });
  const maj = () => {
    const n = nature(Number(range.value));
    S4.texte(readout, `La solution est ${n}`, n === "neutre" ? "Le pH est égal à 7. Déplace le curseur de chaque côté." : n === "acide" ? "Le pH est inférieur à 7. Plus il est petit, plus la solution est acide." : "Le pH est supérieur à 7. Plus il est grand, plus la solution est basique.");
    sc.maj();
  };
  range.addEventListener("input", maj);
  maj();
}
