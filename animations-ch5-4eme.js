/* Animations du chapitre 5 — 4ème — "Les interactions"
   Une scène par sous-partie (a à d). Outils communs : S4 (animations-scenes-4eme.js). */

/* ligne de fiche : petite flèche de couleur, puis deux lignes de texte */
const ch5Legende = (c, a, b) => ({ h: 46, g: (y, x) => S4.fleche(x, y + 20, x + 34, y + 20, c, 5) + S4.T(x + 44, y + 16, a, { a: "start", s: 15 }) + S4.T(x + 44, y + 34, b, { a: "start", s: 15 }) });

/* ---------- a. Actions et interactions ---------- */
function initActionsAndInteractions(cfg) {
  const { C, T, mix, lisse, borne } = S4, readout = S4.$(cfg.readoutId);
  let distance = false;
  const sc = S4.scene(cfg.svgId, {
    h: 306, sol: 254, decor: () => distance ? "nuit" : "herbe", pose: 2.6, titre: "Le pied et le ballon, ou la Terre et le ballon, agissent l'un sur l'autre",
    dessin({ t }) {
      const u = t % 7.5;
      let s = "";
      if (!distance) {
        // élan (0 à 1 s), contact montré au ralenti (1 à 5 s), envol
        const sol = 264, contact = borne((u - 1) / 0.2) * borne((5 - u) / 0.2), jambe = u < 1 ? mix(48, 0, lisse(u)) : u < 5 ? 0 : mix(0, -20, lisse((u - 5) / 0.5));
        const w = Math.max(0, u - 5), bx = 318 + w * 260, by = sol - 34 - (w > 0 ? 150 * w - 95 * w * w : 0);
        // but
        s += S4.rect(424, 150, 112, 106, "rgba(255,255,255,0.35)") + [444, 464, 484, 504, 524].map(x => S4.ligne(x, 152, x, 254, "#fff", 1.2)).join("") + [170, 190, 210, 230].map(y => S4.ligne(424, y, 534, y, "#fff", 1.2)).join("") + S4.trait("M422 256V150H536V256", "#fff", 6);
        s += S4.ombre(Math.min(700, bx), sol + 2, Math.max(8, 32 - (sol - 34 - by) * 0.15), "rgba(33,52,61,0.22)");
        // short, jambe, chaussette, chaussure
        s += S4.groupe(`rotate(${jambe} 232 40)`, S4.trait("M232 60L235 150L239 232", C.peau, 25) + S4.trait("M236.5 176L239 230", "#fff", 27) + S4.ligne(224.5, 182, 249, 181, C.rouge, 5) + S4.trait("M232 30L234 92", C.bleu, 40) +
          S4.forme("M223 222H255Q270 226 284 236Q288 250 276 252H226Q219 252 219 242Z", C.or, `stroke="${C.encre}" stroke-width="2"`) + S4.ligne(224, 252, 278, 252, C.encre, 4));
        s += S4.groupe(`translate(${bx - (contact ? 3 : 0)} ${by}) scale(${1 - 0.1 * contact} ${1 + 0.05 * contact})`, S4.ballon(0, 0, 34, w * 300));
        if (contact > 0) s += `<g opacity="${contact}">` + S4.fleche(284, 230, 424, 230, C.rouge, 7) + S4.fleche(284, 230, 144, 230, C.bleu, 7) + S4.rond(284, 230, 5.5, "#fff", `stroke="${C.encre}" stroke-width="2"`) + "</g>";
      } else {
        // le ballon tombe vers la Terre
        const cx = 280, chute = borne(u / 5.5), y = 48 + 118 * chute * chute, op = Math.min(1, u / 0.4, (7.5 - u) / 0.4);
        s += S4.rond(cx, 426, 222, "#5fa3d0", 'opacity="0.35"') + S4.rond(cx, 426, 215, C.ciel) + S4.forme("M150 256Q190 230 240 238Q262 252 236 272Q210 306 160 306Z", "#8fc07e") + S4.forme("M318 252Q360 244 390 264Q420 286 404 306H330Q300 276 318 252Z", "#8fc07e") + T(cx - 40, 294, "Terre", { h: 1, s: 21, c: "#fff" });
        s += `<g opacity="${op}">` + S4.ligne(cx, y, cx, 306, "rgba(255,255,255,0.35)", 1.3, 'stroke-dasharray="4 5"') + S4.ballon(cx, y, 22) + S4.fleche(cx, y, cx, y + 76, "#ff8a6b", 7) + S4.fleche(cx, 306, cx, 230, "#8fd0ff", 7) + "</g>";
      }
      return s;
    },
    fiche() {
      return distance
        ? { titre: "Action à distance", l: [ch5Legende(C.rouge, "action de la Terre", "sur le ballon"), ch5Legende(C.bleu, "action du ballon", "sur la Terre"), { sep: 1 }, { p: "sans se toucher" }, { p: "même valeur, sens opposés" }, { v: "en interaction" }] }
        : { titre: "Action de contact", l: [ch5Legende(C.rouge, "action du pied", "sur le ballon"), ch5Legende(C.bleu, "action du ballon", "sur le pied"), { sep: 1 }, { p: "en se touchant" }, { p: "sens opposés" }, { v: "en interaction" }] };
    }
  });
  const maj = () => {
    if (distance) S4.texte(readout, "La Terre attire le ballon, et le ballon attire la Terre", "Les deux actions ont la même valeur. Mais la Terre est si massive que son mouvement ne change pas de façon visible.");
    else S4.texte(readout, "Le pied agit sur le ballon, et le ballon agit sur le pied", "Quand un objet agit sur un autre, l'autre agit aussi sur lui, en sens opposé. Le contact est montré au ralenti.");
    sc.relance();
  };
  S4.choix([cfg.btnContactId, cfg.btnDistanceId], k => { distance = k === 1; maj(); });
  maj();
}

