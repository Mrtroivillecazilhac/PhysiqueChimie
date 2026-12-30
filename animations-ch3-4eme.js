/* Animations du chapitre 3 — 4ème — "Les combustions"
   Outils communs : S4 (animations-scenes-4eme.js). */

const ch3Molecule = (x, y, r, type, a = 0) => {
  const M = { O2: [["O", -0.85, 0], ["O", 0.85, 0]], N2: [["N", -0.85, 0], ["N", 0.85, 0]], CO2: [["O", -1.6, 0], ["O", 1.6, 0], ["C", 0, 0]], CO: [["O", 0.85, 0], ["C", -0.85, 0]], H2O: [["H", -1, 0.8], ["H", 1, 0.8], ["O", 0, 0]], C: [["C", 0, 0]] }[type], c = Math.cos(a), s = Math.sin(a);
  return M.map(([el, u, v]) => S4.atome(x + (u * c - v * s) * r, y + (u * s + v * c) * r, el === "H" ? r * 0.7 : r, el, false)).join("");
};
const ch3Buches = (x, y) => S4.groupe(`translate(${x} ${y})`, S4.ligne(-62, -6, 58, -26, "#7a4f2b", 20) + S4.ligne(62, -6, -58, -26, "#94623a", 20) + S4.rond(-62, -6, 9, "#d9b083") + S4.rond(62, -6, 9, "#d9b083"));
const ch3Fumee = (x, y, t, n = 4) => Array.from({ length: n }, (_, i) => { const u = (t * 0.28 + i / n) % 1; return S4.rond((x + 14 * Math.sin(u * 5 + i)).toFixed(1), (y - 90 * u).toFixed(1), (6 + 14 * u).toFixed(1), "#8b9aa3", `opacity="${(0.4 * (1 - u)).toFixed(2)}"`); }).join("");
// verre à pied simple, retourné ou non ; liq : couleur du liquide
const ch3Verre = (x, y, liq) => (liq ? S4.forme(`M${x - 27} ${y + 38}H${x + 27}L${x + 23} ${y + 78}H${x - 23}Z`, liq) : "") + S4.trait(`M${x - 32} ${y}L${x - 23} ${y + 79}H${x + 23}L${x + 32} ${y}`, S4.C.trait, 3) + S4.ligne(x - 22, y + 12, x - 17, y + 60, "#fff", 4, 'opacity="0.8"');

/* ---------- Le triangle du feu ---------- */
function initTriangleFeu(cfg) {
  const { C, T, lisse, borne, rect, forme, trait } = S4, readout = S4.$(cfg.readoutId);
  let n = 0;
  const COTES = [["combustible", -61, 372, 124], ["comburant", 61, 488, 124], ["chaleur", 0, 430, 214]];
  const SUPPR = [null, 1, 2, 0];
  const sc = S4.scene(cfg.svgId, {
    h: 306, sol: 246, pose: 5, titre: "Un feu et le triangle du feu : combustible, comburant, chaleur",
    dessin({ t }) {
      const X = 150, act = lisse((t - 1) / 1.4), f = n ? borne(1 - (t - 2) / 1.6) : 1;
      let s = S4.ombre(X, 249, 100, "rgba(207,124,63,0.5)");
      if (n === 1) { // casserole en feu, puis couvercle
        if (f > 0.05) s += S4.flamme(X - 26, 176, 62 * f, t) + S4.flamme(X + 24, 176, 70 * f, t + 2) + S4.flamme(X, 178, 92 * f, t + 1);
        s += rect(X - 66, 172, 132, 62, C.metal2, 'rx="8"') + rect(X - 66, 172, 132, 10, C.metal, 'rx="4"') + rect(X + 64, 186, 74, 12, C.encre, 'rx="6"') + rect(X - 74, 234, 148, 12, C.encre, 'rx="4"');
        const y = 40 + 122 * act; s += forme(`M${X - 72} ${y + 10}Q${X - 60} ${y - 10} ${X} ${y - 12}Q${X + 60} ${y - 10} ${X + 72} ${y + 10}Z`, C.metal, `stroke="${C.encre}" stroke-width="2"`) + rect(X - 9, y - 24, 18, 12, C.encre, 'rx="5"');
      } else if (n === 3) { // gazinière et robinet
        s += rect(X - 60, 222, 120, 24, C.encre, 'rx="5"') + rect(X - 34, 206, 68, 16, C.metal2, 'rx="4"');
        if (f > 0.05) for (let k = -2; k <= 2; k++) s += S4.flamme(X + k * 16, 206, 58 * f, t + k);
        s += trait(`M${X - 60} 234H34V120`, C.jaune, 9) + S4.rond(34, 160, 13, C.metal2) + `<g transform="rotate(${90 * act} 34 160)">${S4.ligne(34, 142, 34, 178, C.rouge, 8)}</g>` + T(52, 124, "gaz", { a: "start" });
      } else {
        if (f > 0.05) s += S4.flamme(X - 28, 226, 84 * f, t) + S4.flamme(X + 28, 226, 78 * f, t + 2) + S4.flamme(X, 228, 126 * f, t + 1);
        s += ch3Buches(X, 246);
        if (n === 2) { for (let k = 0; k < 26; k++) { const u = (t * 1.3 + k / 26) % 1; if (t > 1 || u < t) s += S4.rond((20 + (X - 20) * u).toFixed(1), (46 + 166 * u * u + (k % 5 - 2) * 5 * u).toFixed(1), 4, "#5fa8d8"); } s += trait("M0 40L22 47", C.rouge, 13); if (f < 0.6) s += ch3Fumee(X, 200, t); }
      }
      // triangle
      const perdu = SUPPR[n], eteint = n && t > 2.8;
      s += S4.panneau(300, 34, 250, 206, "#ffffff");
      const cote = [["M430 62L336 196", 0], ["M430 62L524 196", 1], ["M336 196H524", 2]];
      if (f > 0.05) s += S4.flamme(430, 182, 78 * f, t); else s += T(430, 168, "éteint", { h: 1, s: 22, c: C.doux });
      cote.forEach(([d, k]) => { const p = k === perdu ? 1 - 0.85 * act : 1; s += trait(d, k === perdu ? C.rouge : C.or, 9, `opacity="${p.toFixed(2)}"`); });
      s += [["combustible", 372, 122, -55], ["comburant", 488, 122, 55], ["source de chaleur", 430, 224, 0]].map(([m, x, y, r], k) => `<g transform="rotate(${r} ${x} ${y})" opacity="${k === perdu && act > 0.5 ? 0.35 : 1}">${T(x, y, m, { h: 1, s: 17 })}</g>`).join("");
      return s + T(X, 284, ["un feu de bois", "une casserole en feu", "les pompiers arrosent", "on ferme le robinet"][n]);
    },
    fiche() {
      const noms = ["le combustible", "le comburant", "la source de chaleur"], p = SUPPR[n];
      return n ? { titre: "Éteindre le feu", l: [{ p: "on supprime" }, { l: noms[p], c: C.rouge }, { sep: 1 }, { p: "il reste" }, ...noms.filter((_, k) => k !== p).map(x => ({ l: x })), { v: "le feu s'éteint" }] }
        : { titre: "Le triangle du feu", l: [{ p: "combustible" }, { l: "le bois" }, { p: "comburant" }, { l: "le dioxygène de l'air" }, { p: "source de chaleur" }, { l: "une allumette" }, { v: "les trois : ça brûle" }] };
    }
  });
  const TXT = [
    ["Il faut trois éléments pour qu'un feu brûle", "Un combustible, un comburant (le dioxygène de l'air) et une source de chaleur. Choisis une façon d'éteindre le feu."],
    ["Le couvercle supprime le comburant", "Le dioxygène de l'air n'arrive plus. Attention : on ne jette jamais d'eau sur de l'huile en feu."],
    ["L'eau supprime la chaleur", "Le bois est refroidi : il n'est plus assez chaud pour continuer à brûler."],
    ["Fermer le robinet supprime le combustible", "Il n'y a plus de gaz à brûler : la flamme s'éteint."]
  ];
  const maj = () => { S4.texte(readout, ...TXT[n]); sc.relance(); };
  S4.choix(cfg.buttonIds, k => { n = k; maj(); });
  maj();
}

