/* Animations du chapitre 3 — 4ème — "Organisation de la matière dans l'Univers"
   Une scène par sous-partie (a à e). Outils communs : S4 (animations-common.js).
   Vues de dessus : on regarde depuis le dessus du pôle Nord, tout tourne dans le sens antihoraire. */

/* curseur qui avance tout seul tant que l'élève n'y touche pas */
function ch3Lecture(range, vitesse) {
  const max = Number(range.max);
  const l = { v: Number(range.value), auto: true };
  range.addEventListener("input", () => { l.auto = false; l.v = Number(range.value); });
  l.avance = dt => { if (l.auto && dt > 0) { l.v = (l.v + dt * vitesse) % max; range.value = l.v; } };
  l.repart = () => { l.auto = true; l.v = 0; range.value = 0; };
  return l;
}
// étoiles de fond, toujours les mêmes
const CH3_ETOILES = Array.from({ length: 60 }, (_, i) => [(i * 197.3) % 560, (i * 113.7 + (i % 7) * 31) % 330]);
const ch3Ciel = () => S4.points(CH3_ETOILES, 1.6, S4.C.craie, 0.3);

/* ---------- a. La Terre : rotation et révolution ---------- */
function initEarthMotion(cfg) {
  const { C, T, nb } = S4, readout = S4.$(cfg.readoutId), l = ch3Lecture(S4.$(cfg.timeRangeId), 9);
  let revolution = false;
  const sc = S4.scene(cfg.svgId, {
    h: 330, pose: 0, titre: "La Terre qui tourne sur elle-même, puis autour du Soleil",
    dessin({ t, dt }) {
      l.avance(dt);
      const u = l.v / 100;
      if (dt > 0 && l.auto) texte();
      let s = "";
      if (!revolution) {
        // Soleil très loin à gauche ; l'observateur part de minuit (côté opposé au Soleil)
        const cx = 298, cy = 166, r = 88, a = u * 2 * Math.PI, ox = cx + r * Math.cos(a), oy = cy - r * Math.sin(a), deg = -u * 360;
        for (let i = 0; i < 6; i++) { const y = 61 + i * 42; s += S4.fleche(20, y, 152, y, C.jaune, 2.5); }
        s += T(90, 32, "lumière du Soleil", { c: C.jaune, s: 18 });
        s += S4.terre(cx, cy, r, u * 360);
        s += S4.forme(`M${cx} ${cy - r}A${r} ${r} 0 0 1 ${cx} ${cy + r}Z`, "#08110d", 'opacity="0.62"');
        s += S4.groupe(`translate(${ox} ${oy}) rotate(${deg + 90})`, S4.perso(0, 0, 40, C.orange));
        s += T(cx - 46, cy + r + 34, "jour", { s: 19, c: C.jaune }) + T(cx + 46, cy + r + 34, "nuit", { s: 19 });
        // sens de rotation
        s += S4.trait(`M${cx + 128} ${cy + 46}A136 136 0 0 0 ${cx + 128} ${cy - 46}`, C.gris, 2) + S4.fleche(cx + 129.5, cy - 42, cx + 122, cy - 60, C.gris, 2.5);
        const h = u * 24, hh = Math.floor(h), mm = Math.floor((h - hh) * 60);
        s += T(cx + 194, cy + 10, `${String(hh % 24).padStart(2, "0")} h ${String(mm).padStart(2, "0")}`, { s: 26, c: C.craie });
      } else {
        const cx = 280, cy = 166, r = 128, a = u * 2 * Math.PI, x = cx + r * Math.cos(a), y = cy - r * Math.sin(a);
        s += S4.rond(cx, cy, r, "none", `stroke="${C.gris}" stroke-width="1.5" stroke-dasharray="3 7"`);
        if (u > 0.003) s += S4.trait(`M${cx + r} ${cy}A${r} ${r} 0 ${u > 0.5 ? 1 : 0} 0 ${x} ${y}`, C.orange, 3);
        s += S4.ligne(cx, cy, x, y, C.jaune, 1.5, 'stroke-dasharray="2 6"');
        s += S4.soleil(cx, cy, 25, t) + S4.terre(x, y, 15, l.v * 40);
        s += T(cx + 210, 113, "jour", { s: 18 }) + T(cx + 210, 150, nb(u * 365), { s: 32, c: C.craie }) + T(cx + 210, 174, "sur 365", { s: 18 });
        s += T(76, 160, "150 000 000 km", { s: 17, c: C.jaune }) + T(76, 182, "Terre-Soleil", { s: 16, i: 1 });
      }
      return [ch3Ciel(), s];
    }
  });
  function texte() {
    const u = l.v / 100, h = u * 24;
    const moment = h < 5.5 || h > 18.5 ? "c'est la nuit" : h < 6.5 ? "le Soleil se lève" : h > 17.5 ? "le Soleil se couche" : "il fait jour";
    const s = revolution
      ? `Révolution : la Terre fait le tour du Soleil en ${S4.fort("1 an")}, sur une orbite quasi circulaire.`
      : `Rotation : la Terre fait un tour sur elle-même en ${S4.fort("24 h")}. Pour le personnage, ${S4.fort(moment, "var(--orange)")}.`;
    if (s !== texte.dernier) readout.innerHTML = texte.dernier = s;
  }
  S4.choix([cfg.btnRotationId, cfg.btnRevolutionId], i => { revolution = i === 1; l.repart(); texte(); sc.maj(); });
  S4.$(cfg.timeRangeId).addEventListener("input", () => { texte(); sc.maj(); });
  texte();
}

