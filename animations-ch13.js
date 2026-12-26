/* ================================================================== */
/* Chapitre 13 de 1ère spé : mouvements d'un système                   */
/* À charger après animations-common.js, animations-ch16.js (paillasse) */
/* et animations-ch1.js (c1scene : scène, commandes, fiche, repos).    */
/*   initCh13Vitesse, initCh13DeltaV, initCh13Forces, initCh13Masse :  */
/*   appelées avec ({ containerId, deck }) sur un simple <div>.        */
/*   initCh13DeltaV accepte modes: [0, 1] pour limiter les mouvements. */
/* Convention du cours : v_i = M_iM_{i+1} / Δt ; Δv = v_i − v_{i−1},    */
/* tracé en M_i.                                                       */
/* ================================================================== */
var C13 = { v1: "#2f74ad", v2: "#c9600f", dv: "#c8321a", f: "#21343d", pt: "#21343d", g: 9.8, herbe: "#a9cf9a", herbe2: "#7fb06f", balle: "#cfe05a" };

/* vecteur nommé, avec un halo pour rester lisible sur le décor */
/* la flèche ne couvre que la lettre, pas l'indice ; largeurs des lettres dans LMRoman */
var C13_LARG = { "Δ": 0.83, "Σ": 0.72, v: 0.53, F: 0.65, P: 0.68, R: 0.74, f: 0.31 };
function c13vec(x, y, a, b, col, size, anchor, halo) {
  size = size || 44; b = b == null ? "" : String(b);
  let w = 0; for (const l of a) w += (C13_LARG[l] || 0.6) * size;
  const t = w + b.length * size * 0.31, x0 = anchor === "start" ? x : anchor === "end" ? x - t : x - t / 2, ya = y - size * (a === "v" ? 0.62 : 0.86), m = size * 0.04;
  return (c16t(x0, y, b ? c16s(a, b, size) : a, { size: size, fill: col }) + c16arrow(x0 - m, ya, x0 + w + m * 2, ya, col, Math.max(2, size * 0.07), size * 0.26)).replace(/<text/g, '<text stroke="' + (halo || "#eef5f8") + '" stroke-width="10" paint-order="stroke" stroke-linejoin="round"');
}
function c13M(x, y, i, o) { o = o || {}; return labT(x, y, c16s("M", i, o.size || 36), { size: o.size || 36, anchor: "middle", hand: 1, fill: o.fill }); }
function c13pt(x, y, on) { return c16dot(x, y, on ? 11 : 8, on ? LAB.or : C13.pt, null, on ? LAB.ink : null); }
function c13pres(h, ys) { return labR(0, 0, 1780, h, 26, LAB.wall) + '<path d="M0 ' + ys + " H1780 V" + (h - 26) + " Q1780 " + h + " 1754 " + h + " H26 Q0 " + h + " 0 " + (h - 26) + 'Z" fill="' + C13.herbe + '"/>' + labR(0, ys, 1780, 9, 0, C13.herbe2); }
function c13balle(x, y, r) { return c16dot(x, y, r, C13.balle, null, LAB.ink) + '<path d="M' + c16f(x - r * 0.62) + " " + c16f(y - r * 0.72) + " Q" + c16f(x + r * 0.1) + " " + c16f(y) + " " + c16f(x - r * 0.62) + " " + c16f(y + r * 0.72) + '" fill="none" stroke="#fff" stroke-width="' + c16f(r * 0.16) + '"/>'; }
/* texte HTML : flèche sur les noms de vecteurs */
function c13h(s) { return s.replace(/Δv/g, c16vh("Δv")).replace(/ΣF/g, c16vh("ΣF")); }
/* cycliste, roues posées en y = 0, centré en x = 0, tourné vers la droite */
function c13velo(a) {
  const roue = (x) => { let s = '<circle cx="' + x + '" cy="-34" r="32" fill="none" stroke="' + LAB.ink + '" stroke-width="6"/>'; for (let i = 0; i < 4; i++) { const t = a + i * Math.PI / 4; s += c16line(x - 29 * Math.cos(t), -34 - 29 * Math.sin(t), x + 29 * Math.cos(t), -34 + 29 * Math.sin(t), LAB.metal2, 2); } return s; };
  const px = 13 * Math.cos(a), py = 13 * Math.sin(a), jambe = (s, c) => labP("M-26 -108 Q" + c16f(18 + 6 * s * px / 13) + " " + c16f(-92 + s * py) + " " + c16f(-4 + s * px) + " " + c16f(-34 + s * py), null, c, 13);
  return roue(-58) + roue(58) + jambe(-1, "#1f3450") + labP("M-58 -34 L-28 -92 H36 L-4 -34 H-58 M-28 -92 L-4 -34 M36 -92 L58 -34 M36 -92 L32 -110 H50", null, LAB.or, 7) + labR(-42, -104, 32, 8, 4, LAB.ink) + jambe(1, "#2b456a") + labP("M-26 -108 Q-24 -148 8 -166", null, LAB.bl, 26) + labP("M6 -160 Q26 -138 44 -114", null, "#e9b48c", 9) + c16dot(20, -188, 18, "#e9b48c") + labP("M0 -190 Q2 -214 24 -211 Q42 -208 41 -192Z", C13.dv);
}
function c13chariot(m, dy) {
  /* caisses : une par 0,50 kg ajouté au chariot seul */
  let s = labR(-66, -48, 132, 30, 8, LAB.bl, ' stroke="' + LAB.ink + '" stroke-width="4"') + c16dot(-40, -14, 14, "#fff", null, LAB.ink) + c16dot(40, -14, 14, "#fff", null, LAB.ink);
  const n = Math.round((m - 0.5) / 0.5);
  for (let i = 0; i < n; i++) s += labR(-54 + (i % 3) * 37, -84, 33, 36, 4, LAB.or2, ' stroke="' + LAB.edge + '" stroke-width="4"');
  return s;
}
function c13nuit(h) {
  let s = labR(0, 0, 1780, h, 26, "#1f3450");
  for (let i = 0; i < 46; i++) s += '<circle cx="' + c16f(20 + 1740 * c1alea(i, 0)) + '" cy="' + c16f(16 + (h - 32) * c1alea(i, 1)) + '" r="' + (1.5 + 2 * c1alea(i, 3)).toFixed(1) + '" fill="#fff" opacity="' + (0.25 + 0.5 * c1alea(i, 5)).toFixed(2) + '"/>';
  return s;
}
function c13terre(x, y, r, id) {
  return '<clipPath id="' + id + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/></clipPath><circle cx="' + x + '" cy="' + y + '" r="' + (r + 8) + '" fill="#a5cde6" opacity="0.28"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + LAB.bl + '"/><g clip-path="url(#' + id + ')">' + labG(x, y, r / 150, labP("M-160 -70 Q-110 -120 -60 -96 Q-10 -88 -22 -48 Q-34 -20 -72 -14 Q-90 20 -120 6 Q-160 0 -160 -70Z M10 -20 Q60 -58 96 -26 Q128 6 92 52 Q70 112 40 88 Q22 46 0 28 Q-14 0 10 -20Z M-60 72 Q-30 56 -8 84 Q-6 122 -40 130 Q-76 116 -60 72Z", "#8fbf7f")) + "</g>";
}
function c13satellite(x, y) { return labG(x, y, 0.8, labR(-84, -14, 50, 28, 3, LAB.bl, ' stroke="#dbe5ea" stroke-width="3"') + labR(34, -14, 50, 28, 3, LAB.bl, ' stroke="#dbe5ea" stroke-width="3"') + c16line(-34, 0, 34, 0, "#dbe5ea", 5) + labR(-26, -26, 52, 52, 8, LAB.paper, ' stroke="' + LAB.metal2 + '" stroke-width="4"') + c16dot(0, 0, 11, LAB.or)); }

