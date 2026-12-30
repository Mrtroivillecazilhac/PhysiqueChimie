/* Animations du chapitre 7 — 4ème — "Circuit électrique"
   Une scène par sous-partie (a à d). Outils communs : S4 (animations-common.js).
   Les points jaunes montrent le sens du courant : de la borne + vers la borne − à l'extérieur du générateur. */

/* ---------- symboles normalisés (fond opaque pour couper le fil) ---------- */
const CH7 = (() => {
  const { C, T } = S4, F = C.nuit;
  // pile verticale : borne + (grand trait) en haut
  const pile = (x, y) => S4.rect(x - 14, y - 7, 28, 14, F) + S4.ligne(x - 24, y - 7, x + 24, y - 7, C.jaune, 3) + S4.ligne(x - 12, y + 7, x + 12, y + 7, C.jaune, 7) + T(x - 38, y - 6, "+", { s: 24, c: C.jaune }) + T(x - 38, y + 22, "−", { s: 24, c: C.jaune });
  // lampe : force d'éclairage de 0 à 1
  function lampe(x, y, f = 1, grillee = false, r = 21) {
    let s = "";
    if (f > 0.03) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + Math.PI / 8; s += S4.ligne(x + (r + 7) * Math.cos(a), y + (r + 7) * Math.sin(a), x + (r + 7 + 11 * f) * Math.cos(a), y + (r + 7 + 11 * f) * Math.sin(a), C.jaune, 3); }
    s += S4.rond(x, y, r, F, `stroke="${grillee ? C.corail : C.craie}" stroke-width="3"`) + S4.rond(x, y, r - 1.5, C.jaune, `opacity="${f * 0.75}"`);
    const d = r * 0.707, c = grillee ? C.corail : f > 0.4 ? "#18261f" : C.craie;
    if (grillee) return s + S4.ligne(x - d, y - d, x - 5, y - 5, c, 3) + S4.ligne(x + d, y + d, x + 5, y + 5, c, 3) + S4.ligne(x - d, y + d, x - 5, y + 5, c, 3) + S4.ligne(x + d, y - d, x + 5, y - 5, c, 3);
    return s + S4.ligne(x - d, y - d, x + d, y + d, c, 3) + S4.ligne(x - d, y + d, x + d, y - d, c, 3);
  }
  // diode horizontale ; sens = 1 : laisse passer vers la droite
  const diode = (x, y, sens, c) => S4.rect(x - 16, y - 18, 32, 36, F) + S4.groupe(`translate(${x} ${y}) scale(${sens} 1)`, S4.forme("M-14 -17L14 0L-14 17Z", c) + S4.ligne(14, -17, 14, 17, c, 4) + S4.ligne(-18, 0, 18, 0, C.gris, 3));
  // interrupteur horizontal ; o = ouverture de 0 à 1
  const inter = (x, y, o) => S4.rect(x - 24, y - 8, 48, 16, F) + S4.ligne(x - 24, y, x - 24 + 50 * Math.cos(o * 0.6), y - 50 * Math.sin(o * 0.6), C.orange, 4) + S4.rond(x - 24, y, 5, C.orange) + S4.rond(x + 24, y, 5, C.orange);
  const amp = (x, y, r = 21) => S4.rond(x, y, r, F, `stroke="${C.vert}" stroke-width="3"`) + T(x, y + 8, "A", { s: 23, c: C.vert, g: 1 });
  const fil = (ch, c = C.gris) => S4.trait(ch.d, c, 3);
  // n points répartis sur une boucle, décalés de s pixels
  const courant = (ch, n, s, op = 1) => op < 0.02 ? "" : Array.from({ length: n }, (_, i) => { const p = ch.en(s + i * ch.long / n); return S4.rond(p[0].toFixed(1), p[1].toFixed(1), 5, C.jaune); }).join("").replace(/^/, `<g opacity="${op}">`) + "</g>";
  return { pile, lampe, diode, inter, amp, fil, courant };
})();

