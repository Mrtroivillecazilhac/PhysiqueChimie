/* ================================================================== */
/* Chapitre 14 de 1ère spé : étude énergétique                         */
/* À charger après animations-common.js, animations-ch16.js (LAB…)     */
/* et animations-ch1.js (c1scene : scène, commandes, fiche, repos).    */
/*   initCh14Ec, initCh14Travail, initCh14Poids, initCh14Theoreme,     */
/*   initCh14Chemins, initCh14Ep, initCh14Em, initCh14Conserve,        */
/*   initCh14Varie : appelées avec ({ containerId, deck }) sur un <div> */
/* ================================================================== */
var CH14_VERSION = 2;
var C14 = { g: 9.81, c: "#d4492f", p: "#3178b4", m: "#2f8463", f: "#b4500f", ciel: "#d8e7ee", ciel2: "#eaf3f7", herbe: "#a9cf9b", herbe2: "#86b57a", neige: "#ffffff", neige2: "#dfeaf0" };

function c14E(i, size, o) { return c16s(c1i("E"), i, size); }
/* largeurs des lettres dans LMRoman ; la flèche couvre la lettre */
var C14_LARG = { v: 0.53, F: 0.65, P: 0.68, R: 0.74, f: 0.31, A: 0.75, B: 0.71 };
function c14vec(x, y, a, b, o) {
  o = o || {};
  const size = o.size || 46, col = o.fill || LAB.ink; let w = 0;
  for (const l of a) w += (C14_LARG[l] || 0.6) * size;
  const x0 = o.anchor === "start" ? x : x - w / 2, m = size * (a === "f" ? 0.14 : 0.04), ya = y - size * (a === "v" ? 0.62 : 0.86);
  return c16t(x0, y, a, { size: size, fill: col }) + c16arrow(x0 - m, ya, x0 + w + m * 2, ya, col, Math.max(2, size * 0.07), size * 0.26);
}
/* même chose dans le texte ; la flèche de f déborde, la lettre est trop étroite */
function c14vh(x) { return x === "f" ? c16vh(x).replace("left:0.04em", "left:-0.12em").replace("right:0.14em", "right:0.02em").replace("right:0;top:0", "right:-0.12em;top:0") : c16vh(x); }
/* décor extérieur : ciel, nuages, sol à y = ys */
function c14dehors(h, ys, sol, bord) {
  const nu = (x, y, k) => labG(x, y, k, labP("M-80 20 Q-104 20 -104 -4 Q-100 -30 -70 -28 Q-56 -62 -14 -54 Q18 -76 48 -46 Q92 -50 92 -12 Q94 20 66 20Z", "#fff", null, 0, ' opacity="0.85"'));
  return labR(0, 0, 1780, h, 26, C14.ciel) + nu(330, 100, 0.8) + nu(900, 74, 0.6) + labP("M0 " + ys + " H1780 V" + (h - 26) + " Q1780 " + h + " 1754 " + h + " H26 Q0 " + h + " 0 " + (h - 26) + "Z", sol) + labR(0, ys, 1780, 9, 0, bord);
}
/* axe vertical Oz gradué ; Y(z) donne l'ordonnée à l'écran */
function c14axe(x, yb, yt, Y, grad, o) {
  o = o || {};
  let s = c16arrow(x, yb, x, yt, LAB.ink, 5, 22) + labT(x + 22, yt + 24, c1i("z") + " (m)", { size: 36, hand: 1 });
  grad.forEach((v) => { s += c16line(x - 11, Y(v), x + 11, Y(v), LAB.ink, 4) + labT(x - 20, Y(v) + (v ? 11 : -6), c1nb(v, o.d || 0), { size: 32, anchor: "end", weight: 600 }); });
  return s;
}
/* jauge horizontale d'un travail, centrée sur 0 */
function c14jauge(y, W, max) {
  const x0 = 256, w = 216 * Math.max(-1, Math.min(1, W / max)), col = W > 0 ? C14.m : C14.c;
  return labR(34, y, 444, 40, 8, LAB.paper2) + (Math.abs(w) > 1 ? labR(w < 0 ? x0 + w : x0, y, Math.abs(w), 40, 4, col) : "") + c16line(x0, y - 9, x0, y + 49, LAB.ink, 5) + labT(256, y + 84, "0", { size: 28, anchor: "middle", weight: 600 }) + labT(478, y + 84, "gagne", { size: 26, anchor: "end", fill: LAB.soft }) + labT(34, y + 84, "perd", { size: 26, fill: LAB.soft });
}
function c14badge(y, txt, ton) {
  return labR(34, y, 444, 76, 12, ton > 0 ? "#cfe6d2" : ton < 0 ? "#f6cfc4" : "#e6e9ea", ' stroke="' + LAB.ink + '" stroke-width="4"') + labT(256, y + 51, txt, { size: 40, anchor: "middle", hand: 1 });
}
/* graphique E(t) : courbes tracées jusqu'à l'instant t */
function c14graphe(o) {
  const x0 = 78, y0 = o.y + o.h, X = (t) => x0 + 384 * t / o.T, Y = (e) => y0 - (o.h - 46) * e / o.E;
  let s = "";
  o.f.forEach((q) => {
    let d = "", d2 = "";
    const n = o.n || 90;
    for (let i = 0; i <= n; i++) { const t = o.T * i / n, p = c16f(X(t)) + " " + c16f(Y(q.v(t))); d2 += (d2 ? " L" : "M") + p; if (t <= o.t) d += (d ? " L" : "M") + p; }
    if (d) d += " L" + c16f(X(o.t)) + " " + c16f(Y(q.v(o.t)));
    s += labP(d2, null, q.col, 3, ' opacity="0.22"') + (d ? labP(d, null, q.col, 7) : "") + c16dot(X(o.t), Y(q.v(o.t)), 11, q.col);
  });
  s += c16arrow(x0, y0, 484, y0, LAB.ink, 5, 18) + c16arrow(x0, y0, x0, o.y - 4, LAB.ink, 5, 18) + labT(x0 + 18, o.y + 16, c1i("E") + " (" + o.u + ")", { size: 30, hand: 1 }) + labT(480, y0 + 40, c1i("t") + " (s)", { size: 30, anchor: "end", hand: 1 }) + labT(x0 - 12, y0 + 34, "0", { size: 28, anchor: "end", weight: 600 });
  return s;
}
function c14lignes(y, L, pas) {
  return L.map((l, i) => labT(34, y + i * (pas || 56), l[0], { size: 42, hand: 1, fill: l[2] }) + labT(478, y + i * (pas || 56), l[1], { size: 40, anchor: "end", weight: 700, fill: l[2] })).join("");
}
function c14eh(i) { return "<em>E</em><sub>" + i + "</sub>"; }
function c14W(v) { return "W<sub>A→B</sub>(" + c16vh(v) + ")"; }

