/* Animations du chapitre 7 — 4ème — "Circuit électrique"
   Une scène par sous-partie (a à d). Outils communs : S4 (animations-scenes-4eme.js).
   Les points orange montrent le sens du courant : de la borne + vers la borne − à l'extérieur du générateur. */

/* ---------- symboles normalisés, dessinés sur une feuille (fond opaque pour couper le fil) ---------- */
const CH7 = (() => {
  const { C, T } = S4, F = C.papier;
  const feuille = (h = 212, y = 14) => S4.panneau(16, y, 528, h);
  // pile verticale : borne + (grand trait) en haut
  const pile = (x, y) => S4.rect(x - 14, y - 7, 28, 14, F) + S4.ligne(x - 25, y - 7, x + 25, y - 7, C.encre, 3.5) + S4.ligne(x - 12, y + 7, x + 12, y + 7, C.encre, 8) + T(x - 38, y - 3, "+", { h: 1, s: 26, c: C.rouge }) + T(x - 38, y + 22, "−", { h: 1, s: 26, c: C.bleu });
  // lampe : force d'éclairage de 0 à 1
  function lampe(x, y, f = 1, grillee = false, r = 21) {
    let s = "";
    if (f > 0.03) for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + Math.PI / 8; s += S4.ligne(x + (r + 7) * Math.cos(a), y + (r + 7) * Math.sin(a), x + (r + 7 + 11 * f) * Math.cos(a), y + (r + 7 + 11 * f) * Math.sin(a), C.jaune, 4); }
    s += S4.rond(x, y, r, "#fff") + S4.rond(x, y, r, C.jaune, `opacity="${f * 0.95}"`) + S4.rond(x, y, r, "none", `stroke="${grillee ? C.rouge : C.encre}" stroke-width="3.5"`);
    const d = r * 0.707, c = grillee ? C.rouge : C.encre;
    if (grillee) return s + S4.ligne(x - d, y - d, x - 5, y - 5, c, 3.5) + S4.ligne(x + d, y + d, x + 5, y + 5, c, 3.5) + S4.ligne(x - d, y + d, x - 5, y + 5, c, 3.5) + S4.ligne(x + d, y - d, x + 5, y - 5, c, 3.5);
    return s + S4.ligne(x - d, y - d, x + d, y + d, c, 3) + S4.ligne(x - d, y + d, x + d, y - d, c, 3);
  }
  // diode horizontale ; sens = 1 : laisse passer vers la droite
  const diode = (x, y, sens, c) => S4.rect(x - 16, y - 20, 32, 40, F) + S4.groupe(`translate(${x} ${y}) scale(${sens} 1)`, S4.ligne(-18, 0, 18, 0, C.encre, 3) + S4.forme("M-15 -18L15 0L-15 18Z", c, `stroke="${C.encre}" stroke-width="2.5" stroke-linejoin="round"`) + S4.ligne(15, -18, 15, 18, C.encre, 4.5));
  // interrupteur horizontal ; o = ouverture de 0 à 1
  const inter = (x, y, o) => S4.rect(x - 24, y - 8, 48, 16, F) + S4.ligne(x - 24, y, x - 24 + 50 * Math.cos(o * 0.6), y - 50 * Math.sin(o * 0.6), C.encre, 5) + S4.rond(x - 24, y, 6, C.or, `stroke="${C.encre}" stroke-width="2"`) + S4.rond(x + 24, y, 6, C.or, `stroke="${C.encre}" stroke-width="2"`);
  const amp = (x, y, r = 21) => S4.rond(x, y, r, "#cfe6d3", `stroke="${C.encre}" stroke-width="3.5"`) + T(x, y + 8, "A", { h: 1, s: 24, c: C.vert });
  const fil = (ch, c = C.encre, w = 3.5) => S4.trait(ch.d, c, w);
  // n points répartis sur une boucle, décalés de s pixels
  const courant = (ch, n, s, op = 1) => op < 0.02 ? "" : `<g opacity="${op}">` + Array.from({ length: n }, (_, k) => { const p = ch.en(s + k * ch.long / n); return S4.rond(p[0].toFixed(1), p[1].toFixed(1), 6, C.or, `stroke="${C.encre}" stroke-width="1.5"`); }).join("") + "</g>";
  const etat = f => f ? { l: "allumée", c: C.brun } : { l: "éteinte", c: C.doux };
  return { feuille, pile, lampe, diode, inter, amp, fil, courant, etat };
})();