/* ---------- Une bougie sous un bocal ---------- */
function initBougieBocal(cfg) {
  const { C, T, borne, lisse, mix, nb, rect, trait } = S4, readout = S4.$(cfg.readoutId);
  const BOC = [null, { nom: "petit bocal", w: 130, h: 132, d: 8, reel: 4 }, { nom: "grand bocal", w: 220, h: 190, d: 30, reel: 9 }];
  let n = 0, fini = false;
  const mol = Array.from({ length: 50 }, (_, i) => ({ x: (i * 0.7549 + 0.21) % 1, y: (i * 0.5698 + 0.11) % 1, o: i % 5 === 1, f: i * 2.1 }));
  const sc = S4.scene(cfg.svgId, {
    h: 306, sol: 246, pose: 12, titre: "Une bougie allumée recouverte d'un bocal : la flamme finit par s'éteindre",
    dessin({ t }) {
      const X = 280, b = BOC[n], pose = b ? lisse(t / 0.8) : 0, u = b ? borne((t - 0.8) / b.reel) : 0, f = b ? (u < 0.6 ? 1 : borne(1 - (u - 0.6) / 0.4)) : 1;
      const avant = fini; fini = u >= 1; if (avant !== fini) setTimeout(maj, 0);
      let s = S4.ombre(X, 249, 60, "rgba(207,124,63,0.5)") + rect(X - 44, 238, 88, 10, C.papier2, 'rx="4"') + rect(X - 15, 178, 30, 62, C.papier, `rx="4" stroke="${C.encre}" stroke-width="2"`) + S4.ligne(X, 178, X, 168, C.encre, 3);
      if (f > 0.03) s += S4.flamme(X, 172, 46 * f, t); else s += trait(`M${X} 162q-9 -12 0 -24q9 -12 0 -24`, C.doux, 3, `opacity="${(0.7 - 0.3 * Math.sin(t)).toFixed(2)}"`);
      if (b) {
        const y0 = 248 - b.h - 130 * (1 - pose), x0 = X - b.w / 2, reste = 10 * (1 - 0.6 * u);
        if (pose > 0.95) mol.slice(0, n === 1 ? 26 : 50).filter(m => Math.abs(m.x - 0.5) > (n === 1 ? 0.2 : 0.12) || m.y < 0.3).forEach((m, i) => {
          const part = m.o ? borne(1.6 - u * 1.3 - (i % 5) * 0.16) : 1;
          s += S4.rond((x0 + 12 + m.x * (b.w - 24) + 3 * Math.sin(t * 1.3 + m.f)).toFixed(1), (y0 + 14 + m.y * (b.h - 32) + 3 * Math.cos(t * 1.1 + m.f)).toFixed(1), 5, m.o ? C.rouge : "#fff", `stroke="${m.o ? C.encre : C.trait}" stroke-width="1.2" opacity="${m.o ? Math.max(0.0, part).toFixed(2) : 0.9}"`);
        });
        s += `<path d="M${x0} ${y0 + b.h}V${y0 + 26}Q${x0} ${y0} ${x0 + 26} ${y0}H${x0 + b.w - 26}Q${x0 + b.w} ${y0} ${x0 + b.w} ${y0 + 26}V${y0 + b.h}" fill="rgba(255,255,255,0.22)" stroke="${C.trait}" stroke-width="3.5"/>` + S4.ligne(x0 + 12, y0 + 36, x0 + 12, y0 + b.h - 40, "#fff", 5, 'opacity="0.8"');
        s += S4.rond(40, 40, 6, C.rouge, `stroke="${C.encre}" stroke-width="1.2"`) + T(54, 45, "dioxygène", { a: "start" }) + S4.rond(40, 66, 6, "#fff", `stroke="${C.trait}" stroke-width="1.2"`) + T(54, 71, "autres gaz", { a: "start" });
      }
      return s + T(X, 286, b ? "sous le " + b.nom : "à l'air libre");
    },
    fiche() {
      const b = BOC[n], u = b ? borne((sc_t() - 0.8) / b.reel) : 0;
      if (!b) return { titre: "Bougie à l'air libre", l: [{ p: "dioxygène dans l'air" }, { r: "21 %" }, { v: "la bougie brûle" }] };
      return { titre: b.nom[0].toUpperCase() + b.nom.slice(1), l: [{ p: "durée" }, { r: nb(Math.round(b.d * u)) + " s" }, { p: "dioxygène restant" }, { b: 1 - 0.72 * u, c: C.rouge }, u >= 1 ? { v: "la flamme s'éteint", non: 1 } : { v: "la bougie brûle" }] };
    }
  });
  function sc_t() { try { return sc.t; } catch (e) { return 0; } }
  function maj() {
    if (!n) S4.texte(readout, "À l'air libre, la bougie continue de brûler", "L'air se renouvelle autour de la flamme. Pose maintenant un bocal.");
    else if (!fini) S4.texte(readout, "Combien de temps la bougie va-t-elle brûler ?", "Observe les molécules de dioxygène sous le bocal (la durée est accélérée).");
    else S4.texte(readout, `La flamme s'est éteinte au bout de ${BOC[n].d} s`, "Il n'y a plus assez de dioxygène : il est consommé par la combustion, c'est un réactif. Un bocal plus grand contient plus de dioxygène, la bougie y brûle plus longtemps.");
  }
  S4.choix(cfg.buttonIds, k => { n = k; fini = false; sc.relance(); maj(); });
  maj();
}