/* ------------------------------------------------------------------ */
/* 1a. Énergie cinétique : la masse compte une fois, la vitesse deux   */
/* ------------------------------------------------------------------ */
function initCh14Ec(cfg) {
  const H = 640, YS = 500;
  let m = 1, v = 1, vv = 1, pos = 0, der = 0;
  function scene(now) {
    const dt = Math.min(60, now - der); der = now;
    vv += (v - vv) * 0.12; if (Math.abs(vv - v) < 0.01) vv = v;
    pos += vv * dt * 0.26;
    let s = c14dehors(H, YS - 60, C14.herbe, C14.herbe2);
    for (let i = 0; i < 6; i++) { const x = 1500 - ((pos * 0.55 + i * 290) % 1740); s += labG(x, YS - 58, 1, labR(-9, -84, 18, 88, 4, "#a9764a") + labP("M0 -230 Q66 -196 58 -128 Q52 -74 0 -74 Q-52 -74 -58 -128 Q-66 -196 0 -230Z", C14.herbe2)); }
    s += labR(0, YS - 30, 1780, 116, 0, "#7d8f98") + labR(0, YS - 30, 1780, 6, 0, "#fff");
    for (let i = 0; i < 9; i++) { const x = 1700 - ((pos + i * 215) % 1935); s += labR(x, YS + 40, 104, 12, 3, "#fff"); }
    /* voiture, chargée de caisses */
    const roue = (x) => labG(x, 0, 1, c16dot(0, 0, 40, LAB.ink) + c16dot(0, 0, 20, LAB.metal) + '<g transform="rotate(' + c16f(pos * 1.4 % 360) + ')">' + c16line(-18, 0, 18, 0, LAB.ink, 5) + c16line(0, -18, 0, 18, LAB.ink, 5) + "</g>");
    let a = '<ellipse cx="0" cy="40" rx="225" ry="13" fill="#21343d" opacity="0.28"/>';
    for (let i = 0; i < m - 1; i++) a += labR(-116 + i * 112, -262, 100, 76, 6, LAB.or2, ' stroke="' + LAB.edge + '" stroke-width="5"') + c16line(-116 + i * 112, -224, -16 + i * 112, -224, LAB.edge, 4) + labT(-66 + i * 112, -234, "", {});
    if (m > 1) a += labR(-134, -186, 246, 10, 4, LAB.ink);
    a += labP("M-216 -6 V-66 Q-216 -92 -186 -96 L-146 -102 L-104 -166 Q-96 -178 -80 -178 H52 Q68 -178 78 -168 L134 -104 L186 -92 Q214 -86 214 -60 V-6 Q214 6 200 6 H-202 Q-216 6 -216 -6Z", LAB.bl) + labP("M-122 -104 L-88 -156 H-16 V-104Z M4 -104 V-156 H48 Q56 -156 62 -150 L104 -104Z", "#eaf3f7") + c16dot(196, -58, 12, "#ffe9a8") + labR(-216, -34, 430, 10, 0, "rgba(33,52,61,0.18)") + roue(-122) + roue(122);
    s += labG(500, YS + 6, 1, a);
    s += c16arrow(500, YS - 88, 500 + 130 + 130 * vv, YS - 88, C14.f, 11, 34) + c14vec(500 + 158 + 130 * vv, YS - 74, "v", "", { size: 60, fill: C14.f });
    return s;
  }
  function fiche() {
    const c = 41, w = 3 * v * c, M = 1000 * m, V = 10 * v;
    let b = "";
    for (let k = 0; k < m; k++) for (let i = 0; i < v; i++) for (let j = 0; j < v; j++) b += labR(34 + k * (v * c + 18) + i * c, 170 - (j + 1) * c, c - 5, c - 5, 5, k ? LAB.or : LAB.or2, ' stroke="' + LAB.edge + '" stroke-width="3"');
    b += labT(34, 216, "1 brique = 50 kJ", { size: 28, fill: LAB.soft, weight: 600 }) + labT(478, 216, m + " × " + v + "² = " + m * v * v, { size: 34, anchor: "end", weight: 700 });
    b += c16line(34, 244, 478, 244, LAB.paper2, 4) + labT(34, 300, c14E("c", 42) + " = ½ × " + c1i("m") + " × " + c1i("v") + "²", { size: 42, hand: 1 }) + labT(34, 356, "= ½ × " + c1nb(M) + " × " + V + "²", { size: 40, hand: 1 }) + labT(34, 430, "= " + c1nb(0.5 * M * V * V / 1000) + " kJ", { size: 62, hand: 1, fill: C14.c });
    return c1fiche(540, "Énergie cinétique", b);
  }
  c1scene(cfg, {
    titre: "Énergie cinétique d'une voiture selon sa masse et sa vitesse", h: H, hf: 540, deckW: "97%", repos: 25, scene: scene, fiche: fiche,
    ctl: [
      { type: "pas", nom: "Masse", aria: "la masse", val: () => c1nb(1000 * m) + " kg", go: (d) => { m = Math.max(1, Math.min(3, m + d)); }, lim: () => [m <= 1, m >= 3] },
      { type: "pas", nom: "Vitesse", aria: "la vitesse", val: () => 10 * v + " m·s⁻¹", go: (d) => { v = Math.max(1, Math.min(3, v + d)); }, lim: () => [v <= 1, v >= 3] }
    ],
    texte: () => m === 1 && v === 1 ? c1texte("Quel changement augmente le plus l'énergie cinétique ?", "Prévois le nombre de briques d'énergie si on double la masse, puis si on double la vitesse, puis vérifie.")
      : v === 1 ? c1texte("Masse × " + m + " : énergie × " + m, "L'énergie cinétique est proportionnelle à la masse. Reviens à 1 000 kg et change maintenant la vitesse.")
      : m === 1 ? c1texte("Vitesse × " + v + " : énergie × " + v * v, "L'énergie cinétique est proportionnelle au carré de la vitesse : les briques forment un carré de côté " + v + ".")
      : c1texte("Masse × " + m + " et vitesse × " + v + " : énergie × " + m * v * v, "Il y a " + m + " carrés de " + v + " × " + v + " briques.")
  });
}

/* ------------------------------------------------------------------ */
/* 1b. Travail d'une force constante : seule compte la part de F        */
/*     portée par le déplacement                                        */
/* ------------------------------------------------------------------ */
function initCh14Travail(cfg) {
  const H = 640, YB = 520, XA = 250, XB = 900, F = 50, AB = 4, L = 215;
  let al = 30, va = 30, t0 = null;
  const cosd = (d) => Math.cos(d * Math.PI / 180), fin = () => { const w = F * AB * cosd(al); return Math.abs(w) < 0.5 ? 0 : w; };
  const av = (now) => { if (t0 === null) t0 = now; return c16ease(((now - t0) / 1000 - 0.5) / 3.2); };
  function scene(now) {
    va += (al - va) * 0.25; if (Math.abs(va - al) < 0.3) va = al;
    const x = XA + (XB - XA) * av(now), y = YB - 92, tx = x + L * cosd(va), ty = y - L * Math.sin(va * Math.PI / 180), W = cosd(va), col = W > 0.01 ? C14.m : C14.c;
    let s = labRoom(YB + 22, H);
    /* rail et repères */
    s += labR(60, YB - 6, 1080, 14, 6, LAB.metal2);
    [[XA, "A"], [XB, "B"]].forEach((q) => { s += c16line(q[0], YB - 20, q[0], YB + 26, LAB.ink, 5) + labT(q[0], YB + 104, q[1], { size: 48, anchor: "middle", hand: 1 }); });
    s += c16arrow(XA, YB + 52, XB, YB + 52, C14.p, 9, 30) + c14vec((XA + XB) / 2, YB + 106, "AB", "", { fill: "#1f5a8c", size: 46 });
    /* chariot */
    s += labG(x, YB - 8, 1, c16dot(-52, -16, 18, LAB.ink) + c16dot(52, -16, 18, LAB.ink) + c16dot(-52, -16, 7, LAB.metal) + c16dot(52, -16, 7, LAB.metal) + labR(-92, -62, 184, 36, 8, LAB.or, ' stroke="' + LAB.edge + '" stroke-width="4"') + labR(-60, -112, 120, 52, 6, LAB.paper, ' stroke="' + LAB.line + '" stroke-width="4"'));
    /* angle, projection, force */
    s += c16line(x - 235, y, x + 235, y, LAB.soft, 3, "4 12", 0.7);
    if (va > 4) s += labP("M" + c16f(x + 74) + " " + c16f(y) + " A74 74 0 0 0 " + c16f(x + 74 * cosd(va)) + " " + c16f(y - 74 * Math.sin(va * Math.PI / 180)), null, LAB.ink, 4) + labT(x + 104 * cosd(va / 2), y - 104 * Math.sin(va * Math.PI / 360) + 14, "α", { size: 42, anchor: "middle", hand: 1 });
    if (Math.abs(W) > 0.03 && Math.abs(Math.sin(va * Math.PI / 180)) > 0.03) s += c16line(tx, ty, tx, y, col, 4, "8 8") + c16line(x, y, tx, y, col, 20, null, 0.45);
    s += c16arrow(x, y, tx, ty, C14.f, 11, 34) + c16dot(x, y, 10, LAB.ink) + c14vec(tx + (va > 100 ? -34 : 34), ty - 8, "F", "", { fill: C14.f, size: 56 });
    return s;
  }
  function fiche(now) {
    const w = fin(), k = av(now);
    let b = labT(34, 58, "W = " + c1i("F") + " × " + c1i("AB") + " × cos α", { size: 40, hand: 1 }) + labT(34, 112, "= " + F + " × 4,0 × cos " + al + "°", { size: 38, hand: 1 }) + labT(34, 186, "= " + (w > 0 ? "+" : "") + c1nb(w) + " J", { size: 58, hand: 1, fill: w > 0 ? C14.m : w < 0 ? C14.c : LAB.ink });
    b += labT(34, 244, "énergie échangée depuis A", { size: 27, fill: LAB.soft, weight: 600 }) + c14jauge(270, w * k, 200) + c14badge(384, w > 0 ? "travail moteur" : w < 0 ? "travail résistant" : "travail nul", w);
    return c1fiche(576, "Travail de la force", b);
  }
  c1scene(cfg, {
    titre: "Travail d'une force selon l'angle avec le déplacement", h: H, hf: 576, deckW: "97%", repos: 6, relance: () => { t0 = null; }, scene: scene, fiche: fiche,
    ctl: [
      { type: "pas", nom: "Angle α", aria: "l'angle", val: () => al + "°", go: (d) => { al = Math.max(0, Math.min(180, al + 30 * d)); t0 = null; }, lim: () => [al <= 0, al >= 180] },
      { type: "btn", nom: "▶ Aller de A à B", go1: 1, go: () => { t0 = null; } }
    ],
    texte: () => al < 90 ? c1texte("La force aide le mouvement", "La partie de " + c14vh("F") + " portée par le déplacement (bande verte) est dans le sens de " + c14vh("AB") + ". " + (al ? "Plus α est grand, plus elle est petite." : "Ici α = 0° : toute la force agit dans le sens du mouvement."))
      : al === 90 ? c1texte("Force perpendiculaire au déplacement : travail nul", "cos 90° = 0 : cette force ne donne ni ne prend d'énergie au système. C'est le cas du poids ou de la réaction normale sur une route horizontale.")
      : c1texte("La force s'oppose au mouvement", "La partie de " + c14vh("F") + " portée par le déplacement est dans le sens contraire de " + c14vh("AB") + " : la force prend de l'énergie au système. Le chariot avance grâce à son élan ou à d'autres forces.")
  });
}

