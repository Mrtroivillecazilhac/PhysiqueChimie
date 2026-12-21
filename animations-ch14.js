/* ================================================================== */
/* Chapitre 14 — Étude énergétique (1ère spé PC)                       */
/* Une animation par sous-partie du cours (grand format, largeur 1780) */
/* ================================================================== */
var CH14_VERSION = 1;
var CH14 = { chalk: "#f2ede1", dim: "#c9c2b0", y: "#e8c468", t: "#6bbfab", c: "#d97a63", board: "#16261f", water: "#5a96d2", fh: "LMRoman,Georgia,serif", fb: "Space Grotesk, sans-serif" };

function c14$(id) { return id ? document.getElementById(id) : null; }
function c14f(v) { return (+v).toFixed(1); }
function c14fr(v, n) { return (+v).toFixed(n == null ? 2 : n).replace(".", ","); }
function c14op(op) { return op != null ? ' opacity="' + Math.max(0, Math.min(1, op)).toFixed(2) + '"' : ""; }
function c14t(x, y, s, o) {
  o = o || {};
  return '<text x="' + c14f(x) + '" y="' + c14f(y) + '" font-size="' + (o.size || 26) + '" fill="' + (o.fill || CH14.dim) + '" font-family="' + (o.font || CH14.fh) + '" text-anchor="' + (o.anchor || "start") + '"' + (o.weight ? ' font-weight="' + o.weight + '"' : "") + c14op(o.op) + '>' + s + '</text>';
}
function c14s(base, sub, size) {
  const d = c14f(size * 0.24);
  return base + '<tspan dy="' + d + '" font-size="' + c14f(size * 0.62) + '">' + sub + '</tspan><tspan dy="-' + d + '">\u200b</tspan>';
}
function c14arrow(x1, y1, x2, y2, col, w, head, op) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
  if (L < 2) return "";
  const ux = dx / L, uy = dy / L, h = Math.min(head || 20, L), bx = x2 - ux * h, by = y2 - uy * h;
  return '<g' + c14op(op) + '>' + (L > h + 1 ? '<line x1="' + c14f(x1) + '" y1="' + c14f(y1) + '" x2="' + c14f(bx + ux * 2) + '" y2="' + c14f(by + uy * 2) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/>' : "") +
    '<polygon points="' + c14f(x2) + ',' + c14f(y2) + ' ' + c14f(bx - uy * h * 0.55) + ',' + c14f(by + ux * h * 0.55) + ' ' + c14f(bx + uy * h * 0.55) + ',' + c14f(by - ux * h * 0.55) + '" fill="' + col + '"/></g>';
}
/* grandeur vectorielle dans le SVG : texte + flèche au-dessus. parts = [[base, indice], …] */
function c14v(x, y, parts, o) {
  o = o || {};
  const size = o.size || 34, col = o.fill || CH14.chalk;
  let w = 0, str = "";
  parts.forEach((p) => { w += p[0].length * size * 0.5 + (p[1] ? p[1].length * size * 0.34 : 0); str += p[1] ? c14s(p[0], p[1], size) : p[0]; });
  const a = o.anchor || "start", xs = a === "middle" ? x - w / 2 : a === "end" ? x - w : x, ya = y - size * 0.92;
  return c14t(x, y, str, { size: size, fill: col, anchor: a }) + c14arrow(xs, ya, xs + w + size * 0.12, ya, col, Math.max(2, size * 0.07), size * 0.26);
}
/* grandeur vectorielle en HTML (flèche au-dessus) */
function c14vh(x) {
  return '<span style="position:relative;display:inline-block;line-height:1;padding-top:0.16em;">' + x + '<span style="position:absolute;left:0.04em;right:0.14em;top:0.07em;border-top:0.06em solid currentColor;"></span><span style="position:absolute;right:0;top:0;border-style:solid;border-width:0.1em 0 0.1em 0.18em;border-color:transparent transparent transparent currentColor;"></span></span>';
}
function c14btn(id, fn) {
  const b = c14$(id);
  if (b) b.addEventListener("click", (e) => { fn(e); b.blur(); });
  return b;
}
function c14setBtn(b, on) {
  if (!b) return;
  b.style.background = on ? "#e8c468" : "transparent";
  b.style.color = on ? "#16261f" : "#f2ede1";
  b.style.borderColor = on ? "#e8c468" : "rgba(242,237,225,0.35)";
}
function c14clamp(v) { return Math.max(0, Math.min(1, v)); }
function c14ease(t) { t = c14clamp(t); return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
function c14tween(st, dur, onFrame) {
  if (st.raf) cancelAnimationFrame(st.raf);
  const t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / dur);
    onFrame(c14ease(k));
    st.raf = k < 1 ? requestAnimationFrame(step) : 0;
  };
  st.raf = requestAnimationFrame(step);
}
function c14readout(title, body, col) {
  return '<div style="display:flex;flex-direction:column;gap:6px;"><div style="font-family:LMRoman,Georgia,serif;font-size:40px;color:' + (col || "#e8c468") + ';line-height:1.15;">' + title + '</div><div style="font-size:28px;line-height:1.5;text-wrap:pretty;color:#f2ede1;">' + body + '</div></div>';
}
function c14line(x1, y1, x2, y2, col, w, dash, op) {
  return '<line x1="' + c14f(x1) + '" y1="' + c14f(y1) + '" x2="' + c14f(x2) + '" y2="' + c14f(y2) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : "") + c14op(op) + '/>';
}
function c14dot(x, y, r, fill, op, stroke) {
  return '<circle cx="' + c14f(x) + '" cy="' + c14f(y) + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="3"' : "") + c14op(op) + '/>';
}
function c14panel() {
  return '<rect x="1130" y="20" width="630" height="560" rx="22" fill="rgba(0,0,0,0.22)" stroke="rgba(242,237,225,0.16)" stroke-width="2"/>';
}
function c14sep(y) { return c14line(1170, y, 1720, y, "rgba(242,237,225,0.16)", 2); }
function c14bar(x, y, w, h, frac, col) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + h / 2 + '" fill="rgba(242,237,225,0.10)"/>' +
    '<rect x="' + x + '" y="' + y + '" width="' + c14f(Math.max(h, w * c14clamp(frac))) + '" height="' + h + '" rx="' + h / 2 + '" fill="' + col + '"/>';
}
function c14steppers(steps, V, LIM, fmt, onChange) {
  function show() {
    Object.keys(steps).forEach((k) => {
      const ids = steps[k], v = c14$(ids[2]), m = c14$(ids[0]), p = c14$(ids[1]);
      if (v) v.textContent = fmt && fmt[k] ? fmt[k](V[k]) : V[k];
      if (m) m.disabled = V[k] <= LIM[k][0] + 1e-9;
      if (p) p.disabled = V[k] >= LIM[k][1] - 1e-9;
    });
  }
  Object.keys(steps || {}).forEach((k) => {
    const ids = steps[k];
    const go = (dir) => {
      const old = V[k];
      V[k] = Math.round(Math.max(LIM[k][0], Math.min(LIM[k][1], V[k] + dir * LIM[k][2])) * 1000) / 1000;
      show();
      if (V[k] !== old) onChange(k, dir);
    };
    c14btn(ids[0], () => go(-1)); c14btn(ids[1], () => go(1));
  });
  show();
}
/* boucle d'animation qui ne dessine que lorsque le SVG est affiché */
function c14loop(svg, fn) {
  const tick = (now) => {
    if (svg.getClientRects().length && !document.hidden) { fn(now); requestAnimationFrame(tick); }
    else setTimeout(() => requestAnimationFrame(tick), 300);
  };
  requestAnimationFrame(tick);
}

