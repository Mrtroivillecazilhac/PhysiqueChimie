/* ================================================================== */
/* Chapitre 16 — Synthèse chimique (1ère spé PC)                       */
/* Animations illustrées, grand format (largeur 1780)                  */
/* ================================================================== */
var CH16_VERSION = 1;
var CH16 = { chalk: "#f2ede1", dim: "#c9c2b0", y: "#e8c468", t: "#6bbfab", c: "#d97a63", board: "#16261f", water: "#5a96d2", fh: "LMRoman,Georgia,serif", fb: "Space Grotesk, sans-serif" };

function c16$(id) { return id ? document.getElementById(id) : null; }
function c16f(v) { return (+v).toFixed(1); }
function c16fr(v, n) { return (+v).toFixed(n == null ? 2 : n).replace(".", ","); }
function c16op(op) { return op != null ? ' opacity="' + Math.max(0, Math.min(1, op)).toFixed(2) + '"' : ""; }
function c16t(x, y, s, o) {
  o = o || {};
  return '<text x="' + c16f(x) + '" y="' + c16f(y) + '" font-size="' + (o.size || 26) + '" fill="' + (o.fill || CH16.dim) + '" font-family="' + (o.font || CH16.fh) + '" text-anchor="' + (o.anchor || "start") + '"' + (o.weight ? ' font-weight="' + o.weight + '"' : "") + c16op(o.op) + '>' + s + '</text>';
}
function c16s(base, sub, size) {
  const d = c16f(size * 0.24);
  return base + '<tspan dy="' + d + '" font-size="' + c16f(size * 0.62) + '">' + sub + '</tspan><tspan dy="-' + d + '">\u200b</tspan>';
}
function c16arrow(x1, y1, x2, y2, col, w, head, op) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
  if (L < 2) return "";
  const ux = dx / L, uy = dy / L, h = Math.min(head || 20, L), bx = x2 - ux * h, by = y2 - uy * h;
  return '<g' + c16op(op) + '>' + (L > h + 1 ? '<line x1="' + c16f(x1) + '" y1="' + c16f(y1) + '" x2="' + c16f(bx + ux * 2) + '" y2="' + c16f(by + uy * 2) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/>' : "") +
    '<polygon points="' + c16f(x2) + ',' + c16f(y2) + ' ' + c16f(bx - uy * h * 0.55) + ',' + c16f(by + ux * h * 0.55) + ' ' + c16f(bx + uy * h * 0.55) + ',' + c16f(by - ux * h * 0.55) + '" fill="' + col + '"/></g>';
}
/* grandeur vectorielle dans le SVG : texte + flèche au-dessus. parts = [[base, indice], …] */
function c16v(x, y, parts, o) {
  o = o || {};
  const size = o.size || 34, col = o.fill || CH16.chalk;
  let w = 0, str = "";
  parts.forEach((p) => { w += p[0].length * size * 0.5 + (p[1] ? p[1].length * size * 0.34 : 0); str += p[1] ? c16s(p[0], p[1], size) : p[0]; });
  const a = o.anchor || "start", xs = a === "middle" ? x - w / 2 : a === "end" ? x - w : x, ya = y - size * 0.92;
  return c16t(x, y, str, { size: size, fill: col, anchor: a }) + c16arrow(xs, ya, xs + w + size * 0.12, ya, col, Math.max(2, size * 0.07), size * 0.26);
}
/* grandeur vectorielle en HTML (flèche au-dessus) */
function c16vh(x) {
  return '<span style="position:relative;display:inline-block;line-height:1;padding-top:0.16em;">' + x + '<span style="position:absolute;left:0.04em;right:0.14em;top:0.07em;border-top:0.06em solid currentColor;"></span><span style="position:absolute;right:0;top:0;border-style:solid;border-width:0.1em 0 0.1em 0.18em;border-color:transparent transparent transparent currentColor;"></span></span>';
}
function c16btn(id, fn) {
  const b = c16$(id);
  if (b) b.addEventListener("click", (e) => { fn(e); b.blur(); });
  return b;
}
function c16setBtn(b, on) {
  if (!b) return;
  b.style.background = on ? "#e8c468" : "transparent";
  b.style.color = on ? "#16261f" : "#f2ede1";
  b.style.borderColor = on ? "#e8c468" : "rgba(242,237,225,0.35)";
}
function c16clamp(v) { return Math.max(0, Math.min(1, v)); }
function c16ease(t) { t = c16clamp(t); return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
function c16tween(st, dur, onFrame) {
  if (st.raf) cancelAnimationFrame(st.raf);
  const t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / dur);
    onFrame(c16ease(k));
    st.raf = k < 1 ? requestAnimationFrame(step) : 0;
  };
  st.raf = requestAnimationFrame(step);
}
function c16readout(title, body, col) {
  return '<div style="display:flex;flex-direction:column;gap:6px;"><div style="font-family:LMRoman,Georgia,serif;font-size:40px;color:' + (col || "#e8c468") + ';line-height:1.15;">' + title + '</div><div style="font-size:28px;line-height:1.5;text-wrap:pretty;color:#f2ede1;">' + body + '</div></div>';
}
function c16line(x1, y1, x2, y2, col, w, dash, op) {
  return '<line x1="' + c16f(x1) + '" y1="' + c16f(y1) + '" x2="' + c16f(x2) + '" y2="' + c16f(y2) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : "") + c16op(op) + '/>';
}
function c16dot(x, y, r, fill, op, stroke) {
  return '<circle cx="' + c16f(x) + '" cy="' + c16f(y) + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="3"' : "") + c16op(op) + '/>';
}
function c16panel() {
  return '<rect x="1130" y="20" width="630" height="560" rx="22" fill="rgba(0,0,0,0.22)" stroke="rgba(242,237,225,0.16)" stroke-width="2"/>';
}
function c16sep(y) { return c16line(1170, y, 1720, y, "rgba(242,237,225,0.16)", 2); }
function c16bar(x, y, w, h, frac, col) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + h / 2 + '" fill="rgba(242,237,225,0.10)"/>' +
    '<rect x="' + x + '" y="' + y + '" width="' + c16f(Math.max(h, w * c16clamp(frac))) + '" height="' + h + '" rx="' + h / 2 + '" fill="' + col + '"/>';
}
function c16steppers(steps, V, LIM, fmt, onChange) {
  function show() {
    Object.keys(steps).forEach((k) => {
      const ids = steps[k], v = c16$(ids[2]), m = c16$(ids[0]), p = c16$(ids[1]);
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
    c16btn(ids[0], () => go(-1)); c16btn(ids[1], () => go(1));
  });
  show();
}
/* boucle d'animation qui ne dessine que lorsque le SVG est affiché */
function c16loop(svg, fn) {
  const tick = (now) => {
    if (svg.getClientRects().length && !document.hidden) { fn(now); requestAnimationFrame(tick); }
    else setTimeout(() => requestAnimationFrame(tick), 300);
  };
  requestAnimationFrame(tick);
}

function c16nb(v, n) {
  const r = Math.abs(v).toFixed(n || 0), p = r.split(".");
  const neg = v < 0 && Number(r) !== 0;
  return (neg ? "−" : "") + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") + (p[1] ? "," + p[1] : "");
}

function c16row(y, label, value, col, size) {
  return c16t(1165, y, label, { size: size || 32, fill: CH16.chalk }) + c16t(1725, y, value, { size: size || 32, fill: col || CH16.chalk, anchor: "end" });
}

function c16modes(ids, onChange) {
  let k = 0;
  const bt = (ids || []).map((id, i) => c16btn(id, () => { k = i; sync(); onChange(i); }));
  function sync() { bt.forEach((b, i) => c16setBtn(b, i === k)); }
  sync();
}

function initCh16Stages() {
  document.querySelectorAll(".ch16-stage").forEach((outer) => {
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



/* ================================================================== */
/* Illustrations : une paillasse en couleurs pastel, bleu et orange     */
/* Chaque objet est dessiné posé en (0, 0), le haut vers les y négatifs */
/* ================================================================== */
var LAB = {
  ink: "#21343d", soft: "#54707d", wall: "#d8e7ee", wall2: "#c6dbe5", top: "#f6bd8b", front: "#e8985a", edge: "#cf7c3f",
  paper: "#fff7ec", paper2: "#efe0cb", metal: "#a9bfca", metal2: "#7f9aa8", line: "#6d92a4", glass: "rgba(255,255,255,0.42)",
  or: "#ee8434", or2: "#f7b477", bl: "#4b91c3", bl2: "#a5cde6", red: "#d4492f"
};
function labT(x, y, s, o) {
  o = o || {};
  return '<text x="' + c16f(x) + '" y="' + c16f(y) + '" font-size="' + (o.size || 30) + '" fill="' + (o.fill || LAB.ink) + '" font-family="' + (o.hand ? CH16.fh : CH16.fb) + '" text-anchor="' + (o.anchor || "start") + '" font-weight="' + (o.weight || (o.hand ? 700 : 500)) + '"' + c16op(o.op) + ">" + s + "</text>";
}
function labG(x, y, k, s, op) { return '<g transform="translate(' + c16f(x) + " " + c16f(y) + ") scale(" + k + ')"' + c16op(op) + ">" + s + "</g>"; }
function labP(d, fill, stroke, w, more) { return '<path d="' + d + '" fill="' + (fill || "none") + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 5) + '" stroke-linejoin="round" stroke-linecap="round"' : "") + (more || "") + "/>"; }
function labR(x, y, w, h, r, fill, more) { return '<rect x="' + c16f(x) + '" y="' + c16f(y) + '" width="' + c16f(Math.max(0, w)) + '" height="' + c16f(Math.max(0, h)) + '" rx="' + r + '" fill="' + fill + '"' + (more || "") + "/>"; }
function labShadow(w) { return '<ellipse cx="0" cy="2" rx="' + w + '" ry="11" fill="' + LAB.edge + '" opacity="0.45"/>'; }
/* décor : mur, paillasse */
function labRoom(yb, h) {
  return labR(0, 0, 1780, h, 26, LAB.wall) + labP("M0 " + (yb - 150) + " H1780 V" + yb + " H0Z", LAB.wall2) + labR(0, yb - 22, 1780, 60, 0, LAB.top) + labP("M0 " + (yb + 38) + " H1780 V" + (h - 26) + " Q1780 " + h + " 1754 " + h + " H26 Q0 " + h + " 0 " + (h - 26) + "Z", LAB.front) + labR(0, yb + 38, 1780, 7, 0, LAB.edge);
}
/* fiche cartonnée à droite */
function labCard(x, y, w, h, title) {
  return labR(x + 8, y + 10, w, h, 14, "rgba(33,52,61,0.16)") + labR(x, y, w, h, 14, LAB.paper) + labR(x, y, w, 76, 14, LAB.or2) + labR(x, y + 40, w, 36, 0, LAB.or2) + labT(x + 34, y + 53, title, { size: 40, hand: 1 });
}
function labPicto(x, y, k, kind) {
  const f = '<path d="M0 26 C-18 24 -22 8 -13 -5 C-11 2 -7 3 -5 -1 C-7 -14 0 -24 5 -29 C5 -16 20 -6 18 10 C17 21 9 26 0 26Z"/><rect x="-20" y="30" width="40" height="5"/>', e = '<path d="M-7 -28 H7 L4 8 H-4Z"/><circle cx="0" cy="20" r="6.5"/>';
  return labG(x, y, k, '<path d="M0 -56 L56 0 L0 56 L-56 0Z" fill="#fff" stroke="' + LAB.red + '" stroke-width="10" stroke-linejoin="round"/><g fill="' + LAB.ink + '">' + (kind === "f" ? f : e) + "</g>");
}
/* balance de précision ; le plateau est à y = -104 */
function labBalance(txt) {
  return labShadow(165) + labR(-140, -10, 34, 12, 4, LAB.metal2) + labR(106, -10, 34, 12, 4, LAB.metal2) +
    labP("M-150 -6 L-136 -74 Q-133 -86 -120 -86 H120 Q133 -86 136 -74 L150 -6Z", LAB.paper) + labP("M-150 -6 L-145 -28 H145 L150 -6Z", LAB.paper2) +
    labR(-84, -70, 168, 42, 8, LAB.ink) + labT(70, -37, txt, { size: 34, fill: LAB.or2, anchor: "end", weight: 700 }) +
    labR(-16, -96, 32, 12, 0, LAB.metal2) + labR(-112, -106, 224, 12, 6, LAB.metal) + labR(-112, -106, 224, 4, 2, "#d5e2e8");
}
function labDish(fill, frac) {
  const h = 62 * frac, w = 40 + 34 * frac;
  return (frac > 0.02 ? labP("M" + c16f(-w) + " -16 Q" + c16f(-w * 0.45) + " " + c16f(-18 - h * 1.05) + " 0 " + c16f(-18 - h) + " Q" + c16f(w * 0.45) + " " + c16f(-18 - h * 1.05) + " " + c16f(w) + " -16Z", fill) : "") + labP("M-100 -34 H100 L80 -4 Q78 0 72 0 H-72 Q-78 0 -80 -4Z", "rgba(255,255,255,0.72)", LAB.line, 4);
}
/* bécher : largeur 170, hauteur 180 */
function labBeaker(fill, frac, marks) {
  const t = -8 - 160 * frac;
  let s = labP("M-80 -186 V-20 Q-80 -2 -62 -2 H62 Q80 -2 80 -20 V-186Z", LAB.glass);
  s += frac > 0 ? labP("M-76 " + c16f(t) + " Q0 " + c16f(t + 9) + " 76 " + c16f(t) + " V-20 Q76 -6 62 -6 H-62 Q-76 -6 -76 -20Z", fill) : "";
  s += labP("M-92 -186 Q-80 -184 -80 -170 V-20 Q-80 -2 -62 -2 H62 Q80 -2 80 -20 V-186", null, LAB.line, 5);
  if (marks) for (let i = 1; i < 5; i++) s += c16line(52, -i * 34, 74, -i * 34, LAB.line, 3);
  return s + c16line(-62, -150, -62, -40, "#fff", 7, null, 0.8);
}
/* éprouvette graduée : hauteur 400 ; frac = remplissage */
function labCylinder(fill, frac) {
  const t = -34 - 320 * frac;
  let s = labP("M-74 0 L-62 -18 H62 L74 0Z", LAB.bl2, LAB.line, 4) + labR(-40, -396, 80, 378, 0, LAB.glass) + (frac > 0 ? labP("M-37 " + c16f(t) + " Q0 " + c16f(t + 14) + " 37 " + c16f(t) + " V-24 H-37Z", fill) : "");
  s += labP("M-40 -18 V-396 M40 -18 V-396 M-40 -396 L-54 -408 M40 -396 H46", null, LAB.line, 5);
  for (let i = 0; i <= 10; i++) s += c16line(38, -34 - i * 32, i % 2 ? 20 : 8, -34 - i * 32, LAB.ink, i % 2 ? 2 : 3.5, null, 0.75);
  return s + c16line(-26, -370, -26, -50, "#fff", 6, null, 0.8);
}
/* pot (solide) et flacon (liquide), avec étiquette */
function labJar(name) {
  return labShadow(96) + labP("M-86 -20 V-168 Q-86 -190 -64 -190 H64 Q86 -190 86 -168 V-20 Q86 0 66 0 H-66 Q-86 0 -86 -20Z", LAB.paper) + labP("M58 -190 H64 Q86 -190 86 -168 V-20 Q86 0 66 0 H50 Q62 -4 62 -24Z", LAB.paper2) + labR(-72, -236, 144, 48, 10, LAB.or) + [-54, -30, -6, 18, 42].map((x) => c16line(x, -228, x, -198, LAB.edge, 4)).join("") + labLabel(name);
}
function labBottle(fill, name) {
  return labShadow(92) + labP("M-84 -20 V-186 Q-84 -220 -44 -234 V-268 H44 V-234 Q84 -220 84 -186 V-20 Q84 0 64 0 H-64 Q-84 0 -84 -20Z", fill) + labP("M44 -234 Q84 -220 84 -186 V-20 Q84 0 64 0 H48 Q60 -4 60 -24 V-180 Q60 -212 26 -226Z", "rgba(33,52,61,0.16)") + labR(-50, -306, 100, 42, 8, LAB.ink) + c16line(-66, -180, -66, -120, "#fff", 7, null, 0.55) + labLabel(name);
}
function labLabel(name) {
  return labR(-84, -162, 168, 134, 0, "#fff") + labT(0, -128, name, { size: 25, anchor: "middle", weight: 700 }) + labPicto(-38, -76, 0.6, "f") + labPicto(38, -76, 0.6, "e");
}
/* pipette jaugée et poire ; la pointe est en (0, 0) */
function labPipette(fill, frac, id) {
  const d = "M-9 -470 V-300 Q-34 -286 -34 -244 Q-34 -200 -9 -186 V-34 L-3 0 H3 L9 -34 V-186 Q34 -200 34 -244 Q34 -286 9 -300 V-470Z", lv = -400 * frac;
  return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath>' + labP(d, "rgba(255,255,255,0.6)") + '<rect x="-40" y="' + c16f(lv) + '" width="80" height="' + c16f(-lv) + '" fill="' + fill + '" clip-path="url(#' + id + ')"/>' + labP(d, null, LAB.line, 4.5) + c16line(-22, -400, 22, -400, LAB.red, 5) +
    labP("M-15 -464 H15 L20 -500 Q44 -516 44 -552 Q44 -600 0 -600 Q-44 -600 -44 -552 Q-44 -516 -20 -500Z", LAB.or) + labP("M-24 -572 Q-14 -586 2 -586", null, "#ffd9b3", 8);
}
/* montage à reflux, ballon centré en x = 0 ; d = descente du support, hot = chauffage */
function labReflux(d, hot, now, hoses) {
  let s = labP("M-250 0 Q-250 -20 -230 -20 H130 Q150 -20 150 0Z", LAB.metal2) + labR(-212, -640, 16, 622, 6, LAB.metal) + labR(-212, -640, 5, 622, 2, "#d5e2e8");
  const clamp = (y, x) => labR(-226, y - 13, 44, 26, 6, LAB.ink) + labR(-190, y - 5, x + 190, 10, 4, LAB.metal2);
  s += clamp(-520, -50) + clamp(-330, -22);
  /* support élévateur */
  const t = -116 + d;
  s += c16line(-84, t + 12, 84, -32, LAB.metal2, 11) + c16line(84, t + 12, -84, -32, LAB.metal2, 11) + c16dot(0, (t - 20) / 2, 9, LAB.ink) + labR(-104, -34, 208, 14, 4, LAB.bl) + labR(-104, t, 208, 14, 4, LAB.bl);
  /* ballon */
  const ball = "M-20 -330 V-292 A88 88 0 1 0 20 -292 V-330";
  s += labP(ball, LAB.glass) + labP("M-83 -190 Q0 -180 83 -190 A88 88 0 0 1 -83 -190Z", LAB.or) + labP("M-83 -190 Q0 -180 83 -190 Q0 -202 -83 -190Z", LAB.or2);
  if (hot) for (let i = 0; i < 10; i++) { const p = (now / 1200 + i * 0.29) % 1; s += c16dot(-55 + i * 12, -132 - 52 * p - Math.abs(i - 4.5) * -2, 3 + (i % 3) * 1.6, "#fff", 0.75 * (1 - p * 0.5)); }
  s += labP(ball, null, LAB.line, 6) + labP("M-62 -246 Q-50 -272 -30 -282", null, "#fff", 8, ' opacity="0.9"');
  /* chauffe-ballon devant le ballon */
  s += labP("M-116 " + c16f(t) + " V" + c16f(t - 72) + " Q-116 " + c16f(t - 84) + " -104 " + c16f(t - 84) + " H-90 Q-74 " + c16f(t - 8) + " 0 " + c16f(t - 8) + " Q74 " + c16f(t - 8) + " 90 " + c16f(t - 84) + " H104 Q116 " + c16f(t - 84) + " 116 " + c16f(t - 72) + " V" + c16f(t) + "Z", LAB.paper) +
    labP("M-90 " + c16f(t - 84) + " Q-74 " + c16f(t - 8) + " 0 " + c16f(t - 8) + " Q74 " + c16f(t - 8) + " 90 " + c16f(t - 84), null, hot ? LAB.red : LAB.metal, 9) + c16dot(88, t - 18, 9, hot ? LAB.red : LAB.metal2);
  /* réfrigérant */
  s += labR(-46, -610, 92, 262, 20, "rgba(75,145,195,0.55)") + labR(-17, -650, 34, 330, 0, "#eaf3f7");
  if (hot) for (let i = 0; i < 12; i++) {
    const u = (now / 4600 + i / 12) % 1, side = i % 2 ? 1 : -1;
    if (u < 0.55) { const p = u / 0.55, y = -200 - 300 * p, w = y > -300 ? 46 * (1 - (-200 - y) / 130) : 7; s += c16dot(Math.sin(i * 2.4 + p * 7) * w, y, 7, "#fff", 0.95) + c16dot(Math.sin(i * 2.4 + p * 7) * w, y, 4, LAB.or2); }
    else { const p = (u - 0.55) / 0.45, y = -500 + 306 * p * p; s += labP("M" + side * 10 + " " + c16f(y - 10) + " q6 9 0 14 q-6 -5 0 -14Z", LAB.or, LAB.or, 4); }
  }
  s += labP("M-17 -650 V-320 M17 -650 V-320", null, LAB.line, 5) + labR(-46, -610, 92, 262, 20, "none", ' stroke="' + LAB.line + '" stroke-width="5"') + c16line(-34, -580, -34, -390, "#fff", 6, null, 0.75);
  s += labR(-26, -344, 52, 22, 5, LAB.or2);
  if (hoses) {
    const flow = ' stroke-dasharray="14 26" stroke-dashoffset="';
    const inn = "M46 -380 H92 Q150 -380 150 -340", out = "M46 -578 H92 Q150 -578 150 -540";
    s += labP("M46 -380 H96 C190 -380 150 -240 232 -240 H" + hoses, null, LAB.bl2, 20) + labP("M" + hoses + " -240 H232 C150 -240 190 -380 96 -380 H46", null, LAB.bl, 5, flow + c16f(-now / 22 % 40) + '"');
    s += labP("M46 -578 H" + hoses, null, LAB.bl2, 20) + labP("M46 -578 H" + hoses, null, LAB.bl, 5, flow + c16f(-now / 22 % 40) + '"');
  }
  return s;
}
/* filtration sous vide : entonnoir Büchner sur fiole */
function labFilter(now, on) {
  const p = on ? (now / 900) % 1 : 0.4;
  return labShadow(110) + labP("M-98 -26 L-30 -190 V-224 H30 V-190 L98 -26 Q104 0 80 0 H-80 Q-104 0 -98 -26Z", LAB.glass) + labP("M-82 -62 Q0 -54 82 -62 L98 -26 Q104 0 80 0 H-80 Q-104 0 -98 -26Z", LAB.bl2) + labP("M-98 -26 L-30 -190 V-224 H30 V-190 L98 -26 Q104 0 80 0 H-80 Q-104 0 -98 -26Z", null, LAB.line, 5) +
    labP("M34 -186 H70", null, LAB.line, 16) + labP("M66 -186 C130 -186 120 -80 170 -60", null, LAB.metal2, 15) +
    c16dot(0, -176 + 110 * p * p, 6, LAB.bl) + labR(-20, -240, 40, 30, 4, LAB.or) + labP("M-10 -262 V-200 M10 -262 V-200", null, LAB.line, 4) + labP("M-84 -360 H84 V-300 L24 -258 H-24 L-84 -300Z", "#fff", LAB.line, 5) + labP("M-76 -318 H76", null, LAB.metal, 5) + labP("M-74 -322 Q-40 -366 0 -358 Q44 -368 74 -322Z", LAB.or);
}
/* cuve de chromatographie : le produit et la référence montent ensemble */
function labTlc(now, on) {
  const p = on ? Math.min(1, (now / 1000 % 6) / 4) : 0.75, y = (r) => -66 - 190 * r * p;
  let s = labShadow(112) + labP("M-96 -44 H96 V-20 Q96 -4 80 -4 H-80 Q-96 -4 -96 -20Z", LAB.bl2) + labR(-62, -300, 124, 280, 4, "#fff") + labR(-62, c16f(-44 - 220 * p), 124, 24 + 220 * p, 0, "rgba(165,205,230,0.45)") + c16line(-54, -66, 54, -66, LAB.soft, 2.5);
  s += [[-28, 0.72], [28, 0.72]].map((q) => '<ellipse cx="' + q[0] + '" cy="' + c16f(y(q[1])) + '" rx="13" ry="10" fill="' + LAB.or + '"/>').join("");
  s += labP("M-100 -330 V-24 Q-100 0 -78 0 H78 Q100 0 100 -24 V-330", LAB.glass, LAB.line, 5) + labR(-110, -346, 220, 18, 7, LAB.metal) + c16line(-84, -300, -84, -60, "#fff", 6, null, 0.8);
  return s + labT(-28, -20, "P", { size: 22, anchor: "middle", weight: 700 }) + labT(28, -20, "R", { size: 22, anchor: "middle", weight: 700 });
}

/* ------------------------------------------------------------------ */
/* 1a. Les 4 étapes d'une synthèse sur une même paillasse              */
/* ------------------------------------------------------------------ */
function initCh16Steps(cfg) {
  const svg = c16$(cfg.svgId), readout = c16$(cfg.readoutId), lab = c16$(cfg.stepId);
  if (!svg) return;
  const N = ["Prélèvement", "Transformation", "Isolement", "Analyse"], XC = [232, 690, 1130, 1550], YB = 590;
  let k = 0;
  const op = [1, 0.4, 0.4, 0.4];
  const prev = c16btn(cfg.prevId, () => go(k - 1)), next = c16btn(cfg.nextId, () => go(k + 1));
  function go(n) { k = Math.max(0, Math.min(3, n)); sync(); }
  svg.style.cursor = "pointer";
  svg.addEventListener("click", (e) => { const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 1780; let b = 0; XC.forEach((c, i) => { if (Math.abs(c - x) < Math.abs(XC[b] - x)) b = i; }); go(b); });
  function frame(now) {
    op.forEach((o, i) => { op[i] += ((i === k ? 1 : 0.38) - o) * 0.14; });
    const u = k === 0 ? Math.min(1, (now / 1000 % 5) / 3.4) : 0.8;
    let s = labRoom(YB, 740);
    s += labG(XC[0] - 98, YB, 0.86, labJar("solide"), op[0]) + labG(XC[0] + 82, YB + 10, 0.86, labBalance(c16nb(5 * u, 2) + " g") + labG(0, -106, 1, labDish(LAB.or, u)), op[0]);
    s += labG(XC[1] + 34, YB + 6, 0.83, labReflux(0, k === 1, now, 0), op[1]);
    s += labG(XC[2] - 20, YB + 6, 1.12, labFilter(now, k === 2), op[2]);
    s += labG(XC[3], YB + 6, 1.12, labTlc(now, k === 3), op[3]);
    N.forEach((t, i) => {
      const on = i === k, w = 330;
      s += labR(XC[i] - w / 2, 654, w, 62, 31, on ? LAB.paper : "rgba(255,247,236,0.32)") + c16dot(XC[i] - w / 2 + 33, 685, 22, on ? LAB.ink : LAB.edge) + labT(XC[i] - w / 2 + 33, 695, i + 1, { size: 28, anchor: "middle", fill: "#fff", weight: 700 }) + labT(XC[i] - w / 2 + 70, 696, t, { size: 31, weight: 700 });
      if (i < 3) s += c16arrow(XC[i] + w / 2 + 12, 685, XC[i + 1] - w / 2 - 12, 685, LAB.paper, 6, 20);
    });
    svg.innerHTML = s;
  }
  function sync() {
    if (lab) lab.textContent = "Étape " + (k + 1) + " / 4";
    if (prev) prev.disabled = k === 0;
    if (next) next.disabled = k === 3;
    if (!readout) return;
    const T = [["Étape 1 : le prélèvement des réactifs", "On cherche les pictogrammes de danger, puis on mesure la masse ou le volume de chaque réactif."],
      ["Étape 2 : la transformation chimique", "Le produit se forme. On chauffe souvent à reflux pour accélérer la réaction sans perdre de matière."],
      ["Étape 3 : l'isolement", "On sépare le produit brut du milieu réactionnel : filtration pour un solide (ici, un entonnoir Büchner), extraction à l'ampoule à décanter pour un liquide."],
      ["Étape 4 : l'analyse", "On identifie le produit et on contrôle sa pureté. Ici, une chromatographie : le produit P monte à la même hauteur que la référence R."]][k];
    readout.innerHTML = c16readout(T[0], T[1]);
  }
  sync();
  c16loop(svg, frame);
}

/* ------------------------------------------------------------------ */
/* 1b. Prélever un réactif selon sa forme                               */
/* ------------------------------------------------------------------ */
function initCh16Sample(cfg) {
  const svg = c16$(cfg.svgId), readout = c16$(cfg.readoutId);
  if (!svg) return;
  let k = 0, start = null;
  const YB = 640;
  function frame(now) {
    if (start === null) start = now;
    const u = Math.min(1, ((now - start) / 1000) % 5.5 / 3.6);
    let s = labRoom(YB, 760);
    if (k === 0) {
      s += labG(210, YB, 1.35, labJar("solide"));
      s += labG(730, YB + 12, 1.45, labBalance(c16nb(5 * u, 2) + " g") + labG(0, -106, 1, labDish(LAB.or, u)));
      if (u < 1) for (let i = 0; i < 14; i++) { const p = (now / 620 + i * 0.37) % 1; s += c16dot(716 + (i * 11) % 34 - 6, 262 + p * p * (120 - 70 * u + 40), 5, LAB.or); }
      s += '<g transform="rotate(' + (u < 1 ? c16f(3 * Math.sin(now / 70)) : 0) + ' 960 150)">' + labP("M768 238 L1000 132", null, LAB.metal2, 16) + labP("M768 236 L1000 130", null, "#d5e2e8", 5) + labP("M690 262 Q704 224 782 226 Q790 236 780 248 Q730 280 690 262Z", LAB.metal) + (u < 1 ? labP("M700 254 Q722 226 772 230 Q764 250 700 254Z", LAB.or) : "") + "</g>";
      s += labT(1010, 112, "spatule", { size: 32, anchor: "end" }) + labT(912, 440, "coupelle", { size: 32 });
    } else if (k === 1) {
      s += labG(170, YB, 1.3, labBottle(LAB.or2, "liquide"));
      s += labG(478, YB + 8, 1.12, labShadow(80) + labCylinder(LAB.or, 0.8 * u)) + labT(478, 150, c16nb(20 * u) + " mL", { size: 44, anchor: "middle", hand: 1 });
      s += labT(660, 420, "ou", { size: 60, anchor: "middle", hand: 1, fill: LAB.red });
      s += labG(900, YB + 12, 1.18, labBalance(c16nb(16 * u, 1) + " g") + labG(0, -106, 1, labBeaker(LAB.or, 0.62 * u)));
    } else {
      s += labG(190, YB, 1.3, labBottle(LAB.bl2, "solution"));
      s += labG(700, YB + 8, 1.35, labShadow(110) + labBeaker(LAB.bl, 0.62 - 0.1 * u, 1));
      s += labG(700, YB - 34, 0.98, labPipette(LAB.bl, u, cfg.svgId + "Pi"));
      s += c16line(728, 214, 800, 214, LAB.red, 3) + labT(812, 225, "trait de jauge", { size: 32, fill: LAB.red }) + labT(766, 70, "poire à pipeter", { size: 32 }) + labT(752, 372, "pipette jaugée", { size: 32 });
    }
    const D = [["Réactif solide", "On pèse", "une masse m", "m = n × M"], ["Réactif liquide", "On mesure ou on pèse", "volume V ou masse m", "V = m / ρ"], ["Réactif en solution", "On mesure", "un volume de solution", "V = n / C"]][k];
    if (cfg.niveau === "2nde") D[3] = ["m = N × m(entité)", "m = ρ × V", "m = t × V"][k];
    s += labCard(1200, 60, 520, 440, D[0]) + labT(1234, 200, D[1], { size: 32, fill: LAB.soft }) + labT(1234, 246, D[2], { size: 36, weight: 700 }) + c16line(1234, 292, 1686, 292, LAB.paper2, 4) + labT(1234, 346, cfg.niveau === "2nde" ? "Relation déjà vue" : "Lien avec la quantité de matière", { size: 28, fill: LAB.soft }) + labT(1460, 436, D[3], { size: cfg.niveau === "2nde" && k === 0 ? 48 : 60, anchor: "middle", hand: 1, fill: "#b4500f" });
    svg.innerHTML = s;
  }
  function text() {
    if (!readout) return;
    const T = [["Solide : on pèse une masse", "On remet d'abord la balance à zéro avec la coupelle vide, puis on ajoute le solide avec la spatule."],
      ["Liquide : on mesure un volume ou on pèse une masse", "La masse volumique ρ permet de passer de la masse au volume."],
      ["Soluté : on mesure un volume de solution", "Le réactif est déjà dissous : on prélève la solution qui le contient. " + (cfg.niveau === "2nde" ? "Sa concentration en masse t donne la masse de réactif prélevée." : "Sa concentration C donne la quantité de matière prélevée.")]][k];
    readout.innerHTML = c16readout(T[0], "Avant tout, on lit l'étiquette : pictogrammes et consignes de sécurité. " + T[1]);
  }
  c16modes(cfg.modeIds, (i) => { k = i; start = null; text(); });
  text();
  c16loop(svg, frame);
}

/* ------------------------------------------------------------------ */
/* 1c. Le montage de chauffage à reflux                                */
/* ------------------------------------------------------------------ */
function initCh16Reflux(cfg) {
  const svg = c16$(cfg.svgId), readout = c16$(cfg.readoutId);
  if (!svg) return;
  let k = 0, d = 0, last = null;
  const X = 470, YB = 730;
  function frame(now) {
    const dt = last === null ? 0 : Math.min(0.05, (now - last) / 1000);
    last = now;
    d += ((k === 2 ? 62 : 0) - d) * Math.min(1, dt * 4);
    const hot = k === 1;
    let s = labRoom(YB, 860) + labG(X, YB + 8, 1.02, labShadow(240) + labReflux(d, hot, now, 440));
    const L = (x, y, tx, t, col) => c16line(x, y, tx - 14, y, col || LAB.ink, 3) + c16dot(x, y, 6, col || LAB.ink) + labT(tx, y + 11, t, { size: 32, fill: col || LAB.ink });
    const y = (v) => YB + 8 + v * 1.02;
    s += labT(X + 468, y(-566), "sortie d'eau", { size: 32, fill: "#2b6a98" }) + labT(X + 468, y(-228), "arrivée d'eau froide", { size: 32, fill: "#2b6a98" });
    if (hot) s += L(X + 8, y(-450), X + 230, "vapeurs qui se liquéfient") + L(X + 60, y(-182), X + 230, "milieu réactionnel chauffé", LAB.red);
    else s += L(X + 32, y(-480), X + 230, "réfrigérant à eau") + L(X + 60, y(-182), X + 230, "milieu réactionnel");
    if (!hot) s += L(X - 78, y(-262), X - 300, "", LAB.ink).replace(/<text.*?<\/text>/, "") + labT(X - 322, y(-262) + 11, "ballon", { size: 32, anchor: "end" });
    s += (k === 2 ? L(X + 104, y(-84), X + 230, "chauffe-ballon") : c16line(X + 104, y(-138), X + 150, y(-122), LAB.ink, 3) + L(X + 104, y(-138), X + 104, "").replace(/<(line|text)[^]*?(\/>|<\/text>)/g, "") + c16line(X + 150, y(-122), X + 216, y(-122), LAB.ink, 3) + labT(X + 230, y(-122) + 11, "chauffe-ballon", { size: 32 })) + (k === 2 ? c16arrow(X + 172, y(-64), X + 172, y(2), LAB.red, 9, 28) : L(X + 60, y(-62), X + 230, "support élévateur"));
    if (k === 2) s += labT(X + 200, y(-20), "on descend le support", { size: 32, fill: LAB.red });
    const D = [["Le montage", ["Le support élévateur est", "en position haute."], ["On peut ainsi éloigner", "vite la source de chaleur."]], ["Pendant le chauffage", ["Les vapeurs montent,", "se liquéfient sur les parois", "froides, puis retombent."], ["Aucune perte de matière."]], ["À la fin", ["On arrête de chauffer et", "on laisse refroidir, l'eau", "coule toujours."], ["Un produit solide", "précipite alors mieux."]]][k];
    s += labCard(1262, 60, 480, 440, D[0]);
    D[1].forEach((t, i) => { s += labT(1294, 200 + i * 46, t, { size: 33 }); });
    s += c16line(1294, 334, 1708, 334, LAB.paper2, 4);
    D[2].forEach((t, i) => { s += labT(1294, 398 + i * 46, t, { size: 33, weight: 700, fill: "#b4500f" }); });
    svg.innerHTML = s;
  }
  function text() {
    if (!readout) return;
    const T = [["Chauffer sans perdre de matière", "L'eau froide entre par le bas du réfrigérant et ressort par le haut. Le haut du réfrigérant reste ouvert à l'air."],
      ["Le reflux : ce qui s'évapore revient dans le ballon", "Une température plus élevée accélère en général la réaction et aide les réactifs solides à se dissoudre."],
      ["Le milieu réactionnel est refroidi", "On abaisse le support élévateur avec le chauffe-ballon, puis on attend avant de démonter."]][k];
    readout.innerHTML = c16readout(T[0], T[1]);
  }
  c16modes(cfg.modeIds, (i) => { k = i; text(); });
  text();
  c16loop(svg, frame);
}

/* ------------------------------------------------------------------ */
/* 2. Le rendement : quantité obtenue, quantité maximale attendue       */
/* ------------------------------------------------------------------ */
function initCh16Yield(cfg) {
  const svg = c16$(cfg.svgId), readout = c16$(cfg.readoutId);
  if (!svg) return;
  const V = { P: 0.65, M: 1 }, LIM = { P: [0, 1, 0.05], M: [0.1, 1, 0.05] }, YB = 640, tw = {};
  let p = 0.65, m = 1;
  function draw() {
    const eta = p / m, K = 320 * 1.12, y = (v) => YB + 8 - 34 * 1.12 - K * v;
    let s = labRoom(YB, 760);
    s += labG(330, YB + 8, 1.12, labShadow(80) + labCylinder(LAB.bl, m)) + labG(760, YB + 8, 1.12, labShadow(80) + labCylinder(LAB.or, p));
    s += c16line(384, y(m), 816, y(m), LAB.red, 5, "16 14");
    if (m - p > 0.04) s += c16arrow(870, y(p), 870, y(m) + 2, LAB.red, 6, 22) + labT(892, (y(p) + y(m)) / 2 + 11, "manque", { size: 32, fill: LAB.red });
    s += labT(330, 114, c16nb(m, 2) + " mol", { size: 50, anchor: "middle", hand: 1 }) + labT(760, 114, c16nb(p, 2) + " mol", { size: 50, anchor: "middle", hand: 1 });
    s += labT(330, 728, "maximum attendu", { size: 34, anchor: "middle", weight: 700 }) + labT(760, 728, "réellement obtenu", { size: 34, anchor: "middle", weight: 700 });
    s += labCard(1200, 60, 520, 440, "Rendement") + labT(1460, 214, "η = " + c16nb(p, 2) + " / " + c16nb(m, 2), { size: 46, anchor: "middle", hand: 1 }) + labT(1460, 368, c16nb(eta * 100) + " %", { size: 130, anchor: "middle", hand: 1, fill: "#b4500f" });
    s += labR(1240, 420, 440, 30, 15, LAB.paper2) + labR(1240, 420, Math.max(30, 440 * eta), 30, 15, LAB.or);
    svg.innerHTML = s;
  }
  function text() {
    if (!readout) return;
    const e = Math.round(V.P / V.M * 100);
    readout.innerHTML = c16readout(e >= 100 ? "Rendement maximal : tout le produit attendu est obtenu" : "On obtient " + e + " % du produit attendu", "Le rendement baisse si la transformation n'est pas totale ou si du produit est perdu pendant les manipulations (filtration, transvasement, purification).");
  }
  const fmt = (v) => c16nb(v, 2);
  function show() { [["P", V.P], ["M", V.M]].forEach((q) => { const v = c16$(cfg.steppers[q[0]][2]); if (v) v.textContent = fmt(q[1]); }); }
  c16steppers(cfg.steppers, V, LIM, { P: fmt, M: fmt }, (key) => {
    if (V.P > V.M) { if (key === "P") V.P = V.M; else V.P = V.M; show(); }
    const p0 = p, m0 = m;
    c16tween(tw, 450, (e) => { p = p0 + (V.P - p0) * e; m = m0 + (V.M - m0) * e; draw(); });
    text();
  });
  draw();
  text();
}