/* ------------------------------------------------------------------ */
/* 1c. Travail du poids et d'une force de frottement                    */
/* ------------------------------------------------------------------ */
function initCh14Poids(cfg) {
  const H = 640, YS = 556, PX = 118, M = 20, D = 3, f = 60, LF = 5;
  let k = 0, t0 = null;
  const av = (now) => { if (t0 === null) t0 = now; return c16ease(((now - t0) / 1000 - 0.6) / 3); };
  const Wf = () => k === 2 ? -f * LF : (k ? -1 : 1) * M * C14.g * D;
  const caisse = (x, y) => labG(x, y, 1, labR(-62, -96, 124, 96, 6, LAB.or2, ' stroke="' + LAB.edge + '" stroke-width="6"') + labP("M-62 -96 L62 0 M62 -96 L-62 0", null, LAB.edge, 5));
  function scene(now) {
    const p = av(now);
    let s = c14dehors(H, YS, "#e3cfa9", "#c9ad78");
    if (k < 2) {
      const z = k ? D * p : D * (1 - p), Y = (q) => YS - q * PX, x = 620, y = Y(z), hA = k ? 0 : D, hB = k ? D : 0;
      /* grue */
      s += labR(846, 58, 34, YS - 58, 0, "#f3c343");
      for (let i = 0; i < 9; i++) s += c16line(848, YS - 6 - i * 54, 878, YS - 52 - i * 54, LAB.ink, 4);
      s += labR(560, 44, 420, 26, 4, "#f3c343", ' stroke="' + LAB.ink + '" stroke-width="4"') + labR(918, 70, 58, 62, 4, LAB.soft) + labR(806, YS - 18, 114, 20, 4, LAB.soft);
      s += c16line(x, 70, x, y - 130, LAB.ink, 5) + labP("M" + x + " " + c16f(y - 132) + " L" + (x - 54) + " " + c16f(y - 98) + " M" + x + " " + c16f(y - 132) + " L" + (x + 54) + " " + c16f(y - 98), null, LAB.ink, 4);
      s += c14axe(210, YS, 40, Y, [0, 1, 2, 3]);
      [[hA, "A"], [hB, "B"]].forEach((q) => { s += c16line(222, Y(q[0]), 540, Y(q[0]), LAB.soft, 3, "8 10") + labT(250, Y(q[0]) - 16, q[1], { size: 46, hand: 1 }); });
      s += caisse(x, y) + c16arrow(430, Y(hA), 430, Y(hB), C14.p, 9, 30) + c14vec(388, Y(1.5) + 16, "AB", "", { fill: "#1f5a8c", size: 44 });
      s += c16arrow(x, y - 48, x, y + 72, C14.f, 11, 34) + c16dot(x, y - 48, 10, LAB.ink) + c14vec(x + 46, y + 62, "P", "", { fill: C14.f, size: 54 });
    } else {
      const XA = 260, XB = 960, x = XA + (XB - XA) * p;
      s += labP("M" + (x - 330) + " " + (YS - 4) + " H" + c16f(x - 66), null, "#b98d5c", 8, ' opacity="0.45"');
      s += c16line(XA, YS - 14, XA, YS + 20, LAB.ink, 5) + c16line(XB, YS - 14, XB, YS + 20, LAB.ink, 5) + labT(XA, YS + 66, "A", { size: 46, anchor: "middle", hand: 1 }) + labT(XB, YS + 66, "B", { size: 46, anchor: "middle", hand: 1 });
      s += c16arrow(XA, 330, XB, 330, C14.p, 9, 30) + c14vec((XA + XB) / 2, 300, "AB", "", { fill: "#1f5a8c", size: 46 }) + labT((XA + XB) / 2, 386, "5,0 m", { size: 36, anchor: "middle", weight: 600, fill: "#1f5a8c" });
      s += caisse(x, YS) + c16arrow(x, YS - 48, x - 160, YS - 48, C14.f, 11, 34) + c16dot(x, YS - 48, 10, LAB.ink) + c14vec(x - 136, YS - 72, "f", "", { fill: C14.f, size: 56 });
    }
    if (k < 2) s += labT(1150, H - 22, "caisse : 20 kg", { size: 32, weight: 600, anchor: "end" });
    return s;
  }
  function fiche(now) {
    const W = Wf(), p = av(now);
    let b = k < 2 ? labT(34, 56, "W = " + c1i("m") + " × " + c1i("g") + " × (" + c16s(c1i("z"), "A", 37) + " − " + c16s(c1i("z"), "B", 37) + ")", { size: 37, hand: 1 }) + labT(34, 110, "= 20 × 9,81 × (" + (k ? "0 − 3,0" : "3,0 − 0") + ")", { size: 36, hand: 1 })
      : labT(34, 56, "W = −" + c1i("f") + " × " + c1i("AB"), { size: 42, hand: 1 }) + labT(34, 110, "= −60 × 5,0", { size: 40, hand: 1 });
    b += labT(34, 184, "= " + (W > 0 ? "+" : "") + c1nb(k < 2 ? Math.round(W / 10) * 10 : W) + " J", { size: 58, hand: 1, fill: W > 0 ? C14.m : C14.c }) + labT(34, 242, "énergie échangée depuis A", { size: 27, fill: LAB.soft, weight: 600 }) + c14jauge(268, W * p, 620) + c14badge(382, W > 0 ? "travail moteur" : "travail résistant", W);
    return c1fiche(574, k < 2 ? "Travail du poids" : "Travail des frottements", b);
  }
  c1scene(cfg, {
    titre: "Travail du poids à la descente et à la montée, travail des frottements", h: H, hf: 574, deckW: "97%", repos: 6, relance: () => { t0 = null; }, scene: scene, fiche: fiche,
    ctl: [{ type: "choix", noms: ["Poids : descente", "Poids : montée", "Frottements"], val: () => k, set: (i) => { k = i; t0 = null; } }, { type: "btn", nom: "▶ Rejouer", go1: 1, go: () => { t0 = null; } }],
    texte: () => [c1texte("À la descente, le poids fournit de l'énergie", "z<sub>A</sub> est supérieur à z<sub>B</sub> : le travail du poids est positif. Que devient-il si la grue remonte la caisse ?"),
      c1texte("À la montée, le poids prend la même quantité d'énergie", "z<sub>A</sub> est inférieur à z<sub>B</sub> : le travail est négatif. Seule l'altitude compte, pas la masse du câble ni la durée."),
      c1texte("Les frottements s'opposent toujours au déplacement", "Ici α = 180° et cos α = −1. Sur cette ligne droite, le travail est d'autant plus grand en valeur absolue que le trajet est long.")][k]
  });
}