/* ---------- Constantes et outils propres au chapitre ---------- */
var CH14_G = 9.81;                                             // N·kg⁻¹
var CH14_COL = { c: CH14.c, p: "#8fb9e6", m: CH14.t };        // Ec, Ep, Em
var CH14_LINE = "rgba(242,237,225,0.4)";
/* nombre au format français : espace des milliers, virgule, vrai signe moins */
function c14nb(v, n) {
  const r = Math.abs(v).toFixed(n || 0), p = r.split(".");
  const neg = v < 0 && Number(r) !== 0;
  return (neg ? "−" : "") + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") + (p[1] ? "," + p[1] : "");
}
function c14E(k, size) { return c14s("E", k, size); }
function c14Eh(k) { return "E<sub>" + k + "</sub>"; }
function c14row(y, label, value, col, size) {
  return c14t(1165, y, label, { size: size || 32, fill: CH14.chalk }) + c14t(1725, y, value, { size: size || 32, fill: col || CH14.chalk, anchor: "end" });
}
/* jauge de travail centrée sur zéro : à droite moteur, à gauche résistant */
function c14gauge(y, val, max) {
  const x = 1165, w = 560, cx = x + w / 2, L = Math.min(1, Math.abs(val) / max) * w / 2;
  let s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="26" rx="6" fill="rgba(242,237,225,0.10)"/>';
  if (L > 0.5) s += '<rect x="' + c14f(val > 0 ? cx : cx - L) + '" y="' + y + '" width="' + c14f(L) + '" height="26" fill="' + (val > 0 ? CH14.t : CH14.c) + '"/>';
  s += c14line(cx, y - 8, cx, y + 34, CH14.chalk, 3);
  return s + c14t(cx, y + 64, "0", { size: 26, anchor: "middle" }) + c14t(x, y + 64, "résistant", { size: 26, fill: CH14.c }) + c14t(x + w, y + 64, "moteur", { size: 26, fill: CH14.t, anchor: "end" });
}
/* arc de cercle entre deux directions (angles en degrés, sens trigonométrique) */
function c14arc(x, y, r, a0, a1, col) {
  let d = "";
  for (let i = 0; i <= 24; i++) {
    const a = (a0 + (a1 - a0) * i / 24) * Math.PI / 180;
    d += (i ? " L" : "M") + c14f(x + r * Math.cos(a)) + " " + c14f(y - r * Math.sin(a));
  }
  return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="3"/>';
}
/* courbes d'énergie en fonction du temps, tracées jusqu'à l'instant t */
function c14chart(t, T, max, fns) {
  const x0 = 1195, y0 = 345, w = 510, h = 250;
  let s = c14arrow(x0, y0, x0, y0 - h - 40, CH14.chalk, 3, 16) + c14arrow(x0, y0, x0 + w + 22, y0, CH14.chalk, 3, 16);
  s += c14t(x0 + 18, y0 - h - 22, "E (J)", { size: 28 }) + c14t(x0 + w + 20, y0 + 36, "t (s)", { size: 28, anchor: "end" }) + c14t(x0 - 12, y0 + 32, "0", { size: 26, anchor: "end" });
  ["m", "p", "c"].forEach((k) => {
    let d = "";
    const n = Math.max(1, Math.ceil(60 * t / T));
    for (let i = 0; i <= n; i++) { const u = t * i / n; d += (i ? " L" : "M") + c14f(x0 + w * u / T) + " " + c14f(y0 - h * fns[k](u) / max); }
    s += '<path d="' + d + '" fill="none" stroke="' + CH14_COL[k] + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
    s += c14dot(x0 + w * t / T, y0 - h * fns[k](t) / max, 7, CH14_COL[k]);
  });
  return s;
}
function c14legend(t, fns, unit, div, n) {
  let s = "";
  [["c", 432], ["p", 488], ["m", 544]].forEach((r) => {
    s += c14row(r[1], c14E(r[0], 36) + (r[0] === "m" ? " = " + c14E("c", 36) + " + " + c14E("p", 36) : ""), c14nb(fns[r[0]](t) / div, n) + " " + unit, CH14_COL[r[0]], 36).replace('fill="' + CH14.chalk + '"', 'fill="' + CH14_COL[r[0]] + '"');
  });
  return s;
}
/* luge posée au point (x, y) d'une pente d'angle a (degrés, vers le bas à droite) */
function c14sled(x, y, a) {
  return '<g transform="translate(' + c14f(x) + " " + c14f(y) + ") rotate(" + c14f(a) + ')"><path d="M-44 -4 H38 Q54 -4 54 -22" fill="none" stroke="' + CH14.chalk + '" stroke-width="5" stroke-linecap="round"/><path d="M-30 -4 V-20 M22 -4 V-20" stroke="' + CH14.chalk + '" stroke-width="4"/><rect x="-46" y="-32" width="90" height="13" rx="5" fill="' + CH14.y + '"/></g>';
}
function c14modes(ids, onChange) {
  let k = 0;
  const bt = (ids || []).map((id, i) => c14btn(id, () => { k = i; sync(); onChange(i); }));
  function sync() { bt.forEach((b, i) => c14setBtn(b, i === k)); }
  sync();
}

/* ------------------------------------------------------------------ */
/* 1a. Énergie cinétique : effet de la masse et de la vitesse          */
/* ------------------------------------------------------------------ */
function initCh14Ec(cfg) {
  const svg = c14$(cfg.svgId), readout = c14$(cfg.readoutId);
  if (!svg) return;
  const V = { M: 1000, S: 10 }, LIM = { M: [500, 2000, 500], S: [0, 30, 5] };
  const REF = 50000, MAX = 900000;
  let x = 120, last = null, shown = REF;
  const Ec = () => 0.5 * V.M * V.S * V.S;
  function frame(now) {
    const dt = last === null ? 0 : Math.min(0.05, (now - last) / 1000);
    last = now;
    x += V.S * 14 * dt;
    if (x > 960) x = 120;
    shown += (Ec() - shown) * Math.min(1, dt * 6);
    const k = 0.72 + V.M / 2000 * 0.5, Y = 420;
    let s = c14line(40, Y, 1080, Y, CH14_LINE, 4);
    for (let i = 0; i < 9; i++) s += c14line(70 + i * 115, Y + 38, 120 + i * 115, Y + 38, "rgba(242,237,225,0.25)", 5);
    s += '<g transform="translate(' + c14f(x) + " " + Y + ") scale(" + k.toFixed(2) + ')"><path d="M-92 -24 V-58 Q-92 -68 -80 -68 H-58 L-34 -104 H28 L58 -68 H80 Q94 -66 94 -50 V-24 Z" fill="' + CH14.y + '"/><path d="M-44 -70 L-26 -94 H-4 V-70 Z M6 -70 V-94 H22 L42 -70 Z" fill="' + CH14.board + '"/><circle cx="-52" cy="-20" r="20" fill="' + CH14.board + '" stroke="' + CH14.chalk + '" stroke-width="6"/><circle cx="54" cy="-20" r="20" fill="' + CH14.board + '" stroke="' + CH14.chalk + '" stroke-width="6"/></g>';
    if (V.S > 0) {
      const y = Y - 104 * k - 36, x2 = x + V.S * 9;
      s += c14arrow(x, y, x2, y, CH14.t, 7, 26) + c14v(x + V.S * 4.5, y - 26, [["v", ""]], { size: 40, fill: CH14.t, anchor: "middle" });
    }
    s += c14t(60, 540, "m = " + c14nb(V.M) + " kg", { size: 36, fill: CH14.y }) + c14t(400, 540, "v = " + V.S + " m·s⁻¹", { size: 36, fill: CH14.t });
    s += c14panel();
    s += c14t(1165, 76, "Énergie cinétique du véhicule", { size: 32 });
    s += c14t(1445, 160, c14E("c", 58) + " = " + c14nb(Ec() / 1000, Ec() % 1000 ? 1 : 0) + " kJ", { size: 58, fill: CH14.c, anchor: "middle" });
    s += Ec() || shown > 500 ? c14bar(1165, 192, 560, 26, shown / MAX, CH14.c) : "";
    s += c14sep(262);
    s += c14t(1165, 312, "Par rapport à 1" + "\u202f" + "000 kg et 10 m·s⁻¹ (50 kJ) :", { size: 28 });
    const a = V.M / 1000, b = V.S / 10;
    const f = (v) => "× " + String(Math.round(v * 1000) / 1000).replace(".", ",");
    s += c14row(376, "masse", f(a), CH14.y, 38) + c14row(436, "vitesse", f(b), CH14.t, 38) + c14sep(466) + c14row(530, "énergie cinétique", f(a * b * b), CH14.c, 42);
    svg.innerHTML = s;
  }
  function text() {
    if (!readout) return;
    const b = V.S / 10;
    const T = V.S === 0 ? "Véhicule immobile : énergie cinétique nulle" : V.S === 20 ? "Vitesse doublée : énergie cinétique multipliée par 4" + (V.M === 1000 ? "" : " à masse égale") : V.S === 30 ? "Vitesse triplée : énergie cinétique multipliée par 9" + (V.M === 1000 ? "" : " à masse égale") : "Ec dépend de la masse et du carré de la vitesse".replace("Ec", c14Eh("c"));
    readout.innerHTML = c14readout(T, c14Eh("c") + " = ½ × " + c14nb(V.M) + " × " + V.S + "² = " + c14nb(Ec()) + " J. L'énergie cinétique est proportionnelle à la masse et au <strong>carré</strong> de la vitesse.", b >= 2 ? "#d97a63" : "#e8c468");
  }
  c14steppers(cfg.steppers, V, LIM, { M: (v) => c14nb(v) }, text);
  text();
  c14loop(svg, frame);
}