/* ---------- b. Modéliser une force : action localisée ou répartie ---------- */
function initForceModelling(cfg) {
  const { C, T, mix, lisse, borne } = S4, readout = S4.$(cfg.readoutId);
  let repartie = false;
  const sc = S4.scene(cfg.svgId, {
    h: 306, sol: 266, decor: () => repartie ? "labo" : "ciel", pose: 3, titre: "Une main frappe un ballon, ou une table soutient un livre",
    dessin({ t }) {
      let s = "";
      if (!repartie) {
        const u = t % 7, dx = 0.8, dy = -0.6, app = lisse(u / 0.9), rec = lisse((u - 4.6) / 0.6), vol = Math.max(0, u - 4.5), on = borne((u - 0.9) / 0.3) * borne((4.5 - u) / 0.25);
        const px = 262, py = 188, d = mix(120, 0, app) + 30 * rec, bx = px + 48 * dx + vol * 330, by = py + 48 * dy - vol * 250 + 150 * vol * vol, mx = px - d * dx, my = py - d * dy;
        // sable, filet
        s += S4.rect(0, 262, 826, 50, "#f1dcae") + S4.rect(0, 262, 826, 3, "#dcc48c");
        // avant-bras, main ouverte
        s += S4.trait(`M${mx - 210 * dx} ${my - 210 * dy}L${mx - 44 * dx} ${my - 44 * dy}`, C.peau, 30) + S4.trait(`M${mx - 230 * dx} ${my - 230 * dy}L${mx - 130 * dx} ${my - 130 * dy}`, C.bleu, 42);
        s += S4.groupe(`translate(${mx} ${my}) rotate(-36.9)`, S4.trait("M-26 16Q-12 30 -4 40", C.peau, 12) + S4.forme("M-2 -22Q2 -26 2 -16V18Q0 24 -6 22L-50 16V-16L-10 -24Z", C.peau) + S4.trait("M-20 -10H-4M-20 0H-4M-20 10H-4", "#cf9668", 1.8));
        s += S4.groupe(`translate(${bx} ${by}) rotate(${vol * 140})`, S4.rond(0, 0, 48, "#fff3cf", `stroke="${C.encre}" stroke-width="2.2"`) + S4.forme("M-48 0A48 48 0 0 1 -21 -43Q8 0 -21 43A48 48 0 0 1 -48 0Z", C.jaune, 'opacity="0.75"') + S4.trait("M-48 0Q0 -20 48 0M-21 -43Q8 0 -21 43M23 -42Q0 0 25 41", C.encre, 1.8));
        if (on > 0) s += `<g opacity="${on}">` + S4.fleche(px, py, px + 156 * dx, py + 156 * dy, C.rouge, 8) + S4.rond(px, py, 7, C.or, `stroke="${C.encre}" stroke-width="2"`) + T(330, 60, "force de la main sur le ballon", { c: C.rouge }) + S4.ligne(px + 7, py + 7, 346, 236, C.encre, 1.5) + T(352, 242, "point d'application", { a: "start" }) + "</g>";
      } else {
        const u = t % 8, f = lisse((u - 2.6) / 1.6) * borne((8 - u) / 0.4), p = Math.min(1, u / 0.6);
        s += S4.ombre(280, 270, 200, "rgba(207,124,63,0.5)") + S4.rect(132, 214, 18, 56, "#8a5a30") + S4.rect(410, 214, 18, 56, "#8a5a30") + S4.rect(100, 200, 360, 17, C.bois, 'rx="4"') + S4.rect(100, 211, 360, 6, "rgba(33,52,61,0.15)", 'rx="3"');
        s += S4.rect(180, 152, 200, 48, C.bleu, 'rx="5"') + S4.rect(188, 160, 192, 32, "#fff") + [168, 176, 184].map(y => S4.ligne(192, y, 378, y, C.papier2, 2)).join("") + S4.rect(180, 152, 14, 48, "rgba(33,52,61,0.18)", 'rx="5"') + S4.rect(180, 197, 200, 6, C.or, 'rx="3"');
        // les petites flèches réparties se rassemblent en une seule
        for (let k = 0; k < 9; k++) { const x = mix(196 + k * 21, 280, f); s += `<g opacity="${p * (1 - f)}">${S4.fleche(x, 200, x, 152, C.rouge, 3.5)}</g>`; }
        s += `<g opacity="${f}">${S4.fleche(280, 200, 280, 68, C.rouge, 8)}${S4.rond(280, 200, 7, C.or, `stroke="${C.encre}" stroke-width="2"`)}</g>`;
        s += T(280, 52, "force de la table sur le livre", { c: C.rouge }) + T(404, 168, "surface de contact", { a: "start" }) + S4.ligne(386, 197, 410, 176, C.encre, 1.5);
      }
      return s;
    },
    fiche() {
      return repartie
        ? { titre: "Action répartie", l: [{ kv: ["acteur", "la table"] }, { kv: ["receveur", "le livre"] }, { sep: 1 }, { p: "Elle s'exerce sur toute une surface." }, { p: "On la modélise par" }, { v: "une seule flèche" }] }
        : { titre: "Action localisée", l: [{ kv: ["acteur", "la main"] }, { kv: ["receveur", "le ballon"] }, { sep: 1 }, { p: "Elle s'exerce sur une petite zone. La flèche donne" }, { l: "la direction, le sens et le point d'application" }] };
    }
  });
  const maj = () => {
    if (repartie) S4.texte(readout, "La table agit sur toute la surface de contact", "C'est une action répartie. On peut quand même la représenter par une seule flèche, qui part de la surface de contact.");
    else S4.texte(readout, "La main agit sur une petite zone du ballon", "C'est une action localisée. On la modélise par une force, représentée par une flèche qui part du point d'application.");
    sc.relance();
  };
  S4.choix([cfg.btnLocaliseeId, cfg.btnRepartieId], k => { repartie = k === 1; maj(); });
  maj();
}