/* ------------------------------------------------------------------ */
/* 1d. Théorème de l'énergie cinétique : la luge, étape par étape       */
/* ------------------------------------------------------------------ */
function c14luge(x, y, rot) {
  return '<g transform="translate(' + c16f(x) + " " + c16f(y) + ") rotate(" + c16f(rot) + ')">' + labP("M-78 -8 H60 Q92 -10 92 -36", null, "#8a5a33", 9) + c16line(-50, -10, -50, -32, "#8a5a33", 7) + c16line(34, -10, 34, -32, "#8a5a33", 7) + labR(-80, -42, 140, 13, 4, LAB.or) +
    labP("M-34 -42 Q-50 -96 -22 -108 Q8 -112 14 -70 L56 -56 L62 -40 L2 -42Z", LAB.bl) + labP("M-2 -94 L34 -70", null, "#2f6d9b", 12) + c16dot(-10, -128, 24, "#f2c9a4") + labP("M-35 -130 Q-34 -160 -8 -158 Q16 -156 15 -132Z", C14.c) + c16dot(-10, -160, 9, "#fff") + "</g>";
}
var C14_LUGE = { m: 40, h: 5, AB: 20, f: 40 };
function c14pente(H) {
  const A = [150, 212], B = [1000, 432];
  return { A: A, B: B, a: Math.atan2(B[1] - A[1], B[0] - A[0]) * 180 / Math.PI, P: (u) => [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u],
    s: c14dehors(H, H - 60, C14.neige2, C14.neige2) + labP("M0 212 H150 L1000 432 H1780 V" + (H - 26) + " Q1780 " + H + " 1754 " + H + " H26 Q0 " + H + " 0 " + (H - 26) + "Z", C14.neige) + labP("M0 212 H150 L1000 432 H1780", null, "#a9c6d6", 7) +
      [[60, 212, 0.8], [1120, 432, 1]].map((q) => labG(q[0], q[1], q[2], labR(-8, -26, 16, 30, 2, "#8a5a33") + labP("M0 -190 L46 -110 H24 L62 -58 H30 L70 -14 H-70 L-30 -58 H-62 L-24 -110 H-46Z", "#5f9472"))).join("") };
}
function initCh14Theoreme(cfg) {
  const H = 640, G = c14pente(H), g = C14.g, L = C14_LUGE, WP = L.m * g * L.h, WF = -L.f * L.AB, EB = WP + WF, vB = Math.sqrt(2 * EB / L.m), T = 2 * L.AB / vB;
  let e = 0, t0 = null, S = null;
  const u = (now) => { if (e < 4) return e ? 0.4 : 0; if (t0 === null) t0 = now; const t = Math.min(T, 1.6 * Math.max(0, (now - t0) / 1000 - 0.5)); return (t / T) * (t / T); };
  function scene(now) {
    const q = u(now), p = G.P(q), ca = Math.cos(G.a * Math.PI / 180), sa = Math.sin(G.a * Math.PI / 180), mx = p[0] + 58 * sa, my = p[1] - 58 * ca;
    let s = G.s;
    s += c16line(150, 212, 150, 432, LAB.soft, 3, "8 10") + c16line(150, 432, 1000, 432, LAB.soft, 3, "8 10") + labT(172, 380, "5,0 m", { size: 36, weight: 700, fill: "#1f5a8c" }) + labT(640, 398, "20 m", { size: 36, weight: 700, fill: "#1f5a8c" });
    s += labT(150, 262, "A", { size: 48, anchor: "end", hand: 1 }) + labT(1000, 490, "B", { size: 48, anchor: "middle", hand: 1 }) + labT(40, H - 30, "luge et passager : 40 kg ; frottements : 40 N", { size: 32, weight: 600 });
    s += c14luge(p[0], p[1], G.a);
    if (e > 0 && e < 4) {
      s += c16arrow(mx, my, mx, my + 170, C14.f, e === 1 ? 13 : 8, 32) + c14vec(mx + 44, my + 168, "P", "", { fill: C14.f, size: 50 });
      if (e > 1) s += c16arrow(mx, my, mx + 165 * sa, my - 165 * ca, LAB.ink, e === 2 ? 13 : 8, 32) + c14vec(mx + 165 * sa + 40, my - 150 * ca, "R", "", { size: 50 });
      if (e > 2) s += c16arrow(mx, my, mx - 130 * ca, my - 130 * sa, C14.c, 13, 32) + c14vec(mx - 118 * ca, my - 130 * sa - 26, "f", "", { fill: C14.c, size: 54 });
      s += c16dot(mx, my, 10, LAB.ink);
    }
    return s;
  }
  function fiche(now) {
    const q = u(now), sg = (v) => (v > 0 ? "+" : "") + c1nb(v) + " J", l = (y, vec, val, on, col) => c14vec(48, y, vec, "", { size: 44, anchor: "start", fill: on ? col : LAB.soft }) + labT(34, y, "", {}) + labT(478, y, on ? sg(val) : "?", { size: 42, anchor: "end", weight: 700, fill: on ? col : LAB.soft });
    let b = labT(34, 48, "travail, de A à B", { size: 28, weight: 600, fill: LAB.soft }) + l(110, "P", Math.round(WP), e > 0, C14.f) + l(176, "R", 0, e > 1, LAB.ink) + l(242, "f", WF, e > 2, C14.c) + c16line(34, 268, 478, 268, LAB.ink, 4);
    b += labT(34, 322, "Δ" + c14E("c", 44), { size: 44, hand: 1 }) + labT(478, 322, e > 3 ? sg(Math.round(EB)) : "?", { size: 44, anchor: "end", weight: 700, fill: e > 3 ? C14.m : LAB.soft });
    b += c16line(34, 350, 478, 350, LAB.paper2, 4) + labT(34, 402, e > 3 ? "vitesse atteinte" : "vitesse en A", { size: 28, weight: 600, fill: LAB.soft }) + labT(34, 464, c1i("v") + " = " + c1nb(e > 3 ? vB * Math.sqrt(q) : 0, 1) + " m·s⁻¹", { size: 54, hand: 1, fill: C14.f });
    return c1fiche(568, "Bilan des travaux", b);
  }
  S = c1scene(cfg, {
    titre: "Théorème de l'énergie cinétique appliqué à une luge", h: H, hf: 568, deckW: "97%", repos: 8, relance: () => { t0 = null; }, scene: scene, fiche: fiche,
    ctl: [{ type: "btn", nom: "◀ Précédent", go: () => { e = Math.max(0, e - 1); t0 = null; }, off: () => e === 0 }, { type: "btn", nom: "Suivant ▶", go1: 1, go: () => { e = Math.min(4, e + 1); t0 = null; }, off: () => e === 4 }, { type: "btn", nom: "↺ Rejouer la descente", go: () => { t0 = null; }, off: () => e < 4 }],
    texte: () => [
      c1texte("Quelle sera la vitesse de la luge en B ?", "Elle part de A sans vitesse. On cherche les forces qui s'exercent sur elle, puis le travail de chacune."),
      c1texte("1. Le poids : travail moteur", "La luge descend de 5,0 m : 40 × 9,81 × 5,0 = +1 962 J. La longueur de la pente n'intervient pas."),
      c1texte("2. La réaction normale : travail nul", "Elle est perpendiculaire à la piste, donc au déplacement : α = 90°."),
      c1texte("3. Les frottements : travail résistant", "Ils s'opposent au mouvement sur toute la longueur : −40 × 20 = −800 J."),
      c1texte("4. Le théorème : ΔE<sub>c</sub> = 1 962 + 0 − 800 = 1 162 J", "E<sub>c</sub>(A) = 0, donc ½ × 40 × v<sub>B</sub>² = 1 162 et v<sub>B</sub> = 7,6 m·s⁻¹. Aucun calcul de durée n'a été nécessaire.")][e]
  });
}