/* ------------------------------------------------------------------ */
/* 1b. Travail d'une force constante : rôle de l'angle α               */
/* ------------------------------------------------------------------ */
function initCh14Work(cfg) {
  const svg = c14$(cfg.svgId), readout = c14$(cfg.readoutId);
  if (!svg) return;
  const V = { A: 30 }, LIM = { A: [0, 180, 15] };
  const F = 200, AB = 50, X0 = 250, X1 = 850, Y = 400;
  let al = 30, start = null;
  const cosd = (d) => { const c = Math.cos(d * Math.PI / 180); return Math.abs(c) < 1e-9 ? 0 : c; };
  function frame(now) {
    if (start === null) start = now;
    al += (V.A - al) * 0.18;
    if (Math.abs(V.A - al) < 0.05) al = V.A;
    const u = Math.min(1, ((now - start) / 1000) % 4.6 / 3.8), x = X0 + (X1 - X0) * u;
    const L = 210, c = cosd(al), sn = Math.sin(al * Math.PI / 180), my = Y - 26;
    let s = c14line(50, Y, 1080, Y, CH14_LINE, 4);
    s += c14arrow(X0, Y + 70, X1, Y + 70, CH14.water, 6, 24) + c14v((X0 + X1) / 2, Y + 130, [["AB", ""]], { size: 38, fill: CH14.water, anchor: "middle" });
    s += c14line(X0, Y - 10, X0, Y + 88, CH14.chalk, 3) + c14line(X1, Y - 10, X1, Y + 88, CH14.chalk, 3);
    s += c14t(X0, Y + 126, "A", { size: 36, fill: CH14.chalk, anchor: "middle" }) + c14t(X1, Y + 126, "B", { size: 36, fill: CH14.chalk, anchor: "middle" });
    s += c14sled(x, Y, 0);
    const tx = x + L * c, ty = my - L * sn;
    s += c14line(x, my, x + 170, my, CH14.water, 3, "8 8", 0.8);
    if (Math.abs(c) > 0.03 && sn > 0.03) s += c14line(tx, ty, tx, my, CH14.dim, 2, "6 8", 0.8);
    if (Math.abs(L * c) > 8) s += c14arrow(x, my, tx, my, c > 0 ? CH14.t : CH14.c, 13, 30, 0.75);
    s += c14arrow(x, my, tx, ty, CH14.y, 7, 26);
    s += c14v(tx + (c >= 0 ? 26 : -26), ty - (sn < 0.3 ? 34 : 4), [["F", ""]], { size: 42, fill: CH14.y, anchor: c >= 0 ? "start" : "end" });
    if (al > 4) {
      s += c14arc(x, my, 74, 0, al, CH14.chalk);
      const h = al / 2 * Math.PI / 180;
      s += c14t(x + 108 * Math.cos(h), my - 108 * Math.sin(h) + 10, "α", { size: 36, fill: CH14.chalk, anchor: "middle" });
    }
    s += c14dot(x, my, 9, CH14.chalk);
    const W = F * AB * cosd(V.A);
    s += c14panel();
    s += c14row(82, "valeur de la force F", F + " N", CH14.y, 34) + c14row(138, "déplacement AB", AB + " m", CH14.water, 34) + c14row(194, "angle α", V.A + "°", CH14.chalk, 34) + c14row(250, "cos α", c14nb(cosd(V.A), 2), CH14.chalk, 34);
    s += c14sep(282);
    s += c14t(1445, 340, "W = F × AB × cos α", { size: 38, fill: CH14.chalk, anchor: "middle" });
    s += c14t(1445, 420, "W = " + c14nb(W) + " J", { size: 58, fill: W > 0 ? CH14.t : W < 0 ? CH14.c : CH14.chalk, anchor: "middle" });
    s += c14gauge(462, W, F * AB);
    svg.innerHTML = s;
  }
  function text() {
    if (!readout) return;
    const f = c14vh("F");
    const r = V.A < 90 ? ["Travail moteur", "La force " + f + " a une composante dans le sens du déplacement (en vert). Elle fournit de l'énergie au système : W &gt; 0.", "#6bbfab"]
      : V.A === 90 ? ["Travail nul", "La force " + f + " est perpendiculaire au déplacement. Elle ne transfère aucune énergie au système : W = 0.", "#f2ede1"]
      : ["Travail résistant", "La force " + f + " a une composante opposée au déplacement (en rouge). Elle prend de l'énergie au système : W &lt; 0.", "#d97a63"];
    readout.innerHTML = c14readout(r[0], r[1], r[2]);
  }
  c14steppers(cfg.steppers, V, LIM, { A: (v) => v + "°" }, text);
  text();
  c14loop(svg, frame);
}