/* ------------------------------------------------------------------ */
/* a. Du vecteur vitesse moyen au vecteur vitesse                       */
/* ------------------------------------------------------------------ */
function initCh13Vitesse(cfg) {
  const H = 700, SOL = 610, K = 128, X0 = 90, VX = 5, VY = 8, TI = 0.3, G = C13.g, DT = [0.8, 0.4, 0.2, 0.1, 0.04], KV = 38;
  let k = 0, d = DT[0], vus = [0];
  const pos = (t) => [X0 + K * VX * t, SOL - 26 - K * (VY * t - G * t * t / 2)];
  const vm = (e) => [VX, VY - G * TI - G * e / 2], norme = (v) => Math.hypot(v[0], v[1]), angle = (v) => Math.atan2(v[1], v[0]) * 180 / Math.PI;
  const A0 = angle(vm(0));
  function scene() {
    d += (DT[k] - d) * 0.14; if (Math.abs(d - DT[k]) < 0.0015) d = DT[k];
    let s = c13pres(H, SOL), p = "", A = pos(TI), B = pos(TI + d), v = vm(d), t = vm(0), n = norme(t);
    for (let q = 0; q <= 1.63; q += 0.04) { const c = pos(q); p += (p ? " L" : "M") + c16f(c[0]) + " " + c16f(c[1]); }
    s += labP(p, null, LAB.soft, 4, ' stroke-dasharray="4 12"');
    /* tangente en Mi */
    s += c16line(A[0] - 150 * t[0] / n, A[1] + 150 * t[1] / n, A[0] + 440 * t[0] / n, A[1] - 440 * t[1] / n, C13.dv, 3, "14 10", 0.75) + labT(A[0] + 440 * t[0] / n + 14, A[1] - 440 * t[1] / n + 34, "tangente", { size: 32, fill: C13.dv, weight: 600 });
    /* déplacement puis vecteur vitesse */
    s += c16arrow(A[0], A[1], B[0], B[1], LAB.or2, 16, 34);
    const ex = A[0] + KV * v[0], ey = A[1] - KV * v[1];
    s += c16arrow(A[0], A[1], ex, ey, C13.v1, 8, 28);
    s += c13balle(A[0], A[1], 20) + '<g opacity="0.92">' + c13balle(B[0], B[1], 20) + "</g>";
    s += c13M(A[0] - 44, A[1] - 16, "i") + (d > 0.09 ? c13M(B[0] + 14, B[1] + 62, "i+1") : c13M(B[0] + 58, B[1] + 36, "i+1"));
    s += c13vec(ex + (d > 0.5 ? 40 : -26), ey - (d > 0.5 ? -8 : 20), "v", "i", C13.v1, 50);
    return s + labT(40, 56, "vitesse : 1 m/s", { size: 28, weight: 600, fill: LAB.soft }) + c16arrow(262, 46, 262 + KV, 46, C13.v1, 6, 16);
  }
  function fiche() {
    const D = DT[k], L = norme(vm(D)) * D;
    let b = c13vec(60, 92, "v", "i", C13.v1, 46, "middle", LAB.paper) + labT(92, 92, "=", { size: 42, hand: 1 }) + c16line(136, 80, 330, 80, LAB.ink, 4) + c16v(233, 64, [["M", "i"], ["M", "i+1"]], { size: 36, fill: LAB.ink, anchor: "middle" }) + labT(233, 122, c16s("t", "i+1", 36) + " − " + c16s("t", "i", 36), { size: 36, hand: 1, anchor: "middle" });
    b += labT(34, 204, c1i("v") + " =", { size: 38, hand: 1 }) + c1frac(176, 192, c1cs(L, 3) + " m", c1cs(D, 2) + " s", 32, 136) + labT(258, 204, "= " + c1cs(norme(vm(D)), 3) + " m/s", { size: 36, hand: 1, fill: C13.v1 });
    b += c16line(34, 254, 478, 254, LAB.paper2, 4) + labT(34, 292, "durée", { size: 27, weight: 600, fill: LAB.soft }) + labT(262, 292, "valeur", { size: 27, weight: 600, fill: LAB.soft, anchor: "middle" }) + labT(478, 292, "écart à la tangente", { size: 27, weight: 600, fill: LAB.soft, anchor: "end" }).replace("écart à la tangente", "angle*");
    DT.forEach((q, i) => {
      const y = 338 + i * 46, on = i === k;
      if (on) b += labR(24, y - 34, 464, 46, 8, "#ffe2c4");
      b += labT(34, y, c1cs(q, 2) + " s", { size: 32, weight: on ? 700 : 500 });
      if (vus.indexOf(i) >= 0) b += labT(262, y, c1cs(norme(vm(q)), 3) + " m/s", { size: 32, anchor: "middle", weight: on ? 700 : 500 }) + labT(478, y, c1nb(A0 - angle(vm(q)), 0) + "°", { size: 32, anchor: "end", weight: on ? 700 : 500 });
      else b += labT(262, y, "?", { size: 32, anchor: "middle", fill: LAB.soft }) + labT(478, y, "?", { size: 32, anchor: "end", fill: LAB.soft });
    });
    return c1fiche(650, "Vitesse moyenne", b + labT(34, 560, "* angle entre le vecteur et la tangente", { size: 25, fill: LAB.soft }));
  }
  c1scene(cfg, {
    titre: "Le vecteur vitesse devient tangent à la trajectoire quand la durée diminue", h: H, hf: 650, deckW: "96%", repos: 4, scene: scene, fiche: fiche,
    ctl: [{ type: "choix", nom: "Durée entre M<sub>i</sub> et M<sub>i+1</sub>", noms: DT.map((q) => c1cs(q, 2) + " s"), val: () => k, set: (i) => { k = i; if (vus.indexOf(i) < 0) vus.push(i); } }],
    texte: () => k === 0 ? c1texte("Durée trop longue : le déplacement coupe la trajectoire", "Le vecteur obtenu est celui de la vitesse moyenne entre les deux points. Que devient-il si M<sub>i+1</sub> se rapproche de M<sub>i</sub> ? Diminue la durée pas à pas.")
      : k < 3 ? c1texte("Le vecteur se redresse", "Sa direction se rapproche de la tangente et sa valeur se stabilise. Continue à diminuer la durée.")
      : c1texte("Le vecteur est presque tangent à la trajectoire", "Pour une durée très courte, la vitesse moyenne entre les deux points est assimilée à la vitesse en M<sub>i</sub>. Dans le tableau, la valeur change de moins en moins quand la durée diminue.")
  });
}

