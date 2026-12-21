/* ================================================================== */
/* Chapitre 17 — Combustion (1ère spé PC)                              */
/* Animations grand format (largeur 1780)                              */
/* ================================================================== */
var CH17_VERSION = 1;
var CH17 = { chalk: "#f2ede1", dim: "#c9c2b0", y: "#e8c468", t: "#6bbfab", c: "#d97a63", board: "#16261f", water: "#5a96d2", fh: "LMRoman,Georgia,serif", fb: "Space Grotesk, sans-serif" };

function c17$(id) { return id ? document.getElementById(id) : null; }
function c17f(v) { return (+v).toFixed(1); }
function c17fr(v, n) { return (+v).toFixed(n == null ? 2 : n).replace(".", ","); }
function c17op(op) { return op != null ? ' opacity="' + Math.max(0, Math.min(1, op)).toFixed(2) + '"' : ""; }
function c17t(x, y, s, o) {
  o = o || {};
  return '<text x="' + c17f(x) + '" y="' + c17f(y) + '" font-size="' + (o.size || 26) + '" fill="' + (o.fill || CH17.dim) + '" font-family="' + (o.font || CH17.fh) + '" text-anchor="' + (o.anchor || "start") + '"' + (o.weight ? ' font-weight="' + o.weight + '"' : "") + c17op(o.op) + '>' + s + '</text>';
}
function c17s(base, sub, size) {
  const d = c17f(size * 0.24);
  return base + '<tspan dy="' + d + '" font-size="' + c17f(size * 0.62) + '">' + sub + '</tspan><tspan dy="-' + d + '">\u200b</tspan>';
}
function c17arrow(x1, y1, x2, y2, col, w, head, op) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
  if (L < 2) return "";
  const ux = dx / L, uy = dy / L, h = Math.min(head || 20, L), bx = x2 - ux * h, by = y2 - uy * h;
  return '<g' + c17op(op) + '>' + (L > h + 1 ? '<line x1="' + c17f(x1) + '" y1="' + c17f(y1) + '" x2="' + c17f(bx + ux * 2) + '" y2="' + c17f(by + uy * 2) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/>' : "") +
    '<polygon points="' + c17f(x2) + ',' + c17f(y2) + ' ' + c17f(bx - uy * h * 0.55) + ',' + c17f(by + ux * h * 0.55) + ' ' + c17f(bx + uy * h * 0.55) + ',' + c17f(by - ux * h * 0.55) + '" fill="' + col + '"/></g>';
}
/* grandeur vectorielle dans le SVG : texte + flèche au-dessus. parts = [[base, indice], …] */
function c17v(x, y, parts, o) {
  o = o || {};
  const size = o.size || 34, col = o.fill || CH17.chalk;
  let w = 0, str = "";
  parts.forEach((p) => { w += p[0].length * size * 0.5 + (p[1] ? p[1].length * size * 0.34 : 0); str += p[1] ? c17s(p[0], p[1], size) : p[0]; });
  const a = o.anchor || "start", xs = a === "middle" ? x - w / 2 : a === "end" ? x - w : x, ya = y - size * 0.92;
  return c17t(x, y, str, { size: size, fill: col, anchor: a }) + c17arrow(xs, ya, xs + w + size * 0.12, ya, col, Math.max(2, size * 0.07), size * 0.26);
}
/* grandeur vectorielle en HTML (flèche au-dessus) */
function c17vh(x) {
  return '<span style="position:relative;display:inline-block;line-height:1;padding-top:0.16em;">' + x + '<span style="position:absolute;left:0.04em;right:0.14em;top:0.07em;border-top:0.06em solid currentColor;"></span><span style="position:absolute;right:0;top:0;border-style:solid;border-width:0.1em 0 0.1em 0.18em;border-color:transparent transparent transparent currentColor;"></span></span>';
}
function c17btn(id, fn) {
  const b = c17$(id);
  if (b) b.addEventListener("click", (e) => { fn(e); b.blur(); });
  return b;
}
function c17setBtn(b, on) {
  if (!b) return;
  b.style.background = on ? "#e8c468" : "transparent";
  b.style.color = on ? "#16261f" : "#f2ede1";
  b.style.borderColor = on ? "#e8c468" : "rgba(242,237,225,0.35)";
}
function c17clamp(v) { return Math.max(0, Math.min(1, v)); }
function c17ease(t) { t = c17clamp(t); return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
function c17tween(st, dur, onFrame) {
  if (st.raf) cancelAnimationFrame(st.raf);
  const t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / dur);
    onFrame(c17ease(k));
    st.raf = k < 1 ? requestAnimationFrame(step) : 0;
  };
  st.raf = requestAnimationFrame(step);
}
function c17readout(title, body, col) {
  return '<div style="display:flex;flex-direction:column;gap:6px;"><div style="font-family:LMRoman,Georgia,serif;font-size:40px;color:' + (col || "#e8c468") + ';line-height:1.15;">' + title + '</div><div style="font-size:28px;line-height:1.5;text-wrap:pretty;color:#f2ede1;">' + body + '</div></div>';
}
function c17line(x1, y1, x2, y2, col, w, dash, op) {
  return '<line x1="' + c17f(x1) + '" y1="' + c17f(y1) + '" x2="' + c17f(x2) + '" y2="' + c17f(y2) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : "") + c17op(op) + '/>';
}
function c17dot(x, y, r, fill, op, stroke) {
  return '<circle cx="' + c17f(x) + '" cy="' + c17f(y) + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="3"' : "") + c17op(op) + '/>';
}
function c17panel() {
  return '<rect x="1130" y="20" width="630" height="560" rx="22" fill="rgba(0,0,0,0.22)" stroke="rgba(242,237,225,0.16)" stroke-width="2"/>';
}
function c17sep(y) { return c17line(1170, y, 1720, y, "rgba(242,237,225,0.16)", 2); }
function c17bar(x, y, w, h, frac, col) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + h / 2 + '" fill="rgba(242,237,225,0.10)"/>' +
    '<rect x="' + x + '" y="' + y + '" width="' + c17f(Math.max(h, w * c17clamp(frac))) + '" height="' + h + '" rx="' + h / 2 + '" fill="' + col + '"/>';
}
function c17steppers(steps, V, LIM, fmt, onChange) {
  function show() {
    Object.keys(steps).forEach((k) => {
      const ids = steps[k], v = c17$(ids[2]), m = c17$(ids[0]), p = c17$(ids[1]);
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
    c17btn(ids[0], () => go(-1)); c17btn(ids[1], () => go(1));
  });
  show();
}
/* boucle d'animation qui ne dessine que lorsque le SVG est affiché */
function c17loop(svg, fn) {
  const tick = (now) => {
    if (svg.getClientRects().length && !document.hidden) { fn(now); requestAnimationFrame(tick); }
    else setTimeout(() => requestAnimationFrame(tick), 300);
  };
  requestAnimationFrame(tick);
}

function c17nb(v, n) {
  const r = Math.abs(v).toFixed(n || 0), p = r.split(".");
  const neg = v < 0 && Number(r) !== 0;
  return (neg ? "−" : "") + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") + (p[1] ? "," + p[1] : "");
}

function c17row(y, label, value, col, size) {
  return c17t(1165, y, label, { size: size || 32, fill: CH17.chalk }) + c17t(1725, y, value, { size: size || 32, fill: col || CH17.chalk, anchor: "end" });
}

function c17modes(ids, onChange) {
  let k = 0;
  const bt = (ids || []).map((id, i) => c17btn(id, () => { k = i; sync(); onChange(i); }));
  function sync() { bt.forEach((b, i) => c17setBtn(b, i === k)); }
  sync();
}

function initCh17Stages() {
  document.querySelectorAll(".ch17-stage").forEach((outer) => {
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

/* ---------- Données du chapitre ---------- */
var CH17_V = "#b79be0", CH17_B = "#8fb9e6";
/* énergies de liaison en kJ·mol⁻¹ */
var CH17_EL = { "C–H": 413, "C–C": 348, "C–O": 360, "O–H": 463, "O=O": 496, "C=O": 796 };
/* combustibles : liaisons d'une molécule, nombres stœchiométriques pour 1 combustible */
var CH17_F = [
  { name: "méthane", f: [["C", ""], ["H", 4]], C: 1, H: 4, O: 0, o2: 2, co2: 1, h2o: 2, M: 16, b: { "C–H": 4 }, mol: "CH4" },
  { name: "propane", f: [["C", 3], ["H", 8]], C: 3, H: 8, O: 0, o2: 5, co2: 3, h2o: 4, M: 44, b: { "C–H": 8, "C–C": 2 }, mol: "C3H8" },
  { name: "éthanol", f: [["C", 2], ["H", 6], ["O", ""]], C: 2, H: 6, O: 1, o2: 3, co2: 2, h2o: 3, M: 46, b: { "C–H": 5, "C–C": 1, "C–O": 1, "O–H": 1 }, mol: "C2H6O" }
];
CH17_F.forEach((F) => {
  F.broken = Object.keys(F.b).map((k) => [F.b[k], k]).concat([[F.o2, "O=O"]]);
  F.formed = [[2 * F.co2, "C=O"], [2 * F.h2o, "O–H"]];
  const sum = (L) => L.reduce((s, x) => s + x[0] * CH17_EL[x[1]], 0);
  F.Er = sum(F.broken); F.Ef = sum(F.formed); F.E = F.Er - F.Ef;   // kJ·mol⁻¹
  F.PC = -F.E / F.M;                                               // MJ·kg⁻¹
});
function c17fml(parts, size) { return parts.map((p) => p[1] === "" ? p[0] : c17s(p[0], p[1], size)).join(""); }
var CH17_O2 = [["O", 2]], CH17_CO2 = [["C", ""], ["O", 2]], CH17_H2O = [["H", 2], ["O", ""]];
/* géométrie des molécules (schéma plan) : atomes [élément, x, y], liaisons [i, j, ordre] */
var CH17_MOL = {
  CH4: { a: [["C", 0, 0], ["H", 0, -36], ["H", 36, 0], ["H", 0, 36], ["H", -36, 0]], b: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], w: 100 },
  C3H8: { a: [["C", -44, 0], ["C", 0, 0], ["C", 44, 0], ["H", -80, 0], ["H", -44, -36], ["H", -44, 36], ["H", 0, -36], ["H", 0, 36], ["H", 44, -36], ["H", 44, 36], ["H", 80, 0]], b: [[0, 1, 1], [1, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1], [1, 6, 1], [1, 7, 1], [2, 8, 1], [2, 9, 1], [2, 10, 1]], w: 190 },
  C2H6O: { a: [["C", -44, 0], ["C", 0, 0], ["O", 44, 0], ["H", -80, 0], ["H", -44, -36], ["H", -44, 36], ["H", 0, -36], ["H", 0, 36], ["H", 80, 0]], b: [[0, 1, 1], [1, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1], [1, 6, 1], [1, 7, 1], [2, 8, 1]], w: 190 },
  O2: { a: [["O", -20, 0], ["O", 20, 0]], b: [[0, 1, 2]], w: 80 },
  CO2: { a: [["O", -42, 0], ["C", 0, 0], ["O", 42, 0]], b: [[0, 1, 2], [1, 2, 2]], w: 125 },
  CO: { a: [["C", -20, 0], ["O", 20, 0]], b: [[0, 1, 3]], w: 80 },
  H2O: { a: [["H", -30, 20], ["O", 0, 0], ["H", 30, 20]], b: [[0, 1, 1], [1, 2, 1]], w: 95 }
};
function c17atom(el, x, y, k) {
  const r = { C: 17, O: 17, H: 12 }[el] * k, fill = { C: "#4a4f4d", O: CH17.c, H: "#f2ede1" }[el];
  return '<circle cx="' + c17f(x) + '" cy="' + c17f(y) + '" r="' + c17f(r) + '" fill="' + fill + '" stroke="' + (el === "H" ? "#8d897e" : "#f2ede1") + '" stroke-width="2"/>' +
    c17t(x, y + r * 0.42, el, { size: r * 1.2, fill: el === "H" ? "#16261f" : "#f2ede1", font: CH17.fb, anchor: "middle" });
}
function c17bond(x1, y1, x2, y2, n, k, op) {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / L, ny = (x2 - x1) / L;
  let s = "";
  for (let i = 0; i < n; i++) { const d = (i - (n - 1) / 2) * 8 * k; s += c17line(x1 + nx * d, y1 + ny * d, x2 + nx * d, y2 + ny * d, CH17.chalk, 3.4 * k, null, op); }
  return s;
}
function c17mol(name, x, y, k) {
  const m = CH17_MOL[name];
  return m.b.map((b) => c17bond(x + m.a[b[0]][1] * k, y + m.a[b[0]][2] * k, x + m.a[b[1]][1] * k, y + m.a[b[1]][2] * k, b[2], k)).join("") +
    m.a.map((a) => c17atom(a[0], x + a[1] * k, y + a[2] * k, k)).join("");
}
/* flamme centrée en (x, y) à sa base */
function c17flame(x, y, k, now) {
  const w = 1 + 0.06 * Math.sin(now / 90), h = 1 + 0.05 * Math.sin(now / 130);
  return '<g transform="translate(' + c17f(x) + " " + c17f(y) + ") scale(" + (k * w).toFixed(3) + " " + (k * h).toFixed(3) + ')"><path d="M0 0 C-46 0 -58 -38 -36 -72 C-30 -56 -22 -54 -18 -62 C-20 -96 0 -120 8 -134 C8 -104 48 -84 46 -40 C45 -14 26 0 0 0Z" fill="' + CH17.c + '"/><path d="M0 0 C-24 0 -30 -22 -16 -44 C-10 -34 -4 -38 0 -62 C10 -46 26 -36 24 -18 C22 -5 12 0 0 0Z" fill="' + CH17.y + '"/></g>';
}

/* ------------------------------------------------------------------ */
/* 1. Le triangle du feu                                               */
/* ------------------------------------------------------------------ */
function initCh17Fire(cfg) {
  const svg = c17$(cfg.svgId), readout = c17$(cfg.readoutId);
  if (!svg) return;
  const on = [true, false, false];
  const bt = cfg.modeIds.map((id, i) => c17btn(id, () => { on[i] = !on[i]; sync(); }));
  const A = [560, 70], B = [250, 540], C = [870, 540], COL = [CH17.y, CH17_B, CH17.c];
  const LAB = ["Combustible", "Comburant", "Énergie d'activation"];
  function frame(now) {
    const all = on[0] && on[1] && on[2];
    const side = (p, q, i) => c17line(p[0], p[1], q[0], q[1], on[i] ? COL[i] : "rgba(242,237,225,0.22)", on[i] ? 26 : 10, on[i] ? null : "4 26");
    let s = side(B, A, 0) + side(A, C, 1) + side(B, C, 2);
    const lab = (i, x, y, an, sub) => c17t(x, y, LAB[i], { size: 38, fill: on[i] ? COL[i] : CH17.dim, anchor: an }) + c17t(x, y + 38, sub, { size: 27, anchor: an, op: on[i] ? 1 : 0.6 });
    s += lab(0, 350, 250, "end", "bois, gaz, essence…") + lab(1, 770, 250, "start", "en général O₂ de l'air");
    s += c17t(560, 590, LAB[2] + " : étincelle, allumette, chaleur", { size: 32, fill: on[2] ? COL[2] : CH17.dim, anchor: "middle" });
    if (all) s += c17flame(560, 480, 2.1, now);
    else s += c17t(560, 400, "pas de", { size: 40, anchor: "middle" }) + c17t(560, 448, "combustion", { size: 40, anchor: "middle" });
    s += c17panel() + c17t(1165, 76, "Les trois conditions", { size: 34, fill: CH17.y });
    LAB.forEach((l, i) => { s += c17row(150 + i * 62, l, on[i] ? "présent" : "absent", on[i] ? CH17.t : CH17.c, 34); });
    s += c17sep(312);
    s += c17t(1445, 390, all ? "Combustion" : "Pas de combustion", { size: 52, fill: all ? CH17.t : CH17.c, anchor: "middle" });
    s += c17t(1445, 460, "Le combustible s'oxyde,", { size: 32, anchor: "middle", op: all ? 1 : 0.35 }) + c17t(1445, 506, "le comburant se réduit.", { size: 32, anchor: "middle", op: all ? 1 : 0.35 });
    svg.innerHTML = s;
  }
  function sync() {
    bt.forEach((b, i) => c17setBtn(b, on[i]));
    if (!readout) return;
    const n = on.filter(Boolean).length;
    const T = n === 3 ? ["Les trois conditions sont réunies : la combustion a lieu", "Retire une condition pour éteindre le feu : c'est ce que font les pompiers.", "#6bbfab"]
      : !on[0] ? ["Sans combustible, rien ne peut brûler", "Exemple : on coupe l'arrivée de gaz pour éteindre une gazinière.", "#d97a63"]
      : !on[1] ? ["Sans comburant, le combustible ne peut pas s'oxyder", "Exemple : on couvre une casserole en feu pour la priver du dioxygène de l'air.", "#d97a63"]
      : ["Sans énergie d'activation, la réaction ne démarre pas", "Exemple : du gaz mélangé à l'air ne s'enflamme qu'avec une étincelle ou une flamme.", "#d97a63"];
    readout.innerHTML = c17readout(T[0], T[1], T[2]);
  }
  sync();
  c17loop(svg, frame);
}

/* ------------------------------------------------------------------ */
/* 1. Ajuster l'équation d'une combustion complète                      */
/* ------------------------------------------------------------------ */
function initCh17Equation(cfg) {
  const svg = c17$(cfg.svgId), readout = c17$(cfg.readoutId), lab = c17$(cfg.stepId);
  if (!svg) return;
  let k = 0, fi = 0;
  const prev = c17btn(cfg.prevId, () => { k--; draw(); }), next = c17btn(cfg.nextId, () => { k++; draw(); });
  c17modes(cfg.modeIds, (i) => { fi = i; k = 0; draw(); });
  function draw() {
    const F = CH17_F[fi], hasC = k >= 1, hasH = k >= 2, hasO = k >= 3;
    let s = c17t(270, 56, "réactifs", { size: 32, anchor: "middle" }) + c17t(830, 56, "produits", { size: 32, anchor: "middle" });
    s += '<rect x="30" y="76" width="480" height="370" rx="18" fill="rgba(0,0,0,0.18)"/><rect x="600" y="76" width="480" height="370" rx="18" fill="rgba(0,0,0,0.18)"/>' + c17arrow(522, 260, 588, 260, CH17.chalk, 5, 20);
    s += c17mol(F.mol, 270, 140, 1.05);
    const grid = (n, name, x0, y0, dx, dy, per, sc) => { let o = ""; for (let i = 0; i < n; i++) o += c17mol(name, x0 + (i % per) * dx, y0 + Math.floor(i / per) * dy, sc); return o; };
    if (hasO) s += grid(F.o2, "O2", 130, 260, 140, 80, 3, 1); else s += c17t(270, 320, "… O₂ ?", { size: 36, anchor: "middle" });
    if (hasC) s += grid(F.co2, "CO2", F.co2 === 1 ? 840 : 760, 130, 160, 70, 2, 1); else s += c17t(840, 180, "… CO₂ ?", { size: 36, anchor: "middle" });
    if (hasH) s += grid(F.h2o, "H2O", F.h2o === 3 ? 720 : 770, 300, F.h2o === 3 ? 120 : 140, 84, F.h2o === 3 ? 3 : 2, 1); else s += c17t(840, 360, "… H₂O ?", { size: 36, anchor: "middle" });
    const co = (v, ok, hot) => '<tspan fill="' + (hot ? CH17.c : CH17.y) + '">' + (ok ? (v === 1 ? "" : v + " ") : "… ") + "</tspan>";
    const sz = 46;
    s += c17t(555, 530, c17fml(F.f, sz) + "  +  " + co(F.o2, hasO, k === 3) + c17fml(CH17_O2, sz) + "  →  " + co(F.co2, hasC, k === 1) + c17fml(CH17_CO2, sz) + "  +  " + co(F.h2o, hasH, k === 2) + c17fml(CH17_H2O, sz), { size: sz, fill: CH17.chalk, anchor: "middle" });
    s += c17panel() + c17t(1165, 76, "Nombre d'atomes", { size: 34, fill: CH17.y });
    s += c17t(1500, 140, "réactifs", { size: 30, anchor: "end" }) + c17t(1725, 140, "produits", { size: 30, anchor: "end" }) + c17sep(162);
    [["carbone C", F.C, F.co2, true, hasC], ["hydrogène H", F.H, 2 * F.h2o, true, hasH], ["oxygène O", F.O + 2 * F.o2, 2 * F.co2 + F.h2o, hasO, hasC && hasH]].forEach((r, i) => {
      const y = 226 + i * 74, ok = r[3] && r[4];
      if (ok) s += '<rect x="1150" y="' + (y - 46) + '" width="590" height="64" rx="8" fill="rgba(107,191,171,0.14)"/>';
      s += c17t(1165, y, r[0], { size: 34, fill: CH17.chalk }) + c17t(1470, y, r[3] ? r[1] : "?", { size: 42, fill: ok ? CH17.t : CH17.chalk, anchor: "end" }) + c17t(1700, y, r[4] ? r[2] : "?", { size: 42, fill: ok ? CH17.t : CH17.chalk, anchor: "end" });
    });
    s += c17sep(424) + c17t(1445, 500, k === 3 ? "Équation ajustée" : ["Commencer par C", "Puis H", "Finir par O"][k], { size: 46, fill: k === 3 ? CH17.t : CH17.y, anchor: "middle" });
    svg.innerHTML = s;
    if (lab) lab.textContent = "Étape " + (k + 1) + " / 4";
    if (prev) prev.disabled = k === 0;
    if (next) next.disabled = k === 3;
    if (!readout) return;
    const pl = (n, w) => n + " " + w + (n > 1 ? "s" : ""), h = "H<sub>2</sub>O", c = "CO<sub>2</sub>", o = "O<sub>2</sub>";
    const T = [["Combustion complète : seulement " + c + " et " + h, "On écrit les réactifs et les produits, avec un nombre stœchiométrique de 1 pour le combustible (" + F.name + ")."],
      ["Le carbone C", pl(F.C, "atome") + " C dans le combustible, donc " + pl(F.co2, "molécule") + " de " + c + "."],
      ["L'hydrogène H", F.H + " atomes H dans le combustible et 2 dans chaque " + h + ", donc " + F.h2o + " molécules de " + h + "."],
      ["L'oxygène O", (2 * F.co2 + F.h2o) + " atomes O dans les produits" + (F.O ? ". Le combustible en apporte déjà " + F.O + ", il en faut " + 2 * F.o2 + " de plus" : "") + ", donc " + F.o2 + " molécules de " + o + "."]][k];
    readout.innerHTML = c17readout(T[0], T[1], k === 3 ? "#6bbfab" : "#e8c468");
  }
  draw();
}

/* ------------------------------------------------------------------ */
/* 2a. Énergie transférée : Q = n × Ecomb = −m × PC                     */
/* ------------------------------------------------------------------ */
function initCh17Heat(cfg) {
  const svg = c17$(cfg.svgId), readout = c17$(cfg.readoutId);
  if (!svg) return;
  const V = { M: 50 }, LIM = { M: [10, 100, 10] };
  let fi = 0;
  const Q = () => V.M / CH17_F[fi].M * CH17_F[fi].E;     // kJ
  function frame(now) {
    const F = CH17_F[fi], q = Q(), a = Math.abs(q) / 5000, x = 640;
    let s = '<rect x="' + (x - 190) + '" y="80" width="380" height="190" rx="16" fill="rgba(90,150,210,0.32)" stroke="' + CH17.chalk + '" stroke-width="6"/>';
    s += c17line(x - 190, 120, x - 250, 120, CH17.chalk, 14) + c17line(x + 190, 120, x + 250, 120, CH17.chalk, 14);
    for (let i = 0; i < 9; i++) { const p = ((now / 1000 * (0.4 + a) + i * 0.37) % 1); s += c17dot(x - 160 + i * 40, 255 - p * 140, 5 + 3 * (i % 3), CH17.chalk, 0.5 * (1 - p)); }
    s += c17t(x, 180, "casserole + eau", { size: 34, fill: CH17.chalk, anchor: "middle" });
    s += c17line(x - 230, 480, x + 230, 480, CH17.chalk, 8);
    const k = 0.5 + a * 0.5;
    [-120, 0, 120].forEach((d, i) => { s += c17flame(x + d, 476, k, now + i * 300); });
    s += c17t(x, 524, F.name + " : " + V.M + " g", { size: 36, fill: CH17.y, anchor: "middle" });
    s += c17t(x, 570, "système : le combustible", { size: 28, anchor: "middle" });
    /* flèche du transfert, d'épaisseur proportionnelle à l'énergie */
    s += c17arrow(300, 470, 300, 170, CH17.c, 8 + a * 34, 46 + a * 30);
    s += c17t(236, 300, "énergie", { size: 34, fill: CH17.c, anchor: "end" }) + c17t(236, 342, "transférée", { size: 34, fill: CH17.c, anchor: "end" });
    s += c17t(1090, 160, "l'eau reçoit", { size: 30, fill: CH17.t, anchor: "end" }) + c17t(1090, 200, "−Q > 0", { size: 36, fill: CH17.t, anchor: "end" });
    s += c17t(1090, 420, "il perd", { size: 30, fill: CH17.c, anchor: "end" }) + c17t(1090, 460, "Q < 0", { size: 36, fill: CH17.c, anchor: "end" });
    const n = V.M / F.M;
    s += c17panel() + c17t(1165, 70, "Avec la quantité de matière", { size: 32, fill: CH17_V });
    s += c17row(120, "n = m / M", c17nb(n, 2) + " mol", null, 30) + c17row(166, c17s("E", "comb", 30), c17nb(F.E) + " kJ·mol⁻¹", null, 30);
    s += c17row(224, "Q = n × " + c17s("E", "comb", 36), c17nb(q) + " kJ", CH17.c, 38) + c17sep(256);
    s += c17t(1165, 306, "Avec la masse", { size: 32, fill: CH17_B });
    s += c17row(356, "m", c17nb(V.M / 1000, 3) + " kg", null, 30) + c17row(402, "PC", c17nb(F.PC, 1) + " MJ·kg⁻¹", null, 30);
    s += c17row(460, "Q = −m × PC", c17nb(q) + " kJ", CH17.c, 38) + c17sep(492);
    s += c17t(1445, 548, "même résultat", { size: 36, fill: CH17.t, anchor: "middle" });
    svg.innerHTML = s;
  }
  function text() {
    if (!readout) return;
    readout.innerHTML = c17readout("Brûler " + V.M + " g de " + CH17_F[fi].name + " libère " + c17nb(-Q()) + " kJ", "Q est négative, car le système étudié est le combustible : il <strong>perd</strong> de l'énergie. Si on double la masse, l'énergie libérée double.", "#d97a63");
  }
  c17steppers(cfg.steppers, V, LIM, null, text);
  c17modes(cfg.modeIds, (i) => { fi = i; text(); });
  text();
  c17loop(svg, frame);
}

/* ------------------------------------------------------------------ */
/* 2b. Liaisons rompues, liaisons formées : diagramme énergétique       */
/* ------------------------------------------------------------------ */
function initCh17Bonds(cfg) {
  const svg = c17$(cfg.svgId), readout = c17$(cfg.readoutId), lab = c17$(cfg.stepId);
  if (!svg) return;
  let fi = 0, k = 0, e = 1, geo = null;
  const tw = {};
  function go(d) { k = Math.max(0, Math.min(3, k + d)); sync(); c17tween(tw, d > 0 ? 1300 : 300, (u) => { e = u; draw(); }); }
  const prev = c17btn(cfg.prevId, () => go(-1)), next = c17btn(cfg.nextId, () => go(1));
  /* place des molécules, puis correspondance des atomes réactifs → produits */
  function layout(list, sc) {
    const at = [], bd = [];
    list.forEach((m) => { const M = CH17_MOL[m[0]], o = at.length; M.a.forEach((a) => at.push([a[0], m[1] + a[1] * sc, m[2] + a[2] * sc])); M.b.forEach((b) => bd.push([o + b[0], o + b[1], b[2]])); });
    return { at: at, bd: bd };
  }
  function build() {
    const F = CH17_F[fi], sc = 0.92, L = [[F.mol, 210, 120]], R = [];
    for (let i = 0; i < F.o2; i++) L.push(["O2", 110 + (i % 3) * 110 + (F.o2 === 2 ? 45 : 0), 260 + Math.floor(i / 3) * 80]);
    for (let i = 0; i < F.co2; i++) R.push(["CO2", F.co2 === 1 ? 210 : 130 + (i % 2) * 160, 100 + Math.floor(i / 2) * 70]);
    for (let i = 0; i < F.h2o; i++) R.push(["H2O", 130 + (i % 2) * 160, 270 + Math.floor(i / 2) * 90]);
    const a = layout(L, sc), b = layout(R, sc), used = [];
    const map = a.at.map((x) => { const j = b.at.findIndex((y, i) => y[0] === x[0] && !used[i]); used[j] = true; return j; });
    const inv = []; map.forEach((j, i) => { inv[j] = i; });
    const n = a.at.length, per = 4, rows = Math.ceil(n / per);
    const sp = a.at.map((x, i) => [70 + (i % per) * 95 + (Math.floor(i / per) % 2) * 22, 80 + Math.floor(i / per) * Math.min(90, 400 / rows)]);
    geo = { sc: sc, el: a.at.map((x) => x[0]), P0: a.at.map((x) => [x[1], x[2]]), P1: sp, P2: map.map((j) => [b.at[j][1], b.at[j][2]]), b0: a.bd, b2: b.bd.map((q) => [inv[q[0]], inv[q[1]], q[2]]) };
  }
  function draw() {
    const F = CH17_F[fi], G = geo;
    const from = [G.P0, G.P0, G.P1, G.P2][k], to = [G.P0, G.P1, G.P2, G.P2][k];
    const P = from.map((p, i) => [p[0] + (to[i][0] - p[0]) * e, p[1] + (to[i][1] - p[1]) * e]);
    const op0 = k === 0 ? 1 : k === 1 ? Math.max(0, 1 - 3 * e) : 0, op2 = k === 3 ? 1 : k === 2 ? Math.max(0, 3 * e - 2) : 0;
    let s = '<rect x="20" y="30" width="400" height="480" rx="18" fill="rgba(0,0,0,0.18)"/>';
    if (op0) G.b0.forEach((b) => { s += c17bond(P[b[0]][0], P[b[0]][1], P[b[1]][0], P[b[1]][1], b[2], G.sc, op0); });
    if (op2) G.b2.forEach((b) => { s += c17bond(P[b[0]][0], P[b[0]][1], P[b[1]][0], P[b[1]][1], b[2], G.sc, op2); });
    P.forEach((p, i) => { s += c17atom(G.el[i], p[0], p[1], G.sc); });
    s += c17t(220, 556, ["réactifs", "atomes isolés", "produits", "produits"][k], { size: 34, fill: CH17.y, anchor: "middle" });
    /* diagramme à l'échelle */
    const y0 = 80, sc = 400 / F.Ef, yR = y0 + F.Er * sc, yP = y0 + F.Ef * sc;
    s += c17arrow(470, 560, 470, 30, CH17.chalk, 3, 18) + c17t(490, 46, "énergie", { size: 30 });
    const co = (n) => n === 1 ? "" : n + " ";
    s += c17line(500, yR, 760, yR, CH17.chalk, 5) + c17t(500, yR + 38, c17fml(F.f, 30) + " + " + co(F.o2) + c17fml(CH17_O2, 30), { size: 30, fill: CH17.chalk });
    if (k >= 1) {
      s += c17line(600, y0, 1080, y0, CH17.chalk, 5) + c17t(1080, y0 - 16, co(F.C) + "C + " + F.H + " H + " + (F.O + 2 * F.o2) + " O", { size: 30, fill: CH17.chalk, anchor: "end" });
      s += c17arrow(660, yR - 4, 660, yR - 4 - (yR - y0 - 8) * (k === 1 ? e : 1), CH17_B, 9, 28) + c17t(640, (yR + y0) / 2, "rompre", { size: 32, fill: CH17_B, anchor: "end" });
    }
    if (k >= 2) {
      s += c17line(790, yP, 1080, yP, CH17.chalk, 5) + c17t(1080, yP + 40, co(F.co2) + c17fml(CH17_CO2, 30) + " + " + co(F.h2o) + c17fml(CH17_H2O, 30), { size: 30, fill: CH17.chalk, anchor: "end" });
      s += c17arrow(1000, y0 + 4, 1000, y0 + 4 + (yP - y0 - 8) * (k === 2 ? e : 1), CH17.c, 9, 28) + c17t(980, (yR + y0) / 2, "former", { size: 32, fill: CH17.c, anchor: "end" });
    }
    if (k >= 3) s += c17line(760, yR, 900, yR, CH17.chalk, 2, "8 8") + c17arrow(830, yR + 3, 830, yR + 3 + (yP - yR - 6) * e, CH17_V, 11, 28) + c17t(850, (yR + yP) / 2 + 12, c17s("E", "comb", 36), { size: 36, fill: CH17_V });
    /* bilan */
    s += c17panel();
    if (k === 0) {
      s += c17t(1165, 80, "Une mole de " + F.name, { size: 36, fill: CH17.y }) + c17t(1165, 160, "Liaisons à rompre :", { size: 32 });
      F.broken.forEach((b, i) => { s += c17t(1200, 220 + i * 54, b[0] + (b[0] > 1 ? " liaisons " : " liaison ") + b[1], { size: 34, fill: CH17_B }); });
    } else {
      const lst = (L, y, col, h) => L.map((b, i) => c17row(y + i * h, b[0] + " × " + b[1], b[0] + " × " + CH17_EL[b[1]], col, 28)).join("");
      const h = 38, yA = 108, yS = yA + F.broken.length * h + 6;
      s += c17t(1165, 66, "Liaisons rompues", { size: 32, fill: CH17_B }) + lst(F.broken, yA, CH17_B, h) + c17row(yS, "somme", c17nb(F.Er) + " kJ", CH17_B, 34);
      if (k >= 2) s += c17t(1165, yS + 56, "Liaisons formées", { size: 32, fill: CH17.c }) + lst(F.formed, yS + 98, CH17.c, h) + c17row(yS + 98 + 2 * h + 6, "somme", c17nb(F.Ef) + " kJ", CH17.c, 34);
      if (k >= 3) s += c17sep(506) + c17t(1445, 560, c17s("E", "comb", 42) + " = " + c17nb(F.E) + " kJ·mol⁻¹", { size: 42, fill: CH17_V, anchor: "middle" });
    }
    svg.innerHTML = s;
  }
  function sync() {
    if (lab) lab.textContent = "Étape " + (k + 1) + " / 4";
    if (prev) prev.disabled = k === 0;
    if (next) next.disabled = k === 3;
    if (!readout) return;
    const F = CH17_F[fi], E = "E<sub>comb</sub>";
    const T = [["Point de départ : une mole de combustible et le dioxygène nécessaire", "On compte les liaisons de chaque molécule, en tenant compte des nombres stœchiométriques.", "#e8c468"],
      ["Rompre des liaisons : il faut apporter de l'énergie", "Toutes les liaisons des réactifs sont rompues : on obtient des atomes isolés à l'état gazeux.", "#8fb9e6"],
      ["Former des liaisons : de l'énergie est libérée", "Les atomes s'assemblent autrement, en CO<sub>2</sub> et H<sub>2</sub>O. Aucun atome n'a disparu.", "#d97a63"],
      ["Le bilan est négatif : la combustion est exothermique", E + " = " + c17nb(F.Er) + " − " + c17nb(F.Ef) + " = " + c17nb(F.E) + " kJ·mol⁻¹. Former les liaisons des produits libère plus d'énergie qu'il n'en faut pour rompre celles des réactifs.", "#b79be0"]][k];
    readout.innerHTML = c17readout(T[0], T[1], T[2]);
  }
  c17modes(cfg.modeIds, (i) => { fi = i; k = 0; e = 1; if (tw.raf) cancelAnimationFrame(tw.raf); build(); sync(); draw(); });
  build(); sync(); draw();
}

/* ------------------------------------------------------------------ */
/* 3. Enjeux : carbone fossile, carbone de la biomasse, CO              */
/* ------------------------------------------------------------------ */
function initCh17Stakes(cfg) {
  const svg = c17$(cfg.svgId), readout = c17$(cfg.readoutId);
  if (!svg) return;
  let k = 0, start = null;
  const N = 12, CAR = [560, 356];
  const along = (pts, u) => { const n = pts.length - 1, i = Math.min(n - 1, Math.floor(u * n)), r = u * n - i; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * r, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * r]; };
  const sky = (i) => [260 + (i * 173) % 780, 60 + (i * 47) % 110];
  const dotC = (p, op) => c17dot(p[0], p[1], 13, "#4a4f4d", op, CH17.chalk);
  function frame(now) {
    if (start === null) start = now;
    const t = (now - start) / 1000;
    let s = "";
    if (k < 2) {
      s += '<rect x="30" y="20" width="1050" height="175" rx="18" fill="rgba(90,150,210,0.20)"/>' + c17t(50, 56, "atmosphère", { size: 30, fill: CH17_B });
      s += '<rect x="30" y="420" width="1050" height="165" rx="18" fill="rgba(140,100,70,0.35)"/>' + c17line(30, 420, 1080, 420, CH17.chalk, 4);
      s += '<rect x="' + (CAR[0] - 90) + '" y="330" width="180" height="90" rx="8" fill="rgba(242,237,225,0.16)" stroke="' + CH17.chalk + '" stroke-width="4"/>' + '<rect x="' + (CAR[0] + 40) + '" y="282" width="30" height="50" fill="' + CH17.chalk + '"/>' + c17flame(CAR[0] - 10, 412, 0.55, now);
      s += c17t(CAR[0] + 110, 384, "combustion", { size: 30, fill: CH17.y });
      const out = [CAR, [CAR[0] + 55, 300], [CAR[0] + 55, 230]];
      if (k === 0) {
        s += '<ellipse cx="300" cy="510" rx="210" ry="52" fill="rgba(0,0,0,0.45)"/>' + c17t(536, 560, "gisement fossile, formé en millions d'années", { size: 26 });
        const T = 1.1, cyc = t % (N * T + 5);
        let sent = 0;
        for (let i = 0; i < 4; i++) s += dotC(sky(i), 0.9);
        for (let i = 0; i < N; i++) {
          const u = (cyc - i * T) / 2.6;
          if (u <= 0) s += dotC([150 + (i % 6) * 60, 494 + Math.floor(i / 6) * 34], 1);
          else if (u < 1) s += dotC(along([[150 + (i % 6) * 60, 494 + Math.floor(i / 6) * 34], [CAR[0] - 40, 450]].concat(out, [sky(i + 4)]), u), 1);
          else { sent++; s += dotC(sky(i + 4), 0.9); }
        }
        s += c17panel() + c17t(1165, 76, "Combustible fossile", { size: 36, fill: CH17.y }) + c17t(1165, 128, "pétrole, charbon, gaz naturel", { size: 30 }) + c17sep(160);
        s += c17t(1165, 214, "carbone dans l'atmosphère", { size: 32, fill: CH17.chalk }) + c17bar(1165, 236, 560, 30, (4 + sent) / 16, CH17.c);
        s += c17t(1165, 330, "carbone dans le gisement", { size: 32, fill: CH17.chalk }) + c17bar(1165, 352, 560, 30, (N - sent) / 16, "#8d897e");
        s += c17sep(430) + c17t(1445, 500, "l'atmosphère s'enrichit en CO₂", { size: 36, fill: CH17.c, anchor: "middle" });
      } else {
        s += c17t(560, 510, "aucun carbone n'est extrait du sous-sol", { size: 28, anchor: "middle" });
        for (let j = 0; j < 4; j++) { const x = 160 + j * 62; s += c17line(x, 420, x, 330, CH17.t, 7) + '<path d="M' + x + " 372 q-34 -8 -36 -40 q34 4 36 40 M" + x + " 350 q34 -8 36 -40 q-34 4 -36 40\" fill=\"" + CH17.t + '"/>'; }
        s += c17t(255, 292, "colza, betterave, bois…", { size: 28, fill: CH17.t, anchor: "middle" });
        const path = [[330, 120], [255, 220], [255, 360], [400, 400]].concat(out, [[620, 130], [330, 120]]);
        for (let i = 0; i < 8; i++) s += dotC(along(path, (t / 9 + i / 8) % 1), 1);
        for (let i = 0; i < 4; i++) s += dotC([760 + i * 80, 70 + (i % 2) * 60], 0.6);
        s += c17panel() + c17t(1165, 76, "Agrocombustible", { size: 36, fill: CH17.t }) + c17t(1165, 128, "éthanol, agrométhane, bois", { size: 30 }) + c17sep(160);
        s += c17t(1165, 214, "carbone dans l'atmosphère", { size: 32, fill: CH17.chalk }) + c17bar(1165, 236, 560, 30, 0.45, CH17.t);
        s += c17t(1165, 330, "Le CO₂ émis avait été capté", { size: 32 }) + c17t(1165, 374, "par la plante en grandissant.", { size: 32 });
        s += c17sep(430) + c17t(1445, 486, "Attention : culture, transformation", { size: 30, fill: CH17.y, anchor: "middle" }) + c17t(1445, 528, "et transport émettent aussi du CO₂.", { size: 30, fill: CH17.y, anchor: "middle" });
      }
    } else {
      s += c17t(290, 56, "assez de dioxygène", { size: 34, fill: CH17.t, anchor: "middle" }) + c17t(830, 56, "pas assez de dioxygène", { size: 34, fill: CH17.c, anchor: "middle" });
      [[290, "CO2", CH17.t], [830, "CO", CH17.c]].forEach((q, j) => {
        s += '<rect x="' + (q[0] - 250) + '" y="80" width="500" height="440" rx="18" fill="rgba(0,0,0,0.18)" stroke="' + q[2] + '" stroke-width="3"/>' + c17line(q[0] - 90, 480, q[0] + 90, 480, CH17.chalk, 8);
        const fl = c17flame(q[0], 476, 1, now);
        s += j ? fl : fl.replace(CH17.c, "#5a96d2").replace(CH17.y, "#bfe0ff");
        const n = 6;
        for (let i = 0; i < n; i++) { const u = (t / 5 + i / n) % 1, w = i % 2 === 0, x = q[0] + Math.sin(i * 2.1 + u * 3) * (60 + 120 * u); s += '<g opacity="' + Math.min(1, 6 * u, 5 * (1 - u)).toFixed(2) + '">' + c17mol(w ? q[1] : "H2O", x, 330 - 215 * u, 0.85) + "</g>"; }
      });
      s += c17t(290, 566, "flamme bleue", { size: 30, fill: CH17_B, anchor: "middle" }) + c17t(830, 566, "flamme jaune, suie possible", { size: 30, fill: CH17.y, anchor: "middle" });
      const Z = 34, fm = c17fml([["C", ""], ["H", 4]], Z), o2 = c17fml(CH17_O2, Z), h2 = c17fml(CH17_H2O, Z);
      s += c17panel() + c17t(1165, 72, "Combustion complète", { size: 34, fill: CH17.t }) + c17t(1165, 132, fm + " + 2 " + o2 + " → " + c17fml(CH17_CO2, Z) + " + 2 " + h2, { size: Z, fill: CH17.chalk }) + c17sep(172);
      s += c17t(1165, 230, "Combustion incomplète", { size: 34, fill: CH17.c }) + c17t(1165, 290, "2 " + fm + " + 3 " + o2 + " → 2 CO + 4 " + h2, { size: Z, fill: CH17.chalk }) + c17sep(330);
      s += c17t(1165, 390, "Monoxyde de carbone CO :", { size: 32, fill: CH17.c }) + c17t(1165, 440, "invisible, sans odeur, très toxique.", { size: 32, fill: CH17.chalk }) + c17t(1165, 506, "Aérer et faire entretenir", { size: 30, fill: CH17.y }) + c17t(1165, 546, "les appareils de chauffage.", { size: 30, fill: CH17.y });
    }
    svg.innerHTML = s;
  }
  function text() {
    if (!readout) return;
    const c = "CO<sub>2</sub>";
    const T = [["Combustible fossile : du carbone enfoui passe dans l'atmosphère", "Le " + c + " est un gaz à effet de serre. Il s'accumule dans l'atmosphère et participe au réchauffement climatique.", "#d97a63"],
      ["Agrocombustible : le carbone circule entre l'air et les plantes", "La biomasse est renouvelable à l'échelle humaine. Son bilan carbone dépend aussi de la façon dont elle est produite.", "#6bbfab"],
      ["Sans assez de dioxygène, la combustion est incomplète", "Elle produit du monoxyde de carbone CO, un gaz très toxique. Exemple : un chauffage mal réglé dans une pièce mal aérée.", "#d97a63"]][k];
    readout.innerHTML = c17readout(T[0], T[1], T[2]);
  }
  c17modes(cfg.modeIds, (i) => { k = i; start = null; text(); });
  text();
  c17loop(svg, frame);
}