/* ------------------------------------------------------------------ */
/* 1c. Travail du poids (descente, montée) et des frottements          */
/* ------------------------------------------------------------------ */
function initCh14Forces(cfg) {
  const svg = c14$(cfg.svgId), readout = c14$(cfg.readoutId);
  if (!svg) return;
  const M = 2, PX = 100, f = 5;
  const HI = [330, 140], LO = [830, 440];
  let k = 0, start = null;
  function frame(now) {
    if (start === null) start = now;
    const u = Math.min(1, ((now - start) / 1000) % 5 / 3.6);
    let s = "";
    if (k < 2) {
      const A = k === 0 ? HI : [LO[0] - 500, LO[1]], B = k === 0 ? LO : [830, 140], H = [A[0], B[1]];
      const P = [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u];
      s += c14arrow(150, 540, 150, 50, CH14.chalk, 3, 18) + c14t(172, 66, "z (m)", { size: 30 });
      s += c14line(150, A[1], A[0], A[1], CH14.dim, 2, "8 8", 0.7) + c14line(150, B[1], B[0], B[1], CH14.dim, 2, "8 8", 0.7);
      s += c14t(132, A[1] + 10, c14s("z", "A", 34), { size: 34, fill: CH14.chalk, anchor: "end" }) + c14t(132, B[1] + 10, c14s("z", "B", 34), { size: 34, fill: CH14.chalk, anchor: "end" });
      s += c14line(A[0], A[1], H[0], H[1], CH14.y, 6);
      const sq = B[1] > A[1] ? -24 : 24;
      s += '<path d="M' + (H[0] + 24) + " " + H[1] + " v" + sq + ' h-24" fill="none" stroke="' + CH14.chalk + '" stroke-width="2.5"/>';
      s += c14t(H[0] - 14, H[1] + (k === 0 ? 40 : -16), "H", { size: 34, fill: CH14.chalk, anchor: "end" });
      s += c14arrow(A[0], A[1], B[0], B[1], CH14.water, 6, 24);
      s += c14v((A[0] + B[0]) / 2 + (k === 0 ? 40 : -40), (A[1] + B[1]) / 2 - 34, [["AB", ""]], { size: 38, fill: CH14.water, anchor: k === 0 ? "start" : "end" });
      s += c14t(A[0] - 14, A[1] + (k === 0 ? -16 : 42), "A", { size: 36, fill: CH14.chalk, anchor: "end" }) + c14t(B[0] + 22, B[1] + 12, "B", { size: 36, fill: CH14.chalk });
      const aAB = Math.atan2(A[1] - B[1], B[0] - A[0]) * 180 / Math.PI;
      s += c14arc(P[0], P[1], 48, -90, aAB, CH14.chalk);
      const mid = (-90 + aAB) / 2 * Math.PI / 180;
      s += c14t(P[0] + 76 * Math.cos(mid), P[1] - 76 * Math.sin(mid) + 12, "α", { size: 34, fill: CH14.chalk, anchor: "middle" });
      s += c14arrow(P[0], P[1], P[0], P[1] + 120, CH14.c, 7, 26) + c14v(P[0], P[1] + 168, [["P", ""]], { size: 40, fill: CH14.c, anchor: "middle" });
      s += c14dot(P[0], P[1], 13, CH14.chalk);
      const dz = k === 0 ? 3 : -3, W = M * CH14_G * dz;
      s += c14panel() + c14t(1165, 76, "Travail du poids", { size: 34, fill: CH14.c });
      s += c14row(132, "masse m", "2,0 kg", CH14.chalk, 32) + c14row(182, "g", "9,81 N·kg⁻¹", CH14.chalk, 32) + c14row(232, c14s("z", "A", 32) + " − " + c14s("z", "B", 32), c14nb(dz, 1) + " m", CH14.y, 32);
      s += c14sep(262) + c14t(1445, 322, "W = m × g × (" + c14s("z", "A", 38) + " − " + c14s("z", "B", 38) + ")", { size: 38, fill: CH14.chalk, anchor: "middle" });
      s += c14t(1445, 404, "W = " + c14nb(W, 0) + " J", { size: 56, fill: W > 0 ? CH14.t : CH14.c, anchor: "middle" });
      s += c14gauge(456, W * u, 60);
    } else {
      const X0 = 230, X1 = 830, Y = 330, x = X0 + (X1 - X0) * u;
      s += c14line(50, Y, 1080, Y, CH14_LINE, 4);
      s += c14t(X0, 100, "sens du mouvement", { size: 30 }) + c14arrow(X0, 124, X0 + 260, 124, CH14.dim, 4, 18);
      s += c14arrow(X0, Y + 60, X1, Y + 60, CH14.water, 6, 24) + c14v((X0 + X1) / 2, Y + 124, [["AB", ""]], { size: 38, fill: CH14.water, anchor: "middle" });
      s += c14t(X0, Y + 116, "A", { size: 36, fill: CH14.chalk, anchor: "middle" }) + c14t(X1, Y + 116, "B", { size: 36, fill: CH14.chalk, anchor: "middle" });
      s += '<rect x="' + c14f(x - 45) + '" y="' + (Y - 72) + '" width="90" height="70" rx="8" fill="' + CH14.y + '"/>';
      s += c14line(x, Y - 36, x + 130, Y - 36, CH14.water, 3, "8 8", 0.9) + c14arc(x, Y - 36, 66, 0, 180, CH14.chalk) + c14t(x, Y - 116, "α = 180°", { size: 32, fill: CH14.chalk, anchor: "middle" });
      s += c14arrow(x, Y - 36, x - 150, Y - 36, CH14.c, 7, 26) + c14v(x - 150, Y - 62, [["f", ""]], { size: 42, fill: CH14.c, anchor: "middle" });
      s += c14dot(x, Y - 36, 9, CH14.board);
      const W = -f * 6;
      s += c14panel() + c14t(1165, 76, "Travail des frottements", { size: 34, fill: CH14.c });
      s += c14row(132, "valeur de la force f", "5,0 N", CH14.chalk, 32) + c14row(182, "déplacement AB", "6,0 m", CH14.water, 32) + c14row(232, "cos 180°", "−1", CH14.chalk, 32);
      s += c14sep(262) + c14t(1445, 322, "W = −f × AB", { size: 40, fill: CH14.chalk, anchor: "middle" });
      s += c14t(1445, 404, "W = " + c14nb(W) + " J", { size: 56, fill: CH14.c, anchor: "middle" });
      s += c14gauge(456, W * u, 60);
    }
    svg.innerHTML = s;
  }
  function text() {
    if (!readout) return;
    const za = "z<sub>A</sub>", zb = "z<sub>B</sub>";
    const T = [["Le système descend : le travail du poids est moteur", za + " &gt; " + zb + ", donc W &gt; 0. Dans le triangle AHB, AB × cos α est égal à AH, c'est-à-dire à la différence d'altitude (en jaune).", "#6bbfab"],
      ["Le système monte : le travail du poids est résistant", za + " &lt; " + zb + ", donc W &lt; 0. L'angle α entre " + c14vh("P") + " et " + c14vh("AB") + " est supérieur à 90° : son cosinus est négatif.", "#d97a63"],
      ["Les frottements s'opposent au mouvement : travail résistant", "La force " + c14vh("f") + " est de sens opposé à " + c14vh("AB") + ". L'angle α vaut 180° et cos α = −1.", "#d97a63"]][k];
    readout.innerHTML = c14readout(T[0], T[1], T[2]);
  }
  c14modes(cfg.modeIds, (i) => { k = i; start = null; text(); });
  text();
  c14loop(svg, frame);
}

/* ------------------------------------------------------------------ */
/* Pente commune (1d et 3b) : luge, 20 m de pente, 5,0 m de dénivelé   */
/* ------------------------------------------------------------------ */
var CH14_SLED = (function () {
  const m = 40, L = 20, h = 5, f = 40, P = m * CH14_G, WP = P * h, Wf = -f * L, sum = WP + Wf;
  const a = sum / (m * L), vB = Math.sqrt(2 * sum / m);
  return { m: m, L: L, h: h, f: f, WP: WP, Wf: Wf, sum: sum, a: a, vB: vB, T: vB / a, ang: Math.asin(h / L) * 180 / Math.PI };
})();
function c14slope(d) {
  const A = [130, 190], px = 40, r = CH14_SLED.ang * Math.PI / 180;
  const at = (q) => [A[0] + q * px * Math.cos(r), A[1] + q * px * Math.sin(r)];
  const B = at(CH14_SLED.L), p = at(d);
  let s = '<path d="M60 ' + c14f(A[1] - 70 * Math.tan(r)) + " L" + c14f(B[0]) + " " + c14f(B[1]) + ' H1080 V520 H60 Z" fill="rgba(242,237,225,0.07)"/>';
  s += c14line(60, A[1] - 70 * Math.tan(r), B[0], B[1], CH14.chalk, 4) + c14line(B[0], B[1], 1080, B[1], CH14.chalk, 4);
  s += c14line(A[0], A[1] + 8, A[0], B[1], CH14.dim, 2, "8 8") + c14line(A[0], B[1], B[0] - 10, B[1], CH14.dim, 2, "8 8");
  s += c14t(A[0] + 16, (A[1] + B[1]) / 2 + 50, "5,0 m", { size: 32, fill: CH14.y }) + c14t(A[0] - 34, A[1] + 50, "A", { size: 36, fill: CH14.chalk, anchor: "middle" }) + c14t(B[0], B[1] + 46, "B", { size: 36, fill: CH14.chalk, anchor: "middle" });
  s += c14t(620, 372, "20 m", { size: 32, fill: CH14.water, anchor: "middle" });
  return { svg: s, p: p, u: [Math.cos(r), Math.sin(r)] };
}