/* ------------------------------------------------------------------ */
/* b. Construire le vecteur variation de vitesse                        */
/* ------------------------------------------------------------------ */
/* P(i) : position en px ; V(i) : vitesse en m/s, y vers le haut */
var C13_MVT = (function () {
  const droite = (l) => { const X = [95]; l.forEach((v) => X.push(X[X.length - 1] + v * 0.5 * 100)); return { l: 1, n: l.length, dt: 0.5, kv: 40, P: (i) => [X[i], 430], V: (i) => [l[i], 0], dec: 1 }; };
  const R = 5, W = Math.PI / 6, an = (i) => Math.PI + W * i;
  const cx = 590, cy = 412, kr = 44, cer = (i) => [cx - kr * R * Math.cos(W * i), cy - kr * R * Math.sin(W * i)];
  const par = (i) => { const t = 0.2 * i; return [120 + 135 * 4.4 * t, 566 - 135 * (7 * t - 4.9 * t * t)]; };
  return [
    Object.assign(droite([2, 3, 4, 5, 6]), { n0: "Accélère", t: "Δv a le même sens que le mouvement", b: "Les positions s'écartent : la valeur de la vitesse augmente. La direction et le sens ne changent pas." }),
    Object.assign(droite([6, 5, 4, 3, 2]), { n0: "Freine", t: "Δv a le sens opposé au mouvement", b: "Les positions se resserrent : la valeur de la vitesse diminue. Le vélo avance pourtant toujours vers la droite." }),
    { c: 1, n0: "Tourne", n: 11, dt: 1, kv: 62, P: cer, V: (i) => { const a = cer(i), b = cer(i + 1); return [(b[0] - a[0]) / kr, -(b[1] - a[1]) / kr]; }, cx: cx, cy: cy, r: kr * R, t: "Δv est dirigé vers le centre du cercle", b: "La valeur de la vitesse est constante, mais sa direction change : Δv n'est pas nul. Change de position : il pointe toujours vers le centre." },
    { p: 1, n0: "Balle lancée", n: 7, dt: 0.2, kv: 36, P: par, V: (i) => { const a = par(i), b = par(i + 1); return [(b[0] - a[0]) / 27, -(b[1] - a[1]) / 27]; }, t: "Δv est vertical, vers le bas", b: "Il est le même à toutes les positions, à la montée comme à la descente. Change de position pour le vérifier." }
  ];
})();
var C13_ETAPES = ["Positions", "vecteur 1", "vecteur 2", "report", "Δv"];
function initCh13DeltaV(cfg) {
  const M = (cfg.modes || [0, 1, 2, 3]).map((i) => C13_MVT[i]), H = 730;
  let m = 0, e = 0, i = 2, t0 = -1e9, S = null;
  const nx = (a) => c1nb(a, 1), idx = (a) => a.toString();
  function decor(D) {
    if (D.l) return labR(0, 0, 1780, H, 26, LAB.wall) + labP("M0 330 H1780 V500 H0Z", LAB.wall2) + labR(0, 496, 1780, 120, 0, "#8d9aa3") + '<path d="M0 616 H1780 V' + (H - 26) + " Q1780 " + H + " 1754 " + H + " H26 Q0 " + H + " 0 " + (H - 26) + 'Z" fill="' + C13.herbe + '"/>';
    if (D.c) return labR(0, 0, 1780, H, 26, LAB.wall) + c16dot(D.cx, D.cy, D.r + 34, "#fbe6cd", null, LAB.edge) + c16dot(D.cx, D.cy, D.r - 34, LAB.wall2, null, LAB.edge) + '<circle cx="' + D.cx + '" cy="' + D.cy + '" r="' + D.r + '" fill="none" stroke="' + LAB.soft + '" stroke-width="3" stroke-dasharray="4 12"/>' + c16dot(D.cx, D.cy, 9, LAB.ink) + labT(D.cx + 18, D.cy + 38, "O", { size: 36, hand: 1 }) + labT(36, 56, "manège vu de dessus", { size: 30, weight: 600, fill: LAB.soft });
    return c13pres(H, 640);
  }
  function scene(now) {
    const D = M[m], q = c16ease((now - t0) / 800), a = D.P(i - 1), b = D.P(i), v1 = D.V(i - 1), v2 = D.V(i), kv = D.kv;
    let s = decor(D);
    for (let j = 0; j <= D.n; j++) {
      const p = D.P(j), on = j === i, near = Math.abs(j - i) < 2;
      if (D.p) s += '<g opacity="' + (near ? 1 : 0.55) + '">' + c13balle(p[0], p[1], 17) + "</g>";
      else s += c13pt(p[0], p[1] + (D.l ? 96 : 0), on);
      if (D.l) s += c13M(p[0], p[1] + 148, j, { fill: "#fff" });
      else if (D.c) { if (near || e === 0) { const hors = e && j <= i, g = Math.PI / 6 * (j - (hors ? 0.3 : 0)), z = hors ? D.r + 66 : D.r - (e ? 66 : 80); s += c13M(D.cx - z * Math.cos(g), D.cy - z * Math.sin(g) + 12, j); } }
      else if (near || e === 0) { const u = D.V(Math.min(j, D.n - 1)), n = Math.hypot(u[0], u[1]) * (j === i + 1 && e ? -1 : 1); s += c13M(p[0] - u[1] / n * 54, p[1] - u[0] / n * 46 + 12, j); }
    }
    if (D.l) s += labG(b[0], 520, 0.92, c13velo(b[0] / 30));
    if (D.c) s += labG(b[0], b[1], 1, c16dot(0, 0, 24, LAB.or, null, LAB.ink) + c16dot(0, 0, 10, "#e9b48c", null, LAB.ink));
    const y1 = 250, y2 = D.l ? 250 : 0, fl = (x, y, v, col, k, w) => c16arrow(x, y, x + v[0] * kv * k, y - v[1] * kv * k, col, w || 9, 28);
    /* nom d'un vecteur : au-delà de la pointe */
    const nom = (x, y, v, a1, b1, col, o) => { const n = Math.hypot(v[0], v[1]) || 1; return c13vec(x + v[0] * kv + (o ? o[0] : v[0] / n * 40), y - v[1] * kv + (o ? o[1] : -v[1] / n * 40 + 14), a1, b1, col, 46); };
    if (D.l) {
      const tr = (x, y) => c16line(x, 505, x, y, LAB.soft, 3, "4 10", 0.7);
      if (e >= 1) s += tr(a[0], y1) + fl(a[0], y1, v1, C13.v1, e === 1 ? q : 1) + c13vec(a[0] + v1[0] * kv / 2, y1 - 26, "v", idx(i - 1), C13.v1, 46);
      if (e >= 2) s += tr(b[0], 130) + fl(b[0], y2, v2, C13.v2, e === 2 ? q : 1) + c13vec(b[0] + v2[0] * kv + 40, y2 + 16, "v", idx(i), C13.v2, 46);
      if (e >= 3) { const u = e === 3 ? q : 1, x = a[0] + (b[0] - a[0]) * u, y = y1 + (150 - y1) * u; s += fl(x, y, v1, C13.v1, 1) + c13vec(x + v1[0] * kv + 40, y + 14, "v", idx(i - 1), C13.v1, 42); }
      if (e >= 4) { const xa = b[0] + v1[0] * kv, xb = b[0] + v2[0] * kv, yy = 200; s += c16line(xa, 150, xa, yy, C13.dv, 3, "4 8") + c16line(xb, yy, xb, y2, C13.dv, 3, "4 8") + c16arrow(xa, yy, xa + (xb - xa) * q, yy, C13.dv, 10, 22) + (q > 0.9 ? c16arrow(b[0], 316, b[0] + (xb - xa), 316, C13.dv, 11, 26) + c13vec(b[0] + (xb > xa ? 92 : -96), 330, "Δv", "", C13.dv, 48) : ""); }
      return s;
    }
    if (e >= 1) s += fl(a[0], a[1], v1, C13.v1, e === 1 ? q : 1) + (e < 3 ? nom(a[0], a[1], v1, "v", idx(i - 1), C13.v1) : "");
    if (e >= 2) s += fl(b[0], b[1], v2, C13.v2, e === 2 ? q : 1) + (e < 5 ? nom(b[0], b[1], v2, "v", idx(i), C13.v2) : "");
    if (e >= 3) { const u = e === 3 ? q : 1, x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u; s += fl(x, y, v1, C13.v1, 1) + nom(x, y, v1, "v", idx(i - 1), C13.v1); }
    if (e >= 4) {
      const A = [b[0] + v1[0] * kv, b[1] - v1[1] * kv], w = [v2[0] - v1[0], v2[1] - v1[1]];
      s += fl(A[0], A[1], w, C13.dv, q, 10) + (q > 0.9 ? fl(b[0], b[1], w, C13.dv, 1, 11) + nom(b[0], b[1], w, "Δv", "", C13.dv, D.p ? [v2[1] > 0 ? 58 : -58, 10] : null) : "");
    }
    return s;
  }
  function fiche(now) {
    const D = M[m], v1 = D.V(i - 1), v2 = D.V(i), n1 = Math.hypot(v1[0], v1[1]), n2 = Math.hypot(v2[0], v2[1]), w = [v2[0] - v1[0], v2[1] - v1[1]], nw = Math.hypot(w[0], w[1]);
    let b = "";
    const row = (y, a1, b1, col, v, ok) => c13vec(34, y, a1, b1, col, 40, "start", LAB.paper) + labT(478, y, ok ? nx(v) + " m/s" : "?", { size: 38, anchor: "end", weight: 700, fill: ok ? col : LAB.soft });
    /* construction agrandie : même origine */
    const pts = D.l ? [[0, 0], [n1, 0], [n2, 0]] : [[0, 0], v1, v2], x0 = Math.min(...pts.map((p) => p[0])), x1 = Math.max(...pts.map((p) => p[0])), y0 = Math.min(...pts.map((p) => p[1])), y1 = Math.max(...pts.map((p) => p[1]));
    const k = Math.min(330 / Math.max(0.1, x1 - x0), D.l ? 60 : 210 / Math.max(0.1, y1 - y0)), ox = 256 - k * (x0 + x1) / 2, oy = 150 + k * (y0 + y1) / 2;
    b += labR(20, 12, 472, 276, 10, "#fff", ' stroke="' + LAB.paper2 + '" stroke-width="3"');
    if (D.l) {
      if (e >= 3) b += c16arrow(ox, 96, ox + n1 * k, 96, C13.v1, 9, 26) + c13vec(ox + 40, 76, "v", idx(i - 1), C13.v1, 38, "middle", "#fff");
      if (e >= 3) b += c16arrow(ox, 226, ox + n2 * k, 226, C13.v2, 9, 26) + c13vec(ox + 40, 274, "v", idx(i), C13.v2, 38, "middle", "#fff") + c16line(ox, 80, ox, 240, LAB.soft, 3, "4 8");
      if (e >= 4) b += c16line(ox + n1 * k, 96, ox + n1 * k, 160, C13.dv, 3, "4 8") + c16line(ox + n2 * k, 160, ox + n2 * k, 226, C13.dv, 3, "4 8") + c16arrow(ox + n1 * k, 160, ox + n2 * k, 160, C13.dv, 10, 24) + c13vec(ox + (n1 + n2) / 2 * k + (n2 > n1 ? 72 : 78), 176, "Δv", "", C13.dv, 38, "middle", "#fff");
    } else if (e >= 3) {
      const X = (v) => [ox + v[0] * k, oy - v[1] * k], A = X(v1), B = X(v2);
      b += c16arrow(ox, oy, A[0], A[1], C13.v1, 9, 26) + c16arrow(ox, oy, B[0], B[1], C13.v2, 9, 26) + c16dot(ox, oy, 8, LAB.ink);
      if (e >= 4) b += c16arrow(A[0], A[1], B[0], B[1], C13.dv, 10, 26);
    }
    if (e < 3) b += labT(256, 142, "Même origine,", { size: 30, anchor: "middle", fill: LAB.soft }) + labT(256, 182, "à l'étape 3", { size: 30, anchor: "middle", fill: LAB.soft });
    b += row(346, "v", idx(i - 1), C13.v1, n1, e >= 1) + row(408, "v", idx(i), C13.v2, n2, e >= 2) + c16line(34, 430, 478, 430, LAB.ink, 4) + row(490, "Δv", "", C13.dv, nw, e >= 4);
    if (e >= 4 && !D.l) b += labT(34, 538, "Écart entre les valeurs : " + nx(Math.abs(n2 - n1)) + " m/s.", { size: 25, fill: LAB.soft, weight: 600 }) + labT(34, 570, "Ce n'est pas la valeur de Δv.", { size: 25, fill: LAB.soft, weight: 600 });
    else if (e >= 4) b += labT(34, 538, "Même direction, même sens : ici, les", { size: 25, fill: LAB.soft, weight: 600 }) + labT(34, 570, "valeurs se soustraient.", { size: 25, fill: LAB.soft, weight: 600 });
    return c1fiche(666, "Construction", b);
  }
  const aller = (n) => { e = n; t0 = performance.now(); };
  const V = (a, b) => c16vh(a) + (b === undefined ? "" : "<sub>" + b + "</sub>");
  S = c1scene(cfg, {
    titre: "Construction du vecteur variation de vitesse", h: H, hf: 666, deckW: "95%", repos: 3, scene: scene, fiche: fiche,
    ctl: [
      { type: "choix", noms: M.map((D) => D.n0), val: () => m, set: (j) => { m = j; i = 2; aller(0); } },
      { type: "pas", nom: "Position", aria: "la position", val: () => "M<sub>" + i + "</sub>", go: (d) => { i += d; t0 = -1e9; }, lim: () => [i <= 1, i >= M[m].n - 1] },
      { type: "btn", nom: "◀", go: () => aller(Math.max(0, e - 1)), off: () => e === 0 },
      { type: "btn", nom: "Étape suivante ▶", go1: 1, go: () => aller(e + 1), off: () => e === 4 }
    ],
    texte: () => {
      const D = M[m], dt = c1nb(D.dt, 1) + " s";
      return e === 0 ? c1texte("Chronophotographie : une position toutes les " + dt, "❓ Dans quel sens sera le vecteur " + V("Δv") + " en M<sub>" + i + "</sub> ? Fais une prévision, puis construis-le étape par étape.")
        : e === 1 ? c1texte("Étape 1 : la vitesse en M<sub>" + (i - 1) + "</sub>", V("v", i - 1) + " a la direction et le sens du déplacement de M<sub>" + (i - 1) + "</sub> à M<sub>" + i + "</sub>. Sa valeur est la distance parcourue divisée par " + dt + ".")
        : e === 2 ? c1texte("Étape 2 : la vitesse en M<sub>" + i + "</sub>", "Même méthode avec M<sub>" + i + "</sub> et M<sub>" + (i + 1) + "</sub>, et la même échelle de vitesse.")
        : e === 3 ? c1texte("Étape 3 : donner la même origine aux deux vecteurs", "On reporte " + V("v", i - 1) + " en M<sub>" + i + "</sub>, sans changer sa direction, son sens ni sa longueur.")
        : c1texte(c13h(D.t), "(" + V("Δv") + ")<sub>" + (i - 1) + "→" + i + "</sub> = " + V("v", i) + " − " + V("v", i - 1) + " va de la pointe de " + V("v", i - 1) + " à la pointe de " + V("v", i) + ". " + c13h(D.b));
    }
  });
}