/* ---------- c. L'interaction gravitationnelle ---------- */
function initGravitationalInteraction(cfg) {
  const { C, T, borne } = S4, readout = S4.$(cfg.readoutId), R1 = "#ff8a6b", B1 = "#8fd0ff";
  let terre = false;
  const sc = S4.scene(cfg.svgId, {
    h: 330, decor: "nuit", pose: 1.2, titre: "Forces de gravitation entre le Soleil et la Terre, ou entre la Terre et des objets",
    dessin({ t }) {
      const cx = 280, cy = 165, L = 66;
      let s = "";
      if (!terre) {
        const a = 0.35 + t * 0.35, r = 130, ux = Math.cos(a), uy = -Math.sin(a), x = cx + r * ux, y = cy + r * uy;
        s += S4.rond(cx, cy, r, "none", 'stroke="rgba(255,255,255,0.4)" stroke-width="1.5" stroke-dasharray="4 6"') + S4.rond(cx, cy, 36, C.jaune) + S4.rond(cx, cy, 27, "#f8d56a") + S4.terre(x, y, 19, t * 60);
        s += S4.fleche(x, y, x - L * ux, y - L * uy, R1, 6) + S4.fleche(cx, cy, cx + L * ux, cy + L * uy, "#2f7fbd", 6) + T(cx, cy + 62, "Soleil", { c: C.jaune });
      } else {
        // des objets lâchés tout autour de la Terre tombent vers son centre
        const R = 80, u = t % 4.5, k = borne(u / 3.6), h = 60 * (1 - k * k), op = Math.min(1, u / 0.3, (4.5 - u) / 0.3);
        s += S4.terre(cx, cy, R, 0) + S4.rond(cx, cy, 5, C.encre, 'stroke="#fff" stroke-width="1.5"') + `<g opacity="${op}">`;
        [90, 210, 330].forEach(g => {
          const a = g * Math.PI / 180, ux = Math.cos(a), uy = -Math.sin(a), d = R + 11 + h, x = cx + d * ux, y = cy + d * uy;
          s += S4.ligne(cx + (R + 76) * ux, cy + (R + 76) * uy, cx, cy, "#fff", 1.2, 'stroke-dasharray="4 5" opacity="0.5"');
          s += S4.groupe(`translate(${x} ${y}) rotate(${90 - g})`, S4.forme("M0 -8Q-5 -12 -10 -8Q-14 -2 -10 6Q-6 12 0 9Q6 12 10 6Q14 -2 10 -8Q5 -12 0 -8Z", C.rouge) + S4.ligne(0, -8, 2, -14, C.bois, 2.5)) + S4.fleche(x, y, x - 50 * ux, y - 50 * uy, "#ffd2c2", 5);
        });
        s += "</g>" + T(20, 40, "La même pomme, lâchée", { a: "start" }) + T(20, 60, "à trois endroits", { a: "start" });
      }
      return s;
    },
    fiche() {
      return terre
        ? { titre: "Terre et objets", l: [ch5Legende(C.rouge, "force de la Terre", "sur l'objet"), { sep: 1 }, { p: "direction" }, { l: "la verticale du lieu" }, { p: "sens" }, { v: "vers le centre de la Terre" }] }
        : { titre: "Soleil et Terre", l: [ch5Legende(C.rouge, "force du Soleil", "sur la Terre"), ch5Legende(C.bleu, "force de la Terre", "sur le Soleil"), { sep: 1 }, { p: "même direction" }, { p: "sens contraires" }, { v: "attraction mutuelle" }] };
    }
  });
  const maj = () => {
    if (terre) S4.texte(readout, "Où que l'on soit, les objets tombent vers le centre de la Terre", "Tout objet à proximité de la Terre est en interaction gravitationnelle avec elle : la Terre attire l'objet, et l'objet attire la Terre.");
    else S4.texte(readout, "Le Soleil et la Terre s'attirent mutuellement", "C'est l'interaction gravitationnelle. Pendant toute la révolution, les deux forces gardent des sens contraires.");
    sc.relance();
  };
  S4.choix([cfg.btnSystemeId, cfg.btnTerreId], k => { terre = k === 1; maj(); });
  maj();
}

