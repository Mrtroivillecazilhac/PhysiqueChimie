/* ================================================================== */
/* Chapitre 1 de 1ère spé : composition d'un système chimique          */
/* Animations illustrées, sur la même paillasse que les chapitres 16   */
/* (1ère) et 12 (2nde). À charger après animations-common.js et        */
/* animations-ch16.js (décor et verrerie : LAB, labRoom, labBalance…). */
/* La mole : initPaquets, dans animations-ch11-2nde.js.                */
/* Chaque fonction construit tout dans un conteneur :                  */
/*   initCh1Atomes({ containerId, deck })   deck : true dans les slides */
/* ================================================================== */
var C1 = { mere: "#2f7fbd", fille: "#8fc3e6", eau: "#c3dfee", brun: "#b4500f", W: 1780, N: 1190, FX: 1222, FY: 46, FW: 512 };

/* ---------- Outils ---------- */
function c1nb(v, d) { return c16nb(v, d); }
/* p chiffres significatifs, écriture décimale */
function c1cs(v, p) { const e = Math.floor(Math.log10(Math.abs(v)) + 1e-9); return c16nb(v, Math.max(0, p - 1 - e)); }
/* suite bien répartie entre 0 et 1 : combiner un k pair et un k impair pour un point du plan */
function c1alea(i, k) { const x = 0.5 + k * 0.37 + i * (k % 2 ? 0.7548777 : 0.5698403); return x - Math.floor(x); }
function c1tri(x) { const m = ((x % 2) + 2) % 2; return m < 1 ? m : 2 - m; }
function c1mix(a, b, t) {
  const h = (c, i) => parseInt(c.slice(1 + 2 * i, 3 + 2 * i), 16);
  return "#" + [0, 1, 2].map((i) => Math.round(h(a, i) + (h(b, i) - h(a, i)) * c16clamp(t)).toString(16).padStart(2, "0")).join("");
}
function c1i(s) { return '<tspan font-style="italic" font-weight="400">' + s + "</tspan>"; }
function c1frac(x, y, num, den, size, w, fill) {
  const o = { size: size, anchor: "middle", hand: 1, fill: fill };
  return labT(x, y - size * 0.42, num, o) + labT(x, y + size * 0.96, den, o) + c16line(x - w / 2, y, x + w / 2, y, fill || LAB.ink, 4);
}
/* fiche à droite : titre et contenu posé en (0, 0) sous le titre */
function c1fiche(h, title, body) { return labCard(C1.FX, C1.FY, C1.FW, h, title) + labG(C1.FX, C1.FY + 76, 1, body); }
function c1loupe(x, y, r, id, inside, fond) {
  return '<clipPath id="' + id + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/></clipPath>' + c16dot(x + 7, y + 9, r, "rgba(33,52,61,0.16)") + '<g clip-path="url(#' + id + ')"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fond + '"/>' + inside + "</g>" +
    '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + LAB.ink + '" stroke-width="9"/>' + labP("M" + (x - r * 0.72) + " " + (y - r * 0.36) + " A" + r * 0.8 + " " + r * 0.8 + " 0 0 1 " + (x - r * 0.3) + " " + (y - r * 0.74), null, "#fff", 8, ' opacity="0.7"');
}
/* n entités réparties dans un disque (agitation lente) */
function c1entites(x, y, r, n, now, k, rad, col) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = i * 2.39996 + k, d = r * 0.92 * Math.sqrt((i + 0.5) / n);
    s += c16dot(x + d * Math.cos(a) + 16 * Math.sin(now / 900 + i * 1.7), y + d * Math.sin(a) + 16 * Math.cos(now / 1100 + i * 2.3), rad, col || LAB.or, null, LAB.ink);
  }
  return s;
}
function c1oeil(x, y) {
  return labP("M" + (x - 46) + " " + y + " Q" + x + " " + (y - 44) + " " + (x + 46) + " " + y + " Q" + x + " " + (y + 44) + " " + (x - 46) + " " + y + "Z", "#fff", LAB.ink, 5) + c16dot(x + 14, y, 17, LAB.bl) + c16dot(x + 18, y, 8, LAB.ink);
}
/* tas de solide de rayon r, posé en (0, 0) */
function c1tas(r, col, ombre) {
  return labP("M" + c16f(-r) + " 0 Q" + c16f(-r * 0.45) + " " + c16f(-r * 0.16) + " " + c16f(-r * 0.16) + " " + c16f(-r * 0.66) + " Q0 " + c16f(-r * 0.86) + " " + c16f(r * 0.16) + " " + c16f(-r * 0.66) + " Q" + c16f(r * 0.45) + " " + c16f(-r * 0.16) + " " + c16f(r) + " 0Z", col) +
    labP("M" + c16f(r * 0.1) + " " + c16f(-r * 0.72) + " Q" + c16f(r * 0.4) + " " + c16f(-r * 0.16) + " " + c16f(r) + " 0 H" + c16f(r * 0.3) + " Q" + c16f(r * 0.3) + " " + c16f(-r * 0.4) + " " + c16f(r * 0.1) + " " + c16f(-r * 0.72) + "Z", ombre);
}

/* ---------- Fiole jaugée ----------
   Posée en (0, 0), trait de jauge à y = -330, ouverture à y = -440.
   Le liquide reste horizontal quand la fiole est inclinée de rot degrés. */
var C1_FIOLE = "M-17 -440 V-250 C-20 -210 -108 -178 -108 -86 Q-108 -4 -78 -4 H78 Q108 -4 108 -86 C108 -178 20 -210 17 -250 V-440";
var C1_FPTS = (function () {
  const L = [[-330, 17], [-250, 17], [-228, 24], [-205, 48], [-180, 74], [-150, 94], [-120, 105], [-86, 108], [-50, 106], [-20, 95], [-4, 78]], p = [];
  for (let y = -440; y <= -4; y += 6) {
    let w = 17;
    for (let i = 1; i < L.length; i++) if (y >= L[i - 1][0] && y <= L[i][0]) w = L[i - 1][1] + (L[i][1] - L[i - 1][1]) * (y - L[i - 1][0]) / (L[i][0] - L[i - 1][0]);
    for (let j = -4; j <= 4; j++) p.push([j / 4.5 * w, y, w * w]);
  }
  const tot = p.reduce((a, q) => a + (q[1] >= -330 ? q[2] : 0), 0);
  return { p: p, tot: tot };
})();
function c1niveau(frac, rot) {
  const a = rot * Math.PI / 180, l = C1_FPTS.p.map((q) => [q[0] * Math.sin(a) + q[1] * Math.cos(a), q[2]]).sort((u, v) => v[0] - u[0]);
  let v = 0;
  for (let i = 0; i < l.length; i++) { v += l[i][1]; if (v >= frac * C1_FPTS.tot * 0.999) return l[i][0]; }
  return l[l.length - 1][0];
}
function c1fiole(id, fill, frac, o) {
  o = o || {};
  const rot = o.rot || 0, lv = frac >= 0.999 && !rot ? -330 : c1niveau(frac, rot);
  let s = '<clipPath id="' + id + '"><path d="' + C1_FIOLE + 'Z"/></clipPath>' + labP(C1_FIOLE + "Z", LAB.glass);
  if (frac > 0) s += '<g clip-path="url(#' + id + ')"><g transform="rotate(' + c16f(-rot) + ')"><rect x="-520" y="' + c16f(lv) + '" width="1040" height="1000" fill="' + fill + '"/>' + (o.dedans || "") + "</g></g>";
  s += labP(C1_FIOLE, null, LAB.line, 5) + labP("M-24 -440 H24", null, LAB.line, o.bouchon ? 0.1 : 6) + c16line(-26, -330, 26, -330, LAB.red, 5) + labP("M-84 -100 Q-82 -150 -50 -178", null, "#fff", 7, ' opacity="0.85"');
  if (o.bouchon) s += labP("M-20 -424 L-24 -470 H24 L20 -424Z", LAB.or, LAB.edge, 4);
  if (o.nom) s += labT(0, -58, o.nom, { size: 30, anchor: "middle", weight: 700 });
  return s;
}
/* flacon ouvert, étiquette sans pictogramme */
function c1flacon(id, fill, frac, rot) {
  const d = "M-84 -20 V-186 Q-84 -220 -40 -234 V-280 H40 V-234 Q84 -220 84 -186 V-20 Q84 0 64 0 H-64 Q-84 0 -84 -20Z", a = rot * Math.PI / 180;
  const cy = -110 * Math.cos(a), lv = cy + 105 - 210 * frac;
  return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath>' + labP(d, LAB.glass) + '<g clip-path="url(#' + id + ')"><g transform="rotate(' + (-rot) + ')"><rect x="-500" y="' + c16f(lv) + '" width="1000" height="900" fill="' + fill + '"/></g></g>' + labP(d, null, LAB.line, 5) +
    labR(-62, -160, 124, 96, 8, LAB.paper) + labT(0, -121, "solution", { size: 25, anchor: "middle", weight: 700 }) + labT(0, -88, "mère", { size: 25, anchor: "middle", weight: 700 });
}

