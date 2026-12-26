/* ================================================================== */
/* Chapitre 15 de 1ère spé : structure des entités organiques           */
/* À charger après animations-common.js, animations-ch16.js (LAB, labT) */
/* et animations-ch1.js (c1scene : scène, commandes, fiche, repos).    */
/*   initCh15Molecule, initCh15Familles, initCh15Nom, initCh15Infrarouge */
/*   appelées avec ({ containerId, deck }) sur un simple <div>          */
/* ================================================================== */
var C15 = { suf: "#c2402a", rac: "#a65a12", pre: "#2a6d9e", sufF: "#f8cfc4", racF: "#fbe0bd", preF: "#c9e2f2", ok: "#2f7d5b", okF: "#cfe6d2" };

/* espaces insécables devant la ponctuation double */
function c15texte(t, b) { return c1texte(t, b).replace(/ ([?:;!])/g, "\u00a0$1"); }

/* ---------- Formules semi-développées en SVG ---------- */
/* « CH3 » : lettres, chiffres en indice. Le centre de la première lettre est posé en x. */
function c15w(t, size) { let w = 0; for (const c of t) w += /\d/.test(c) ? 0.36 : c === "C" ? 0.80 : c === "H" ? 0.86 : c === "O" ? 0.84 : 0.7; return w * size; }
function c15txt(t, size) { return t.replace(/\d+/g, (d) => '<tspan dy="' + c16f(size * 0.2) + '" font-size="' + c16f(size * 0.62) + '">' + d + '</tspan><tspan dy="-' + c16f(size * 0.2) + '">\u200b</tspan>'); }
function c15f(x, y, t, size, o) { o = o || {}; return labT(x - 0.4 * size, y + size * 0.35, c15txt(t, size), { size: size, hand: 1, fill: o.fill, op: o.op }); }
/* molécule : a = [[texte, x, y], …] ; l = [[i, j, ordre], …] ; vib(i) : décalage de l'atome i */
function c15mol(m, X, Y, k, size, o) {
  o = o || {};
  const P = m.a.map((q, i) => { const d = o.vib ? o.vib(i) : [0, 0]; return [X + q[1] * k + d[0], Y + q[2] * k + d[1]]; });
  let s = "";
  if (o.fond) m.g.forEach((g, j) => {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    g.i.forEach((i) => { x0 = Math.min(x0, P[i][0] - size * 0.6); x1 = Math.max(x1, P[i][0] - size * 0.4 + c15w(m.a[i][0], size) + size * 0.2); y0 = Math.min(y0, P[i][1] - size * 0.62); y1 = Math.max(y1, P[i][1] + size * 0.72); });
    s += labR(x0, y0, x1 - x0, y1 - y0, 22, j ? C15.preF : C15.sufF, ' stroke="' + (j ? C15.pre : C15.suf) + '" stroke-width="5"');
  });
  m.l.forEach((l, n) => {
    const a = P[l[0]], b = P[l[1]], hz = Math.abs(a[1] - b[1]) < 0.3 * k, d = b[0] > a[0] ? 1 : -1;
    let x1 = a[0], y1 = a[1], x2 = b[0], y2 = b[1];
    if (hz) {
      const g = d > 0 ? a : b, h = d > 0 ? b : a, t = m.a[d > 0 ? l[0] : l[1]][0];
      x1 = g[0] - 0.4 * size + c15w(t, size) + size * 0.1; x2 = h[0] - 0.5 * size; y1 = g[1]; y2 = h[1];
    } else { const L = Math.hypot(x2 - x1, y2 - y1), r = size * 0.56; const ux = (x2 - x1) / L, uy = (y2 - y1) / L; x1 += ux * r; y1 += uy * r; x2 -= ux * r; y2 -= uy * r; }
    const on = o.actif === n, col = on ? C15.suf : LAB.ink, L = Math.hypot(x2 - x1, y2 - y1) || 1, px = -(y2 - y1) / L, py = (x2 - x1) / L, e = size * 0.1;
    if (l[2] === 2) s += c16line(x1 + px * e, y1 + py * e, x2 + px * e, y2 + py * e, col, on ? 8 : 6) + c16line(x1 - px * e, y1 - py * e, x2 - px * e, y2 - py * e, col, on ? 8 : 6);
    else s += c16line(x1, y1, x2, y2, col, on ? 9 : 6);
  });
  m.a.forEach((q, i) => { s += c15f(P[i][0], P[i][1], q[0], size); });
  return s;
}