/* ---------- La combustion du carbone : le fusain dans le dioxygène ---------- */
function initFusain(cfg) {
  const { C, T, mix, borne, lisse, rect, trait, forme } = S4, readout = S4.$(cfg.readoutId);
  let n = 0;
  const mol = Array.from({ length: 12 }, (_, i) => ({ x: 0.1 + (i % 4) * 0.265 + (i > 3 && i < 8 ? 0.04 : -0.02), y: 0.06 + Math.floor(i / 4) * 0.42, f: i * 1.9 })).sort((a, b) => Math.sin(a.f * 7) - Math.sin(b.f * 7));
  const FL = "M238 48V84Q176 98 176 132V226Q176 246 196 246H364Q384 246 384 226V132Q384 98 322 84V48";
  const sc = S4.scene(cfg.svgId, {
    h: 306, sol: 248, pose: 6, titre: "Fusain incandescent plongé dans un flacon de dioxygène, puis test à l'eau de chaux",
    dessin({ t }) {
      const X = 280, p = n === 0 ? lisse((t - 1) / 6) : 1, eau = n === 1 ? lisse(t / 1.6) : n === 2 ? 1 : 0, tr = n === 2 ? lisse((t - 0.6) / 2.4) : 0;
      const sec = n === 2 && t < 3 ? 7 * Math.sin(t * 16) * borne(3 - t) : 0;
      let g = forme(FL + "Z", LAB.glass);
      if (eau > 0.02) { const h = 46 * eau; g += forme(`M176 ${246 - h}H384V226Q384 246 364 246H196Q176 246 176 226Z`, "#a9d3ec") + (tr ? forme(`M176 ${246 - h}H384V226Q384 246 364 246H196Q176 246 176 226Z`, "#f4f4ef", `opacity="${tr.toFixed(2)}"`) : ""); }
      mol.forEach((m, i) => {
        const x = 196 + m.x * 168 + 4 * Math.sin(t + m.f), y = 112 + m.y * 76 + 4 * Math.cos(t * 1.2 + m.f), a = t * 0.7 + m.f, fait = p * 13 > i + 1;
        if (n === 0 && Math.abs(x - X) < 24 && y < 190) return;
        g += ch3Molecule(x, y, 6.5, fait ? "CO2" : "O2", a);
      });
      if (n === 0) { const l = mix(44, 26, p), ec = borne(1 - (t - 6.6) / 1); g += S4.ligne(X, 0, X, 128, C.metal2, 5) + (ec > 0.02 ? S4.rond(X, 128 + l, 24 + 3 * Math.sin(t * 11), "#fbd77c", `opacity="${(0.65 * ec).toFixed(2)}"`) : "") + rect(X - 9, 122, 18, l, "#3d4b52", 'rx="4"') + rect(X - 9, 122 + l - 14, 18, 14, ec > 0.02 ? C.or : "#3d4b52", 'rx="4"') + rect(X - 30, 40, 60, 12, C.bois, 'rx="4"'); }
      else if (n === 1 && t < 1.8) g += S4.ligne(X, 20, X, 200, "#a9d3ec", 9);
      else g += rect(X - 45, 36, 90, 20, C.bois, 'rx="5"');
      g += trait(FL, C.trait, 3.5) + S4.ligne(192, 136, 192, 206, "#fff", 5, 'opacity="0.8"');
      let s = S4.ombre(X, 251, 116, "rgba(207,124,63,0.5)") + `<g transform="rotate(${sec.toFixed(2)} ${X} 200)">${g}</g>`;
      if (n === 0) s += ch3Molecule(440, 120, 8, "O2") + T(472, 125, "dioxygène", { a: "start", s: 14 });
      if (p > 0.15) s += ch3Molecule(440, 156, 8, "CO2") + T(472, 153, "dioxyde", { a: "start", s: 14 }) + T(472, 170, "de carbone", { a: "start", s: 14 });
      return s + T(X, 286, ["le fusain est du carbone", "on verse de l'eau de chaux", tr > 0.7 ? "l'eau de chaux est trouble" : "on bouche et on agite"][n]);
    },
    fiche() {
      return [
        { titre: "J'observe", l: [{ l: "Le fusain brille et diminue." }, { sep: 1 }, { p: "J'en déduis" }, { l: "Le carbone et le dioxygène sont consommés : ce sont les réactifs.", c: C.brun }] },
        { titre: "L'eau de chaux", l: [{ p: "C'est un réactif test." }, { l: "Au départ, elle est limpide." }, { sep: 1 }, { p: "Que va-t-il se passer si on agite ?" }] },
        { titre: "J'observe", l: [{ l: "L'eau de chaux se trouble." }, { sep: 1 }, { p: "J'en déduis" }, { l: "Il s'est formé du dioxyde de carbone : c'est le produit.", c: C.brun }] }
      ][n];
    }
  });
  const TXT = [
    ["Le carbone brûle dans le dioxygène", "Le fusain incandescent brille vivement. La combustion s'arrête quand il ne reste plus assez de dioxygène."],
    ["On cherche à identifier le gaz formé", "Le gaz est incolore : on utilise un réactif test, l'eau de chaux."],
    ["L'eau de chaux se trouble : il y a du dioxyde de carbone", "Bilan : carbone + dioxygène → dioxyde de carbone."]
  ];
  const maj = () => { S4.texte(readout, ...TXT[n]); sc.relance(); };
  S4.choix(cfg.buttonIds, k => { n = k; maj(); });
  maj();
}