/* ---------- Scène : dessin, fiche, commandes, texte ----------
   o = { titre, h, large, scene(now, etroit), fiche(), ctl: [...], texte() }
   Écran large : la fiche est dans la scène, à droite ; écran étroit : elle passe dessous. */
function c1styles() {
  if (document.getElementById("c1Styles")) return;
  const s = document.createElement("style");
  s.id = "c1Styles";
  s.textContent = ".c1{border:1px solid rgba(242,237,225,.14);background:rgba(0,0,0,.18);border-radius:14px;padding:18px 20px;margin:12px 0 24px;font-family:'Space Grotesk',sans-serif;color:#f2ede1;font-size:15px;line-height:1.5}"
    + ".c1 sub{font-size:.68em;line-height:0;vertical-align:baseline;position:relative;top:.28em}.c1 svg{display:block;width:100%;height:auto}.c1-f{display:none!important}.c1.etroit .c1-f{display:block!important;margin-top:12px}"
    + ".c1-ctl{display:flex;flex-wrap:wrap;gap:.7em 1.7em;align-items:center;margin-top:.9em}.c1-g{display:flex;flex-wrap:wrap;gap:.45em;align-items:center}.c1-g>span{color:#c9c2b0;margin-right:.2em}"
    + ".c1 button{font:inherit;font-family:LMRoman,Georgia,serif;background:transparent;color:#f2ede1;border:1.5px solid rgba(242,237,225,.35);border-radius:.55em;padding:.25em .75em;margin:0;cursor:pointer;box-shadow:none}"
    + ".c1 button:hover:not(:disabled){border-color:#f2ede1}.c1 button:focus-visible{outline:2px solid #e8c468;outline-offset:2px}.c1 button:disabled{opacity:.35;cursor:default}"
    + ".c1 button.on{background:#e8c468;border-color:#e8c468;color:#16261f}.c1 button.c1-go{background:#ee8434;border-color:#ee8434;color:#16261f;font-weight:700}.c1 b.c1-v{font-family:LMRoman,Georgia,serif;font-weight:400;font-size:1.12em;color:#e8c468;min-width:3.6em;text-align:center}"
    + ".c1-txt{margin-top:.8em;min-height:4.6em}.c1-t{font-family:LMRoman,Georgia,serif;font-size:1.3em;color:#e8c468;line-height:1.25;margin-bottom:.15em}.c1-txt .c1-w{color:#ec957e;margin-top:.35em}"
    + ".c1.deck{border:0;background:none;padding:0;margin:0;font-size:27px;line-height:1.4}.c1.deck .c1-txt{min-height:0;margin-top:.5em}.c1.deck .c1-ctl{margin-top:.6em}"
    + "@media(max-width:640px){.c1:not(.deck){padding:12px}.c1:not(.deck) button{min-height:40px;min-width:40px}}@media print{.c1-ctl{display:none}}";
  document.head.appendChild(s);
}
function c1scene(cfg, o) {
  const root = document.getElementById(cfg.containerId);
  if (!root) return null;
  c1styles();
  root.innerHTML = '<div class="c1' + (cfg.deck ? " deck" : "") + '"><svg class="c1-s" role="img" aria-label="' + o.titre + '"></svg><svg class="c1-f" aria-hidden="true"></svg><div class="c1-ctl"></div><div class="c1-txt" aria-live="polite"></div></div>';
  const box = root.firstChild, svg = box.children[0], fic = box.children[1], ctl = box.children[2], txt = box.children[3], maj = [];
  const S = { uid: cfg.containerId, svg: svg, etroit: false, maj: refresh };
  (o.ctl || []).forEach((c) => {
    const g = document.createElement("div");
    g.className = "c1-g";
    ctl.appendChild(g);
    if (c.nom && c.type !== "btn") g.insertAdjacentHTML("beforeend", "<span>" + c.nom + "</span>");
    const bt = (html, fn, cl, aria) => {
      const b = document.createElement("button");
      b.type = "button"; b.innerHTML = html; if (cl) b.className = cl; if (aria) b.setAttribute("aria-label", aria);
      b.addEventListener("click", (e) => { fn(); refresh(); if (e.detail) b.blur(); });
      g.appendChild(b);
      return b;
    };
    if (c.type === "choix") {
      const l = c.noms.map((n, i) => bt(n, () => c.set(i)));
      maj.push(() => l.forEach((b, i) => { const on = i === c.val(); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); }));
    } else if (c.type === "pas") {
      const m = bt("−", () => c.go(-1), "", "Diminuer " + c.aria), v = document.createElement("b");
      v.className = "c1-v"; g.appendChild(v);
      const p = bt("+", () => c.go(1), "", "Augmenter " + c.aria);
      maj.push(() => { v.innerHTML = c.val(); const L = c.lim(); m.disabled = L[0]; p.disabled = L[1]; });
      if (c.vu) maj.push(() => { g.style.display = c.vu() ? "" : "none"; });
    } else {
      const b = bt(c.nom, c.go, c.go1 ? "c1-go" : "");
      if (c.off) maj.push(() => { b.disabled = c.off(); });
    }
  });
  function h() { return typeof o.h === "function" ? o.h(S.etroit) : o.h; }
  function vue() {
    S.etroit = !cfg.deck && box.clientWidth > 0 && box.clientWidth < 620;
    box.classList.toggle("etroit", S.etroit);
    svg.setAttribute("viewBox", "0 0 " + (S.etroit ? C1.N : C1.W) + " " + h());
    svg.style.borderRadius = cfg.deck ? "20px" : "10px";
    if (cfg.deck && o.deckW) { svg.style.width = o.deckW; svg.style.margin = "0 auto"; }
    if (o.fiche) fic.setAttribute("viewBox", (C1.FX - 8) + " " + (C1.FY - 8) + " " + (C1.FW + 26) + " " + (o.hf + 28));
    else fic.style.setProperty("display", "none", "important");
  }
  let touche = performance.now();
  function refresh() { touche = performance.now(); maj.forEach((f) => f()); if (o.texte) txt.innerHTML = o.texte(); }
  let vis = true;
  /* décor et fiche dans deux groupes, réécrits seulement s'ils ont changé */
  svg.innerHTML = "<g></g><g></g>";
  const gS = svg.children[0], gF = svg.children[1];
  let vS = "", vF = "", vE = null;
  function dessin(now) {
    const f = o.fiche ? o.fiche(now) : "", d = o.scene(now, S.etroit);
    if (d !== vS) { gS.innerHTML = d; vS = d; }
    if (f !== vF || S.etroit !== vE) { gF.innerHTML = S.etroit ? "" : f; if (o.fiche) fic.innerHTML = S.etroit ? f : ""; vF = f; vE = S.etroit; }
  }
  if (window.IntersectionObserver) new IntersectionObserver((e) => { vis = e[e.length - 1].isIntersecting; }, { rootMargin: "120px" }).observe(box);
  if (window.ResizeObserver) new ResizeObserver(vue).observe(box);
  vue(); refresh(); dessin(performance.now());
  /* 30 images par seconde au plus, et seulement si l'animation est à l'écran (diapo active).
     o.repos : durée en secondes après laquelle le dessin se fige, jusqu'au prochain clic. */
  let actif = false, vu = false, der = 0;
  const pas = (now) => {
    const ok = vis && !document.hidden && svg.getClientRects().length && getComputedStyle(svg).visibility !== "hidden";
    if (!ok) { actif = false; setTimeout(() => requestAnimationFrame(pas), 250); return; }
    if (!actif) { actif = true; touche = now; if (o.relance && (cfg.deck || !vu)) o.relance(); vu = true; }
    if (o.repos && now - touche > o.repos * 1000 && S.etroit === vE) { setTimeout(() => requestAnimationFrame(pas), 100); return; }
    if (now - der >= 30) { der = now; dessin(now); }
    requestAnimationFrame(pas);
  };
  requestAnimationFrame(pas);
  return S;
}
/* le dessin est refait à chaque image : on cherche l'objet sous le pointeur au moment du clic */
function c1cible(e) { const x = document.elementFromPoint(e.clientX, e.clientY); return x && x.closest ? x.closest("[data-e]") : null; }
function c1texte(t, b, w) { return '<div class="c1-t">' + t + "</div><div>" + b + "</div>" + (w ? '<div class="c1-w">⚠️ ' + w + "</div>" : ""); }

