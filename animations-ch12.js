/* ================================================================== */
/* Chapitre 12 de 1ère spé : description d'un fluide au repos          */
/* À charger après animations-common.js, animations-ch16.js (paillasse) */
/* et animations-ch1.js (c1scene : scène, commandes, fiche, repos).    */
/*   initCh12Micro, initCh12Force, initCh12Profondeur, initCh12Mariotte */
/*   appelées avec ({ containerId, deck }) sur un simple <div>          */
/* ================================================================== */
var C12 = { force: "#d4492f", eau: "#8cc3e2", eau2: "#5fa3cb", gaz: "#ee8434", nuit: "#1f3450" };

/* beaucoup de petites boules en deux tracés seulement (fluide même avec 300 entités) */
function c12boules(l, r, col) {
  if (!l.length) return "";
  const d = l.map((p) => "M" + c16f(p[0]) + " " + c16f(p[1]) + "h.01").join("");
  return '<path d="' + d + '" fill="none" stroke="' + LAB.ink + '" stroke-width="' + (2 * r + 5) + '" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + (col || C12.gaz) + '" stroke-width="' + 2 * r + '" stroke-linecap="round"/>';
}
/* entités d'un gaz : ligne droite entre deux chocs. choc(p, côté) est appelée à chaque rebond */
function c12gaz(k0) {
  k0 = k0 || 0;
  const p = [];
  return {
    p: p,
    nb: (n, x0, y0, x1, y1) => {
      while (p.length < n) { const i = p.length + k0, a = 2 * Math.PI * c1alea(i, 5) + 0.35; p.push([x0 + (x1 - x0) * c1alea(i, 0), y0 + (y1 - y0) * c1alea(i, 1), Math.cos(a), Math.sin(a)]); }
      p.length = n;
    },
    avance: (dt, v, x0, y0, x1, y1, choc) => {
      p.forEach((q) => {
        q[0] += q[2] * v * dt; q[1] += q[3] * v * dt;
        if (q[0] < x0) { q[0] = x0; if (q[2] < 0) { q[2] = -q[2]; if (choc) choc(q, 0); } }
        if (q[0] > x1) { q[0] = x1; if (q[2] > 0) { q[2] = -q[2]; if (choc) choc(q, 1); } }
        if (q[1] < y0) { q[1] = y0; if (q[3] < 0) { q[3] = -q[3]; if (choc) choc(q, 2); } }
        if (q[1] > y1) { q[1] = y1; if (q[3] > 0) { q[3] = -q[3]; if (choc) choc(q, 3); } }
      });
    }
  };
}
function c12dt(S, now) { const d = S.t ? Math.min(0.06, (now - S.t) / 1000) : 0; S.t = now; return d; }
/* cadran : 0 à max, valeur v */
function c12cadran(x, y, r, v, max, unite) {
  let s = c16dot(x, y, r, LAB.paper, null, LAB.metal2);
  for (let i = 0; i <= max; i++) { const a = (-220 + 260 * i / max) * Math.PI / 180; s += c16line(x + (r - 7) * Math.cos(a), y + (r - 7) * Math.sin(a), x + (r - 17) * Math.cos(a), y + (r - 17) * Math.sin(a), LAB.ink, 4) + labT(x + (r - 32) * Math.cos(a), y + (r - 32) * Math.sin(a) + 8, i, { size: 24, anchor: "middle", weight: 700 }); }
  const a = (-220 + 260 * Math.min(max, v) / max) * Math.PI / 180;
  return s + c16line(x, y, x + (r - 45) * Math.cos(a), y + (r - 45) * Math.sin(a), C12.force, 7) + c16dot(x, y, 8, LAB.ink);
}
function c12vec(x, y, a, b, o) { o = o || {}; return c16v(x, y, [[a, b]], { size: o.size || 46, fill: o.fill || LAB.ink, anchor: o.anchor }); }
/* v = 1,99 et e = 5 : « 1,99 × 10⁵ » */
function c12sci(v, n) {
  const e = Math.floor(Math.log10(Math.abs(v)) + 1e-9), sup = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  return c1nb(v / Math.pow(10, e), n - 1) + " × 10" + sup[e];
}

/* espaces insécables devant la ponctuation double */
function c12texte(t, b) { return c1texte(t, b).replace(/ ([?:;!])/g, "\u00a0$1"); }
/* texte entouré de la couleur du fond, lisible sur un trait */
function c12halo(t, c) { return t.replace(/<text/g, '<text stroke="' + c + '" stroke-width="12" paint-order="stroke"'); }