/* ---------- b. La Lune : révolution, rotation et phases ---------- */
function initMoonPhases(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId), range = S4.$(cfg.angleRangeId), l = ch3Lecture(range, 22);
  const NOMS = ["Nouvelle lune", "Premier croissant", "Premier quartier", "Lune gibbeuse croissante", "Pleine lune", "Lune gibbeuse décroissante", "Dernier quartier", "Dernier croissant"];
  const id = cfg.svgId + "-lune";
  const MERS = [[-18, -20, 15], [12, -26, 11], [24, -4, 10], [-26, 8, 12], [4, 24, 8], [-6, -2, 7]];
  const sc = S4.scene(cfg.svgId, {
    h: 300, pose: 0, titre: "La Lune vue de dessus sur son orbite, et la phase vue depuis la Terre",
    dessin({ dt }) {
      l.avance(dt);
      if (dt > 0 && l.auto) texte();
      const a = l.v * Math.PI / 180, cx = 150, cy = 158, r = 98, x = cx + r * Math.cos(a), y = cy - r * Math.sin(a);
      let s = "";
      // vue de dessus, le Soleil est très loin à droite
      for (let i = 0; i < 4; i++) s += S4.fleche(338, 88 + i * 38, 290, 88 + i * 38, C.jaune, 2.5);
      s += T(314, 70, "Soleil", { c: C.jaune, s: 17 });
      s += T(cx, 28, "vue de dessus", { s: 18, i: 1 });
      s += S4.rond(cx, cy, r, "none", `stroke="${C.gris}" stroke-width="1.5" stroke-dasharray="3 7"`);
      s += S4.terre(cx, cy, 26) + S4.forme(`M${cx} ${cy - 26}A26 26 0 0 0 ${cx} ${cy + 26}Z`, "#08110d", 'opacity="0.55"') + T(cx, cy + 50, "Terre", { s: 16 });
      s += S4.rond(x, y, 16, "#48505a") + S4.forme(`M${x} ${y - 16}A16 16 0 0 1 ${x} ${y + 16}Z`, "#efeadb");
      // repère posé sur la Lune, toujours tourné vers la Terre
      s += S4.rond(x - 16 * Math.cos(a), y + 16 * Math.sin(a), 4.5, C.corail);
      // vue depuis la Terre (hémisphère Nord) : le terminateur est une demi-ellipse
      const vx = 440, vy = 148, R = 62, k = Math.cos(a), croit = Math.sin(a) >= 0;
      const bord = croit ? 1 : 0, sens = k > 0 ? 1 - bord : bord;
      s += T(500, 28, "vue depuis la Terre", { s: 18, i: 1, a: "end" });
      s += `<clipPath id="${id}"><path d="M${vx} ${vy - R}A${R} ${R} 0 0 ${bord} ${vx} ${vy + R}A${Math.max(0.01, Math.abs(k) * R)} ${R} 0 0 ${sens} ${vx} ${vy - R}Z"/></clipPath>`;
      s += S4.rond(vx, vy, R, "#29313a", `stroke="${C.gris}" stroke-width="1"`);
      s += `<g clip-path="url(#${id})">` + S4.rond(vx, vy, R, "#efeadb") + MERS.map(m => S4.rond(vx + m[0], vy + m[1], m[2], "#cfc9b8")).join("") + "</g>";
      s += S4.rond(vx, vy, 4.5, C.corail);
      s += T(vx, 246, NOMS[Math.round(l.v / 45) % 8], { s: 17, c: C.craie, g: 1 });
      return s;
    }
  });
  function texte() {
    const s = `${S4.fort(NOMS[Math.round(l.v / 45) % 8])} : on voit la partie de la Lune qui est éclairée par le Soleil et tournée vers la Terre.<br>Le point ${S4.fort("rouge", "var(--coral)")} posé sur la Lune reste face à la Terre : sa <strong>période de rotation est égale à sa période de révolution</strong> (environ un mois).`;
    if (s !== texte.dernier) readout.innerHTML = texte.dernier = s;
  }
  range.addEventListener("input", () => { texte(); sc.maj(); });
  texte();
}

