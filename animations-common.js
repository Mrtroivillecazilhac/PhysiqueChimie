/* Fonctions utilitaires partagées entre plusieurs chapitres (1ère spé PC) */

const NA = 6.02e23; // constante d'Avogadro, utilisée par plusieurs animations

function toSuperscript(numStr) {
  const map = { "0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹","-":"⁻" };
  return numStr.split("").map(c => map[c] ?? c).join("");
}

function formatSci(x) {
  // "1,32e+24" → "1,32 × 10²⁴" avec un vrai exposant
  const [mantissa, exp] = x.toExponential(2).split("e");
  const cleanExp = exp.replace("+", "");
  return `${mantissa.replace(".", ",")} × 10${toSuperscript(cleanExp)}`;
}

function generateDotsInEllipse(count, cx, cy, rx, ry, tries = 4000) {
  const pts = [];
  let t = 0;
  while (pts.length < count && t < tries) {
    t++;
    const x = cx - rx + Math.random() * rx * 2;
    const y = cy - ry + Math.random() * ry * 2;
    if (((x - cx) ** 2) / (rx ** 2) + ((y - cy) ** 2) / (ry ** 2) <= 1) pts.push([x, y]);
  }
  return pts;
}

/* ============================================================
   S4 : LA BOÎTE À OUTILS DES SCÈNES ANIMÉES (4ème)
   Une scène = un grand SVG redessiné à chaque image par une fonction
   dessin({ t, dt, e }) qui renvoie du SVG :
     t  : temps de la scène en secondes (s'arrête avec le bouton pause)
     dt : durée depuis l'image précédente
     e(valeur, cible, k) : rapproche en douceur une valeur de sa cible
   La scène ne tourne que lorsqu'elle est visible à l'écran.
   ============================================================ */
