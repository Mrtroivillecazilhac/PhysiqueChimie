/* ================================================================== */
/* Chapitre 11 de 1ère spé : forces et champs                          */
/* À charger après animations-common.js, animations-ch16.js (paillasse) */
/* et animations-ch1.js (c1scene : scène, commandes, fiche, repos).    */
/*   initCh11Electrisation, initCh11Interaction, initCh11Distance,     */
/*   initCh11Carte : appelées avec ({ containerId, deck }) sur un <div> */
/* ================================================================== */
var C11 = { plus: "#d4492f", moins: "#3178b4", nuit: "#1f3450", nuit2: "#2b456a", force: "#21343d", champ: "#e0701a", masse: "#ee8434" };

/* petite charge dessinée dans la matière */
function c11q(x, y, s, r, op) {
  r = r || 15;
  return "<g" + c16op(op) + ">" + '<circle cx="' + c16f(x) + '" cy="' + c16f(y) + '" r="' + r + '" fill="' + (s > 0 ? C11.plus : C11.moins) + '"/>' + c16line(x - r * 0.52, y, x + r * 0.52, y, "#fff", r * 0.26) + (s > 0 ? c16line(x, y - r * 0.52, x, y + r * 0.52, "#fff", r * 0.26) : "") + "</g>";
}
function c11vec(x, y, a, b, o) { o = o || {}; return c16v(x, y, [[a, b]], { size: o.size || 44, fill: o.fill || LAB.ink, anchor: o.anchor }); }
function c11ciel(h) {
  let s = labR(0, 0, 1780, h, 26, C11.nuit);
  for (let i = 0; i < 46; i++) { const X = 20 + 1740 * c1alea(i, 0), Y = 16 + (h - 32) * c1alea(i, 1); if (Y < 230 && X < 1200) continue; s += '<circle cx="' + c16f(X) + '" cy="' + c16f(Y) + '" r="' + (1.5 + 2 * c1alea(i, 3)).toFixed(1) + '" fill="#fff" opacity="' + (0.25 + 0.5 * c1alea(i, 5)).toFixed(2) + '"/>'; }
  return s;
}
function c11terre(x, y, r, id) {
  x = +x; y = +y; r = +r;
  return '<clipPath id="' + id + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/></clipPath><circle cx="' + x + '" cy="' + y + '" r="' + (r + 9) + '" fill="#a5cde6" opacity="0.28"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + LAB.bl + '"/><g clip-path="url(#' + id + ')">' +
    labG(x, y, r / 150, labP("M-160 -70 Q-110 -120 -60 -96 Q-10 -88 -22 -48 Q-34 -20 -72 -14 Q-90 20 -120 6 Q-160 0 -160 -70Z M10 -20 Q60 -58 96 -26 Q128 6 92 52 Q70 112 40 88 Q22 46 0 28 Q-14 0 10 -20Z M-60 72 Q-30 56 -8 84 Q-6 122 -40 130 Q-76 116 -60 72Z M52 -128 Q92 -132 112 -96 Q82 -78 54 -96Z", "#8fbf7f")) + "</g>" + '<path d="M' + (x + r * 0.35) + " " + (y - r * 0.94) + " A" + r + " " + r + " 0 0 1 " + (x + r * 0.35) + " " + (y + r * 0.94) + " A" + r * 1.3 + " " + r * 1.3 + " 0 0 0 " + (x + r * 0.35) + " " + (y - r * 0.94) + 'Z" fill="#21343d" opacity="0.22"/>';
}