/* ---------- La flamme du briquet : deux tests ---------- */
function initTestsFlamme(cfg) {
  const { C, T, mix, borne, lisse, rect, trait, forme } = S4, readout = S4.$(cfg.readoutId);
  let n = 0;
  const buee = Array.from({ length: 26 }, (_, i) => ({ x: ((i * 0.7549) % 1 - 0.5) * 78, y: ((i * 0.5698 + 0.1) % 1) * 92, r: 2 + i % 3 }));
  const sc = S4.scene(cfg.svgId, {
    h: 306, sol: 246, pose: 6, titre: "Verre froid tenu au-dessus de la flamme d'un briquet, test de l'eau et test du dioxyde de carbone",
    dessin({ t }) {
      const X = 140, p = n === 0 ? lisse((t - 0.8) / 3) : 1;
      let s = S4.ombre(X, 249, 44, "rgba(207,124,63,0.5)") + rect(X - 20, 188, 40, 60, C.or, 'rx="7"') + rect(X + 8, 188, 12, 60, "rgba(33,52,61,0.14)", 'rx="6"') + rect(X - 15, 176, 30, 14, C.metal, 'rx="3"') + S4.flamme(X, 176, 40, t);
      // verre retourné
      s += forme(`M${X - 38} 22H${X + 38}L${X + 52} 124H${X - 52}Z`, LAB.glass);
      buee.forEach((b, i) => { const o = borne(p * 30 - i); if (o > 0) s += S4.rond(X + b.x * (0.9 + b.y / 300), 28 + b.y, b.r, "#fff", `stroke="${C.bleu}" stroke-width="1" opacity="${o.toFixed(2)}"`); });
      s += trait(`M${X - 52} 124L${X - 38} 22H${X + 38}L${X + 52} 124`, C.trait, 3.5) + T(X, 284, p > 0.6 ? "de la buée se dépose" : "un verre froid et sec");
      // à droite : les produits, ou un test
      const Y = 392;
      if (n === 0) {
        if (p > 0.4) for (let i = 0; i < 7; i++) { const u = (t * 0.16 + i / 7) % 1; s += `<g opacity="${(Math.sin(Math.PI * u)).toFixed(2)}">${ch3Molecule(X - 20 + 44 * Math.sin(i * 2.2 + u * 2), 168 - 60 * u, 5, i % 2 ? "H2O" : "CO2", u * 3 + i)}</g>`; }
        s += S4.panneau(268, 60, 262, 150, "#ffffff") + T(399, 92, "Quels gaz se forment ?", { h: 1, s: 20 }) + ch3Molecule(306, 134, 11, "H2O") + T(344, 140, "de l'eau ?", { a: "start" }) + ch3Molecule(306, 180, 11, "CO2") + T(344, 186, "du dioxyde de carbone ?", { a: "start" });
      } else if (n === 1) {
        const q = lisse((t - 1.4) / 2.4);
        s += S4.ombre(Y, 249, 84, "rgba(207,124,63,0.5)") + forme(`M${Y - 78} 210H${Y + 78}Q${Y + 60} 246 ${Y + 30} 247H${Y - 30}Q${Y - 60} 246 ${Y - 78} 210Z`, C.papier, `stroke="${C.trait}" stroke-width="2.5"`);
        s += forme(`M${Y - 54} 211Q${Y - 26} 182 ${Y} 178Q${Y + 30} 184 ${Y + 54} 211Z`, "#ffffff", `stroke="${C.trait}" stroke-width="2"`) + (q > 0.01 ? forme(`M${Y - 54} 211Q${Y - 26} 182 ${Y} 178Q${Y + 30} 184 ${Y + 54} 211Z`, "#3f82cf", `opacity="${q.toFixed(2)}"`) : "");
        for (let k = 0; k < 3; k++) { const u = t * 0.9 - k * 0.5; if (u > 0.3 && u < 1.3) s += forme(`M${Y} ${40 + 136 * (u - 0.3)}q-8 14 0 18q8 -4 0 -18Z`, "#5fa8d8"); }
        s += T(Y, 154, q > 0.6 ? "elle devient bleue" : "poudre blanche") + T(Y, 284, "sulfate de cuivre anhydre");
      } else {
        const q = lisse((t - 1.2) / 2.4), sec = t < 3 ? 5 * Math.sin(t * 15) * borne(3 - t) : 0;
        s += S4.ombre(Y, 249, 60, "rgba(207,124,63,0.5)") + `<g transform="rotate(${sec.toFixed(2)} ${Y} 200) translate(${Y} 130) scale(1.45)">` + ch3Verre(0, 0, "#a9d3ec") + (q > 0.01 ? forme("M-27 38H27L23 78H-23Z", "#f4f4ef", `opacity="${q.toFixed(2)}"`) : "") + "</g>";
        s += T(Y, 104, q > 0.6 ? "elle se trouble" : "limpide") + T(Y, 284, "eau de chaux, versée dans le verre");
      }
      return s;
    },
    fiche() {
      return [
        { titre: "Flamme du briquet", l: [{ p: "combustible" }, { l: "le butane" }, { p: "comburant" }, { l: "le dioxygène de l'air" }, { sep: 1 }, { p: "Il faut identifier les produits." }] },
        { titre: "Test de l'eau", l: [{ p: "réactif test" }, { l: "sulfate de cuivre anhydre" }, { p: "résultat" }, { l: "du blanc au bleu", c: C.brun }, { v: "présence d'eau" }] },
        { titre: "Test du CO₂", l: [{ p: "réactif test" }, { l: "eau de chaux" }, { p: "résultat" }, { l: "elle se trouble", c: C.brun }, { v: "présence de dioxyde de carbone" }] }
      ][n];
    }
  });
  const TXT = [
    ["De la buée se dépose sur le verre froid", "Le butane du briquet brûle. Pour savoir ce qui se forme, on fait deux tests."],
    ["La poudre blanche devient bleue : la buée est de l'eau", "Le sulfate de cuivre anhydre passe du blanc au bleu en présence d'eau."],
    ["L'eau de chaux se trouble : il y a aussi du dioxyde de carbone", "Bilan : butane + dioxygène → dioxyde de carbone + eau."]
  ];
  const maj = () => { S4.texte(readout, ...TXT[n]); sc.relance(); };
  S4.choix(cfg.buttonIds, k => { n = k; maj(); });
  maj();
}

