/* Animations du chapitre 5 — 4ème — "Les interactions"
   Une scène par sous-partie (a à d). Outils communs : S4 (animations-common.js). */

function ch5Ballon(x, y, r, rot = 0, c = S4.C.craie) {
  return S4.groupe(`translate(${x} ${y}) rotate(${rot}) scale(${r / 20})`,
    S4.rond(0, 0, 20, c) + S4.forme("M0 -7L6.7 -2.2L4.1 5.7H-4.1L-6.7 -2.2Z", "#33413a") +
    [0, 72, 144, 216, 288].map(a => `<path transform="rotate(${a})" d="M0 -7V-13M-5 -19L0 -13L5 -19" fill="none" stroke="#33413a" stroke-width="1.8"/>`).join(""));
}

/* ---------- a. Actions et interactions ---------- */
function initActionsAndInteractions(cfg) {
  const { C, T, mix, lisse, borne } = S4, readout = S4.$(cfg.readoutId);
  let distance = false;
  const sc = S4.scene(cfg.svgId, {
    h: 300, pose: 2.6, titre: "Le pied et le ballon, ou la Terre et le ballon, agissent l'un sur l'autre",
    dessin({ t }) {
      const u = t % 7.5;
      let s = "";
      if (!distance) {
        // élan (0 à 1 s), contact montré au ralenti (1 à 5 s), envol
        const sol = 262, contact = borne((u - 1) / 0.2) * borne((5 - u) / 0.2);
        const jambe = u < 1 ? mix(48, 0, lisse(u)) : u < 5 ? 0 : mix(0, -20, lisse((u - 5) / 0.5));
        const w = Math.max(0, u - 5), bx = 318 + w * 260, by = sol - 34 - (w > 0 ? 150 * w - 95 * w * w : 0), ecr = 1 - 0.1 * contact;
        s += S4.ligne(20, sol, 540, sol, C.gris, 2);
        // jambe qui pivote autour de la hanche
        s += S4.groupe(`rotate(${jambe} 232 60)`, S4.trait("M232 60L236 150L240 232", C.bleu, 26) + S4.forme("M224 222H254Q270 226 283 236Q287 248 276 250H226Q220 250 220 240Z", C.orange));
        s += S4.groupe(`translate(${bx + (contact ? -3 : 0)} ${by}) scale(${ecr} ${1 + 0.05 * contact})`, ch5Ballon(0, 0, 34, w * 300));
        if (contact > 0) {
          s += `<g opacity="${contact}">` + S4.fleche(284, 228, 424, 228, C.jaune, 6) + S4.fleche(284, 228, 144, 228, C.vert, 6) + S4.rond(284, 228, 5, C.craie);
          s += T(438, 184, "action du pied", { s: 19, c: C.jaune }) + T(438, 206, "sur le ballon", { s: 19, c: C.jaune }) + T(112, 184, "action du ballon", { s: 19, c: C.vert }) + T(112, 206, "sur le pied", { s: 19, c: C.vert }) + "</g>";
        }
      } else {
        // le ballon tombe vers la Terre
        const cx = 280, cy = 420, R = 215, chute = borne(u / 5.5), y = 62 + 112 * chute * chute, op = Math.min(1, u / 0.4, (7.5 - u) / 0.4);
        s += S4.rond(cx, cy, R, "#5f9bd1") + S4.forme("M150 250Q190 224 240 232Q262 246 236 266Q210 300 160 300Z", "#7dbb8e") + S4.forme("M318 246Q360 238 390 258Q420 280 404 300H330Q300 270 318 246Z", "#7dbb8e") + T(cx - 34, 292, "Terre", { s: 20, c: "#18261f", g: 1 });
        s += `<g opacity="${op}">` + ch5Ballon(cx, y, 21, 0);
        s += S4.fleche(cx, y, cx, y + 74, C.jaune, 6) + S4.fleche(cx, 300, cx, 226, C.vert, 6) + "</g>";
        s += T(cx - 30, 100, "action de la Terre", { s: 19, c: C.jaune, a: "end" }) + T(cx - 30, 122, "sur le ballon", { s: 19, c: C.jaune, a: "end" });
        s += T(cx + 58, 170, "action du ballon", { s: 19, c: C.vert, a: "start" }) + T(cx + 58, 192, "sur la Terre", { s: 19, c: C.vert, a: "start" });
      }
      return s;
    }
  });
  const texte = () => {
    readout.innerHTML = distance
      ? `Action ${S4.fort("à distance")} : la Terre attire le ballon sans le toucher, et le ballon attire la Terre. Les deux actions sont <strong>opposées</strong> et de même valeur, mais la Terre est si massive que son mouvement ne change pas de façon visible.`
      : `Action ${S4.fort("de contact")} : le pied agit sur le ballon, et le ballon agit sur le pied. Les deux actions sont <strong>opposées</strong> : le pied et le ballon sont <strong>en interaction</strong>.`;
    sc.relance();
  };
  S4.choix([cfg.btnContactId, cfg.btnDistanceId], i => { distance = i === 1; texte(); });
  texte();
}