/* ---------- c. Le Système solaire ---------- */
function initSolarSystem(cfg) {
  const { C, T } = S4, $ = S4.$;
  // r : rayon du grand dessin, p : période en années, i : inclinaison de l'axe
  const PL = [
    { nom: "Mercure", c: "#aaa39b", r: 30, p: 0.24, i: 0, txt: "La planète la plus proche du Soleil, et la plus petite." },
    { nom: "Vénus", c: "#e2c48f", r: 44, p: 0.62, i: 3, txt: "La planète la plus chaude du Système solaire." },
    { nom: "Terre", c: "#5f9bd1", r: 46, p: 1, i: 23, txt: "La seule planète connue où la vie existe." },
    { nom: "Mars", c: "#c66f4b", r: 36, p: 1.9, i: 25, txt: "La « planète rouge », à cause de l'oxyde de fer à sa surface." },
    { nom: "Jupiter", c: "#d9bb98", r: 74, p: 11.9, i: 3, txt: "La plus grosse planète du Système solaire." },
    { nom: "Saturne", c: "#e6d1a4", r: 45, p: 29.5, i: 27, txt: "Célèbre pour ses anneaux, formés de glace et de roches." },
    { nom: "Uranus", c: "#a9d7de", r: 50, p: 84, i: 82, txt: "Elle tourne sur elle-même presque « couchée » sur son orbite." },
    { nom: "Neptune", c: "#6f93d2", r: 50, p: 165, i: 28, txt: "La planète la plus éloignée du Soleil." }
  ];
  const BANDES = { "Jupiter": ["#b98f6c", "#efdcc0", "#b98f6c"], "Saturne": ["#cdb27f", "#f2e4c0", "#cdb27f"], "Vénus": ["#d1ae74", "#edd6a9"], "Neptune": ["#5b7fc0", "#86a6df"], "Uranus": ["#97c9d1"] };
  const RX = [36, 52, 69, 86, 110, 131, 150, 168];
  let n = 0, zoom = 0;
  function globe(p, x, y, r, t, id) {
    let s = "";
    const anneau = (haut) => S4.trait(`M${-r * 1.9} 0A${r * 1.9} ${r * 0.42} 0 0 ${haut ? 1 : 0} ${r * 1.9} 0`, "#cbb68a", r * 0.2);
    if (p.nom === "Saturne") s += anneau(true);
    s += `<clipPath id="${id}"><circle r="${r}"/></clipPath>` + S4.rond(0, 0, r, p.c) + `<g clip-path="url(#${id})">`;
    const b = BANDES[p.nom];
    if (b) b.forEach((c, i) => { const yb = -r * 0.62 + (i + 0.5) * r * 1.24 / b.length; s += S4.rect(-r, yb - r * 0.1, 2 * r, r * 0.2, c, 'opacity="0.8"'); });
    // taches qui défilent : elles montrent la rotation
    const tache = p.nom === "Terre" ? "#7dbb8e" : p.nom === "Jupiter" ? "#c4634a" : "#00000022";
    const T0 = p.nom === "Jupiter" ? [[0, 0.32, 0.24, 0.13]] : p.nom === "Terre" ? [[0, -0.35, 0.42, 0.26], [0.25, 0.3, 0.26, 0.4], [1.1, -0.1, 0.5, 0.34], [1.5, 0.5, 0.3, 0.16]] : b ? [] : [[0, -0.3, 0.2, 0.18], [0.5, 0.25, 0.28, 0.22], [1.1, -0.1, 0.16, 0.14], [1.5, 0.45, 0.2, 0.16]];
    T0.forEach(([u, v, a, h]) => { const q = ((u + t * 0.22) % 2) * 2 - 2; s += `<ellipse cx="${q * r}" cy="${v * r}" rx="${a * r}" ry="${h * r}" fill="${tache}"/>`; });
    s += "</g>";
    if (p.nom === "Saturne") s += anneau(false);
    return S4.groupe(`translate(${x} ${y}) rotate(${p.i})`, s);
  }
  const sc = S4.scene(cfg.svgId, {
    h: 300, pose: 0, titre: "Les huit planètes en orbite autour du Soleil, avec la planète choisie en grand",
    dessin({ t, e }) {
      zoom = e(zoom, 1, 6);
      const cx = 372, cy = 152, p = PL[n];
      let s = "", dev = "";
      PL.forEach((q, i) => {
        const a = 1.1 + i * 2.2 + t * 0.55 / Math.sqrt(q.p), rx = RX[i], ry = rx * 0.62;
        const x = cx + rx * Math.cos(a), y = cy - ry * Math.sin(a), on = i === n;
        s += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${on ? C.orange : C.gris}" stroke-width="${on ? 2.5 : 1}" opacity="${on ? 1 : 0.35}"/>`;
        dev += S4.rond(x, y, on ? 9 : 4 + q.r / 26, q.c, on ? `stroke="${C.craie}" stroke-width="2"` : "");
      });
      s += S4.rond(cx, cy, 14, C.jaune) + dev;
      s += globe(p, 105, 140, p.r * (0.6 + 0.4 * zoom), t, cfg.svgId + "-globe");
      s += T(105, 254, p.nom, { s: 25, c: C.craie, g: 1 });
      s += T(372, 285, "distances et tailles non respectées", { s: 15, i: 1 });
      return [ch3Ciel(), s];
    }
  });
  const prec = $(cfg.prevBtnId), suiv = $(cfg.nextBtnId);
  function rendu() {
    zoom = 0;
    $(cfg.explainId).innerHTML = `${S4.fort(PL[n].nom)}, ${n === 0 ? "1<sup>re</sup>" : n + 1 + "<sup>e</sup>"} planète en partant du Soleil.<br>${PL[n].txt}`;
    $(cfg.stepId).textContent = `${n + 1} / 8`;
    prec.disabled = n === 0; suiv.disabled = n === 7;
    prec.style.opacity = n === 0 ? 0.4 : 1; suiv.style.opacity = n === 7 ? 0.4 : 1;
    sc.maj();
  }
  prec.addEventListener("click", () => { if (n > 0) { n--; rendu(); } });
  suiv.addEventListener("click", () => { if (n < 7) { n++; rendu(); } });
  rendu();
}