/* ------------------------------------------------------------------ */
/* 1a. Une molécule : modèle à tourner, formules, géométrie             */
/* ------------------------------------------------------------------ */
var C15_3D = [
  { n: "Éthanol", brute: "C2H6O", f: { a: [["CH3", 0, 0], ["CH2", 1, 0], ["OH", 2, 0]], l: [[0, 1, 1], [1, 2, 1]] }, c: 1, g: "tétraédrique", an: "109", v: "quatre liaisons simples",
    at: [["C",-0.89,-0.16,-0.01],["C",0.47,0.51,0.01],["O",1.46,-0.39,-0.46],["H",-1.67,0.53,0.34],["H",-1.14,-0.50,-1.02],["H",-0.89,-1.04,0.64],["H",0.74,0.83,1.02],["H",0.47,1.39,-0.65],["H",1.46,-1.16,0.13]], li: [[0,1,1],[1,2,1],[0,3,1],[0,4,1],[0,5,1],[1,6,1],[1,7,1],[2,8,1]] },
  { n: "Propanone", brute: "C3H6O", f: { a: [["CH3", 0, 0], ["C", 1, 0], ["O", 1, -0.66], ["CH3", 1.8, 0]], l: [[0, 1, 1], [1, 2, 2], [1, 3, 1]] }, c: 1, g: "triangulaire plane", an: "120", v: "trois atomes voisins",
    at: [["C",-1.28,-0.17,0],["C",0,0.62,0],["O",0,1.85,0],["C",1.28,-0.17,0],["H",-1.33,-0.79,0.90],["H",-2.14,0.51,0],["H",-1.33,-0.79,-0.90],["H",2.14,0.51,0],["H",1.33,-0.79,0.90],["H",1.33,-0.79,-0.90]], li: [[0,1,1],[1,2,2],[1,3,1],[0,4,1],[0,5,1],[0,6,1],[3,7,1],[3,8,1],[3,9,1]] },
  { n: "Propanal", brute: "C3H6O", f: { a: [["CH3", 0, 0], ["CH2", 1, 0], ["C", 2, 0], ["O", 2, -0.7], ["H", 2.7, 0]], l: [[0, 1, 1], [1, 2, 1], [2, 3, 2], [2, 4, 1]] }, c: 2, g: "triangulaire plane", an: "120", v: "trois atomes voisins",
    at: [["C",-1.12,-0.22,0.14],["C",0.12,0.57,-0.19],["C",1.35,-0.27,0.01],["O",2.31,0.08,0.70],["H",-1.21,-1.11,-0.50],["H",-2.02,0.39,-0.01],["H",-1.11,-0.57,1.18],["H",0.19,1.46,0.45],["H",0.11,0.90,-1.24],["H",1.38,-1.23,-0.53]], li: [[0,1,1],[1,2,1],[2,3,2],[0,4,1],[0,5,1],[0,6,1],[1,7,1],[1,8,1],[2,9,1]] },
  { n: "Acide éthanoïque", brute: "C2H4O2", f: { a: [["CH3", 0, 0], ["C", 1, 0], ["O", 1, -0.66], ["OH", 1.8, 0]], l: [[0, 1, 1], [1, 2, 2], [1, 3, 1]] }, c: 1, g: "triangulaire plane", an: "120", v: "trois atomes voisins",
    at: [["C",-0.96,-0.08,0],["C",0.48,0.30,0],["O",0.93,1.43,0],["O",1.30,-0.77,0],["H",-1.19,-0.66,0.90],["H",-1.57,0.82,0],["H",-1.19,-0.66,-0.90],["H",2.20,-0.38,0]], li: [[0,1,1],[1,2,2],[1,3,1],[0,4,1],[0,5,1],[0,6,1],[3,7,1]] }
];
function initCh15Molecule(cfg) {
  const H = 700, U = cfg.containerId, COL = { C: "#46565f", O: "#d4492f", H: "#ffffff" };
  let k = 0, mod = 0, vu = 0, yaw = 0.5, pitch = 0.35, prise = null, der = 0;
  function scene(now) {
    const m = C15_3D[k], dt = der ? Math.min(60, now - der) : 0; der = now;
    if (!prise) yaw += dt * 0.0004;
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), E = mod ? 108 : 150, X = 590, Y = 320;
    const P = m.at.map((a) => { const x = a[1] * cy + a[3] * sy, z = -a[1] * sy + a[3] * cy, y = -a[2] * cp + z * sp, z2 = a[2] * sp + z * cp, q = 1 + z2 * 0.05; return [X + x * E * q, Y + y * E * q, z2, q]; });
    let s = labRoom(600, H) + labG(X, 606, 1, labShadow(230));
    const R = mod ? { C: 128, O: 115, H: 89 } : { C: 52, O: 48, H: 33 }, L = [];
    m.at.forEach((a, i) => {
      const r = R[a[0]] * P[i][3], c = COL[a[0]];
      L.push([P[i][2], c16dot(P[i][0], P[i][1], r, "url(#" + U + a[0] + ")", null, LAB.ink) + (vu && i === m.c && !mod ? '<circle cx="' + c16f(P[i][0]) + '" cy="' + c16f(P[i][1]) + '" r="' + c16f(r + 13) + '" fill="none" stroke="' + LAB.or + '" stroke-width="8"/>' : "")]);
    });
    if (!mod) m.li.forEach((l) => {
      let a = P[l[0]], b = P[l[1]]; const D = Math.hypot(b[0] - a[0], b[1] - a[1], (b[2] - a[2]) * E), u0 = 0.86 * R[m.at[l[0]][0]] / D, u1 = 0.86 * R[m.at[l[1]][0]] / D, mix = (u) => a.map((v, i) => v + (b[i] - v) * u);
      [a, b] = [mix(u0), mix(1 - u1)];
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, px = -(b[1] - a[1]) / d, py = (b[0] - a[0]) / d;
      let t = "";
      (l[2] === 2 ? [-13, 13] : [0]).forEach((e) => { t += c16line(a[0] + px * e, a[1] + py * e, b[0] + px * e, b[1] + py * e, LAB.ink, 21) + c16line(a[0] + px * e, a[1] + py * e, b[0] + px * e, b[1] + py * e, "#c3d2da", 12); });
      L.push([(a[2] + b[2]) / 2 - 0.01, t]);
    });
    s += "<defs>" + ["C", "O", "H"].map((e) => '<radialGradient id="' + U + e + '" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="' + c1mix(COL[e], "#ffffff", e === "H" ? 0 : 0.45) + '"/><stop offset="0.5" stop-color="' + COL[e] + '"/><stop offset="1" stop-color="' + c1mix(COL[e], "#21343d", 0.35) + '"/></radialGradient>').join("") + "</defs>";
    s += L.sort((a, b) => a[0] - b[0]).map((a) => a[1]).join("");
    [["C", "carbone"], ["H", "hydrogène"], ["O", "oxygène"]].forEach((e, i) => { s += c16dot(60 + i * 250, 660, 17, COL[e[0]], null, LAB.ink) + labT(88 + i * 250, 671, e[1], { size: 30, weight: 700 }); });
    return s + labT(34, 58, m.n, { size: 48, hand: 1 }) + labT(1156, 671, "↔ fais-la tourner", { size: 28, weight: 600, anchor: "end" });
  }
  function fiche() {
    const m = C15_3D[k], q = (y) => labT(256, y, "?", { size: 74, anchor: "middle", hand: 1, fill: LAB.or });
    let b = labT(34, 42, "Formule brute", { size: 28, weight: 700, fill: LAB.soft }) + (vu ? labT(256, 104, c15txt(m.brute, 64), { size: 64, anchor: "middle", hand: 1 }) : q(108));
    b += c16line(34, 134, 478, 134, LAB.paper2, 4) + labT(34, 174, "Formule semi-développée", { size: 28, weight: 700, fill: LAB.soft });
    const n = m.f.a[m.f.a.length - 1][1], kk = m.f.a.length > 4 ? 122 : 132, sz = 46;
    b += vu ? c15mol(m.f, 256 - (n * kk + 34) / 2, m.f.a.some((a) => a[2] < 0) ? 312 : 268, kk, sz) : q(276);
    b += c16line(34, 366, 478, 366, LAB.paper2, 4) + labT(34, 406, "Géométrie autour du C entouré", { size: 28, weight: 700, fill: LAB.soft });
    b += vu ? labT(256, 460, m.g, { size: 44, anchor: "middle", hand: 1, fill: C15.rac }) + labT(256, 504, m.v + ", angles voisins de " + m.an + "°", { size: 23, anchor: "middle", weight: 600 }) : q(480);
    return c1fiche(608, "Les formules", b);
  }
  const S = c1scene(cfg, {
    titre: "Modèle moléculaire à tourner, formule brute, formule semi-développée et géométrie", h: H, hf: 608, deckW: "94%", repos: 25, scene: scene, fiche: fiche,
    ctl: [
      { type: "choix", nom: "Molécule", noms: C15_3D.map((m) => m.n), val: () => k, set: (i) => { k = i; vu = 0; } },
      { type: "choix", nom: "Modèle", noms: ["éclaté", "compact"], val: () => mod, set: (i) => { mod = i; } },
      { type: "btn", nom: "Vérifier", go1: 1, go: () => { vu = 1; }, off: () => vu }
    ],
    texte: () => !vu
      ? c15texte("Compte les atomes, puis écris les deux formules", "Le modèle éclaté montre les liaisons et les angles. Le modèle compact montre la place occupée par la molécule. Vérifie ensuite ta réponse.")
      : k === 2
        ? c15texte("Même formule brute que la propanone, molécule différente", "La formule brute ne suffit pas pour identifier une molécule : elle ne dit pas comment les atomes sont liés.")
        : k === 1
          ? c15texte("La double liaison C=O impose trois directions dans un même plan", "Compare avec le propanal : que remarques-tu sur sa formule brute ?")
          : c15texte("Dans la formule semi-développée, les liaisons avec H ne sont pas dessinées", k ? "Le C du groupe carboxyle a trois voisins : ils sont dans un même plan." : "Le H lié à O se compte aussi : 3 + 2 + 1 = 6 atomes d'hydrogène.")
  });
  if (!S) return;
  S.svg.style.touchAction = "pan-y"; S.svg.style.cursor = "grab";
  S.svg.addEventListener("pointerdown", (e) => { prise = [e.clientX, e.clientY]; S.maj(); try { S.svg.setPointerCapture(e.pointerId); } catch (x) {} });
  S.svg.addEventListener("pointermove", (e) => { if (!prise) return; yaw += (e.clientX - prise[0]) * 0.01; pitch = Math.max(-1.5, Math.min(1.5, pitch + (e.clientY - prise[1]) * 0.01)); prise = [e.clientX, e.clientY]; S.maj(); });
  ["pointerup", "pointercancel"].forEach((n) => S.svg.addEventListener(n, () => { prise = null; }));
}