/* ---------- b. Modéliser une force : action localisée ou répartie ---------- */
function initForceModelling(cfg) {
  const { C, T, mix, lisse, borne } = S4, readout = S4.$(cfg.readoutId);
  let repartie = false;
  const sc = S4.scene(cfg.svgId, {
    h: 300, pose: 3, titre: "Une main frappe un ballon, ou une table soutient un livre",
    dessin({ t }) {
      let s = "";
      if (!repartie) {
        const u = t % 7, dx = 0.8, dy = -0.6;           // direction de la force
        const app = lisse(u / 0.9), rec = lisse((u - 4.6) / 0.6), vol = Math.max(0, u - 4.5);
        const on = borne((u - 0.9) / 0.3) * borne((4.5 - u) / 0.25);
        const px = 270, py = 178, d = mix(120, 0, app) + 30 * rec;   // point de contact, recul de la main
        const bx = px + 46 * dx + vol * 330, by = py + 46 * dy - vol * 250 + 150 * vol * vol;
        const mx = px - d * dx, my = py - d * dy;
        // main et avant-bras
        s += S4.trait(`M${mx - 150 * dx} ${my - 150 * dy}L${mx - 44 * dx} ${my - 44 * dy}`, "#c99572", 30) + S4.trait(`M${mx - 190 * dx} ${my - 190 * dy}L${mx - 110 * dx} ${my - 110 * dy}`, C.bleu, 36);
        s += S4.groupe(`translate(${mx} ${my}) rotate(-36.9)`, S4.forme("M0 -8Q-2 -22 -14 -24Q-44 -24 -52 -12V12Q-40 20 -22 20Q-4 18 -2 8Z", "#c99572") + S4.trait("M-28 22Q-14 30 -10 40", "#c99572", 11));
        s += S4.groupe(`translate(${bx} ${by}) rotate(${vol * 140})`, S4.rond(0, 0, 46, "#e9d9a8") + S4.trait("M-46 0Q0 -20 46 0M-20 -41Q8 0 -20 41M22 -40Q0 0 24 39", "#b59f63", 2.5));
        if (on > 0) s += `<g opacity="${on}">` + S4.fleche(px, py, px + 150 * dx, py + 150 * dy, C.corail, 7) + S4.rond(px, py, 7, C.jaune, 'stroke="#18261f" stroke-width="2"') +
          T(370, 66, "force de la main sur le ballon", { s: 19, c: C.corail }) +
          S4.ligne(px + 8, py + 6, 356, 232, C.jaune, 1.5) + T(362, 240, "point d'application", { a: "start", s: 19, c: C.jaune }) + "</g>";
      } else {
        const u = t % 8, f = lisse((u - 2.6) / 1.6) * borne((8 - u) / 0.4), p = Math.min(1, u / 0.6);
        s += S4.rect(110, 206, 340, 16, "#8b6b4e", 'rx="4"') + S4.rect(140, 222, 16, 78, "#745840") + S4.rect(404, 222, 16, 78, "#745840");
        s += S4.rect(180, 160, 200, 46, "#6d8fb8", 'rx="4"') + S4.rect(188, 168, 192, 30, C.craie) + S4.ligne(190, 176, 378, 176, "#c9c2b0", 1.5) + S4.ligne(190, 183, 378, 183, "#c9c2b0", 1.5) + S4.ligne(190, 190, 378, 190, "#c9c2b0", 1.5);
        s += S4.rect(180, 203, 200, 6, C.jaune, 'rx="3"');
        // les petites flèches réparties se rassemblent en une seule
        for (let i = 0; i < 9; i++) {
          const x = mix(196 + i * 21, 280, f), h = 46;
          s += `<g opacity="${p * (1 - f)}">${S4.fleche(x, 206, x, 206 - h, C.corail, 3)}</g>`;
        }
        s += `<g opacity="${f}">${S4.fleche(280, 206, 280, 74, C.corail, 7)}${S4.rond(280, 206, 7, C.jaune, 'stroke="#18261f" stroke-width="2"')}</g>`;
        s += T(280, 52, "force de la table sur le livre", { s: 19, c: C.corail }) + T(468, 199, "surface", { s: 18, c: C.jaune, a: "start" }) + T(468, 219, "de contact", { s: 18, c: C.jaune, a: "start" }) + S4.ligne(386, 205, 460, 200, C.jaune, 1.5);
      }
      return s;
    }
  });
  const texte = () => {
    readout.innerHTML = repartie
      ? `Action ${S4.fort("répartie")} : la table agit sur toute la surface de contact avec le livre. On peut la modéliser par <strong>une seule flèche</strong>.`
      : `Action ${S4.fort("localisée")} : la main agit sur une petite zone du ballon. On la modélise par une force, représentée par une flèche qui a une <strong>direction</strong>, un <strong>sens</strong> et un <strong>point d'application</strong>.`;
    sc.relance();
  };
  S4.choix([cfg.btnLocaliseeId, cfg.btnRepartieId], i => { repartie = i === 1; texte(); });
  texte();
}