/* ------------------------------------------------------------------ */
/* 1d. Théorème de l'énergie cinétique, pas à pas                      */
/* ------------------------------------------------------------------ */
function initCh14Tec(cfg) {
  const svg = c14$(cfg.svgId), readout = c14$(cfg.readoutId), lab = c14$(cfg.stepId);
  if (!svg) return;
  const S = CH14_SLED, N = 4;
  let k = 0, start = null;
  const prev = c14btn(cfg.prevId, () => go(-1)), next = c14btn(cfg.nextId, () => go(1));
  function go(d) { k = Math.max(0, Math.min(N - 1, k + d)); start = null; sync(); }
  function wbar(y, x0, w0, w1, col, txt, lbl) {
    const z = 1330, K = 0.2, a = z + Math.min(w0, w1) * K, b = z + Math.max(w0, w1) * K;
    return c14t(1165, y - 12, lbl, { size: 30, fill: CH14.chalk }) + c14t(1725, y - 12, txt, { size: 32, fill: col, anchor: "end" }) +
      (b - a > 1 ? '<rect x="' + c14f(a) + '" y="' + y + '" width="' + c14f(b - a) + '" height="24" rx="4" fill="' + col + '"/>' : "") + c14line(z, y - 4, z, y + 28, CH14.chalk, 3);
  }
  function frame(now) {
    if (start === null) start = now;
    let d = k === 0 ? 0 : 9, v = 0;
    if (k === 3) { const t = Math.min(S.T, ((now - start) / 1000 * 1.5) % (S.T + 2.4)); d = 0.5 * S.a * t * t; v = S.a * t; }
    const G = c14slope(d), p = G.p, u = G.u, n = [u[1], -u[0]];
    let s = G.svg + c14sled(p[0], p[1], S.ang);
    const c = [p[0] + n[0] * 26, p[1] + n[1] * 26];
    if (k === 1 || k === 2) {
      s += c14arrow(c[0], c[1], c[0], c[1] + 165, CH14.t, 7, 26) + c14v(c[0] - 20, c[1] + 165, [["P", ""]], { size: 40, fill: CH14.t, anchor: "end" });
      s += c14arrow(c[0], c[1], c[0] + n[0] * 160, c[1] + n[1] * 160, CH14.chalk, 7, 26) + c14v(c[0] + n[0] * 160 + 22, c[1] + n[1] * 160 + 20, [["R", "N"]], { size: 40, fill: CH14.chalk });
      s += c14arrow(c[0], c[1], c[0] - u[0] * 95, c[1] - u[1] * 95, CH14.c, 7, 24) + c14v(c[0] - u[0] * 95 - 14, c[1] - u[1] * 95 - 26, [["f", ""]], { size: 40, fill: CH14.c, anchor: "end" });
    }
    if (k === 3 && v > 0.4) s += c14arrow(c[0], c[1] - 46, c[0] + u[0] * v * 18, c[1] - 46 + u[1] * v * 18, CH14.y, 7, 24) + c14v(c[0] + 10, c[1] - 74, [["v", ""]], { size: 40, fill: CH14.y });
    s += c14t(60, 572, "luge et passager : m = 40 kg   ·   frottements : f = 40 N", { size: 30 });
    s += c14panel();
    if (k === 0) {
      s += c14t(1165, 80, "Situation", { size: 36, fill: CH14.y });
      s += c14row(160, "en A", c14s("v", "A", 40) + " = 0 m·s⁻¹", CH14.chalk, 40) + c14row(230, "énergie cinétique en A", "0 J", CH14.c, 36) + c14sep(280);
      s += c14t(1445, 370, "Vitesse en B ?", { size: 48, fill: CH14.y, anchor: "middle" });
      s += c14t(1445, 440, "On fait le bilan des forces,", { size: 32, anchor: "middle" }) + c14t(1445, 484, "puis celui de leurs travaux.", { size: 32, anchor: "middle" });
    } else {
      s += c14t(1165, 70, "Travaux de A à B", { size: 34, fill: CH14.y });
      s += wbar(136, 0, 0, S.WP, CH14.t, "+" + c14nb(S.WP) + " J", "poids") + wbar(222, 0, 0, 0, CH14.chalk, "0 J", "réaction normale");
      s += k >= 2 ? wbar(308, 0, S.WP, S.sum, CH14.c, c14nb(S.Wf) + " J", "frottements") : wbar(308, 0, 0, S.Wf, CH14.c, c14nb(S.Wf) + " J", "frottements");
      if (k >= 2) s += c14sep(356) + wbar(414, 0, 0, S.sum, CH14.y, c14nb(S.sum) + " J", "somme des travaux = Δ" + c14E("c", 30));
      if (k === 3) s += c14t(1445, 510, "½ × m × " + c14s("v", "B", 36) + "² = " + c14nb(S.sum) + " J", { size: 36, fill: CH14.chalk, anchor: "middle" }) + c14t(1445, 562, c14s("v", "B", 42) + " = " + c14nb(S.vB, 1) + " m·s⁻¹", { size: 42, fill: CH14.y, anchor: "middle" });
    }
    svg.innerHTML = s;
  }
  function sync() {
    if (lab) lab.textContent = "Étape " + (k + 1) + " / " + N;
    if (prev) prev.disabled = k === 0;
    if (next) next.disabled = k === N - 1;
    if (!readout) return;
    const za = "z<sub>A</sub>", zb = "z<sub>B</sub>";
    const T = [["Une luge part sans vitesse du haut d'une pente", "Le théorème de l'énergie cinétique permet de trouver sa vitesse en bas, sans étudier le mouvement instant par instant."],
      ["Bilan des forces et de leurs travaux", "Poids : m × g × (" + za + " − " + zb + ") = 40 × 9,81 × 5,0 = 1 962 J. Réaction normale : perpendiculaire au déplacement, donc 0 J. Frottements : −f × AB = −40 × 20 = −800 J."],
      ["Somme des travaux", "1 962 + 0 − 800 = 1 162 J. La somme est positive : l'énergie cinétique augmente, donc la valeur de la vitesse aussi."],
      ["Variation d'énergie cinétique, puis vitesse", c14Eh("c") + "(B) − " + c14Eh("c") + "(A) = 1 162 J, et " + c14Eh("c") + "(A) = 0 J. Donc v<sub>B</sub> = √(2 × 1 162 / 40) = 7,6 m·s⁻¹."]][k];
    readout.innerHTML = c14readout(T[0], T[1]);
  }
  sync();
  c14loop(svg, frame);
}