/* ------------------------------------------------------------------ */
/* 1b. À quelle famille appartient cette molécule ?                     */
/* ------------------------------------------------------------------ */
/* r : familles exactes (0 alcool, 1 aldéhyde, 2 cétone, 3 acide) ; g : atomes de chaque groupe */
var C15_FAM = ["Alcool", "Aldéhyde", "Cétone", "Acide carboxylique"];
var C15_MOL = [
  { n: "éthanol", u: "gel désinfectant", a: [["CH3", 0, 0], ["CH2", 1, 0], ["OH", 2, 0]], l: [[0, 1, 1], [1, 2, 1]], g: [{ i: [2] }], r: [0], t: "Un groupe hydroxyle –OH, sur un C qui n'a que des liaisons simples." },
  { n: "butanone", u: "solvant de peinture", a: [["CH3", 0, 0], ["C", 1, 0], ["O", 1, -0.95], ["CH2", 1.8, 0], ["CH3", 2.8, 0]], l: [[0, 1, 1], [1, 2, 2], [1, 3, 1], [3, 4, 1]], g: [{ i: [1, 2] }], r: [2], t: "Le C du groupe carbonyle est lié à deux atomes de carbone : il est à l'intérieur de la chaîne." },
  { n: "éthanal", u: "arôme de pomme mûre", a: [["CH3", 0, 0], ["C", 1, 0], ["O", 1, -0.95], ["H", 1.75, 0]], l: [[0, 1, 1], [1, 2, 2], [1, 3, 1]], g: [{ i: [1, 2] }], r: [1], t: "Le C du groupe carbonyle porte un atome H : il est en bout de chaîne." },
  { n: "acide éthanoïque", u: "vinaigre", a: [["CH3", 0, 0], ["C", 1, 0], ["O", 1, -0.95], ["OH", 1.75, 0]], l: [[0, 1, 1], [1, 2, 2], [1, 3, 1]], g: [{ i: [1, 2, 3] }], r: [3], t: "C=O et –OH sont portés par le même atome C : ils forment un seul groupe, le groupe carboxyle. Ce n'est pas un alcool." },
  { n: "propan-2-ol", u: "nettoyant pour écran", a: [["CH3", 0, 0], ["CH", 1, 0], ["OH", 1, -0.95], ["CH3", 2, 0]], l: [[0, 1, 1], [1, 2, 1], [1, 3, 1]], g: [{ i: [2] }], r: [0], t: "Le groupe hydroxyle peut être porté par un C à l'intérieur de la chaîne." },
  { n: "méthanal", u: "colle de panneaux de bois", a: [["H", 0, 0], ["C", 0.75, 0], ["O", 0.75, -0.95], ["H", 1.5, 0]], l: [[0, 1, 1], [1, 2, 2], [1, 3, 1]], g: [{ i: [1, 2] }], r: [1], t: "Le C du groupe carbonyle porte au moins un atome H (ici, deux) : c'est le plus petit des aldéhydes." },
  { n: "acide lactique", u: "yaourt", a: [["CH3", 0, 0], ["CH", 1, 0], ["OH", 1, -0.95], ["C", 1.9, 0], ["O", 1.9, -0.95], ["OH", 2.65, 0]], l: [[0, 1, 1], [1, 2, 1], [1, 3, 1], [3, 4, 2], [3, 5, 1]], g: [{ i: [3, 4, 5] }, { i: [2] }], r: [3, 0], t: "Deux groupes, un carboxyle et un hydroxyle : la molécule appartient à deux familles, acide carboxylique et alcool." }
];
function initCh15Familles(cfg) {
  const H = 700;
  let k = 0, rep = -1;
  const juste = C15_MOL.map(() => 0);
  function scene() {
    const m = C15_MOL[k], ok = rep >= 0 && m.r.indexOf(rep) > -1, last = m.a.reduce((a, q) => q[1] > a[1] ? q : a), sz = 92, kk = 246, W = last[1] * kk + c15w(last[0], sz) - 0.4 * sz;
    let s = labRoom(600, H) + labR(60, 60, 1070, 430, 18, "rgba(33,52,61,0.14)") + labR(50, 48, 1070, 430, 18, "#fbfdfe", ' stroke="' + LAB.metal2 + '" stroke-width="6"');
    const hy = m.a.some((q) => q[2] < 0) ? 360 : 290;
    s += c15mol(m, 585 - (W - 0.4 * sz) / 2 + 0, hy, kk, sz, { fond: ok });
    /* flacon étiqueté et compteur */
    s += labG(140, 600, 0.62, labShadow(100) + labP("M-84 -20 V-186 Q-84 -220 -40 -234 V-280 H40 V-234 Q84 -220 84 -186 V-20 Q84 0 64 0 H-64 Q-84 0 -84 -20Z", LAB.bl2, LAB.line, 5) + labR(-30, -304, 60, 34, 6, LAB.or));
    s += labT(218, 556, m.u, { size: 44, hand: 1 }) + labT(218, 596, ok ? m.n : "nom : ?", { size: 32, weight: 600, fill: LAB.ink });
    m.a; C15_MOL.forEach((q, i) => { s += c16dot(1104 - (C15_MOL.length - 1 - i) * 46, 662, i === k ? 17 : 12, juste[i] ? C15.ok : LAB.paper, null, LAB.ink); });
    return s;
  }
  function fiche() {
    const m = C15_MOL[k], ok = rep >= 0 && m.r.indexOf(rep) > -1, R = ok ? m.r : [], co = R.some((r) => r > 0), oh = R.indexOf(0) > -1;
    const bt = (x, y, w, t, on, c) => labR(x, y, w, 58, 12, on ? (c || C15.okF) : "#fff", ' stroke="' + (on ? C15.ok : LAB.metal2) + '" stroke-width="' + (on ? 6 : 4) + '"') + labT(x + w / 2, y + 39, t, { size: 27, anchor: "middle", weight: 700 });
    const lg = (x1, y1, x2, y2, on) => c16arrow(x1, y1, x2, y2, on ? C15.ok : LAB.metal2, on ? 8 : 5, 20);
    let b = bt(96, 14, 320, "Il porte =O ?", ok);
    b += lg(160, 72, 110, 158, oh) + labT(92, 116, "non", { size: 27, anchor: "middle", weight: 700, fill: LAB.soft }) + lg(330, 72, 350, 136, co) + labT(390, 112, "oui", { size: 27, anchor: "middle", weight: 700, fill: LAB.soft });
    b += labT(108, 200, "il porte –OH", { size: 27, anchor: "middle", weight: 700 }) + bt(20, 246, 176, "alcool", oh);
    b += labT(352, 168, "Il porte aussi…", { size: 27, anchor: "middle", weight: 700 });
    [["un –OH", "acide", 3], ["un H", "aldéhyde", 1], ["deux C", "cétone", 2]].forEach((l, i) => { const y = 200 + i * 108, on = R.indexOf(l[2]) > -1; b += labT(232, y + 40, l[0], { size: 27, hand: 1, fill: on ? C15.ok : LAB.ink }) + bt(352, y, 146, l[1], on).replace(/font-size="27"/, 'font-size="25"'); });
    return c1fiche(604, "Pour chaque C lié à O", b);
  }
  c1scene(cfg, {
    titre: "Identifier la famille d'une molécule à partir de sa formule semi-développée", h: H, hf: 604, deckW: "94%", repos: 3, scene: scene, fiche: fiche,
    ctl: [
      { type: "pas", nom: "Flacon", aria: "le numéro du flacon", val: () => (k + 1) + " / " + C15_MOL.length, go: (d) => { k = Math.max(0, Math.min(C15_MOL.length - 1, k + d)); rep = -1; }, lim: () => [k === 0, k === C15_MOL.length - 1] },
      { type: "choix", nom: "Famille", noms: C15_FAM, val: () => rep, set: (i) => { rep = i; if (C15_MOL[k].r.indexOf(i) > -1) juste[k] = 1; } }
    ],
    texte: () => {
      const m = C15_MOL[k];
      if (rep < 0) return c15texte("À quelle famille appartient cette molécule ?", "Cherche d'abord les atomes d'oxygène, puis regarde ce qui est lié au même atome de carbone.");
      if (m.r.indexOf(rep) > -1) return c15texte("Exact : " + m.n, m.t);
      const oh = m.a.some((a) => a[0] === "OH"), co = m.l.some((l) => l[2] === 2);
      return c15texte("Pas tout à fait", rep === 0 ? (oh ? "Il y a bien –OH, mais regarde le C qui le porte : a-t-il une double liaison ?" : "Un alcool possède un groupe –OH : le vois-tu ici ?") : !co ? "Cette famille possède une double liaison C=O : la vois-tu ici ?" : "Il y a bien C=O. Regarde les deux autres voisins de ce C : un H, un groupe –OH, ou seulement des C ?");
    }
  });
}