/* ---------- c. L'interaction gravitationnelle ---------- */
function initGravitationalInteraction(cfg) {
  const { C, T, borne } = S4, readout = S4.$(cfg.readoutId);
  const ETOILES = Array.from({ length: 50 }, (_, i) => [(i * 197.3) % 560, (i * 113.7 + (i % 7) * 31) % 330]);
  let terre = false;
  const sc = S4.scene(cfg.svgId, {
    h: 330, pose: 1.2, titre: "Forces de gravitation entre le Soleil et la Terre, ou entre la Terre et des objets",
    dessin({ t }) {
      const cx = 280, cy = 166, L = 62;
      let s = "";
      if (!terre) {
        const a = 0.35 + t * 0.35, r = 122, ux = Math.cos(a), uy = -Math.sin(a), x = cx + r * ux, y = cy + r * uy;
        s += S4.rond(cx, cy, r, "none", `stroke="${C.gris}" stroke-width="1.5" stroke-dasharray="3 7"`);
        s += S4.rond(cx, cy, 32, C.jaune) + S4.terre(x, y, 17, t * 60);
        s += S4.fleche(x, y, x - L * ux, y - L * uy, C.corail, 5) + S4.fleche(cx, cy, cx + L * ux, cy + L * uy, C.vert, 5);
        s += T(20, 158, "force du Soleil", { a: "start", s: 18, c: C.corail }) + T(20, 180, "sur la Terre", { a: "start", s: 18, c: C.corail });
        s += T(540, 158, "force de la Terre", { a: "end", s: 18, c: C.vert }) + T(540, 180, "sur le Soleil", { a: "end", s: 18, c: C.vert });
      } else {
        // des objets lâchés tout autour de la Terre tombent vers son centre
        const R = 78, u = t % 4.5, k = borne(u / 3.6), h = 66 * (1 - k * k), op = Math.min(1, u / 0.3, (4.5 - u) / 0.3);
        s += S4.terre(cx, cy, R, 0) + S4.rond(cx, cy, 4, "#18261f");
        s += `<g opacity="${op}">`;
        [90, 210, 330].forEach((g, i) => {
          const a = g * Math.PI / 180, ux = Math.cos(a), uy = -Math.sin(a), d = R + 9 + h, x = cx + d * ux, y = cy + d * uy;
          s += S4.ligne(cx + (R + 80) * ux, cy + (R + 80) * uy, cx, cy, C.gris, 1.2, 'stroke-dasharray="2 6" opacity="0.6"');
          s += S4.rond(x, y, 9, [C.orange, "#c79bd2", C.jaune][i]) + S4.fleche(x, y, x - 50 * ux, y - 50 * uy, C.corail, 4.5);
        });
        s += "</g>" + T(130, 70, "La Terre attire", { s: 18, c: C.corail }) + T(130, 92, "chaque objet", { s: 18, c: C.corail }) + T(130, 114, "vers son centre", { s: 18, c: C.corail });
      }
      return [S4.points(ETOILES, 1.6, C.craie, 0.3), s];
    }
  });
  const texte = () => {
    readout.innerHTML = terre
      ? `Tout objet à proximité de la Terre est en ${S4.fort("interaction gravitationnelle")} avec elle : la Terre attire l'objet et l'objet attire la Terre. Où que l'on soit, « vers le bas » veut dire <strong>vers le centre de la Terre</strong>.`
      : `Le Soleil et la Terre s'attirent mutuellement : c'est l'${S4.fort("interaction gravitationnelle")}. Les deux forces ont la même direction et des <strong>sens contraires</strong>, à chaque instant.`;
    sc.relance();
  };
  S4.choix([cfg.btnSystemeId, cfg.btnTerreId], i => { terre = i === 1; texte(); });
  texte();
}