/* ------------------------------------------------------------------ */
/* 2a. Forces conservatives ou non : trois trajets de A à B            */
/* ------------------------------------------------------------------ */
function initCh14Paths(cfg) {
  const svg = c14$(cfg.svgId), readout = c14$(cfg.readoutId);
  if (!svg) return;
  const A = [250, 120], B = [930, 460], PX = 85, M = 2, f = 3, WP = M * CH14_G * 4;
  const off = [() => [0, 0], (t) => [0, 175 * Math.sin(Math.PI * t)], (t) => [0, -85 * Math.sin(5 * Math.PI * t)]];
  const paths = off.map((o) => {
    const pts = [], len = [0];
    for (let i = 0; i <= 200; i++) {
      const t = i / 200, q = o(t);
      pts.push([A[0] + (B[0] - A[0]) * t + q[0], A[1] + (B[1] - A[1]) * t + q[1]]);
      if (i) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    }
    return { pts: pts, len: len, L: len[200] / PX };
  });
  let k = 0, start = null;
  const done = [false, false, false];
  function frame(now) {
    if (start === null) start = now;
    const P = paths[k], tt = (now - start) / 1000 * 2.6, D = Math.min(P.L, tt % (P.L + 4)), px = D * PX;
    if (D >= P.L - 0.01) done[k] = true;
    let i = 1;
    while (i < 200 && P.len[i] < px) i++;
    const r = (px - P.len[i - 1]) / (P.len[i] - P.len[i - 1] || 1), a = P.pts[i - 1], b = P.pts[i];
    const x = a[0] + (b[0] - a[0]) * r, y = a[1] + (b[1] - a[1]) * r, dl = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / dl, (b[1] - a[1]) / dl];
    let s = c14arrow(120, 560, 120, 40, CH14.chalk, 3, 18) + c14t(142, 56, "z (m)", { size: 30 });
    [[A, "A"], [B, "B"]].forEach((q) => { s += c14line(120, q[0][1], q[0][0], q[0][1], CH14.dim, 2, "8 8", 0.6) + c14t(104, q[0][1] + 10, c14s("z", q[1], 34), { size: 34, fill: CH14.chalk, anchor: "end" }); });
    paths.forEach((q, j) => { s += '<path d="M' + q.pts.map((p) => c14f(p[0]) + " " + c14f(p[1])).join(" L") + '" fill="none" stroke="' + (j === k ? CH14.y : CH14.chalk) + '" stroke-width="' + (j === k ? 5 : 2.5) + '"' + (j === k ? "" : ' stroke-dasharray="8 10" opacity="0.4"') + "/>"; });
    s += c14dot(A[0], A[1], 9, CH14.chalk) + c14t(A[0] - 14, A[1] + 44, "A", { size: 36, fill: CH14.chalk, anchor: "end" }) + c14dot(B[0], B[1], 9, CH14.chalk) + c14t(B[0] + 20, B[1] + 14, "B", { size: 36, fill: CH14.chalk });
    s += c14arrow(x, y, x, y + 100, CH14.t, 6, 22) + c14v(x + 14, y + 104, [["P", ""]], { size: 34, fill: CH14.t });
    s += c14arrow(x, y, x - u[0] * 76, y - u[1] * 76, CH14.c, 6, 22) + c14v(x - u[0] * 56 + u[1] * 36, y - u[1] * 56 - u[0] * 26, [["f", ""]], { size: 34, fill: CH14.c, anchor: "middle" });
    s += c14dot(x, y, 13, CH14.y);
    s += c14panel();
    s += c14t(1165, 72, "Travaux de A à B", { size: 34, fill: CH14.y });
    s += c14t(1470, 130, "poids", { size: 32, fill: CH14.t, anchor: "end" }) + c14t(1725, 130, "frottements", { size: 32, fill: CH14.c, anchor: "end" }) + c14sep(152);
    paths.forEach((q, j) => {
      const yy = 208 + j * 62, on = j === k;
      if (on) s += '<rect x="1150" y="' + (yy - 42) + '" width="590" height="58" rx="8" fill="rgba(232,196,104,0.13)"/>';
      s += c14t(1165, yy, "trajet " + (j + 1), { size: 32, fill: on ? CH14.y : CH14.chalk });
      s += c14t(1470, yy, done[j] ? "+" + c14nb(WP) + " J" : "…", { size: 34, fill: CH14.t, anchor: "end" }) + c14t(1725, yy, done[j] ? c14nb(-f * q.L) + " J" : "…", { size: 34, fill: CH14.c, anchor: "end" });
    });
    s += c14sep(366);
    s += c14row(420, "distance parcourue", c14nb(D, 1) + " m", CH14.y, 32) + c14row(474, "m = 2,0 kg", "f = 3,0 N", CH14.dim, 30);
    s += c14row(528, c14s("z", "A", 30) + " − " + c14s("z", "B", 30), "4,0 m", CH14.dim, 30);
    svg.innerHTML = s;
  }
  function text() {
    if (!readout) return;
    readout.innerHTML = c14readout("Trajet " + (k + 1) + " : " + c14nb(paths[k].L, 1) + " m parcourus", "Le travail du poids est le même pour les trois trajets : le poids est une force <strong>conservative</strong>. Le travail des frottements dépend de la longueur du trajet : ils sont <strong>non conservatifs</strong>.");
  }
  c14modes(cfg.modeIds, (i) => { k = i; start = null; text(); });
  text();
  c14loop(svg, frame);
}

/* ------------------------------------------------------------------ */
/* 2b. Énergie potentielle de pesanteur : altitude et origine          */
/* ------------------------------------------------------------------ */
function initCh14Ep(cfg) {
  const svg = c14$(cfg.svgId), readout = c14$(cfg.readoutId);
  if (!svg) return;
  const V = { Z: 3 }, LIM = { Z: [0, 5, 1] }, M = 2, PX = 88, Y0 = 520, TAB = 1, K = M * CH14_G;
  let o = 0, h = 3, org = 0;
  const tw = {};
  function draw() {
    const y = Y0 - h * PX, yo = Y0 - org * PX, ep = K * (h - org);
    let s = c14line(180, Y0, 1080, Y0, CH14.chalk, 5);
    s += c14line(250, Y0 - TAB * PX, 480, Y0 - TAB * PX, CH14.chalk, 8) + c14line(270, Y0 - TAB * PX, 270, Y0, CH14.chalk, 6) + c14line(460, Y0 - TAB * PX, 460, Y0, CH14.chalk, 6);
    s += c14t(200, Y0 + 44, "sol", { size: 30 }) + c14t(365, Y0 - 32, "table", { size: 30, anchor: "middle" });
    s += c14arrow(180, Y0, 180, 30, CH14.chalk, 3, 18) + c14t(200, 46, "z (m)", { size: 30 });
    for (let i = 0; i <= 5; i++) s += c14line(172, Y0 - i * PX, 188, Y0 - i * PX, CH14.chalk, 3) + c14t(160, Y0 - i * PX + 10, c14nb(i - (o ? TAB : 0)), { size: 28, fill: i === (o ? TAB : 0) ? CH14.y : CH14.dim, anchor: "end" });
    s += c14line(180, yo, 1070, yo, CH14.y, 3, "12 10") + c14t(1070, yo - 14, "z = 0 m, " + c14E("p", 28) + " = 0 J", { size: 28, fill: CH14.y, anchor: "end" });
    s += '<rect x="600" y="' + c14f(y - 56) + '" width="70" height="56" rx="8" fill="' + CH14.c + '"/>' + c14line(188, y, 600, y, CH14.dim, 2, "8 8", 0.7);
    s += c14t(690, y - 18, "m = 2,0 kg", { size: 30, fill: CH14.chalk });
    s += c14panel();
    s += c14t(1165, 76, "Énergie potentielle de pesanteur", { size: 32 });
    s += c14t(1445, 138, c14E("p", 38) + " = m × g × z", { size: 38, fill: CH14.chalk, anchor: "middle" });
    s += c14t(1445, 214, c14E("p", 56) + " = " + c14nb(ep, 0) + " J", { size: 56, fill: CH14.water, anchor: "middle" });
    const cx = 1290, L = ep / (5 * K) * 420;
    s += '<rect x="1165" y="244" width="560" height="26" rx="6" fill="rgba(242,237,225,0.10)"/>' + (Math.abs(L) > 1 ? '<rect x="' + c14f(L > 0 ? cx : cx + L) + '" y="244" width="' + c14f(Math.abs(L)) + '" height="26" fill="' + CH14.water + '"/>' : "") + c14line(cx, 238, cx, 278, CH14.chalk, 3);
    s += c14sep(320) + c14t(1165, 372, "Quand on soulève l'objet depuis le sol", { size: 30 });
    s += c14row(434, "travail du poids", c14nb(-K * h, 0) + " J", CH14.c, 36) + c14row(494, "Δ" + c14E("p", 36) + " = −W(P)", (h > 0.01 ? "+" : "") + c14nb(K * h, 0) + " J", CH14.water, 36);
    s += c14t(1445, 552, "ne dépend pas de l'origine choisie", { size: 28, fill: CH14.y, anchor: "middle" });
    svg.innerHTML = s;
  }
  function text() {
    if (!readout) return;
    const z = V.Z - (o ? TAB : 0), ep = K * z;
    const T = z > 0 ? "Altitude z = " + z + " m : " + c14Eh("p") + " = " + c14nb(ep) + " J" : z === 0 ? "L'objet est à l'origine des altitudes : " + c14Eh("p") + " = 0 J" : "Sous l'origine choisie, z et " + c14Eh("p") + " sont négatifs";
    readout.innerHTML = c14readout(T, "Plus l'objet est haut, plus son énergie potentielle de pesanteur est grande. Changer l'origine modifie la valeur de " + c14Eh("p") + ", mais pas sa variation Δ" + c14Eh("p") + ".", "#8fb9e6");
  }
  function anim() {
    const h0 = h, g0 = org, g1 = o ? TAB : 0;
    c14tween(tw, 500, (e) => { h = h0 + (V.Z - h0) * e; org = g0 + (g1 - g0) * e; draw(); });
    text();
  }
  c14steppers(cfg.steppers, V, LIM, null, anim);
  c14modes(cfg.modeIds, (i) => { o = i; anim(); });
  draw();
  text();
}