/* ---------- d. L'Univers : un zoom arrière en trois échelles ---------- */
function initUniverseScales(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId);
  const TXT = [
    ["Le Système solaire", "Le Soleil et tous les objets qui gravitent autour de lui : planètes, comètes, astéroïdes. Il s'est formé il y a environ 4,6 milliards d'années."],
    ["Notre galaxie, la Voie lactée", "Une galaxie regroupe un très grand nombre d'étoiles, de gaz et de poussières. Le Soleil est l'une des étoiles de la Voie lactée, qui mesure environ 100 000 années-lumière de diamètre."],
    ["L'Univers", "Il est constitué d'un très grand nombre de galaxies, et chacune contient un très grand nombre d'étoiles. La Voie lactée n'est que l'une d'entre elles."]
  ];
  // deux bras spiraux, en coordonnées réduites (rayon 1)
  const bras = (nb, flou) => Array.from({ length: nb }, (_, i) => {
    const u = Math.sqrt((i + 1) / nb), a = u * 5.2 + (i % 2) * Math.PI, k = flou * (0.35 + u);
    return [u * Math.cos(a) + k * (Math.random() - 0.5), u * Math.sin(a) + k * (Math.random() - 0.5)];
  });
  const ETOILES = bras(760, 0.3).concat(Array.from({ length: 260 }, () => { const r = Math.sqrt(Math.random()) * 0.95, a = 6.28 * Math.random(); return [r * Math.cos(a), r * Math.sin(a)]; })), COEUR = Array.from({ length: 90 }, () => { const r = 0.2 * Math.random(), a = 6.28 * Math.random(); return [r * Math.cos(a), r * Math.sin(a)]; });
  const mini = [bras(70, 0.3), bras(60, 0.3)];
  const TEINTES = ["#f2ede1", "#9cc3e6", "#f0c08e", "#c9d8c0"];
  const GAL = [];
  for (let i = 0; i < 400 && GAL.length < 34; i++) {
    const g = { x: 24 + (i * 89.3) % 512, y: 22 + (i * 57.7) % 256, r: 9 + (i * 7) % 14, k: 0.35 + ((i * 31) % 60) / 100, a: (i * 67) % 180, c: TEINTES[i % 4], m: i % 2 };
    const libre = GAL.every(h => Math.hypot(g.x - h.x, g.y - h.y) > g.r + h.r + 14);
    if (libre && Math.hypot((g.x - 280) / 1.6, g.y - 165) > 58 && !(g.x > 490 && g.y < 60)) GAL.push(g);
  }
  const spirale = (pts, r, d, c) => S4.points(pts.map(p => [p[0] * r, p[1] * r]), d, c, 0.85);
  let but = 0, z = 0;
  const FOYER = [[280, 150], [354, 176], [280, 150]]; // point commun avec l'échelle précédente
  const COUCHES = [
    t => S4.soleil(280, 150, 20, t) + [48, 72, 98, 126].map((r, i) => {
      const a = i * 1.9 + t * (0.9 - i * 0.18);
      return S4.rond(280, 150, r, "none", `stroke="${C.gris}" stroke-width="1.3" stroke-dasharray="3 6" opacity="0.7"`) + S4.rond(280 + r * Math.cos(a), 150 - r * Math.sin(a), 5 + (i === 3 ? 5 : i), ["#aaa39b", "#e2c48f", "#5f9bd1", "#d9bb98"][i]);
    }).join(""),
    t => S4.groupe(`translate(280 150) scale(1 0.72) rotate(${-t * 1.5})`, spirale(ETOILES, 172, 2.4, "#cfdcea") + spirale(COEUR, 172, 3.4, "#f3d9a0")) +
      S4.rond(354, 176, 5, C.jaune, `stroke="#18261f" stroke-width="1.5"`) + S4.ligne(359, 180, 420, 232, C.jaune, 1.5) + T(424, 244, "le Soleil", { a: "start", s: 18, c: C.jaune }),
    t => GAL.map(g => S4.groupe(`translate(${g.x} ${g.y}) rotate(${g.a}) scale(1 ${g.k}) rotate(${-t * 4})`, spirale(mini[g.m], g.r, 1.5, g.c) + S4.rond(0, 0, g.r * 0.2, g.c))).join("") +
      S4.groupe(`translate(280 150) scale(1 0.72) rotate(${-t * 4})`, spirale(mini[0], 26, 2, "#cfdcea") + S4.rond(0, 0, 5, "#f3d9a0")) + T(280, 194, "la Voie lactée", { s: 18, c: C.jaune })
  ];
  const sc = S4.scene(cfg.svgId, {
    h: 300, pose: 0, titre: "Zoom arrière : du Système solaire à la Voie lactée, puis à l'Univers",
    dessin({ t, e }) {
      z = e(z, but, 2.6); if (Math.abs(z - but) < 0.004) z = but;
      let s = "";
      COUCHES.forEach((f, k) => {
        const d = z - k; if (Math.abs(d) >= 1) return;
        const ech = Math.pow(14, -d), op = S4.borne(1.35 - Math.abs(d) * 1.35);
        // on arrive en zoomant sur le foyer commun, on repart en rétrécissant vers le foyer suivant
        const F = d <= 0 ? FOYER[k] : [280, 150], G = d <= 0 ? FOYER[k] : FOYER[k + 1], q = d <= 0 ? 1 + d : d;
        const pos = [S4.mix(280, G[0], q), S4.mix(150, G[1], q)];
        s += S4.groupe(`translate(${pos[0]} ${pos[1]}) scale(${ech}) translate(${-F[0]} ${-F[1]})`, f(t), `opacity="${op}"`);
      });
      return s;
    }
  });
  const texte = () => { readout.innerHTML = `${S4.fort(TXT[but][0])}<br>${TXT[but][1]}`; sc.maj(); };
  S4.choix(cfg.buttonIds, i => { but = i; texte(); });
  texte();
}