/* ------------------------------------------------------------------ */
/* b. La masse molaire atomique : une case du tableau, une mole pesée   */
/* ------------------------------------------------------------------ */
/* symbole, Z, période, colonne, M (g/mol), famille, nom, « d'… / de … » */
var C1_ELEM = [
  ["H", 1, 1, 1, 1.0, "h", "Hydrogène", "d'hydrogène"], ["He", 2, 1, 18, 4.0, "g", "Hélium", "d'hélium"],
  ["Li", 3, 2, 1, 6.9, "m", "Lithium", "de lithium"], ["Be", 4, 2, 2, 9.0, "m", "Béryllium", "de béryllium"], ["B", 5, 2, 13, 10.8, "n", "Bore", "de bore"], ["C", 6, 2, 14, 12.0, "n", "Carbone", "de carbone"], ["N", 7, 2, 15, 14.0, "n", "Azote", "d'azote"], ["O", 8, 2, 16, 16.0, "n", "Oxygène", "d'oxygène"], ["F", 9, 2, 17, 19.0, "n", "Fluor", "de fluor"], ["Ne", 10, 2, 18, 20.2, "g", "Néon", "de néon"],
  ["Na", 11, 3, 1, 23.0, "m", "Sodium", "de sodium"], ["Mg", 12, 3, 2, 24.3, "m", "Magnésium", "de magnésium"], ["Al", 13, 3, 13, 27.0, "m", "Aluminium", "d'aluminium"], ["Si", 14, 3, 14, 28.1, "n", "Silicium", "de silicium"], ["P", 15, 3, 15, 31.0, "n", "Phosphore", "de phosphore"], ["S", 16, 3, 16, 32.1, "n", "Soufre", "de soufre"], ["Cl", 17, 3, 17, 35.5, "n", "Chlore", "de chlore"], ["Ar", 18, 3, 18, 39.9, "g", "Argon", "d'argon"]
];
var C1_FAM = { h: "#fff7ec", m: "#f7b477", n: "#a5cde6", g: "#f3dc98" }, C1_BILLE = { h: "#ffffff", m: "#ee8434", n: "#4b91c3", g: "#e3b93f" };
function initCh1Atomes(cfg) {
  let k = 7, aff = 16;
  const place = (e, et) => et ? [34 + (e[3] < 3 ? e[3] - 1 : e[3] - 10) * 125, 30 + (e[2] - 1) * 125, 118] : [62 + (e[3] - 1) * 92, 34 + (e[2] - 1) * 92, 87];
  function scene(now, et) {
    const E = C1_ELEM[k], M = c1nb(E[4], 1), YB = et ? 1010 : 640, H = et ? 1110 : 740;
    aff += (E[4] - aff) * 0.3;
    if (Math.abs(aff - E[4]) < 0.04) aff = E[4];
    let s = labRoom(YB, H);
    C1_ELEM.forEach((e, i) => {
      const p = place(e, et), c = p[2], on = i === k;
      s += '<g data-e="' + i + '" style="cursor:pointer">' + labR(p[0], p[1], c, c, 10, C1_FAM[e[5]], on ? ' stroke="' + LAB.red + '" stroke-width="7"' : ' stroke="' + LAB.line + '" stroke-width="2.5"') +
        labT(p[0] + c / 2, p[1] + c * 0.52, e[0], { size: c * 0.44, anchor: "middle", hand: 1 }) + labT(p[0] + c / 2, p[1] + c * 0.86, c1nb(e[4], 1), { size: c * 0.27, anchor: "middle", weight: 600, fill: on ? LAB.red : LAB.ink }) + "</g>";
    });
    /* la case agrandie */
    const bx = et ? 60 : 292, by = et ? 446 : 44, w = 236, L = (y, t, col, sub) => c16line(bx + w + 10, by + y, bx + w + 58, by + y, col, 3.5) + labT(bx + w + 74, by + y + 11, t, { size: 32, fill: col, weight: 700 }) + (sub ? labT(bx + w + 74, by + y + 50, sub, { size: 30, fill: LAB.soft }) : "");
    s += labR(bx + 8, by + 10, w, 256, 16, "rgba(33,52,61,0.16)") + labR(bx, by, w, 256, 16, C1_FAM[E[5]], ' stroke="' + LAB.red + '" stroke-width="6"');
    s += labT(bx + 22, by + 50, E[1], { size: 34, weight: 600 }) + labT(bx + w / 2 + (E[0].length > 1 ? 14 : 0), by + 142, E[0], { size: E[0].length > 1 ? 100 : 118, anchor: "middle", hand: 1 }) + labT(bx + w / 2, by + 184, E[6], { size: 30, anchor: "middle" }) + labT(bx + w / 2, by + 238, M, { size: 48, anchor: "middle", weight: 700, fill: LAB.red });
    s += L(38, "numéro atomique " + c1i("Z"), LAB.ink) + L(100, "symbole de l'élément", LAB.ink) + L(170, "masse molaire atomique", LAB.red, "sous le symbole, en g/mol");
    /* une mole d'atomes sur la balance */
    const X = et ? 300 : 520, r = 8 + 2.6 * E[2];
    let b = "";
    for (let i = 0; i < 24; i++) b += c16dot(-60 + (i % 6) * 24 + (Math.floor(i / 6) % 2) * 6 - 3, -18 - Math.floor(i / 6) * 25, r, C1_BILLE[E[5]], null, LAB.ink).replace('stroke-width="3"', 'stroke-width="2"');
    s += labG(X, YB + 10, 1.12, labBalance(c1nb(aff, 1) + " g") + labG(0, -106, 1, labP("M-80 -4 V-128 Q-80 -142 -66 -142 H66 Q80 -142 80 -128 V-4Z", LAB.glass) + b + labP("M-80 -4 V-128 Q-80 -142 -66 -142 H66 Q80 -142 80 -128 V-4Z", null, LAB.line, 5) + labR(-62, -164, 124, 24, 6, LAB.or)));
    const tx = et ? 560 : 800, ty = YB - 212;
    s += labR(tx + 8, ty + 10, et ? 596 : 720, 176, 14, "rgba(33,52,61,0.16)") + labR(tx, ty, et ? 596 : 720, 176, 14, LAB.paper);
    s += labT(tx + 30, ty + 52, "1 mole d'atomes " + E[7], { size: 34, weight: 700 }) + labT(tx + 30, ty + 96, "6,02 × 10²³ atomes, toujours", { size: 30, fill: LAB.soft }) + labT(tx + 30, ty + 150, c1i("M") + "(" + E[0] + ") = " + M + " g/mol", { size: 48, hand: 1, fill: C1.brun });
    return s;
  }
  const S = c1scene(cfg, {
    titre: "Tableau périodique et masse d'une mole d'atomes", repos: 4, h: (et) => et ? 1110 : 740, deckW: "94%", scene: scene,
    ctl: [{ type: "pas", nom: "Élément", aria: "le numéro atomique", val: () => C1_ELEM[k][0], go: (d) => { k = Math.max(0, Math.min(17, k + d)); }, lim: () => [k === 0, k === 17] }],
    texte: () => {
      const E = C1_ELEM[k];
      return c1texte("Une mole d'atomes " + E[7] + " pèse " + c1nb(E[4], 1) + " g", "Un seul atome pèse " + formatSci(E[4] / NA) + " g. Une mole en contient 6,02 × 10²³, d'où " + formatSci(E[4] / NA) + " × 6,02 × 10²³ = " + c1nb(E[4], 1) + " g. Le bocal contient le même nombre d'atomes pour tous les éléments : seule la masse change.");
    }
  });
  if (S) S.svg.addEventListener("click", (e) => { const g = c1cible(e); if (g) { k = +g.getAttribute("data-e"); S.maj(); } });
}

