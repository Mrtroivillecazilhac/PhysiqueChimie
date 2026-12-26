/* ================================================================== */
/* Chapitre 2 de 1ère spé : spectrophotométrie UV-visible              */
/* À charger après animations-common.js, animations-ch16.js (paillasse) */
/* et animations-ch1.js (c1scene : scène, commandes, fiche, repos).    */
/*   initCh2Cuve, initCh2Spectre, initCh2Etalonnage                    */
/*   appelées avec ({ containerId, deck }) sur un <div> vide           */
/* ================================================================== */
var C2 = { clair: "#efe3f1", violet: "#8d2f93", vert: "#4ddb5e" };
/* gamme étalon de permanganate de potassium, C en 10⁻⁴ mol/L */
var C2_PTS = [[1.2, 0.20], [3.6, 0.60], [4.1, 0.68], [5.0, 0.83], [6.5, 1.10]];
var C2_K = C2_PTS.reduce((s, p) => s + p[0] * p[1], 0) / C2_PTS.reduce((s, p) => s + p[0] * p[0], 0);

/* couleur d'une radiation (approximation à l'écran) */
function c2onde(l) {
  let r = 0, g = 0, b = 0;
  if (l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = (510 - l) / 20; } else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = (645 - l) / 65; } else r = 1;
  const f = l < 420 ? 0.5 + 0.5 * c16clamp((l - 380) / 40) : l > 700 ? 0.5 + 0.5 * c16clamp((780 - l) / 80) : 1;
  return "rgb(" + [r, g, b].map((v) => Math.round(255 * Math.pow(c16clamp(v) * f, 0.8))).join(",") + ")";
}

