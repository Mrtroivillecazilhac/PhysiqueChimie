/* ============================================================
   S4 : LA BOÎTE À OUTILS DES SCÈNES ANIMÉES DE 4ème
   Même style illustré que la 1ère (couleurs LAB, à charger après
   animations-ch16.js) : décor à gauche (560 de large), fiche crème à droite.
     S4.scene(id, { h, decor, sol, titre, dessin, fiche })
       dessin({ t, dt, e }) renvoie le SVG de la scène, refait à chaque image :
         t : temps en secondes ; dt : durée de l'image ;
         e(valeur, cible, k) : rapproche en douceur une valeur de sa cible
       fiche() renvoie { titre, l: [lignes] } (voir la fonction carte)
     decor : "labo", "herbe", "route", "ciel", "mur", "nuit" (ou une fonction)
   La scène ne tourne que lorsqu'elle est visible à l'écran.
   ============================================================ */
const S4 = (() => {
  const C = {
    encre: LAB.ink, doux: LAB.soft, trait: LAB.line, papier: LAB.paper, papier2: LAB.paper2, or: LAB.or, or2: LAB.or2, brun: "#b4500f",
    bleu: "#2f7fbd", ciel: LAB.bl, pale: LAB.bl2, rouge: LAB.red, vert: "#2a8060", feuille: "#7fb069", jaune: "#f2c23e", violet: "#8e62ad",
    metal: LAB.metal, metal2: LAB.metal2, blanc: "#ffffff", nuit: "#1f3350", bois: "#a8713f", peau: "#eab58c", herbe: "#a9cf98", route: "#8d99a3"
  };
  const W = 560, FX = 574, FY = 18, FL = 234, LARGE = 826;
  const calme = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = id => document.getElementById(id);
  const borne = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lisse = x => { x = borne(x); return x * x * (3 - 2 * x); };
  const mix = (a, b, p) => a + (b - a) * p;
  const nb = (x, d = 0) => c16nb(Number(x), d);
  let sombre = false; // vrai pendant le dessin d'une scène de nuit : les textes passent en clair

  /* ---------- dessins de base ---------- */
  // T : étiquette ; o.h : police LaTeX grasse ; o.i : LaTeX italique ; o.s taille, o.c couleur, o.a ancrage
  const T = (x, y, s, o = {}) =>
    `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" font-size="${o.s || (o.h || o.i ? 19 : 15.5)}" fill="${o.c || (sombre ? "#f4efe2" : C.encre)}" font-family="${o.h || o.i ? "LMRoman,Georgia,serif" : "Space Grotesk,Segoe UI,sans-serif"}" text-anchor="${o.a || "middle"}" font-weight="${o.w || (o.h ? 700 : o.i ? 400 : 600)}"${o.i ? ' font-style="italic"' : ""}${o.o !== undefined ? ` opacity="${o.o}"` : ""}>${s}</text>`;
  const i = s => `<tspan font-style="italic" font-weight="400">${s}</tspan>`;
  const ligne = (x1, y1, x2, y2, c = C.trait, w = 2, plus = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${plus}/>`;
  const rond = (x, y, r, c, plus = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${plus}/>`;
  const oval = (x, y, rx, ry, c, plus = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" ${plus}/>`;
  const rect = (x, y, w, h, c, plus = "") => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" fill="${c}" ${plus}/>`;
  const trait = (d, c = C.trait, w = 2, plus = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${plus}/>`;
  const forme = (d, c, plus = "") => `<path d="${d}" fill="${c}" ${plus}/>`;
  const groupe = (tr, s, plus = "") => `<g transform="${tr}" ${plus}>${s}</g>`;
  const ombre = (x, y, r, c = "rgba(33,52,61,0.18)") => oval(x, y, r, 5, c);
  function fleche(x1, y1, x2, y2, c = C.or, w = 4) {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 1) return "";
    const ux = (x2 - x1) / L, uy = (y2 - y1) / L, t = Math.min(L, 5 + w * 2.4), l = t * 0.55, bx = x2 - ux * t, by = y2 - uy * t;
    return (L > t ? `<line x1="${x1}" y1="${y1}" x2="${bx + ux}" y2="${by + uy}" stroke="${c}" stroke-width="${w}"/>` : "") +
      `<polygon points="${x2},${y2} ${bx - uy * l},${by + ux * l} ${bx + uy * l},${by - ux * l}" fill="${c}"/>`;
  }
  const points = (l, d, c, op = 1) => `<path d="${l.map(p => `M${p[0].toFixed(1)} ${p[1].toFixed(1)}h0`).join("")}" stroke="${c}" stroke-width="${d}" stroke-linecap="round" opacity="${op}"/>`;
  // bille ou atome, avec un reflet
  const boule = (x, y, r, c, lettre) => {
    x = +x; y = +y; r = +r;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}" stroke="${C.encre}" stroke-width="${r > 20 ? 2.5 : 1.5}"/>` +
      (r > 9 ? oval((x - r * 0.32).toFixed(1), (y - r * 0.5).toFixed(1), r * 0.3, r * 0.17, "#fff", `opacity="0.45" transform="rotate(-20 ${x} ${y})"`) : "") +
      (lettre ? T(x, y + r * 0.36, lettre, { s: r * 0.95, c: c === "#ffffff" ? C.encre : "#fff", w: 700 }) : "");
  };
  const COUL = { O: "#d4492f", H: "#ffffff", N: "#4b91c3", C: "#3d4b52", Cl: "#4f9d69" };
  const atome = (x, y, r, el, lettre = true) => boule(x, y, r, COUL[el], lettre ? el : "");

  /* ---------- décors ---------- */
  const ETOILES = Array.from({ length: 80 }, (_, k) => [(k * 197.3) % LARGE, (k * 113.7 + (k % 7) * 31) % 345]);
  const nuage = (x, y, k = 1, c = "#fff") => groupe(`translate(${x} ${y}) scale(${k})`, forme("M-34 12Q-46 12 -44 1Q-41 -9 -28 -7Q-23 -22 -7 -19Q6 -30 18 -17Q36 -19 36 -3Q47 1 41 12Z", c));
  const arbre = (x, y, k = 1) => groupe(`translate(${x} ${y}) scale(${k})`, rect(-4, -34, 8, 34, C.bois) + forme("M0 -96Q24 -86 24 -58Q24 -28 0 -26Q-24 -28 -24 -58Q-24 -86 0 -96Z", C.feuille) + forme("M0 -96Q24 -86 24 -58Q24 -28 0 -26Q12 -44 10 -66Q8 -86 0 -96Z", "rgba(33,52,61,0.12)"));
  const paillasse = (y, h) => rect(0, y - 9, LARGE, 26, LAB.top) + rect(0, y + 17, LARGE, h - y, LAB.front) + rect(0, y + 17, LARGE, 3, LAB.edge);
  const DECORS = {
    mur: (y, h) => rect(0, 0, LARGE, h, LAB.wall),
    labo: (y, h) => rect(0, 0, LARGE, h, LAB.wall) + rect(0, y - 72, LARGE, 72, LAB.wall2) + paillasse(y, h),
    ciel: (y, h) => rect(0, 0, LARGE, h, LAB.wall) + nuage(120, 44, 0.8) + nuage(430, 30, 0.65),
    herbe: (y, h) => DECORS.ciel(y, h) + rect(0, y - 46, LARGE, 50, LAB.wall2) + rect(0, y, LARGE, h, C.herbe) + rect(0, y, LARGE, 3, "#8fbd7d"),
    route: (y, h) => DECORS.ciel(y, h) + rect(0, y - 26, LARGE, 30, C.herbe) + rect(0, y - 8, LARGE, 44, C.route) + rect(0, y - 8, LARGE, 3, "#fff", 'opacity="0.7"') + rect(0, y + 36, LARGE, h, C.herbe),
    nuit: (y, h) => rect(0, 0, LARGE, h, C.nuit) + points(ETOILES, 1.8, "#fff", 0.4)
  };

  /* ---------- la fiche crème ----------
     lignes : { p } petit texte ; { l, c } texte gras ; { f } formule ; { r } résultat ; { fr: [gauche, haut, bas] } fraction ;
     { kv: [nom, valeur, couleur] } ; { sep: 1 } ; { v, non } verdict encadré ; { b: 0 à 1, c } barre ; { g: y => svg, h } dessin libre */
  const nu = s => String(s).replace(/<[^>]*>/g, "").replace(/&\w+;/g, "x");
  function coupe(s, n) { const l = [""]; for (const m of String(s).replace(/ (?=[?!:;])/g, "\u00a0").split(" ")) { const k = l.length - 1; if (l[k] && nu(l[k] + " " + m).length > n) l.push(m); else l[k] += (l[k] ? " " : "") + m; } return l; }
  function carte(f) {
    const x = FX + 17, cx = FX + FL / 2, xd = FX + FL - 17;
    let y = FY + 50, s = "";
    const taille = (t, max) => Math.min(max, 200 / (nu(t).length * 0.53));
    for (const q of f.l.filter(Boolean)) {
      if (q.p) for (const m of coupe(q.p, 27)) { s += T(x, y + 13, m, { s: 14.5, a: "start", c: C.doux }); y += 19; }
      else if (q.l) for (const m of coupe(q.l, 25)) { s += T(x, y + 15, m, { s: 15.5, a: "start", c: q.c || C.encre, w: 700 }); y += 21; }
      else if (q.f) { s += T(cx, y + 21, q.f, { s: taille(q.f, 22), h: 1, c: q.c || C.encre }); y += 31; }
      else if (q.r) { s += T(cx, y + 27, q.r, { s: taille(q.r, q.s || 29), h: 1, c: q.c || C.brun }); y += 39; }
      else if (q.fr) { const w = Math.max(...q.fr.slice(1).map(z => nu(z).length)) * 10 + 16, g = nu(q.fr[0]).length * 10 + 8, x0 = cx - (w + g) / 2; s += T(x0, y + 32, q.fr[0], { s: 22, h: 1, a: "start" }) + T(x0 + g + w / 2, y + 18, q.fr[1], { s: 20, h: 1 }) + T(x0 + g + w / 2, y + 45, q.fr[2], { s: 20, h: 1 }) + ligne(x0 + g, y + 25, x0 + g + w, y + 25, C.encre, 2); y += 54; }
      else if (q.kv) { s += T(x, y + 16, q.kv[0], { s: 15, a: "start", c: C.encre }) + T(xd, y + 17, q.kv[1], { s: 18, h: 1, a: "end", c: q.kv[2] || C.encre }); y += 26; }
      else if (q.sep) { s += ligne(x, y + 6, xd, y + 6, LAB.paper2, 2); y += 14; }
      else if (q.v) { const m = coupe(q.v, 23), h = 12 + m.length * 20; s += rect(x - 3, y + 4, FL - 28, h, q.non ? "#f6d9cd" : "#cfe6d3", `rx="6" stroke="${q.non ? C.rouge : C.vert}" stroke-width="1.5"`); m.forEach((z, k) => { s += T(cx, y + 24 + k * 20, z, { s: 16.5, h: 1, c: q.non ? "#8f2c17" : "#1d5c45" }); }); y += h + 12; }
      else if (q.b !== undefined) { s += rect(x, y + 4, FL - 34, 11, LAB.paper2, 'rx="5.5"') + rect(x, y + 4, Math.max(11, (FL - 34) * borne(q.b)), 11, q.c || C.or, 'rx="5.5"'); y += 25; }
      else if (q.g) { s += q.g(y, x, cx, xd); y += q.h; }
    }
    const h = y - FY + 10;
    return [rect(FX + 4, FY + 5, FL, h, "rgba(33,52,61,0.2)", 'rx="7"') + rect(FX, FY, FL, h, C.papier, 'rx="7"') + forme(`M${FX} ${FY + 36}V${FY + 7}Q${FX} ${FY} ${FX + 7} ${FY}H${FX + FL - 7}Q${FX + FL} ${FY} ${FX + FL} ${FY + 7}V${FY + 36}Z`, C.or2) + T(x, FY + 25, f.titre, { s: Math.min(19, 200 / (nu(f.titre).length * 0.54)), h: 1, a: "start", c: C.encre }) + s, h];
  }

  /* ---------- la scène ---------- */
  function scene(svgId, o) {
    const svg = $(svgId), cadre = svg.parentNode, reglages = svg.closest(".scene4").querySelector(".anim-controls");
    const bas = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    bas.setAttribute("class", "scene4-fiche"); bas.setAttribute("aria-hidden", "true"); cadre.after(bas);
    svg.setAttribute("role", "img"); svg.setAttribute("aria-label", o.titre || "");
    svg.innerHTML = "<g></g><g></g><g></g><g></g>";
    const [gDecor, gScene, gLibre, gFiche] = svg.children;
    let vS = null, vF = null, vD = null, raf = 0, avant = null, etroit = null, bouton = null;
    const sc = { svg, t: 0, pause: calme && o.pause !== false, visible: false, libre: gLibre };

    function rendu(dt, saut) {
      const d = typeof o.decor === "function" ? o.decor() : o.decor || "labo", y = (typeof o.sol === "function" ? o.sol() : o.sol) || 236, h = o.h || 300;
      if (d + y !== vD) { gDecor.innerHTML = (DECORS[d] || DECORS.mur)(y, h); vD = d + y; }
      sombre = d === "nuit";
      const s = o.dessin({ t: sc.t, dt, e: (v, c, k = 7) => (saut ? c : c + (v - c) * Math.exp(-k * dt)) });
      sombre = false;
      if (s !== vS) gScene.innerHTML = vS = s;
      const f = carte(o.fiche());
      if (f[0] !== vF) { vF = f[0]; poseFiche(f[1]); }
    }
    function poseFiche(hf) {
      if (hf) bas.dataset.h = hf;
      gFiche.innerHTML = etroit ? "" : vF;
      bas.innerHTML = etroit ? vF : "";
      bas.setAttribute("viewBox", `${FX - 6} ${FY - 6} ${FL + 16} ${+bas.dataset.h + 16}`);
    }
    function taille() {
      const l = cadre.clientWidth, n = l > 0 && l < 560;
      if (n === etroit) return;
      etroit = n;
      svg.setAttribute("viewBox", `0 0 ${n ? W : LARGE} ${o.h || 300}`);
      bas.style.display = n ? "block" : "none";
      if (vF !== null) poseFiche();
    }
    function boucle(ts) {
      if (!sc.visible || sc.pause) { raf = 0; avant = null; return; }
      const dt = avant === null ? 0 : Math.min(0.1, (ts - avant) / 1000);
      avant = ts; sc.t += dt; rendu(dt, false);
      raf = requestAnimationFrame(boucle);
    }
    const reveil = () => { if (!raf && sc.visible && !sc.pause) raf = requestAnimationFrame(boucle); };
    sc.maj = () => { if (!raf) rendu(0, true); };
    sc.relance = () => { sc.t = sc.pause ? (o.pose || 0) : 0; sc.maj(); };
    sc.met = p => {
      sc.pause = p;
      if (bouton) { bouton.textContent = p ? "▶ Lecture" : "❚❚ Pause"; bouton.setAttribute("aria-pressed", p); }
      reveil();
    };
    if (o.pause !== false) {
      let rangee = reglages.querySelector(".scene4-choix");
      if (!rangee) { rangee = document.createElement("div"); rangee.className = "toggle-row scene4-choix"; reglages.prepend(rangee); }
      bouton = document.createElement("button");
      bouton.type = "button"; bouton.className = "scene4-pause";
      bouton.addEventListener("click", () => sc.met(!sc.pause));
      rangee.appendChild(bouton);
    }
    sc.met(sc.pause);
    if (sc.pause) sc.t = o.pose || 0;
    taille(); rendu(0, true);
    if (typeof ResizeObserver === "function") new ResizeObserver(taille).observe(cadre);
    if (typeof IntersectionObserver === "function") new IntersectionObserver(es => { sc.visible = es[es.length - 1].isIntersecting; reveil(); }, { rootMargin: "60px" }).observe(svg);
    else { sc.visible = true; reveil(); }
    return sc;
  }

  // groupe de boutons : un seul actif à la fois
  function choix(ids, quand, depart = 0) {
    const bs = ids.map($);
    const marque = k => bs.forEach((b, j) => { b.classList.toggle("active-hist", k === j); b.setAttribute("aria-pressed", k === j); });
    bs.forEach((b, k) => b.addEventListener("click", () => { marque(k); quand(k); }));
    marque(depart);
    return marque;
  }
  // explication sous la scène : un titre en LaTeX, puis une phrase ou deux
  function texte(el, titre, corps) {
    const s = `<div class="scene4-t">${titre}</div><div>${corps}</div>`;
    if (el._s4 !== s) el.innerHTML = el._s4 = s;
  }

  /* ---------- objets réutilisés ---------- */
  // bécher complet : (x, y) coin haut gauche ; haut : hauteur de liquide ; dedans : dessin placé dans le liquide
  function becher(x, y, w, h, haut = 0, c = C.pale, dedans = "") {
    const f = `V${y + h - 11}Q${x} ${y + h} ${x + 11} ${y + h}H${x + w - 11}Q${x + w} ${y + h} ${x + w} ${y + h - 11}V`;
    let s = forme(`M${x} ${y}${f}${y}Z`, LAB.glass);
    if (haut > 1) { const t = y + h - haut, r = Math.min(11, haut); s += forme(`M${x + 2} ${t}Q${x + w / 2} ${t + 4} ${x + w - 2} ${t}V${y + h - r}Q${x + w - 2} ${y + h - 2} ${x + w - 11} ${y + h - 2}H${x + 11}Q${x + 2} ${y + h - 2} ${x + 2} ${y + h - r}Z`, c); }
    return s + dedans + trait(`M${x - 7} ${y - 3}Q${x} ${y - 2} ${x} ${y + 6}${f}${y}`, C.trait, 3) + ligne(x + 11, y + 20, x + 11, y + h - 26, "#fff", 4, 'opacity="0.8"');
  }
  // balance de la 1ère, posée en (x, y) ; le plateau est à y - 106 k
  const balance = (x, y, txt, k = 0.5) => labG(x, y, k, labBalance(txt));
  function loupe(id, cx, cy, r, s, fond = "#eaf4f9") {
    return `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>` + rond(cx + 3, cy + 4, r, "rgba(33,52,61,0.16)") + `<g clip-path="url(#${id})">${rond(cx, cy, r, fond)}${s}</g>` +
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.encre}" stroke-width="4"/>` + trait(`M${cx - r * 0.76} ${cy - r * 0.36}A${r * 0.84} ${r * 0.84} 0 0 1 ${cx - r * 0.32} ${cy - r * 0.77}`, "#fff", 4, 'opacity="0.75"');
  }
  // traits pointillés entre l'objet et la loupe
  const visee = (x, y, cx, cy, r) => { const a = Math.atan2(cy - y, cx - x), b = Math.acos(borne(r / Math.hypot(cx - x, cy - y))); return [1, -1].map(q => ligne(x, y, cx - r * Math.cos(a + q * b), cy - r * Math.sin(a + q * b), C.encre, 1.5, 'stroke-dasharray="5 5" opacity="0.6"')).join(""); };
  const panneau = (x, y, w, h, c = C.papier) => rect(x + 3, y + 4, w, h, "rgba(33,52,61,0.16)", 'rx="8"') + rect(x, y, w, h, c, 'rx="8"');
  function terre(x, y, r, rot = 0) {
    return rond(x, y, r, C.ciel) + groupe(`translate(${x} ${y}) rotate(${-rot}) scale(${r / 50})`,
      forme("M-6 -14Q8 -26 22 -20Q38 -14 34 2Q24 10 14 4Q2 6 -6 -14Z", "#8fc07e") + forme("M-14 8Q-4 10 -6 22Q-10 38 -22 34Q-36 24 -30 12Q-24 4 -14 8Z", "#8fc07e") + forme("M-34 -18Q-26 -30 -18 -24Q-16 -14 -26 -8Q-36 -8 -34 -18Z", "#8fc07e") + rond(0, 0, 5, "#f4f8f8")) +
      `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#a5cde6" stroke-width="1.5"/>`;
  }
  const soleil = (x, y, r, t = 0) => {
    let s = "";
    for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6 + t * 0.12, d = r + 6, l = r * (0.3 + 0.07 * Math.sin(t * 2 + k * 2)); s += ligne(x + d * Math.cos(a), y + d * Math.sin(a), x + (d + l) * Math.cos(a), y + (d + l) * Math.sin(a), C.jaune, Math.max(1.5, r * 0.11)); }
    return s + rond(x, y, r, C.jaune) + rond(x, y, r * 0.72, "#f8d56a");
  };
  const flamme = (x, y, h, t) => {
    const b = Math.sin(t * 9) * h * 0.06, w = h * 0.36, H = h * (1 + 0.06 * Math.sin(t * 13));
    return forme(`M${x} ${y}C${x - w * 1.3} ${y} ${x - w} ${y - H * 0.5} ${x + b} ${y - H}C${x + w * 0.5} ${y - H * 0.6} ${x + w * 1.4} ${y} ${x} ${y}Z`, C.or) +
      forme(`M${x} ${y}C${x - w * 0.7} ${y} ${x - w * 0.5} ${y - H * 0.28} ${x - b * 0.6} ${y - H * 0.58}C${x + w * 0.4} ${y - H * 0.3} ${x + w * 0.7} ${y} ${x} ${y}Z`, "#fbd77c");
  };
  // personnage, pieds en (x, y), hauteur h ; o.main : point visé par la main ; o.dos : regarde vers la gauche
  function perso(x, y, h, o = {}) {
    const c = o.c || C.ciel, bas = o.bas || "#33505f", r = h * 0.105, ep = y - h * 0.72, ha = y - h * 0.44, m = o.main || [x + h * 0.15, y - h * 0.42], g = o.dos ? -1 : 1;
    return ligne(x - h * 0.045, ha, x - h * 0.06, y - h * 0.03, bas, h * 0.085) + ligne(x + h * 0.045, ha, x + h * 0.06, y - h * 0.03, bas, h * 0.085) +
      ligne(x - h * 0.07, y - h * 0.015, x - h * 0.07 + g * h * 0.05, y - h * 0.015, C.encre, h * 0.05) + ligne(x + h * 0.05, y - h * 0.015, x + h * 0.05 + g * h * 0.05, y - h * 0.015, C.encre, h * 0.05) +
      ligne(x - g * h * 0.09, ep + h * 0.05, x - g * h * 0.15, y - h * 0.45, c, h * 0.065) +
      rect(x - h * 0.105, ep, h * 0.21, h * 0.32, c, `rx="${h * 0.06}"`) + ligne(x + g * h * 0.07, ep + h * 0.055, m[0], m[1], c, h * 0.065) + rond(m[0], m[1], h * 0.038, C.peau) +
      rect(x - h * 0.03, ep - h * 0.05, h * 0.06, h * 0.08, C.peau) + rond(x, ep - h * 0.13, r, C.peau) +
      forme(`M${x - r * 1.04} ${ep - h * 0.13}A${r * 1.04} ${r * 1.04} 0 0 1 ${x + r * 1.04} ${ep - h * 0.13}Q${x + g * r * 0.4} ${ep - h * 0.2} ${x - g * r * 0.55} ${ep - h * 0.17}Q${x - g * r * 0.7} ${ep - h * 0.1} ${x - g * r * 1.04} ${ep - h * 0.13}Z`, "#4a3326") + rond(x + g * r * 0.45, ep - h * 0.125, Math.max(1, h * 0.012), C.encre);
  }
  // voiture, roues posées en (x, y)
  function voiture(x, y, k = 1, roue = 0, c = C.ciel) {
    let s = oval(0, 1, 44, 4, "rgba(33,52,61,0.25)") + forme("M-42 -8V-20Q-41 -26 -31 -27L-19 -42Q-17 -45 -13 -45H10Q14 -45 17 -42L28 -27Q43 -26 44 -17V-8Z", c) + forme("M-42 -14H44V-8H-42Z", "rgba(33,52,61,0.16)");
    s += forme("M-23 -28L-15 -39H-4V-28ZM1 -28V-39H11L21 -28Z", "#e4f1f7") + rect(38, -22, 6, 5, C.jaune, 'rx="1.5"') + rect(-42, -22, 4, 5, C.rouge, 'rx="1"');
    for (const d of [-24, 25]) s += rond(d, -8, 9.5, C.encre) + rond(d, -8, 4.5, "#dbe7ed") + ligne(d - 4 * Math.cos(roue), -8 - 4 * Math.sin(roue), d + 4 * Math.cos(roue), -8 + 4 * Math.sin(roue), C.doux, 1.5);
    return groupe(`translate(${x} ${y}) scale(${k})`, s);
  }
  function ballon(x, y, r, rot = 0) {
    return groupe(`translate(${x} ${y}) rotate(${rot}) scale(${r / 20})`, rond(0, 0, 20, "#fff", `stroke="${C.encre}" stroke-width="1.6"`) + forme("M0 -7L6.7 -2.2L4.1 5.7H-4.1L-6.7 -2.2Z", C.encre) +
      [0, 72, 144, 216, 288].map(a => `<g transform="rotate(${a})"><path d="M0 -7V-13" stroke="${C.encre}" stroke-width="1.6"/><path d="M-6 -18.6L0 -12.5L6 -18.6Q0 -20.4 -6 -18.6Z" fill="${C.encre}"/></g>`).join(""));
  }
  const oeil = (x, y, k = 1) => groupe(`translate(${x} ${y}) scale(${k})`, forme("M-26 0Q-14 -22 14 -24Q30 -22 32 0Q30 22 14 24Q-14 22 -26 0Z", "#fff", `stroke="${C.encre}" stroke-width="2.5"`) + trait("M-15 -13Q-5 0 -15 13", C.bleu, 7) + trait("M-22 -6Q-17 0 -22 6", C.encre, 4) + trait("M-32 -8Q-14 -32 22 -33", C.encre, 3.5));

  /* ---------- particules : disques qui bougent et se cognent ---------- */
  function particules(n, r, boite, vit) {
    const cols = Math.max(1, Math.min(n, Math.floor(boite.w / (2 * r)))), pas = boite.w / cols;
    const lig = Math.ceil(n / cols), pasY = Math.min(2 * r * 1.4, boite.h / lig);
    const ps = Array.from({ length: n }, (_, i) => {
      const a = Math.random() * 2 * Math.PI;
      return { x: boite.x + pas * (i % cols + 0.5), y: boite.y + pasY * (Math.floor(i / cols) + 0.5), vx: vit * Math.cos(a), vy: vit * Math.sin(a) };
    });
    // mélange l'ordre, pour que des particules numérotées à la suite ne soient pas voisines
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ps[i], ps[j]] = [ps[j], ps[i]]; }
    function pas1(dt, b) {
      for (const p of ps) { p.x += p.vx * dt; p.y += p.vy * dt; }
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const p = ps[i], q = ps[j], dx = q.x - p.x, dy = q.y - p.y, d2 = dx * dx + dy * dy;
        if (d2 >= 4 * r * r || d2 === 0) continue;
        const d = Math.sqrt(d2), ux = dx / d, uy = dy / d, m = (2 * r - d) / 2;
        p.x -= ux * m; p.y -= uy * m; q.x += ux * m; q.y += uy * m;
        const dv = (p.vx - q.vx) * ux + (p.vy - q.vy) * uy;
        if (dv > 0) { p.vx -= dv * ux; p.vy -= dv * uy; q.vx += dv * ux; q.vy += dv * uy; }
      }
      for (const p of ps) {
        if (p.x < b.x + r) { p.x = b.x + r; p.vx = Math.abs(p.vx); }
        if (p.x > b.x + b.w - r) { p.x = b.x + b.w - r; p.vx = -Math.abs(p.vx); }
        if (p.y < b.y + r) { p.y = b.y + r; p.vy = Math.abs(p.vy); }
        if (p.y > b.y + b.h - r) { p.y = b.y + b.h - r; p.vy = -Math.abs(p.vy); }
        const v = Math.hypot(p.vx, p.vy) || 1, k = 1 + (vit * borne(v / vit, 0.6, 1.5) / v - 1);
        p.vx *= k; p.vy *= k;
      }
    }
    const avance = (dt, b = boite) => { const k = Math.max(1, Math.ceil(dt / 0.012)); for (let i = 0; i < k; i++) pas1(dt / k, b); };
    for (let i = 0; i < 160; i++) pas1(0.015, boite);
    return { ps, avance };
  }

  // position à la distance s le long d'une ligne brisée ; renvoie [x, y]
  function chemin(pts) {
    const L = [0];
    for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const long = L[L.length - 1];
    return {
      long, d: "M" + pts.map(p => p.join(" ")).join("L"),
      en(s) {
        s = ((s % long) + long) % long;
        let i = 1; while (i < L.length - 1 && L[i] < s) i++;
        const u = (s - L[i - 1]) / (L[i] - L[i - 1] || 1);
        return [mix(pts[i - 1][0], pts[i][0], u), mix(pts[i - 1][1], pts[i][1], u)];
      }
    };
  }
  const fort = (s, c = "#e8c468") => `<strong style="color:${c}">${s}</strong>`;
  return { C, $, borne, lisse, mix, nb, scene, choix, texte, T, i, ligne, rond, oval, rect, trait, forme, groupe, ombre, fleche, points, boule, atome, COUL, nuage, arbre, becher, balance, loupe, visee, panneau, terre, soleil, flamme, perso, voiture, ballon, oeil, particules, chemin, fort };
})();