/* ---------- a. Le circuit électrique ---------- */
function initElectricCircuit(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId);
  // boucle parcourue à partir de la borne + : vers le haut, puis à droite
  const B = S4.chemin([[110, 124], [110, 54], [452, 54], [452, 194], [110, 194], [110, 124]]);
  let mode = 0, passant = true, o = 0, s0 = 0, f = 1; // o : ouverture de l'interrupteur, f : éclairage
  const passe = () => mode === 2 ? passant : mode === 0;
  const sc = S4.scene(cfg.svgId, {
    h: 292, sol: 240, titre: "Circuit avec une pile, un interrupteur ou une diode, et une lampe",
    dessin({ dt, e }) {
      const p = passe();
      o = e(o, mode === 1 ? 1 : 0, 10); f = e(f, p ? 1 : 0, 12);
      if (p) s0 += dt * 75;
      let s = CH7.feuille() + CH7.fil(B) + CH7.courant(B, 13, s0, p ? 1 : 0.25) + CH7.pile(110, 124) + CH7.lampe(452, 124, f, false, 27);
      if (mode === 2) s += CH7.diode(280, 54, passant ? 1 : -1, passant ? "#cfe6d3" : "#f6d9cd") + T(280, 100, "diode");
      else s += CH7.inter(280, 54, o) + T(280, 86, mode === 1 ? "interrupteur ouvert" : "interrupteur fermé");
      if (p) s += S4.fleche(302, 176, 258, 176, C.or, 4) + T(280, 164, "sens du courant", { s: 14.5, c: C.brun });
      return s + T(110, 278, "pile (générateur)") + T(452, 278, "lampe (récepteur)");
    },
    fiche() {
      const p = passe();
      return { titre: mode === 2 ? "Avec une diode" : mode ? "Boucle ouverte" : "Boucle fermée", l: [{ p: "la lampe est" }, CH7.etat(p), { p: "le courant" }, { l: p ? "circule" : "ne circule pas" }, { sep: 1 }, mode === 2 ? { v: passant ? "sens passant" : "sens bloquant", non: !passant } : { v: mode ? "circuit interrompu" : "énergie transférée", non: mode === 1 }] };
    }
  });
  const maj = () => {
    if (mode === 0) S4.texte(readout, "La boucle est fermée : le courant circule", "L'énergie électrique est transférée du générateur (la pile) au récepteur (la lampe).");
    else if (mode === 1) S4.texte(readout, "La boucle est ouverte : le courant ne circule nulle part", "La suite de conducteurs est interrompue en un seul endroit, et cela suffit pour éteindre la lampe.");
    else if (passant) S4.texte(readout, "Dans ce sens, la diode laisse passer le courant", "Clique encore sur « Diode » pour la retourner.");
    else S4.texte(readout, "Dans l'autre sens, la diode bloque le courant", "La diode et la DEL ont un sens de branchement. Clique encore sur « Diode » pour la retourner.");
    sc.maj();
  };
  S4.choix([cfg.btnFermeId, cfg.btnOuvertId, cfg.btnDiodeId], k => { passant = k === 2 && mode === 2 ? !passant : true; mode = k; maj(); });
  maj();
}