/* ------------------------------------------------------------------ */
/* a. La cuve : loi de Beer-Lambert                                     */
/* ------------------------------------------------------------------ */
function initCh2Cuve(cfg) {
  const EPS = 1700, L = [0.5, 1, 2], YB = 590;
  let C = 3, il = 1, vC = C, vl = 1, sens = "";
  const abs = () => EPS * L[il] * C * 1e-4;
  function scene() {
    vC += (C - vC) * 0.26; vl += (L[il] - vl) * 0.26;
    if (Math.abs(vC - C) < 0.01) vC = C;
    if (Math.abs(vl - L[il]) < 0.005) vl = L[il];
    const A = EPS * vl * vC * 1e-4, T = Math.pow(10, -A), X = 570, w = 150 * vl, x0 = X - w / 2, x1 = X + w / 2, y = 330, h = 56;
    let s = labRoom(YB, 700);
    /* spectrophotomètre ouvert */
    s += labG(590, YB + 14, 1, '<ellipse cx="0" cy="2" rx="575" ry="16" fill="' + LAB.edge + '" opacity="0.45"/>') + labR(36, 84, 1110, 510, 24, LAB.paper) + labP("M36 540 H1146 V570 Q1146 594 1122 594 H60 Q36 594 36 570Z", LAB.paper2) + labR(226, 118, 700, 400, 14, "#1c2d35");
    s += labT(576, 66, "spectrophotomètre", { size: 38, anchor: "middle", hand: 1 });
    /* source */
    s += labR(66, 262, 160, 136, 14, LAB.or) + labT(146, 322, "lumière", { size: 30, anchor: "middle", weight: 700 }) + labT(146, 358, "verte", { size: 30, anchor: "middle", weight: 700 }) + labT(146, 436, "λ = 520 nm", { size: 28, anchor: "middle", weight: 600 });
    /* cuve et solution, posées sur le support */
    s += labR(x0 - 34, 484, w + 68, 34, 6, LAB.metal2) + labR(x0, 216, w, 268, 0, c1mix(C2.clair, C2.violet, Math.sqrt(vC / 7)));
    /* faisceau : son intensité baisse tout au long de la traversée */
    s += labR(226, y - h / 2, x0 - 226, h, 0, C2.vert);
    const n = 24;
    for (let i = 0; i < n; i++) s += labR(x0 + w * i / n, y - h / 2, w / n + 0.8, h, 0, C2.vert, c16op(Math.pow(T, (i + 0.5) / n)));
    s += labR(x1, y - h / 2, 926 - x1, h, 0, C2.vert, c16op(T));
    s += labP("M" + c16f(x0) + " 168 V484 H" + c16f(x1) + " V168", null, "#dcecf4", 7);
    /* épaisseur traversée */
    s += c16arrow(X, 150, x0 + 4, 150, "#fff", 4, 16) + c16arrow(X, 150, x1 - 4, 150, "#fff", 4, 16) + labT(x1 + 18, 160, "ℓ = " + c1nb(L[il], 1) + " cm", { size: 34, fill: "#fff", weight: 700 });
    const p = 100 * T;
    s += labT(900, 400, p > 99.5 ? "tout ressort" : (p < 1 ? "moins de 1 %" : Math.round(p) + " %"), { size: 38, anchor: "end", fill: "#fff", weight: 700 }) + (p > 99.5 ? "" : labT(900, 438, "ressort", { size: 30, anchor: "end", fill: "#dcecf4" }));
    /* détecteur */
    s += labR(926, 262, 190, 136, 14, LAB.bl) + labR(944, 284, 154, 66, 8, LAB.ink) + labT(1021, 332, c1nb(A, 2), { size: 46, anchor: "middle", weight: 700, fill: "#ffb068" }) + labT(1021, 384, "absorbance", { size: 26, anchor: "middle", weight: 700, fill: "#fff" });
    return s + labT(576, 676, "solution de permanganate de potassium", { size: 34, anchor: "middle", weight: 600 });
  }
  function fiche() {
    const l = (y, a, b) => labT(34, y, a, { size: 38, hand: 1 }) + labT(478, y, b, { size: 34, anchor: "end", weight: 600 });
    return c1fiche(492, "Beer-Lambert", labT(256, 78, c1i("A") + " = ε × ℓ × " + c1i("C"), { size: 58, hand: 1, anchor: "middle" }) + c16line(34, 116, 478, 116, LAB.paper2, 4) +
      l(176, "ε", "1700 L·mol⁻¹·cm⁻¹") + l(234, "ℓ", c1nb(L[il], 1) + " cm") + l(292, c1i("C"), C ? c1nb(C, 1) + " × 10⁻⁴ mol/L" : "0 mol/L") + c16line(34, 322, 478, 322, LAB.ink, 4) + labT(256, 388, c1i("A") + " = " + c1nb(abs(), 2), { size: 62, hand: 1, anchor: "middle", fill: C1.brun }));
  }
  c1scene(cfg, {
    titre: "Une cuve de solution colorée dans un spectrophotomètre", h: 700, hf: 492, repos: 3, scene: scene, fiche: fiche,
    ctl: [
      { type: "pas", nom: "<em>C</em> (10⁻⁴ mol/L)", aria: "C", val: () => c1nb(C, 1), go: (d) => { C = Math.max(0, Math.min(7, C + d * 0.5)); sens = d > 0 ? "c+" : "c-"; }, lim: () => [C <= 0, C >= 7] },
      { type: "choix", nom: "Cuve ℓ (cm)", noms: L.map((v) => c1nb(v, 1)), val: () => il, set: (i) => { if (i !== il) sens = i > il ? "l+" : "l-"; il = i; } }
    ],
    texte: () => {
      if (C === 0) return c1texte("Le blanc : A = 0", "Sans soluté coloré, toute la lumière ressort. C'est avec cette cuve de solvant qu'on règle le zéro de l'appareil.");
      const T = { "": ["Que devient A si on double C ? Et si on double ℓ ?", "Modifie une seule grandeur à la fois, et compare les valeurs affichées par le détecteur."],
        "c+": ["Solution plus concentrée : A augmente", "La lumière rencontre plus d'espèces colorées dans la même cuve. A est proportionnelle à C."], "c-": ["Solution moins concentrée : A diminue", "La lumière rencontre moins d'espèces colorées dans la même cuve. A est proportionnelle à C."],
        "l+": ["Cuve plus épaisse : A augmente", "La lumière traverse plus de solution. A est proportionnelle à ℓ, à concentration égale."], "l-": ["Cuve moins épaisse : A diminue", "La lumière traverse moins de solution. A est proportionnelle à ℓ, à concentration égale."] }[sens];
      return c1texte(T[0], T[1]);
    }
  });
}