/* ------------------------------------------------------------------ */
/* c. La masse molaire moléculaire : les masses des atomes s'ajoutent   */
/* ------------------------------------------------------------------ */
var C1_AT = { C: { M: 12, f: "#3d4b52", t: "#fff", r: 62 }, H: { M: 1, f: "#ffffff", t: "#21343d", r: 42 }, O: { M: 16, f: "#d4492f", t: "#fff", r: 58 } };
/* atomes : [symbole, x, y] ; liaisons : [i, j, ordre] ; décompte dans l'ordre de la formule */
var C1_MOL = [
  { f: "H₂O", n: "eau", a: [["O", 0, -30], ["H", -98, 46], ["H", 98, 46]], l: [[0, 1, 1], [0, 2, 1]], d: [["H", 2], ["O", 1]] },
  { f: "CO₂", n: "dioxyde de carbone", a: [["C", 0, 0], ["O", -152, 0], ["O", 152, 0]], l: [[0, 1, 2], [0, 2, 2]], d: [["C", 1], ["O", 2]] },
  { f: "CH₄", n: "méthane", a: [["C", 0, 0], ["H", 0, -122], ["H", -118, 34], ["H", 38, 118], ["H", 116, 22]], l: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], d: [["C", 1], ["H", 4]] },
  { f: "CH₃OH", n: "méthanol", a: [["C", -70, 10], ["O", 78, -28], ["H", -118, -104], ["H", -182, 58], ["H", -44, 128], ["H", 168, 34]], l: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [1, 5, 1]], d: [["C", 1], ["H", 4], ["O", 1]] }
];
function initCh1Molecules(cfg) {
  let k = 1, t0 = null;
  const YB = 590, X0 = 96, K = 20.6, CX = 300, CY = 232;
  /* ordre des briques : celui du décompte */
  const ordre = (m) => { const l = []; m.d.forEach((d) => m.a.forEach((a, i) => { if (a[0] === d[0]) l.push(i); })); return l; };
  const total = (m) => m.d.reduce((s, d) => s + d[1] * C1_AT[d[0]].M, 0);
  function boule(sym, x, y, z) { const A = C1_AT[sym]; return c16dot(x, y, c16f(A.r * z), A.f, null, LAB.ink) + '<ellipse cx="' + c16f(x - A.r * z * 0.32) + '" cy="' + c16f(y - A.r * z * 0.42) + '" rx="' + c16f(A.r * z * 0.26) + '" ry="' + c16f(A.r * z * 0.15) + '" fill="#fff" opacity="0.45"/>' + labT(x, y + A.r * z * 0.3, sym, { size: A.r * z * 0.9, anchor: "middle", fill: A.t, weight: 700 }); }
  function scene(now) {
    if (t0 === null) t0 = now;
    const m = C1_MOL[k], t = (now - t0) / 1000 - 0.5, O = ordre(m);
    let s = labRoom(YB, 700);
    m.l.forEach((l) => {
      const a = m.a[l[0]], b = m.a[l[1]], q = l[2] === 2 ? [-13, 13] : [0];
      q.forEach((e) => { s += c16line(CX + a[1], CY + a[2] + e, CX + b[1], CY + b[2] + e, LAB.soft, 14); });
    });
    m.a.forEach((a) => { s += boule(a[0], CX + a[1], CY + a[2], 1); });
    s += labT(840, 200, m.f, { size: 130, anchor: "middle", hand: 1 }) + labT(840, 262, m.n, { size: 38, anchor: "middle", fill: LAB.soft });
    /* règle graduée en g/mol, sur le bord de la paillasse */
    s += labR(X0 - 24, YB + 6, 50 * K + 48, 82, 8, "#fff3d6", ' stroke="' + LAB.edge + '" stroke-width="3"');
    for (let v = 0; v <= 50; v++) s += c16line(X0 + v * K, YB + 8, X0 + v * K, YB + 8 + (v % 10 ? (v % 5 ? 12 : 20) : 28), LAB.ink, v % 5 ? 2 : 3.5);
    for (let v = 0; v <= 50; v += 10) s += labT(X0 + v * K, YB + 72, v, { size: 30, anchor: v === 50 ? "end" : "middle", weight: 600 });
    s += labT(X0 + 45 * K, YB + 72, "g/mol", { size: 26, anchor: "middle", fill: LAB.soft });
    let x = X0;
    O.forEach((i, j) => {
      const a = m.a[i], A = C1_AT[a[0]], w = A.M * K, p = c16ease((t - j * 0.5) / 0.6);
      if (p >= 1) s += labR(x, YB - 88, w, 92, Math.min(10, w / 5), A.f, ' stroke="' + LAB.ink + '" stroke-width="3"') + (w > 60 ? labT(x + w / 2, YB - 30, a[0], { size: 42, anchor: "middle", fill: A.t, weight: 700 }) + "" : labT(x + w / 2, YB - 34, a[0], { size: 19, anchor: "middle", fill: A.t, weight: 700 }));
      else if (p > 0) s += boule(a[0], CX + a[1] + (x + w / 2 - CX - a[1]) * p, CY + a[2] + (YB - 44 - CY - a[2]) * p - 90 * Math.sin(Math.PI * p), 1 - 0.35 * p);
      if (p >= 1) x += w;
    });
    const fin = t > O.length * 0.5 + 0.2, v = (x - X0) / K;
    if (x > X0) s += c16line(x, YB - 120, x, YB + 34, LAB.red, 5) + labT(Math.min(x, 1010), YB - 136, (fin ? c1i("M") + " = " : "") + c1nb(v, 1) + (fin ? " g/mol" : ""), { size: fin ? 50 : 40, anchor: "middle", hand: 1, fill: LAB.red });
    return s;
  }
  function fiche() {
    const m = C1_MOL[k];
    let b = labT(34, 62, "On compte les atomes", { size: 32, fill: LAB.soft }), y = 130;
    m.d.forEach((d) => {
      const A = C1_AT[d[0]];
      b += c16dot(62, y - 12, 27, A.f, null, LAB.ink) + labT(62, y - 1, d[0], { size: 30, anchor: "middle", fill: A.t, weight: 700 }) + labT(106, y, d[1] + " × " + c1nb(A.M, 1), { size: 40, hand: 1 }) + labT(478, y, c1nb(d[1] * A.M, 1), { size: 40, hand: 1, anchor: "end" });
      y += 74;
    });
    return c1fiche(454, "On additionne", b + c16line(34, 306, 478, 306, LAB.ink, 4) + labT(256, 356, "", {}) + labT(34, 356, c1i("M"), { size: 50, hand: 1, fill: C1.brun }) + labT(478, 356, c1nb(total(m), 1) + " g/mol", { size: 50, hand: 1, anchor: "end", fill: C1.brun }));
  }
  c1scene(cfg, {
    titre: "Calcul d'une masse molaire moléculaire", repos: 6, relance: () => { t0 = null; }, h: 700, hf: 454, scene: scene, fiche: fiche,
    ctl: [{ type: "choix", noms: C1_MOL.map((m) => m.f), val: () => k, set: (i) => { k = i; t0 = null; } }, { type: "btn", nom: "↺ Rejouer", go: () => { t0 = null; } }],
    texte: () => {
      const m = C1_MOL[k], c = (d, x) => (d[1] > 1 ? d[1] + " × " : "") + x;
      return c1texte("M(" + m.f + ") = " + m.d.map((d) => c(d, "M(" + d[0] + ")")).join(" + ") + " = " + c1nb(total(m), 1) + " g/mol", "Chaque atome apporte sa masse molaire atomique : on ajoute les briques bout à bout, et on lit la somme sur la règle.");
    }
  });
}