/* ---------- b. Les différents types de circuit ---------- */
function initCircuitTypes(cfg) {
  const { C, T } = S4, readout = S4.$(cfg.readoutId), casser = S4.$(cfg.btnCasserId);
  const SERIE = S4.chemin([[96, 128], [96, 62], [480, 62], [480, 196], [96, 196], [96, 128]]);
  const B1 = S4.chemin([[96, 126], [96, 46], [300, 46], [300, 206], [96, 206], [96, 126]]), B2 = S4.chemin([[96, 126], [96, 46], [474, 46], [474, 206], [96, 206], [96, 126]]);
  let deriv = false, grillee = false, s0 = 0, f1 = 1, f2 = 1;
  const nom = (x, y, n) => T(x, y, n, { h: 1, s: 22 });
  const sc = S4.scene(cfg.svgId, {
    h: 292, sol: 240, titre: "Deux lampes en série ou en dérivation",
    dessin({ dt, e }) {
      const on1 = !grillee, on2 = deriv || !grillee;
      f1 = e(f1, on1 ? 1 : 0, 12); f2 = e(f2, on2 ? 1 : 0, 12);
      if (on2) s0 += dt * 75;
      let s = CH7.feuille();
      if (!deriv) {
        s += CH7.fil(SERIE) + CH7.courant(SERIE, 14, s0, on1 ? 1 : 0.25) + CH7.lampe(220, 62, f1, grillee, 25) + CH7.lampe(372, 62, f2, false, 25) + nom(220, 122, "L₁") + nom(372, 122, "L₂");
      } else {
        s += CH7.fil(B2) + CH7.fil(B1) + CH7.courant(B2, 13, s0) + CH7.courant(B1, 10, s0 + 20, on1 ? 1 : 0) + S4.rond(300, 46, 6, C.encre) + S4.rond(300, 206, 6, C.encre);
        s += CH7.lampe(300, 126, f1, grillee, 25) + CH7.lampe(474, 126, f2, false, 25) + nom(238, 134, "L₁") + nom(412, 134, "L₂");
      }
      return s + CH7.pile(96, 126) + T(280, 278, deriv ? "deux boucles" : "une seule boucle");
    },
    fiche() {
      const on2 = deriv || !grillee;
      return { titre: deriv ? "En dérivation" : "En série", l: [{ kv: ["boucles", deriv ? "2" : "1"] }, { sep: 1 }, { kv: ["lampe L₁", grillee ? "grillée" : "allumée", grillee ? C.rouge : C.brun] }, { kv: ["lampe L₂", on2 ? "allumée" : "éteinte", on2 ? C.brun : C.doux] }, grillee && { v: deriv ? "boucles indépendantes" : "la boucle est ouverte", non: !deriv }] };
    }
  });
  const maj = () => {
    casser.textContent = grillee ? "💡 Remplacer la lampe" : "💡 Griller une lampe";
    if (!grillee) S4.texte(readout, deriv ? "En dérivation, les lampes sont sur des boucles différentes" : "En série, les lampes sont sur une seule et même boucle", "Que devient L₂ si on grille L₁ ?");
    else if (deriv) S4.texte(readout, "L₂ reste allumée", "L₁ a ouvert sa propre boucle, mais L₂ est sur une autre boucle : elles fonctionnent indépendamment.");
    else S4.texte(readout, "L₂ s'éteint aussi", "L₁ grillée ouvre la seule boucle du circuit : le courant ne circule plus.");
    sc.maj();
  };
  S4.choix([cfg.btnSerieId, cfg.btnDerivationId], k => { deriv = k === 1; grillee = false; maj(); });
  casser.addEventListener("click", () => { grillee = !grillee; maj(); });
  maj();
}