/* ---------- Ajuster une équation : la méthode C, H, O ---------- */
function initAjuster(cfg) {
  const { C, T, rect } = S4, $ = S4.$, readout = $(cfg.readoutId);
  const EQ = [
    { nom: "méthane", f: "CH₄", c: 1, h: 4, o: 0, sol: [1, 2, 1, 2] }, { nom: "propane", f: "C₃H₈", c: 3, h: 8, o: 0, sol: [1, 5, 3, 4] },
    { nom: "éthanol", f: "C₂H₆O", c: 2, h: 6, o: 1, sol: [1, 3, 2, 3] }, { nom: "butane", f: "C₄H₁₀", c: 4, h: 10, o: 0, sol: [2, 13, 8, 10] }
  ];
  const ranges = cfg.rangeIds.map($), labels = cfg.labelIds.map($);
  let k = 0;
  const v = () => ranges.map(r => Number(r.value));
  const compte = () => { const e = EQ[k], [a, b, c, d] = v(); return [["C", a * e.c, c], ["H", a * e.h, 2 * d], ["O", a * e.o + 2 * b, 2 * c + d]]; };
  // le combustible : une chaîne de carbones entourée d'hydrogènes
  function combu(x, y, e) {
    let s = "", w = 12.5, x0 = x - (e.c - 1) * w / 2;
    for (let i = 0; i < e.c; i++) s += S4.atome(x0 + i * w, y - 8, 4, "H", false) + S4.atome(x0 + i * w, y + 8, 4, "H", false);
    s += S4.atome(x0 - 9, y, 4, "H", false) + S4.atome(x0 + (e.c - 1) * w + (e.o ? 21 : 9), y, 4, "H", false);
    if (e.o) s += S4.atome(x0 + (e.c - 1) * w + 11.5, y, 6, "O", false);
    for (let i = 0; i < e.c; i++) s += S4.atome(x0 + i * w, y, 6, "C", false);
    return s;
  }
  const sc = S4.scene(cfg.svgId, {
    h: 316, decor: "mur", sol: 300, pause: false, titre: "Équation de combustion à ajuster, avec les molécules et le compte des atomes",
    dessin() {
      const e = EQ[k], q = v(), F = [e.f, "O₂", "CO₂", "H₂O"], X = [80, 212, 344, 482];
      let s = S4.panneau(14, 14, 532, 62, "#ffffff"), pl = S4.panneau(14, 88, 252, 124, "#ffffff") + S4.panneau(294, 88, 252, 124, "#ffffff");
      F.forEach((f, i) => { s += T(X[i], 55, (q[i] > 1 ? `<tspan fill="${C.brun}">${q[i]}</tspan> ` : "") + f, { h: 1, s: 25 }); });
      s += T(149, 55, "+", { h: 1, s: 24 }) + T(277, 55, "→", { h: 1, s: 28, c: C.or }) + T(412, 55, "+", { h: 1, s: 24 }) + pl;
      const col = [[74, 116], [206, 116], [360, 126], [484, 110]], CX = [78, 202, 356, 482];
      q.forEach((nb, i) => {
        const pc = i === 0 ? 1 : i === 1 ? 3 : i === 2 ? 3 : 3, dx = i === 0 ? 0 : i === 2 ? 39 : 32, dy = i === 0 ? 34 : 19, n = Math.min(nb, i === 0 ? 3 : 15);
        for (let j = 0; j < n; j++) { const L = Math.min(pc, n - Math.floor(j / pc) * pc), x = CX[i] + ((j % pc) - (L - 1) / 2) * dx, y = 108 + Math.floor(j / pc) * dy; s += i === 0 ? combu(x, y + 4, e) : ch3Molecule(x, y, i === 1 ? 6 : 5.4, ["", "O2", "CO2", "H2O"][i]); }
      });
      // compte des atomes
      s += S4.panneau(14, 224, 532, 80, C.papier);
      compte().forEach(([el, g, d], i) => { const x = 106 + i * 174, ok = g === d; s += S4.atome(x - 56, 264, 15, el) + T(x - 16, 272, g, { h: 1, s: 25 }) + T(x + 16, 271, ok ? "=" : "≠", { h: 1, s: 23, c: ok ? C.vert : C.rouge }) + T(x + 48, 272, d, { h: 1, s: 25 }) + T(x + 16, 295, ok ? "conservés" : "à ajuster", { s: 13, c: ok ? C.vert : C.rouge }); });
      return s;
    },
    fiche() {
      const [c, h, o] = compte().map(([, g, d]) => g === d), e = EQ[k], q = v(), ok = c && h && o, simple = q.join() === e.sol.join();
      return { titre: "Méthode C, H, O", l: [{ kv: ["1. carbone", c ? "✓" : "…", c ? C.vert : C.rouge] }, { kv: ["2. hydrogène", h ? "✓" : "…", h ? C.vert : C.rouge] }, { kv: ["3. oxygène", o ? "✓" : "…", o ? C.vert : C.rouge] }, { sep: 1 }, ok ? { v: simple ? "équation ajustée" : "prends des nombres plus petits", non: !simple } : { p: "On change les nombres devant les formules, jamais dans les formules." }] };
    }
  });
  function maj() {
    const e = EQ[k], q = v(), cpt = compte(), faux = cpt.find(([, g, d]) => g !== d), N = { C: "de carbone", H: "d'hydrogène", O: "d'oxygène" };
    if (!faux && q.join() === e.sol.join()) S4.texte(readout, "✅ Équation ajustée", `${[e.f, "O₂", "CO₂", "H₂O"].map((f, i) => (q[i] > 1 ? q[i] + " " : "") + f).reduce((a, b, i) => a + (i === 2 ? " → " : " + ") + b)}. Il y a autant d'atomes de chaque sorte des deux côtés.`);
    else if (!faux) S4.texte(readout, "Les atomes sont conservés, mais on peut simplifier", "On utilise les plus petits nombres entiers possibles.");
    else S4.texte(readout, `Combustion du ${e.nom}`.replace("du é", "de l'é"), `Commence par le carbone, puis l'hydrogène, et termine par l'oxygène. Regarde les atomes ${N[faux[0]]} : ${faux[1]} à gauche, ${faux[2]} à droite.` + (k === 3 ? " Défi : il faut 2 molécules de butane." : ""));
    labels[0].textContent = `Nombre de ${e.f}`;
    sc.maj();
  }
  ranges.forEach(r => r.addEventListener("input", maj));
  S4.choix(cfg.buttonIds, i => { k = i; ranges.forEach(r => { r.value = 1; }); maj(); });
  maj();
}