/* ------------------------------------------------------------------ */
/* b. Du spectre d'absorption à la couleur                              */
/* ------------------------------------------------------------------ */
/* g : bandes [centre, largeur, hauteur] (allure des spectres) ; a : teinte absorbée sur le cercle (degrés) */
var C2_ESP = [
  { n: "Permanganate", g: [[522, 13, 0.62], [546, 11, 0.42], [506, 15, 0.42], [488, 18, 0.2], [570, 14, 0.1]], max: 517, a: 125, abs: "le vert", vu: "magenta (violet)", col: "#b02fa6" },
  { n: "Additif E102", g: [[427, 38, 0.95]], max: 427, a: 240, abs: "le violet et le bleu", vu: "jaune", col: "#f4d821" },
  { n: "Additif E131", g: [[638, 20, 0.95], [595, 28, 0.32], [412, 16, 0.14]], max: 638, a: 12, abs: "le rouge orangé", vu: "bleu cyan", col: "#1fb4e0" },
  { n: "Sulfate de cuivre", g: [[810, 95, 0.95]], max: 810, a: 0, abs: "surtout le rouge", vu: "bleu cyan", col: "#4cc4e2", ir: 1 }
];
function initCh2Spectre(cfg) {
  let k = 0, t0 = null, fini = false, S = null;
  const X0 = 130, X1 = 1130, Y0 = 500, Y1 = 90, L0 = 380, L1 = 860, D = 4.2, U = cfg.containerId;
  const px = (l) => X0 + (l - L0) / (L1 - L0) * (X1 - X0), f = (l) => C2_ESP[k].g.reduce((s, q) => s + q[2] * Math.exp(-Math.pow((l - q[0]) / q[1], 2) / 2), 0.015), py = (a) => Y0 - a * (Y0 - Y1 - 30) / 1.05;
  function scene(now) {
    if (t0 === null) { t0 = now; fini = false; }
    const u = c16clamp((now - t0) / 1000 / D - 0.08), lam = L0 + (L1 - L0) * Math.min(1, u * 1.0001), E = C2_ESP[k], der = u >= 0.92 ? L1 : L0 + (L1 - L0) * u / 0.92;
    if (der >= L1 && !fini) { fini = true; if (S) S.maj(); }
    let s = labRoom(640, 720) + labR(38, 38, 1140, 630, 16, "rgba(33,52,61,0.16)") + labR(30, 28, 1140, 630, 16, LAB.paper);
    s += '<linearGradient id="' + U + 'arc" gradientUnits="userSpaceOnUse" x1="' + c16f(px(380)) + '" x2="' + c16f(px(780)) + '" y1="0" y2="0">';
    for (let l = 380; l <= 780; l += 20) s += '<stop offset="' + ((l - 380) / 400).toFixed(3) + '" stop-color="' + c2onde(l) + '"/>';
    s += "</linearGradient>";
    for (let a = 1; a < 5; a++) s += c16line(X0, py(a * 0.25), X1, py(a * 0.25), LAB.paper2, 3);
    /* courbe tracée au fil du balayage, remplie avec les couleurs absorbées */
    let d = "", fin = L0;
    for (let l = L0; l <= der + 0.01; l += 4) { d += (d ? " L" : "M") + c16f(px(l)) + " " + c16f(py(f(l))); fin = l; }
    s += labP(d + " L" + c16f(px(fin)) + " " + Y0 + " L" + X0 + " " + Y0 + "Z", "url(#" + U + "arc)", null, 0, ' opacity="0.5"');
    if (E.ir || der > 780) s += labR(px(780), Y1, Math.max(0, px(Math.max(780, fin)) - px(780)), Y0 - Y1, 0, "rgba(255,247,236,0.6)");
    s += labP(d, null, LAB.ink, 7);
    /* axes et bande des couleurs du visible */
    s += labR(px(380), Y0 + 8, px(780) - px(380), 34, 0, "url(#" + U + "arc)") + labR(px(780), Y0 + 8, X1 - px(780), 34, 0, LAB.paper2) + labT((px(780) + X1) / 2, Y0 + 34, "infrarouge", { size: 25, anchor: "middle", fill: LAB.soft });
    s += c16arrow(X0, Y0, X1 + 26, Y0, LAB.ink, 5, 20) + c16arrow(X0, Y0, X0, Y1 - 30, LAB.ink, 5, 20) + labT(X0 + 22, Y1 - 24, c1i("A"), { size: 46, hand: 1 }) + labT(X1, Y0 + 134, "λ (nm)", { size: 36, hand: 1, anchor: "end" });
    for (let l = 400; l <= 800; l += 100) s += c16line(px(l), Y0 + 42, px(l), Y0 + 56, LAB.ink, 4) + labT(px(l), Y0 + 88, l, { size: 32, anchor: "middle", weight: 600 });
    if (der < L1) s += c16line(px(fin), Y1 + 10, px(fin), Y0, fin > 780 ? LAB.soft : c2onde(fin), 9, null, 0.85) + c16dot(px(fin), py(f(fin)), 13, LAB.or, null, LAB.ink);
    if (der > E.max + 12) s += c16line(px(E.max), py(f(E.max)), px(E.max), Y0, LAB.red, 5, "13 11") + c16dot(px(E.max), py(f(E.max)), 12, LAB.red, null, LAB.ink) + labT(px(E.max) + (E.max > 760 ? -20 : 22), py(f(E.max)) - 14, c16s("λ", "max", 38) + " ≈ " + Math.round(E.max / 10) * 10 + " nm", { size: 38, hand: 1, fill: LAB.red, anchor: E.max > 760 ? "end" : "start" });
    return s;
  }
  function fiche() {
    const E = C2_ESP[k], cx = 256, cy = 188, R = 158, r = 104, pt = (a, q) => { const z = (a - 90) * Math.PI / 180; return [cx + q * Math.cos(z), cy + q * Math.sin(z)]; };
    let b = "";
    for (let a = 0; a < 360; a += 10) {
      const p = pt(a - 5.3, R), q = pt(a + 5.3, R), u = pt(a + 5.3, r), v = pt(a - 5.3, r);
      b += labP("M" + p.map(c16f).join(" ") + " A" + R + " " + R + " 0 0 1 " + q.map(c16f).join(" ") + " L" + u.map(c16f).join(" ") + " A" + r + " " + r + " 0 0 0 " + v.map(c16f).join(" ") + "Z", "hsl(" + a + ",82%,56%)");
    }
    if (fini) {
      const p = pt(E.a, r + 27), q = pt(E.a + 180, r - 2);
      b += c16arrow(p[0], p[1], q[0], q[1], LAB.ink, 7, 26) + c16dot(p[0], p[1], 17, "#fff", null, LAB.ink) + c16line(p[0] - 8, p[1] - 8, p[0] + 8, p[1] + 8, LAB.red, 6) + c16line(p[0] - 8, p[1] + 8, p[0] + 8, p[1] - 8, LAB.red, 6);
    } else b += labT(cx, cy + 40, "?", { size: 110, anchor: "middle", hand: 1, fill: LAB.soft });
    b += labT(34, 400, "absorbe " + (fini ? E.abs : "…"), { size: 34, weight: 700, fill: LAB.red }) + labT(34, 456, "apparaît", { size: 34, weight: 700 });
    b += labR(34, 478, 444, 78, 12, fini ? E.col : LAB.paper2, ' stroke="' + LAB.ink + '" stroke-width="4"') + labT(256, 530, fini ? E.vu : "?", { size: 38, anchor: "middle", weight: 700, fill: fini && k !== 1 ? (k ? LAB.ink : "#fff") : LAB.ink });
    return c1fiche(652, "Cercle chromatique", b);
  }
  S = c1scene(cfg, {
    titre: "Spectre d'absorption et cercle chromatique", h: 720, hf: 652, deckW: "97%", repos: 6, relance: () => { t0 = null; fini = false; if (S) S.maj(); }, scene: scene, fiche: fiche,
    ctl: [{ type: "choix", noms: C2_ESP.map((e) => e.n), val: () => k, set: (i) => { k = i; t0 = null; fini = false; } }, { type: "btn", nom: "▶ Balayer", go1: 1, go: () => { t0 = null; fini = false; } }],
    texte: () => {
      const E = C2_ESP[k];
      if (!fini) return c1texte("L'appareil balaie les longueurs d'onde", "Repère le maximum d'absorption et la couleur correspondante. De quelle couleur sera la solution ?");
      return c1texte("Elle absorbe " + E.abs + ", elle apparaît " + E.vu, E.ir ? "Le maximum est dans le proche infrarouge, invisible à l'œil. Dans le visible, c'est le rouge qui est absorbé : on perçoit sa couleur complémentaire." : "On perçoit la couleur complémentaire de celle qui est absorbée : elle est diamétralement opposée sur le cercle chromatique.");
    }
  });
}

