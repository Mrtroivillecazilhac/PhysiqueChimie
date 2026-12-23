/* Animations du chapitre 17 — 2nde — « Lois de l'électricité ».
   initBranches (loi des nœuds + loi des mailles en dérivation), initOhm (caractéristique d'un conducteur ohmique),
   initThermistor (courbe d'étalonnage d'une thermistance). */

var C17 = {
  chalk: "#f2ede1", dim: "#c9c2b0", yellow: "#e8c468", teal: "#6bbfab", coral: "#d97a63", blue: "#9fd3e6",
  font: "'Space Grotesk',sans-serif", hand: "LMRoman,Georgia,serif", line: "rgba(242,237,225,0.14)"
};
function c17N(v) { return Math.round(v * 100) / 100; }
function c17El(id) { return id ? document.getElementById(id) : null; }
function c17Fr(v, d) { return (d == null ? String(v) : Number(v).toFixed(d)).replace(".", ","); }
function c17Listen(el, type, fn) {
  if (!el) return;
  el.__c17H = el.__c17H || {};
  if (el.__c17H[type]) el.removeEventListener(type, el.__c17H[type]);
  el.__c17H[type] = fn;
  el.addEventListener(type, fn);
}
function c17Text(x, y, txt, color, size, anchor, hand, weight) {
  return '<text transform="translate(' + c17N(x) + " " + c17N(y) + ') scale(0.25)" font-size="' + c17N(size * 4) + '" fill="' + color
    + '" font-family="' + (hand ? C17.hand : C17.font) + '" text-anchor="' + (anchor || "start") + '"'
    + (weight ? ' font-weight="' + weight + '"' : "") + ">" + txt + "</text>";
}
function c17Line(x1, y1, x2, y2, c, w, dash) {
  return '<line x1="' + c17N(x1) + '" y1="' + c17N(y1) + '" x2="' + c17N(x2) + '" y2="' + c17N(y2) + '" stroke="' + c + '" stroke-width="' + (w || 1) + '"'
    + (dash ? ' stroke-dasharray="' + dash + '"' : "") + ' stroke-linecap="round"/>';
}
function c17Strong(t, c) { return '<strong style="color:' + (c || C17.yellow) + '">' + t + "</strong>"; }
function c17Toggle(btns, idx) {
  btns.forEach(function (b, i) {
    if (!b) return;
    var on = i === idx;
    b.setAttribute("aria-pressed", on ? "true" : "false");
    b.classList.toggle("active-hist", on);
    if (b.classList.contains("toggle-btn")) return;
    b.style.borderStyle = on ? "solid" : "dashed";
    b.style.borderColor = on ? C17.yellow : "rgba(242,237,225,0.22)";
    b.style.color = on ? C17.yellow : C17.dim;
  });
}
function ch17Loop(svg, fn) {
  if (svg.__c17Loop) svg.__c17Loop.stop = true;
  var L = { stop: false, t0: performance.now() };
  svg.__c17Loop = L;
  fn(0);
  function tick(now) {
    if (L.stop || !svg.isConnected) return;
    if (svg.getBoundingClientRect().width > 0) fn((now - L.t0) / 1000);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  return L;
}
/* Petite flèche (tête) au point (x,y) orientée selon (dx,dy). */
function c17Head(x, y, dx, dy, c, s) {
  s = s || 4;
  var L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
  var bx = x - ux * s, by = y - uy * s;
  return '<path d="M' + c17N(x) + " " + c17N(y) + " L" + c17N(bx - uy * s * 0.55) + " " + c17N(by + ux * s * 0.55)
    + " L" + c17N(bx + uy * s * 0.55) + " " + c17N(by - ux * s * 0.55) + ' Z" fill="' + c + '"/>';
}
/* Position le long d'une polyligne à l'abscisse curviligne d. */
function c17Along(pts, d) {
  for (var i = 0; i < pts.length - 1; i++) {
    var a = pts[i], b = pts[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (d <= l) return [a[0] + (b[0] - a[0]) * d / l, a[1] + (b[1] - a[1]) * d / l];
    d -= l;
  }
  return pts[pts.length - 1];
}
function c17Len(pts) {
  var s = 0;
  for (var i = 0; i < pts.length - 1; i++) s += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
  return s;
}

/* ---------- Outils de dessin communs aux trois animations ---------- */
var C17_BG = "#16261f", C17_WIRE = "rgba(242,237,225,0.72)";
function c17Rich(x, y, html, color, size, anchor) { return c17Text(x, y, html, color, size, anchor, true); }
function c17It(t, sub) { return '<tspan font-style="italic">' + t + "</tspan>" + (sub ? '<tspan font-size="70%" dy="0.28em">' + sub + '</tspan><tspan dy="-0.2em">&#8203;</tspan>' : ""); }
function c17Path(pts, c, w) {
  return '<polyline points="' + pts.map(function (p) { return p[0] + "," + p[1]; }).join(" ") + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"/>';
}
/* Appareil rond : ampèremètre, voltmètre, générateur. */
function c17Dial(x, y, r, letter, c) {
  return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + C17_BG + '" stroke="' + c + '" stroke-width="1.6"/>' + c17Text(x, y + r * 0.36, letter, c, r * 1.05, "middle", false, 600);
}
/* Flèche de tension : la pointe est du côté de la première lettre. */
function c17Volt(x1, y1, x2, y2, c) { return c17Line(x1, y1, x2, y2, c, 1.6) + c17Head(x2, y2, x2 - x1, y2 - y1, c, 7); }
/* Charges mobiles : même espacement partout, vitesse proportionnelle à I (le débit se conserve aux nœuds). */
function c17Flow(g, pts, color) {
  var L = c17Len(pts), n = Math.max(1, Math.round(L / 13)), sp = L / n, ph = 0, c = [];
  for (var i = 0; i < n; i++) {
    var e = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    e.setAttribute("r", "2.5"); e.setAttribute("fill", color); g.appendChild(e); c.push(e);
  }
  return function (I, dt) {
    ph = (ph + I * 330 * dt) % sp;
    c.forEach(function (e, i) { var p = c17Along(pts, i * sp + ph); e.setAttribute("cx", c17N(p[0])); e.setAttribute("cy", c17N(p[1])); });
  };
}
function c17Layers(svg, w, h) {
  svg.setAttribute("viewBox", "0 0 " + w + " " + h);
  svg.innerHTML = "<g></g><g></g><g></g>";
  return svg.children;
}
function c17Still() { return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
/* Repère gradué : renvoie le dessin des axes. */
function c17Axes(a) {
  var s = "", i;
  for (i = a.dx; i <= a.xm; i += a.dx) s += c17Line(a.gx(i), a.y0, a.gx(i), a.y0 - a.h, C17.line, 0.6) + c17Text(a.gx(i), a.y0 + 12, i, C17.dim, 9, "middle");
  for (i = a.dy; i <= a.ym; i += a.dy) s += c17Line(a.x0, a.gy(i), a.x0 + a.w, a.gy(i), C17.line, 0.6) + c17Text(a.x0 - 5, a.gy(i) + 3, i, C17.dim, 9, "end");
  s += c17Text(a.x0 - 5, a.y0 + 12, "0", C17.dim, 9, "end");
  s += c17Line(a.x0, a.y0, a.x0 + a.w + 5, a.y0, C17.chalk, 1.2) + c17Head(a.x0 + a.w + 11, a.y0, 1, 0, C17.chalk, 6);
  s += c17Line(a.x0, a.y0, a.x0, a.y0 - a.h - 5, C17.chalk, 1.2) + c17Head(a.x0, a.y0 - a.h - 11, 0, -1, C17.chalk, 6);
  return s + c17Rich(a.x0 + a.w + 10, a.y0 + 24, a.xl, C17.chalk, 11, "end") + c17Rich(a.x0 + 8, a.y0 - a.h - 5, a.yl, C17.chalk, 11, "start");
}

/* ---------- 1. Circuit en dérivation : loi des nœuds et loi des mailles ----------
   viewIds : trois boutons (nœud A, maille avec R₁, maille avec R₂). */
function initBranches(cfg) {
  var svg = c17El(cfg.svgId), readout = c17El(cfg.readoutId);
  if (!svg) return;
  var lay = c17Layers(svg, 384, 240), gBack = lay[0], gDots = lay[1], gTop = lay[2];
  var sE = c17El(cfg.eId), s1 = c17El(cfg.r1Id), s2 = c17El(cfg.r2Id);
  var oE = c17El(cfg.eOutId), o1 = c17El(cfg.r1OutId), o2 = c17El(cfg.r2OutId);
  var vb = (cfg.viewIds || []).map(c17El), view = 0, k0 = cfg.scale || 1, x = {};
  function px(v) { return Math.round(v * k0) + "px"; }
  var L = 66, M = 182, R = 302, T = 46, B = 214, G = 130;
  var flows = [
    [c17Flow(gDots, [[L, G], [L, T], [M, T]], C17.yellow), "I"], [c17Flow(gDots, [[M, B], [L, B], [L, G]], C17.yellow), "I"],
    [c17Flow(gDots, [[M, T], [M, B]], C17.teal), "I1"], [c17Flow(gDots, [[M, T], [R, T], [R, B], [M, B]], C17.coral), "I2"]
  ];
  function group(on, s) { return '<g opacity="' + (on ? 1 : 0.28) + '">' + s + "</g>"; }
  function branch(cx, col, n, i) {
    var node = view === 0, on = node || view === n, s = node ? c17Dial(cx, 82, 11, "A", col) : "";
    s += '<rect x="' + (cx - 10) + '" y="128" width="20" height="44" rx="1.5" fill="' + C17_BG + '" stroke="' + col + '" stroke-width="2"/>';
    s += c17Rich(cx - 16, 154, c17It("R", n), col, 13, "end");
    if (node) s += c17Rich(cx - 16, 80, c17It("I", n), col, 13, "end") + c17Text(cx - 16, 94, c17Fr(i, 1) + " mA", col, 10.5, "end", false, 600) + c17Head(cx, 116, 0, 1, col, 9);
    else if (on) s += c17Volt(cx + 21, 174, cx + 21, 126, col) + c17Rich(cx + 27, 148, c17It("U", n), col, 13, "start") + c17Text(cx + 27, 162, c17Fr(x.E, 1) + " V", col, 10.5, "start", false, 600);
    return group(on, s);
  }
  function draw() {
    var node = view === 0, s = "";
    if (!node) {
      var xr = view === 1 ? M : R;
      s += '<rect x="' + L + '" y="' + T + '" width="' + (xr - L) + '" height="' + (B - T) + '" fill="rgba(159,211,230,0.09)"/>';
    }
    s += group(node || view === 2, c17Path([[M, T], [R, T], [R, B], [M, B]], C17_WIRE, 1.8)) + group(node || view === 1, c17Path([[M, T], [M, B]], C17_WIRE, 1.8));
    s += c17Path([[M, T], [L, T], [L, B], [M, B]], C17_WIRE, 1.8);
    if (!node) s += c17Path([[L, T], [xr, T], [xr, B], [L, B], [L, T]], C17.blue, 3.2);
    gBack.innerHTML = s;
    gDots.setAttribute("opacity", node ? 1 : 0);

    s = c17Dial(L, G, 17, "G", C17.chalk) + c17Text(L + 9, G - 23, "+", C17.chalk, 13, "start") + c17Text(L + 9, G + 31, "−", C17.chalk, 13, "start");
    s += c17Rich(L - 7, G - 23, "P", C17.dim, 11, "end") + c17Rich(L - 7, G + 31, "N", C17.dim, 11, "end");
    if (node) {
      s += c17Dial(112, T, 11, "A", C17.yellow) + c17Rich(112, 14, c17It("I"), C17.yellow, 13, "middle") + c17Text(112, 29, c17Fr(x.i, 1) + " mA", C17.yellow, 10.5, "middle", false, 600) + c17Head(152, T, 1, 0, C17.yellow, 9);
      s += '<circle cx="' + M + '" cy="' + T + '" r="11" fill="none" stroke="' + C17.chalk + '" stroke-width="1" stroke-dasharray="3 3"/>';
    } else {
      s += c17Volt(L - 25, 154, L - 25, 106, C17.yellow) + c17Rich(L - 31, 128, c17It("U", "PN"), C17.yellow, 13, "end") + c17Text(L - 31, 142, c17Fr(x.E, 1) + " V", C17.yellow, 10.5, "end", false, 600);
      /* sens de parcours : flèche tournante */
      s += '<path d="M 108 124 A 14 14 0 1 1 113 139" fill="none" stroke="' + C17.blue + '" stroke-width="2" stroke-linecap="round"/>' + c17Head(108, 140, -1, 0.05, C17.blue, 8);
      s += c17Text(120, 192, "sens de", C17.blue, 9.5, "middle") + c17Text(120, 203, "parcours", C17.blue, 9.5, "middle");
    }
    s += branch(M, C17.teal, 1, x.i1) + branch(R, C17.coral, 2, x.i2);
    s += '<circle cx="' + M + '" cy="' + T + '" r="4.5" fill="' + C17.chalk + '"/><circle cx="' + M + '" cy="' + B + '" r="4.5" fill="' + C17.chalk + '"/>';
    s += c17Rich(M, T - 16, "A", C17.chalk, 13, "middle") + c17Rich(M, B + 18, "B", C17.chalk, 13, "middle");
    gTop.innerHTML = s;
  }
  function big(t, c) { return '<div style="font-family:LMRoman,Georgia,serif;font-size:' + px(42) + ";line-height:1.3;color:" + (c || C17.yellow) + ";margin:" + px(10) + ' 0;">' + t + "</div>"; }
  function bar(w, c) { return '<span style="display:block;box-sizing:border-box;width:' + w + "%;background:" + c + ';"></span>'; }
  function sub(l, n, c) { return '<span style="color:' + c + '"><em>' + l + "</em>" + (n ? "<sub>" + n + "</sub>" : "") + "</span>"; }
  function info() {
    if (!readout) return;
    var I1 = sub("I", 1, C17.teal), I2 = sub("I", 2, C17.coral), row = '<div style="display:flex;gap:2px;height:' + px(24) + ";margin-top:" + px(6) + ';">', h;
    if (view === 0) {
      var p = c17N(100 * x.i1 / x.i);
      h = "<div>Au nœud A, " + sub("I", "", C17.yellow) + " arrive, " + I1 + " et " + I2 + " repartent.</div>" + row + bar(100, C17.yellow) + "</div>" + row + bar(p, C17.teal) + bar(100 - p, C17.coral) + "</div>"
        + big(sub("I", "", C17.yellow) + " = " + I1 + " + " + I2, C17.chalk)
        + '<div style="color:' + C17.chalk + ';">' + c17Fr(x.i, 1) + " mA = " + c17Fr(x.i1, 1) + " mA + " + c17Fr(x.i2, 1) + " mA</div>"
        + '<div style="font-size:' + px(26) + ";margin-top:" + px(8) + ';">' + (x.I1 === x.I2 ? "Les deux résistances sont égales : le courant se partage en deux parts égales." : "La branche de plus faible résistance est parcourue par le courant le plus intense.") + "</div>";
    } else {
      var c = view === 1 ? C17.teal : C17.coral, U = sub("U", view, c), P = sub("U", "PN", C17.yellow);
      h = "<div>Fléchée dans le sens de parcours : " + P + "</div><div>Fléchée dans l'autre sens : " + U + "</div>" + big(P + " = " + U + " = " + c17Fr(x.E, 1) + " V", C17.chalk)
        + '<div style="font-size:' + px(26) + ";margin-top:" + px(8) + ';">' + (view === 1 ? "Changer <em>R</em><sub>1</sub> ou <em>R</em><sub>2</sub> : la tension aux bornes de la branche reste la même." : "Les deux branches ont donc la même tension à leurs bornes : <em>U</em><sub>1</sub> = <em>U</em><sub>2</sub> = <em>U</em><sub>PN</sub>.") + "</div>";
    }
    readout.innerHTML = h;
  }
  function render() {
    var E = sE ? +sE.value : 6, R1 = s1 ? +s1.value : 100, R2 = s2 ? +s2.value : 220;
    /* i, i1, i2 : valeurs affichées en mA, arrondies pour que la somme tombe toujours juste */
    x = { E: E, I1: E / R1, I2: E / R2, I: E / R1 + E / R2, i1: Math.round(1e4 * E / R1) / 10, i2: Math.round(1e4 * E / R2) / 10 };
    x.i = Math.round(10 * (x.i1 + x.i2)) / 10;
    if (oE) oE.textContent = c17Fr(E, 1) + " V";
    if (o1) o1.textContent = R1 + " Ω";
    if (o2) o2.textContent = R2 + " Ω";
    c17Toggle(vb, view); draw(); info();
  }
  [sE, s1, s2].forEach(function (el) { c17Listen(el, "input", render); });
  vb.forEach(function (b, i) { c17Listen(b, "click", function () { view = i; render(); }); });
  render();
  var last = 0, still = c17Still();
  ch17Loop(svg, function (t) {
    var dt = still ? 0 : Math.min(0.05, t - last); last = t;
    if (view === 0) flows.forEach(function (f) { f[0](x[f[1]], dt); });
  });
}

/* ---------- 2. Montage et caractéristique d'un conducteur ohmique ----------
   Les mesures de chaque conducteur restent affichées, pour comparer les pentes. */
var C17_RES = [47, 100, 220], C17_COL = ["#6bbfab", "#e8c468", "#d97a63"], C17_NUM = ["①", "②", "③"];
function initOhm(cfg) {
  var svg = c17El(cfg.svgId), readout = c17El(cfg.readoutId);
  if (!svg) return;
  var lay = c17Layers(svg, 280, 312), gBack = lay[0], gDots = lay[1], gTop = lay[2];
  var sI = c17El(cfg.iId), oI = c17El(cfg.iOutId), meter = c17El(cfg.meterId);
  var rb = (cfg.resIds || []).map(c17El), bM = c17El(cfg.measureId), bC = c17El(cfg.clearId);
  var k0 = cfg.scale || 1, ri = 1, all = [[], [], []];
  function px(v) { return Math.round(v * k0) + "px"; }
  var ax = { x0: 34, y0: 284, w: 220, h: 146, xm: 50, ym: 12, dx: 10, dy: 2, xl: c17It("I") + " (mA)", yl: c17It("U") + " (V)" };
  ax.gx = function (i) { return ax.x0 + i / ax.xm * ax.w; };
  ax.gy = function (u) { return ax.y0 - u / ax.ym * ax.h; };
  function curI() { return sI ? +sI.value : 20; }
  function curU() { return C17_RES[ri] * curI() / 1000; }
  function slope(pts) {
    var n = 0, d = 0;
    if (pts.length < 2) return null;
    pts.forEach(function (p) { n += p.i * p.u; d += p.i * p.i; });
    return n / d;
  }
  var loop = [[34, 56], [34, 20], [256, 20], [256, 102], [34, 102], [34, 56]];
  gBack.innerHTML = c17Path(loop, C17_WIRE, 1.8) + c17Path([[136, 20], [136, 62], [212, 62], [212, 20]], C17_WIRE, 1.8);
  var flow = c17Flow(gDots, loop, C17.blue);
  function draw() {
    var ci = curI(), cu = curU(), col = C17_COL[ri], s = "";
    /* montage : générateur réglable, ampèremètre en série, voltmètre en dérivation */
    s += c17Line(16, 79, 50, 43, C17.chalk, 1.4) + c17Head(54, 39, 1, -1.07, C17.chalk, 7) + c17Dial(34, 60, 15, "G", C17.chalk);
    s += c17Dial(86, 20, 12, "A", C17.blue) + c17Text(86, 46, c17Fr(ci, 1) + " mA", C17.blue, 10.5, "middle", false, 600);
    s += '<rect x="150" y="10" width="48" height="20" rx="1.5" fill="' + C17_BG + '" stroke="' + col + '" stroke-width="2"/>' + c17Text(174, 24.5, C17_NUM[ri], col, 12, "middle", false, 600);
    s += '<circle cx="136" cy="20" r="3" fill="' + C17.chalk + '"/><circle cx="212" cy="20" r="3" fill="' + C17.chalk + '"/>';
    s += c17Dial(174, 62, 12, "V", C17.chalk) + c17Text(174, 88, c17Fr(cu, 2) + " V", C17.chalk, 10.5, "middle", false, 600);
    /* graphique */
    s += c17Axes(ax);
    [0, 1, 2].sort(function (a, b) { return (a === ri) - (b === ri); }).forEach(function (n) {
      var pts = all[n], k = slope(pts), c = C17_COL[n], g = "";
      if (k != null) g += c17Line(ax.gx(0), ax.gy(0), ax.gx(50), ax.gy(k * 50), c, 1.8) + c17Text(ax.gx(50) + 5, ax.gy(k * 50) + 4, C17_NUM[n], c, 11, "start", false, 600);
      pts.forEach(function (p) { g += c17Line(ax.gx(p.i) - 4, ax.gy(p.u), ax.gx(p.i) + 4, ax.gy(p.u), c, 1.8) + c17Line(ax.gx(p.i), ax.gy(p.u) - 4, ax.gx(p.i), ax.gy(p.u) + 4, c, 1.8); });
      s += '<g opacity="' + (n === ri ? 1 : 0.5) + '">' + g + "</g>";
    });
    s += c17Line(ax.gx(ci), ax.y0, ax.gx(ci), ax.gy(cu), C17.dim, 0.9, "3 3") + c17Line(ax.x0, ax.gy(cu), ax.gx(ci), ax.gy(cu), C17.dim, 0.9, "3 3");
    s += '<circle cx="' + c17N(ax.gx(ci)) + '" cy="' + c17N(ax.gy(cu)) + '" r="5" fill="none" stroke="' + C17.chalk + '" stroke-width="1.5"/>';
    gTop.innerHTML = s;
  }
  function info() {
    var ci = curI(), cu = curU(), pts = all[ri], k = slope(pts), col = C17_COL[ri];
    if (oI) oI.textContent = ci + " mA";
    if (meter) meter.innerHTML = "<span>Ampèremètre : " + c17Strong(c17Fr(ci, 1) + " mA", C17.blue) + "</span><span>Voltmètre : " + c17Strong(c17Fr(cu, 2) + " V", C17.chalk) + "</span>";
    if (!readout) return;
    if (k == null) {
      readout.innerHTML = pts.length ? "1 point placé. Changer <em>I</em> et mesurer encore pour tracer la caractéristique."
        : ci ? "Régler l'intensité, puis cliquer sur « Mesurer » pour placer le point <span style=\"white-space:nowrap\">(<em>I</em> ; <em>U</em>)</span>." : "Le courant est nul : augmenter <em>I</em> avant de mesurer.";
      return;
    }
    var p = pts[pts.length - 1];
    readout.innerHTML = pts.length + " points alignés sur une " + c17Strong("droite passant par l'origine", col) + "."
      + '<div style="font-family:LMRoman,Georgia,serif;font-size:' + px(38) + ";line-height:1.35;color:" + col + ";margin:" + px(8) + ' 0;"><em>R</em> = <em>U</em> / <em>I</em> = ' + c17Fr(p.u, 2) + " / " + c17Fr(p.i / 1000, 3) + " ≈ " + Math.round(k * 1000) + " Ω</div>"
      + '<div style="font-size:' + px(26) + ';">La résistance est le coefficient directeur de la droite (<em>I</em> en ampères). Essayer un autre conducteur pour comparer les pentes.</div>';
  }
  function render() { c17Toggle(rb, ri); draw(); info(); }
  rb.forEach(function (b, i) { c17Listen(b, "click", function () { ri = i; render(); }); });
  c17Listen(sI, "input", render);
  c17Listen(bM, "click", function () {
    var ci = curI();
    if (ci > 0) { all[ri] = all[ri].filter(function (p) { return p.i !== ci; }); all[ri].push({ i: ci, u: curU() }); }
    render();
  });
  c17Listen(bC, "click", function () { all = [[], [], []]; render(); });
  render();
  var last = 0, still = c17Still();
  ch17Loop(svg, function (t) { var dt = still ? 0 : Math.min(0.05, t - last); last = t; flow(curI() / 1000 * 4, dt); });
}

/* ---------- 3. Étalonnage d'une thermistance : le montage et la courbe ---------- */
function c17Rth(T) { return 100 * Math.exp(-0.035 * T); }
function c17Mix(a, b, t) { return "rgb(" + a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); }).join(",") + ")"; }
function initThermistor(cfg) {
  var svg = c17El(cfg.svgId), readout = c17El(cfg.readoutId);
  if (!svg) return;
  var lay = c17Layers(svg, 280, 312), gTop = lay[1];
  var sT = c17El(cfg.tId), oT = c17El(cfg.tOutId), k0 = cfg.scale || 1;
  function px(v) { return Math.round(v * k0) + "px"; }
  var ax = { x0: 34, y0: 284, w: 220, h: 140, xm: 80, ym: 100, dx: 10, dy: 20, xl: c17It("T") + " (°C)", yl: c17It("R") + " (Ω)" };
  ax.gx = function (t) { return ax.x0 + t / ax.xm * ax.w; };
  ax.gy = function (r) { return ax.y0 - r / ax.ym * ax.h; };
  function render() {
    var T = sT ? +sT.value : 20, R = c17Rth(T), h = T / 80, s = "", d = "", v, w = c17Mix([95, 165, 205], [217, 122, 99], h);
    /* bécher, eau et plaque chauffante */
    s += '<rect x="28" y="100" width="98" height="9" rx="2" fill="' + c17Mix([62, 80, 72], [217, 122, 99], h) + '"/>';
    s += '<rect x="38" y="46" width="78" height="52" fill="' + w + '" opacity="0.5"/>' + c17Line(38, 46, 116, 46, w, 1.4);
    s += c17Path([[34, 24], [38, 28], [38, 98], [116, 98], [116, 28], [120, 24]], C17.chalk, 1.8);
    /* thermomètre */
    s += '<rect x="55" y="6" width="7" height="74" rx="3.5" fill="' + C17_BG + '" stroke="' + C17.chalk + '" stroke-width="1.1"/>';
    s += c17Line(58.5, 80, 58.5, 72 - 58 * h, C17.coral, 3) + '<circle cx="58.5" cy="82" r="5.5" fill="' + C17.coral + '" stroke="' + C17.chalk + '" stroke-width="1.1"/>';
    s += c17Text(50, 17, T + " °C", C17.coral, 10.5, "end", false, 600);
    /* thermistance et ohmmètre */
    s += '<path d="M 92 66 V 14 Q 92 8 98 8 H 146 Q 152 8 152 14 V 82 Q 152 88 158 88 H 172" fill="none" stroke="' + C17_WIRE + '" stroke-width="1.6"/>';
    s += '<path d="M 98 66 V 20 Q 98 14 104 14 H 140 Q 146 14 146 20 V 90 Q 146 96 152 96 H 172" fill="none" stroke="' + C17_WIRE + '" stroke-width="1.6"/>';
    s += '<circle cx="95" cy="70" r="7.5" fill="' + C17.yellow + '" stroke="' + C17_BG + '" stroke-width="1.2"/>';
    s += '<rect x="172" y="22" width="86" height="84" rx="8" fill="#1d3229" stroke="' + C17.chalk + '" stroke-width="1.6"/><rect x="180" y="31" width="70" height="28" rx="3" fill="#0f1a15"/>';
    s += c17Text(246, 51, c17Fr(R, 1) + " Ω", C17.yellow, 15, "end", false, 600) + c17Text(215, 78, "ohmmètre", C17.dim, 9.5, "middle");
    s += '<circle cx="180" cy="88" r="3" fill="' + C17.chalk + '"/><circle cx="180" cy="96" r="3" fill="' + C17.chalk + '"/>' + c17Line(172, 88, 180, 88, C17_WIRE, 1.6) + c17Line(172, 96, 180, 96, C17_WIRE, 1.6);
    /* courbe d'étalonnage */
    s += c17Axes(ax);
    for (v = 0; v <= 80; v += 2) d += (v ? " L" : "M") + c17N(ax.gx(v)) + " " + c17N(ax.gy(c17Rth(v)));
    s += '<path d="' + d + '" fill="none" stroke="' + C17.blue + '" stroke-width="2"/>';
    for (v = 0; v <= 80; v += 10) s += '<circle cx="' + c17N(ax.gx(v)) + '" cy="' + c17N(ax.gy(c17Rth(v))) + '" r="2.6" fill="' + C17.blue + '"/>';
    s += c17Line(ax.gx(T), ax.y0, ax.gx(T), ax.gy(R), C17.coral, 1.3, "4 3") + c17Line(ax.x0, ax.gy(R), ax.gx(T), ax.gy(R), C17.yellow, 1.3, "4 3");
    s += '<circle cx="' + c17N(ax.gx(T)) + '" cy="' + c17N(ax.gy(R)) + '" r="5.5" fill="' + C17.yellow + '" stroke="' + C17_BG + '" stroke-width="1.2"/>';
    gTop.innerHTML = s;
    if (oT) oT.textContent = T + " °C";
    if (readout) readout.innerHTML = "<div>À " + c17Strong(T + " °C", C17.coral) + ", la thermistance a une résistance de " + c17Strong(c17Fr(R, 1) + " Ω") + ".</div>"
      + '<div style="margin-top:' + px(14) + ';">Quand la température augmente, la résistance ' + c17Strong("diminue", C17.chalk) + ".</div>"
      + '<div style="font-size:' + px(26) + ";margin-top:" + px(14) + ';">Dans un thermomètre électronique, on fait la lecture inverse : on mesure <em>R</em>, puis on lit <em>T</em> sur la courbe.</div>';
  }
  c17Listen(sT, "input", render);
  render();
}