/* ---------- Combustion complète ou incomplète : la virole du bec Bunsen ---------- */
function initVirole(cfg) {
  const { C, T, mix, borne, rect, forme } = S4, readout = S4.$(cfg.readoutId), range = S4.$(cfg.rangeId);
  let a = Number(range.value) / 100, suie = 0;
  const etat = () => (Number(range.value) < 40 ? 0 : Number(range.value) < 70 ? 1 : 2);
  const sc = S4.scene(cfg.svgId, {
    h: 316, sol: 262, titre: "Bec Bunsen : la couleur de la flamme dépend de l'arrivée d'air",
    dessin({ t, dt, e }) {
      a = e(a, Number(range.value) / 100, 5); const X = 170, bl = borne((a - 0.35) / 0.35);
      suie = borne(suie + dt * (bl < 0.3 ? 0.14 : 0));
      const H = 108 + 5 * Math.sin(t * 9) * (1 - bl) + 1.5 * Math.sin(t * 22), w = mix(24, 17, bl), o = (1 - bl) * 7 * Math.sin(t * 6), Y = 176;
      let s = S4.ombre(X, 265, 60, "rgba(207,124,63,0.5)");
      const ext = `M${X - 12} ${Y}C${X - w * 1.6} ${Y - 30} ${X - w} ${Y - H * 0.6} ${X + o} ${Y - H}C${X + w} ${Y - H * 0.6} ${X + w * 1.6} ${Y - 30} ${X + 12} ${Y}Z`;
      const int = `M${X - 8} ${Y}C${X - w * 0.8} ${Y - 20} ${X - w * 0.5} ${Y - H * 0.3} ${X + o * 0.4} ${Y - H * 0.52}C${X + w * 0.5} ${Y - H * 0.3} ${X + w * 0.8} ${Y - 20} ${X + 8} ${Y}Z`;
      // la flamme jaune s'efface à mesure que la bleue apparaît
      s += `<g opacity="${(0.85 * Math.min(1, bl * 1.6)).toFixed(2)}">${forme(ext, "#5c9bde") + forme(int, "#bee0fa")}</g><g opacity="${Math.min(1, (1 - bl) * 1.3).toFixed(2)}" transform="translate(0 ${(Y * bl * 0.45).toFixed(1)}) scale(1 ${(1 - bl * 0.45).toFixed(3)})">${forme(ext, "#f2b232") + forme(int, "#fce082")}</g>`;
      if (bl < 0.5) for (let i = 0; i < 12; i++) { const u = (t * 0.45 + i / 12) % 1; s += S4.rond((X + 22 * Math.sin(i * 2.3 + u * 3)).toFixed(1), (Y - H + 14 - 34 * u).toFixed(1), 2, C.encre, `opacity="${((1 - u) * (1 - 2 * bl)).toFixed(2)}"`); }
      // coupelle tenue au-dessus de la flamme
      s += forme(`M${X - 62} 30H${X + 62}Q${X + 44} 52 ${X + 24} 52H${X - 24}Q${X - 44} 52 ${X - 62} 30Z`, C.papier, `stroke="${C.trait}" stroke-width="2"`) + (suie > 0.02 ? S4.oval(X, 49, 40 * suie + 8, 5, C.encre, `opacity="${(0.85 * suie).toFixed(2)}"`) : "") + S4.ligne(X + 60, 34, X + 130, 24, C.metal2, 6);
      // bec
      s += rect(X - 12, Y, 24, 74, C.metal2) + rect(X + 4, Y, 8, 74, "rgba(33,52,61,0.16)") + rect(X - 44, 250, 88, 14, C.encre, 'rx="5"') + S4.trait(`M${X - 12} 240H${X - 60}Q${X - 80} 240 ${X - 80} 262`, C.or, 8);
      s += rect(X - 17, 212, 34, 24, C.metal, `rx="3" stroke="${C.encre}" stroke-width="1.5"`) + S4.oval(X, 224, Math.max(0.5, 8 * a), 7, C.encre);
      if (a > 0.1) for (const d of [-1, 1]) for (let i = 0; i < 2; i++) { const u = (t * 0.9 + i / 2) % 1; s += S4.fleche(X + d * (70 - 30 * u), 224, X + d * (56 - 30 * u), 224, C.bleu, 2.5 * Math.min(1, a * 2)); }
      s += T(X, 298, "virole " + ["fermée : peu d'air", "à moitié ouverte", "ouverte : beaucoup d'air"][etat()]);
      // produits
      s += S4.panneau(310, 52, 236, 172, "#ffffff") + T(428, 80, "produits formés", { h: 1, s: 19 });
      const L = [["CO2", "dioxyde de carbone", 1], ["H2O", "eau", 1], ["C", "carbone (suie)", 1 - bl], ["CO", "monoxyde de carbone", 1 - bl]];
      L.forEach(([m, nom, op], i) => { const y = 108 + i * 30; s += `<g opacity="${Math.max(0.13, op).toFixed(2)}">${ch3Molecule(342, y, 8, m)}${T(370, y + 5, nom, { a: "start", s: 14.5, c: i === 3 ? C.rouge : C.encre })}</g>`; });
      return s;
    },
    fiche() {
      const k = etat();
      return k === 2 ? { titre: "Combustion complète", l: [{ p: "flamme" }, { l: "bleue", c: C.bleu }, { p: "dioxygène" }, { l: "en quantité suffisante" }, { v: "pas de suie" }] }
        : k === 0 ? { titre: "Combustion incomplète", l: [{ p: "flamme" }, { l: "jaune, avec de la suie", c: C.brun }, { p: "dioxygène" }, { l: "il en manque" }, { v: "monoxyde de carbone : très toxique", non: 1 }] }
        : { titre: "Entre les deux", l: [{ p: "flamme" }, { l: "elle change de couleur" }, { sep: 1 }, { p: "Ouvre ou ferme davantage la virole." }] };
    }
  });
  const maj = () => {
    const k = etat();
    S4.texte(readout, ["Il manque du dioxygène : la combustion est incomplète", "La flamme change de couleur", "Il y a assez de dioxygène : la combustion est complète"][k], ["La flamme est jaune. De la suie noire se dépose sur la coupelle, et il se forme du monoxyde de carbone, un gaz incolore, inodore et très toxique.", "Plus l'air arrive, plus la flamme devient bleue.", "La flamme est bleue. Il ne se forme que du dioxyde de carbone et de l'eau."][k]);
    sc.maj();
  };
  range.addEventListener("input", maj);
  if (cfg.nettoyerId) S4.$(cfg.nettoyerId).addEventListener("click", () => { suie = 0; sc.maj(); });
  maj();
}