/* ------------------------------------------------------------------ */
/* 2a. Trois toboggans : le travail du poids ne dépend pas du chemin    */
/* ------------------------------------------------------------------ */
function initCh14Chemins(cfg) {
  const H = 680, A = [230, 130], B = [1010, 520], ZH = 10, PX = (B[1] - A[1]) / ZH, M = 50, f = 40, g = C14.g, COL = ["#ee8434", "#4b91c3", "#7a5ba6"];
  const D = ["M230 130 L1010 520", "M230 130 C330 150 330 380 450 390 C560 398 560 250 680 262 C800 276 820 520 1010 520", "M230 130 C420 150 560 210 600 330 C632 430 560 500 480 480 C396 458 410 350 500 340 C650 326 720 520 1010 520"];
  const ns = document.createElementNS("http://www.w3.org/2000/svg", "path"), T = D.map((d) => {
    ns.setAttribute("d", d);
    const tot = ns.getTotalLength(), pt = [], n = 240;
    for (let i = 0; i <= n; i++) { const p = ns.getPointAtLength(tot * i / n); pt.push([p.x, p.y]); }
    const l = Math.round(tot / PX); let t = 0; const tm = [0];
    for (let i = 1; i <= n; i++) { const s = l * i / n, z = (pt[i][1] - A[1]) / PX, v = Math.sqrt(Math.max(2, 2 * g * z - 2 * f * s / M)); t += (l / n) / v; tm.push(t); }
    return { pt: pt, tm: tm, l: l, fin: t };
  });
  let k = 0, t0 = null, vus = [], S = null;
  function idx(now) {
    if (t0 === null) t0 = now;
    const t = Math.max(0, (now - t0) / 1000 - 0.5) * 1.15, q = T[k];
    if (t >= q.fin) { if (vus.indexOf(k) < 0) { vus.push(k); if (S) S.maj(); } return 240; }
    let i = 0; while (i < 239 && q.tm[i + 1] < t) i++;
    return i;
  }
  function scene(now) {
    const i = idx(now);
    let s = labR(0, 0, 1780, H, 26, C14.ciel) + labP("M0 560 H1780 V" + (H - 26) + " Q1780 " + H + " 1754 " + H + " H26 Q0 " + H + " 0 " + (H - 26) + "Z", "#f1dfb8") + labP("M820 560 H1180 V612 Q1180 636 1156 636 H844 Q820 636 820 612Z", "#7fc1e3", LAB.line, 5);
    /* tour */
    s += c16line(140, 560, 160, 130, "#b98d5c", 12) + c16line(228, 560, 214, 130, "#b98d5c", 12);
    for (let j = 0; j < 7; j++) s += c16line(143 + j * 2, 510 - j * 56, 226 - j * 2, 510 - j * 56, "#b98d5c", 7);
    s += labR(120, 130, 124, 16, 4, "#8a5a33");
    [0, 1, 2].filter((j) => j !== k).concat(k).forEach((j) => { s += labP(D[j], null, COL[j], j === k ? 24 : 12, j === k ? "" : ' opacity="0.3"'); if (j === k) s += labP(D[j], null, "#fff", 7, ' opacity="0.55"'); });
    s += c16line(1080, 130, 1080, 520, LAB.ink, 4) + c16arrow(1080, 325, 1080, 130, LAB.ink, 4, 20) + c16arrow(1080, 325, 1080, 520, LAB.ink, 4, 20) + labT(1064, 236, "10 m", { size: 36, weight: 700, anchor: "end" });
    s += labT(146, 108, "A", { size: 48, anchor: "middle", hand: 1 }) + labT(1010, 596, "B", { size: 48, anchor: "middle", hand: 1 });
    const p = T[k].pt[i], n = T[k].pt[Math.min(240, i + 2)], o = T[k].pt[Math.max(0, i - 2)], a = Math.atan2(n[1] - o[1], n[0] - o[0]) * 180 / Math.PI;
    s += '<g transform="translate(' + c16f(p[0]) + " " + c16f(p[1]) + ") rotate(" + c16f(a) + ')">' + '<ellipse cx="0" cy="-20" rx="46" ry="16" fill="#f3c343" stroke="' + LAB.ink + '" stroke-width="4"/>' + labP("M-22 -26 Q-24 -62 -4 -64 Q14 -62 12 -30Z", C14.c) + c16dot(-4, -80, 18, "#f2c9a4") + "</g>";
    return s;
  }
  function fiche(now) {
    const i = idx(now), l = T[k].l * i / 240, z = (T[k].pt[i][1] - A[1]) / PX;
    let b = labT(34, 46, "de A jusqu'à la position actuelle", { size: 26, weight: 600, fill: LAB.soft }) + c14vec(48, 108, "P", "", { size: 44, anchor: "start", fill: C14.f }) + labT(478, 108, (z > 0.05 ? "+" : "") + c1nb(M * g * z) + " J", { size: 42, anchor: "end", weight: 700, fill: C14.f }) + c14vec(48, 174, "f", "", { size: 46, anchor: "start", fill: C14.c }) + labT(478, 174, (l > 0.05 ? "−" : "") + c1nb(f * l) + " J", { size: 42, anchor: "end", weight: 700, fill: C14.c }) + c16line(34, 206, 478, 206, LAB.ink, 4);
    b += labT(34, 256, "bilan en B", { size: 28, weight: 600, fill: LAB.soft }) + labT(226, 256, "W(", { size: 32, hand: 1 }) + c14vec(287, 256, "P", "", { size: 32 }) + labT(306, 256, ")", { size: 32, hand: 1 }) + labT(398, 256, "W(", { size: 32, hand: 1 }) + c14vec(455, 256, "f", "", { size: 34 }) + labT(470, 256, ")", { size: 32, hand: 1 });
    T.forEach((q, j) => { const y = 316 + j * 62, on = vus.indexOf(j) >= 0; b += labR(34, y - 34, 18, 40, 4, COL[j]) + labT(64, y, q.l + " m", { size: 36, weight: 700 }) + labT(316, y, on ? "+4 905 J" : "…", { size: 34, anchor: "end", fill: C14.f, weight: 700 }) + labT(478, y, on ? "−" + c1nb(f * q.l) + " J" : "…", { size: 34, anchor: "end", fill: C14.c, weight: 700 }); });
    return c1fiche(560, "Bilan des travaux", b);
  }
  S = c1scene(cfg, {
    titre: "Travail du poids et des frottements sur trois toboggans", h: H, hf: 560, deckW: "92%", repos: 9, relance: () => { t0 = null; }, scene: scene, fiche: fiche,
    ctl: [{ type: "choix", noms: ["Direct", "Bosse", "Boucle"], val: () => k, set: (i) => { k = i; t0 = null; } }, { type: "btn", nom: "▶ Rejouer", go1: 1, go: () => { t0 = null; } }],
    texte: () => vus.length < 3
      ? c1texte("Même départ, même arrivée, trois chemins", "Une personne de 50 kg descend avec des frottements de valeur constante, 40 N. Essaie les trois toboggans : quel travail change, quel travail reste le même ?")
      : c1texte("Le poids est conservatif, les frottements ne le sont pas", "Le travail du poids est le même sur les trois trajets : il ne dépend que des altitudes de A et de B. Celui des frottements dépend de la longueur du trajet.")
  });
}

