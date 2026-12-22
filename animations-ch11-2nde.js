/* Animations du chapitre 11 (2nde) : la quantité de matière.
   Masse d'une entité (initEntityMass), nombre d'entités (initSampleCount), la mole par paquets (initPaquets). */

/* ================== Chapitre 11 — 2nde ================== */
var C11 = {
  chalk: "#f2ede1", dim: "#c9c2b0", yellow: "#e8c468", teal: "#6bbfab", coral: "#d97a63",
  line: "rgba(242,237,225,0.28)", faint: "rgba(242,237,225,0.12)",
  font: "'Space Grotesk',sans-serif", hand: "LMRoman,Georgia,serif"
};
var C11_MNUC = 1.67e-27;
var C11_ATOMS = {
  H: { A: 1, r: 5, fill: "#f2ede1", ink: "#16261f" },
  C: { A: 12, r: 8, fill: "#5d6b64", ink: "#f2ede1" },
  N: { A: 14, r: 8, fill: "#6bbfab", ink: "#16261f" },
  O: { A: 16, r: 8.5, fill: "#d97a63", ink: "#16261f" },
  Fe: { A: 56, r: 9.5, fill: "#b08a5a", ink: "#16261f" }
};
function c11N(v) { return Math.round(v * 100) / 100; }
function c11El(id) { return id ? document.getElementById(id) : null; }
function c11Listen(el, type, fn) {
  if (!el) return;
  el.__c11H = el.__c11H || {};
  if (el.__c11H[type]) el.removeEventListener(type, el.__c11H[type]);
  el.__c11H[type] = fn;
  el.addEventListener(type, fn);
}
function c11Text(x, y, txt, color, size, anchor, hand, weight) {
  return '<text transform="translate(' + c11N(x) + " " + c11N(y) + ') scale(0.25)" font-size="' + c11N(size * 4) + '" fill="' + color
    + '" font-family="' + (hand ? C11.hand : C11.font) + '" text-anchor="' + (anchor || "start") + '"' + (weight ? ' font-weight="' + weight + '"' : "") + ">" + txt + "</text>";
}
var C11_SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
/* 3,01 × 10⁻²⁶ (d décimales sur la mantisse) */
function c11Sci(v, d) {
  if (d === undefined) d = 2;
  var e = Math.floor(Math.log10(Math.abs(v)));
  var m = v / Math.pow(10, e);
  if (Number(m.toFixed(d)) >= 10) { m /= 10; e += 1; }
  var ms = m.toFixed(d).replace(".", ",");
  if (e === 0) return ms;
  return ms + " × 10" + String(e).split("").map(function (c) { return C11_SUP[c] || c; }).join("");
}
function c11Fr(v, d) { return Number(v).toFixed(d).replace(".", ","); }
function c11Strong(t, c) { return '<strong style="color:' + (c || C11.yellow) + '">' + t + "</strong>"; }
function c11Toggle(btns, idx) {
  btns.forEach(function (b, i) {
    if (!b) return;
    var on = i === idx;
    b.setAttribute("aria-pressed", on ? "true" : "false");
    b.classList.toggle("active-hist", on);
    if (b.classList.contains("toggle-btn")) return;
    b.style.borderStyle = on ? "solid" : "dashed";
    b.style.borderColor = on ? C11.yellow : "rgba(242,237,225,0.22)";
    b.style.color = on ? C11.yellow : C11.dim;
  });
}
function ch11Loop(svg, fn) {
  if (svg.__c11Loop) svg.__c11Loop.stop = true;
  var L = { stop: false, t0: performance.now() };
  svg.__c11Loop = L;
  fn(0);
  function tick(now) {
    if (L.stop || !svg.isConnected) return;
    if (svg.getBoundingClientRect().width > 0) fn((now - L.t0) / 1000);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  return L;
}
function c11Ease(x) { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3); }
function c11AtomMass(s) { return C11_ATOMS[s].A * C11_MNUC; }
function c11AtomSvg(s, x, y, k, op) {
  var a = C11_ATOMS[s];
  return '<g opacity="' + c11N(op) + '"><circle cx="' + c11N(x) + '" cy="' + c11N(y) + '" r="' + c11N(a.r * k) + '" fill="' + a.fill + '" stroke="#16261f" stroke-width="0.6"/>'
    + (k > 0.5 ? c11Text(x, y + 2.2 * k, s, a.ink, 6 * k, "middle", true, 700) : "") + "</g>";
}