/* ---------- La masse pendant une combustion : bougies et laine de fer (TP) ---------- */
function initMasseCombustion(cfg) {
  const { C, T, mix, borne, lisse, nb, rect, trait } = S4, readout = S4.$(cfg.readoutId);
  // valeurs d'exemple, du même ordre que celles du TP
  const CAS = [{ m0: 62.4, m1: 60.9 }, { m0: 45, m1: 46.2 }];
  let k = 0, p = 0;
  const brins = Array.from({ length: 26 }, (_, i) => { const a = i * 2.4, r = 12 + (i * 7) % 30; return `M${(280 + r * 1.5 * Math.cos(a)).toFixed(1)} ${(158 + r * 0.55 * Math.sin(a)).toFixed(1)}q${(20 * Math.cos(a * 1.7)).toFixed(1)} ${(-16 * Math.sin(a)).toFixed(1)} ${(28 * Math.sin(a * 1.3)).toFixed(1)} ${(9 * Math.cos(a)).toFixed(1)}`; }).join("");
  const sc = S4.scene(cfg.svgId, {
    h: 316, sol: 262, pose: 9, titre: "Bougies ou laine de fer qui brûlent sur une balance",
    dessin({ t }) {
      p = borne((t - 0.8) / 7); const c = CAS[k], m = mix(c.m0, c.m1, p), X = 280;
      let s = S4.balance(X, 264, nb(m, 2) + " g", 0.62) + rect(X - 74, 188, 148, 9, C.papier, `rx="4" stroke="${C.trait}" stroke-width="1.5"`);
      if (k === 0) {
        for (const d of [-34, 34]) { const h = mix(24, 15, p); s += rect(X + d - 22, 166, 44, 22, C.metal, 'rx="3"') + rect(X + d - 19, 188 - h, 38, h - 2, C.papier) + S4.ligne(X + d, 188 - h, X + d, 180 - h, C.encre, 2.5) + (p < 1 ? S4.flamme(X + d, 184 - h, 34, t + d) : ""); }
        for (let i = 0; i < 12; i++) { const u = (t * 0.2 + i / 12) % 1; if (p > 0.02 && (p < 1 || u > (t - 7.8) * 0.2)) s += `<g opacity="${(Math.sin(Math.PI * u) * borne(9.5 - t + 0.0 * i, 0, 1) || 0).toFixed(2)}">${ch3Molecule(X + (i % 2 ? 1 : -1) * (24 + 92 * u) + 8 * Math.sin(i + u * 5), 132 - 104 * u, 6.5, i % 2 ? "CO2" : "H2O", u * 4 + i)}</g>`; }
        s += T(76, 60, "vapeur d'eau") + T(484, 60, "dioxyde de carbone");
      } else {
        const q = p;
        s += trait(brins, "#6c7a83", 3) + (q > 0 ? `<clipPath id="${cfg.svgId}-f"><rect x="${X - 90}" y="100" width="${180 * q}" height="100"/></clipPath><g clip-path="url(#${cfg.svgId}-f)">${trait(brins, "#2b2f33", 4.5)}</g>` : "");
        if (q > 0 && q < 1) for (let i = 0; i < 9; i++) s += S4.rond((X - 78 + 156 * q + 7 * Math.sin(i * 3 + t * 9)).toFixed(1), (140 + i * 4.5).toFixed(1), 2.6, i % 2 ? C.or : C.jaune);
        for (let i = 0; i < 8; i++) { const u = (t * 0.3 + i / 8) % 1; if (q > 0.02 && q < 1) s += `<g opacity="${(Math.sin(Math.PI * u)).toFixed(2)}">${ch3Molecule(mix(i % 2 ? 70 : 490, X + (i % 2 ? -50 : 50), u), mix(40 + i * 8, 146, u), 6.5, "O2", u * 4 + i)}</g>`; }
        s += T(76, 32, "dioxygène de l'air") + T(484, 32, "dioxygène de l'air");
      }
      return s + T(X, 296, k ? "laine de fer" : "deux bougies");
    },
    fiche() {
      const c = CAS[k], f = p >= 1, d = c.m1 - c.m0;
      return { titre: k ? "La laine de fer" : "La bougie", l: [{ kv: ["avant", nb(c.m0, 2) + " g"] }, { kv: ["après", f ? nb(c.m1, 2) + " g" : "?"] }, { kv: ["variation", f ? (d > 0 ? "+ " : "− ") + nb(Math.abs(d), 2) + " g" : "?", C.brun] }, { sep: 1 }, { p: "produits" }, { l: k ? "un solide, qui reste sur le support" : "des gaz, qui s'échappent" }, { p: "valeurs d'exemple" }] };
    }
  });
  const maj = () => {
    if (k) S4.texte(readout, "La masse sur la balance augmente", "Le fer se combine au dioxygène de l'air, et le produit reste sur le support. La masse en plus est celle du dioxygène consommé.");
    else S4.texte(readout, "La masse sur la balance diminue", "Le dioxyde de carbone et la vapeur d'eau s'échappent dans l'air. Si on comptait tous les gaz, consommés et formés, la masse serait la même avant et après.");
    sc.relance();
  };
  S4.choix(cfg.buttonIds, i => { k = i; maj(); });
  maj();
}