/* ------------------------------------------------------------------ */
/* a. Électriser un corps : frottement, contact, influence              */
/* ------------------------------------------------------------------ */
var C11_ELEC = [
  { n: "Frottement", dep: "La règle et la laine sont neutres", depb: "Chacune contient autant de charges + que de charges −. Que se passe-t-il quand on les frotte ?", t: "Des électrons passent de la laine à la règle", b: "La règle gagne des électrons : elle est chargée négativement. La laine en perd autant : elle est chargée positivement. Les charges + ne bougent pas." },
  { n: "Contact", dep: "La règle chargée s'approche de la boule neutre", depb: "La boule est métallique : ses électrons peuvent se déplacer. Que fera-t-elle après le contact ?", t: "La boule prend une charge de même signe, puis elle est repoussée", b: "Une partie des électrons en excès passe de la règle à la boule. Les deux corps sont maintenant négatifs : ils se repoussent." },
  { n: "Influence", dep: "La règle chargée s'approche, sans contact", depb: "La boule est neutre et le restera : aucun électron ne passe de la règle à la boule. Sera-t-elle attirée, repoussée, ou immobile ?", t: "Neutre, la boule est pourtant attirée", b: "Ses électrons sont repoussés vers le côté opposé à la règle. Le côté proche, positif, est attiré plus fortement que le côté éloigné, négatif, n'est repoussé." }
];
function initCh11Electrisation(cfg) {
  let k = 0, t0 = null, fini = false, S = null;
  const YB = 610, H = 720, FIN = [5.4, 4.6, 3.6];
  const BP = [[-42, -34], [12, -34], [-60, 2], [-6, 2], [-42, 38], [12, 38]], BM = [[-15, -34], [39, -34], [-33, 2], [21, 2], [-15, 38], [39, 38]], BI = [[36, -60], [60, -36], [69, -12], [69, 12], [60, 36], [36, 60]];
  const regle = (x0, x1, y) => labR(x0 + 6, y - 40, x1 - x0, 92, 12, "rgba(33,52,61,0.14)") + labR(x0, y - 46, x1 - x0, 92, 12, "#f3dc98", ' stroke="#b98a2c" stroke-width="4"');
  function frotte(t) {
    const x0 = 130, x1 = 1050, y = 330, p = c16clamp((t - 0.7) / 4), xl = 590 + 215 * Math.sin(p * Math.PI * 6), n = 6;
    let s = regle(x0, x1, y);
    for (let i = 0; i < 9; i++) s += c11q(x0 + 62 + i * 100, y + 20, 1) + c11q(x0 + 98 + i * 100, y + 20, -1);
    /* chiffon de laine */
    const yl = y - 116, l = (i) => [xl - 132 + (i % 6) * 53, yl - 30 + (i < 6 ? 0 : 42)];
    s += labP("M" + c16f(xl - 172) + " " + (yl + 62) + " Q" + c16f(xl - 196) + " " + (yl - 30) + " " + c16f(xl - 150) + " " + (yl - 74) + " Q" + c16f(xl - 80) + " " + (yl - 104) + " " + c16f(xl) + " " + (yl - 82) + " Q" + c16f(xl + 90) + " " + (yl - 108) + " " + c16f(xl + 152) + " " + (yl - 70) + " Q" + c16f(xl + 198) + " " + (yl - 20) + " " + c16f(xl + 170) + " " + (yl + 62) + " Q" + c16f(xl) + " " + (yl + 84) + " " + c16f(xl - 172) + " " + (yl + 62) + "Z", "#c9a0b8", "#94647f", 5);
    for (let i = 0; i < 12; i++) if (i % 2 === 0) { const q = l(i); s += c11q(q[0], q[1], 1); }
    for (let i = 0; i < n; i++) {
      const q = l(2 * i + 1), u = c16ease((p * (n + 1) - i) / 1), fx = x0 + 112 + i * 140, fy = y - 24;
      s += c11q(q[0] + (fx - q[0]) * u, q[1] + (fy - q[1]) * u, -1, u > 0 && u < 1 ? 18 : 15);
    }
    s += labT(xl, yl - 116, "laine", { size: 38, anchor: "middle", hand: 1 }) + labT(x0 + 6, y + 96, "règle en plastique (isolant)", { size: 36, hand: 1 });
    return s;
  }
  function pendule(t) {
    const inf = k === 2, px = 720, py = 92, L = 330, r = 88, y = py + L;
    const app = c16ease((t - 0.3) / 1.1), tch = inf ? 0 : c16clamp((t - 1.5) / 1.1), t1 = inf ? 2.0 : 2.7, dv = t > t1 ? 1 - Math.exp(-(t - t1) * 1.9) * Math.cos((t - t1) * 5) : 0;
    const a = (inf ? -7.5 : 19) * dv * Math.PI / 180, bx = px + L * Math.sin(a), by = py + L * Math.cos(a);
    const tip = (inf ? px - r - 100 : px - r) - 330 * (1 - app);
    let s = "";
    /* potence */
    s += labG(1000, YB, 1, labShadow(130)) + labR(890, YB - 18, 220, 20, 8, LAB.metal2) + labR(992, 74, 16, YB - 88, 6, LAB.metal) + labR(px - 14, 74, 300, 14, 6, LAB.metal);
    s += c16line(px, 88, px, y + 120, LAB.soft, 3, "4 12", 0.6) + c16line(px, py, bx, by - r + 4, LAB.ink, 4);
    s += '<circle cx="' + c16f(bx) + '" cy="' + c16f(by) + '" r="' + r + '" fill="#dbe5ea" stroke="' + LAB.metal2 + '" stroke-width="5"/>';
    BP.forEach((p) => { s += c11q(bx + p[0], by + p[1], 1, 12); });
    const sep = inf ? c16ease((t - 1.0) / 0.9) : 0;
    /* influence : les électrons glissent vers la droite */
    BM.forEach((p, i) => { const g = BI[[1, 0, 2, 3, 4, 5][i]], cx = p[0] + (g[0] - p[0]) * sep, cy = p[1] + (g[1] - p[1]) * sep; s += c11q(bx + cx, by + cy, -1, 12); });
    const re = regle(tip - 520, tip, y);
    s += re;
    for (let i = 0; i < 10; i++) {
      const X = tip - 34 - i * 50, Y = y - 20 + (i % 2) * 40;
      if (i < 3 && !inf) {
        const u = c16ease(tch * 3 - i), g = [[-2, -66], [58, 2], [-2, 70]][i];
        s += c11q(X + (bx + g[0] - X) * u, Y + (by + g[1] - Y) * u, -1, 15 - 3 * u);
      } else s += c11q(X, Y, -1);
    }
    s += labT(Math.max(40, tip - 512), y + 100, "règle chargée", { size: 36, hand: 1 }) + labT(px + 104, y + 132, "boule métallique", { size: 36, hand: 1 });
    if (dv > 0.6 && inf) s += c16arrow(bx, by - r - 26, bx - 92, by - r - 26, C11.force, 8, 26) + c11vec(bx - 104, by - r - 44, "F", "", { anchor: "middle", size: 42 });
    if (dv > 0.6 && !inf) s += c16arrow(bx, by - r - 26, bx + 104, by - r - 26, C11.force, 8, 26) + c11vec(bx + 92, by - r - 44, "F", "", { anchor: "middle", size: 42 });
    return s;
  }
  function scene(now) {
    if (t0 === null) { t0 = now; fini = false; }
    const t = (now - t0) / 1000;
    if (!fini && t > FIN[k] - 0.8) { fini = true; if (S) S.maj(); }
    return labRoom(YB, H) + (k ? pendule(t) : frotte(t));
  }
  function fiche(now) {
    const t = t0 === null ? 0 : (now - t0) / 1000, p = k === 0 ? c16clamp((t - 0.7) / 4) : k === 1 ? c16clamp((t - 1.5) / 1.1) : 0;
    const n = k === 0 ? Math.round(6 * p) : Math.round(3 * p), sg = (v) => v > 0 ? "+" + v + " e" : v < 0 ? "−" + -v + " e" : "0";
    const L = k === 0 ? [["laine", n], ["règle", -n]] : [["règle", -10 + n], ["boule", -n]], tot = L[0][1] + L[1][1];
    let b = "";
    L.forEach((l, i) => {
      const y = 78 + i * 112, w = Math.abs(l[1]) * 17, col = l[1] > 0 ? C11.plus : C11.moins;
      b += labT(34, y, l[0], { size: 42, hand: 1 }) + labT(478, y, sg(l[1]), { size: 44, anchor: "end", weight: 700, fill: l[1] ? col : LAB.soft }) + c16line(256, y + 18, 256, y + 56, LAB.ink, 4) + labR(l[1] < 0 ? 256 - w : 256, y + 22, w, 30, 4, col);
    });
    b += c16line(34, 296, 478, 296, LAB.ink, 4) + labT(34, 352, "total", { size: 42, hand: 1 }) + labT(478, 352, sg(tot), { size: 44, anchor: "end", weight: 700 }) + labT(34, 404, "La charge totale est conservée.", { size: 28, weight: 600, fill: LAB.soft }) + c11q(50, 456, 1, 17) + labT(80, 466, "noyaux, fixes", { size: 28 }) + c11q(50, 506, -1, 17) + labT(80, 516, "électrons, mobiles", { size: 28 });
    return c1fiche(614, "Bilan des charges", b);
  }
  S = c1scene(cfg, {
    titre: "Électrisation par frottement, par contact et par influence", h: H, hf: 614, deckW: "97%", repos: 9, relance: () => { t0 = null; fini = false; if (S) S.maj(); }, scene: scene, fiche: fiche,
    ctl: [{ type: "choix", noms: C11_ELEC.map((e) => e.n), val: () => k, set: (i) => { k = i; t0 = null; fini = false; } }, { type: "btn", nom: "▶ Rejouer", go1: 1, go: () => { t0 = null; fini = false; } }],
    texte: () => { const e = C11_ELEC[k]; return fini ? c1texte(e.t, e.b) : c1texte(e.dep, e.depb); }
  });
}