/* ---------- a. Le circuit électrique ---------- */
function initElectricCircuit(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId);
  // boucle parcourue à partir de la borne + : à gauche vers le haut, puis à droite
  const B = S4.chemin([[110, 150], [110, 66], [450, 66], [450, 226], [110, 226], [110, 150]]);
  let mode = 0, passant = true, o = 0, s0 = 0, f = 1; // o : ouverture de l'interrupteur, f : éclairage
  const sc = S4.scene(cfg.svgId, {
    h: 280, titre: "Circuit avec une pile, un interrupteur ou une diode, et une lampe",
    dessin({ dt, e }) {
      const passe = mode === 2 ? passant : mode === 0;
      o = e(o, mode === 1 ? 1 : 0, 10); f = e(f, passe ? 1 : 0, 12);
      if (passe) s0 += dt * 75;
      let s = CH7.fil(B) + CH7.courant(B, 14, s0, passe ? 1 : 0.35);
      s += CH7.pile(110, 150) + T(56, 206, "pile", { s: 19 });
      s += CH7.lampe(450, 146, f, false, 27) + T(504, 210, "lampe", { s: 19 });
      if (mode === 2) s += CH7.diode(280, 66, passant ? 1 : -1, passant ? C.vert : C.corail) + T(280, 110, "diode", { s: 19, c: passant ? C.vert : C.corail });
      else s += CH7.inter(280, 66, o) + T(280, 110, mode === 1 ? "interrupteur ouvert" : "interrupteur fermé", { s: 19, c: C.orange });
      if (passe) s += S4.fleche(256, 252, 214, 252, C.jaune, 3) + T(268, 258, "sens du courant", { s: 17, c: C.jaune, a: "start" });
      return s;
    }
  });
  const texte = () => {
    readout.innerHTML = mode === 0
      ? `La boucle est ${S4.fort("fermée")} : le courant circule et l'énergie électrique est transférée du générateur (la pile) au récepteur (la lampe).`
      : mode === 1 ? `La boucle est ${S4.fort("ouverte", C.corail)} : la suite de conducteurs est interrompue, le courant ne circule <strong>nulle part</strong> et la lampe est éteinte.`
      : passant ? `Diode branchée dans le sens ${S4.fort("passant", C.vert)} : elle laisse passer le courant, la lampe brille. Clique encore sur « Diode » pour la retourner.`
      : `Diode branchée dans ${S4.fort("l'autre sens", C.corail)} : elle ne laisse pas passer le courant, la lampe reste éteinte.`;
    sc.maj();
  };
  S4.choix([cfg.btnFermeId, cfg.btnOuvertId, cfg.btnDiodeId], i => { passant = i === 2 && mode === 2 ? !passant : true; mode = i; texte(); });
  texte();
}