/* ---------- c. La sécurité électrique ---------- */
function initElectricalSafety(cfg) {
  const { C, T, borne, lisse, rect } = S4, $ = S4.$, readout = $(cfg.readoutId), range = $(cfg.iRangeId), rangee = $(cfg.iRowId);
  const SEUIL = 20;
  const BOUCLE = S4.chemin([[110, 130], [110, 54], [456, 54], [456, 200], [110, 200], [110, 130]]), COURT = S4.chemin([[110, 130], [110, 54], [256, 54], [256, 200], [110, 200], [110, 130]]), MAISON = S4.chemin([[52, 196], [52, 86], [508, 86], [508, 196], [52, 196]]);
  let n = 0, s0 = 0, lev = 0, cc = false;
  const sc = S4.scene(cfg.svgId, {
    h: 296, sol: () => n === 1 ? 252 : 244, pose: 4.5, titre: "Court-circuit, électrocution ou surintensité",
    dessin({ t, dt, e }) {
      let s = "";
      if (n === 0) {
        // un fil vient relier les deux bornes : la lampe s'éteint, le fil chauffe
        const u = t % 8, pose = lisse((u - 1.4) / 0.6), ch = u > 2 ? borne((u - 2) / 2) : 0, dy = -34 * (1 - pose);
        cc = u > 2; s0 += dt * (cc ? 420 : 75);
        s += CH7.feuille(216) + CH7.fil(BOUCLE) + (cc ? "" : CH7.courant(BOUCLE, 13, s0));
        s += `<g opacity="${borne((u - 0.7) / 0.4)}">${S4.ligne(256, 54 + dy, 256, 200 + dy, `rgb(${Math.round(127 + 97 * ch)},${Math.round(154 - 81 * ch)},${Math.round(168 - 121 * ch)})`, 8)}</g>`;
        if (cc) s += CH7.courant(COURT, 16, s0);
        if (ch > 0.55) { const k = borne((ch - 0.55) / 0.4); s += S4.flamme(242, 146, 46 * k, t + 2) + S4.flamme(272, 146, 50 * k, t + 1) + S4.flamme(256, 142, 82 * k, t); }
        s += CH7.pile(110, 130) + CH7.lampe(456, 128, cc ? 0 : 1, false, 26) + T(256, 281, "un très bon conducteur relie les deux bornes", { o: borne((u - 0.7) / 0.4) });
      } else if (n === 1) {
        // le courant traverserait le corps, du fil jusqu'au sol
        s0 += dt * 60;
        s += S4.trait("M-6 92H186Q204 92 212 104L226 122", C.encre, 10) + S4.trait("M206 98L216 108L229 124", "#d98a3a", 6) + S4.perso(330, 258, 212, { c: C.pale, bas: "#9fb8c4", main: [234, 126], dos: 1 });
        const corps = S4.chemin([[234, 126], [330, 116], [330, 166], [318, 252]]);
        for (let k = 0; k < 6; k++) { const p = corps.en(s0 + k * corps.long / 6); s += S4.rond(p[0].toFixed(1), p[1].toFixed(1), 6, C.or, `stroke="${C.encre}" stroke-width="1.5"`); }
        s += T(92, 76, "fil dénudé", { c: C.rouge }) + S4.forme("M480 62L532 152H428Z", C.jaune, `stroke="${C.encre}" stroke-width="5" stroke-linejoin="round"`) + S4.forme("M484 84L466 120H480L473 144L496 108H481Z", C.encre) + T(480, 180, "danger", { h: 1, s: 22, c: C.rouge }) + T(330, 285, "le corps humain est conducteur");
      } else {
        const I = Number(range.value), ouvert = I > SEUIL, c = ouvert ? C.rouge : C.vert;
        lev = e(lev, ouvert ? 1 : 0, 14); if (!ouvert) s0 += dt * I * 8;
        s += CH7.feuille(216) + CH7.fil(MAISON) + (I > 0 ? CH7.courant(MAISON, 18, s0, ouvert ? 0 : 1) : "");
        // disjoncteur : le levier tombe quand I dépasse le seuil
        s += rect(112, 32, 82, 108, "#fff", `rx="8" stroke="${C.encre}" stroke-width="3"`) + rect(136, 50, 34, 56, C.encre, 'rx="5"') + rect(139, 53 + 27 * lev, 28, 23, ouvert ? C.rouge : "#4fa57d", 'rx="4"') + T(153, 128, ouvert ? "ouvert" : "fermé", { c }) + T(153, 160, "disjoncteur");
        const f = ouvert || I === 0 ? 0 : 1;
        s += CH7.lampe(330, 86, f, false, 23) + CH7.lampe(426, 86, f, false, 23) + T(378, 142, "appareils de la maison");
        // échelle d'intensité
        const X = v => 60 + v / 35 * 440;
        s += rect(52, 248, 456, 40, C.papier, 'rx="8"') + rect(60, 254, 440, 13, C.papier2, 'rx="6.5"') + rect(60, 254, 440 * I / 35, 13, ouvert ? C.rouge : "#4fa57d", 'rx="6.5"') + S4.ligne(X(SEUIL), 249, X(SEUIL), 272, C.encre, 3);
        for (const v of [0, 10, 20, 30]) s += T(X(v), 283, v + " A", { s: 13.5, a: v ? "middle" : "start" });
      }
      return s;
    },
    fiche() {
      if (n === 0) return { titre: "Court-circuit", l: [{ p: "intensité" }, { l: cc ? "très grande" : "normale", c: cc ? C.rouge : C.encre }, { p: "la lampe est" }, CH7.etat(!cc), { sep: 1 }, cc ? { v: "risque d'incendie", non: 1 } : { p: "Que se passe-t-il si on relie les deux bornes ?" }] };
      if (n === 1) return { titre: "Électrocution", l: [{ p: "Le courant passerait par" }, { l: "la main, le corps, puis le sol" }, { sep: 1 }, { v: "danger de mort", non: 1 }, { p: "On ne touche jamais un fil dénudé." }] };
      const I = Number(range.value), o = I > SEUIL;
      return { titre: "Surintensité", l: [{ r: "I = " + I + " A", c: o ? C.rouge : C.brun }, { kv: ["seuil", SEUIL + " A"] }, { sep: 1 }, { p: "le disjoncteur" }, { v: o ? "ouvre le circuit" : "reste fermé", non: o }] };
    }
  });
  const maj = () => {
    const I = Number(range.value);
    rangee.style.display = n === 2 ? "block" : "none";
    if (n === 0) S4.texte(readout, "Un générateur en court-circuit peut provoquer un incendie", "Ses bornes sont reliées par un très bon conducteur : l'intensité devient très grande et le fil chauffe.");
    else if (n === 1) S4.texte(readout, "Le corps humain est conducteur", "Toucher un fil de l'installation électrique d'une habitation peut provoquer une électrocution.");
    else if (I > SEUIL) S4.texte(readout, "Le disjoncteur ouvre le circuit", `I = ${I} A dépasse le seuil de 20 A : c'est une surintensité. Le circuit est coupé pour éviter un incendie.`);
    else S4.texte(readout, "Le disjoncteur surveille l'intensité", `I = ${I} A ne dépasse pas le seuil de 20 A : le circuit reste fermé. Augmente l'intensité.`);
    sc.maj();
  };
  S4.choix(cfg.buttonIds, k => { n = k; maj(); sc.relance(); });
  range.addEventListener("input", maj);
  maj();
}