/* ------------------------------------------------------------------ */
/* c. Le dosage par étalonnage, en cinq étapes                          */
/* ------------------------------------------------------------------ */
var C2_ETAPES = [
  ["Préparer la gamme étalon", "On dilue une même solution mère pour obtenir des solutions de concentrations connues. La plus foncée est la plus concentrée."],
  ["Mesurer l'absorbance de chaque étalon", "On garde la même cuve et la même longueur d'onde pour toutes les mesures."],
  ["Tracer la courbe d'étalonnage A = f(C)", "Les points s'alignent sur une droite qui passe par l'origine : A est proportionnelle à C."],
  ["Mesurer l'absorbance de la solution inconnue", "Mêmes réglages que pour les étalons. Tu peux changer la valeur mesurée avec les boutons."],
  ["Lire la concentration inconnue", ""]
];
function initCh2Etalonnage(cfg) {
  let k = 0, t0 = null, A = 0.7;
  const teinte = (c) => c1mix(C2.clair, C2.violet, Math.pow(c / 7, 0.7));
  function tube(x, y, col, nom) {
    return labP("M" + (x - 36) + " " + (y - 270) + " V" + (y - 36) + " A36 36 0 0 0 " + (x + 36) + " " + (y - 36) + " V" + (y - 270) + "Z", LAB.glass) + labP("M" + (x - 34) + " " + (y - 200) + " V" + (y - 36) + " A34 34 0 0 0 " + (x + 34) + " " + (y - 36) + " V" + (y - 200) + "Z", col) +
      labP("M" + (x - 36) + " " + (y - 272) + " V" + (y - 36) + " A36 36 0 0 0 " + (x + 36) + " " + (y - 36) + " V" + (y - 272), null, LAB.line, 5) + c16line(x - 20, y - 180, x - 20, y - 60, "#fff", 6, null, 0.6) + (nom ? labT(x, y - 142, nom, { size: 44, anchor: "middle", hand: 1 }) : "");
  }
  function scene(now, et) {
    if (t0 === null) t0 = now;
    const t = (now - t0) / 1000, YB = et ? 560 : 590, H = et ? 1330 : 700, Ci = A / C2_K;
    let s = labRoom(YB, H);
    /* étalons sur le portoir */
    const x = (i) => (et ? 130 : 92) + i * (et ? 158 : 116), xi = et ? 1010 : 722, yt = YB - 6;
    const vu = C2_PTS.map((p, i) => k > 1 ? 1 : k === 1 ? c16clamp((t - 0.3 - i * 0.65) / 0.5) : 0);
    s += labT(x(2), 54, "gamme étalon", { size: 38, anchor: "middle", hand: 1 }) + labT(x(2), 94, "C en 10⁻⁴ mol/L sous les tubes", { size: 27, anchor: "middle", weight: 600, fill: LAB.soft });
    C2_PTS.forEach((p, i) => {
      const n = k ? 1 : c16ease((t - 0.2 - i * 0.35) / 0.5), haut = k === 1 ? 46 * Math.sin(Math.PI * vu[i]) : 0;
      s += "<g" + c16op(n) + ">" + tube(x(i), yt - haut, teinte(p[0])) + "</g>";
      if (vu[i] > 0.4) s += labR(x(i) - 48, yt - 372, 96, 62, 10, LAB.ink) + labT(x(i), yt - 328, c1nb(p[1], 2), { size: 38, anchor: "middle", weight: 700, fill: "#ffb068" });
      s += labT(x(i), YB + 80, c1nb(p[0], 1), { size: 38, anchor: "middle", hand: 1 });
    });
    if (k > 0) s += labT(x(0) - 48, yt - 396, "absorbance mesurée", { size: 28, weight: 600, fill: LAB.soft });
    const m = k > 3 || (k === 3 && t > 0.9);
    s += tube(xi, yt - (k === 3 ? 46 * Math.sin(Math.PI * c16clamp((t - 0.2) / 0.9)) : 0), teinte(Ci), "?") + labT(xi, 54, "inconnue", { size: 38, anchor: "middle", hand: 1, fill: LAB.red });
    if (m) s += labR(xi - 48, yt - 372, 96, 62, 10, LAB.ink, ' stroke="' + LAB.red + '" stroke-width="5"') + labT(xi, yt - 328, c1nb(A, 2), { size: 38, anchor: "middle", weight: 700, fill: "#ffb068" });
    s += labT(xi, YB + 80, k === 4 && t > 2 ? c1nb(Ci, 1) : "?", { size: 40, anchor: "middle", hand: 1, fill: k === 4 && t > 2 ? "#a02c16" : LAB.ink });
    /* portoir */
    const g = x(0) - 62, dr = xi + 62;
    s += labR(g, YB - 116, dr - g, 26, 6, LAB.or, ' stroke="' + LAB.edge + '" stroke-width="3"') + labR(g, YB - 12, dr - g, 28, 6, LAB.or, ' stroke="' + LAB.edge + '" stroke-width="3"') + labR(g, YB - 116, 22, 124, 4, LAB.or, ' stroke="' + LAB.edge + '" stroke-width="3"') + labR(dr - 22, YB - 116, 22, 124, 4, LAB.or, ' stroke="' + LAB.edge + '" stroke-width="3"');
    /* graphique sur papier */
    const fx = et ? 30 : 826, fy = et ? 730 : 28, fw = et ? 1130 : 924, fh = et ? 570 : 590, gx = fx + 118, gy = fy + fh - 104, gw = fw - 190, gh = fh - 190, X = (c) => gx + c / 7.5 * gw, Y = (a) => gy - a / 1.3 * gh;
    s += labR(fx + 8, fy + 10, fw, fh, 14, "rgba(33,52,61,0.16)") + labR(fx, fy, fw, fh, 14, LAB.paper);
    for (let c = 0; c <= 7; c++) s += c16line(X(c), gy, X(c), Y(1.25), LAB.paper2, 3) + labT(X(c), gy + 42, c, { size: 30, anchor: "middle", weight: 600 });
    for (let a = 0.2; a < 1.25; a += 0.2) s += c16line(gx, Y(a), X(7.4), Y(a), LAB.paper2, 3) + labT(gx - 16, Y(a) + 10, c1nb(a, 1), { size: 30, anchor: "end", weight: 600 });
    s += c16arrow(gx, gy, X(7.5) + 34, gy, LAB.ink, 5, 20) + c16arrow(gx, gy, gx, Y(1.3) - 24, LAB.ink, 5, 20) + labT(gx + 22, Y(1.3) - 12, c1i("A"), { size: 44, hand: 1 }) + labT(X(7.5) + 34, gy + 86, c1i("C") + " (10⁻⁴ mol/L)", { size: 34, hand: 1, anchor: "end" });
    if (k > 1) {
      const dro = k > 2 ? 1 : c16ease((t - 2.6) / 1);
      if (dro > 0) s += c16line(X(0), Y(0), X(7.3 * dro), Y(C2_K * 7.3 * dro), LAB.bl, 7);
      C2_PTS.forEach((p, i) => { const q = k > 2 ? 1 : c16ease((t - 0.2 - i * 0.42) / 0.5); if (q > 0) s += c16dot(X(p[0]), Y(p[1]) - 60 * (1 - q), 12, LAB.or, q, LAB.ink); });
    } else s += labT(fx + fw / 2 + 40, fy + fh / 2, "courbe à tracer", { size: 36, anchor: "middle", fill: LAB.soft });
    if (k === 4) {
      const a = c16ease((t - 0.2) / 0.9), b = c16ease((t - 1.1) / 0.9), v = LAB.red;
      s += c16line(X(0), Y(A), X(Ci * a), Y(A), v, 6, "15 12");
      if (a >= 1) s += c16dot(X(Ci), Y(A), 14, v, null, LAB.ink) + c16line(X(Ci), Y(A), X(Ci), Y(A * (1 - b)), v, 6, "15 12");
      if (b >= 1) s += labR(X(Ci) - 46, gy + 8, 92, 48, 8, v) + labT(X(Ci), gy + 45, c1nb(Ci, 1), { size: 38, anchor: "middle", weight: 700, fill: "#fff" });
    }
    return s;
  }
  const aller = (i) => { k = Math.max(0, Math.min(4, i)); t0 = null; };
  c1scene(cfg, {
    titre: "Dosage par étalonnage : gamme étalon et droite d'étalonnage", h: (et) => et ? 1330 : 700, repos: 6, relance: () => { t0 = null; }, scene: scene,
    ctl: [
      { type: "btn", nom: "◀ Précédent", go: () => aller(k - 1), off: () => k === 0 },
      { type: "choix", noms: ["1", "2", "3", "4", "5"], val: () => k, set: aller },
      { type: "btn", nom: "Suivant ▶", go: () => aller(k + 1), off: () => k === 4 },
      { type: "pas", nom: "<em>A</em> inconnue", aria: "l'absorbance de la solution inconnue", vu: () => k > 2, val: () => c1nb(A, 2), go: (d) => { A = Math.round(Math.max(0.2, Math.min(1.1, A + d * 0.05)) * 100) / 100; t0 = null; }, lim: () => [A <= 0.2, A >= 1.1] }
    ],
    texte: () => { const e = C2_ETAPES[k]; return c1texte((k + 1) + ". " + e[0], k < 4 ? e[1] : "On part de A = " + c1nb(A, 2) + ", on rejoint la droite, puis on descend sur l'axe des concentrations : C = " + c1nb(A / C2_K, 1) + " × 10⁻⁴ mol/L."); }
  });
}