/* ---------- b. Les différents types de circuit ---------- */
function initCircuitTypes(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId), casser = S4.$(cfg.btnCasserId);
  const SERIE = S4.chemin([[90, 150], [90, 70], [470, 70], [470, 230], [90, 230], [90, 150]]);
  const B1 = S4.chemin([[90, 150], [90, 60], [300, 60], [300, 230], [90, 230], [90, 150]]);
  const B2 = S4.chemin([[90, 150], [90, 60], [470, 60], [470, 230], [90, 230], [90, 150]]);
  let deriv = false, grillee = false, s0 = 0, f1 = 1, f2 = 1;
  const sc = S4.scene(cfg.svgId, {
    h: 285, titre: "Deux lampes en série ou en dérivation",
    dessin({ dt, e }) {
      const on1 = !grillee, on2 = deriv || !grillee;
      f1 = e(f1, on1 ? 1 : 0, 12); f2 = e(f2, on2 ? 1 : 0, 12);
      if (on2) s0 += dt * 75;
      let s;
      if (!deriv) {
        s = CH7.fil(SERIE) + CH7.courant(SERIE, 15, s0, on1 ? 1 : 0.35);
        s += CH7.lampe(220, 70, f1, grillee, 25) + CH7.lampe(370, 70, f2, false, 25) + T(220, 124, "L₁", { s: 21, c: C.craie }) + T(370, 124, "L₂", { s: 21, c: C.craie });
      } else {
        s = CH7.fil(B2) + CH7.fil(B1) + CH7.courant(B2, 13, s0) + CH7.courant(B1, 10, s0 + 20, on1 ? 1 : 0);
        s += S4.rond(300, 60, 5, C.gris) + S4.rond(300, 230, 5, C.gris);
        s += CH7.lampe(300, 145, f1, grillee, 25) + CH7.lampe(470, 145, f2, false, 25) + T(240, 153, "L₁", { s: 21, c: C.craie }) + T(410, 153, "L₂", { s: 21, c: C.craie });
      }
      return s + CH7.pile(90, 150);
    }
  });
  const texte = () => {
    casser.textContent = grillee ? "💡 Remplacer la lampe" : "💡 Griller une lampe";
    readout.innerHTML = !grillee
      ? (deriv ? `Circuit ${S4.fort("en dérivation")} : les lampes sont sur des boucles différentes.` : `Circuit ${S4.fort("en série")} : les lampes sont sur une seule et même boucle.`)
      : (deriv ? `L₁ est grillée : sa boucle est ouverte. L₂ est sur une autre boucle, elle ${S4.fort("reste allumée")}. Les boucles fonctionnent indépendamment.` : `L₁ est grillée : elle ouvre la seule boucle du circuit. Le courant ne circule plus, ${S4.fort("L₂ s'éteint aussi", C.corail)}.`);
    sc.maj();
  };
  S4.choix([cfg.btnSerieId, cfg.btnDerivationId], i => { deriv = i === 1; grillee = false; texte(); });
  casser.addEventListener("click", () => { grillee = !grillee; texte(); });
  texte();
}