/* ------------------------------------------------------------------ */
/* 2b. Énergie potentielle de pesanteur : altitude et origine           */
/* ------------------------------------------------------------------ */
function initCh14Ep(cfg) {
  const H = 660, YS = 580, PX = 196, M = 2, TAB = 0.8, g = C14.g;
  let z = 1.6, vz = 1.6, o = 0, vo = 0;
  const val = (q) => { const e = M * g * q; return Math.abs(e) < 0.05 ? 0 : e; };
  function scene() {
    vz += (z - vz) * 0.2; if (Math.abs(vz - z) < 0.004) vz = z;
    const or = o * TAB; vo += (or - vo) * 0.2; if (Math.abs(vo - or) < 0.004) vo = or;
    const Y = (q) => YS - q * PX, y = Y(vz), y0 = Y(vo);
    let s = labR(0, 0, 1780, H, 26, LAB.wall) + labP("M0 " + YS + " H1780 V" + (H - 26) + " Q1780 " + H + " 1754 " + H + " H26 Q0 " + H + " 0 " + (H - 26) + "Z", LAB.top) + labR(0, YS, 1780, 9, 0, LAB.edge);
    /* fenêtre */
    s += labR(900, 90, 230, 210, 8, C14.ciel2, ' stroke="#fff" stroke-width="16"') + c16line(1015, 90, 1015, 300, "#fff", 9) + c16line(900, 195, 1130, 195, "#fff", 9);
    /* table */
    s += labR(700, Y(TAB), 400, 20, 5, "#b98d5c") + labR(730, Y(TAB) + 20, 20, TAB * PX - 20, 0, "#a27845") + labR(1050, Y(TAB) + 20, 20, TAB * PX - 20, 0, "#a27845") + labT(900, YS - 60, "table : 0,80 m", { size: 30, anchor: "middle", weight: 600 });
    /* origine choisie */
    s += labR(40, y0 - 4, 1110, 8, 0, C14.m) + labR(40, y0 - 50, 160, 46, 8, C14.m) + labT(120, y0 - 17, "z = 0", { size: 32, anchor: "middle", weight: 700, fill: "#fff" });
    /* axe */
    s += c16arrow(330, Y(-0.12), 330, 40, LAB.ink, 5, 22) + labT(352, 66, c1i("z") + " (m)", { size: 36, hand: 1 });
    for (let i = 0; i <= 6; i++) { const h = i * 0.4; s += c16line(319, Y(h), 341, Y(h), LAB.ink, 4) + labT(306, Y(h) + 11 - (Math.abs(h - vo) < 0.05 ? 26 : 0), c1nb(h - o * TAB, 1), { size: 30, anchor: "end", weight: 600, fill: Math.abs(h - or) < 0.01 ? C14.m : LAB.ink }); }
    /* pot de fleurs sur une planche suspendue */
    s += c16line(480, 0, 480, y - 0, LAB.soft, 5) + c16line(640, 0, 640, y, LAB.soft, 5) + labR(456, y, 208, 14, 4, "#8a5a33");
    s += labG(560, y, 1, labP("M-44 -70 H44 L32 0 H-32Z", LAB.or) + labR(-50, -82, 100, 20, 5, LAB.edge) + labP("M0 -82 Q-6 -118 -34 -126 M0 -82 Q4 -124 32 -136 M0 -82 V-132", null, C14.herbe2, 8) + c16dot(-36, -128, 14, C14.c) + c16dot(34, -138, 14, "#f3c343") + c16dot(0, -142, 15, C14.c) + labT(0, -26, "2,0 kg", { size: 25, anchor: "middle", weight: 700 }));
    const dz = z - or;
    if (Math.abs(vz - vo) > 0.06) s += c16arrow(420, y0, 420, y, C14.p, 8, 26) + labT(402, (y0 + y) / 2 + 14, c1i("z"), { size: 46, hand: 1, fill: "#1f5a8c", anchor: "end" });
    return s;
  }
  function fiche() {
    const q = Math.round((z - o * TAB) * 10) / 10, e = val(q);
    let b = labT(34, 60, c14E("p", 44) + " = " + c1i("m") + " × " + c1i("g") + " × " + c1i("z"), { size: 44, hand: 1 }) + labT(34, 118, "= 2,0 × 9,81 × " + (q < 0 ? "(" + c1nb(q, 1) + ")" : c1nb(q, 1)), { size: 38, hand: 1 }) + labT(34, 196, "= " + c1nb(e, 1) + " J", { size: 62, hand: 1, fill: C14.p });
    b += c16line(34, 232, 478, 232, LAB.paper2, 4) + labT(34, 284, "du sol jusqu'à cette hauteur", { size: 28, weight: 600, fill: LAB.soft }) + labT(34, 350, "Δ" + c14E("p", 50) + " = " + (z ? "+" : "") + c1nb(val(z), 1) + " J", { size: 50, hand: 1 }) + c14badge(384, "ne dépend pas de l'origine", 1).replace('font-size="40"', 'font-size="31"');
    return c1fiche(570, "Énergie potentielle", b);
  }
  c1scene(cfg, {
    titre: "Énergie potentielle de pesanteur selon l'altitude et l'origine choisie", h: H, hf: 570, deckW: "94%", repos: 4, scene: scene, fiche: fiche,
    ctl: [
      { type: "pas", nom: "Hauteur du pot", aria: "la hauteur", val: () => c1nb(z, 1) + " m", go: (d) => { z = Math.round(Math.max(0, Math.min(2.4, z + 0.4 * d)) * 10) / 10; }, lim: () => [z <= 0, z >= 2.4] },
      { type: "choix", nom: "Origine", noms: ["Sol", "Table"], val: () => o, set: (i) => { o = i; } }
    ],
    texte: () => {
      const q = Math.round((z - o * TAB) * 10) / 10;
      return q < 0 ? c1texte("Sous l'origine, l'énergie potentielle est négative", "Ce n'est pas une erreur : z est négatif. Seules les variations d'énergie potentielle ont un sens physique.")
        : q === 0 ? c1texte("À l'origine des altitudes, E<sub>p</sub> = 0 J", "Le pot a pourtant la même masse et la même position : zéro est un choix, pas une propriété du pot.")
        : c1texte("Plus le pot est haut, plus son énergie potentielle est grande", "Change l'origine sans toucher au pot : que devient E<sub>p</sub> ? Et sa variation depuis le sol ?");
    }
  });
}

/* ------------------------------------------------------------------ */
/* 2c. Énergie mécanique : la somme de deux énergies                    */
/* ------------------------------------------------------------------ */
function initCh14Em(cfg) {
  const H = 660, YS = 580, PX = 49, M = 0.4, g = C14.g;
  let z = 5, v = 10, az = 5, av = 10;
  function scene() {
    az += (z - az) * 0.2; av += (v - av) * 0.2; if (Math.abs(az - z) < 0.02) az = z; if (Math.abs(av - v) < 0.02) av = v;
    const Y = (q) => YS - q * PX, x = 560, y = Y(az) - 26;
    let s = c14dehors(H, YS, C14.herbe, C14.herbe2);
    /* but */
    s += labP("M940 " + YS + " V462 H1140 V" + YS, null, "#fff", 12);
    for (let i = 1; i < 6; i++) s += c16line(940 + i * 33, 466, 940 + i * 33, YS, "#fff", 2, null, 0.7) + (i < 4 ? c16line(944, 462 + i * 29, 1136, 462 + i * 29, "#fff", 2, null, 0.7) : "");
    s += c14axe(190, YS, 34, Y, [0, 2, 4, 6, 8, 10]) + c16line(202, Y(az), x - 40, Y(az), LAB.soft, 3, "8 10");
    if (az > 0.3) s += c16arrow(x, YS, x, Y(az) + 4, C14.p, 8, 26) + labT(x - 20, (YS + Y(az)) / 2 + 16, c1i("z"), { size: 48, hand: 1, fill: "#1f5a8c", anchor: "end" });
    if (av > 0.2) s += c16arrow(x, y, x + 60 + 18 * av, y, C14.c, 11, 34) + c14vec(x + 96 + 18 * av, y + 16, "v", "", { size: 58, fill: C14.c });
    s += c16dot(x, y, 29, "#fff", null, LAB.ink) + labG(x, y, 1, labP("M0 -12 L11 -4 L7 10 H-7 L-11 -4Z M0 -29 V-12 M11 -4 L27 -9 M7 10 L17 23 M-7 10 L-17 23 M-11 -4 L-27 -9", LAB.ink, LAB.ink, 3));
    return s;
  }
  function fiche() {
    const c = 0.5 * M * av * av, p = M * g * az, K = 330 / 79, y0 = 432, bar = (x, a, col, y) => a * K > 0.6 ? labR(x, (y || y0) - a * K, 104, a * K, 0, col) : "", C = 0.5 * M * v * v, P = M * g * z;
    let b = bar(44, c, C14.c) + bar(204, p, C14.p) + bar(366, p, C14.p) + bar(366, c, C14.c, y0 - p * K) + c16line(24, y0, 490, y0, LAB.ink, 5);
    [[96, c, C, C14.c], [256, p, P, C14.p], [418, c + p, C + P, C14.m]].forEach((q) => { b += labT(q[0], y0 - q[1] * K - 16, c1nb(q[2], 1) + " J", { size: 32, anchor: "middle", weight: 700, fill: q[3] }); });
    b += labT(96, 486, c14E("c", 46), { size: 46, anchor: "middle", hand: 1, fill: C14.c }) + labT(176, 486, "+", { size: 46, anchor: "middle", hand: 1 }) + labT(256, 486, c14E("p", 46), { size: 46, anchor: "middle", hand: 1, fill: C14.p }) + labT(338, 486, "=", { size: 46, anchor: "middle", hand: 1 }) + labT(418, 486, c14E("m", 46), { size: 46, anchor: "middle", hand: 1, fill: C14.m });
    return c1fiche(590, "Énergie mécanique", b);
  }
  c1scene(cfg, {
    titre: "Énergie mécanique d'un ballon selon son altitude et sa vitesse", h: H, hf: 590, deckW: "94%", repos: 4, scene: scene, fiche: fiche,
    ctl: [
      { type: "pas", nom: "Altitude", aria: "l'altitude", val: () => z + " m", go: (d) => { z = Math.max(0, Math.min(10, z + d)); }, lim: () => [z <= 0, z >= 10] },
      { type: "pas", nom: "Vitesse", aria: "la vitesse", val: () => v + " m·s⁻¹", go: (d) => { v = Math.max(0, Math.min(14, v + 2 * d)); }, lim: () => [v <= 0, v >= 14] }
    ],
    texte: () => !v && !z ? c1texte("Immobile au sol : énergie mécanique nulle", "L'origine des altitudes est prise au sol. Donne au ballon de la vitesse ou de l'altitude.")
      : !v ? c1texte("Vitesse nulle : l'énergie mécanique est uniquement potentielle", "C'est ce qui se passe au point le plus haut d'un tir vertical.")
      : !z ? c1texte("Altitude nulle : l'énergie mécanique est uniquement cinétique", "Le ballon (0,40 kg) roule au ras du sol. Trouve une altitude, à vitesse nulle, qui donne à peu près la même énergie mécanique.")
      : c1texte("Le ballon possède les deux formes d'énergie", "Ballon de 0,40 kg. Cherche deux situations très différentes qui ont à peu près la même énergie mécanique.")
  });
}