/* ------------------------------------------------------------------ */
/* d. Masse et quantité de matière : trois échantillons pesés           */
/* ------------------------------------------------------------------ */
var C1_ECH = [
  { n: "Eau", f: "H₂O", M: 18.0, d: "d'eau", vol: 1 },
  { n: "Sel", f: "NaCl", M: 58.5, d: "de sel", vol: 0.83, col: "#ffffff", omb: "#dfe8ec" },
  { n: "Sucre", f: "C₁₂H₂₂O₁₁", M: 342, d: "de sucre", vol: 1.1, col: "#f3d9b1", omb: "#e2bd88" }
];
function initCh1Balances(cfg) {
  let mode = 0, sel = 0, n = 0.5, m = 100;
  const YB = 590, X = [205, 590, 975], vu = [9, 29.25, 171];
  const qn = (e) => mode ? m / e.M : n, qm = (e) => mode ? m : n * e.M;
  function scene() {
    let s = labRoom(YB, 700);
    C1_ECH.forEach((e, i) => {
      vu[i] += (qm(e) - vu[i]) * 0.26;
      if (Math.abs(vu[i] - qm(e)) < 0.03) vu[i] = qm(e);
      const v = vu[i], on = i === sel, r = 15 * Math.cbrt(v * e.vol);
      s += '<g data-e="' + i + '" style="cursor:pointer">' + labR(X[i] - 185, 26, 370, 118, 14, on ? LAB.paper : "rgba(255,247,236,0.45)", on ? ' stroke="' + LAB.or + '" stroke-width="6"' : "") +
        labT(X[i], 72, e.n + " " + e.f, { size: 34, anchor: "middle", weight: 700 }) + labT(X[i], 122, c1i("n") + " = " + c1cs(qn(e), 3) + " mol", { size: 38, anchor: "middle", hand: 1, fill: mode ? C1.brun : LAB.ink });
      s += labG(X[i], YB + 10, 1.16, labBalance(c1cs(v, v < 10 ? 2 : 3) + " g") + labG(0, -106, 1, i ? labP("M-118 -8 H118 L104 0 H-104Z", "#fff", LAB.line, 4) + labG(0, -8, 1, c1tas(r, e.col, e.omb)) : labBeaker(C1.eau, v / 262)));
      s += labT(X[i], 676, c1i("M") + " = " + c1cs(e.M, 3) + " g/mol", { size: 34, anchor: "middle", hand: 1 }) + "</g>";
    });
    return s;
  }
  function fiche() {
    const e = C1_ECH[sel], N = c1cs(qn(e), 3), G = c1cs(qm(e), 3), Q = c1cs(e.M, 3);
    let b;
    if (mode) b = labT(256, 60, "On connaît m et M", { size: 32, anchor: "middle", fill: LAB.soft }) + labT(36, 158, c1i("n") + " =", { size: 52, hand: 1 }) + c1frac(192, 142, c1i("m"), c1i("M"), 50, 70) + labT(242, 158, "=", { size: 52, hand: 1 }) + c1frac(392, 142, G, Q, 50, 140) + c16line(34, 244, 478, 244, LAB.paper2, 4) + labT(256, 324, c1i("n") + " = " + N + " mol", { size: 56, hand: 1, anchor: "middle", fill: C1.brun });
    else b = labT(256, 60, "On connaît n et M", { size: 32, anchor: "middle", fill: LAB.soft }) + labT(256, 132, c1i("m") + " = " + c1i("n") + " × " + c1i("M"), { size: 56, hand: 1, anchor: "middle" }) + labT(256, 202, "= " + N + " × " + Q, { size: 46, hand: 1, anchor: "middle" }) + c16line(34, 244, 478, 244, LAB.paper2, 4) + labT(256, 324, c1i("m") + " = " + G + " g", { size: 56, hand: 1, anchor: "middle", fill: C1.brun });
    return c1fiche(440, e.n + " " + e.f, b);
  }
  const S = c1scene(cfg, {
    titre: "Trois échantillons pesés : eau, sel et sucre", repos: 4, h: 700, hf: 440, scene: scene, fiche: fiche,
    ctl: [
      { type: "choix", noms: ["Même quantité de matière", "Même masse"], val: () => mode, set: (i) => { mode = i; } },
      { type: "pas", nom: "<em>n</em> (mol)", aria: "n", vu: () => !mode, val: () => c1cs(n, 3), go: (d) => { n = Math.round(Math.max(0.1, Math.min(1, n + d * 0.1)) * 10) / 10; }, lim: () => [n <= 0.1, n >= 1] },
      { type: "pas", nom: "<em>m</em> (g)", aria: "m", vu: () => mode === 1, val: () => c1cs(m, 3), go: (d) => { m = Math.max(20, Math.min(200, m + d * 20)); }, lim: () => [m <= 20, m >= 200] }
    ],
    texte: () => mode ? c1texte("Même masse, quantités de matière différentes", "Pour une même masse, plus la masse molaire est grande, plus la quantité de matière est petite. Clique sur un échantillon pour voir son calcul.")
      : c1texte("Même quantité de matière, masses différentes", "Les trois échantillons contiennent le même nombre d'entités. Celles du sucre sont les plus lourdes : sa masse est la plus grande. Clique sur un échantillon pour voir son calcul.")
  });
  if (S) S.svg.addEventListener("click", (e) => { const g = c1cible(e); if (g) { sel = +g.getAttribute("data-e"); S.maj(); } });
}

/* ------------------------------------------------------------------ */
/* e. Le volume molaire : trois gaz différents, le même volume          */
/* ------------------------------------------------------------------ */
var C1_GAZ = [
  { n: "Dihydrogène", f: "H₂", M: 2, a: [[-9, 0, 9, "#fff"], [9, 0, 9, "#fff"]] },
  { n: "Dioxygène", f: "O₂", M: 32, a: [[-11, 0, 13, "#d4492f"], [11, 0, 13, "#d4492f"]] },
  { n: "Dioxyde de carbone", f: "CO₂", M: 44, a: [[-20, 0, 12, "#d4492f"], [20, 0, 12, "#d4492f"], [0, 0, 13, "#3d4b52"]] }
];
function initCh1Gaz(cfg) {
  let n = 1, v = 24;
  const YB = 590, X = [215, 590, 965], K = 430 / 72, L = 124;
  function scene(now) {
    v += (n * 24 - v) * 0.19;
    if (Math.abs(v - n * 24) < 0.05) v = n * 24;
    const yb = YB + 2, y = yb - v * K, t = now / 1000, nb = Math.round(n * 12);
    let s = labRoom(YB, 700);
    C1_GAZ.forEach((g, i) => {
      const x = X[i], h = v * K;
      s += labG(x, yb + 8, 1, labShadow(150)) + labR(x - L, yb - 460, 2 * L, 460, 0, "rgba(255,255,255,0.35)") + labR(x - L, y, 2 * L, h, 0, "rgba(255,247,236,0.75)");
      for (let q = 0; q <= 72; q += 6) s += c16line(x + L - 4, yb - q * K, x + L - (q % 12 ? 18 : 32), yb - q * K, LAB.ink, q % 12 ? 2 : 3.5, null, 0.7);
      for (let q = 12; q <= 72; q += 12) s += labT(x + L + 12, yb - q * K + 9, q, { size: 26 });
      /* vitesse d'agitation en 1/√M à une même température */
      const vit = 420 / Math.sqrt(g.M);
      for (let j = 0; j < nb; j++) {
        const a = c1alea(j, i) * 6.283, px = x - L + 30 + (2 * L - 60) * c1tri(c1alea(j, i + 3) * 2 + t * vit * (0.4 + Math.abs(Math.cos(a))) / 188 * (Math.cos(a) < 0 ? -1 : 1)), py = y + 24 + (h - 46) * c1tri(c1alea(j, i + 6) * 2 + t * vit * (0.4 + Math.abs(Math.sin(a))) / Math.max(60, h) * (Math.sin(a) < 0 ? -1 : 1));
        s += '<g transform="translate(' + c16f(px) + " " + c16f(py) + ") rotate(" + c16f(j * 47 + t * 40 * (j % 2 ? 1 : -1)) + ')">' + g.a.map((q) => c16dot(q[0], q[1], q[2], q[3], null, LAB.ink).replace('stroke-width="3"', 'stroke-width="2"')).join("") + "</g>";
      }
      s += labP("M" + (x - L) + " " + (yb - 460) + " V" + yb + " H" + (x + L) + " V" + (yb - 460), null, LAB.line, 7);
      s += labR(x - 9, y - 58, 18, 40, 3, LAB.metal2) + labR(x - 46, y - 70, 92, 16, 8, LAB.metal2) + labR(x - L + 4, y - 22, 2 * L - 8, 24, 5, LAB.or);
      s += labT(x, 60, g.n + " " + g.f, { size: 34, anchor: "middle", weight: 700 }).replace("<text", "<text") + labT(x, 676, c1i("m") + " = " + c1nb(n * g.M, 1) + " g", { size: 40, anchor: "middle", hand: 1 });
    });
    return s + c16line(X[0] - L - 34, y, X[2] + L, y, LAB.red, 4, "14 12");
  }
  function fiche() {
    const N = c1cs(n, 3);
    return c1fiche(462, "Volume du gaz", labT(256, 58, "à 20 °C et 1013 hPa", { size: 32, anchor: "middle", fill: LAB.soft }) + labT(256, 132, c1i("V") + " = " + c1i("n") + " × " + c16s(c1i("V"), "m", 56), { size: 56, hand: 1, anchor: "middle" }) + labT(256, 202, "= " + N + " × 24,0", { size: 46, hand: 1, anchor: "middle" }) + c16line(34, 240, 478, 240, LAB.paper2, 4) + labT(256, 316, c1i("V") + " = " + c1cs(n * 24, 3) + " L", { size: 60, hand: 1, anchor: "middle", fill: C1.brun }) + labT(256, 362, "le même pour les trois gaz", { size: 30, anchor: "middle", weight: 700, fill: LAB.red }));
  }
  c1scene(cfg, {
    titre: "Trois gaz différents, même quantité de matière, même volume", h: 700, hf: 462, scene: scene, fiche: fiche,
    ctl: [{ type: "pas", nom: "Quantité de matière <em>n</em> (mol)", aria: "n", val: () => c1cs(n, 3), go: (d) => { n = Math.max(0.5, Math.min(3, n + d * 0.25)); }, lim: () => [n <= 0.5, n >= 3] }],
    texte: () => c1texte("Même quantité de matière, donc même volume", "Le volume ne dépend pas de la nature du gaz. La masse, elle, en dépend : m = n × M. Les tailles et le nombre de molécules dessinées sont symboliques.")
  });
}