/* ---------- c. La sécurité électrique ---------- */
function initElectricalSafety(cfg) {
  const { C, T, borne, lisse } = S4, $ = S4.$, readout = $(cfg.readoutId), range = $(cfg.iRangeId), rangee = $(cfg.iRowId);
  const SEUIL = 20;
  const BOUCLE = S4.chemin([[110, 160], [110, 80], [450, 80], [450, 236], [110, 236], [110, 160]]);
  const COURT = S4.chemin([[110, 160], [110, 80], [250, 80], [250, 236], [110, 236], [110, 160]]);
  const MAISON = S4.chemin([[60, 226], [60, 90], [500, 90], [500, 226], [60, 226]]);
  let n = 0, s0 = 0, lev = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 300, pose: 4.5, titre: "Court-circuit, électrocution ou surintensité",
    dessin({ t, dt, e }) {
      let s = "";
      if (n === 0) {
        // un fil vient relier les deux bornes : la lampe s'éteint, le fil chauffe
        const u = t % 8, pose = lisse((u - 1.4) / 0.6), cc = u > 2, ch = cc ? borne((u - 2) / 2) : 0;
        s0 += dt * (cc ? 420 : 75);
        s += CH7.fil(BOUCLE) + (cc ? "" : CH7.courant(BOUCLE, 14, s0));
        const dy = -70 * (1 - pose), cf = `rgb(${Math.round(201 + 23 * ch)},${Math.round(194 - 90 * ch)},${Math.round(176 - 110 * ch)})`;
        s += `<g opacity="${borne((u - 0.7) / 0.4)}">${S4.ligne(250, 80 + dy, 250, 236 + dy, cf, 6)}</g>`;
        if (cc) s += CH7.courant(COURT, 16, s0);
        if (ch > 0.55) s += S4.flamme(250, 168, 78 * borne((ch - 0.55) / 0.4), t) + S4.flamme(236, 172, 44 * borne((ch - 0.55) / 0.4), t + 2) + S4.flamme(266, 172, 48 * borne((ch - 0.55) / 0.4), t + 1);
        s += CH7.pile(110, 160) + CH7.lampe(450, 158, cc ? 0 : 1, false, 25);
        s += T(276, 262, "fil très bon conducteur", { s: 18, c: cc ? C.corail : C.gris, o: borne((u - 0.7) / 0.4) });
      } else if (n === 1) {
        // le courant passerait du fil vers le sol à travers le corps
        s0 += dt * 60;
        s += S4.rect(0, 262, 560, 38, "#24332c") + S4.ligne(0, 262, 560, 262, C.gris, 2);
        s += S4.trait("M0 96H196Q214 96 222 108L232 122", C.corail, 7) + S4.trait("M214 100L224 111L234 125", "#e9b872", 5);
        s += S4.perso(330, 262, 206, "#5d776a", [238, 128]);
        const corps = S4.chemin([[238, 128], [330, 122], [330, 178], [314, 256]]);
        for (let i = 0; i < 6; i++) { const p = corps.en(s0 + i * corps.long / 6); s += S4.rond(p[0].toFixed(1), p[1].toFixed(1), 5, C.jaune); }
        s += T(96, 78, "fil dénudé", { s: 19, c: C.corail }) + S4.forme("M474 92L524 178H424Z", "none", `stroke="${C.jaune}" stroke-width="5" stroke-linejoin="round"`) + S4.forme("M478 112L460 146H474L468 170L490 134H475Z", C.jaune) + T(474, 206, "danger", { s: 20, c: C.jaune, g: 1 });
      } else {
        const I = Number(range.value), ouvert = I > SEUIL;
        lev = e(lev, ouvert ? 1 : 0, 14); if (!ouvert) s0 += dt * I * 8;
        s += CH7.fil(MAISON) + (I > 0 ? CH7.courant(MAISON, 18, s0, ouvert ? 0 : 1) : "");
        // disjoncteur : le levier tombe quand I dépasse le seuil
        const c = ouvert ? C.corail : C.vert;
        s += S4.rect(130, 44, 76, 104, C.sombre, `rx="8" stroke="${c}" stroke-width="3"`) + S4.rect(152, 62, 32, 54, C.nuit, 'rx="5"') + S4.rect(155, 65 + 26 * lev, 26, 22, c, 'rx="4"') + T(168, 138, ouvert ? "ouvert" : "fermé", { s: 17, c });
        s += T(168, 172, "disjoncteur", { s: 18 });
        // appareils de la maison
        const f = ouvert || I === 0 ? 0 : 1;
        s += CH7.lampe(330, 90, f, false, 22) + CH7.lampe(420, 90, f, false, 22);
        // échelle d'intensité
        const X = v => 110 + v / 35 * 340;
        s += S4.rect(108, 192, 344, 60, C.nuit) + S4.rect(X(0), 210, X(35) - X(0), 16, "rgba(255,255,255,0.05)", `rx="8" stroke="${C.gris}" stroke-width="1.5"`) + S4.rect(X(0), 210, X(I) - X(0), 16, c, 'rx="8"') + S4.ligne(X(SEUIL), 202, X(SEUIL), 234, C.jaune, 3);
        s += T(X(SEUIL), 256, "seuil : 20 A", { s: 18, c: C.jaune }) + T(280, 288, "I = " + I + " A", { s: 24, c: C.craie });
      }
      return s;
    }
  });
  const texte = () => {
    const I = Number(range.value);
    rangee.style.display = n === 2 ? "block" : "none";
    readout.innerHTML = n === 0
      ? `Les bornes du générateur sont reliées par un très bon conducteur : il est en ${S4.fort("court-circuit", C.corail)}. L'intensité devient très grande, le fil chauffe et peut provoquer un <strong>incendie</strong>.`
      : n === 1 ? `Le corps humain est conducteur : toucher un fil de l'installation électrique d'une habitation peut provoquer une ${S4.fort("électrocution", C.corail)}. On ne touche jamais un fil dénudé.`
      : I > SEUIL ? `I = ${I} A dépasse 20 A : c'est une ${S4.fort("surintensité", C.corail)}. Le disjoncteur <strong>ouvre le circuit</strong> pour éviter un incendie.`
      : `I = ${I} A ne dépasse pas 20 A : le disjoncteur reste ${S4.fort("fermé", C.vert)}, les appareils fonctionnent.`;
    sc.maj();
  };
  S4.choix(cfg.buttonIds, i => { n = i; texte(); sc.relance(); });
  range.addEventListener("input", texte);
  texte();
}