/* ------------------------------------------------------------------ */
/* a. Trois grandeurs mesurables, un comportement microscopique         */
/* ------------------------------------------------------------------ */
function initCh12Micro(cfg) {
  const H = 700, YB = 596, TT = [-80, 20, 120, 220, 320], NN = [10, 15, 20, 30, 40], X0 = 446, X1 = 1176, Y0 = 34, Y1 = 566, R = 13;
  let liq = 0, it = 1, inb = 2, act = "", dir = 1, aP = 1, hits = [];
  const S = {}, G = c12gaz(), U = cfg.containerId;
  const Tk = () => TT[it] + 273, P = () => liq ? 1 : NN[inb] / 20 * Tk() / 293;
  function paroi(now, c) {
    let s = labR(410, Y0 - 6, 36, Y1 - Y0 + 12, 4, LAB.metal) + labR(436, Y0 - 6, 10, Y1 - Y0 + 12, 0, LAB.metal2);
    hits = hits.filter((h) => now - h[1] < 650);
    hits.forEach((h) => { const u = (now - h[1]) / 650; s += c16arrow(X0 + 2, h[0], X0 - 30 - 34 * h[2], h[0], C12.force, 9, 24, 1 - u * u); });
    return s;
  }
  function scene(now) {
    const dt = c12dt(S, now); aP += (P() - aP) * 0.12;
    let s = labRoom(YB, H);
    /* bouteille de gaz, ou bécher d'eau */
    if (liq) s += labG(200, YB, 1.35, labShadow(100) + labBeaker(C12.eau, 0.72, 1));
    else {
      s += labG(200, YB, 1, labShadow(112)) + labP("M112 " + (YB - 8) + " V330 Q112 262 176 250 V214 H224 V250 Q288 262 288 330 V" + (YB - 8) + " Q288 " + YB + " 276 " + YB + " H124 Q112 " + YB + " 112 " + (YB - 8) + "Z", LAB.bl) + labP("M252 270 Q288 286 288 330 V" + (YB - 8) + " Q288 " + YB + " 276 " + YB + " H250 Q262 588 262 566 V336 Q262 300 238 262Z", "rgba(33,52,61,0.18)");
      s += labR(144, 392, 90, 60, 8, LAB.paper) + labT(189, 433, "gaz", { size: 34, anchor: "middle", hand: 1 }) + labR(190, 184, 20, 40, 3, LAB.metal2) + c12cadran(200, 112, 84, aP, 4, "10⁵ Pa");
    }
    /* thermomètre */
    const yt = 500 - 190 * (liq ? 100 : TT[it] + 80) / 400;
    s += labR(328, 286, 22, 226, 11, "#fff", ' stroke="' + LAB.line + '" stroke-width="4"') + c16dot(339, 520, 21, C12.force, null, LAB.line) + labR(334, yt, 10, 512 - yt, 4, C12.force);
    /* vue microscopique */
    s += '<clipPath id="' + U + 'c"><rect x="410" y="' + (Y0 - 6) + '" width="' + (X1 - 404) + '" height="' + (Y1 - Y0 + 12) + '" rx="10"/></clipPath>';
    s += c16line(240, liq ? 470 : 480, 410, Y0 - 4, LAB.ink, 3, "4 12", 0.45) + c16line(240, 500, 410, Y1 + 4, LAB.ink, 3, "4 12", 0.45) + c16dot(236, 490, 13, "none", null, LAB.ink);
    s += c12halo(labT(339, 268, (liq ? "20" : c1nb(TT[it], 0)) + " °C", { size: 30, anchor: "middle", weight: 700 }), LAB.wall);
    if (!liq) s += c12halo(labT(292, 84, "10⁵ Pa", { size: 27, weight: 700 }), LAB.wall);
    s += labR(410, Y0 - 6, X1 - 404, Y1 - Y0 + 12, 10, "#fbfdfe") + '<g clip-path="url(#' + U + 'c)">';
    if (liq) {
      const l = [], t = now / 1000;
      for (let j = 0; j < 17; j++) for (let i = -1; i < 25; i++) {
        const k = i * 7 + j * 13, x = X0 + 18 + (i + (j % 2) * 0.5) * 32 + 16 * Math.sin(t * 0.5 + j * 0.35) + 2.4 * Math.sin(t * 5.1 + k), y = Y0 + 12 + j * 32 + 5 * Math.sin(t * 0.7 + i * 0.3) + 2.4 * Math.cos(t * 4.6 + k * 1.7);
        if (x > X0 + R) l.push([x, y]);
        else if (x > X0 - 6 && Math.sin(t * 5.1 + k) < -0.97 && !hits.some((h) => Math.abs(h[0] - y) < 24)) hits.push([y, now, 0.3]);
      }
      s += c12boules(l, R, C12.eau2);
    } else {
      const v = 270 * Math.sqrt(Tk() / 293);
      G.nb(NN[inb], X0 + R, Y0 + R, X1 - R, Y1 - R);
      G.avance(dt, v, X0 + R, Y0 + R, X1 - R, Y1 - R, (q, c) => { if (c === 0) hits.push([q[1], now, q[2] * Math.sqrt(Tk() / 293)]); });
      s += c12boules(G.p, R);
    }
    s += paroi(now) + "</g>";
    return s + labT(428, 636, "vue au niveau des entités (distances non respectées)", { size: 27, weight: 600 }) + labT(428, 672, "flèche rouge : un choc sur la paroi", { size: 27, weight: 600, fill: "#7a1f0f" });
  }
  function fiche() {
    const rho = liq ? "1,0 × 10³" : c1nb(1.2 * NN[inb] / 20, 2 - (NN[inb] === 15 ? 0 : 1)), L = [
      ["Température", c1i("T") + " = " + (liq ? "20" : c1nb(TT[it], 0)) + " °C", "agitation des entités", (Math.sqrt((liq ? 293 : Tk()) / 593)), "#c9553c"],
      ["Masse volumique", c1i("ρ") + " = " + rho + " kg/m³", "proximité des entités", liq ? 1 : NN[inb] / 48, C12.eau2],
      ["Pression", c1i("P") + " = " + c1nb(P(), 1) + " × 10⁵ Pa", liq ? "chocs sur la paroi" : "chocs sur la paroi", P() / 4.1, LAB.or]
    ];
    let b = "";
    L.forEach((l, i) => {
      const y = 46 + i * 176;
      b += labT(34, y, l[0], { size: 28, weight: 600, fill: LAB.soft }) + labT(34, y + 50, l[1], { size: 43, hand: 1 }) + labT(34, y + 92, "↔ " + l[2], { size: 29, weight: 700, fill: "#b4500f" }) + labR(34, y + 106, 444, 16, 8, LAB.paper2) + labR(34, y + 106, 444 * c16clamp(l[3]), 16, 8, l[4]);
      if (i < 2) b += c16line(34, y + 142, 478, y + 142, LAB.paper2, 4);
    });
    return c1fiche(612, "Mesurer ↔ expliquer", b);
  }
  c1scene(cfg, {
    titre: "Température, masse volumique et pression d'un fluide, à l'échelle macroscopique et microscopique", h: H, hf: 612, deckW: "96%", repos: 30, scene: scene, fiche: fiche,
    ctl: [
      { type: "choix", noms: ["Gaz", "Liquide"], val: () => liq, set: (i) => { liq = i; act = ""; hits = []; } },
      { type: "pas", nom: "Température", aria: "la température", val: () => c1nb(TT[it], 0) + " °C", go: (d) => { it = Math.max(0, Math.min(4, it + d)); act = "T"; dir = d; }, lim: () => [it === 0, it === 4], vu: () => !liq },
      { type: "pas", nom: "Quantité de gaz", aria: "la quantité de gaz", val: () => NN[inb] + " entités", go: (d) => { inb = Math.max(0, Math.min(4, inb + d)); act = "N"; dir = d; }, lim: () => [inb === 0, inb === 4], vu: () => !liq }
    ],
    texte: () => liq
      ? c12texte("Un liquide : des entités presque au contact", "Mêmes température et pression que le gaz de départ, mais une masse volumique environ 800 fois plus grande. Il ne reste presque pas d'espace entre les entités : un liquide est incompressible. Elles bougent pourtant sans arrêt.")
      : act === "T"
        ? c12texte(dir > 0 ? "Plus chaud : entités plus rapides, pression plus grande" : "Plus froid : entités plus lentes, pression plus faible", dir > 0 ? "Les chocs sur la paroi sont plus fréquents et plus violents. La bouteille est rigide et fermée : la masse volumique ne change pas." : "Les chocs sur la paroi sont moins fréquents et moins violents. La bouteille est rigide et fermée : la masse volumique ne change pas.")
        : act === "N"
          ? c12texte(dir > 0 ? "Plus de gaz : entités plus proches, pression plus grande" : "Moins de gaz : entités plus éloignées, pression plus faible", "La température n'a pas changé, donc l'agitation non plus. Mais les chocs sur la paroi sont " + (dir > 0 ? "plus" : "moins") + " nombreux chaque seconde.")
          : c12texte("La bouteille est immobile, pas ce qu'elle contient", "À l'échelle macroscopique, le gaz est au repos. À l'échelle microscopique, ses entités ont un mouvement incessant et désordonné. Prévois l'effet d'un chauffage sur la pression, puis vérifie.")
  });
}