/* ---------- 1. Masse d'une entité : chaque atome ajoute sa masse ---------- */
var C11_MOLECULES = [
  { key: "H2O", label: "H₂O", name: "molécule d'eau", atoms: [["O", 0, 0], ["H", -14, 10], ["H", 14, 10]], count: [["H", 2], ["O", 1]] },
  { key: "CO2", label: "CO₂", name: "molécule de dioxyde de carbone", atoms: [["C", 0, 0], ["O", -18, 0], ["O", 18, 0]], count: [["C", 1], ["O", 2]] },
  { key: "CH4", label: "CH₄", name: "molécule de méthane", atoms: [["C", 0, 0], ["H", 0, -14], ["H", 14, 0], ["H", 0, 14], ["H", -14, 0]], count: [["C", 1], ["H", 4]] },
  { key: "O2", label: "O₂", name: "molécule de dioxygène", atoms: [["O", -9, 0], ["O", 9, 0]], count: [["O", 2]] }
];
function c11MolMass(mol) { return mol.count.reduce(function (s, c) { return s + c[1] * Number(c11AtomMass(c[0]).toPrecision(3)); }, 0); }

function initEntityMass(cfg) {
  var svg = c11El(cfg.svgId), readout = c11El(cfg.readoutId);
  if (!svg) return;
  svg.setAttribute("viewBox", "0 0 240 130");
  var btns = (cfg.buttonIds || []).map(c11El);
  var cur = 0, loop = null;
  var BX0 = 104, BX1 = 230, BY = 62, BH = 16, UMAX = 8, k = (BX1 - BX0) / UMAX;
  var STEP = 0.55, GROW = 0.45, T0 = 0.25;
  function draw(t) {
    var mol = C11_MOLECULES[cur], s = "";
    var cx = 50, cy = 60;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="40" fill="rgba(0,0,0,0.25)" stroke="' + C11.faint + '" stroke-width="1"/>';
    var bonds = "";
    mol.atoms.forEach(function (a, i) {
      if (i === 0) return;
      var op = c11Ease((t - T0 - i * STEP) / 0.3);
      var c0 = mol.atoms[mol.key === "O2" ? 0 : 0];
      bonds += '<line x1="' + (cx + c0[1] * 1.3) + '" y1="' + (cy + c0[2] * 1.3) + '" x2="' + (cx + a[1] * 1.3) + '" y2="' + (cy + a[2] * 1.3) + '" stroke="' + C11.dim + '" stroke-width="2" opacity="' + c11N(op) + '"/>';
    });
    s += bonds;
    mol.atoms.forEach(function (a, i) {
      var p = c11Ease((t - T0 - i * STEP) / 0.3);
      var drop = (1 - p) * -14;
      s += c11AtomSvg(a[0], cx + a[1] * 1.3, cy + a[2] * 1.3 + drop, 1.3, p);
    });
    s += c11Text(cx, 116, mol.label, C11.chalk, 13, "middle", true, 700);
    // barre graduée
    s += '<rect x="' + BX0 + '" y="' + BY + '" width="' + (BX1 - BX0) + '" height="' + BH + '" fill="rgba(0,0,0,0.3)" stroke="' + C11.line + '" stroke-width="0.8"/>';
    var left = BX0, total = 0;
    mol.atoms.forEach(function (a, i) {
      var m = Number(c11AtomMass(a[0]).toPrecision(3));
      var g = c11Ease((t - T0 - i * STEP - 0.15) / GROW);
      var w = (m / 1e-26) * k * g;
      if (w > 0.05) s += '<rect x="' + c11N(left) + '" y="' + BY + '" width="' + c11N(w) + '" height="' + BH + '" fill="' + C11_ATOMS[a[0]].fill + '" stroke="#16261f" stroke-width="0.5"/>';
      left += w; total += m * g;
    });
    for (var v = 0; v <= UMAX; v += 2) {
      var x = BX0 + v * k;
      s += '<line x1="' + c11N(x) + '" y1="' + (BY + BH) + '" x2="' + c11N(x) + '" y2="' + (BY + BH + 4) + '" stroke="' + C11.dim + '" stroke-width="0.8"/>';
      s += c11Text(x, BY + BH + 12, String(v), C11.dim, 6.5, "middle", true);
    }
    s += c11Text(BX1, BY + BH + 23, "masse (× 10⁻²⁶ kg)", C11.dim, 6, "end");
    var done = t > T0 + (mol.atoms.length - 1) * STEP + GROW + 0.2;
    s += '<line x1="' + c11N(left) + '" y1="' + (BY - 6) + '" x2="' + c11N(left) + '" y2="' + (BY + BH + 1) + '" stroke="' + C11.yellow + '" stroke-width="1.2"/>';
    var lx = Math.max(BX0 + 40, Math.min(BX1 - 40, left));
    s += c11Text(lx, BY - 11, "m = " + c11Sci(Math.max(total, 1e-30), 2) + " kg", C11.yellow, done ? 10 : 8.5, "middle", true, 700);
    // légende des atomes
    var ly = 12, lx0 = BX0;
    mol.count.forEach(function (c) {
      s += c11AtomSvg(c[0], lx0 + 6, ly, 0.75, 1);
      s += c11Text(lx0 + 15, ly + 2.3, "m(" + c[0] + ") = " + c11Sci(c11AtomMass(c[0]), 2) + " kg", C11.dim, 6.5, "start");
      ly += 13;
    });
    svg.innerHTML = s;
  }
  function select(i) {
    cur = i;
    c11Toggle(btns, i);
    var mol = C11_MOLECULES[i];
    var lit = mol.count.map(function (c) { return (c[1] > 1 ? c[1] + " × " : "") + "<em>m</em>(" + c[0] + ")"; }).join(" + ");
    var num = mol.count.map(function (c) { return (c[1] > 1 ? c[1] + " × " : "") + c11Sci(c11AtomMass(c[0]), 2); }).join(" + ");
    if (readout) readout.innerHTML = "<div>" + mol.label + " : " + mol.name + "</div>"
      + "<div><em>m</em>(" + mol.label + ") = " + lit + "</div>"
      + "<div><em>m</em>(" + mol.label + ") = " + num + "</div>"
      + "<div><em>m</em>(" + mol.label + ") = " + c11Strong(c11Sci(c11MolMass(mol), 2) + " kg") + "</div>";
    if (loop) loop.t0 = performance.now(); else loop = ch11Loop(svg, draw);
  }
  btns.forEach(function (b, i) { c11Listen(b, "click", function () { select(i); }); });
  select(0);
}