/* ---------- d. L'intensité : le nombre de points est proportionnel à I ---------- */
function initCurrentIntensity(cfg) {
  const { C, T } = S4, $ = S4.$, readout = $(cfg.readoutId), r1 = $(cfg.i1RangeId), r2 = $(cfg.i2RangeId);
  const SERIE = S4.chemin([[84, 150], [84, 66], [476, 66], [476, 234], [84, 234], [84, 150]]);
  const B1 = S4.chemin([[70, 150], [70, 58], [310, 58], [310, 242], [70, 242], [70, 150]]);
  const B2 = S4.chemin([[70, 150], [70, 58], [470, 58], [470, 242], [70, 242], [70, 150]]);
  let deriv = false, s0 = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 292, titre: "Ampèremètres dans un circuit en série ou en dérivation",
    dessin({ dt }) {
      const i1 = Number(r1.value), i2 = Number(r2.value);
      s0 += dt * 55;
      let s;
      const val = (x, y, nom, v, a = "middle") => T(x, y, `${nom} = ${v} A`, { s: 22, c: C.jaune, a });
      if (!deriv) {
        s = CH7.fil(SERIE) + CH7.courant(SERIE, i1 * 4, s0) + CH7.pile(84, 150);
        s += CH7.amp(200, 66) + CH7.lampe(338, 66, Math.min(1, i1 / 5)) + CH7.amp(476, 150);
        s += val(200, 116, "I₁", i1) + val(446, 158, "I₂", i1, "end");
      } else {
        s = CH7.fil(B2) + CH7.fil(B1) + CH7.courant(B1, i1 * 3, s0) + CH7.courant(B2, Math.round(i2 * 3 * B2.long / B1.long), s0 + 9) + S4.rond(310, 58, 5, C.gris) + S4.rond(310, 242, 5, C.gris) + CH7.pile(70, 150);
        s += CH7.amp(180, 58) + CH7.amp(310, 112) + CH7.lampe(310, 194, Math.min(1, i1 / 5), false, 19) + CH7.amp(470, 112) + CH7.lampe(470, 194, Math.min(1, i2 / 5), false, 19);
        s += val(180, 108, "I", i1 + i2) + val(280, 156, "I₁", i1, "end") + val(442, 156, "I₂", i2, "end");
      }
      return s;
    }
  });
  const texte = () => {
    const i1 = Number(r1.value), i2 = Number(r2.value);
    r2.disabled = !deriv; r2.style.opacity = deriv ? 1 : 0.35;
    readout.innerHTML = deriv
      ? `${S4.fort("Loi d'additivité")} : I = I₁ + I₂ = ${i1} + ${i2} = ${S4.fort(i1 + i2 + " A")}. Le courant se partage entre les deux branches, puis se rassemble.`
      : `${S4.fort("Loi d'unicité")} : I₁ = I₂ = ${S4.fort(i1 + " A")}. En série, l'intensité est la même en tout point du circuit, avant et après la lampe.`;
    sc.maj();
  };
  r1.addEventListener("input", texte); r2.addEventListener("input", texte);
  S4.choix([cfg.btnSerieId, cfg.btnDerivationId], i => { deriv = i === 1; texte(); });
  texte();
}