/* ------------------------------------------------------------------ */
/* b. La force pressante : le hublot d'un avion                         */
/* ------------------------------------------------------------------ */
var C12_ALT = [
  { n: "Au sol", pi: 1013, pe: 1013, c: "#a9d8f2" }, { n: "5 000 m", pi: 800, pe: 540, c: "#6fb1de" }, { n: "10 000 m", pi: 800, pe: 264, c: "#3f7fb8" }
];
function initCh12Force(cfg) {
  const H = 700, XV = 595, YV = 330, U = cfg.containerId, SS = [0.05, 0.10, 0.15, 0.20];
  let k = 0, is = 1, pi = 1013, pe = 1013, sf = 0.1;
  const S = {}, A = c12gaz(), B = c12gaz(37);
  function scene(now) {
    const a = C12_ALT[k], dt = c12dt(S, now);
    pi += (a.pi - pi) * 0.15; pe += (a.pe - pe) * 0.15; sf += (SS[is] - sf) * 0.2;
    if (Math.abs(pi - a.pi) + Math.abs(pe - a.pe) < 0.5) { pi = a.pi; pe = a.pe; } if (Math.abs(sf - SS[is]) < 0.001) sf = SS[is];
    let s = '<clipPath id="' + U + 'c"><rect width="1780" height="' + H + '" rx="26"/></clipPath><g clip-path="url(#' + U + 'c)">' + labR(0, 0, 1780, H, 0, a.c);
    /* extérieur */
    if (k === 0) s += labR(XV, 560, 1200, 140, 0, "#9dbd86") + labR(XV, 604, 1200, 56, 0, "#8a949b") + [700, 860, 1020, 1180, 1340, 1500, 1660].map((x) => labR(x, 628, 80, 8, 0, "#fff")).join("");
    else [[760, 610, 1], [1050, 560, 1.25], [1420, 640, 1.4]].forEach((q) => { const y = q[1] + (k === 2 ? 55 : -20); s += labG(q[0], y, q[2], '<ellipse cx="0" cy="0" rx="100" ry="26" fill="#fff" opacity="0.85"/><circle cx="-34" cy="-20" r="32" fill="#fff" opacity="0.85"/><circle cx="22" cy="-28" r="42" fill="#fff" opacity="0.85"/>'); });
    /* cabine */
    s += labR(0, 0, XV, H, 0, "#f7ecdd") + labR(0, 604, XV, 96, 0, "#c9b69c") + labG(150, 604, 1, labP("M-86 0 V-34 H62 V0Z", LAB.metal2) + labP("M-104 -40 L-126 -300 Q-128 -336 -94 -336 Q-62 -336 -58 -300 L-44 -92 H72 Q92 -92 92 -70 V-40Z", LAB.bl) + labR(-122, -352, 66, 78, 16, LAB.paper));
    /* entités des deux airs : nombre proportionnel à la pression */
    const v = 150;
    A.nb(Math.round(30 * a.pi / 1013), 30, 40, 540, 560); A.avance(dt, v, 26, 30, XV - 40, 588);
    B.nb(Math.round(30 * a.pe / 1013), 650, 90, 1160, 530); B.avance(dt, v, XV + 40, 86, 1190, 540);
    s += '<g opacity="0.75">' + c12boules(A.p, 7) + c12boules(B.p, 7) + "</g>";
    /* fuselage et hublot vus par la tranche ; hauteur du hublot selon S */
    const h = 120 + 1000 * sf;
    s += labR(XV - 26, 0, 52, H, 0, "#eef3f6", ' stroke="' + LAB.metal2 + '" stroke-width="4"') + labR(XV - 34, YV - h / 2 - 20, 68, h + 40, 10, LAB.metal2) + labR(XV - 14, YV - h / 2, 28, h, 4, "#bfe3f5", ' stroke="' + LAB.ink + '" stroke-width="4"');
    /* forces : 1 cm pour la même valeur des deux côtés */
    const L = (p) => p * 100 * sf / 20300 * 420, li = L(pi), le = L(pe);
    s += c16arrow(XV, YV + 30, XV + li, YV + 30, C12.force, 13, 38) + c16arrow(XV, YV - 30, XV - le, YV - 30, LAB.ink, 13, 38) + c16dot(XV, YV + 30, 10, C12.force) + c16dot(XV, YV - 30, 10, LAB.ink);
    const hal = (t, c) => t.replace(/<text/g, '<text stroke="' + c + '" stroke-width="12" paint-order="stroke"');
    s += hal(c12vec(XV + Math.max(90, li * 0.55), YV + 112, "F", "int", { fill: C12.force, size: 52 }), "#fff") + hal(c12vec(XV - Math.max(170, le * 0.55 + 90), YV - 58, "F", "ext", { size: 52 }), "#fff");
    s += labT(40, 668, "air de la cabine", { size: 36, hand: 1 }) + labT(666, 60, "air extérieur", { size: 36, hand: 1, fill: k ? "#fff" : LAB.ink });
    return s + "</g>";
  }
  function fiche() {
    const a = C12_ALT[k], s = SS[is], fi = a.pi * 100 * s, fe = a.pe * 100 * s, d = fi - fe;
    let b = labT(256, 66, c1i("F") + " = " + c1i("P") + " × " + c1i("S"), { size: 58, anchor: "middle", hand: 1 }) + labT(256, 108, "F en N, P en Pa, S en m²", { size: 27, anchor: "middle", fill: LAB.soft, weight: 600 });
    [["intérieur", a.pi, fi, C12.force], ["extérieur", a.pe, fe, LAB.ink]].forEach((l, i) => {
      const y = 170 + i * 126;
      b += c16line(34, y - 38, 478, y - 38, LAB.paper2, 4) + labT(34, y, l[0], { size: 30, weight: 700, fill: l[3] }) + labT(478, y, c1i("P") + " = " + c1nb(l[1], 0) + " hPa", { size: 34, anchor: "end", hand: 1 }) + labT(34, y + 56, c1i("F") + " = " + c12sci(l[2], 2) + " N", { size: 46, hand: 1, fill: l[3] });
    });
    b += labR(34, 392, 444, 116, 12, d > 1 ? "#f6cfc4" : "#cfe6d2", ' stroke="' + LAB.ink + '" stroke-width="4"');
    b += d > 1 ? labT(256, 440, "vers l'extérieur :", { size: 32, anchor: "middle", weight: 700 }) + labT(256, 488, c12sci(d, 2) + " N", { size: 42, anchor: "middle", hand: 1 }) : labT(256, 440, "les deux forces", { size: 34, anchor: "middle", weight: 700 }) + labT(256, 484, "se compensent", { size: 34, anchor: "middle", weight: 700 });
    return c1fiche(608, "Forces sur le hublot", b);
  }
  c1scene(cfg, {
    titre: "Forces pressantes exercées par l'air sur les deux faces d'un hublot", h: H, hf: 608, deckW: "96%", repos: 20, scene: scene, fiche: fiche,
    ctl: [
      { type: "choix", nom: "Altitude", noms: C12_ALT.map((a) => a.n), val: () => k, set: (i) => { k = i; } },
      { type: "pas", nom: "Surface <em>S</em>", aria: "la surface du hublot", val: () => c1nb(SS[is], 2) + " m²", go: (d) => { is = Math.max(0, Math.min(3, is + d)); }, lim: () => [is === 0, is === 3] }
    ],
    texte: () => {
      const a = C12_ALT[k], d = (a.pi - a.pe) * 100 * SS[is];
      return k === 0
        ? c12texte("Deux forces énormes, et pourtant rien ne se passe", "De chaque côté, l'air pousse le hublot, perpendiculairement à la vitre. La pression est la même des deux côtés : les forces se compensent. Que se passera-t-il en altitude ?")
        : c12texte("L'air de la cabine pousse plus fort que l'air extérieur", "L'ensemble équivaut au poids d'un objet d'environ " + c1nb(+(d / 9.81).toPrecision(2), 0) + " kg posé sur le hublot. Le hublot et le fuselage doivent être rigides. Change la surface : que devient chaque force ?");
    }
  });
}