/* ------------------------------------------------------------------ */
/* b. Deux interactions, une même loi                                   */
/* ------------------------------------------------------------------ */
function initCh11Interaction(cfg) {
  const H = 720, U = cfg.containerId;
  let elec = 0, A = 2, B = 2, D = 2, sA = 1, sB = 1, vA = 2, vB = 2, vD = 2, vS = 1;
  const attr = () => !elec || sA !== sB, F = () => A * B / (D * D);
  function scene() {
    vA += (A - vA) * 0.25; vB += (B - vB) * 0.25; vD += (D - vD) * 0.25;
    if (Math.abs(vA - A) + Math.abs(vB - B) + Math.abs(vD - D) < 0.02) { vA = A; vB = B; vD = D; }
    const sens = attr() ? 1 : -1; vS += (sens - vS) * 0.25; if (Math.abs(vS - sens) < 0.02) vS = sens;
    const f = vA * vB / (vD * vD), sep = 240 * vD, xa = 595 - sep / 2, xb = 595 + sep / 2, y = elec ? 300 : 320, ra = 34 + 9 * vA, rb = 34 + 9 * vB;
    let s = "", ink = elec ? LAB.ink : "#fff";
    if (elec) {
      s += labRoom(610, H);
      [[xa, ra, sA, "A"], [xb, rb, sB, "B"]].forEach((q) => {
        s += labG(q[0], 612, 1, labShadow(92)) + labR(q[0] - 76, 592, 152, 20, 8, LAB.metal2) + labR(q[0] - 8, y, 16, 296, 4, "#e6edf0", ' stroke="' + LAB.line + '" stroke-width="3"') + c16dot(q[0], y, c16f(q[1]), q[2] > 0 ? "#f0a08f" : "#a5cde6", null, q[2] > 0 ? C11.plus : C11.moins);
        const n = Math.round(q === undefined ? 0 : (q[3] === "A" ? A : B)) * 2;
        for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n - Math.PI / 2; s += c11q(q[0] + (q[1] - 18) * Math.cos(a), y + (q[1] - 18) * Math.sin(a), q[2], 12); }
        s += labT(q[0], 560, q[3], { size: 46, anchor: "middle", hand: 1 }).replace("<text", '<text stroke="' + LAB.wall2 + '" stroke-width="14" paint-order="stroke"');
      });
    } else {
      s += c11ciel(H);
      s += c11terre(c16f(xa), y, c16f(ra + 10), U + "ta") + c16dot(xb, y, c16f(rb + 10), "#d9b08c") + c16dot(xb - rb * 0.3, y - rb * 0.25, c16f(rb * 0.2), "#b98d68") + c16dot(xb + rb * 0.35, y + rb * 0.3, c16f(rb * 0.26), "#b98d68") + c16dot(xb + rb * 0.1, y - rb * 0.6, c16f(rb * 0.13), "#b98d68");
      s += labT(xa, y + ra + 62, "A", { size: 46, anchor: "middle", hand: 1, fill: "#fff" }) + labT(xb, y + rb + 62, "B", { size: 46, anchor: "middle", hand: 1, fill: "#fff" });
    }
    /* droite des centres, vecteur unitaire */
    s += c16line(60, y, 1130, y, ink, 3, "3 14", 0.5);
    /* forces : même valeur, sens opposés */
    const max = vS > 0 ? sep / 2 - 14 : 190, L0 = 100 * f, L = Math.min(L0, Math.max(30, max)) * vS, cF = elec ? LAB.ink : "#ffd08a";
    if (!elec) { const g = Math.sign(L) * 9; s += c16arrow(xb + g, y, xb - L - g, y, C11.nuit, 20, 48) + c16arrow(xa - g, y, xa + L + g, y, C11.nuit, 20, 48); }
    s += c16arrow(xb, y, xb - L, y, cF, 9, 30) + c16arrow(xa, y, xa + L, y, cF, 9, 30) + c16dot(xa, y, 9, cF) + c16dot(xb, y, 9, cF);
    const ly = y - Math.max(ra, rb) - 46;
    s += c11vec(xb, ly, "F", "A/B", { anchor: "middle", fill: cF, size: 48 }) + c11vec(xa, ly, "F", "B/A", { anchor: "middle", fill: cF, size: 48 });
    /* cotes en haut */
    const yc = 74;
    s += c16line(xa, yc - 14, xa, yc + 14, ink, 4) + c16line(xb, yc - 14, xb, yc + 14, ink, 4) + c16arrow(595, yc, xa + 3, yc, ink, 4, 18) + c16arrow(595, yc, xb - 3, yc, ink, 4, 18) + labT(595, yc - 18, c1i("d") + " = " + c1nb(D, 1) + " " + c1i("d") + "₀", { size: 38, anchor: "middle", fill: ink, hand: 1 });
    s += c16arrow(xa, 480, xa + 92, 480, C11.champ, 7, 24) + c11vec(xa + 104, 492, "u", "A→B", { fill: elec ? "#b4500f" : "#ffb068", size: 38 });
    if (L0 > Math.max(30, max) + 1) s += labT(595, H - 24, "flèches raccourcies : elles devraient être plus longues", { size: 30, anchor: "middle", weight: 600, fill: elec ? LAB.ink : "#ffd08a" });
    return s;
  }
  function fiche() {
    const c = elec ? "q" : "m", at = attr(), sup = (x, y, a, b) => labT(x, y, a, { size: 46, hand: 1 }) + labT(x, y, b, { size: 46, hand: 1 });
    let b = c11vec(30, 104, "F", "A/B", { size: 46 }) + labT(142, 104, "= " + (elec ? c1i("k") : "−" + c1i("G")), { size: 40, hand: 1 });
    b += c1frac(elec ? 292 : 330, 92, c16s(c1i(c), "A", 38) + " " + c16s(c1i(c), "B", 38), c1i("d") + "²", 36, 112) + c11vec(elec ? 362 : 398, 104, "u", "A→B", { size: 38, fill: "#b4500f" });
    b += c16line(34, 160, 478, 160, LAB.paper2, 4) + labT(34, 206, "valeur commune des deux forces", { size: 28, weight: 600, fill: LAB.soft });
    b += labT(34, 284, c1i("F") + " = ", { size: 46, hand: 1 }) + c1frac(206, 268, A + " × " + B, c1nb(D, 1) + "²", 40, 130) + labT(290, 284, c16s(c1i("F"), "0", 46), { size: 46, hand: 1 });
    b += labT(34, 378, "= " + c1nb(F(), 2) + " " + c16s(c1i("F"), "0", 58), { size: 58, hand: 1, fill: C1.brun });
    b += labR(34, 416, 444, 74, 12, at ? "#cfe6d2" : "#f6cfc4", ' stroke="' + LAB.ink + '" stroke-width="4"') + labT(256, 466, at ? "attraction" : "répulsion", { size: 42, anchor: "middle", hand: 1 });
    b += labT(34, 534, "F₀ : valeur pour 1 × 1, à d₀", { size: 26, fill: LAB.soft });
    return c1fiche(636, elec ? "Loi de Coulomb" : "Loi de gravitation", b);
  }
  const unit = () => elec ? "q₀" : "m₀";
  c1scene(cfg, {
    titre: "Forces d'interaction gravitationnelle et électrostatique", h: H, hf: 636, deckW: "96%", repos: 3, scene: scene, fiche: fiche,
    ctl: [
      { type: "choix", noms: ["Gravitation", "Électrostatique"], val: () => elec, set: (i) => { elec = i; } },
      { type: "pas", nom: "A", aria: "A", val: () => (elec ? (sA > 0 ? "+" : "−") : "") + A + " " + unit(), go: (d) => { if (elec) { let v = sA * A + d; if (v === 0) v = d; sA = v > 0 ? 1 : -1; A = Math.min(3, Math.abs(v)); } else A = Math.max(1, Math.min(3, A + d)); }, lim: () => elec ? [sA * A <= -3, sA * A >= 3] : [A <= 1, A >= 3] },
      { type: "pas", nom: "B", aria: "B", val: () => (elec ? (sB > 0 ? "+" : "−") : "") + B + " " + unit(), go: (d) => { if (elec) { let v = sB * B + d; if (v === 0) v = d; sB = v > 0 ? 1 : -1; B = Math.min(3, Math.abs(v)); } else B = Math.max(1, Math.min(3, B + d)); }, lim: () => elec ? [sB * B <= -3, sB * B >= 3] : [B <= 1, B >= 3] },
      { type: "pas", nom: "<em>d</em>", aria: "la distance", val: () => c1nb(D, 1) + " d₀", go: (d) => { D = Math.max(1, Math.min(3, D + d * 0.5)); }, lim: () => [D <= 1, D >= 3] }
    ],
    texte: () => elec
      ? c1texte(attr() ? "Charges de signes opposés : elles s'attirent" : "Charges de même signe : elles se repoussent", "Le produit q<sub>A</sub> × q<sub>B</sub> est " + (attr() ? "négatif : la force exercée par A sur B est de sens opposé à celui de " : "positif : la force exercée par A sur B a le même sens que ") + c16vh("u") + ". Change le signe d'une charge, puis celui des deux.")
      : c1texte("Deux masses s'attirent toujours", "Les masses sont positives : le signe − de la formule suffit à dire que la force exercée par A sur B est dirigée vers A. Les deux forces ont toujours la même valeur, même si les masses sont différentes.")
  });
}