/* ------------------------------------------------------------------ */
/* f. La concentration en quantité de matière                          */
/* ------------------------------------------------------------------ */
function initCh1Concentration(cfg) {
  let n = 0.05, V = 0.25, vn = n, vV = V;
  const YB = 590, X = 300, Z = 2.5;
  function scene(now) {
    vn += (n - vn) * 0.26; vV += (V - vV) * 0.26;
    const C = vn / vV, col = c1mix("#cfe6f3", "#2f7fbd", Math.sqrt(C)), fr = vV * 10 * 34 / 160, top = YB - (8 + 160 * fr) * Z, nb = Math.round(n * 600);
    let s = labRoom(YB, 700) + labG(X, YB + 6, Z, labShadow(100) + labBeaker(col, fr, 1));
    for (let i = 1; i < 5; i++) s += labT(X + 116, YB + 6 - i * 34 * Z + 10, i * 100 + " mL", { size: 28, anchor: "end", weight: 600 });
    for (let i = 0; i < nb; i++) s += c16dot(X - 165 + 330 * c1alea(i, 1) + 8 * Math.sin(now / 900 + i), top + 26 + (YB - 40 - top) * c1alea(i, 2) + 8 * Math.cos(now / 1000 + i * 2), 8, LAB.or, null, LAB.ink).replace('stroke-width="3"', 'stroke-width="2"');
    const lx = 880, ly = 282, R = 212, py = YB - 74;
    s += c16line(X - 70, py - 36, lx - R * 0.7, ly - R * 0.72, LAB.ink, 3, "10 9", 0.6) + c16line(X - 64, py + 36, lx - R * 0.45, ly + R * 0.9, LAB.ink, 3, "10 9", 0.6) + c16dot(X - 70, py, 36, "none").replace('fill="none"', 'fill="none" stroke="' + LAB.ink + '" stroke-width="5"');
    s += c1loupe(lx, ly, R, S0 + "Lp", c1entites(lx, ly, R, Math.max(1, Math.round(60 * n / V)), now, 1, 15), col) + labT(lx, ly + R + 50, "toujours le même volume observé", { size: 30, anchor: "middle", weight: 600 });
    s += labT(X, 676, "soluté : sulfate de cuivre", { size: 32, anchor: "middle", weight: 600 });
    return s;
  }
  function fiche() {
    return c1fiche(454, "Concentration", labT(64, 98, c1i("C") + " =", { size: 52, hand: 1 }) + c1frac(292, 82, c1i("n"), c16s(c1i("V"), "solution", 48), 48, 180) + labT(118, 236, "=", { size: 52, hand: 1 }) + c1frac(292, 220, c1cs(n, 2), c1cs(V, 2), 48, 150) + c16line(34, 300, 478, 300, LAB.paper2, 4) + labT(256, 358, c1i("C") + " = " + c1cs(n / V, 2) + " mol/L", { size: 52, hand: 1, anchor: "middle", fill: C1.brun }));
  }
  const S0 = cfg.containerId;
  let sens = "";
  c1scene(cfg, {
    titre: "Concentration d'une solution de sulfate de cuivre", repos: 8, h: 700, hf: 454, scene: scene, fiche: fiche,
    ctl: [
      { type: "pas", nom: "<em>n</em> (mol)", aria: "n", val: () => c1cs(n, 2), go: (d) => { n = Math.round(Math.max(0.01, Math.min(0.1, n + d * 0.01)) * 100) / 100; sens = d > 0 ? "n+" : "n-"; }, lim: () => [n <= 0.01, n >= 0.1] },
      { type: "pas", nom: "<em>V</em> (L)", aria: "V", val: () => c1cs(V, 2), go: (d) => { V = Math.round(Math.max(0.1, Math.min(0.4, V + d * 0.05)) * 100) / 100; sens = d > 0 ? "v+" : "v-"; }, lim: () => [V <= 0.1, V >= 0.4] }
    ],
    texte: () => {
      const T = { "": ["Que devient C si on change n, puis V ?", "Modifie une seule grandeur à la fois et observe la teinte et la loupe."], "n+": ["Plus de soluté dans le même volume : C augmente", "La solution est plus foncée et la loupe montre plus d'entités."], "n-": ["Moins de soluté dans le même volume : C diminue", "La solution est plus claire et la loupe montre moins d'entités."], "v+": ["Le même soluté dans un plus grand volume : C diminue", "Le nombre d'entités dans le bécher n'a pas changé : elles sont plus espacées."], "v-": ["Le même soluté dans un plus petit volume : C augmente", "Le nombre d'entités dans le bécher n'a pas changé : elles sont plus serrées."] }[sens];
      return c1texte(T[0], T[1]);
    }
  });
}

/* ------------------------------------------------------------------ */
/* g. La dilution : la quantité de matière prélevée se conserve         */
/* ------------------------------------------------------------------ */
function initCh1Dilution(cfg) {
  const P = [5, 10, 20, 25], F = [50, 100, 250], CM = 0.1, YB = 590, U = cfg.containerId;
  let ip = 2, jf = 1, t0 = null;
  function scene(now) {
    if (t0 === null) t0 = now;
    const t = (now - t0) / 1000, Vm = P[ip], Vf = F[jf], f = Vf / Vm, vers = c16ease((t - 0.9) / 1.6), eau = c16ease((t - 2.8) / 2.2), nb = Vm;
    const frac = vers * (1 / f + (1 - 1 / f) * eau), C = frac > 0 ? 1 / (1 + (f - 1) * eau) : 1, kf = 0.88 * Math.cbrt(Vf / 100), X = [165, 530, 860];
    const teinte = (c) => c1mix("#d3e7f2", C1.mere, Math.pow(c, 0.55));
    let s = labRoom(YB, 700);
    /* solution mère */
    s += labG(X[0], YB + 8, 0.78, labShadow(112) + c1fiole(U + "m", C1.mere, 1, { bouchon: 1 }));
    /* prélèvement */
    s += labG(X[1], YB - 34, 0.9, labPipette(C1.mere, 1 - vers, U + "p"));
    const dansPip = Math.round(nb * (1 - vers));
    for (let i = 0; i < dansPip; i++) {
      const yy = -(20 + 370 * (1 - vers) * (i + 0.5) / nb), w = yy < -192 && yy > -294 ? 22 : 4;
      s += c16dot(X[1] + 0.9 * w * (2 * c1alea(i, 4) - 1), YB - 34 + 0.9 * yy, 6, LAB.or, null, LAB.ink).replace('stroke-width="3"', 'stroke-width="2"');
    }
    s += labT(X[1] + 34, 206, "trait de jauge", { size: 28, fill: LAB.red });
    s += c16arrow(X[0] + 118, 420, X[1] - 62, 420, LAB.ink, 7, 26) + c16arrow(X[1] + 62, 420, X[2] - 128 * kf - 10, 420, LAB.ink, 7, 26);
    /* solution fille : les entités restent les mêmes, leur espacement augmente */
    let d = "";
    const lv = c1niveau(frac, 0), haut = Math.max(lv, -196);
    for (let i = 0; i < nb - dansPip; i++) {
      const y = haut + 12 + (-18 - haut - 12) * c1alea(i, 7), w = y < -150 ? 46 : 82;
      d += c16dot((2 * c1alea(i, 8) - 1) * w + 4 * Math.sin(now / 800 + i), y + 4 * Math.cos(now / 900 + i * 2), c16f(6 / kf), LAB.or, null, LAB.ink).replace('stroke-width="3"', 'stroke-width="' + c16f(2 / kf) + '"');
    }
    s += labG(X[2], YB + 8, kf, labShadow(112) + c1fiole(U + "f", teinte(C), frac, { dedans: d }));
    if (eau > 0 && eau < 1) s += labP("M" + X[2] + " " + c16f(YB + 8 - 470 * kf) + " V" + c16f(YB + 8 + lv * kf), null, "#eaf6fc", 9) + labT(X[2] + 40, c16f(Math.max(40, YB + 8 - 450 * kf)), "eau distillée", { size: 30, weight: 600, fill: "#2b6a98" });
    /* loupes : même volume observé dans les deux solutions */
    s += c1loupe(X[0], 128, 88, U + "l1", c1entites(X[0], 128, 88, 48, now, 1, 8), C1.mere);
    if (frac > 0) s += c1loupe(1082, 300, 88, U + "l2", c1entites(1082, 300, 88, Math.max(1, Math.round(48 * C)), now, 2, 8), teinte(C)) + c16line(X[2] + 88 * kf, YB - 80, 1050, 384, LAB.ink, 3, "10 9", 0.6);
    s += labT(X[0], 676, "solution mère", { size: 34, anchor: "middle", weight: 700 }) + labT(X[1], 676, "pipette " + c1nb(Vm, 1) + " mL", { size: 34, anchor: "middle", weight: 700 }) + labT(X[2] + 30, 676, "solution fille " + c1nb(Vf, 1) + " mL", { size: 34, anchor: "middle", weight: 700 });
    return s;
  }
  function fiche() {
    const Vm = P[ip], Vf = F[jf], f = Vf / Vm, z = 40, mm = c1cs(CM * Vm, 2);
    const v = (a, b) => c16s(c1i(a), b, z);
    return c1fiche(560, "Facteur " + c1i("F") + " = " + c1cs(f, 2),
      labT(34, 92, c1i("F") + " =", { size: 46, hand: 1 }) + c1frac(182, 78, c16s(c1i("V"), "f", 44), c16s(c1i("V"), "m", 44), 44, 72) + labT(236, 92, "=", { size: 46, hand: 1 }) + c1frac(374, 78, c1nb(Vf, 1), c1nb(Vm, 1), 44, 130) +
      c16line(34, 150, 478, 150, LAB.paper2, 4) + labT(34, 206, v("C", "m") + " = 0,10 mol/L", { size: z, hand: 1 }) + labT(34, 264, v("C", "f") + " = " + c1cs(CM / f, 2) + " mol/L", { size: z, hand: 1, fill: C1.brun }) +
      c16line(34, 300, 478, 300, LAB.paper2, 4) + labT(34, 346, "Soluté, en mmol :", { size: 30, fill: LAB.soft }) + labT(34, 400, v("n", "m") + " = " + c1nb(CM * Vm, Vm === 25 ? 1 : 1) + " prélevé", { size: 36, hand: 1 }) + labT(34, 452, v("n", "f") + " = " + c1nb(CM * Vm, 1) + " dans la fiole", { size: 36, hand: 1, fill: C1.brun }));
  }
  c1scene(cfg, {
    titre: "Dilution d'une solution mère", repos: 9, relance: () => { t0 = null; }, h: 700, hf: 560, scene: scene, fiche: fiche,
    ctl: [
      { type: "choix", nom: "Pipette (mL)", noms: P.map(String), val: () => ip, set: (i) => { ip = i; t0 = null; } },
      { type: "choix", nom: "Fiole (mL)", noms: F.map(String), val: () => jf, set: (i) => { jf = i; t0 = null; } },
      { type: "btn", nom: "▶ Diluer", go1: 1, go: () => { t0 = null; } }
    ],
    texte: () => { const f = F[jf] / P[ip]; return c1texte("Volume multiplié par " + c1cs(f, 2) + ", concentration divisée par " + c1cs(f, 2), "On n'ajoute que de l'eau : tout le soluté prélevé se retrouve dans la fiole. La quantité de matière est conservée, les entités sont seulement plus espacées."); }
  });
}