/* ---------- d. L'intensité : le nombre de points est proportionnel à I ---------- */
function initCurrentIntensity(cfg) {
  const { C, T, i } = S4, $ = S4.$, readout = $(cfg.readoutId), r1 = $(cfg.i1RangeId), r2 = $(cfg.i2RangeId);
  const SERIE = S4.chemin([[96, 128], [96, 56], [482, 56], [482, 196], [96, 196], [96, 128]]);
  const B1 = S4.chemin([[84, 126], [84, 48], [314, 48], [314, 208], [84, 208], [84, 126]]), B2 = S4.chemin([[84, 126], [84, 48], [478, 48], [478, 208], [84, 208], [84, 126]]);
  const I = (n, v) => `${i("I")}${n} = ${v} A`;
  let deriv = false, s0 = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 296, sol: 244, titre: "Ampèremètres dans un circuit en série ou en dérivation",
    dessin({ dt }) {
      const i1 = Number(r1.value), i2 = Number(r2.value), val = (x, y, n, v, a = "middle") => T(x, y, I(n, v), { h: 1, s: 21, c: C.brun, a });
      s0 += dt * 55;
      let s = CH7.feuille(216);
      if (!deriv) {
        s += CH7.fil(SERIE) + CH7.courant(SERIE, i1 * 4, s0) + CH7.pile(96, 126) + CH7.amp(206, 56) + CH7.lampe(344, 56, Math.min(1, i1 / 5)) + CH7.amp(482, 126);
        s += val(206, 104, "₁", i1) + val(450, 133, "₂", i1, "end");
      } else {
        s += CH7.fil(B2) + CH7.fil(B1) + CH7.courant(B1, i1 * 3, s0) + CH7.courant(B2, Math.round(i2 * 3 * B2.long / B1.long), s0 + 9) + S4.rond(314, 48, 6, C.encre) + S4.rond(314, 208, 6, C.encre) + CH7.pile(84, 126);
        s += CH7.amp(196, 48) + CH7.amp(314, 98) + CH7.lampe(314, 164, Math.min(1, i1 / 5), false, 18) + CH7.amp(478, 98) + CH7.lampe(478, 164, Math.min(1, i2 / 5), false, 18);
        s += val(196, 96, "", i1 + i2) + val(286, 138, "₁", i1, "end") + val(450, 138, "₂", i2, "end");
      }
      return s + T(280, 282, "A : ampèremètre, branché en série");
    },
    fiche() {
      const i1 = Number(r1.value), i2 = Number(r2.value);
      return deriv
        ? { titre: "En dérivation", l: [{ f: `${i("I")} = ${i("I")}₁ + ${i("I")}₂` }, { f: `= ${i1} + ${i2}` }, { r: I("", i1 + i2) }, { sep: 1 }, { v: "loi d'additivité" }] }
        : { titre: "En série", l: [{ f: `${i("I")}₁ = ${i("I")}₂` }, { r: `${i1} A = ${i1} A` }, { sep: 1 }, { p: "la même intensité partout" }, { v: "loi d'unicité" }] };
    }
  });
  const maj = () => {
    r2.disabled = !deriv; r2.style.opacity = deriv ? 1 : 0.35;
    if (deriv) S4.texte(readout, "En dérivation, les intensités s'additionnent", "Le courant se partage entre les deux branches, puis se rassemble. Compte les points orange : plus l'intensité est grande, plus il y en a.");
    else S4.texte(readout, "En série, l'intensité est la même partout", "Les deux ampèremètres affichent la même valeur, avant et après la lampe.");
    sc.maj();
  };
  r1.addEventListener("input", maj); r2.addEventListener("input", maj);
  S4.choix([cfg.btnSerieId, cfg.btnDerivationId], k => { deriv = k === 1; maj(); });
  maj();
}