/* ------------------------------------------------------------------ */
/* 2c. Énergie mécanique : somme de Ec et de Ep                        */
/* ------------------------------------------------------------------ */
function initCh14Em(cfg) {
  const svg = c14$(cfg.svgId), readout = c14$(cfg.readoutId);
  if (!svg) return;
  const V = { Z: 5, S: 10 }, LIM = { Z: [0, 10, 1], S: [0, 14, 2] }, M = 0.4;
  let z = 5, v = 10;
  const tw = {};
  function draw() {
    const Y0 = 520, y = Y0 - z * 40, ec = 0.5 * M * v * v, ep = M * CH14_G * z, K = 440 / 80;
    let s = c14line(170, Y0, 1080, Y0, CH14.chalk, 5) + c14arrow(170, Y0, 170, 40, CH14.chalk, 3, 18) + c14t(190, 56, "z (m)", { size: 30 });
    for (let i = 0; i <= 10; i += 2) s += c14line(162, Y0 - i * 40, 178, Y0 - i * 40, CH14.chalk, 3) + c14t(150, Y0 - i * 40 + 10, i, { size: 28, anchor: "end" });
    s += c14line(478, Y0 - z * 40, 178, Y0 - z * 40, CH14.dim, 2, "8 8", 0.6);
    if (z > 0.15) s += c14arrow(500, Y0, 500, Y0 - z * 40, CH14.water, 4, 18) + c14t(520, Y0 - z * 20 + 10, "z", { size: 36, fill: CH14.water });
    if (v > 0.1) s += c14arrow(500, y, 500 + 34 + v * 24, y, CH14.c, 7, 26) + c14v(500 + 34 + v * 24 + 20, y + 14, [["v", ""]], { size: 40, fill: CH14.c });
    s += c14dot(500, y, 18, CH14.y) + c14t(60, 576, "ballon : m = 0,40 kg", { size: 30 });
    s += c14panel();
    const bx = (x, y0, hh, col) => hh > 0.5 ? '<rect x="' + x + '" y="' + c14f(y0 - hh) + '" width="110" height="' + c14f(hh) + '" fill="' + col + '"/>' : "";
    const b = 500;
    s += c14line(1165, b, 1725, b, CH14.chalk, 3);
    s += bx(1195, b, ec * K, CH14.c) + bx(1375, b, ep * K, CH14.water) + bx(1575, b, ep * K, CH14.water) + bx(1575, b - ep * K, ec * K, CH14.c);
    s += c14t(1250, b - ec * K - 14, c14nb(ec, 1) + " J", { size: 32, fill: CH14.c, anchor: "middle" }) + c14t(1430, b - ep * K - 14, c14nb(ep, 1) + " J", { size: 32, fill: "#8fb9e6", anchor: "middle" }) + c14t(1630, b - (ec + ep) * K - 14, c14nb(ec + ep, 1) + " J", { size: 34, fill: CH14.t, anchor: "middle" });
    s += c14t(1250, 552, c14E("c", 38), { size: 38, fill: CH14.c, anchor: "middle" }) + c14t(1340, 552, "+", { size: 38, fill: CH14.chalk, anchor: "middle" }) + c14t(1430, 552, c14E("p", 38), { size: 38, fill: "#8fb9e6", anchor: "middle" }) + c14t(1530, 552, "=", { size: 38, fill: CH14.chalk, anchor: "middle" }) + c14t(1630, 552, c14E("m", 38), { size: 38, fill: CH14.t, anchor: "middle" });
    svg.innerHTML = s;
  }
  function text() {
    if (!readout) return;
    const T = V.S === 0 && V.Z === 0 ? "Immobile au sol : énergie mécanique nulle" : V.S === 0 ? "Vitesse nulle : l'énergie mécanique est uniquement potentielle" : V.Z === 0 ? "Altitude nulle : l'énergie mécanique est uniquement cinétique" : "Le ballon possède les deux formes d'énergie";
    readout.innerHTML = c14readout(T, c14Eh("m") + " = " + c14Eh("c") + " + " + c14Eh("p") + ". " + c14Eh("c") + " dépend de la valeur de la vitesse, " + c14Eh("p") + " dépend de l'altitude : l'énergie mécanique dépend des deux.", "#6bbfab");
  }
  c14steppers(cfg.steppers, V, LIM, null, () => {
    const z0 = z, v0 = v;
    c14tween(tw, 450, (e) => { z = z0 + (V.Z - z0) * e; v = v0 + (V.S - v0) * e; draw(); });
    text();
  });
  draw();
  text();
}

/* ------------------------------------------------------------------ */
/* 3a. Conservation de Em : la perchiste retombe (chute libre)         */
/* ------------------------------------------------------------------ */
function initCh14Conserve(cfg) {
  const svg = c14$(cfg.svgId), readout = c14$(cfg.readoutId);
  if (!svg) return;
  const M = 60, H = 4, T = Math.sqrt(2 * H / CH14_G), E0 = M * CH14_G * H, SLOW = 5;
  const F = { c: (t) => 0.5 * M * CH14_G * CH14_G * t * t, p: (t) => E0 - 0.5 * M * CH14_G * CH14_G * t * t, m: () => E0 };
  let start = null, run = true, t = 0, last = null;
  const pb = c14btn(cfg.playId, () => { run = !run; pb.textContent = run ? "⏸ Pause" : "▶ Reprendre"; });
  let clock = 0;
  function frame(now) {
    if (last !== null && run) clock += Math.min(0.05, (now - last) / 1000) / SLOW;
    last = now;
    t = Math.min(T, clock % (T + 0.35));
    const Y0 = 480, PX = 100, z = H - 0.5 * CH14_G * t * t, v = CH14_G * t, y = Y0 - z * PX, x = 600;
    let s = c14line(50, 560, 1080, 560, CH14.chalk, 4) + '<rect x="380" y="' + Y0 + '" width="520" height="80" rx="12" fill="rgba(90,150,210,0.35)" stroke="' + CH14.water + '" stroke-width="3"/>' + c14t(640, 532, "tapis", { size: 30, fill: CH14.chalk, anchor: "middle" });
    s += c14line(330, 100, 330, 560, CH14.chalk, 6) + c14line(330, 116, 480, 116, CH14.c, 7);
    s += c14arrow(200, Y0, 200, 30, CH14.chalk, 3, 18) + c14t(220, 46, "z (m)", { size: 30 });
    for (let i = 0; i <= 4; i++) s += c14line(192, Y0 - i * PX, 208, Y0 - i * PX, CH14.chalk, 3) + c14t(180, Y0 - i * PX + 10, i, { size: 28, anchor: "end" });
    s += c14line(208, y, x - 80, y, CH14.dim, 2, "8 8", 0.5);
    /* silhouette allongée, centre de masse M */
    s += '<g transform="translate(' + x + " " + c14f(y) + ')" stroke="' + CH14.y + '" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M-42 -4 L18 0 L62 -20 L98 6"/><path d="M-30 -4 L-14 -44 L-46 -60"/><circle cx="-68" cy="-10" r="12" fill="' + CH14.y + '"/></g>';
    s += c14dot(x, y, 8, CH14.board) + c14arrow(x, y, x, y + 105, CH14.c, 6, 22) + c14v(x - 16, y + 100, [["P", ""]], { size: 36, fill: CH14.c, anchor: "end" });
    if (v > 0.6) s += c14arrow(x + 130, y, x + 130, y + v * 13, CH14.t, 6, 22) + c14v(x + 150, y + v * 6.5 + 12, [["v", ""]], { size: 36, fill: CH14.t });
    s += c14panel() + c14chart(t, T, E0 * 1.05, F) + c14legend(t, F, "J", 1, 0);
    svg.innerHTML = s;
  }
  if (readout) readout.innerHTML = c14readout(c14Eh("p") + " diminue, " + c14Eh("c") + " augmente, " + c14Eh("m") + " reste constante", "Si l'action de l'air est négligeable, la perchiste (m = 60 kg) n'est soumise qu'à son poids, une force conservative. L'énergie potentielle perdue est entièrement convertie en énergie cinétique. La chute est ralentie 5 fois.", "#6bbfab");
  c14loop(svg, frame);
}