/* ---------- d. Le poids ---------- */
function initWeightForce(cfg) {
  const { C, T, nb, i, rect } = S4, readout = S4.$(cfg.readoutId), range = S4.$(cfg.mRangeId);
  const ASTRES = [
    { nom: "Terre", sur: "Sur la Terre", centre: "la Terre", g: 9.8, ciel: LAB.wall, sol: C.herbe, rel: "M0 290Q200 276 420 284T826 278V350H0Z" },
    { nom: "Lune", sur: "Sur la Lune", centre: "la Lune", g: 1.6, ciel: C.nuit, sol: "#b9bdbd", rel: "M0 288Q60 276 110 286Q150 298 200 284Q300 274 380 286Q430 296 480 282Q650 276 826 288V350H0Z" },
    { nom: "Mars", sur: "Sur Mars", centre: "Mars", g: 3.7, ciel: "#f4d9c2", sol: "#c7714c", rel: "M0 290L70 262L120 284Q250 276 400 284L460 256L510 280L826 274V350H0Z" }
  ];
  let n = 0, x = 20, v = 0; // x : allongement du ressort (en pixels), qui oscille puis se stabilise
  const sc = S4.scene(cfg.svgId, {
    h: 330, decor: "mur", pause: false, titre: "Objet suspendu à un dynamomètre, avec la flèche du poids",
    dessin({ dt }) {
      const a = ASTRES[n], m = Number(range.value), P = m * a.g, but = 4 + P / 980 * 50, clair = n === 1 ? "#f4efe2" : C.encre;
      if (dt === 0 && v === 0) x = but;
      for (let k = 0; k < 4 && dt > 0; k++) { const h = dt / 4; v += (170 * (but - x) - 7 * v) * h; x += v * h; }
      const cote = 20 + 7.2 * Math.cbrt(m), y0 = 100 + x, cy = y0 + 12 + cote / 2;
      let s = rect(0, 0, 826, 330, a.ciel);
      if (n === 0) s += S4.nuage(90, 60, 1) + S4.nuage(470, 44, 0.9);
      if (n === 1) s += S4.points([[40, 40], [120, 90], [210, 30], [420, 70], [500, 160], [540, 40], [90, 190], [380, 200]], 2.4, "#fff", 0.7) + S4.terre(480, 80, 24);
      if (n === 2) s += S4.rond(480, 66, 13, "#fff6de");
      s += S4.forme(a.rel, a.sol);
      if (n === 1) for (const [p, q, r] of [[70, 308, 22], [330, 312, 28], [500, 306, 16]]) s += S4.oval(p, q, r, r * 0.28, "#9da3a4");
      if (n === 0) s += S4.arbre(60, 292, 0.8);
      // potence et dynamomètre à ressort
      s += S4.trait("M170 288V26H286", C.metal2, 9) + rect(136, 284, 70, 8, C.metal2, 'rx="3"') + S4.ligne(280, 26, 280, 40, C.encre, 2.5);
      let d = "M280 42"; for (let k = 0; k <= 12; k++) d += `L${280 + (k % 2 ? 9 : -9)} ${46 + k * (52 + x * 0.55) / 12 * 0.62}`;
      s += rect(262, 38, 36, 66, "#fff", `rx="6" stroke="${C.encre}" stroke-width="2.5"`) + S4.trait(d, C.or, 2.5) + S4.ligne(280, 104, 280, y0 + 12, clair, 2.5);
      s += rect(280 - cote / 2, y0 + 12, cote, cote, C.ciel, 'rx="5"') + rect(280 + cote * 0.24, y0 + 12, cote * 0.26, cote, "rgba(33,52,61,0.18)", 'rx="5"') + rect(280 - cote / 2, y0 + 12, cote, cote, "none", `rx="5" stroke="${C.encre}" stroke-width="2"`);
      s += T(280 - cote / 2 - 9, cy + 7, m + " kg", { h: 1, a: "end", s: 21, c: clair });
      s += S4.fleche(280, cy, 280, cy + Math.max(8, P / 980 * 104), C.rouge, 7) + S4.rond(280, cy, 5.5, "#fff", `stroke="${C.encre}" stroke-width="2"`);
      s += S4.panneau(312, 48, 96, 42) + T(360, 77, nb(P) + " N", { h: 1, s: 23, c: C.brun }) + T(280 + cote / 2 + 12, cy + 10, "P", { i: 1, a: "start", s: 27, c: n === 1 ? "#ff8a6b" : C.rouge });
      return s;
    },
    fiche() {
      const a = ASTRES[n], m = Number(range.value);
      return { titre: a.sur, l: [{ f: `${i("P")} = ${i("m")} × ${i("g")}`, }, { f: `= ${m} × ${nb(a.g, 1)}` }, { r: `${i("P")} = ${nb(m * a.g)} N` }, { sep: 1 }, { kv: [i("g"), nb(a.g, 1) + " N/kg"] }, { p: "direction : la verticale" }, { p: "sens : vers le centre de " + a.centre }, { p: "point d'application : le centre de l'objet" }] };
    }
  });
  const maj = () => {
    S4.texte(readout, n === 0 ? "Le poids est la force que la Terre exerce sur l'objet" : `${ASTRES[n].sur}, le poids est plus petit que sur la Terre`, n === 0 ? "Plus la masse est grande, plus le ressort s'allonge. Change d'astre : la masse reste la même, le poids change." : "La masse de l'objet n'a pas changé, mais l'intensité de la pesanteur g est plus faible.");
    sc.maj();
  };
  range.addEventListener("input", maj);
  S4.choix(cfg.buttonIds, k => { n = k; maj(); });
  maj();
}