/* ---------- d. Le poids ---------- */
function initWeightForce(cfg) {
  const { C, T, nb } = S4, readout = S4.$(cfg.readoutId), range = S4.$(cfg.mRangeId);
  const ASTRES = [
    { nom: "la Terre", g: 9.8, sol: "#4f6f5c", rel: "M0 300Q140 284 280 292T560 286V340H0Z" },
    { nom: "la Lune", g: 1.6, sol: "#8c8e8c", rel: "M0 296Q60 284 110 294Q150 306 200 292Q300 282 380 294Q430 304 480 290L560 292V340H0Z" },
    { nom: "Mars", g: 3.7, sol: "#a75f42", rel: "M0 298L70 270L120 292Q250 284 400 292L460 264L510 288L560 282V340H0Z" }
  ];
  let n = 0, x = 20, v = 0; // x : allongement du ressort (en pixels), qui oscille puis se stabilise
  const sc = S4.scene(cfg.svgId, {
    h: 330, pause: false, titre: "Objet suspendu à un dynamomètre, avec la flèche du poids",
    dessin({ dt }) {
      const a = ASTRES[n], m = Number(range.value), P = m * a.g, but = 4 + P / 980 * 56;
      if (dt === 0) { x = but; v = 0; }
      for (let i = 0; i < 4 && dt > 0; i++) { const h = dt / 4; v += (170 * (but - x) - 7 * v) * h; x += v * h; }
      const cote = 20 + 7.2 * Math.cbrt(m), yR = 62, y0 = yR + 34 + x, cy = y0 + 14 + cote / 2;
      let s = S4.forme(a.rel, a.sol);
      if (n === 1) s += S4.points([[90, 306], [420, 312], [250, 316]], 14, "#6f716f");
      // potence et dynamomètre à ressort
      s += S4.trait("M170 296V30H290", C.gris, 5) + S4.ligne(280, 30, 280, 44, C.gris, 2);
      s += S4.rect(264, 44, 32, 66, C.sombre, `rx="6" stroke="${C.gris}" stroke-width="1.5"`);
      let d = "M280 48"; for (let i = 0; i <= 12; i++) d += `L${280 + (i % 2 ? 8 : -8)} ${52 + i * (yR + 22 + x * 0.5 - 52) / 12}`;
      s += `<clipPath id="${cfg.svgId}-d"><rect x="264" y="44" width="32" height="66"/></clipPath>` + S4.trait(d, C.orange, 2, `clip-path="url(#${cfg.svgId}-d)"`);
      s += S4.ligne(280, 110, 280, y0 + 14, C.gris, 2);
      s += S4.rect(280 - cote / 2, y0 + 14, cote, cote, "#7d95ad", 'rx="5"') + T(280 - cote / 2 - 8, cy + 6, m + " kg", { a: "end", s: 19, c: C.craie });
      const L = Math.max(7, P / 980 * 104);
      s += S4.fleche(280, cy, 280, cy + L, C.corail, 6) + S4.rond(280, cy, 5.5, C.jaune);
      s += T(302, 84, nb(P) + " N", { a: "start", s: 27, c: C.jaune, g: 1 });
      s += T(280 + cote / 2 + 10, cy + 8, "P", { a: "start", s: 25, c: C.corail, i: 1 });
      s += T(470, 220, "g = " + nb(a.g, 1) + " N/kg", { s: 19 });
      return s;
    }
  });
  const texte = () => {
    const a = ASTRES[n], m = Number(range.value);
    readout.innerHTML = `Sur ${a.nom} : P = m × g = ${m} × ${nb(a.g, 1)} = ${S4.fort(nb(m * a.g) + " N")}. La masse ne dépend pas du lieu, le poids si.<br>Direction : la verticale. Sens : vers le centre de ${n === 0 ? "la Terre" : "l'astre"}. Point d'application : le centre de l'objet.`;
    sc.maj();
  };
  range.addEventListener("input", texte);
  S4.choix(cfg.buttonIds, i => { n = i; texte(); });
  texte();
}