/* ------------------------------------------------------------------ */
/* 2. Construire et justifier un nom                                    */
/* ------------------------------------------------------------------ */
var C15_RAC = ["", "méthan", "éthan", "propan", "butan", "pentan", "hexan", "heptan", "octan"];
/* fam : 0 alcane, 1 alcool, 2 aldéhyde, 3 cétone, 4 acide ; p et b comptés depuis la gauche ; r : 0 rien, 1 méthyle, 2 éthyle ; sens : 1 gauche → droite, 2 droite → gauche */
function c15nom(fam, n, p, r, b, sens) {
  const N = (x) => sens === 2 ? n + 1 - x : x;
  return { pre: r ? N(b) + "-" + ["", "méthyl", "éthyl"][r] : "", rac: C15_RAC[n], suf: fam === 0 ? "e" : fam === 1 ? (n > 2 ? "-" + N(p) + "-ol" : "ol") : fam === 2 ? "al" : fam === 3 ? "-" + N(p) + "-one" : "oïque", ac: fam === 4 ? "acide " : "" };
}
function c15sens(fam, n, p, r, b) { /* 0 : les deux sens conviennent */
  const f = fam ? p - (n + 1 - p) : 0; if (f) return f < 0 ? 1 : 2;
  const g = r ? b - (n + 1 - b) : 0; return g ? (g < 0 ? 1 : 2) : 0;
}
function initCh15Nom(cfg) {
  const H = 720;
  let fam = 1, n = 4, p = 3, r = 1, b = 2, sens = 0;
  const nmin = () => Math.max(fam === 3 ? 3 : 1, r === 2 ? (fam === 3 ? 6 : 5) : r === 1 ? (fam === 3 ? 4 : 3) : 1);
  const okb = (x) => x >= 2 && x <= n - 1 && Math.min(x - 1, n - x) >= r && !(fam === 3 && x === p);
  function regle() {
    n = Math.max(nmin(), Math.min(8, n));
    if (fam === 0) p = 1;
    else if (fam === 2 || fam === 4) p = p > n / 2 ? n : 1;
    else if (fam === 3) p = Math.max(2, Math.min(n - 1, p));
    else p = Math.max(1, Math.min(n, p));
    if (r && !okb(b)) { let v = -1; for (let x = 2; x < n; x++) if (okb(x) && (v < 0 || Math.abs(x - b) < Math.abs(v - b))) v = x; if (v < 0) { p = 2; for (let x = 2; x < n; x++) if (okb(x)) v = x; } b = v; }
    sens = 0;
  }
  function scene() {
    const sz = 50, ga = (fam === 2 || fam === 4) && p === 1 && n > 0 ? 1 : 0, dr = (fam === 2 || fam === 4) && !ga ? 1 : 0, k = Math.min(166, 980 / (n - 1 + 0.9 * (ga + dr) || 1)), W = (n - 1) * k, X0 = 565 - (W + 0.9 * k * (ga + dr)) / 2 + 0.9 * k * ga, Y = 350;
    const a = [], l = [], bas = {};
    for (let i = 1; i <= n; i++) {
      let h = 4 - (i > 1) - (i < n) - (r && i === b ? 1 : 0) - (fam === 1 && i === p ? 1 : 0) - (fam === 3 && i === p ? 2 : 0) - ((fam === 2 || fam === 4) && i === p ? 3 : 0);
      if (fam === 2 && i === p && n === 1) h = 1;
      if (fam === 4 && i === p && n === 1) h = 1;
      a.push(["C" + (h ? "H" + (h > 1 ? h : "") : ""), (i - 1), 0]);
      if (i > 1) l.push([i - 2, i - 1, 1]);
    }
    if (fam === 1) { a.push(["OH", p - 1, -130 / k]); l.push([p - 1, a.length - 1, 1]); }
    if (fam > 1) { a.push(["O", p - 1, -130 / k]); l.push([p - 1, a.length - 1, 2]); }
    if (ga || dr) { if (n === 1) { a[0][0] = "C"; if (fam === 2) { a.push(["H", 0.75, 0]); l.push([0, a.length - 1, 1]); a.push(["H", -0.75, 0]); l.push([a.length - 1, 0, 1]); } else { a.push(["OH", 0.8, 0]); l.push([0, a.length - 1, 1]); a.push(["H", -0.75, 0]); l.push([a.length - 1, 0, 1]); } } else { a.push([fam === 4 ? (ga ? "HO" : "OH") : "H", p - 1 + (ga ? (fam === 4 ? -0.95 : -0.7) : 0.7), 0]); l.push(ga ? [a.length - 1, p - 1, 1] : [p - 1, a.length - 1, 1]); } }
    if (r) { a.push([r === 1 ? "CH3" : "CH2", b - 1, 130 / k]); l.push([b - 1, a.length - 1, 1]); if (r === 2) { a.push(["CH3", b - 1 + Math.max(1, 130 / k), 130 / k]); l.push([a.length - 2, a.length - 1, 1]); } }
    let s = labRoom(620, H) + labR(24, 30, 1144, 560, 18, "rgba(33,52,61,0.14)") + labR(16, 20, 1144, 560, 18, "#fbfdfe", ' stroke="' + LAB.metal2 + '" stroke-width="6"');
    s += labR(X0 - 46, Y - 40, W + 148, 84, 40, C15.racF);
    if (fam) { const w = fam === 1 ? 108 : 78; s += labR(X0 + (p - 1) * k - 40, Y - 130 - 40, w, 78, 24, C15.sufF); if (ga) { const q = a.find((c) => c[0] === "HO" || c[0] === "H"); if (q && fam === 4) s += labR(X0 + q[1] * k - 32, Y - 38, 104, 80, 24, C15.sufF); } if (dr && fam === 4) s += labR(X0 + W + (n === 1 ? 0.8 : 0.7) * k - 34, Y - 38, 104, 80, 24, C15.sufF); }
    if (r) s += labR(X0 + (b - 1) * k - 38, Y + 130 - 40, r === 1 ? 134 : Math.max(1, 130 / k) * k + 134, 84, 24, C15.preF);
    s += c15mol({ a: a, l: l }, X0, Y, k, sz);
    for (let i = 1; i <= n; i++) if (sens) { const v = sens === 2 ? n + 1 - i : i, on = fam && i === p, x = X0 + (i - 1) * k - 32, y = Y - 60; s += c16dot(x, y, 23, on ? C15.suf : r && i === b ? C15.pre : LAB.paper, null, LAB.ink) + labT(x, y + 11, v, { size: 30, anchor: "middle", weight: 700, fill: on || (r && i === b) ? "#fff" : LAB.ink }); }
    if (sens) s += sens === 1 ? c16arrow(X0 - 20, 80, X0 + Math.max(150, W), 80, LAB.or, 8, 28) : c16arrow(X0 + Math.max(150, W), 80, X0 - 20, 80, LAB.or, 8, 28);
    [["chaîne principale", C15.racF, C15.rac], ["groupe caractéristique", C15.sufF, C15.suf], ["groupe alkyle", C15.preF, C15.pre]].forEach((e, i) => { const x = [40, 400, 840][i]; s += labR(x, 668, 34, 34, 8, e[1], ' stroke="' + e[2] + '" stroke-width="4"') + labT(x + 48, 696, e[0], { size: 29, weight: 700 }); });
    return s;
  }
  function fiche() {
    const q = c15nom(fam, n, p, r, b, sens || 1), bon = c15sens(fam, n, p, r, b), ok = sens && (!bon || bon === sens);
    const L = [["Suffixe : la famille", (q.ac ? "acide … " : "") + (q.suf[0] === "-" ? "" : "-") + q.suf, C15.suf], ["Racine : " + n + " C dans la chaîne", q.rac, C15.rac], ["Préfixe : le groupe alkyle", q.pre ? q.pre + "-" : "aucun", C15.pre]];
    let s = "";
    L.forEach((l, i) => { const y = 40 + i * 116, cache = !sens && (i === 2 ? r : i === 0 && /\d/.test(q.suf)); s += labT(34, y, l[0], { size: 28, weight: 700, fill: LAB.soft }) + labT(34, y + 54, cache ? l[1].replace(/\d/, "?") : l[1], { size: 50, hand: 1, fill: l[2] }) + c16line(34, y + 76, 478, y + 76, LAB.paper2, 4); });
    const nom = [[q.ac, C15.suf], [q.pre, C15.pre], [q.rac, C15.rac], [q.suf, C15.suf]], len = nom.reduce((x, e) => x + e[0].length, 0), z = Math.min(46, 790 / len);
    s += labR(24, 380, 464, 142, 14, !sens ? "#fff" : ok ? C15.okF : "#f6cfc4", ' stroke="' + LAB.ink + '" stroke-width="4"');
    if (!sens) s += labT(256, 440, "Dans quel sens", { size: 36, anchor: "middle", hand: 1 }) + labT(256, 486, "numéroter la chaîne ?", { size: 36, anchor: "middle", hand: 1 });
    else s += '<text x="256" y="446" font-size="' + c16f(z) + '" text-anchor="middle" font-weight="700" font-family="' + CH16.fh + '"' + (ok ? "" : ' text-decoration="line-through"') + ">" + nom.map((e) => '<tspan fill="' + e[1] + '">' + e[0].replace(/ $/, "\u00a0") + "</tspan>").join("") + "</text>" + labT(256, 500, ok ? "nom correct" : "numéro trop grand", { size: 30, anchor: "middle", weight: 700, fill: ok ? "#1f5a41" : "#7a1f0f" });
    return c1fiche(622, "Trois morceaux", s);
  }
  c1scene(cfg, {
    titre: "Construire le nom d'une molécule : suffixe, racine, préfixe et numérotation", h: H, hf: 622, deckW: "83%", repos: 2, scene: scene, fiche: fiche,
    ctl: [
      { type: "choix", nom: "Famille", noms: ["Alcane", "Alcool", "Aldéhyde", "Cétone", "Acide"], val: () => fam, set: (i) => { fam = i; regle(); } },
      { type: "choix", nom: "Groupe alkyle", noms: ["aucun", "méthyle", "éthyle"], val: () => r, set: (i) => { r = i; regle(); } },
      { type: "pas", nom: "Chaîne", aria: "le nombre de carbones de la chaîne principale", val: () => n + " C", go: (d) => { n += d; regle(); }, lim: () => [n <= nmin(), n >= 8] },
      { type: "pas", nom: "Déplacer le groupe", aria: "la position du groupe caractéristique", val: () => "◂ ▸", go: (d) => { p = fam === 2 || fam === 4 ? (d > 0 ? n : 1) : p + d; regle(); }, lim: () => fam === 3 ? [p <= 2, p >= n - 1] : [p <= 1, p >= n], vu: () => fam > 0 },
      { type: "pas", nom: "Déplacer l'alkyle", aria: "la position du groupe alkyle", val: () => "◂ ▸", go: (d) => { let x = b + d; while (x > 1 && x < n && !okb(x)) x += d; if (okb(x)) b = x; sens = 0; }, lim: () => { let g = 1, h = 1; for (let x = 2; x < n; x++) if (okb(x)) { if (x < b) g = 0; if (x > b) h = 0; } return [g, h]; }, vu: () => r > 0 },
      { type: "choix", nom: "Numéroter", noms: ["gauche → droite", "droite → gauche"], val: () => sens - 1, set: (i) => { sens = i + 1; } }
    ],
    texte: () => {
      const bon = c15sens(fam, n, p, r, b);
      if (!sens) return c15texte("Écris le nom, puis choisis un sens de numérotation", "Commence par la fin du nom : famille, puis nombre de C de la chaîne principale, puis groupe alkyle.");
      if (bon && bon !== sens) return c15texte("Mauvais sens", fam && p !== n + 1 - p ? "L'atome de carbone fonctionnel doit avoir le plus petit numéro possible. Recommence depuis l'autre bout." : "Le groupe caractéristique a le même numéro dans les deux sens, ou il n'y en a pas : c'est le groupe alkyle qui doit avoir le plus petit numéro.");
      return c15texte(!bon ? "Les deux sens donnent le même nom" : "Bon sens de numérotation", fam === 2 || fam === 4 ? "Le C fonctionnel est toujours en bout de chaîne : il porte le numéro 1, qu'on n'écrit pas dans le nom." : fam === 1 && n < 3 ? "Avec un ou deux C, la position du groupe –OH n'a pas besoin d'être précisée." : fam ? "Le C fonctionnel porte le plus petit numéro possible. Ce numéro s'écrit juste avant la terminaison." : "Un alcane n'a pas de groupe caractéristique : on donne le plus petit numéro au groupe alkyle.");
    }
  });
}