/* ---------- 2. Nombre d'entités dans un échantillon ---------- */
var C11_SAMPLES = [
  { key: "eau", label: "Eau", formula: "H₂O", entity: "molécules d'eau", atoms: [["O", 0, 0], ["H", -6, 4], ["H", 6, 4]], m: 3.00e-26, heap: "rgba(120,180,230,0.55)" },
  { key: "carbone", label: "Carbone", formula: "C", entity: "atomes de carbone", atoms: [["C", 0, 0]], m: 2.00e-26, heap: "#3d4743" },
  { key: "fer", label: "Fer", formula: "Fe", entity: "atomes de fer", atoms: [["Fe", 0, 0]], m: 9.35e-26, heap: "#8a7356" }
];
function initSampleCount(cfg) {
  var svg = c11El(cfg.svgId), readout = c11El(cfg.readoutId), range = c11El(cfg.rangeId), out = c11El(cfg.outId);
  if (!svg) return;
  svg.setAttribute("viewBox", "0 0 240 130");
  var btns = (cfg.buttonIds || []).map(c11El);
  if (range) { range.min = "1"; range.max = "100"; range.step = "1"; if (!range.value || Number(range.value) < 1) range.value = "18"; }
  var cur = 0, shown = 18, loop = null, last = 0;
  var dots = [];
  for (var i = 0; i < 26; i++) dots.push({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, a: Math.random() * 6.28, sp: 0.4 + Math.random() * 0.6, r: Math.random() * 360 });
  function draw(t) {
    var sp = C11_SAMPLES[cur], m = Number(range ? range.value : 18);
    var dt = Math.min(0.05, t - last); last = t;
    shown += (m - shown) * Math.min(1, dt * 8);
    var s = "";
    // balance
    var bx = 48, by = 100;
    s += '<rect x="' + (bx - 34) + '" y="' + by + '" width="68" height="18" rx="3" fill="#2a3a33" stroke="' + C11.line + '" stroke-width="0.8"/>';
    s += '<rect x="' + (bx - 22) + '" y="' + (by + 4) + '" width="44" height="10" rx="1.5" fill="#0d1512"/>';
    s += c11Text(bx, by + 12, c11Fr(shown, 0) + " g", C11.yellow, 8, "middle", true, 700);
    s += '<rect x="' + (bx - 30) + '" y="' + (by - 3) + '" width="60" height="3" rx="1" fill="' + C11.dim + '"/>';
    var hr = 6 + 20 * Math.cbrt(shown / 100);
    s += '<path d="M' + c11N(bx - hr * 1.3) + " " + (by - 3) + " Q" + bx + " " + c11N(by - 3 - hr * 1.6) + " " + c11N(bx + hr * 1.3) + " " + (by - 3) + ' Z" fill="' + sp.heap + '" stroke="' + C11.line + '" stroke-width="0.6"/>';
    s += c11Text(bx, by + 28, "échantillon : " + sp.label.toLowerCase(), C11.dim, 6.5, "middle");
    // loupe
    var lx = 150, ly = 58, R = 40;
    var hx = bx + 4, hy = by - 3 - hr * 0.6;
    s += '<line x1="' + c11N(hx) + '" y1="' + c11N(hy) + '" x2="' + c11N(lx - R * 0.86) + '" y2="' + c11N(ly + R * 0.5) + '" stroke="' + C11.faint + '" stroke-width="1" stroke-dasharray="2 2"/>';
    s += '<line x1="' + c11N(hx) + '" y1="' + c11N(hy) + '" x2="' + c11N(lx - R * 0.3) + '" y2="' + c11N(ly - R * 0.95) + '" stroke="' + C11.faint + '" stroke-width="1" stroke-dasharray="2 2"/>';
    s += '<defs><clipPath id="' + cfg.svgId + 'Clip"><circle cx="' + lx + '" cy="' + ly + '" r="' + R + '"/></clipPath></defs>';
    s += '<circle cx="' + lx + '" cy="' + ly + '" r="' + R + '" fill="rgba(0,0,0,0.35)"/>';
    s += '<g clip-path="url(#' + cfg.svgId + 'Clip)">';
    dots.forEach(function (d) {
      var x = lx + (d.x * 0.9 + 0.08 * Math.sin(t * d.sp + d.a)) * R;
      var y = ly + (d.y * 0.9 + 0.08 * Math.cos(t * d.sp * 1.3 + d.a)) * R;
      var ang = d.r + t * 20 * d.sp;
      s += '<g transform="translate(' + c11N(x) + " " + c11N(y) + ") rotate(" + c11N(ang) + ')">';
      sp.atoms.forEach(function (a) { s += c11AtomSvg(a[0], a[1], a[2], 0.5, 1); });
      s += "</g>";
    });
    s += "</g>";
    s += '<circle cx="' + lx + '" cy="' + ly + '" r="' + R + '" fill="none" stroke="' + C11.dim + '" stroke-width="2"/>';
    s += '<line x1="' + c11N(lx + R * 0.72) + '" y1="' + c11N(ly + R * 0.72) + '" x2="' + c11N(lx + R * 1.05) + '" y2="' + c11N(ly + R * 1.05) + '" stroke="' + C11.dim + '" stroke-width="4" stroke-linecap="round"/>';
    s += c11Text(lx, ly + R + 14, "1 entité : " + c11Sci(sp.m, 2) + " kg", C11.dim, 6.5, "middle");
    var N = (shown * 1e-3) / sp.m;
    s += c11Text(232, 16, "N ≈ " + c11Sci(N, 2), C11.yellow, 10, "end", true, 700);
    svg.innerHTML = s;
  }
  function update() {
    var sp = C11_SAMPLES[cur], m = Number(range ? range.value : 18);
    var mk = m * 1e-3, N = mk / Number(sp.m.toPrecision(3));
    var N3 = Number(N.toPrecision(3)), n = N3 / 6.02e23;
    if (out) out.textContent = m + " g";
    if (readout) readout.innerHTML =
      "<div><em>m</em><sub>échantillon</sub> = " + m + " g = " + c11Sci(mk, 2) + " kg</div>"
      + "<div><em>m</em>(" + sp.formula + ") = " + c11Sci(sp.m, 2) + " kg</div>"
      + "<div><em>N</em> = " + c11Sci(mk, 2) + " / " + c11Sci(sp.m, 2) + " = " + c11Strong(c11Sci(N3, 2)) + " " + sp.entity + "</div>"
      + (cfg.showMole ? "<div><em>n</em> = <em>N</em> / <em>N</em><sub>A</sub> = " + c11Strong((n >= 0.1 ? c11Fr(n, 3 - Math.floor(Math.log10(n)) - 1) : c11Sci(n, 2)) + " mol") + "</div>" : "");
  }
  function select(i) { cur = i; c11Toggle(btns, i); update(); }
  btns.forEach(function (b, i) { c11Listen(b, "click", function () { select(i); }); });
  if (range) c11Listen(range, "input", update);
  select(0);
  if (range) shown = Number(range.value);
  loop = ch11Loop(svg, draw);
}