/* ------------------------------------------------------------------ */
/* c. Somme des forces et variation de vitesse                          */
/* ------------------------------------------------------------------ */
var C13_SYS = [
  { n: "Balle lancée", m: "0,40", dv: "1,96", dt: "0,20", r: "3,9 N", s: "3,9 N", l: "poids : 0,40 × 9,8", u: ["kg", "m/s", "s"],
    q: "La balle monte puis redescend. L'action de l'air est négligée.", f: "Une seule force : le poids", fb: "Rien ne pousse la balle vers l'avant : la main ne la touche plus. La somme des forces est verticale, vers le bas.",
    t: "Δv est vertical, vers le bas, comme le poids", b: "À la montée, au sommet et à la descente, les deux vecteurs gardent la même direction et le même sens. C'est la vitesse qui change de direction." },
  { n: "Satellite", m: "500", dv: "1,97 × 10³", dt: "243", r: "4,1 × 10³ N", s: "4,1 × 10³ N", l: "attraction de la Terre", u: ["kg", "m/s", "s"], nuit: 1,
    q: "Il tourne autour de la Terre à vitesse constante en valeur.", f: "Une seule force : l'attraction de la Terre", fb: "Elle est dirigée vers le centre de la Terre, pas dans le sens du mouvement.",
    t: "Δv est dirigé vers le centre, comme la force", b: "La valeur de la vitesse ne change pas, mais sa direction change sans cesse : c'est l'effet de cette force." },
  { n: "Vélo qui freine", m: "80", dv: "1,0", dt: "0,50", r: "1,6 × 10² N", s: "1,6 × 10² N", l: "frottements du sol", u: ["kg", "m/s", "s"],
    q: "Le cycliste avance vers la droite et serre les freins.", f: "Trois forces, mais deux se compensent", fb: "Le poids et la réaction verticale du sol se compensent. Il reste les frottements, opposés au mouvement.",
    t: "Δv est opposé au mouvement, comme les frottements", b: "La vitesse est dirigée vers la droite, mais elle diminue : sa variation est dirigée vers la gauche." },
  { n: "Palet sur la glace", m: "0,16", dv: "0", dt: "0,20", r: "0 N", s: "0 N", l: "les forces se compensent", u: ["kg", "m/s", "s"],
    q: "Il glisse vers la droite. Les frottements sont négligés.", f: "Le poids et la réaction de la glace se compensent", fb: "La somme des forces est nulle, alors que le palet avance.",
    t: "Δv est nul : la vitesse ne change pas", b: "Somme des forces nulle, vitesse constante en direction, en sens et en valeur : on retrouve le principe d'inertie." }
];
function initCh13Forces(cfg) {
  const H = 740, U = cfg.containerId, KP = 130;
  let k = 0, e = 0, tA = null, S = null;
  const pb = (t) => [110 + KP * 4.4 * t, 560 - KP * (7.4 * t - 4.9 * t * t)];
  function scene(now) {
    if (tA === null) tA = now;
    const t = (now - tA) / 1000;
    let s = "", x, y, v, F, dv, forces = [], col = C13.f, halo = "#eef5f8", trace = [], obj = "";
    if (k === 0) {
      const T = 1.42, u = (t * 0.42) % (T + 0.25), q = Math.min(T, u), p = pb(q);
      s = c13pres(H, 610); x = p[0]; y = p[1];
      for (let j = 0; j * 0.2 <= q + 1e-6; j++) trace.push(pb(j * 0.2));
      v = [4.4 * 32, -(7.4 - 9.8 * q) * 32]; F = [0, 118]; forces = [["P", "", F]]; obj = c13balle(x, y, 24);
    } else if (k === 1) {
      const a = -Math.PI / 2 + t * 0.42, R = 250, cx = 590, cy = 355;
      halo = "#1f3450"; col = "#ffffff"; s = c13nuit(H) + c13terre(cx, cy, 104, U + "t") + '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 14" opacity="0.6"/>';
      x = cx + R * Math.cos(a); y = cy + R * Math.sin(a);
      for (let j = 0; j < 24; j++) trace.push([cx + R * Math.cos(j * Math.PI / 12), cy + R * Math.sin(j * Math.PI / 12)]);
      v = [-150 * Math.sin(a), 150 * Math.cos(a)]; F = [-112 * Math.cos(a), -112 * Math.sin(a)]; forces = [["F", "T/S", F]]; obj = c13satellite(x, y);
    } else if (k === 2) {
      const u = (t * 0.6) % 3.6, q = Math.min(2.8, u), X = (r) => 130 + 100 * (6 * r - r * r);
      s = labR(0, 0, 1780, H, 26, LAB.wall) + labP("M0 330 H1780 V500 H0Z", LAB.wall2) + labR(0, 496, 1780, 130, 0, "#8d9aa3") + [40, 240, 440, 640, 840, 1040, 1240, 1440, 1640].map((g) => labR(g, 566, 100, 8, 0, "#fff")).join("") + '<path d="M0 626 H1780 V' + (H - 26) + " Q1780 " + H + " 1754 " + H + " H26 Q0 " + H + " 0 " + (H - 26) + 'Z" fill="' + C13.herbe + '"/>';
      x = X(q); y = 420; for (let j = 0; j * 0.5 <= q + 1e-6; j++) trace.push([X(j * 0.5), 540]);
      v = [(6 - 2 * q) * 34, 0]; F = [-120, 0]; forces = [["P", "", [0, 128]], ["R", "", [0, -128]], ["f", "", F]]; obj = labG(x, 522, 1, c13velo(x / 30));
    } else {
      const u = (t * 0.55) % 3.1, q = Math.min(2.7, u), X = (r) => 130 + 340 * r;
      s = labR(0, 0, 1780, H, 26, LAB.wall) + '<path d="M0 440 H1780 V' + (H - 26) + " Q1780 " + H + " 1754 " + H + " H26 Q0 " + H + " 0 " + (H - 26) + 'Z" fill="#e4f3fa"/>' + labR(0, 436, 1780, 8, 0, LAB.bl2) + labP("M120 560 L330 540 M520 610 L760 588 M860 540 L1010 552", null, "#fff", 6);
      x = X(q); y = 410; for (let j = 0; j * 0.3 <= q + 1e-6; j++) trace.push([X(j * 0.3), 470]);
      v = [136, 0]; F = [0, 0]; forces = [["P", "", [0, 124]], ["R", "", [0, -124]]]; obj = labR(x - 48, y - 4, 96, 30, 9, LAB.ink) + labR(x - 48, y - 4, 96, 9, 4, LAB.soft);
    }
    trace.forEach((p) => { s += c16dot(p[0], p[1], 7, k === 1 ? "#fff" : C13.pt, 0.6); });
    s += obj;
    const G = k === 2 ? [x - 6, 420] : k === 3 ? [x, y + 11] : [x, y];
    /* vitesse, toujours affichée */
    const nv = Math.hypot(v[0], v[1]), oy = k > 1 ? 0 : 0, cv = k === 1 ? "#9fd0f2" : C13.v1;
    if (nv > 14) s += c16arrow(G[0], G[1] + oy, G[0] + v[0], G[1] + oy + v[1], cv, 7, 24) + c13vec(G[0] + v[0] + v[0] / nv * 30, G[1] + oy + v[1] + v[1] / nv * 34 + (k > 1 ? 14 : 12), "v", "", cv, 44, "middle", halo);
    if (e >= 1) forces.forEach((f) => { const n = Math.hypot(f[2][0], f[2][1]), nul = k > 1 && f[0] !== "f", w = e >= 2 && nul ? 0.35 : 1; s += "<g" + c16op(w) + ">" + c16arrow(G[0], G[1], G[0] + f[2][0], G[1] + f[2][1], col, 9, 28) + c13vec(G[0] + f[2][0] + f[2][0] / n * 44 + (f[2][0] === 0 ? 40 : 0), G[1] + f[2][1] + f[2][1] / n * 30 + (f[2][0] === 0 ? 0 : 14), f[0], f[1], col, 44, "middle", halo) + "</g>"; });
    if (e >= 2) {
      const n = Math.hypot(F[0], F[1]);
      if (n < 1) s += labT(G[0], G[1] - 220, "forces compensées : la vitesse ne change pas", { size: 34, anchor: "middle", weight: 700, fill: C13.dv });
      else { const px = -F[1] / n * 34, py = F[0] / n * 34, sg = k === 2 ? -1 : 1, a = G[0] + px * sg, b = G[1] + py * sg, cd = k === 1 ? "#ff9d86" : C13.dv; s += c16arrow(a, b, a + F[0] * 0.86, b + F[1] * 0.86, cd, 11, 30) + c13vec(a + px * sg * 1.5 + F[0] * 0.5, b + py * sg * 1.3 + F[1] * 0.5 + 12, "Δv", "", cd, 46, "middle", halo); }
    }
    return s;
  }
  function fiche() {
    const c = C13_SYS[k];
    let b = labT(34, 48, "D'un côté, les forces", { size: 30, weight: 700 });
    b += e >= 1 ? c13vec(34, 112, "ΣF", "", C13.f, 46, "start", LAB.paper) + labT(100, 112, ": " + c.s, { size: 42, hand: 1 }) + labT(34, 152, c.l, { size: 27, fill: LAB.soft, weight: 600 }) : labT(34, 112, "?", { size: 46, hand: 1, fill: LAB.soft });
    b += c16line(34, 186, 478, 186, LAB.paper2, 4) + labT(34, 236, "De l'autre, le mouvement", { size: 30, weight: 700 });
    if (e >= 2) {
      b += labT(34, 312, c1i("m") + " ×", { size: 42, hand: 1 }) + c16line(118, 300, 196, 300, LAB.ink, 4) + labT(157, 284, "Δ" + c1i("v"), { size: 40, hand: 1, anchor: "middle", fill: C13.dv }) + labT(157, 340, "Δ" + c1i("t"), { size: 40, hand: 1, anchor: "middle" });
      b += labT(34, 424, "= " + c.m + " ×", { size: 38, hand: 1 }) + c1frac(k === 1 ? 286 : 270, 412, c.dv, c.dt, 36, k === 1 ? 190 : 110) + labT(34, 510, "= " + c.r, { size: 48, hand: 1, fill: C13.dv });
      b += labR(34, 540, 444, 56, 12, "#cfe6d2", ' stroke="' + LAB.ink + '" stroke-width="4"') + labT(256, 579, "même valeur, même sens", { size: 31, anchor: "middle", weight: 700 }).replace("même valeur, même sens", k === 3 ? "les deux sont nuls" : "même valeur, même sens");
    } else b += labT(34, 312, "?", { size: 46, hand: 1, fill: LAB.soft }) + labT(34, 372, "Prévois la direction et le sens", { size: 28, fill: LAB.soft, weight: 600 }) + labT(34, 410, "de Δv avant de l'afficher.", { size: 28, fill: LAB.soft, weight: 600 });
    return c1fiche(690 - 8, "Deux calculs", b);
  }
  S = c1scene(cfg, {
    titre: "Somme des forces et variation de vitesse", h: H, hf: 682, deckW: "95%", repos: 30, relance: () => { tA = null; }, scene: scene, fiche: fiche,
    ctl: [
      { type: "choix", noms: C13_SYS.map((c) => c.n), val: () => k, set: (i) => { k = i; e = 0; tA = null; } },
      { type: "choix", noms: ["Mouvement", "1. Forces", "2. " + c16vh("Δv")], val: () => e, set: (i) => { e = i; } }
    ],
    texte: () => { const c = C13_SYS[k]; return e === 0 ? c1texte("Le mouvement", c.q + " ❓ Quelles forces s'exercent ? Dans quel sens la vitesse varie-t-elle ?") : e === 1 ? c1texte(c.f, c.fb) : c1texte(c13h(c.t), c.b); }
  });
}