/* ------------------------------------------------------------------ */
/* 3a. Conservation : chute libre et pendule sans frottement            */
/* ------------------------------------------------------------------ */
var C14_PEND = (function () {
  /* pendule L = 1,0 m, lâché à 40° ; pas de 1 ms */
  const L = 1, g = 9.81; let a = 40 * Math.PI / 180, w = 0; const t = [];
  for (let i = 0; i <= 4400; i++) { if (i % 10 === 0) t.push([a, w]); const h = 0.001, w1 = w - g / L * Math.sin(a) * h / 2; a += w1 * h; w = w1 - g / L * Math.sin(a) * h / 2; }
  return (s) => { const i = Math.min(t.length - 2, Math.floor(s * 100)), u = Math.min(1, s * 100 - i); return [t[i][0] + (t[i + 1][0] - t[i][0]) * u, t[i][1] + (t[i + 1][1] - t[i][1]) * u]; };
})();
function initCh14Conserve(cfg) {
  const H = 680, g = C14.g;
  const CAS = [
    { n: "Chute libre", T: Math.sqrt(2 * 4 / g), k: 0.2, M: 60, h: 4, v: (t) => g * t, z: (t) => Math.max(0, 4 - g * t * t / 2), u: "J", d: 0 },
    { n: "Pendule", T: 4.18, k: 0.6, M: 0.5, h: 1 - Math.cos(40 * Math.PI / 180), v: (t) => Math.abs(C14_PEND(t)[1]), z: (t) => 1 - Math.cos(C14_PEND(t)[0]), u: "J", d: 2 }
  ];
  let c = 0, t = 0, der = null, on = true, S = null;
  const Em = () => CAS[c].M * g * CAS[c].h, Ep = (s) => CAS[c].M * g * CAS[c].z(s), Ec = (s) => Em() - Ep(s);
  function scene(now) {
    if (der === null) der = now;
    const q = CAS[c], dt = Math.min(80, now - der) / 1000; der = now;
    if (on && t < q.T) { t = Math.min(q.T, t + dt * q.k); if (t >= q.T) { on = false; if (S) S.maj(); } }
    let s;
    if (c === 0) {
      const YS = 580, Y = (z) => YS - z * 116, y = Y(q.z(t)), x = 620;
      s = c14dehors(H, YS, C14.herbe, C14.herbe2) + c14axe(190, YS, 40, Y, [0, 1, 2, 3, 4]);
      s += labR(430, 90, 14, YS - 90, 3, LAB.metal2) + labR(830, 90, 14, YS - 90, 3, LAB.metal2) + c16line(437, Y(4) + 14, 837, Y(4) + 14, C14.c, 9) + labR(470, YS - 22, 330, 40, 12, LAB.bl);
      s += labG(x, Math.min(y, YS - 26) - 6, 1, labP("M-86 -16 Q-40 -44 24 -34 Q66 -28 92 -46", null, "#f2c9a4", 21) + labP("M-34 -34 Q0 -48 34 -36", null, C14.c, 34) + c16dot(-104, -20, 21, "#f2c9a4") + labP("M-122 -24 Q-116 -50 -94 -40", null, "#8a5a33", 11) + labP("M-24 -40 Q-58 -78 -92 -76", null, "#f2c9a4", 13));
      const v = q.v(t); if (v > 2.5) s += c16arrow(x + 130, y - 34, x + 130, Math.min(H - 14, y - 34 + 22 + 14 * v), C14.f, 10, 30) + c14vec(x + 172, Math.min(H - 60, y + 14 * v - 10), "v", "", { size: 54, fill: C14.f });
      s += labT(960, 640, "ralenti × 5", { size: 30, weight: 600, fill: LAB.ink });
    } else {
      const O = [600, 70], K = 470, a = C14_PEND(t)[0], w = C14_PEND(t)[1], x = O[0] - K * Math.sin(a), y = O[1] + K * Math.cos(a), yb = O[1] + K, yh = O[1] + K * Math.cos(40 * Math.PI / 180), xm = K * Math.sin(40 * Math.PI / 180);
      s = labRoom(620, H) + labR(300, 46, 600, 24, 6, LAB.metal2) + labR(880, 46, 18, 560, 5, LAB.metal);
      s += labP("M" + c16f(O[0] - xm) + " " + c16f(yh) + " A" + K + " " + K + " 0 0 0 " + c16f(O[0] + xm) + " " + c16f(yh), null, LAB.soft, 4, ' stroke-dasharray="6 12"') + c16line(O[0], O[1], O[0], yb, LAB.soft, 3, "6 12", 0.7);
      s += c16line(140, yb, 1080, yb, C14.p, 4, "10 8") + labT(140, yb - 14, "z = 0", { size: 32, weight: 700, fill: "#1f5a8c" }) + c16line(180, yh, 1020, yh, C14.p, 3, "10 8") + c16line(1052, yh, 1052, yb, C14.p, 5) + labT(1070, (yh + yb) / 2 + 12, "23 cm", { size: 32, weight: 700, fill: "#1f5a8c" });
      if (Math.abs(w) > 0.25) { const n = -Math.sign(w), l = 34 + 48 * Math.abs(w); s += c16arrow(x, y, x + n * l * Math.cos(a), y + n * l * Math.sin(a), C14.f, 10, 30) + c14vec(x + n * (l + 34) * Math.cos(a), y + n * (l + 34) * Math.sin(a) + 14, "v", "", { size: 54, fill: C14.f }); }
      s += c16line(O[0], O[1], x, y, LAB.ink, 5) + c16dot(O[0], O[1], 9, LAB.ink) + c16dot(x, y, 32, LAB.or, null, LAB.ink) + c16dot(x - 10, y - 12, 8, "#ffd9b3");
    }
    return s;
  }
  function fiche() {
    const q = CAS[c], f = (v) => c === 0 ? c1nb(arr(v)) + " J" : c1nb(arr(v), 2) + " J", arr = (v) => c === 0 ? Math.round(v / 10) * 10 : Math.round(v * 100) / 100;
    const b = c14graphe({ y: 26, h: 296, T: q.T, E: Em() * 1.06, t: t, u: q.u, n: 120, f: [{ v: Ep, col: C14.p }, { v: Ec, col: C14.c }, { v: Em, col: C14.m }] }) + c14lignes(410, [[c14E("c", 42), f(Ec(t)), C14.c], [c14E("p", 42), f(arr(Em()) - arr(Ec(t))), C14.p], [c14E("m", 42), f(Em()), C14.m]], 54);
    return c1fiche(622, "Suivi des énergies", b);
  }
  const deb = () => { t = 0; on = true; der = null; };
  S = c1scene(cfg, {
    titre: "Conservation de l'énergie mécanique : chute libre et pendule", h: H, hf: 622, deckW: "92%", repos: 12, relance: () => { deb(); if (S) S.maj(); }, scene: scene, fiche: fiche,
    ctl: [
      { type: "choix", noms: CAS.map((q) => q.n), val: () => c, set: (i) => { c = i; deb(); } },
      { type: "btn", nom: "⏯ Pause / Reprendre", go: () => { if (t >= CAS[c].T) deb(); else { on = !on; der = null; } } },
      { type: "btn", nom: "▶ Rejouer", go1: 1, go: deb }
    ],
    texte: () => c === 0
      ? c1texte("La perchiste retombe : seul son poids travaille", "L'action de l'air est négligée. E<sub>p</sub> diminue, E<sub>c</sub> augmente d'autant : la somme reste constante. À quelle altitude les deux énergies sont-elles égales ? Mets en pause pour vérifier.")
      : c1texte("Pendule sans frottement : l'énergie va et vient", "La tension du fil est perpendiculaire au mouvement : elle ne travaille pas. En bas, v = √(2 × g × h) = √(2 × 9,81 × 0,23) = 2,1 m·s⁻¹, et le pendule remonte à la même hauteur.")
  });
}