/* ------------------------------------------------------------------ */
/* h. Le protocole de la dilution, geste par geste                     */
/* ------------------------------------------------------------------ */
var C1_ETAPES = [
  { t: "Prélever la solution mère dans un bécher dédié", d: "Verse une quantité suffisante de solution mère du flacon d'origine dans un bécher propre et sec, réservé à cet usage. C'est dans <strong>ce bécher</strong> que tu prélèveras ensuite à la pipette.", m: ["Flacon de solution mère", "Bécher propre et sec"], v: "Ne jamais plonger la pipette dans le flacon d'origine : la moindre impureté contaminerait tout le stock de solution mère." },
  { t: "Prélever le volume de solution mère à la pipette jaugée", d: "À l'aide d'une <strong>propipette</strong> (jamais à la bouche), prélève dans le bécher le volume calculé, avec une pipette jaugée adaptée.", m: ["Pipette jaugée", "Propipette (poire)"], v: "Vise avec le <strong>bas du ménisque</strong>, l'œil à hauteur du trait, pour éviter une erreur de parallaxe." },
  { t: "Transférer dans la fiole jaugée", d: "Laisse couler le contenu de la pipette dans la fiole jaugée, <strong>pointe posée contre la paroi</strong> du col, pour éviter les éclaboussures.", m: ["Pipette jaugée", "Fiole jaugée"], v: "Ne souffle jamais dans la pipette pour évacuer la dernière goutte : elle est déjà prise en compte dans le jaugeage." },
  { t: "Ajouter de l'eau distillée aux 2/3 et homogénéiser", d: "Ajoute de l'eau distillée à la <strong>pissette</strong> jusqu'aux deux tiers environ de la fiole, bouche, puis agite par mouvements circulaires doux.", m: ["Pissette d'eau distillée", "Bouchon de la fiole"], v: "Ne remplis pas encore jusqu'au trait : il faut garder de la place pour l'ajuster à l'étape suivante." },
  { t: "Ajuster précisément au trait de jauge", d: "Complète au <strong>compte-gouttes</strong> jusqu'à ce que le bas du ménisque soit tangent au trait de jauge, l'œil à l'horizontale du trait.", m: ["Compte-gouttes", "Eau distillée"], v: "Avance goutte à goutte à l'approche du trait : un excès, même minime, oblige à tout recommencer." },
  { t: "Boucher et homogénéiser par retournement", d: "Bouche la fiole jaugée et retourne-la une dizaine de fois, en maintenant fermement le bouchon.", m: ["Fiole jaugée bouchée"], v: "Sans homogénéisation suffisante, la concentration n'est pas la même partout dans la fiole." }
];
function initCh1Protocole(cfg) {
  let k = 0, t0 = null;
  const U = cfg.containerId, YB = 710, H = 820;
  /* ménisque vu à la loupe ; e = écart au trait (0 : ajusté) */
  function menisque(x, y, r, e, col, id) {
    const g = 58, l = y + e;
    return c1loupe(x, y, r, id, labR(x - g, y - r, 2 * g, 2 * r, 0, "#fff") + labP("M" + (x - g) + " " + c16f(l - 30) + " Q" + x + " " + c16f(l + 30) + " " + (x + g) + " " + c16f(l - 30) + " V" + (y + r) + " H" + (x - g) + "Z", col) + c16line(x - g, y - r, x - g, y + r, LAB.line, 7) + c16line(x + g, y - r, x + g, y + r, LAB.line, 7) + c16line(x - g, y, x + g, y, LAB.red, 6), LAB.wall2) +
      labT(x, y + r + 48, Math.abs(e) < 2 ? "bas du ménisque sur le trait ✓" : "pas encore au trait", { size: 30, anchor: "middle", weight: 700, fill: Math.abs(e) < 2 ? "#23705c" : LAB.red });
  }
  const pip = (x, y, z, col, fr, id) => labG(x, y, z, labPipette(col, fr, id));
  const SC = [
    (t, now) => {
      const p = c16ease((t % 5 - 0.5) / 2.6), co = t % 5 > 0.45 && t % 5 < 3.1;
      let s = labG(700, YB + 8, 1.6, labShadow(100) + labBeaker(C1.mere, 0.55 * p, 1));
      if (co) s += labP("M664 300 C692 306 700 340 700 " + c16f(YB - 14 - 140 * p), null, C1.mere, 17);
      s += '<g transform="translate(362 388) rotate(74)">' + c1flacon(U + "fl", C1.mere, 0.62 - 0.16 * p, 74) + "</g>";
      return s + labG(300, YB + 8, 1, labShadow(56) + labR(-44, -40, 88, 40, 8, LAB.ink)) + labT(300, 800, "bouchon", { size: 32, anchor: "middle", weight: 600 }) + labT(700, 800, "bécher dédié", { size: 34, anchor: "middle", weight: 700 }) + labT(860, 330, "jamais de pipette", { size: 32, weight: 700, fill: LAB.red }) + labT(860, 372, "dans le flacon", { size: 32, weight: 700, fill: LAB.red });
    },
    (t) => {
      const p = c16ease((t - 0.4) / 2.6), y = YB - 30, tr = y - 400 * 1.06;
      return labG(400, YB + 8, 1.6, labShadow(100) + labBeaker(C1.mere, 0.55 - 0.08 * p, 1)) + pip(400, y, 1.06, C1.mere, p, U + "p2") + c16line(172, tr, 372, tr, LAB.ink, 3.5, "12 10") + c1oeil(118, tr) + labT(118, tr + 80, "œil au niveau", { size: 30, anchor: "middle" }) + labT(118, tr + 116, "du trait", { size: 30, anchor: "middle" }) + labT(470, 100, "propipette", { size: 32, weight: 600 }) + labT(446, 392, "pipette jaugée", { size: 32, weight: 600 }) + c16line(430, tr, 660, tr, LAB.ink, 3, "10 9", 0.6) + menisque(860, tr, 180, 190 * (1 - p), C1.mere, U + "l2");
    },
    (t) => {
      const p = c16ease((t - 0.5) / 3), R = 14, z = 0.86;
      /* fiole inclinée : la pointe de la pipette touche la paroi du col */
      return '<g transform="translate(520 ' + (YB + 2) + ") rotate(" + R + ") scale(" + z + ')">' + labShadow(90) + c1fiole(U + "f3", C1.mere, 0.2 * p, { rot: R }) + "</g>" + pip(622, 394, 0.64, C1.mere, 1 - p, U + "p3") + (p > 0.02 && p < 0.98 ? labP("M624 396 Q600 470 566 " + c16f(YB - 60), null, C1.mere, 5) : "") +
        c16line(640, 380, 780, 330, LAB.ink, 3) + labT(792, 326, "pointe contre la paroi", { size: 32, weight: 700 }) + labT(792, 366, "écoulement sans à-coup", { size: 30, fill: LAB.soft }) + labT(560, 800, "fiole jaugée, légèrement inclinée", { size: 34, anchor: "middle", weight: 700 });
    },
    (t, now) => {
      const p = c16ease((t - 0.4) / 2.6), ag = t > 3.4, rot = ag ? 7 * Math.sin(now / 170) : 0, jet = t > 0.35 && t < 3;
      const col = c1mix(C1.mere, C1.fille, p);
      let s = "";
      if (jet) s += labP("M590 196 Q700 160 716 250 V" + c16f(YB - 60 - 120 * p), null, "#eaf6fc", 10);
      s += labG(716, YB + 8, 1.06, labShadow(112)) + '<g transform="translate(716 ' + (YB + 4) + ") rotate(" + c16f(rot) + ') scale(1.06)">' + c1fiole(U + "f4", col, 0.2 + 0.47 * p, { rot: rot, bouchon: ag }) + "</g>";
      /* pissette */
      s += labG(330, ag ? YB + 6 : 560, 1.15, (ag ? labShadow(90) : "") + labP("M-86 -16 V-190 Q-86 -226 -36 -236 H36 Q86 -226 86 -190 V-16 Q86 0 68 0 H-68 Q-86 0 -86 -16Z", "#fff", LAB.line, 5) + labP("M-81 -120 H81 V-16 Q81 -4 68 -4 H-68 Q-81 -4 -81 -16Z", C1.eau) + labR(-40, -274, 80, 42, 8, LAB.bl) + labP("M0 -270 V-300 Q0 -330 34 -330 H60 L" + (ag ? "150 -300" : "222 -316"), null, LAB.bl, 9) + labT(0, -160, "eau", { size: 30, anchor: "middle", weight: 700 }) + labT(0, -126, "distillée", { size: 30, anchor: "middle", weight: 700 }));
      if (ag) s += labP("M596 640 C560 742 868 742 834 640", null, LAB.red, 7) + labP("M818 662 L834 636 L852 660", null, LAB.red, 7) + labT(870, 470, "agitation circulaire", { size: 32, weight: 700, fill: LAB.red });
      const y = YB + 4 + c1niveau(0.67, 0) * 1.06;
      return s + c16line(842, y, 900, y, LAB.ink, 3) + labT(912, y + 11, "2/3 environ", { size: 34, weight: 700 }) + labT(330, 800, "pissette", { size: 34, anchor: "middle", weight: 700 });
    },
    (t) => {
      const g = Math.min(5, Math.floor(t / 0.8)), p = g / 5, q = (t / 0.8) % 1, Z = 1.06, X = 430, tr = YB + 6 - 330 * Z, m = YB + 6 - 440 * Z, y0 = -262 - 68 * p;
      let s = labG(X, YB + 6, Z, labShadow(112) + c1fiole(U + "f5", C1.fille, 1, { dedans: "" }).replace(/(<rect x="-520" y=")[^"]*/, "$1" + c16f(y0)));
      s += labG(X, m - 26, 1, labP("M-3 0 L-12 -44 V-112 H12 V-44 L3 0Z", "rgba(255,255,255,0.85)", LAB.line, 4) + labP("M-9 -44 H9 V-84 H-9Z", C1.eau) + labP("M-16 -108 H16 V-128 Q26 -140 22 -164 Q0 -184 -22 -164 Q-26 -140 -16 -128Z", LAB.or));
      if (g < 5) s += labP("M" + X + " " + c16f(m - 22 + (tr - m + 40) * q * q) + " q9 14 0 21 q-9 -7 0 -21Z", "#2b6a98");
      return s + c16line(172, tr, X - 32, tr, LAB.ink, 3.5, "12 10") + c1oeil(118, tr) + labT(118, tr + 80, "œil au niveau", { size: 30, anchor: "middle" }) + labT(118, tr + 116, "du trait", { size: 30, anchor: "middle" }) + c16line(X + 32, tr, 676, tr, LAB.ink, 3, "10 9", 0.6) + menisque(870, tr, 180, 130 * (1 - p), C1.fille, U + "l5") + labT(X + 44, m - 90, "compte-gouttes", { size: 32, weight: 600 }) + labT(X, 800, "fiole jaugée", { size: 34, anchor: "middle", weight: 700 });
    },
    (t) => {
      const c = t % 5, a = c < 0.6 ? 0 : c < 1.9 ? 180 * c16ease((c - 0.6) / 1.3) : c < 2.8 ? 180 : c < 4.1 ? 180 - 180 * c16ease((c - 2.8) / 1.3) : 0;
      return '<g transform="translate(560 400) rotate(' + c16f(a) + ') translate(0 236)">' + c1fiole(U + "f6", C1.fille, 1, { rot: a, bouchon: 1 }) + "</g>" +
        labP("M300 540 A280 280 0 0 1 330 220", null, LAB.red, 8) + labP("M304 238 L332 216 L338 252", null, LAB.red, 8) + labP("M820 260 A280 280 0 0 1 790 580", null, LAB.red, 8) + labP("M816 562 L788 584 L782 548", null, LAB.red, 8) +
        labT(872, 392, "une dizaine", { size: 34, weight: 700, fill: LAB.red }) + labT(872, 434, "de retournements", { size: 34, weight: 700, fill: LAB.red }) + labT(560, 800, "solution fille homogène", { size: 34, anchor: "middle", weight: 700 });
    }
  ];
  const aller = (i) => { k = Math.max(0, Math.min(5, i)); t0 = null; };
  c1scene(cfg, {
    titre: "Protocole de la dilution en six étapes", repos: 14.3, relance: () => { t0 = null; }, h: H, hf: 430, deckW: "78%",
    scene: (now) => { if (t0 === null) t0 = now; return labRoom(YB, H) + SC[k]((now - t0) / 1000, now); },
    fiche: () => {
      let b = c16dot(82, 82, 46, LAB.ink) + labT(82, 100, k + 1, { size: 52, anchor: "middle", fill: "#fff", hand: 1 }) + labT(150, 98, "étape " + (k + 1) + " sur 6", { size: 38, hand: 1, fill: LAB.soft }) + c16line(34, 156, 478, 156, LAB.paper2, 4) + labT(34, 206, "Matériel", { size: 32, weight: 700, fill: C1.brun });
      C1_ETAPES[k].m.forEach((m, i) => { b += c16dot(46, 249 + i * 50, 7, LAB.or) + labT(68, 260 + i * 50, m, { size: 32 }); });
      return c1fiche(430, "Dilution", b);
    },
    ctl: [
      { type: "btn", nom: "◀ Précédent", go: () => aller(k - 1), off: () => k === 0 },
      { type: "choix", noms: ["1", "2", "3", "4", "5", "6"], val: () => k, set: aller },
      { type: "btn", nom: "Suivant ▶", go: () => aller(k + 1), off: () => k === 5 },
      { type: "btn", nom: "↺ Revoir", go: () => { t0 = null; } }
    ],
    texte: () => { const e = C1_ETAPES[k]; return c1texte((k + 1) + ". " + e.t, e.d, e.v); }
  });
}