/* ------------------------------------------------------------------ */
/* c. La pression dans un liquide au repos                              */
/* ------------------------------------------------------------------ */
var C12_LIQ = [
  { n: "Lac", rho: 1000, c: "#8cc3e2", c2: "#5fa3cb" }, { n: "Océan", rho: 1025, c: "#74b3d0", c2: "#3e86b5" }, { n: "Mer Morte", rho: 1240, c: "#8fc4bd", c2: "#4f9b93" }
];
function initCh12Profondeur(cfg) {
  const H = 760, YS = 120, K = 13, PA = 1.013e5, g = 9.81, XB = 420, XC = 1010, U = cfg.containerId;
  let k = 0, z = 10, v = 10;
  const vus = [[10], [], []];
  const dP = (d) => C12_LIQ[k].rho * g * d;
  function fleches(x, y, d, r) {
    const L = 20 + (PA + dP(d)) / 1e5 * 13;
    return [[1, 0], [-1, 0], [0, 1], [0, -1]].map((u) => c16arrow(x + u[0] * (r + L), y + u[1] * (r + L), x + u[0] * r, y + u[1] * r, C12.force, 7, 20)).join("");
  }
  function scene(now) {
    const q = C12_LIQ[k];
    v += (z - v) * 0.12; if (Math.abs(v - z) < 0.03) v = z;
    const y = YS + K * v;
    let s = '<clipPath id="' + U + 'c"><rect width="1780" height="' + H + '" rx="26"/></clipPath><linearGradient id="' + U + 'g" gradientUnits="userSpaceOnUse" x1="0" y1="' + YS + '" x2="0" y2="' + H + '"><stop offset="0" stop-color="' + q.c + '"/><stop offset="1" stop-color="' + c1mix(q.c2, "#21343d", 0.35) + '"/></linearGradient><g clip-path="url(#' + U + 'c)">' + labR(0, 0, 1780, H, 0, "#e3f1f8");
    s += '<rect x="0" y="' + YS + '" width="1780" height="' + (H - YS) + '" fill="url(#' + U + 'g)"/>';
    let d = "M0 " + YS;
    for (let x = 0; x < 1780; x += 90) d += " q45 " + (x / 90 % 2 ? 9 : -9) + " 90 0";
    s += labP(d, null, "#fff", 5);
    /* bateau */
    s += labG(800, YS + 6, 1, labP("M-92 -34 H96 L68 14 H-66Z", LAB.or, LAB.edge, 4) + labR(-34, -76, 70, 42, 6, LAB.paper, ' stroke="' + LAB.edge + '" stroke-width="4"') + labR(-18, -64, 24, 18, 3, LAB.bl2));
    /* fond et rocher creusé d'une cheminée fermée en haut */
    s += labP("M0 " + H + " V716 Q300 700 560 722 T1200 712 L1780 706 V" + H + "Z", "#e2c58f");
    s += labP("M820 722 Q788 560 826 400 Q804 250 872 172 Q960 128 1060 140 Q1160 132 1290 150 L1780 140 V730 H820Z", "#8b7f73") + labP("M900 640 Q930 560 916 420 Q912 260 946 196 Q1008 158 1072 196 Q1106 280 1100 420 Q1110 560 1092 706 H824 Q820 672 826 640Z", "url(#" + U + "g)");
    s += labP("M900 640 Q930 560 916 420 Q912 260 946 196 Q1008 158 1072 196", null, "#6f645a", 6);
    /* même profondeur */
    s += c16line(112, y, 1140, y, "#fff", 4, "4 13", 0.95);
    /* axe z vers le haut */
    s += c16arrow(96, 724, 96, 26, LAB.ink, 6, 24) + labT(116, 50, c1i("z"), { size: 44, hand: 1 }) + c16line(84, YS, 108, YS, LAB.ink, 5) + labT(118, YS - 14, c16s(c1i("z"), "A", 38) + " = 0", { size: 38, hand: 1 });
    if (z > 0) s += c16line(84, y, 108, y, "#fff", 6) + labT(118, y - 14, c16s(c1i("z"), "B", 38) + " = −" + z + " m", { size: 38, hand: 1, fill: "#fff" });
    s += c16dot(XB, YS, 11, LAB.ink, null, "#fff") + labT(XB + 20, YS - 18, "A", { size: 44, hand: 1 });
    /* plongeur, à côté du point B */
    const b = Math.sin(now / 700) * 3;
    s += labG(XB + 178, y + 34 + b, 1, labP("M44 -14 L112 -34 L120 -12 L50 8Z M44 2 L108 22 L98 42 L40 20Z", LAB.ink) + labP("M-40 -18 Q10 -34 56 -12 Q60 6 40 14 Q-6 18 -40 10Z", "#33505e") + labR(-30, -46, 72, 24, 11, LAB.or2, ' stroke="' + LAB.edge + '" stroke-width="3"') + c16dot(-58, -8, 23, "#e8b48c") + labR(-82, -20, 34, 20, 8, LAB.bl2, ' stroke="' + LAB.ink + '" stroke-width="4"') + c16line(-24, 4, -62, 32, "#33505e", 13));
    for (let i = 0; i < 4; i++) { const u = (now / 2600 + i / 4) % 1; if (v > 3) s += c16dot(XB + 112 + 7 * Math.sin(u * 9 + i), y + 6 - u * Math.min(110, K * v - 10), 5 + 3 * u, "rgba(255,255,255,0.75)"); }
    if (z > 0) s += fleches(XB, y, v, 15) + c16dot(XB, y, 13, "#e8c468", null, LAB.ink) + labT(XB - 60, y + 58, "B", { size: 46, hand: 1, fill: "#fff" });
    if (v > 7) s += fleches(XC, y, v, 15) + c16dot(XC, y, 13, "#e8c468", null, LAB.ink) + labT(XC - 60, y + 58, "C", { size: 46, hand: 1, fill: "#fff" });
    return s + "</g>";
  }
  function fiche() {
    const q = C12_LIQ[k], P = PA + dP(z), gx = 74, gy = 320, X = (d) => gx + d * 9.8, Y = (p) => gy - p / 1e5 * 54;
    let b = labT(34, 44, c16s(c1i("P"), "B", 32) + " − " + c16s(c1i("P"), "A", 32) + "  (10⁵ Pa)", { size: 31, hand: 1 });
    [1, 2, 3, 4].forEach((i) => { b += c16line(gx, Y(i * 1e5), 478, Y(i * 1e5), LAB.paper2, 3) + labT(gx - 12, Y(i * 1e5) + 9, i, { size: 26, anchor: "end", weight: 600 }); });
    C12_LIQ.forEach((l, i) => { if (vus[i].length > 2) b += c16line(gx, gy, X(40), Y(l.rho * g * 40), l.c2, i === k ? 6 : 3, null, i === k ? 1 : 0.5); });
    b += c16arrow(gx, gy, 496, gy, LAB.ink, 5, 18) + c16arrow(gx, gy, gx, 60, LAB.ink, 5, 18);
    [10, 20, 30, 40].forEach((i) => { b += c16line(X(i), gy, X(i), gy + 9, LAB.ink, 4) + labT(X(i), gy + 36, i, { size: 26, anchor: "middle", weight: 600 }); });
    b += labT(478, gy + 74, c16s(c1i("z"), "A", 30) + " − " + c16s(c1i("z"), "B", 30) + "  (m)", { size: 30, anchor: "end", hand: 1 });
    C12_LIQ.forEach((l, i) => vus[i].forEach((d) => { if (i === k || vus[i].length > 2) b += c16dot(X(d), Y(l.rho * g * d), i === k && d === z ? 13 : 8, i === k && d === z ? LAB.red : l.c2, i === k ? 1 : 0.6, LAB.ink); }));
    b += c16line(34, 416, 478, 416, LAB.paper2, 4) + labT(34, 462, c16s(c1i("P"), "B", 32) + " − " + c16s(c1i("P"), "A", 32) + " = " + c1i("ρ") + " × " + c1i("g") + " × (" + c16s(c1i("z"), "A", 32) + " − " + c16s(c1i("z"), "B", 32) + ")", { size: 32, hand: 1 });
    b += labT(34, 508, "= " + c1nb(q.rho, 0) + " × 9,81 × " + z, { size: 34, hand: 1 }) + labT(34, 562, z ? "= " + c12sci(dP(z), 3) + " Pa" : "= 0", { size: 42, hand: 1, fill: C1.brun });
    return c1fiche(668, c16s("P", "B", 40) + " = " + c12sci(P, 3) + " Pa", b);
  }
  c1scene(cfg, {
    titre: "Pression dans un liquide au repos selon la profondeur", h: H, hf: 668, deckW: "88%", repos: 12, scene: scene, fiche: fiche,
    ctl: [
      { type: "choix", nom: "Lieu", noms: C12_LIQ.map((l) => l.n), val: () => k, set: (i) => { k = i; if (vus[k].indexOf(z) < 0) vus[k].push(z); } },
      { type: "pas", nom: "Profondeur", aria: "la profondeur", val: () => z + " m", go: (d) => { z = Math.max(0, Math.min(40, z + 5 * d)); if (vus[k].indexOf(z) < 0) vus[k].push(z); }, lim: () => [z <= 0, z >= 40] }
    ],
    texte: () => z === 0
      ? c12texte("À la surface, la pression est celle de l'air", "B est confondu avec A : la différence de pression est nulle.")
      : k > 0
        ? c12texte("Liquide de masse volumique " + c1nb(C12_LIQ[k].rho, 0) + " kg·m⁻³", (vus[k].length < 3 ? "Relève au moins trois points pour faire apparaître la droite. " : "") + "Plus le liquide est dense, plus la droite est pentue : son coefficient directeur est ρ × g. Compare les trois lieux à la même profondeur.")
        : vus[0].length > 2
          ? c12texte("Les points sont alignés avec l'origine", "La différence de pression est proportionnelle à la différence de profondeur : environ 1 × 10⁵ Pa de plus tous les 10 m." + (z > 7 ? " B et C, à la même profondeur, sont à la même pression." : ""))
          : z < 8 ? c12texte("Moins profond, moins de pression", "Fais maintenant descendre le plongeur et observe le graphique.")
          : vus[0].length > 1
            ? c12texte("Même profondeur, même pression", "B et C sont dans le même liquide au repos, à la même profondeur : la pression y est la même, même sous le rocher. L'eau pousse dans toutes les directions.")
            : c12texte("La pression en C est-elle plus faible, égale ou plus grande qu'en B ?", "C est sous un rocher, sans surface libre au-dessus. Compare les flèches autour de B et de C, puis fais descendre le plongeur.")
  });
}