/* ------------------------------------------------------------------ */
/* 3b. Non-conservation : gain (fusée), dissipation (luge, rebond)      */
/* ------------------------------------------------------------------ */
function initCh14Varie(cfg) {
  const H = 680, g = C14.g, L = C14_LUGE, G = c14pente(H), vB = Math.sqrt(2 * (L.m * g * L.h - L.f * L.AB) / L.m), TL = 2 * L.AB / vB;
  /* rebonds : hauteur × 0,60 à chaque fois */
  const h0 = 1.5, m = 0.057, REB = (function () { const l = []; let t = 0, h = h0; l.push([0, Math.sqrt(2 * h / g), h, 0]); t = l[0][1]; for (let i = 0; i < 3; i++) { h *= 0.6; const d = 2 * Math.sqrt(2 * h / g); l.push([t, t + d, h, 1]); t += d; } return l; })();
  const reb = (t) => { const p = REB.find((q) => t < q[1]) || REB[3], s = t - p[0], v = p[3] ? Math.sqrt(2 * g * p[2]) - g * s : -g * s, z = p[3] ? Math.max(0, Math.sqrt(2 * g * p[2]) * s - g * s * s / 2) : Math.max(0, p[2] - g * s * s / 2); return [z, v, p[2]]; };
  const CAS = [
    { n: "Balle qui rebondit", T: REB[3][1] - 0.001, k: 0.45, u: "J", d: 2, c: (t) => 0.5 * m * Math.pow(reb(t)[1], 2), p: (t) => m * g * reb(t)[0], max: m * g * h0, nn: 400 },
    { n: "Luge : frottements", T: TL, k: 1, u: "J", d: 0, c: (t) => 0.5 * L.m * Math.pow(vB * t / TL, 2), p: (t) => L.m * g * L.h * (1 - Math.pow(t / TL, 2)), max: L.m * g * L.h },
    { n: "Fusée : poussée", T: 4, k: 1, u: "kJ", d: 0, c: (t) => 0.5 * 2 * Math.pow((15 - g) * t, 2), p: (t) => 2 * g * (15 - g) * t * t / 2, max: 2 * 15 * (15 - g) * 8 }
  ];
  let c = 0, t = 0, der = null, S = null, fini = false;
  function scene(now) {
    if (der === null) der = now;
    const q = CAS[c], dt = Math.min(80, now - der) / 1000; der = now;
    if (!fini) { t = Math.min(q.T, t + dt * q.k); if (t >= q.T) { fini = true; if (S) S.maj(); } }
    let s;
    if (c === 0) {
      const YS = 580, Y = (z) => YS - z * 330, r = reb(t), x = 330 + 620 * t / q.T, dt2 = q.T / 60;
      s = labR(0, 0, 1780, H, 26, C14.ciel) + labP("M0 " + YS + " H1780 V" + (H - 26) + " Q1780 " + H + " 1754 " + H + " H26 Q0 " + H + " 0 " + (H - 26) + "Z", "#c9794f") + labR(0, YS, 1780, 9, 0, "#fff");
      s += c14axe(190, YS, 40, Y, [0, 0.5, 1, 1.5], { d: 1 });
      let X = []; for (let i = 0; i * dt2 <= t; i++) X.push([330 + 620 * i * dt2 / q.T, Y(reb(i * dt2)[0]) - 22]);
      s += X.map((p) => c16dot(p[0], p[1], 7, "#8aa53a", 0.55)).join("");
      REB.forEach((p, i) => { if (i && t > (p[0] + p[1]) / 2) { const xm = 330 + 620 * (p[0] + p[1]) / 2 / q.T; s += c16line(xm - 60, Y(p[2]) - 50, xm + 60, Y(p[2]) - 50, C14.p, 4) + labT(xm, Y(p[2]) - 64, c1nb(p[2], 2) + " m", { size: 30, anchor: "middle", weight: 700, fill: "#1f5a8c" }); } });
      s += c16dot(x, Y(r[0]) - 22, 24, "#d3e04a", null, LAB.ink) + labG(x, Y(r[0]) - 22, 1, labP("M-16 -15 Q0 0 -16 15 M16 -15 Q0 0 16 15", null, "#fff", 4));
    } else if (c === 1) {
      const u = Math.pow(t / TL, 2), p = G.P(u), ca = Math.cos(G.a * Math.PI / 180), sa = Math.sin(G.a * Math.PI / 180);
      s = G.s + labT(150, 262, "A", { size: 48, anchor: "end", hand: 1 }) + labT(1000, 490, "B", { size: 48, anchor: "middle", hand: 1 }) + c14luge(p[0], p[1], G.a) + c16arrow(p[0] - 40, p[1] - 70, p[0] - 40 - 120 * ca, p[1] - 70 - 120 * sa, C14.c, 11, 32) + c14vec(p[0] - 40 - 110 * ca, p[1] - 100 - 120 * sa, "f", "", { size: 54, fill: C14.c });
    } else {
      const YS = 600, Y = (z) => YS - z * 9.4, z = (15 - g) * t * t / 2, y = Y(z), fl = 1 + 0.12 * Math.sin(now / 40);
      s = c14dehors(H, YS, "#c9ced1", "#a4adb2") + c14axe(190, YS, 40, Y, [0, 10, 20, 30, 40, 50]) + labR(800, 210, 26, YS - 210, 0, C14.c) + [0, 1, 2, 3, 4, 5].map((i) => c16line(802, 590 - i * 62, 824, 540 - i * 62, "#fff", 4)).join("");
      s += labG(600, y - 8, 1, (fini ? "" : labP("M-24 0 Q-30 " + c16f(66 * fl) + " 0 " + c16f(118 * fl) + " Q30 " + c16f(66 * fl) + " 24 0Z", LAB.or) + labP("M-12 0 Q-14 " + c16f(36 * fl) + " 0 " + c16f(66 * fl) + " Q14 " + c16f(36 * fl) + " 12 0Z", "#ffe9a8")) + labP("M-36 -6 L-70 14 V-30 L-36 -66Z M36 -6 L70 14 V-30 L36 -66Z", C14.c) + labP("M-38 0 V-120 Q-34 -176 0 -206 Q34 -176 38 -120 V0Z", "#fff", LAB.line, 5) + c16dot(0, -124, 17, LAB.bl, null, LAB.ink) + labP("M-30 -160 Q-20 -186 0 -206 Q20 -186 30 -160Z", C14.c));
      s += c16arrow(690, y - 90, 690, y - 90 - 120, C14.m, 11, 32) + c14vec(728, y - 180, "F", "", { size: 50, fill: C14.m }) + c16arrow(690, y - 90, 690, y - 90 + 78, C14.f, 11, 32) + c14vec(728, y - 26, "P", "", { size: 50, fill: C14.f }) + c16dot(690, y - 90, 9, LAB.ink);
    }
    return s;
  }
  function fiche() {
    const q = CAS[c], e = q.c(t), p = q.p(t), d10 = Math.pow(10, q.d), arr = (v) => Math.round(v * d10) / d10, f = (v) => c1nb(arr(v), q.d) + " " + q.u;
    const b = c14graphe({ y: 26, h: 296, T: q.T, E: q.max * 1.06, t: t, u: q.u, n: q.nn || 60, f: [{ v: q.p, col: C14.p }, { v: q.c, col: C14.c }, { v: (s) => q.c(s) + q.p(s), col: C14.m }] }) + c14lignes(410, [[c14E("c", 42), f(e), C14.c], [c14E("p", 42), f(arr(e + p) - arr(e)), C14.p], [c14E("m", 42), f(e + p), C14.m]], 54);
    return c1fiche(622, "Suivi des énergies", b);
  }
  const deb = () => { t = 0; fini = false; der = null; };
  S = c1scene(cfg, {
    titre: "Variation de l'énergie mécanique : rebond, luge et fusée", h: H, hf: 622, deckW: "92%", repos: 10, relance: () => { deb(); if (S) S.maj(); }, scene: scene, fiche: fiche,
    ctl: [{ type: "choix", noms: CAS.map((q) => q.n), val: () => c, set: (i) => { c = i; deb(); } }, { type: "btn", nom: "▶ Rejouer", go1: 1, go: deb }],
    texte: () => [
      c1texte("À chaque choc, une marche d'escalier", "En l'air, E<sub>m</sub> se conserve (l'air est négligé). Pendant chaque choc, très bref, une partie de l'énergie mécanique est dissipée : la balle se déforme, s'échauffe un peu et fait du bruit. Ici, 40 % sont perdus à chaque rebond."),
      c1texte("Les frottements dissipent de l'énergie", "E<sub>m</sub> passe de 1 962 J à 1 162 J : ΔE<sub>m</sub> = −800 J, le travail des frottements. Connaître les deux énergies permet donc de retrouver f."),
      c1texte("La poussée fait gagner de l'énergie", "La poussée " + c14vh("F") + " (30 kN) est une force non conservative et son travail est moteur : E<sub>m</sub> augmente. Modèle : masse constante (2 000 kg), air négligé, 4 premières secondes.")][c]
  });
}