/* ------------------------------------------------------------------ */
/* 3b. Non-conservation de Em : fusée (poussée) et luge (frottements)  */
/* ------------------------------------------------------------------ */
function initCh14NonConserve(cfg) {
  const svg = c14$(cfg.svgId), readout = c14$(cfg.readoutId);
  if (!svg) return;
  const R = { m: 2000, F: 30000, T: 4 };
  R.a = R.F / R.m - CH14_G;
  const d = (t) => 0.5 * R.a * t * t;
  const FR = { c: (t) => 0.5 * R.m * R.a * R.a * t * t, p: (t) => R.m * CH14_G * d(t), m: (t) => R.F * d(t) };
  const S = CH14_SLED, dS = (t) => 0.5 * S.a * t * t;
  const FS = { c: (t) => 0.5 * S.m * S.a * S.a * t * t, p: (t) => S.WP * (1 - dS(t) / S.L), m: (t) => S.WP - S.f * dS(t) };
  let k = 0, start = null;
  function frame(now) {
    if (start === null) start = now;
    const e = (now - start) / 1000;
    let s = "";
    if (k === 0) {
      const t = Math.min(R.T, e % (R.T + 2)), z = d(t), Y0 = 540, y = Y0 - z * 7.4, x = 560;
      s += c14line(200, Y0, 1080, Y0, CH14.chalk, 5) + c14arrow(200, Y0, 200, 30, CH14.chalk, 3, 18) + c14t(220, 46, "z (m)", { size: 30 });
      for (let i = 0; i <= 60; i += 20) s += c14line(192, Y0 - i * 7.4, 208, Y0 - i * 7.4, CH14.chalk, 3) + c14t(180, Y0 - i * 7.4 + 10, i, { size: 28, anchor: "end" });
      const fl = t > 0.02 ? 44 + 8 * Math.sin(e * 30) : 0;
      if (fl) s += '<path d="M' + (x - 14) + " " + c14f(y - 4) + " L" + x + " " + c14f(Math.min(Y0 + 20, y + fl)) + " L" + (x + 14) + " " + c14f(y - 4) + ' Z" fill="' + CH14.y + '"/>';
      s += '<path d="M' + (x - 22) + " " + c14f(y - 6) + " v-90 q0 -34 22 -52 q22 18 22 52 v90 Z M" + (x - 22) + " " + c14f(y - 36) + " l-20 34 h20 Z M" + (x + 22) + " " + c14f(y - 36) + ' l20 34 h-20 Z" fill="' + CH14.chalk + '"/><circle cx="' + x + '" cy="' + c14f(y - 92) + '" r="9" fill="' + CH14.board + '"/>';
      const cx = x + 110, cy = y - 50;
      s += c14arrow(cx, cy, cx, cy - 135, CH14.y, 7, 26) + c14v(cx + 20, cy - 80, [["F", ""]], { size: 40, fill: CH14.y }) + c14arrow(cx, cy, cx, cy + 88, CH14.c, 7, 26) + c14v(cx + 20, cy + 70, [["P", ""]], { size: 40, fill: CH14.c }) + c14dot(cx, cy, 8, CH14.chalk);
      s += c14panel() + c14chart(t, R.T, FR.m(R.T) * 1.03, FR) + c14legend(t, FR, "kJ", 1000, 0);
    } else {
      const t = Math.min(S.T, (e * 1.4) % (S.T + 2.6)), G = c14slope(dS(t)), n = [G.u[1], -G.u[0]], c = [G.p[0] + n[0] * 26, G.p[1] + n[1] * 26];
      s += G.svg + c14sled(G.p[0], G.p[1], S.ang);
      s += c14arrow(c[0], c[1], c[0] - G.u[0] * 95, c[1] - G.u[1] * 95, CH14.y, 7, 24) + c14v(c[0] - G.u[0] * 50, c[1] - G.u[1] * 50 - 40, [["f", ""]], { size: 40, fill: CH14.y, anchor: "middle" });
      s += c14t(60, 572, "luge et passager : m = 40 kg   ·   frottements : f = 40 N", { size: 30 });
      s += c14panel() + c14chart(t, S.T, S.WP * 1.05, FS) + c14legend(t, FS, "J", 1, 0);
    }
    svg.innerHTML = s;
  }
  function text() {
    if (!readout) return;
    const T = k === 0 ? ["La poussée fournit de l'énergie : " + c14Eh("m") + " augmente", "Au décollage, la poussée " + c14vh("F") + " (30 kN) est une force non conservative et motrice : Δ" + c14Eh("m") + " est égale à son travail. On étudie les 4 premières secondes, en négligeant l'air et en supposant la masse constante (2 000 kg).", "#6bbfab"]
      : ["Les frottements prennent de l'énergie : " + c14Eh("m") + " diminue", "Sur la pente du 1d, la luge perd 800 J d'énergie mécanique : Δ" + c14Eh("m") + " = W(" + c14vh("f") + ") = −40 × 20 = −800 J.", "#d97a63"];
    readout.innerHTML = c14readout(T[0], T[1], T[2]);
  }
  c14modes(cfg.modeIds, (i) => { k = i; start = null; text(); });
  text();
  c14loop(svg, frame);
}

/* ------------------------------------------------------------------ */
/* Mise à l'échelle des blocs d'animation (largeur 1780)               */
/* ------------------------------------------------------------------ */
function initCh14Stages() {
  document.querySelectorAll(".ch14-stage").forEach((outer) => {
    const inner = outer.firstElementChild;
    if (!inner || outer.__fit) return;
    outer.__fit = true;
    let lastS = -1, lastH = -1;
    const fit = () => {
      const s = outer.clientWidth / 1780;
      if (!s) return;
      const hgt = Math.round(inner.offsetHeight * s);
      if (s !== lastS) { lastS = s; inner.style.transform = "scale(" + s + ")"; }
      if (hgt !== lastH) { lastH = hgt; outer.style.height = hgt + "px"; }
    };
    new ResizeObserver(fit).observe(inner);
    fit();
    window.addEventListener("load", fit);
    window.addEventListener("resize", fit);
    document.querySelectorAll(".mode-tab").forEach((b) => b.addEventListener("click", () => setTimeout(fit, 0)));
  });
}