/* ---------- 3. La mole, un paquet : du macroscopique au microscopique ----------
   1 mole = 602 paquets de 10²¹ entités ; chaque paquet s'ouvre ensuite en 1 000 paquets plus petits,
   7 fois de suite, jusqu'à une seule entité : 602 × 10²¹ = 6,02 × 10²³. Rien n'est symbolique :
   le dessin contient vraiment 10 × 10 × 6 + 2 = 602 cubes, puis 10 × 10 × 10 = 1 000 cubes. */
var C11_ESPECES = [
  { nom: "Eau", de: "d'eau", ent: "molécule", m: 3.00e-26, M: 18, a: 3.11e-10, f: ["#a9d3ee", "#6fa9d2", "#4f87b0"], atomes: [["H", -30, 22], ["H", 30, 22], ["O", 0, 0]] },
  { nom: "Carbone", de: "de carbone", ent: "atome", m: 2.00e-26, M: 12, a: 2.07e-10, f: ["#8b9791", "#67736d", "#4c5751"], atomes: [["C", 0, 0]] },
  { nom: "Fer", de: "de fer", ent: "atome", m: 9.35e-26, M: 56, a: 2.28e-10, f: ["#d9b98e", "#b08a5a", "#876841"], atomes: [["Fe", 0, 0]] }
];
var C11_NIV = [
  null, { P: 6.02e23, c: "tient dans la main" },
  { P: 1e21, c: "largeur d'un grain de riz", mots: "mille milliards de milliards" },
  { P: 1e18, c: "un grain de sable", mots: "un milliard de milliards" },
  { P: 1e15, c: "une cellule du corps", mots: "un million de milliards" },
  { P: 1e12, c: "une bactérie", mots: "mille milliards" },
  { P: 1e9, c: "un gros virus", mots: "un milliard" },
  { P: 1e6, c: "un petit virus", mots: "un million" },
  { P: 1e3, c: "largeur de l'ADN" },
  { P: 1, c: "" }
];
function c11Pow(P) { return P === 1 ? "1" : P === 1e3 ? "1 000" : P > 1e23 ? "6,02 × 10²³" : c11Sci(P, 0).replace(/^1 × /, ""); }
function c11Taille(L) { /* un seul chiffre significatif, préfixe adapté (un résultat comme 0,3 mm garde l'unité connue) */
  var u = L > 9e-3 ? [1e-2, "cm"] : L > 9e-5 ? [1e-3, "mm"] : L > 9e-8 ? [1e-6, "µm"] : [1e-9, "nm"];
  return String(Number((L / u[0]).toPrecision(1))).replace(".", ",") + " " + u[1];
}
function c11PqStyles() {
  if (document.getElementById("pqStyles")) return;
  var s = document.createElement("style"); s.id = "pqStyles";
  s.textContent = ".pq{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:14px 26px;align-items:center;font-family:'Space Grotesk',sans-serif;color:#f2ede1;font-size:15px;line-height:1.45}"
    + ".pq svg{width:100%;border-radius:12px;height:auto;display:block;touch-action:manipulation}"
    + ".pq-haut{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:.6em 1.4em;align-items:center}"
    + ".pq-haut label{display:flex;align-items:center;gap:.7em;color:#c9c2b0;flex:1;min-width:15em}.pq-haut input{flex:1;min-width:7em;accent-color:#e8c468}"
    + ".pq button{font:inherit;color:#c9c2b0;background:transparent;border:1.5px dashed rgba(242,237,225,.3);border-radius:.6em;padding:.4em .9em;cursor:pointer}"
    + ".pq button:hover:not(:disabled){color:#f2ede1;border-color:#f2ede1}.pq button:disabled{opacity:.35;cursor:default}"
    + ".pq button.on{border-style:solid;border-color:#e8c468;color:#e8c468}"
    + ".pq button.pq-go{background:#e8c468;border:1.5px solid #e8c468;color:#16261f;font-weight:700}.pq button.pq-go:hover:not(:disabled){color:#16261f;background:#f2d68a}"
    + ".pq-ech{list-style:none;margin:0;padding:0;position:relative}"
    + ".pq-ech li{display:grid;grid-template-columns:6.6em 4.2em 1fr;gap:.6em;align-items:baseline;padding:.2em .7em;border-left:3px solid rgba(242,237,225,.18);color:#c9c2b0;opacity:.62;transition:opacity .3s,background .3s}"
    + ".pq-ech li.vu{opacity:.85}.pq-ech li.ici{opacity:1;border-left-color:#e8c468;background:rgba(232,196,104,.13);border-radius:0 .5em .5em 0}"
    + ".pq-ech li b{font-family:LMRoman,Georgia,serif;font-size:1.12em;color:#e8c468;white-space:nowrap}.pq-ech li i{font-style:normal;color:#f2ede1;white-space:nowrap}"
    + ".pq-ech li.pq-tt{opacity:1;font-size:.86em;border-left-color:transparent;color:#6bbfab}"
    + ".pq-txt{grid-column:1/-1;min-height:4.6em;border:1.5px solid rgba(107,191,171,.4);background:rgba(107,191,171,.08);border-radius:.8em;padding:.6em 1em}"
    + ".pq-txt strong{color:#e8c468}.pq-bas{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:.6em}"
    + ".pq-puls{animation:pqp 1.4s ease-in-out infinite}@keyframes pqp{50%{opacity:.45}}"
    + ".pq.deck{font-size:27px;gap:16px 50px}.pq.deck .pq-haut input{height:30px}.pq.deck .pq-ech li{padding:.17em .7em}.pq.deck svg{max-height:560px}"
    + "@media(max-width:640px){.pq:not(.deck){grid-template-columns:minmax(0,1fr)}}@media(prefers-reduced-motion:reduce){.pq-puls{animation:none}}";
  document.head.appendChild(s);
}
function initPaquets(cfg) {
  var box = c11El(cfg.containerId); if (!box) return;
  c11PqStyles();
  var esp = 0, k = 20, niv = 0, occupe = false, auto = null;
  var CX = 230, CY = 196, U = 17, C30 = Math.cos(Math.PI / 6), DUREE = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 1100;
  box.innerHTML = '<div class="pq' + (cfg.deck ? " deck" : "") + '"><div class="pq-haut">' + C11_ESPECES.map(function (e) { return '<button type="button" data-e>' + e.nom + "</button>"; }).join("")
    + '<label><span></span><input type="range" min="1" max="20" step="1" value="20" aria-label="Masse de l\'échantillon"></label></div>'
    + '<svg viewBox="0 0 460 392" role="img" aria-label="Paquets d\'entités"></svg><ol class="pq-ech"></ol><div class="pq-txt" aria-live="polite"></div>'
    + '<div class="pq-bas"><button type="button" class="pq-go">Ouvrir un paquet 🔍</button><button type="button">⬆ Regrouper</button><button type="button">▶ Descendre jusqu\'au bout</button><button type="button">↺ Revenir à l\'échantillon</button></div></div>';
  var svg = box.querySelector("svg"), ech = box.querySelector(".pq-ech"), txt = box.querySelector(".pq-txt"), range = box.querySelector("input"), lab = box.querySelector("label"), lt = box.querySelector("label span");
  var be = [].slice.call(box.querySelectorAll("[data-e]")), bb = [].slice.call(box.querySelectorAll(".pq-bas button"));
  function pts(l) { return l.map(function (p) { return c11N(p[0]) + "," + c11N(p[1]); }).join(" "); }
  /* Pavé dont V = (x, y) est le sommet avant du dessus ; h = nombre de couches ; g = opacité du quadrillage */
  function pave(x, y, u, h, g, op) {
    var f = C11_ESPECES[esp].f, w = 10 * u * C30, s = '<g opacity="' + c11N(op === undefined ? 1 : op) + '">', d = "", i;
    var P = function (a, b, c) { return [x + (b - a) * u * C30, y - (a + b) * u / 2 + c * u]; };
    s += '<polygon points="' + pts([P(0, 0, 0), P(10, 0, 0), P(10, 10, 0), P(0, 10, 0)]) + '" fill="' + f[0] + '"/><polygon points="' + pts([P(0, 0, 0), P(10, 0, 0), P(10, 0, h), P(0, 0, h)]) + '" fill="' + f[1] + '"/><polygon points="' + pts([P(0, 0, 0), P(0, 10, 0), P(0, 10, h), P(0, 0, h)]) + '" fill="' + f[2] + '"/>';
    var L = function (p, q) { d += "M" + c11N(p[0]) + " " + c11N(p[1]) + "L" + c11N(q[0]) + " " + c11N(q[1]); };
    if (g > 0.01) {
      for (i = 0; i <= 10; i++) { L(P(i, 0, 0), P(i, 10, 0)); L(P(0, i, 0), P(10, i, 0)); L(P(i, 0, 0), P(i, 0, h)); L(P(0, i, 0), P(0, i, h)); }
      for (i = 0; i <= h; i++) { L(P(0, 0, i), P(10, 0, i)); L(P(0, 0, i), P(0, 10, i)); }
      s += '<path d="' + d + '" stroke="#16261f" stroke-width="' + c11N(Math.max(0.5, Math.min(2, u / 17))) + '" fill="none" opacity="' + c11N(g) + '"/>';
    }
    return s + "</g>";
  }
  function cube(x, y, u, f, cl) {
    var w = u * C30;
    return '<g' + (cl ? ' class="' + cl + '"' : "") + ' stroke="#16261f" stroke-width="' + c11N(Math.max(0.35, Math.min(1.2, u / 17))) + '" stroke-linejoin="round"><polygon points="' + pts([[x, y], [x - w, y - u / 2], [x, y - u], [x + w, y - u / 2]]) + '" fill="' + f[0] + '"/><polygon points="' + pts([[x, y], [x - w, y - u / 2], [x - w, y + u / 2], [x, y + u]]) + '" fill="' + f[1] + '"/><polygon points="' + pts([[x, y], [x + w, y - u / 2], [x + w, y + u / 2], [x, y + u]]) + '" fill="' + f[2] + '"/></g>';
  }
  /* Une mole : 6 couches de 100 + 2 = 602 petits paquets (une demi-mole : 3 couches + 1) */
  function mole(x, y, u, g, op, demi) {
    var s = '<g opacity="' + c11N(op === undefined ? 1 : op) + '">' + pave(x, y, u, demi ? 3 : 6, g), f = C11_ESPECES[esp].f;
    if (g > 0.3) (demi ? [9] : [9, 8]).forEach(function (b) { s += cube(x + (b - 9) * u * C30, y - (9 + b) * u / 2 - u, u, f); });
    return s + "</g>";
  }
  var OR = ["#ffe39a", "#e8c468", "#c79f3d"];
  function molec(op, z) {
    var e = C11_ESPECES[esp], s = '<g opacity="' + c11N(op) + '">';
    e.atomes.forEach(function (a) { s += c11AtomSvg(a[0], CX + a[1] * 1.9 * z, CY - 8 + a[2] * 1.9 * z, 6 * z, 1); });
    return s + "</g>";
  }
  function contenu(n, u, g, op) { /* le paquet de niveau n, sommet avant fixé en (CX, CY) */
    if (n === 1) return mole(CX, CY, u, g, op);
    if (n === 9) return "";
    var s = pave(CX, CY, u, 10, g, op);
    if (n === 8 && g > 0.6 && u < 40) { /* chaque petit cube est une seule entité */
      s += '<g fill="#d97a63" stroke="#16261f" stroke-width=".5" opacity="' + c11N(op) + '">';
      for (var a = 0; a < 10; a++) for (var b = 0; b < 10; b++) { var A = a + 0.5, B = b + 0.5, r = u * 0.2;
        s += '<circle cx="' + c11N(CX + (B - A) * u * C30) + '" cy="' + c11N(CY - (A + B) * u / 2) + '" r="' + c11N(r) + '"/><circle cx="' + c11N(CX - A * u * C30) + '" cy="' + c11N(CY - A * u / 2 + B * u) + '" r="' + c11N(r) + '"/><circle cx="' + c11N(CX + A * u * C30) + '" cy="' + c11N(CY - A * u / 2 + B * u) + '" r="' + c11N(r) + '"/>'; }
      s += "</g>";
    }
    return s;
  }
  var COL = 4, PX = 218, PY = 96;
  function pos(i) { return [PX + (i % COL) * 64, PY + Math.floor(i / COL) * 88]; }
  function balance(op) {
    var e = C11_ESPECES[esp], m = k * e.M / 2, r = k / 20, s = '<g opacity="' + c11N(op) + '">';
    if (esp === 0) { var y = 268 - 128 * r; s += '<path d="M' + c11N(42 - 10 * r) + " " + c11N(y) + "H" + c11N(118 + 10 * r) + 'L118 268H42Z" fill="' + e.f[1] + '"/><ellipse cx="80" cy="' + c11N(y) + '" rx="' + c11N(38 + 10 * r) + '" ry="6" fill="' + e.f[0] + '"/><path d="M30 122L42 270H118L130 122" fill="none" stroke="#f2ede1" stroke-width="3" stroke-linejoin="round"/>'; }
    else { var h = 40 + 78 * Math.cbrt(r), w = 26 + 34 * Math.cbrt(r); s += '<path d="M' + c11N(80 - w) + " 270Q" + c11N(80 - w * 0.5) + " " + c11N(270 - h) + " 80 " + c11N(270 - h) + "T" + c11N(80 + w) + ' 270Z" fill="' + e.f[1] + '" stroke="' + e.f[2] + '" stroke-width="2"/>'; }
    s += '<rect x="14" y="272" width="132" height="7" rx="3" fill="#c9c2b0"/><rect x="6" y="279" width="148" height="46" rx="8" fill="#2a3a33" stroke="' + C11.line + '"/><rect x="28" y="288" width="104" height="28" rx="4" fill="#0d1512"/>' + c11Text(80, 309, m + " g", C11.yellow, 20, "middle", true, 700);
    s += '<path d="M160 200h22m-7-7l8 7-8 7" stroke="#6bbfab" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    return s + c11Text(80, 348, "l'échantillon", C11.dim, 15, "middle") + c11Text(PX + 96, 348, k === 2 ? "1 paquet" : c11Fr(k / 2, k % 2) + (k > 3 ? " paquets" : " paquet"), C11.teal, 17, "middle", true, 700) + "</g>";
  }
  function lots(op, sauf) { var s = '<g opacity="' + c11N(op) + '">'; for (var i = 0; i < Math.floor(k / 2); i++) if (i !== sauf) s += mole(pos(i)[0], pos(i)[1], 3, 0.55); if (k % 2) { var p = pos(Math.floor(k / 2)); s += mole(p[0], p[1] + 9, 3, 0.55, 1, true); } return s + "</g>"; }
  /* t de 0 à 1 : passage du niveau n au niveau n + 1 */
  function dessin(n, t) {
    var s = "";
    if (n === 0) {
      var p = pos(0), z = c11Ease(t);
      s = balance(1 - Math.min(1, t * 2)) + lots(1 - Math.min(1, t * 2), 0);
      if (k > 1) s += mole(p[0] + (CX - p[0]) * z, p[1] + (CY - p[1]) * z, 3 + (U - 3) * z, 0.55 + 0.45 * z);
    } else if (n === 9) {
      s = '<g opacity=".28">' + pave(CX, CY, U, 10, 0) + "</g>" + molec(1, 1) + c11Text(CX, 384, "une seule " + C11_ESPECES[esp].ent, C11.chalk, 17, "middle", true, 700).replace("une seule atome", "un seul atome");
    } else {
      var q = Math.pow(10, t), u = U * q, fin = Math.min(1, Math.max(0, (t - 0.35) / 0.5));
      s = contenu(n, u, 1, 1 - fin);
      if (t === 0) s += cube(CX, CY, U, OR, "pq-puls");
      else if (n === 8) s += '<g opacity="' + c11N(1 - 0.72 * fin) + '">' + pave(CX, CY, u / 10, 10, 0) + "</g>" + molec(fin, q / 10);
      else s += pave(CX, CY, u / 10, 10, fin) + (fin < 1 ? '<g opacity="' + c11N(1 - fin) + '">' + cube(CX, CY, u, OR) + "</g>" : "");
    }
    svg.innerHTML = s;
  }
  function textes() {
    var e = C11_ESPECES[esp], fem = esp === 0, mg = k * e.M / 2, s;
    be.forEach(function (b, i) { b.classList.toggle("on", i === esp); b.disabled = niv > 0; });
    lab.style.visibility = niv ? "hidden" : "visible"; lt.innerHTML = "Masse : <strong style=\"color:#e8c468\">" + mg + " g</strong>";
    ech.innerHTML = '<li class="pq-tt"><span>' + (fem ? "molécules" : "atomes") + '</span><span>côté</span><span>comme…</span></li>' + C11_NIV.slice(1).map(function (n, i) {
      var j = i + 1; return '<li class="' + (j === niv ? "ici" : j < niv ? "vu" : "") + '"><b>' + (j === 1 ? "1 mole" : c11Pow(n.P)) + "</b><i>" + c11Taille(e.a * Math.cbrt(n.P))+ "</i><span>" + (j === 9 ? (fem ? "une molécule" : "un atome") : n.c) + "</span></li>"; }).join("");
    if (niv === 0) s = "<strong>" + mg + " g " + e.de + "</strong> contiennent environ " + c11Sci(k * 3.01e23, 1) + " " + e.ent + "s. On les range par paquets de 6,02 × 10²³ : <em>n</em> = <em>N</em> / <em>N</em><sub>A</sub> = <strong>" + c11Fr(k / 2, k % 2) + " mol</strong>.<br>Chaque paquet pèse " + e.M + " g. Qu'y a-t-il dedans ?";
    else if (niv === 1) s = "<strong>Une mole " + e.de + "</strong> : 6,02 × 10²³ " + e.ent + "s, " + e.M + " g. On la partage en <strong>602 petits paquets</strong> de 10²¹ " + e.ent + "s.";
    else if (niv === 9) s = "<strong>" + (fem ? "Une seule molécule" : "Un seul atome") + "</strong> " + e.de + " : " + c11Sci(e.m, 2) + " kg. En remontant : 602 × 1 000 × 1 000 × 1 000 × 1 000 × 1 000 × 1 000 × 1 000 = <strong>6,02 × 10²³</strong>. C'est ce qu'il faut pour remplir une mole.";
    else { var P = C11_NIV[niv].P, g = P * e.m * 1000; s = "Un paquet de <strong>" + c11Pow(P) + " " + e.ent + "s</strong>" + (niv < 8 ? " (" + C11_NIV[niv].mots + ")" : "") + ". Sa masse : " + (g >= 0.01 ? c11Fr(g, 3) : c11Sci(g, 1)) + " g.<br>" + (niv === 8 ? "Chaque petit cube contient maintenant " + (fem ? "une seule molécule." : "un seul atome.") : "On l'ouvre : encore <strong>1 000 paquets</strong> plus petits !"); }
    txt.innerHTML = s;
    bb[0].disabled = niv === 9 || (niv === 0 && k < 2); bb[1].disabled = niv === 0; bb[3].disabled = niv === 0;
    bb[2].disabled = niv === 9 || (niv === 0 && k < 2); bb[2].textContent = auto ? "⏸ Pause" : "▶ Descendre jusqu'au bout";
  }
  function aller(sens, apres) {
    var n = sens > 0 ? niv : niv - 1; if (occupe || n < 0 || n > 8 || (niv === 0 && k < 2)) return;
    occupe = true; niv += sens; textes(); var t0 = performance.now();
    (function pas(t) {
      if (!svg.isConnected) { occupe = false; return; }
      var x = Math.min(1, Math.max(0, (t - t0) / DUREE)), y = x < 0.5 ? 2 * x * x : 1 - Math.pow(2 - 2 * x, 2) / 2;
      if (x < 1) { dessin(n, sens > 0 ? y : 1 - y); requestAnimationFrame(pas); } else { occupe = false; dessin(niv, 0); if (apres) apres(); }
    })(t0);
  }
  function stop() { clearTimeout(auto); auto = null; }
  function suite() { if (auto && niv < 9) aller(1, function () { if (niv === 9) stop(); else if (auto) auto = setTimeout(suite, 1500); textes(); }); }
  be.forEach(function (b, i) { b.onclick = function () { esp = i; textes(); dessin(0, 0); }; });
  range.oninput = function () { k = Number(range.value); textes(); dessin(0, 0); };
  bb[0].onclick = function () { stop(); aller(1); textes(); };
  bb[1].onclick = function () { stop(); aller(-1); textes(); };
  bb[2].onclick = function () { if (auto) { stop(); textes(); } else { auto = 1; suite(); textes(); } };
  bb[3].onclick = function () { stop(); if (occupe) return; niv = 0; textes(); dessin(0, 0); };
  textes(); dessin(0, 0);
}