/* ---------- e. Les unités de distance : le trajet de la lumière ---------- */
function initAstronomicalUnits(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId);
  const terre = (x, y) => S4.terre(x, y, 28) + T(x, y + 62, "Terre", { s: 18 });
  const EX = [
    { km: "400 000 km", unite: "", duree: "un peu plus d'une seconde", s: 1.3,
      but: (x, y) => S4.rond(x, y, 15, "#d8d3c4") + S4.rond(x - 4, y - 4, 3.5, "#bdb7a6") + S4.rond(x + 5, y + 3, 2.8, "#bdb7a6") + T(x, y + 62, "Lune", { s: 18 }),
      txt: `De la Terre à la Lune, le ${S4.fort("kilomètre")} reste une unité pratique.` },
    { km: "150 000 000 km", unite: "1 ua", duree: "environ 8 minutes", s: 3,
      but: (x, y, t) => S4.soleil(x, y, 26, t) + T(x, y + 62, "Soleil", { s: 18 }),
      txt: `La distance Terre-Soleil sert d'unité : c'est ${S4.fort("1 unité astronomique (ua)")}. Elle est bien adaptée aux distances dans le Système solaire.` },
    { km: "95 000 000 000 000 km", unite: "10 al", duree: "10 ans", s: 5,
      but: (x, y) => S4.forme(`M${x} ${y - 24}L${x + 6} ${y - 6}L${x + 24} ${y}L${x + 6} ${y + 6}L${x} ${y + 24}L${x - 6} ${y + 6}L${x - 24} ${y}L${x - 6} ${y - 6}Z`, "#cfe0f5") + T(x, y + 62, "étoile", { s: 18 }),
      txt: `L'${S4.fort("année-lumière (al)")} est la distance parcourue par la lumière en un an. Cette étoile est à 10 al : on la voit telle qu'elle était il y a 10 ans.` }
  ];
  let n = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 290, pose: 1, titre: "Distance entre la Terre et un astre, et durée du trajet de la lumière",
    dessin({ t }) {
      const x = EX[n], xt = 76, xb = 484, y = 150;
      const u = (t % (x.s + 1.2)) / x.s, k = Math.min(1, u);
      let s = S4.ligne(xt, 66, xt, 100, C.gris, 1.5) + S4.ligne(xb, 66, xb, 100, C.gris, 1.5) + S4.fleche(280, 78, xt + 3, 78, C.gris, 2) + S4.fleche(280, 78, xb - 3, 78, C.gris, 2);
      s += x.unite ? T(280, 38, x.unite, { s: 32, c: C.jaune, g: 1 }) + T(280, 66, x.km, { s: 18 }) : T(280, 58, x.km, { s: 30, c: C.jaune, g: 1 });
      // le signal lumineux va de l'astre vers la Terre
      const a = xb - 34, b = xt + 34, px = a + (b - a) * k;
      s += S4.ligne(a, y, b, y, C.gris, 1.3, 'stroke-dasharray="2 7"');
      s += S4.ligne(px, y, Math.min(a, px + 60), y, C.jaune, 4, `opacity="${u > 1 ? S4.borne(1 - (u - 1) * x.s) : 0.9}"`);
      s += terre(xt, y) + x.but(xb, y, t);
      s += T(280, 262, "trajet de la lumière : " + x.duree, { s: 19, c: C.craie });
      return [ch3Ciel(), s];
    }
  });
  const texte = () => { readout.innerHTML = EX[n].txt; sc.relance(); };
  S4.choix(cfg.buttonIds, i => { n = i; texte(); });
  texte();
}