/* ------------------------------------------------------------------ */
/* 3. La spectroscopie infrarouge                                       */
/* ------------------------------------------------------------------ */
/* bandes : [σ, absorbance, largeur, 1 si gaussienne]. Spectres simplifiés, reconstruits à partir des positions connues des bandes. */
var C15_SP = {
  ethanol: [[3340, 0.95, 125, 1], [2974, 0.55, 14], [2928, 0.30, 14], [2885, 0.30, 16], [1450, 0.14, 25], [1381, 0.22, 16], [1274, 0.10, 20], [1090, 0.50, 14], [1050, 1.05, 14], [881, 0.38, 12]],
  propanone: [[3005, 0.07, 14], [2925, 0.05, 20], [1715, 1.25, 11], [1430, 0.24, 22], [1363, 0.62, 11], [1222, 0.72, 11], [1092, 0.10, 14], [902, 0.05, 12]],
  acide: [[3060, 0.60, 185, 1], [2680, 0.36, 160, 1], [1714, 1.30, 24], [1413, 0.42, 22], [1294, 0.66, 28], [1014, 0.13, 14], [935, 0.33, 30]],
  butanoique: [[3040, 0.55, 190, 1], [2670, 0.34, 160, 1], [2968, 0.32, 14], [2880, 0.16, 14], [1711, 1.30, 20], [1415, 0.34, 22], [1285, 0.42, 26], [1220, 0.36, 22], [935, 0.28, 32]],
  melange: [[3350, 0.62, 120, 1], [2972, 0.50, 13], [2932, 0.18, 14], [2885, 0.18, 14], [1715, 0.72, 11], [1467, 0.20, 16], [1375, 0.40, 14], [1222, 0.30, 12], [1161, 0.36, 12], [1129, 0.40, 12], [952, 0.50, 11], [817, 0.18, 10]]
};
function c15T(B, s) { let A = 0.03; B.forEach((b) => { const u = (s - b[0]) / b[2]; A += b[1] * (b[3] ? Math.exp(-u * u) : 1 / (1 + u * u)); }); return 100 * Math.pow(10, -A); }
var C15_BANDES = [
  { n: "O–H", d: "alcool", a: 3200, b: 3400, t: "forte et large", c: "#4b91c3" }, { n: "O–H", d: "acide", a: 2600, b: 3200, t: "forte, très large", c: "#8a6bb8" },
  { n: "C=O", d: "", a: 1700, b: 1760, t: "forte et fine", c: "#d4492f" }
];
var C15_ECH = [
  { n: "Éthanol", s: "ethanol", m: C15_3D[0].f, v: { 0: 1 }, vm: C15_3D[0].f, id: [0], c: "un groupe hydroxyle : alcool" },
  { n: "Propanone", s: "propanone", id: [2], m: C15_3D[1].f, v: { 2: 1 }, c: "un groupe carbonyle" },
  { n: "Acide éthanoïque", s: "acide", id: [1, 2], m: C15_3D[3].f, v: { 1: 2, 2: 1 }, c: "un groupe carboxyle" },
  { n: "Inconnu X", s: "butanoique", id: [1, 2], c: "un groupe carboxyle" },
  { n: "Inconnu Y", s: "melange", id: [0, 2], c: "–OH d'alcool et C=O" }
];
/* pour montrer la vibration, H est écrit à part */
C15_ECH[0].m = { a: [["CH3", 0, 0], ["CH2", 1, 0], ["O", 2, 0], ["H", 2.75, 0]], l: [[0, 1, 1], [1, 2, 1], [2, 3, 1]] }; C15_ECH[0].v = { 0: 2 };
C15_ECH[2].m = { a: [["CH3", 0, 0], ["C", 1, 0], ["O", 1, -0.85], ["O", 1.8, 0], ["H", 2.55, 0]], l: [[0, 1, 1], [1, 2, 2], [1, 3, 1], [3, 4, 1]] }; C15_ECH[2].v = { 1: 3, 2: 1 };
C15_ECH[1].m = { a: [["CH3", 0, 0], ["C", 1, 0], ["O", 1, -0.85], ["CH3", 1.8, 0]], l: [[0, 1, 1], [1, 2, 2], [1, 3, 1]] }; C15_ECH[1].v = { 2: 1 };
function initCh15Infrarouge(cfg) {
  const H = 760, U = cfg.containerId, X0 = 112, X1 = 1150, Y0 = 40, Y1 = 452;
  let k = 0, sig = 2200, id = 0, av = 2200;
  const X = (s) => X0 + (4000 - s) / 3400 * (X1 - X0), Y = (t) => Y1 - t / 100 * (Y1 - Y0);
  const courbe = {};
  C15_ECH.forEach((e) => { let d = ""; for (let s = 4000; s >= 600; s -= 6) d += (d ? "L" : "M") + c16f(X(s)) + " " + c16f(Y(c15T(C15_SP[e.s], s))); courbe[e.s] = d; });
  const dans = () => C15_BANDES.findIndex((b, i) => C15_ECH[k].id.indexOf(i) > -1 && sig >= b.a && sig <= b.b);
  function scene(now) {
    const e = C15_ECH[k], B = C15_SP[e.s];
    av += (sig - av) * 0.3; if (Math.abs(av - sig) < 2) av = sig;
    let s = labR(0, 0, 1780, H, 26, LAB.wall) + labR(X0, Y0, X1 - X0, Y1 - Y0, 0, "#fff");
    s += labR(X(1600), Y0, X1 - X(1600), Y1 - Y0, 0, "#e4eaed") + labT((X(1600) + X1) / 2, Y1 - 16, "non exploitée", { size: 25, anchor: "middle", weight: 600, fill: LAB.soft });
    if (id) e.id.forEach((i) => { const b = C15_BANDES[i], w = X(b.a) - X(b.b); s += labR(X(b.b), Y0, w, Y1 - Y0, 0, b.c, ' opacity="0.28"') + labT(X(b.b) + w / 2, Y0 - 10, b.n, { size: 30, anchor: "middle", weight: 700, fill: c1mix(b.c, "#21343d", 0.35) }); });
    [0, 20, 40, 60, 80, 100].forEach((t) => { s += c16line(X0, Y(t), X1, Y(t), "#d3dde2", 2) + labT(X0 - 14, Y(t) + 9, t, { size: 26, anchor: "end", weight: 600 }); });
    for (let g = 4000; g >= 1000; g -= 500) s += c16line(X(g), Y1, X(g), Y1 + 10, LAB.ink, 4) + labT(X(g), Y1 + 38, c1nb(g, 0), { size: 26, anchor: "middle", weight: 600 });
    s += labP(courbe[e.s], null, LAB.ink, 5) + labP("M" + X0 + " " + Y0 + " V" + Y1 + " H" + X1, null, LAB.ink, 5) + labT(X0 + 14, Y0 - 10, c1i("T") + " (%)", { size: 32, hand: 1 }) + labT(X1, Y1 + 76, c1i("σ") + " (cm⁻¹)", { size: 32, hand: 1, anchor: "end" });
    const t = c15T(B, av);
    s += c16line(X(av), Y0, X(av), Y1, LAB.or, 6) + c16dot(X(av), Y(t), 13, LAB.or, null, LAB.ink) + c16arrow(X(av), Y1 + 100, X(av), Y1 + 10, LAB.or, 7, 24);
    /* la molécule et sa liaison qui vibre */
    const d = dans(), amp = d > -1 ? 16 * (1 - c15T(B, sig) / 100) : 0, w = Math.sin(now / 55) * amp;
    s += labR(28, 566, 1134, 172, 16, "#fbfdfe", ' stroke="' + LAB.metal2 + '" stroke-width="5"');
    if (e.m) {
      const L = d > -1 ? e.v[d] : -1, l = L > -1 ? e.m.l[L] : null, a = l && e.m.a[l[0]], b = l && e.m.a[l[1]], vx = l ? b[1] - a[1] : 0, vy = l ? b[2] - a[2] : 0, n = Math.hypot(vx, vy) || 1;
      s += c15mol(e.m, 90, e.m.a.some((q) => q[2] < 0) ? 698 : 660, 116, 48, { actif: L, vib: (i) => l && i === l[1] ? [vx / n * w, vy / n * w] : l && i === l[0] ? [-vx / n * w * 0.35, -vy / n * w * 0.35] : [0, 0] });
      s += d > -1 ? labT(556, 640, "La liaison " + C15_BANDES[d].n + " vibre :", { size: 38, hand: 1, fill: C15.suf }) + labT(556, 688, "le rayonnement est absorbé.", { size: 30, weight: 600 }) : labT(556, 640, "Rayonnement " + (sig < 1600 ? "de la zone grise" : c15T(B, sig) > 75 ? "presque pas absorbé" : "absorbé par d'autres liaisons"), { size: 33, hand: 1 }) + labT(556, 688, sig < 1600 ? "trop de bandes : on ne l'utilise pas." : c15T(B, sig) > 75 ? "déplace le curseur vers une bande." : "ici, surtout des liaisons C–H ou un bord de bande.", { size: 27, weight: 600 });
    } else s += labG(120, 728, 0.5, labShadow(100) + labP("M-84 -20 V-186 Q-84 -220 -40 -234 V-280 H40 V-234 Q84 -220 84 -186 V-20 Q84 0 64 0 H-64 Q-84 0 -84 -20Z", LAB.bl2, LAB.line, 6) + labT(0, -80, k === 3 ? "X" : "Y", { size: 90, anchor: "middle", hand: 1 })) + labT(220, 640, id ? e.c : "Quels groupes caractéristiques ?", { size: 42, hand: 1, fill: id ? C15.suf : LAB.ink }) + labT(220, 690, id ? (k === 3 ? "O–H très large et C=O fine : les deux bandes d'un acide carboxylique." : "La bande O–H est celle d'un alcool : ce n'est pas un acide.") : "Repère les bandes au-dessus de 1 600 cm⁻¹, puis utilise la table.", { size: 27, weight: 600 });
    return s;
  }
  function fiche() {
    const e = C15_ECH[k], t = c15T(C15_SP[e.s], sig), d = dans();
    let b = labT(34, 52, c1i("σ") + " = " + c1nb(sig, 0) + " cm⁻¹", { size: 46, hand: 1 }) + labT(34, 104, c1i("T") + " = " + c1nb(t, 0) + " %", { size: 46, hand: 1, fill: C15.rac }) + labT(478, 104, "λ = " + c1nb(1e4 / sig, 1) + " µm", { size: 32, hand: 1, anchor: "end", fill: LAB.soft }) + c16line(34, 130, 478, 130, LAB.paper2, 4);
    b += labT(34, 170, "Table de référence", { size: 28, weight: 700, fill: LAB.soft });
    C15_BANDES.forEach((q, i) => {
      const y = 190 + i * 118, on = i === d || (id && e.id.indexOf(i) > -1);
      b += labR(20, y, 472, 106, 12, on ? c1mix(q.c, "#ffffff", 0.68) : "#fff", ' stroke="' + (on ? q.c : LAB.metal2) + '" stroke-width="' + (on ? 7 : 3) + '"') + labT(38, y + 44, q.n, { size: 40, hand: 1 }) + labT(38, y + 84, q.d, { size: 26, weight: 600 }) + labT(476, y + 44, c1nb(q.a, 0) + " à " + c1nb(q.b, 0), { size: 34, hand: 1, anchor: "end" }) + labT(476, y + 84, q.t, { size: 26, weight: 600, anchor: "end" });
    });
    return c1fiche(640, "Lecture du spectre", b);
  }
  const S = c1scene(cfg, {
    titre: "Spectre infrarouge : bandes d'absorption et vibration des liaisons", h: H, hf: 640, deckW: "80%", repos: 12, scene: scene, fiche: fiche,
    ctl: [
      { type: "choix", nom: "Échantillon", noms: C15_ECH.map((e) => e.n), val: () => k, set: (i) => { k = i; id = 0; } },
      { type: "pas", nom: "Nombre d'ondes", aria: "le nombre d'ondes", val: () => c1nb(sig, 0), go: (d) => { sig = Math.max(600, Math.min(4000, sig + 50 * d)); }, lim: () => [sig <= 600, sig >= 4000] },
      { type: "btn", nom: "Identifier les bandes", go1: 1, go: () => { id = 1; }, off: () => id }
    ],
    texte: () => {
      if (!id) return c15texte("Clique sur une bande du spectre", "Le curseur orange choisit le nombre d'ondes du rayonnement envoyé. Une bande d'absorption pointe vers le bas : plus le rayonnement est absorbé, plus T est faible. Compare sa position et sa largeur à la table.");
      return [c15texte("Une bande O–H large entre 3 200 et 3 400 cm⁻¹", "Pas de bande C=O : la molécule possède un groupe hydroxyle, c'est un alcool."),
        c15texte("Une bande C=O fine, pas de bande O–H", "La molécule possède un groupe carbonyle. Aldéhyde ou cétone ? Cette table ne permet pas de le dire."),
        c15texte("Deux bandes : O–H très large et C=O", "Ensemble, elles révèlent un groupe carboxyle : c'est un acide carboxylique. Les bandes C–H, vers 2 900 cm⁻¹, sont noyées dans la bande O–H."),
        c15texte("X est un acide carboxylique", "Le spectre donne le groupe caractéristique, pas la longueur de la chaîne carbonée : il faut une autre information pour nommer X."),
        c15texte("Y n'est pas un acide carboxylique", "Sa bande O–H est entre 3 200 et 3 400 cm⁻¹. Y est un mélange de propan-2-ol et de propanone, mais une molécule qui porte les deux groupes, séparés, conviendrait aussi.")][k];
    }
  });
  if (!S) return;
  S.svg.style.cursor = "crosshair";
  S.svg.addEventListener("click", (e) => {
    const M = S.svg.getScreenCTM(); if (!M) return;
    const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(M.inverse());
    if (q.x < X0 || q.x > X1 || q.y > Y1 + 110) return;
    sig = Math.max(600, Math.min(4000, Math.round((4000 - (q.x - X0) / (X1 - X0) * 3400) / 10) * 10)); S.maj();
  });
}