/* ------------------------------------------------------------------ */
/* d. Le rôle de la masse                                               */
/* ------------------------------------------------------------------ */
function initCh13Masse(cfg) {
  const H = 700, X0 = 150, KM = 500, DT = 0.2, M1 = 0.5, F1 = 1, TF = 1.2;
  let m2 = 1, mode = 0, t0 = null, fini = false, S = null;
  const F2 = () => mode ? F1 * m2 / M1 : F1, acc = (i) => i ? F2() / m2 : F1 / M1;
  function rail(t, i) {
    const y = i ? 566 : 262, a = acc(i), q = Math.min(t, TF), X = (r) => X0 + KM * a * r * r / 2, x = X(q), m = i ? m2 : M1, F = i ? F2() : F1;
    let s = labR(60, y, 1090, 14, 6, LAB.metal) + labR(60, y, 1090, 4, 2, "#dbe5ea") + labR(96, y + 14, 16, 26, 0, LAB.metal2) + labR(1098, y + 14, 16, 26, 0, LAB.metal2);
    for (let j = 0; j * DT <= q + 1e-6; j++) s += c16dot(X(j * DT), y + 48, 8, C13.pt);
    s += labG(x, y, 1, c13chariot(m)) + labT(x, y - 58 - (m > 0.5 ? 38 : 0), c1cs(m, 2) + " kg", { size: 34, anchor: "middle", weight: 700 });
    s += c16arrow(x + 66, y - 33, x + 66 + 40 * F, y - 33, C13.f, 9, 26) + c13vec(x + 66 + 40 * F + 34, y - 18, "F", "", C13.f, 42);
    if (fini) { const x3 = X(3 * DT), L = a * DT * 340; s += c16line(x3, y + 48, x3, y + 88, LAB.soft, 3, "4 8") + c16arrow(x3, y + 88, x3 + L, y + 88, C13.dv, 10, 26) + c13vec(x3 + L + 46, y + 100, "Δv", "", C13.dv, 42) + c16dot(x3, y + 48, 11, LAB.or, null, LAB.ink); }
    return s;
  }
  function scene(now) {
    if (t0 === null) { t0 = now; fini = false; }
    const t = Math.max(0, (now - t0) / 1000 - 0.5) * 0.55;
    if (!fini && t >= TF) { fini = true; if (S) S.maj(); }
    return labR(0, 0, 1780, H, 26, LAB.wall) + labR(0, 0, 1780, 1, 0, LAB.wall) + labR(30, 356, 1140, 4, 2, LAB.wall2) + rail(t, 0) + rail(t, 1) + labT(60, 50, "une position toutes les 0,20 s", { size: 28, weight: 600, fill: LAB.soft });
  }
  function fiche() {
    let b = "";
    const bloc = (y, m, F) => {
      const dv = F * DT / m, r = fini ? "= " + c1nb(dv, 2) + " m/s" : "= ?";
      return labT(34, y, "Chariot de " + c1cs(m, 2) + " kg", { size: 30, weight: 700 }) + labT(34, y + 78, "Δ" + c1i("v") + " =", { size: 34, hand: 1, fill: C13.dv }) + c1frac(214, y + 66, c1nb(F, 1) + " × 0,20", c1cs(m, 2), 30, 150) + labT(300, y + 78, r, { size: 31, hand: 1, fill: C13.dv });
    };
    b += c16v(34, 78, [["Δv", ""]], { size: 40, fill: C13.dv }) + labT(98, 78, "=", { size: 40, hand: 1 }) + c16line(146, 66, 236, 66, LAB.ink, 4) + c16v(188, 54, [["F", ""]], { size: 36, fill: C13.f, anchor: "middle" }) + labT(188, 104, c1i("m"), { size: 38, hand: 1, anchor: "middle" }) + labT(250, 78, "× Δ" + c1i("t"), { size: 40, hand: 1 });
    b += c16line(34, 128, 478, 128, LAB.paper2, 4) + bloc(172, M1, F1) + c16line(34, 304, 478, 304, LAB.paper2, 4) + bloc(348, m2, F2());
    const ok = fini, r = c1nb(m2 / M1, 0);
    b += labR(34, 486, 444, 74, 12, ok ? "#cfe6d2" : LAB.paper2, ' stroke="' + LAB.ink + '" stroke-width="4"') + labT(256, 534, ok ? (mode ? "force × " + r + ", même Δv" : "masse × " + r + ", Δv ÷ " + r) : "à toi de prévoir", { size: 34, anchor: "middle", hand: 1 });
    return c1fiche(650, "Deux chariots", b);
  }
  const rejoue = () => { t0 = null; fini = false; };
  S = c1scene(cfg, {
    titre: "Rôle de la masse : deux chariots tirés sur un rail", h: H, hf: 650, deckW: "96%", repos: 6, relance: () => { rejoue(); if (S) S.maj(); }, scene: scene, fiche: fiche,
    ctl: [
      { type: "choix", noms: ["Même force", "Même variation de vitesse"], val: () => mode, set: (i) => { mode = i; rejoue(); } },
      { type: "pas", nom: "Second chariot", aria: "la masse du second chariot", val: () => c1nb(m2, 1) + " kg", go: (d) => { m2 = Math.max(1, Math.min(2, m2 + d * 0.5)); rejoue(); }, lim: () => [m2 <= 1, m2 >= 2] },
      { type: "btn", nom: "▶ Rejouer", go1: 1, go: rejoue }
    ],
    texte: () => {
      const r = c1nb(m2 / M1, 0);
      return !fini ? c1texte(mode ? "Obtenir la même variation de vitesse" : "Deux chariots, la même force", mode ? "Le second chariot est " + r + " fois plus lourd. ❓ Quelle force faut-il pour que les deux restent côte à côte ?" : "Le second chariot est " + r + " fois plus lourd. Les frottements sont négligés. ❓ Lequel sera devant ?")
        : mode ? c1texte("Il faut une force " + r + " fois plus grande", "Pour obtenir la même variation de vitesse sur un système plus massif, la somme des forces doit avoir une plus grande valeur.")
        : c1texte("Masse × " + r + " : la variation de vitesse est divisée par " + r, "À somme des forces égale, plus la masse est grande, plus la variation de vitesse est petite. Le mouvement est plus difficile à modifier : c'est l'inertie.");
    }
  });
}