const S4 = (() => {
  const C = {
    craie: "var(--chalk)", gris: "var(--chalk-dim)", jaune: "var(--yellow)", vert: "var(--teal)",
    corail: "var(--coral)", orange: "var(--orange)", bleu: "#7fb2e0", nuit: "#101c16",
    fond: "var(--board-2)", metal: "#a9b0b5", sombre: "#33413a"
  };
  const calme = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = id => document.getElementById(id);
  const borne = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lisse = x => { x = borne(x); return x * x * (3 - 2 * x); };
  const mix = (a, b, p) => a + (b - a) * p;
  // nombre à la française : virgule et espaces entre les milliers
  const nb = (x, d = 0) => {
    const [ent, dec] = Number(x).toFixed(d).split(".");
    return ent.replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") + (dec ? "," + dec : "");
  };

  function scene(svgId, o) {
    const svg = $(svgId);
    svg.setAttribute("viewBox", `0 0 560 ${o.h || 280}`);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", o.titre || "");
    svg.innerHTML = "<g></g><g></g>";
    const [gFond, gVif] = svg.children;
    let dernierFond = null, dernierVif = null, raf = 0, avant = null;
    const sc = { svg, t: 0, pause: calme && o.pause !== false, visible: false };

    function rendu(dt, saut) {
      const r = o.dessin({ t: sc.t, dt, e: (v, c, k = 7) => (saut ? c : c + (v - c) * Math.exp(-k * dt)) });
      const [fond, vif] = Array.isArray(r) ? r : ["", r];
      if (fond !== dernierFond) gFond.innerHTML = dernierFond = fond;
      if (vif !== dernierVif) gVif.innerHTML = dernierVif = vif;
    }
    function boucle(ts) {
      if (!sc.visible || sc.pause) { raf = 0; avant = null; return; }
      const dt = avant === null ? 0 : Math.min(0.1, (ts - avant) / 1000);
      avant = ts; sc.t += dt;
      rendu(dt, false);
      raf = requestAnimationFrame(boucle);
    }
    const reveil = () => { if (!raf && sc.visible && !sc.pause) raf = requestAnimationFrame(boucle); };

    sc.maj = () => { if (!raf) rendu(0, true); };
    sc.relance = () => { sc.t = sc.pause ? (o.pose || 0) : 0; sc.maj(); };
    sc.met = p => {
      sc.pause = p;
      if (bouton) {
        bouton.innerHTML = p
          ? '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3.5v13l11-6.5z" fill="currentColor"/></svg>'
          : '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 4h3.6v12H5zM11.4 4H15v12h-3.6z" fill="currentColor"/></svg>';
        bouton.setAttribute("aria-label", p ? "Lire l'animation" : "Mettre l'animation en pause");
        bouton.title = p ? "Lecture" : "Pause";
      }
      reveil();
    };

    let bouton = null;
    if (o.pause !== false) {
      bouton = document.createElement("button");
      bouton.type = "button";
      bouton.className = "scene4-pause";
      bouton.addEventListener("click", () => sc.met(!sc.pause));
      svg.parentNode.appendChild(bouton);
    }
    sc.met(sc.pause);
    if (sc.pause) sc.t = o.pose || 0;
    rendu(0, true);

    if (typeof IntersectionObserver === "function") {
      new IntersectionObserver(es => { sc.visible = es[es.length - 1].isIntersecting; reveil(); }, { rootMargin: "60px" }).observe(svg);
    } else { sc.visible = true; reveil(); }
    return sc;
  }

  // groupe de boutons : un seul actif à la fois, bien visible
  function choix(ids, quand, depart = 0) {
    const bs = ids.map($);
    const marque = i => bs.forEach((b, j) => {
      b.classList.toggle("active-hist", i === j);
      b.setAttribute("aria-pressed", i === j);
    });
    bs.forEach((b, i) => b.addEventListener("click", () => { marque(i); quand(i); }));
    marque(depart);
    return marque;
  }

  /* ---------- petits dessins réutilisés ---------- */
  const T = (x, y, s, o = {}) =>
    `<text x="${x}" y="${y}" font-size="${o.s || 17}" fill="${o.c || C.gris}" text-anchor="${o.a || "middle"}"${o.g ? ' font-weight="700"' : ""}${o.i ? ' font-style="italic"' : ""}${o.o !== undefined ? ` opacity="${o.o}"` : ""}>${s}</text>`;
  const ligne = (x1, y1, x2, y2, c = C.gris, w = 2, plus = "") =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${plus}/>`;
  const rond = (x, y, r, c, plus = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${plus}/>`;
  const rect = (x, y, w, h, c, plus = "") => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" fill="${c}" ${plus}/>`;
  const trait = (d, c = C.gris, w = 2, plus = "") =>
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${plus}/>`;
  const forme = (d, c, plus = "") => `<path d="${d}" fill="${c}" ${plus}/>`;
  const groupe = (tr, s, plus = "") => `<g transform="${tr}" ${plus}>${s}</g>`;

  // flèche (force, vitesse, sens) : du point 1 vers le point 2
  function fleche(x1, y1, x2, y2, c = C.jaune, w = 4) {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 1) return "";
    const ux = (x2 - x1) / L, uy = (y2 - y1) / L, t = Math.min(L, 5 + w * 2.4), l = t * 0.55;
    const bx = x2 - ux * t, by = y2 - uy * t;
    return (L > t ? `<line x1="${x1}" y1="${y1}" x2="${bx + ux}" y2="${by + uy}" stroke="${c}" stroke-width="${w}"/>` : "") +
      `<polygon points="${x2},${y2} ${bx - uy * l},${by + ux * l} ${bx + uy * l},${by - ux * l}" fill="${c}"/>`;
  }
  // beaucoup de petits points en un seul tracé (étoiles, air...)
  const points = (l, d, c, op = 1) =>
    `<path d="${l.map(p => `M${p[0].toFixed(1)} ${p[1].toFixed(1)}h0`).join("")}" stroke="${c}" stroke-width="${d}" stroke-linecap="round" opacity="${op}"/>`;

  const becher = (x, y, w, h, c = C.gris) =>
    trait(`M${x - 7} ${y - 4}Q${x} ${y - 2} ${x} ${y + 6}V${y + h - 12}Q${x} ${y + h} ${x + 12} ${y + h}H${x + w - 12}Q${x + w} ${y + h} ${x + w} ${y + h - 12}V${y + 6}Q${x + w} ${y - 2} ${x + w + 7} ${y - 4}`, c, 3);
  // liquide au fond d'un bécher (même fond arrondi)
  const liquide = (x, y, w, h, haut, c = C.bleu, op = 0.38) => haut < 1 ? "" :
    forme(`M${x + 2} ${y + h - haut}V${y + h - Math.min(12, haut)}Q${x + 2} ${y + h - 2} ${x + 13} ${y + h - 2}H${x + w - 13}Q${x + w - 2} ${y + h - 2} ${x + w - 2} ${y + h - Math.min(12, haut)}V${y + h - haut}Z`, c, `opacity="${op}"`) +
    ligne(x + 3, y + h - haut, x + w - 3, y + h - haut, c, 2);
  // balance électronique : plateau en (cx, y), valeur affichée
  const balance = (cx, y, txt, w = 150) =>
    rect(cx - w / 2, y, w, 8, C.metal, 'rx="4"') +
    forme(`M${cx - w * 0.4} ${y + 10}H${cx + w * 0.4}L${cx + w * 0.47} ${y + 48}H${cx - w * 0.47}Z`, C.sombre, `stroke="${C.gris}" stroke-width="1.5"`) +
    rect(cx - 46, y + 17, 92, 25, C.nuit, 'rx="4"') + T(cx, y + 36, txt, { s: 19, c: C.jaune, g: 1 });

  const COUL = { O: "#d97a63", H: "#f2ede1", N: "#7fb2e0", C: "#4b5550" };
  function atome(x, y, r, el, lettre = true) {
    x = Number(x); y = Number(y); r = Number(r);
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${COUL[el]}" stroke="${el === "C" ? "#8d9992" : "#18261f"}" stroke-width="1.5"/>` +
      (lettre ? T(x, y + r * 0.36, el, { s: r * 1.05, c: el === "C" ? "#f2ede1" : "#18261f", g: 1 }) : "");
  }
  // loupe : cercle de zoom, avec contenu découpé
  const loupe = (id, cx, cy, r, s) =>
    `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>` +
    rond(cx, cy, r, "#16241d") + `<g clip-path="url(#${id})">${s}</g>` +
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.gris}" stroke-width="2.5"/>`;

  // Terre vue de dessus du pôle Nord (rot en degrés, sens antihoraire)
  function terre(x, y, r, rot = 0) {
    const k = r / 50;
    return rond(x, y, r, "#5f9bd1") + groupe(`translate(${x} ${y}) rotate(${-rot}) scale(${k})`,
      forme("M-6 -14Q8 -26 22 -20Q38 -14 34 2Q24 10 14 4Q2 6 -6 -14Z", "#7dbb8e") +
      forme("M-14 8Q-4 10 -6 22Q-10 38 -22 34Q-36 24 -30 12Q-24 4 -14 8Z", "#7dbb8e") +
      forme("M-34 -18Q-26 -30 -18 -24Q-16 -14 -26 -8Q-36 -8 -34 -18Z", "#7dbb8e") + rond(0, 0, 5, "#eef3f2"));
  }
  const soleil = (x, y, r, t = 0) => {
    let s = "";
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6 + t * 0.12, d = r + 6, l = r * (0.3 + 0.07 * Math.sin(t * 2 + i * 2));
      s += ligne(x + d * Math.cos(a), y + d * Math.sin(a), x + (d + l) * Math.cos(a), y + (d + l) * Math.sin(a), C.jaune, Math.max(1.5, r * 0.09));
    }
    return s + rond(x, y, r, C.jaune);
  };
  // flamme (base en x, y)
  const flamme = (x, y, h, t) => {
    const b = Math.sin(t * 9) * h * 0.06, w = h * 0.36, H = h * (1 + 0.06 * Math.sin(t * 13));
    return forme(`M${x} ${y}C${x - w * 1.3} ${y} ${x - w} ${y - H * 0.5} ${x + b} ${y - H}C${x + w * 0.5} ${y - H * 0.6} ${x + w * 1.4} ${y} ${x} ${y}Z`, "#e58a5c") +
      forme(`M${x} ${y}C${x - w * 0.7} ${y} ${x - w * 0.5} ${y - H * 0.28} ${x - b * 0.6} ${y - H * 0.58}C${x + w * 0.4} ${y - H * 0.3} ${x + w * 0.7} ${y} ${x} ${y}Z`, "#f3cf7a");
  };
  // silhouette simple, pieds en (x, y), hauteur h ; bras : point visé par la main
  function perso(x, y, h, c = C.craie, bras = null) {
    const r = h * 0.12, ep = y - h * 0.7, ha = y - h * 0.4, w = h * 0.085;
    const main = bras || [x + h * 0.17, y - h * 0.42];
    return rond(x, y - h + r, r, c) + ligne(x, ep + 2, x, ha, c, w * 1.7) +
      ligne(x, ha, x - h * 0.09, y - w / 2, c, w) + ligne(x, ha, x + h * 0.09, y - w / 2, c, w) +
      ligne(x, ep + 2, main[0], main[1], c, w * 0.85) + ligne(x, ep + 2, x - h * 0.16, y - h * 0.43, c, w * 0.85);
  }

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
  const fort = (s, c = "var(--yellow)") => `<strong style="color:${c}">${s}</strong>`;
  return { C, $, borne, lisse, mix, nb, scene, choix, T, ligne, rond, rect, trait, forme, groupe, fleche, points, becher, liquide, balance, atome, COUL, loupe, terre, soleil, flamme, perso, particules, chemin, fort };
})();