/* ------------------------------------------------------------------ */
/* c. S'éloigner de la Terre : le champ diminue en 1/d²                 */
/* ------------------------------------------------------------------ */
function initCh11Distance(cfg) {
  const H = 640, R = 150, X0 = 190, Y = 330, G0 = 9.8, U = cfg.containerId;
  let n = 1, v = 1, vu = [1], S = null;
  const val = (d) => c1cs(G0 / (d * d), 2);
  function scene() {
    v += (n - v) * 0.16; if (Math.abs(v - n) < 0.01) v = n;
    let s = c11ciel(H);
    s += c16line(X0, Y, 1150, Y, "#fff", 3, "3 14", 0.45) + c11terre(X0, Y, R, U + "t") + c16dot(X0, Y, 7, "#fff");
    for (let i = 1; i <= 5; i++) {
      const x = X0 + R * i + (i === 1 ? 0 : 0), on = vu.indexOf(i) >= 0;
      s += c16line(x, Y + 176, x, Y + 200, "#fff", 4) + labT(x, Y + 244, i === 1 ? c16s("R", "T", 38) : i + c16s("R", "T", 38), { size: 38, anchor: "middle", hand: 1, fill: i === n ? "#ffd08a" : "#fff" });
      if (on && Math.abs(v - i) > 0.02) s += c16arrow(x, Y, x - 150 / (i * i), Y, "#ffb068", 8, 26, 0.45);
    }
    s += c16arrow(X0, Y + 188, X0 + R * 5 + 50, Y + 188, "#fff", 4, 20) + labT(X0, Y + 244, "0", { size: 38, anchor: "middle", hand: 1, fill: "#fff" }) + labT(X0 + R * 5 + 62, Y + 200, c1i("d"), { size: 46, hand: 1, fill: "#fff" });
    /* sonde */
    const x = X0 + R * v;
    s += c16line(x, Y, x, Y + 176, "#ffd08a", 3, "6 10", 0.8) + c16arrow(x, Y, x - 150 / (v * v), Y, "#ffb068", 11, 34);
    s += labG(x, Y - 62, 1, c16line(0, 24, 0, 58, "#dbe5ea", 5) + labR(-84, -14, 50, 28, 3, LAB.bl, ' stroke="#dbe5ea" stroke-width="3"') + labR(34, -14, 50, 28, 3, LAB.bl, ' stroke="#dbe5ea" stroke-width="3"') + c16line(-34, 0, 34, 0, "#dbe5ea", 5) + labR(-26, -26, 52, 52, 8, LAB.paper, ' stroke="' + LAB.metal2 + '" stroke-width="4"') + c16dot(0, 0, 11, LAB.or));
    s += c16dot(x, Y, 8, "#fff") + c11vec(x, Y - 116, "𝒢", "", { anchor: "middle", fill: "#ffb068", size: 54 });
    return s + labT(40, 56, "flèches à l'échelle", { size: 32, fill: "#dcecf4", weight: 600 });
  }
  function fiche() {
    const gx = 92, gy = 376, X = (d) => gx + (d - 0.6) / 4.7 * 372, Yy = (g) => gy - g / 10.4 * 316;
    let b = "";
    [2, 4, 6, 8, 10].forEach((g) => { b += c16line(gx, Yy(g), 474, Yy(g), LAB.paper2, 3) + labT(gx - 12, Yy(g) + 9, g, { size: 27, anchor: "end", weight: 600 }); });
    if (vu.length > 2) { let d = ""; for (let q = 0.985; q <= 5.2; q += 0.08) d += (d ? " L" : "M") + c16f(X(q)) + " " + c16f(Yy(G0 / (q * q))); b += labP(d, null, LAB.bl, 5, ' opacity="0.6"'); }
    b += c16arrow(gx, gy, 494, gy, LAB.ink, 5, 18) + c16arrow(gx, gy, gx, 22, LAB.ink, 5, 18) + labT(gx + 16, 40, "𝒢 (N/kg)", { size: 32, hand: 1 });
    for (let i = 1; i <= 5; i++) b += c16line(X(i), gy, X(i), gy + 10, LAB.ink, 4) + labT(X(i), gy + 40, i, { size: 28, anchor: "middle", weight: 600 });
    b += labT(480, gy + 78, "d / " + c16s("R", "T", 30), { size: 30, anchor: "end", hand: 1 });
    vu.forEach((i) => { b += c16dot(X(i), Yy(G0 / (i * i)), i === n ? 14 : 10, i === n ? LAB.red : LAB.or, null, LAB.ink); });
    return c1fiche(546, "𝒢 = " + val(n) + " N/kg", b);
  }
  S = c1scene(cfg, {
    titre: "Champ de gravitation de la Terre selon la distance", h: H, hf: 546, deckW: "97%", repos: 3, scene: scene, fiche: fiche,
    ctl: [{ type: "choix", nom: "Distance au centre de la Terre", noms: ["R<sub>T</sub>", "2 R<sub>T</sub>", "3 R<sub>T</sub>", "4 R<sub>T</sub>", "5 R<sub>T</sub>"], val: () => n - 1, set: (i) => { n = i + 1; if (vu.indexOf(n) < 0) vu.push(n); } }],
    texte: () => n === 1
      ? c1texte("Au sol, le champ vaut 9,8 N/kg", "La sonde s'éloigne à deux fois cette distance du centre de la Terre. Le champ sera-t-il divisé par 2 ? Vérifie.")
      : c1texte("Distance multipliée par " + n + " : champ divisé par " + n + "² = " + n * n, "9,8 / " + n * n + " = " + val(n) + " N/kg. Le champ électrostatique d'une charge ponctuelle suit la même loi en 1/d².")
  });
}