/* ------------------------------------------------------------------ */
/* d. La loi de Mariotte : seringue reliée à un capteur, puis ballon     */
/* ------------------------------------------------------------------ */
var C12_MAR = [
  { n: "Seringue", V: [60, 50, 40, 30, 20], P: [1, 1.2, 1.5, 2, 3], u: "mL", c: 60, vm: 70, vt: [20, 40, 60], im: 0.06, it: [0.02, 0.04], iu: "mL⁻¹" },
  { n: "Ballon qui plonge", V: [3, 2, 1.5, 1, 0.75], P: [1, 1.5, 2, 3, 4], z: [0, 5, 10, 20, 30], u: "L", c: 3, vm: 3.5, vt: [1, 2, 3], im: 1.6, it: [0.5, 1, 1.5], iu: "L⁻¹" }
];
function initCh12Mariotte(cfg) {
  const H = 700, U = cfg.containerId;
  let k = 0, i = 0, inv = 0, av = 60, az = 0, hits = [];
  const vus = [[0], [0]], S = {}, G = c12gaz();
  const nv = (x) => c1nb(x, k ? 2 : 0).replace(/,00$/, ",0").replace(/(,\d)0$/, "$1");
  function seringue(now, dt) {
    const X = 262, W = 9, Y = 300, h = 210; av += (C12_MAR[0].V[i] - av) * 0.16; if (Math.abs(av - C12_MAR[0].V[i]) < 0.05) av = C12_MAR[0].V[i];
    const xp = X + W * av, yt = Y - h / 2, yb = Y + h / 2;
    let s = labRoom(600, H);
    /* support */
    s += labG(352, 600, 1, labShadow(110)) + labR(262, 580, 180, 20, 6, LAB.metal2) + labR(344, 400, 16, 186, 4, LAB.metal) + labG(712, 600, 1, labShadow(110)) + labR(622, 580, 180, 20, 6, LAB.metal2) + labR(704, 400, 16, 186, 4, LAB.metal);
    /* tuyau et capteur */
    s += labP("M214 " + Y + " H150 Q96 " + Y + " 96 360 V430", null, LAB.line, 20) + labP("M214 " + Y + " H150 Q96 " + Y + " 96 360 V430", null, "#eaf3f7", 11);
    s += labG(124, 600, 1, labShadow(122)) + labR(14, 430, 220, 170, 14, LAB.ink) + labR(28, 450, 192, 74, 6, "#bfe0a8") + labT(124, 500, c1nb(1000 * C12_MAR[0].P[i], 0) + " hPa", { size: 38, anchor: "middle", hand: 1 }) + labT(124, 566, "capteur", { size: 29, anchor: "middle", weight: 600, fill: "#fff" });
    /* corps */
    s += labP("M214 " + (Y - 16) + " H240 L" + X + " " + yt + " H852 V" + yb + " H" + X + " L240 " + (Y + 16) + " H214Z", "rgba(255,255,255,0.72)", LAB.line, 6);
    s += labR(X, yt + 5, xp - X, h - 10, 0, "rgba(238,132,52,0.10)");
    /* entités */
    G.nb(26, X + 16, yt + 20, X + 520, yb - 20);
    G.avance(dt, 230, X + 12, yt + 17, xp - 13, yb - 17, (q, c) => { if (c === 1) hits.push([q[1], now]); });
    s += c12boules(G.p, 10);
    /* piston */
    s += labR(xp + 24, Y - 13, 316, 26, 4, LAB.metal) + labR(xp, yt + 7, 28, h - 14, 6, LAB.ink) + labR(xp + 336, Y - 74, 22, 148, 8, LAB.metal2) + labR(842, yt - 14, 20, h + 28, 6, LAB.line);
    hits = hits.filter((q) => now - q[1] < 500);
    hits.forEach((q) => { const u = (now - q[1]) / 500; s += c16arrow(xp, q[0], xp + 62, q[0], C12.force, 8, 22, 1 - u * u); });
    for (let g = 0; g <= 60; g += 10) s += c16line(X + W * g, yb - 6, X + W * g, yb - (g % 20 ? 26 : 40), LAB.ink, 4) + (g % 20 ? "" : labT(X + W * g, yb + 46, g, { size: 32, anchor: "middle", weight: 700 }));
    return s + labT(X + W * 60 + 30, yb + 46, "mL", { size: 32, weight: 700 }) + labT(300, yt - 34, "air enfermé : quantité et température constantes", { size: 34, hand: 1 }) + labT(300, 668, "flèche rouge : un choc sur le piston", { size: 30, weight: 600, fill: "#7a1f0f" });
  }
  function ballon(now) {
    const m = C12_MAR[1]; az += (m.z[i] - az) * 0.1; if (Math.abs(az - m.z[i]) < 0.03) az = m.z[i];
    const V = 3 / (1 + az / 10), YS = 120, y = YS + az * 15.5, r = 92 * Math.cbrt(V / 3) , x = 560;
    let s = '<clipPath id="' + U + 'c"><rect width="1780" height="' + H + '" rx="26"/></clipPath><linearGradient id="' + U + 'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8cc3e2"/><stop offset="1" stop-color="#356a8c"/></linearGradient><g clip-path="url(#' + U + 'c)">' + labR(0, 0, 1780, H, 0, "#e3f1f8") + '<rect x="0" y="' + YS + '" width="1780" height="600" fill="url(#' + U + 'g)"/>', d = "M0 " + YS;
    for (let a = 0; a < 1780; a += 90) d += " q45 " + (a / 90 % 2 ? 9 : -9) + " 90 0";
    s += labP(d, null, "#fff", 5) + labP("M0 700 V672 Q300 654 700 674 T1780 664 V700Z", "#e2c58f");
    m.z.forEach((z) => { const g = YS + z * 15.5; s += c16line(130, g, 180, g, "#fff", 5) + labT(116, g + 12, z + " m", { size: 36, anchor: "end", hand: 1, fill: z ? "#fff" : LAB.ink }).replace(z ? "~" : 'y="132.0"', 'y="106"'); });
    s += c16line(180, y, x - r - 26, y, "#fff", 3, "4 13", 0.8);
    /* corde et lest */
    s += c16line(x, y + r * 1.08, x, y + r * 1.08 + 20, LAB.ink, 5) + labR(x - 22, y + r * 1.08 + 16, 44, 26, 6, LAB.ink);
    s += '<ellipse cx="' + x + '" cy="' + c16f(y) + '" rx="' + c16f(r * 0.92) + '" ry="' + c16f(r * 1.06) + '" fill="' + LAB.or + '" stroke="' + LAB.edge + '" stroke-width="5"/>' + labP("M" + c16f(x - r * 0.5) + " " + c16f(y - r * 0.3) + " Q" + c16f(x - r * 0.42) + " " + c16f(y - r * 0.68) + " " + c16f(x - r * 0.08) + " " + c16f(y - r * 0.78), null, "#ffd9b3", 10) + labP("M" + (x - 11) + " " + c16f(y + r * 1.06 + 12) + " L" + x + " " + c16f(y + r * 1.04) + " L" + (x + 11) + " " + c16f(y + r * 1.06 + 12) + "Z", LAB.edge);
    s += labT(x + 130, Math.max(YS + 66, y - 6), c1i("V") + " = " + nv(m.V[i]) + " L", { size: 46, hand: 1, fill: "#fff" }) + labT(x + 130, Math.max(YS + 118, y + 46), c1i("P") + " = " + c1nb(m.P[i], 1) + " × 10⁵ Pa", { size: 40, hand: 1, fill: "#fff" });
    return s + "</g>";
  }
  function scene(now) { const dt = c12dt(S, now); return k ? ballon(now) : seringue(now, dt); }
  function fiche() {
    const m = C12_MAR[k], gx = 74, gy = 332, pm = k ? 4.6 : 3.5, mx = inv ? m.im : m.vm, X = (a) => gx + a / mx * 396, Y = (p) => gy - p / pm * 258;
    let b = labT(34, 42, c1i("P") + " (10⁵ Pa)", { size: 31, hand: 1 });
    for (let p = 1; p < pm; p++) b += c16line(gx, Y(p), 478, Y(p), LAB.paper2, 3) + labT(gx - 12, Y(p) + 9, p, { size: 26, anchor: "end", weight: 600 });
    if (vus[k].length > 2) {
      if (inv) b += c16line(gx, gy, X(mx * 0.96), Y(m.c * mx * 0.96), LAB.bl, 5, null, 0.7);
      else { let d = ""; for (let a = m.c / (pm * 0.97); a <= mx; a += mx / 60) d += (d ? " L" : "M") + c16f(X(a)) + " " + c16f(Y(m.c / a)); b += labP(d, null, LAB.bl, 5, ' opacity="0.7"'); }
    }
    b += c16arrow(gx, gy, 496, gy, LAB.ink, 5, 18) + c16arrow(gx, gy, gx, 56, LAB.ink, 5, 18);
    (inv ? m.it : m.vt).forEach((a) => { b += c16line(X(a), gy, X(a), gy + 9, LAB.ink, 4) + labT(X(a), gy + 36, String(a).replace(".", ","), { size: 26, anchor: "middle", weight: 600 }); });
    b += labT(478, gy + 72, inv ? "1 / " + c1i("V") + " (" + m.iu + ")" : c1i("V") + " (" + m.u + ")", { size: 30, anchor: "end", hand: 1 });
    vus[k].forEach((j) => { b += c16dot(X(inv ? 1 / m.V[j] : m.V[j]), Y(m.P[j]), j === i ? 13 : 9, j === i ? LAB.red : LAB.or, null, LAB.ink); });
    b += c16line(34, 424, 478, 424, LAB.paper2, 4) + labT(34, 474, c1i("P") + " × " + c1i("V") + " = " + c1nb(m.P[i], 1) + " × 10⁵ × " + nv(m.V[i]), { size: k ? 33 : 36, hand: 1 }) + labT(34, 530, "= " + c1nb(m.c, k ? 1 : 0) + " × 10⁵ Pa·" + m.u, { size: 42, hand: 1, fill: C1.brun });
    return c1fiche(630, inv ? "P en fonction de 1/V" : "P en fonction de V", b);
  }
  c1scene(cfg, {
    titre: "Loi de Mariotte : pression et volume d'un gaz à température constante", h: H, hf: 630, deckW: "95%", repos: 20, scene: scene, fiche: fiche,
    ctl: [
      { type: "choix", noms: C12_MAR.map((m) => m.n), val: () => k, set: (j) => { k = j; i = 0; hits = []; } },
      { type: "pas", nom: "Volume", aria: "le volume", val: () => C12_MAR[0].V[i] + " mL", go: (d) => { i = Math.max(0, Math.min(4, i - d)); if (vus[0].indexOf(i) < 0) vus[0].push(i); }, lim: () => [i === 4, i === 0], vu: () => k === 0 },
      { type: "pas", nom: "Profondeur", aria: "la profondeur", val: () => C12_MAR[1].z[i] + " m", go: (d) => { i = Math.max(0, Math.min(4, i + d)); if (vus[1].indexOf(i) < 0) vus[1].push(i); }, lim: () => [i === 0, i === 4], vu: () => k === 1 },
      { type: "choix", nom: "Graphique", noms: ["selon <em>V</em>", "selon 1/<em>V</em>"], val: () => inv, set: (j) => { inv = j; } }
    ],
    texte: () => {
      const m = C12_MAR[k], f = c1nb(m.P[i], 1).replace(",0", "");
      return i === 0
        ? c12texte(k ? "En surface, le ballon contient 3,0 L d'air" : "Le piston est à 60 mL, la pression vaut 1,0 × 10⁵ Pa", k ? "La pression augmente de 1 × 10⁵ Pa tous les 10 m environ. Quel sera le volume du ballon à 10 m ? et à 20 m ?" : "On pousse le piston jusqu'à 30 mL : le volume est divisé par 2. Que devient la pression ?")
        : c12texte("Pression multipliée par " + f + ", volume divisé par " + f, inv && vus[k].length > 2 ? "En fonction de 1/V, les points sont alignés avec l'origine : P est proportionnelle à 1/V. C'est un bon moyen de tester la loi." : k ? "Le produit P × V n'a pas changé. À la remontée, le ballon reprendra son volume de départ." : "Les entités ont la même agitation, mais moins de place : elles heurtent le piston plus souvent. Le produit P × V n'a pas changé.");
    }
  });
}