/* ------------------------------------------------------------------ */
/* d. Cartographier un champ : vecteurs, lignes, force sur une charge   */
/* ------------------------------------------------------------------ */
/* s : sources [x, y, signe] ; pour une masse, le champ est dirigé vers elle */
var C11_SRC = [
  { n: "Masse", s: [[590, 360, -1]], m: 1, t: "Le champ de gravitation est dirigé vers la masse", b: "Les lignes de champ convergent vers la masse. Aucune masse ne repousse : on ne trouve jamais de lignes de champ de gravitation qui en partent." },
  { n: "Charge +", s: [[590, 360, 1]], t: "Le champ s'éloigne de la charge positive", b: "Les lignes de champ divergent. Une charge test positive est repoussée, une charge négative est attirée." },
  { n: "Charge −", s: [[590, 360, -1]], t: "Le champ est dirigé vers la charge négative", b: "Les lignes de champ convergent. Change le signe de la charge test : le champ reste le même, seule la force change de sens." },
  { n: "+ et −", s: [[390, 360, 1], [790, 360, -1]], t: "Les lignes partent de la charge + et arrivent à la charge −", b: "En chaque point, le champ est la somme vectorielle des champs créés par les deux charges. Il est tangent à la ligne de champ." },
  { n: "+ et +", s: [[390, 360, 1], [790, 360, 1]], t: "Deux charges positives : les lignes s'évitent", b: "Juste au milieu, les deux champs se compensent : le champ est nul. Place M à cet endroit pour le vérifier." },
  { n: "Condensateur", s: [], c: 1, t: "Entre les plaques, le champ est uniforme", b: "Il a la même direction, le même sens et la même valeur en tout point. Il est perpendiculaire aux plaques, orienté de la plaque + vers la plaque −." }
];
function initCh11Carte(cfg) {
  const H = 720, X1 = 1180, PG = 230, PD = 950, PH = 96, PB = 624, U = cfg.containerId, cache = {};
  const PRE = [[800, 210], [350, 520], [590, 170], [700, 470], [590, 360], [470, 250]];
  let k = 1, vue = 0, q = 1, M = [800, 210], ip = 0, bouge = false, S = null;
  /* champ en unités de E0, valeur à 200 px d'une charge */
  function E(x, y) {
    const c = C11_SRC[k];
    if (c.c) return x > PG && x < PD && y > PH && y < PB ? [1, 0] : [0, 0];
    let ex = 0, ey = 0;
    c.s.forEach((p) => { const dx = x - p[0], dy = y - p[1], r2 = Math.max(400, dx * dx + dy * dy), a = p[2] * 40000 / (r2 * Math.sqrt(r2)); ex += a * dx; ey += a * dy; });
    return [ex, ey];
  }
  /* ligne de champ à partir de (x, y), dans le sens w */
  function ligne(x, y, w) {
    const l = [[x, y]], c = C11_SRC[k], u = (a, b) => { const e = E(a, b), n = Math.hypot(e[0], e[1]) || 1e-9; return [w * e[0] / n, w * e[1] / n]; };
    for (let i = 0; i < 420; i++) {
      const a = u(x, y), b = u(x + 4 * a[0], y + 4 * a[1]);
      x += 8 * b[0]; y += 8 * b[1];
      l.push([x, y]);
      if (x < -60 || x > 1290 || y < -160 || y > 880 || c.s.some((p) => Math.hypot(x - p[0], y - p[1]) < 40)) break;
    }
    return l;
  }
  const trace = (l) => "M" + l.map((p) => c16f(p[0]) + " " + c16f(p[1])).join(" L");
  function pointe(l, i, w, col, h) { const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)], p = l[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = w * (b[0] - a[0]) / d, uy = w * (b[1] - a[1]) / d; return c16arrow(p[0] - ux * h / 2, p[1] - uy * h / 2, p[0] + ux * h / 2, p[1] + uy * h / 2, col, 4, h); }
  function fond() {
    const id = k + "-" + vue;
    if (cache[id]) return cache[id];
    const c = C11_SRC[k], col = c.m ? "#b4500f" : "#5b7f93";
    let s = "";
    if (vue === 0) {
      for (let y = 60; y <= 680; y += 75) for (let x = 60; x <= 1140; x += 80) {
        if (c.s.some((p) => Math.hypot(x - p[0], y - p[1]) < 72)) continue;
        const e = E(x, y), n = Math.hypot(e[0], e[1]);
        if (c.c && (x < PG + 40 || x > PD - 45)) continue;
        if (n < 0.02) { if (!c.c) s += c16dot(x, y, 4, col); continue; }
        const L = c.c ? 52 : Math.min(74, 15 + 44 * n), a = L / n / 2;
        s += c16arrow(x - e[0] * a, y - e[1] * a, x + e[0] * a, y + e[1] * a, col, 4, Math.min(17, L * 0.55), 0.85);
      }
    } else if (c.c) {
      for (let y = 136; y <= 590; y += 56) s += c16line(PG + 14, y, PD - 14, y, col, 4) + c16arrow(560, y, 610, y, col, 4, 24);
    } else {
      const N = c.s.length > 1 ? 16 : 14;
      c.s.forEach((p, j) => {
        if (c.s.length > 1 && c.s[0][2] !== c.s[1][2] && j) return;
        for (let i = 0; i < N; i++) {
          const a = (i + 0.5) * 2 * Math.PI / N, l = ligne(p[0] + 44 * Math.cos(a), p[1] + 44 * Math.sin(a), p[2]);
          s += labP(trace(l), null, col, 4) + pointe(l, Math.min(l.length - 2, 18), p[2], col, 24);
          if (c.s.length > 1 && c.s[1][2] < 0 && l.length > 60 && Math.hypot(l[l.length - 1][0] - 790, l[l.length - 1][1] - 360) < 60) s += pointe(l, l.length - 18, p[2], col, 24);
        }
      });
      /* lignes qui arrivent à la charge − en venant de loin */
      if (c.s.length > 1 && c.s[1][2] < 0) for (let i = 0; i < N; i++) {
        const a = (i + 0.5) * 2 * Math.PI / N, l = ligne(790 + 44 * Math.cos(a), 360 + 44 * Math.sin(a), -1), f = l[l.length - 1];
        if (Math.hypot(f[0] - 390, f[1] - 360) > 60) s += labP(trace(l), null, col, 4) + pointe(l, Math.min(l.length - 2, 18), -1, col, 24);
      }
    }
    return (cache[id] = s);
  }
  function scene() {
    const c = C11_SRC[k], e = E(M[0], M[1]), n = Math.hypot(e[0], e[1]), nul = n < 0.03;
    let s = labR(0, 0, 1780, H, 26, LAB.wall) + '<clipPath id="' + U + 'cl"><rect x="14" y="14" width="1176" height="' + (H - 28) + '" rx="18"/></clipPath>' + labR(14, 14, 1176, H - 28, 18, LAB.paper) + '<g clip-path="url(#' + U + 'cl)">' + fond();
    /* ligne de champ qui passe par M */
    if (!nul && !(c.s.length && c.s.some((p) => Math.hypot(M[0] - p[0], M[1] - p[1]) < 46))) s += c.c ? c16line(PG + 14, M[1], PD - 14, M[1], LAB.or2, 9, null, 0.75) : labP(trace(ligne(M[0], M[1], -1).reverse().concat(ligne(M[0], M[1], 1))), null, LAB.or2, 9, ' opacity="0.75"');
    if (c.c) [[PG, 1], [PD, -1]].forEach((p) => {
      s += labR(p[0] - 16, PH - 10, 32, PB - PH + 20, 6, p[1] > 0 ? "#f0a08f" : "#a5cde6", ' stroke="' + (p[1] > 0 ? C11.plus : C11.moins) + '" stroke-width="4"');
      for (let y = 130; y < 610; y += 58) s += c11q(p[0], y, p[1], 14);
    });
    c.s.forEach((p) => { s += c.m ? c11terre(p[0], p[1], 46, U + "m") : c16dot(p[0], p[1], 40, p[2] > 0 ? C11.plus : C11.moins, null, LAB.ink) + c16line(p[0] - 19, p[1], p[0] + 19, p[1], "#fff", 9) + (p[2] > 0 ? c16line(p[0], p[1] - 19, p[0], p[1] + 19, "#fff", 9) : ""); });
    /* point M : champ, puis force subie par la charge ou la masse test */
    if (nul) s += labT(M[0], M[1] - 40, c.c ? c1i("E") + " ≈ 0" : "champ nul", { size: 34, weight: 700, fill: LAB.ink, anchor: "middle" }).replace("<text", '<text stroke="' + LAB.paper + '" stroke-width="12" paint-order="stroke"');
    else {
      const pr = Math.min.apply(null, c.s.map((p) => Math.hypot(M[0] - p[0], M[1] - p[1])).concat(999)), L = c.c ? 130 : Math.min(150, 60 + 90 * n, Math.max(64, pr - 52)), ux = e[0] / n, uy = e[1] / n, sg = c.m ? 1 : q, nx = -uy, ny = ux, o = sg > 0 ? 15 : 0;
      s += c16arrow(M[0] + nx * o, M[1] + ny * o, M[0] + nx * o + ux * sg * L * 0.72, M[1] + ny * o + uy * sg * L * 0.72, C11.force, 10, 32) + c16arrow(M[0] - nx * o, M[1] - ny * o, M[0] - nx * o + ux * L, M[1] - ny * o + uy * L, C11.champ, 10, 32);
      const lab = (x, y, a, col) => { x = Math.max(44, Math.min(1140, x)); y = Math.max(66, Math.min(H - 34, y)); return c11vec(x, y, a, "", { size: 52, fill: col, anchor: "middle" }).replace(/<text/g, '<text stroke="' + LAB.paper + '" stroke-width="12" paint-order="stroke"'); };
      const e1 = 50 + o, a1 = Math.max(46, L * 0.62), a2 = Math.max(44, L * 0.5);
      s += lab(M[0] + ux * a1 - nx * e1, M[1] + uy * a1 - ny * e1 + 20, c.m ? "𝒢" : "E", C11.champ) + lab(M[0] + ux * sg * a2 + nx * e1, M[1] + uy * sg * a2 + ny * e1 + 20, "F", C11.force);
    }
    s += c.m ? c16dot(M[0], M[1], 17, "#fff", null, LAB.ink) + c16dot(M[0], M[1], 7, LAB.ink) : c11q(M[0], M[1], q, 19).replace("<circle", '<circle stroke="#fff" stroke-width="4"');
    return s + "</g>";
  }
  function fiche() {
    const c = C11_SRC[k], e = E(M[0], M[1]), n = Math.hypot(e[0], e[1]), a = c.m ? "𝒢" : "E", pres = c.s.some((p) => Math.hypot(M[0] - p[0], M[1] - p[1]) < 46);
    let b = labT(34, 58, "Champ en M", { size: 34, weight: 700, fill: "#b4500f" });
    b += labT(34, 124, c1i(a) + (!pres && n < 0.03 && c.c ? " " : " = ") + (pres ? "?" : n < 0.03 ? (c.c ? "≈ 0" : "0") : c1cs(n, 2) + " " + c16s(c1i(a), "0", 50)), { size: 50, hand: 1 }) + labT(34, 170, n < 0.03 ? (c.c ? "M n'est pas entre les plaques" : "les deux champs se compensent") : c.c ? "même valeur entre les plaques" : "tangent à la ligne de champ orange", { size: 26, fill: LAB.soft, weight: 600 });
    b += c16line(34, 206, 478, 206, LAB.paper2, 4) + labT(34, 262, c.m ? "Force sur une masse test" : "Force sur la charge test", { size: 34, weight: 700 });
    b += c11vec(96, 346, "F", "", { size: 56 }) + labT(146, 346, "= " + c1i(c.m ? "m" : "q") + " ×", { size: 54, hand: 1 }) + c11vec(c.m ? 344 : 330, 346, a, "", { size: 56, fill: C11.champ });
    const bon = c.m || q > 0, zero = n < 0.03;
    b += labR(34, 388, 444, 84, 12, zero ? LAB.paper2 : bon ? "#cfe6d2" : "#f6cfc4", ' stroke="' + LAB.ink + '" stroke-width="4"') + labT(256, 442, zero ? (c.c ? "force négligeable" : "aucune force") : bon ? "même sens que le champ" : "sens opposé au champ", { size: 34, anchor: "middle", weight: 700 });
    return c1fiche(574, c.n === "Masse" ? "Champ de gravitation" : "Champ électrostatique", b);
  }
  S = c1scene(cfg, {
    titre: "Carte d'un champ de gravitation ou électrostatique", h: H, hf: 574, deckW: "86%", repos: 2, scene: scene, fiche: fiche,
    ctl: [
      { type: "choix", nom: "Source", noms: C11_SRC.map((c) => c.n), val: () => k, set: (i) => { k = i; if (C11_SRC[i].c) M = [470, 250]; else if (C11_SRC[i].s.some((p) => Math.hypot(M[0] - p[0], M[1] - p[1]) < 170)) M = [590, 170]; } },
      { type: "choix", noms: ["Vecteurs", "Lignes de champ"], val: () => vue, set: (i) => { vue = i; } },
      { type: "btn", nom: "± Charge test", go: () => { q = -q; }, off: () => !!C11_SRC[k].m },
      { type: "btn", nom: "Déplacer M", go1: 1, go: () => { ip = (ip + 1) % PRE.length; if (PRE[ip][1] === 360 && C11_SRC[k].s.length === 1) ip++; M = PRE[ip].slice(); bouge = true; } }
    ],
    texte: () => { const c = C11_SRC[k]; return c1texte(c.t, c.b + (bouge ? "" : " Clique n'importe où sur la carte pour déplacer le point M.")); }
  });
  if (!S) return;
  const place = (ev) => {
    const m = S.svg.getScreenCTM(); if (!m) return;
    const x = (ev.clientX - m.e) / m.a, y = (ev.clientY - m.f) / m.d;
    if (x < 14 || x > X1 || y < 14 || y > H - 14) return;
    M = [Math.max(110, Math.min(1080, x)), Math.max(100, Math.min(H - 100, y))]; bouge = true;
    /* M reste hors des charges ; entre les plaques, il laisse la place aux flèches */
    C11_SRC[k].s.forEach((p) => { const dx = M[0] - p[0], dy = M[1] - p[1], d = Math.hypot(dx, dy); if (d < 116) M = d < 1 ? [p[0], p[1] - 116] : [p[0] + dx * 116 / d, p[1] + dy * 116 / d]; });
    if (C11_SRC[k].c) M[0] = x < PG ? 110 : x > PD ? 1070 : Math.max(PG + 115, Math.min(PD - 150, M[0]));
    /* près du milieu de deux charges +, on accroche le point où le champ est nul */
    if (k === 4 && Math.hypot(M[0] - 590, M[1] - 360) < 22) M = [590, 360];
    S.maj();
  };
  S.svg.style.cursor = "crosshair";
  S.svg.addEventListener("click", place);
  S.svg.addEventListener("pointermove", (ev) => { if (ev.pointerType === "mouse" && ev.buttons & 1) place(ev); });
}
