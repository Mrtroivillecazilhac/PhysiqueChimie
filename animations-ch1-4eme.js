/* Animations du chapitre 1 — 4ème — "Composition de l'air et masse volumique"
   Outils communs : S4 (animations-scenes-4eme.js). */

/* ---------- Corps purs et mélanges : le tri par glisser-déposer ---------- */
function initSortingGame(cfg) {
  const { C, T, rect } = S4, readout = S4.$(cfg.readoutId);
  const N = 5, HAUT = { x: 22, y: 18, w: 516, h: 118 };
  const BACS = [{ x: 22, nom: "corps pur A", c: C.ciel }, { x: 288, nom: "corps pur B", c: C.or }].map(b => ({ ...b, y: 156, w: 250, h: 86 }));
  let formes = [], prise = null, dx = 0, dy = 0, info = "";
  const reste = () => formes.filter(f => !f.range).length;
  const sc = S4.scene(cfg.svgId, {
    h: 292, sol: 240, pause: false, titre: "Particules mélangées à trier dans deux récipients",
    dessin() {
      let s = S4.panneau(HAUT.x, HAUT.y, HAUT.w, HAUT.h) + T(HAUT.x + 14, HAUT.y + 23, "mélange", { h: 1, a: "start" });
      BACS.forEach(b => { s += rect(b.x, b.y, b.w, b.h, "rgba(255,255,255,0.7)", 'rx="10"') + S4.trait(`M${b.x} ${b.y}V${b.y + b.h - 10}Q${b.x} ${b.y + b.h} ${b.x + 10} ${b.y + b.h}H${b.x + b.w - 10}Q${b.x + b.w} ${b.y + b.h} ${b.x + b.w} ${b.y + b.h - 10}V${b.y}`, C.trait, 3.5) + T(b.x + b.w / 2, 277, b.nom); });
      return s;
    },
    fiche() {
      const r = reste();
      return { titre: "Le tri", l: [{ kv: ["Particules à trier", String(r)] }, { b: 1 - r / (2 * N) || 0, c: C.vert }, { p: "Corps pur : une seule sorte de particules." }, { p: "Mélange : plusieurs sortes de particules." }, r === 0 && { v: "deux corps purs" }] };
    }
  });
  const svg = sc.svg;
  svg.style.touchAction = "none";
  const place = f => f.el.setAttribute("transform", `translate(${f.x} ${f.y})`);
  const point = ev => new DOMPoint(ev.clientX, ev.clientY).matrixTransform(svg.getScreenCTM().inverse());
  const dans = (f, b) => f.x > b.x && f.x < b.x + b.w && f.y > b.y - 10 && f.y < b.y + b.h + 20;
  function nouveau() {
    const pos = [];
    for (let k = 0; pos.length < 2 * N && k < 4000; k++) {
      const p = [HAUT.x + 24 + Math.random() * (HAUT.w - 48), HAUT.y + 24 + Math.random() * (HAUT.h - 48)];
      if ((p[0] > 125 || p[1] > 66) && pos.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > 41)) pos.push(p);
    }
    while (pos.length < 2 * N) pos.push([140 + pos.length * 40, 80]);
    sc.libre.innerHTML = "";
    formes = pos.map(([x, y], k) => ({ type: k % 2, x, y, x0: x, y0: y, range: false }));
    formes.forEach(f => {
      f.el = document.createElementNS("http://www.w3.org/2000/svg", "g");
      f.el.style.cursor = "grab";
      f.el.innerHTML = `<circle r="24" fill="transparent"/>` + (f.type ? `<polygon points="0,-18 17,13 -17,13" fill="${C.or}" stroke="${C.encre}" stroke-width="2.5" stroke-linejoin="round"/>` : S4.boule(0, 0, 17, C.ciel));
      f.el.addEventListener("pointerdown", ev => prend(ev, f));
      sc.libre.appendChild(f.el); place(f);
    });
    info = "";
    maj();
  }
  function prend(ev, f) {
    if (f.range || prise) return;
    ev.preventDefault();
    prise = f; sc.libre.appendChild(f.el);
    f.el.setPointerCapture(ev.pointerId);
    f.el.style.transition = ""; f.el.style.cursor = "grabbing";
    const p = point(ev); dx = f.x - p.x; dy = f.y - p.y;
    f.el.onpointermove = e2 => { const q = point(e2); f.x = S4.borne(q.x + dx, 18, 542); f.y = S4.borne(q.y + dy, 18, 274); place(f); };
    f.el.onpointerup = f.el.onpointercancel = () => lache(f);
  }
  function lache(f) {
    f.el.onpointermove = f.el.onpointerup = f.el.onpointercancel = null;
    prise = null;
    const bon = dans(f, BACS[f.type]);
    if (bon) {
      const k = formes.filter(g => g.range && g.type === f.type).length;
      f.x = BACS[f.type].x + 34 + k * 45.5; f.y = BACS[f.type].y + 62; f.range = true;
    } else { f.x = f.x0; f.y = f.y0; }
    f.el.style.cursor = f.range ? "default" : "grab";
    f.el.style.transition = "transform .25s ease";
    setTimeout(() => { f.el.style.transition = ""; }, 300);
    place(f);
    info = bon ? "" : "Celle-ci retourne dans le mélange : dans un corps pur, toutes les particules sont identiques.";
    maj();
  }
  function maj() {
    const r = reste();
    if (r === 0) S4.texte(readout, "Bravo : tu as obtenu deux corps purs", "Dans chaque récipient, toutes les particules sont identiques.");
    else S4.texte(readout, "Dans un mélange, les particules sont différentes", info || (r === 2 * N ? "Glisse chaque particule dans le bon récipient." : `Encore ${r} particule${r > 1 ? "s" : ""} à trier.`));
    sc.maj();
  }
  S4.$(cfg.shuffleBtnId).addEventListener("click", nouveau);
  S4.$(cfg.resetBtnId).addEventListener("click", nouveau);
  nouveau();
}

/* ---------- La composition de l'air : 100 molécules ---------- */
function initAirComposition(cfg) {
  const { C, T, rect } = S4, readout = S4.$(cfg.readoutId);
  const GAZ = [
    { nom: "Diazote N₂", n: 78, c: S4.COUL.N, t: "Le diazote est le gaz le plus abondant de l'air", x: "Notre corps ne l'utilise pas pour respirer : il entre et ressort des poumons." },
    { nom: "Dioxygène O₂", n: 21, c: S4.COUL.O, t: "Le dioxygène est indispensable à la respiration", x: "C'est le seul gaz de l'air dont notre corps a besoin pour respirer.", v: "indispensable à la respiration" },
    { nom: "Autres gaz", n: 1, c: C.jaune, t: "Les autres gaz ne représentent qu'une toute petite part", x: "Argon, dioxyde de carbone, etc." }
  ];
  const g = S4.particules(100, 9.5, { x: 24, y: 20, w: 512, h: 168 }, 42);
  let actif = 0;
  const sc = S4.scene(cfg.svgId, {
    h: 292, sol: 214, titre: "Cent molécules d'air en mouvement : 78 de diazote, 21 de dioxygène, 1 d'un autre gaz",
    dessin({ t, dt }) {
      g.avance(dt);
      let s = rect(20, 16, 520, 176, "rgba(255,255,255,0.75)", `rx="10" stroke="${C.trait}" stroke-width="3"`) + S4.ligne(34, 28, 300, 28, "#fff", 5);
      const couches = ["", "", ""], b = `stroke="${C.encre}" stroke-width="1.2"`;
      g.ps.forEach((p, i) => {
        const k = i < 78 ? 0 : i < 99 ? 1 : 2, a = t * (0.6 + (i % 7) * 0.2) + i, ox = 4.3 * Math.cos(a), oy = 4.3 * Math.sin(a), c = GAZ[k].c;
        couches[k] += k === 2 ? S4.rond(p.x.toFixed(1), p.y.toFixed(1), 8, c, b)
          : S4.rond((p.x - ox).toFixed(1), (p.y - oy).toFixed(1), 5.6, c, b) + S4.rond((p.x + ox).toFixed(1), (p.y + oy).toFixed(1), 5.6, c, b);
      });
      couches.forEach((c, k) => { s += `<g opacity="${k === actif ? 1 : 0.22}">${c}</g>`; });
      // barre des proportions
      let x = 20;
      s += rect(16, 240, 528, 42, C.papier, 'rx="8"');
      GAZ.forEach((q, k) => { const w = 520 * q.n / 100; s += rect(x, 244, w, 34, q.c, `opacity="${k === actif ? 1 : 0.35}" stroke="${C.papier}" stroke-width="1.5"`) + (k < 2 ? T(x + w / 2, 267, q.n + " %", { h: 1, s: 19, c: "#fff" }) : ""); x += w; });
      return s;
    },
    fiche() { const q = GAZ[actif]; return { titre: q.nom, l: [{ r: q.n + " %", s: 38, c: actif === 1 ? C.rouge : actif ? C.brun : C.bleu }, { sep: 1 }, { p: "Sur 100 molécules d'air" }, { l: q.n + (q.n > 1 ? " molécules" : " molécule") }, q.v && { v: q.v }] }; }
  });
  const maj = () => { S4.texte(readout, GAZ[actif].t, GAZ[actif].x); sc.maj(); };
  S4.choix(cfg.buttonIds, k => { actif = k; maj(); });
  maj();
}

/* ---------- La masse volumique : flotte ou coule ? ---------- */
function initVolumicMass(cfg) {
  const { C, T, rect, nb, i } = S4, $ = S4.$;
  const readout = $(cfg.readoutId), range = $(cfg.mRangeId);
  const MAT = [
    { nom: "Bois", le: "Le bois", rho: 0.60, c: "#c48a4e" }, { nom: "Huile", le: "L'huile", rho: 0.92, c: "#f0c64a", liquide: true },
    { nom: "Aluminium", le: "L'aluminium", rho: 2.70, c: "#c9d3d9" }, { nom: "Fer", le: "Le fer", rho: 7.87, c: "#7f8c95" }
  ];
  const EAU = 104, FOND = 240, G = 90, D = 470; // surface et fond de la cuve
  let mat = 0, defi = false, mys = null, y = 40, vy = 0;

  function tirage() {
    const flotte = Math.random() < 0.5, rho = flotte ? 0.3 + Math.random() * 0.5 : 1.3 + Math.random() * 6, V = Math.round((0.1 + Math.random() * 0.4) * 100) / 100;
    mys = { V, m: Math.round(rho * V * 200) * 5, vu: false };
  }
  function objet() {
    if (defi) return { nom: "Objet mystère", m: mys.m, V: mys.V, rho: mys.m / 1000 / mys.V, c: C.violet };
    const o = MAT[mat], m = Number(range.value);
    return { ...o, m, V: m / 1000 / o.rho };
  }
  const sc = S4.scene(cfg.svgId, {
    h: 292, sol: 242, pause: false, titre: "Objet plongé dans une cuve d'eau : il flotte ou il coule",
    dessin({ t, dt }) {
      const o = objet(), a = Math.max(16, Math.cbrt(o.V) * 80), suspendu = defi && !mys.vu, cx = (G + D) / 2;
      const but = suspendu ? 12 : o.rho < 1 ? EAU - a * (1 - o.rho) : FOND - a - 3;
      if (suspendu) { y = but; vy = 0; }
      else for (let k = 0; k < 4 && dt; k++) {
        const h = dt / 4, imm = S4.borne((y + a - EAU) / a);
        vy += (560 * (1 - imm / o.rho) - vy * (imm > 0 ? 3.2 : 0.2)) * h; y += vy * h;
        if (y > FOND - a - 3) { y = FOND - a - 3; vy = 0; }
      }
      let s = rect(G, 60, D - G, FOND - 60, "rgba(255,255,255,0.42)"), obj;
      if (o.liquide) { const h = Math.max(6, o.V * 28); obj = rect(G + 2, EAU - h, D - G - 4, h, o.c) + T(cx, EAU - h - 10, "huile"); }
      else {
        obj = (suspendu ? S4.ligne(cx, 0, cx, y, C.encre, 2) : "") + S4.groupe(`translate(${cx - a / 2} ${y + (o.rho < 1 && !suspendu ? 1.2 * Math.sin(t * 1.7) : 0)})`,
          rect(0, 0, a, a, o.c, 'rx="4"') + rect(a * 0.74, 0, a * 0.26, a, "rgba(33,52,61,0.16)", 'rx="4"') + (mat === 0 && !defi ? S4.trait(`M${a * 0.12} ${a * 0.3}H${a * 0.6}M${a * 0.12} ${a * 0.55}H${a * 0.68}M${a * 0.12} ${a * 0.8}H${a * 0.5}`, "#a06f3a", 2) : "") + rect(0, 0, a, a, "none", `rx="4" stroke="${C.encre}" stroke-width="2"`) + (suspendu ? T(a / 2, a / 2 + 11, "?", { h: 1, s: 32, c: "#fff" }) : ""));
      }
      s += obj + rect(G + 2, EAU, D - G - 4, FOND - EAU - 1, "#5fa8d8", 'opacity="0.5"') + S4.ligne(G + 2, EAU, D - 2, EAU, C.bleu, 2);
      s += S4.trait(`M${G} 60V${FOND}H${D}V60`, C.trait, 4) + S4.ligne(G + 12, 78, G + 12, FOND - 26, "#fff", 4, 'opacity="0.8"');
      return s + T(D - 14, FOND - 12, "eau : 1,00 kg/L", { a: "end", c: C.encre }) + T(cx, 279, suspendu ? "objet mystère, avant de le lâcher" : "cuve d'eau");
    },
    fiche() {
      const o = objet(), f = o.rho < 1;
      if (defi && !mys.vu) return { titre: "Objet mystère", l: [{ kv: ["masse", nb(o.m) + " g"] }, { kv: ["volume", nb(o.V, 2) + " L"] }, { sep: 1 }, { fr: ["ρ = ", i("m"), i("V")] }, { r: "ρ = ?" }, { p: "Convertis d'abord m en kg." }] };
      return { titre: o.nom, l: [{ kv: ["masse", nb(o.m) + " g"] }, { kv: ["volume", nb(o.V, 2) + " L"] }, { sep: 1 }, { fr: ["ρ = ", nb(o.m / 1000, 3), nb(o.V, defi ? 2 : 3)] }, { r: "ρ = " + nb(o.rho, 2) + " kg/L", s: 24 }, { v: `${nb(o.rho, 2)} ${f ? "&lt;" : "&gt;"} 1,00 : ça ${f ? "flotte" : "coule"}`, non: !f }] };
    }
  });
  function maj() {
    const o = objet(), f = o.rho < 1;
    if (defi && !mys.vu) S4.texte(readout, "Ça flotte ou ça coule ?", "Calcule ρ = m / V, compare avec la masse volumique de l'eau (1,00 kg/L), puis choisis ta réponse.");
    else {
      const x = `masse volumique est ${f ? "inférieure" : "supérieure"} à celle de l'eau.`;
      if (defi) S4.texte(readout, mys.juste ? "✅ Bien vu, ça " + (f ? "flotte" : "coule") : "Pas cette fois : ça " + (f ? "flotte" : "coule"), "Sa " + x);
      else S4.texte(readout, `${o.le} ${f ? "flotte sur" : "coule dans"} l'eau`, `Sa ${x} Change la masse : le volume change aussi, mais ρ reste la même. Elle est caractéristique de la matière.`);
    }
    sc.maj();
  }
  const lache = () => { y = 6; vy = 0; };
  const prevoit = f => { if (!mys || mys.vu) return; mys.vu = true; mys.juste = f === (objet().rho < 1); vy = 0; maj(); };
  range.addEventListener("input", maj);
  S4.choix(cfg.buttonIds, k => { mat = k; lache(); maj(); });
  $(cfg.predictFloatBtnId).addEventListener("click", () => prevoit(true));
  $(cfg.predictSinkBtnId).addEventListener("click", () => prevoit(false));
  $(cfg.newChallengeBtnId).addEventListener("click", () => { tirage(); maj(); });
  S4.choix([cfg.modeLibreBtnId, cfg.modeDefiBtnId], k => {
    defi = k === 1; if (defi) tirage(); else lache();
    $(cfg.sliderWrapId).style.display = $(cfg.materialButtonsWrapId).style.display = defi ? "none" : "";
    $(cfg.defiControlsWrapId).style.display = defi ? "" : "none";
    maj();
  });
  maj();
}

/* ---------- L'expérience de Lavoisier (activité de classe) ----------
   0,8 L d'air sous la cloche, 0,14 L de gaz consommé en 12 jours. */
function initLavoisier(cfg) {
  const { C, T, mix, lisse, borne, nb, rect, forme, trait } = S4, readout = S4.$(cfg.readoutId);
  const MERC = "#9aa9b2", OX = "#c9442c", BX = 372, BW = 104, HAUT = 62, CUVE = 214;
  const N = 40, NO = 8; // molécules dessinées, dont 1/5 de dioxygène
  const gaz = Array.from({ length: N }, (_, i) => ({ x: (i * 0.7549 + 0.13) % 1, y: (i * 0.5698 + 0.07) % 1, o: i % 5 === 2, f: i * 1.7 }));
  let n = 0, p = 0, jours = 0;
  const cornue = (t, ox, feu) => {
    let s = S4.ombre(112, 243, 74, "rgba(207,124,63,0.5)") + rect(62, 196, 100, 46, "#c98a63", 'rx="5"') + rect(62, 196, 100, 8, "#a86c48", 'rx="4"') + rect(92, 214, 40, 28, "#5b3a28", 'rx="4"');
    if (feu) s += S4.flamme(112, 240, 26, t);
    const v = "M150 88Q124 72 96 82Q58 96 58 142Q58 192 112 194Q166 192 166 146Q166 128 184 122Q204 116 226 128Q250 142 252 176V206Q252 226 270 226H414Q428 226 428 212V120H440V212Q440 238 414 238H270Q240 238 240 206V178Q238 150 218 140Q200 132 188 138L180 148Z";
    s += forme("M60 150Q64 192 112 192Q162 192 165 150Z", MERC);
    return s + forme("M150 88Q124 72 96 82Q58 96 58 142Q58 192 112 194Q166 192 166 146Q166 128 184 122Z", LAB.glass) + (ox > 0.02 ? forme(`M59 149H165Q164 ${149 + 13 * ox} 156 ${149 + 13 * ox}H68Q60 ${149 + 13 * ox} 59 149Z`, OX) : "") + trait(v, C.trait, 3) + trait("M78 116Q86 100 100 95", "#fff", 5, 'opacity="0.8"');
  };
  const sc = S4.scene(cfg.svgId, {
    h: 306, sol: 242, pose: 8, titre: "Cornue de mercure reliée à une cloche remplie d'air, posée sur une cuve de mercure",
    dessin({ t }) {
      p = n === 0 ? 0 : n === 1 ? lisse((t - 0.4) / 6) : n === 2 ? 1 : 1 - lisse((t - 0.6) / 5);
      jours = Math.round(12 * borne((t - 0.4) / 6));
      const niv = CUVE - 4 - 26 * p, haut = HAUT + 10;
      let s = "";
      if (n === 2) { // la flamme plongée dans le gaz restant s'éteint
        const v = borne(1.6 - t % 5 * 0.7), u = t % 5;
        s += S4.ombre(140, 243, 74, "rgba(207,124,63,0.5)") + rect(84, 96, 112, 144, LAB.glass, `rx="12" stroke="${C.trait}" stroke-width="3"`) + rect(78, 90, 124, 10, C.trait, 'rx="4"');
        gaz.filter(g => !g.o).slice(0, 22).forEach(g => { s += S4.rond((96 + g.x * 88 + 3 * Math.sin(t + g.f)).toFixed(1), (110 + g.y * 116 + 3 * Math.cos(t * 1.1 + g.f)).toFixed(1), 4, S4.COUL.N, `stroke="${C.encre}" stroke-width="1"`); });
        s += rect(130, 184, 20, 46, C.papier, `rx="3" stroke="${C.encre}" stroke-width="1.5"`) + S4.ligne(140, 184, 140, 177, C.encre, 2.5);
        if (v > 0.06) s += S4.flamme(140, 180, 34 * borne(v), t);
        else s += trait(`M140 172q-8 -12 0 -22q8 -10 0 -${(8 + 8 * borne(u - 2.4)).toFixed(1)}`, C.doux, 3, 'opacity="0.6"');
        s += T(140, 274, "le gaz restant éteint la flamme");
      } else s += cornue(t, p, n === 1 || n === 3) + T(130, 274, n === 0 ? "mercure" : p > 0.5 ? "couche rouge : oxyde de mercure" : "mercure chauffé");
      // cuve et cloche
      s += S4.ombre(BX + BW / 2, 243, 96, "rgba(207,124,63,0.5)") + rect(BX - 34, CUVE - 2, BW + 68, 42, MERC) + rect(BX + 2, niv, BW - 4, CUVE + 4 - niv, MERC);
      gaz.forEach((g, i) => {
        const k = g.o ? borne(1 - (p * (NO + 1) - Math.floor(i / 5))) : 1;
        if (k < 0.03) return;
        s += S4.rond((BX + 10 + g.x * (BW - 20) + 3 * Math.sin(t * 1.2 + g.f)).toFixed(1), (haut + 4 + g.y * (niv - haut - 14) + 3 * Math.cos(t + g.f)).toFixed(1), (4.6 * k).toFixed(1), g.o ? S4.COUL.O : S4.COUL.N, `stroke="${C.encre}" stroke-width="1"`);
      });
      s += trait(`M${BX} ${CUVE + 26}V${HAUT + 34}Q${BX} ${HAUT} ${BX + BW / 2} ${HAUT}Q${BX + BW} ${HAUT} ${BX + BW} ${HAUT + 34}V${CUVE + 26}`, C.trait, 3.5) + trait(`M${BX + 13} 150V${HAUT + 38}Q${BX + 15} ${HAUT + 20} ${BX + 28} ${HAUT + 14}`, "#fff", 4, 'opacity="0.8"');
      if (n !== 2) s += trait(`M428 214V120H440V214`, C.trait, 2.5);
      s += trait(`M${BX - 34} ${CUVE - 12}V${CUVE + 28}Q${BX - 34} ${CUVE + 40} ${BX - 22} ${CUVE + 40}H${BX + BW + 22}Q${BX + BW + 34} ${CUVE + 40} ${BX + BW + 34} ${CUVE + 28}V${CUVE - 12}`, C.trait, 3);
      if (p > 0.05) s += S4.ligne(BX + BW + 4, CUVE - 4, BX + BW + 22, CUVE - 4, C.rouge, 2) + S4.ligne(BX + BW + 4, niv, BX + BW + 22, niv, C.rouge, 2) + (p > 0.6 ? T(BX + BW + 38, (CUVE - 4 + niv) / 2 + 5, "0,14 L", { a: "start", c: C.rouge, s: 14.5 }) : "");
      s += T(BX + BW / 2, 274, "cloche");
      s += S4.rond(24, 26, 6, S4.COUL.N, `stroke="${C.encre}" stroke-width="1"`) + T(36, 31, "« azote »", { a: "start", s: 14.5 }) + S4.rond(120, 26, 6, S4.COUL.O, `stroke="${C.encre}" stroke-width="1"`) + T(132, 31, "« oxygène »", { a: "start", s: 14.5 });
      return s;
    },
    fiche() {
      const v = nb(0.8 - 0.14 * p, 2) + " L", l = [{ p: "gaz sous la cloche" }, { r: v }];
      if (n === 0) l.push({ p: "La cloche est remplie d'air." });
      if (n === 1) l.push({ kv: ["jours", String(jours)] }, p > 0.98 && { v: "0,14 L de gaz a disparu" });
      if (n === 2) l.push({ v: "« azote » : éteint la flamme", non: 1 });
      if (n === 3) l.push(p < 0.02 && { fr: ["", "0,14", "0,8"] }, p < 0.02 && { p: "× 100 = 17,5 % d'oxygène" }, { v: "« oxygène » : ravive la flamme" });
      return { titre: "Lavoisier, 1776", l };
    }
  });
  const TXT = [
    ["Lavoisier enferme 0,8 L d'air", "La cornue contient du mercure. Elle communique avec une cloche posée sur une cuve de mercure : aucun gaz ne peut entrer ni sortir."],
    ["Pendant 12 jours, il chauffe le mercure", "Une couche rouge d'oxyde de mercure se forme, et le volume de gaz diminue de 0,14 L : une partie de l'air s'est combinée au mercure."],
    ["Il teste le gaz restant", "Une flamme s'y éteint. Ce gaz n'entretient ni la respiration, ni la combustion : il l'appelle « azote » (aujourd'hui, le diazote)."],
    ["Il chauffe l'oxyde rouge", "Le mercure se reforme et le volume revient à 0,8 L. Le gaz libéré ravive la flamme : c'est « l'oxygène » (le dioxygène). L'air est donc un mélange."]
  ];
  const maj = () => { S4.texte(readout, ...TXT[n]); sc.relance(); };
  S4.choix(cfg.buttonIds, k => { n = k; maj(); });
  maj();
}

/* ---------- Mesurer une masse volumique : « Suis-je vraiment en or ? » ---------- */
function initMesureRho(cfg) {
  const { C, T, mix, lisse, nb, rect, i } = S4, $ = S4.$, readout = $(cfg.readoutId);
  const MAT = [["l'or", 19.3, 5], ["l'argent", 10.5, 8], ["le fer", 7.9, 10], ["l'aluminium", 2.7, 20]];
  const EX = 392, EW = 62, FD = 240, PX = 1.86, V0 = 50; // éprouvette : 1,86 px par mL
  let ordre = [2, 0, 3, 1], k = 0, etape = 0, rep = null, q = 0;
  const cur = () => MAT[ordre[k % 4]];
  const sc = S4.scene(cfg.svgId, {
    h: 306, sol: 242, pause: false, titre: "Un cylindre mystère pesé sur une balance, puis plongé dans une éprouvette graduée",
    dessin({ t, e }) {
      const [, rho, V] = cur(), h = V * PX * 1.25 + 8, w = 34;
      q = e(q, etape === 2 ? 1 : 0, 3); if (Math.abs(q - (etape === 2 ? 1 : 0)) < 0.004) q = etape === 2 ? 1 : 0;
      const dans = q > 0.72 ? lisse((q - 0.72) / 0.28) : 0, niv = FD - 4 - (V0 + V * dans) * PX;
      const posB = [140, 189], x = mix(posB[0], EX + EW / 2, lisse(q / 0.5)), y = q < 0.5 ? mix(posB[1], 34 + h, lisse(q / 0.45)) : mix(34 + h, FD - 5, lisse((q - 0.5) / 0.5));
      let s = S4.balance(140, 242, etape >= 1 && q < 0.05 ? nb(rho * V, 1) + " g" : "0,0 g", 0.5);
      if (etape === 0) s = S4.balance(140, 242, "0,0 g", 0.5);
      // éprouvette
      s += S4.ombre(EX + EW / 2, 243, 58, "rgba(207,124,63,0.5)") + rect(EX - 18, FD - 4, EW + 36, 8, C.metal2, 'rx="3"') + rect(EX, 30, EW, FD - 34, LAB.glass) + rect(EX + 2, niv, EW - 4, FD - 4 - niv, "#8fc3e6");
      for (let v = 5; v <= 100; v += 5) { const Y = FD - 4 - v * PX; s += S4.ligne(EX + EW - (v % 10 ? 10 : 17), Y, EX + EW - 2, Y, C.encre, v % 10 ? 1 : 1.6) + (v % 20 === 0 ? T(EX + EW + 8, Y + 5, v, { a: "start", s: 14.5 }) : ""); }
      s += T(EX + EW + 14, 30, "mL", { a: "start", s: 14.5, c: C.doux });
      if (etape === 0) { s += S4.ombre(262, 243, 26, "rgba(207,124,63,0.5)"); }
      const X = etape === 0 ? 262 : x, Y = etape === 0 ? 240 : y;
      if (q > 0.02) s += S4.ligne(X, 0, X, Y - h, C.encre, 1.5);
      s += rect(X - w / 2, Y - h, w, h, C.jaune, `rx="4" stroke="${C.encre}" stroke-width="2"`) + rect(X + w * 0.22, Y - h + 1, w * 0.28 - 1, h - 2, "rgba(33,52,61,0.16)", 'rx="3"') + (h > 24 ? T(X, Y - h / 2 + 7, "?", { h: 1, s: 20 }) : "");
      if (dans) s += rect(EX + 2, niv, EW - 4, FD - 4 - niv, "#8fc3e6", 'opacity="0.35"');
      s += S4.trait(`M${EX - 6} 27Q${EX} 28 ${EX} 34V${FD - 4}H${EX + EW}V34Q${EX + EW} 28 ${EX + EW + 6} 27`, C.trait, 3) + S4.ligne(EX + 3, niv, EX + EW - 3, niv, C.bleu, 2.5);
      if (etape < 2 || q > 0.98) s += S4.ligne(EX - 44, niv, EX - 4, niv, C.rouge, 1.8) + T(EX - 48, niv + 5, nb(V0 + V * dans) + " mL", { a: "end", c: C.rouge });
      return s + T(140, 280, "balance") + T(EX + EW / 2, 280, "éprouvette graduée");
    },
    fiche() {
      const [, rho, V] = cur(), m = nb(rho * V, 1), l = [{ kv: [i("m"), etape ? m + " g" : "?", C.brun] }, { kv: ["V eau", "50 mL"] }, { kv: ["V eau + objet", etape > 1 ? V0 + V + " mL" : "?"] }];
      if (etape > 1) l.push({ sep: 1 }, { p: `V objet = ${V0 + V} − 50 = ${V} mL` }, { fr: ["ρ = ", rep === null ? i("m") : m, rep === null ? i("V") : String(V)] }, { r: rep === null ? "ρ = ?" : "ρ = " + nb(rho, 1) + " g/mL", s: 24 });
      return { titre: "Mes mesures", l };
    }
  });
  const reps = cfg.reponseIds.map($);
  function maj() {
    $(cfg.peserId).disabled = etape > 0; $(cfg.plongerId).disabled = etape !== 1; reps.forEach(b => { b.disabled = etape < 2; });
    if (etape === 0) S4.texte(readout, "Ce cylindre est-il vraiment en or ?", "Commence par peser l'objet. La balance doit afficher 0 avant de le poser.");
    else if (etape === 1) S4.texte(readout, "La masse est mesurée", "Lis maintenant le volume d'eau (50 mL), puis immerge l'objet sans éclabousser.");
    else if (rep === null) S4.texte(readout, "Quel est ce matériau ?", "Calcule le volume de l'objet, puis ρ = m / V. Compare avec l'or (19,3 g/mL), l'argent (10,5), le fer (7,9) et l'aluminium (2,7), puis choisis ta réponse.");
    else { const juste = rep === ordre[k % 4], [nom, rho] = cur(); S4.texte(readout, juste ? "✅ Oui, c'est " + nom.replace("l'", "de l'").replace("le ", "du ") : "Non : c'est " + nom.replace("l'", "de l'").replace("le ", "du "), `On trouve ρ = ${nb(rho, 1)} g/mL : la masse volumique permet d'identifier un matériau, quelles que soient la taille et la forme de l'objet.`); }
    sc.maj();
  }
  $(cfg.peserId).addEventListener("click", () => { etape = 1; maj(); });
  $(cfg.plongerId).addEventListener("click", () => { etape = 2; maj(); });
  $(cfg.suivantId).addEventListener("click", () => { k++; etape = 0; rep = null; q = 0; maj(); });
  reps.forEach((b, j) => b.addEventListener("click", () => { if (rep === null) { rep = j; maj(); } }));
  maj();
}

/* ---------- La limite du sel (TP) : 25, 50 ou 75 mL d'eau ---------- */
function initLimiteSel(cfg) {
  const { C, T, rect, i, nb } = S4, $ = S4.$, readout = $(cfg.readoutId);
  const petit = $(cfg.petitId), grand = $(cfg.grandId), VOL = [25, 50, 75], S = 0.36;
  const BX = 250, BY = 58, BW = 190, BH = 186, CX = BX + BW / 2, FD = BY + BH;
  const EAUX = [52, 98, 144], jeux = EAUX.map((e, k) => S4.particules(18 * (k + 1), 4, { x: BX + 10, y: FD - e + 6, w: BW - 20, h: e - 22 }, 20));
  let v = 0, m = 0, grains = [], tas = 0, geste = 9;
  const trouve = [false, false, false], max = () => Math.round(VOL[v] * S);
  const sc = S4.scene(cfg.svgId, {
    h: 294, sol: 244, pause: false, titre: "Sel ajouté peu à peu dans un volume d'eau, jusqu'à ce qu'un dépôt reste au fond",
    dessin({ dt, e }) {
      const EAU = EAUX[v], M = max(); jeux[v].avance(dt); geste += dt; tas = e(tas, Math.max(0, m - M), 3);
      let s = S4.ombre(110, 247, 58, "rgba(207,124,63,0.5)") + rect(62, 150, 96, 97, C.papier, 'rx="10"') + rect(140, 150, 18, 97, C.papier2, 'rx="8"') + rect(70, 128, 80, 24, C.or, 'rx="5"') + rect(72, 176, 66, 36, "#fff") + T(105, 201, "sel", { h: 1, s: 21 });
      let d = S4.points(jeux[v].ps.slice(0, Math.round(Math.min(1, m / M) * 18 * (v + 1))).map(p => [p.x, p.y]), 7, C.or, 0.9);
      if (tas > 0.05) { const w = 26 + Math.min(50, tas * 14), h = 7 + Math.min(16, tas * 4); d += S4.forme(`M${CX - w} ${FD - 3}Q${CX - w * 0.3} ${FD - 3 - h * 1.5} ${CX} ${FD - 3 - h}Q${CX + w * 0.4} ${FD - 3 - h * 1.3} ${CX + w} ${FD - 3}Z`, "#fff", `stroke="${C.trait}" stroke-width="1.5"`); }
      grains = grains.filter(g => { g.t += dt; if (g.t < 0) return true; const y = 44 + 240 * g.t * Math.min(1, g.t / 0.35), fin = g.reste ? FD - 10 : FD - EAU + 26; if (y >= fin) return false; d += rect(g.x - 3, y, 6, 6, "#fff", `stroke="${C.trait}" stroke-width="1"`); return true; });
      s += S4.ombre(CX, 247, 104, "rgba(207,124,63,0.5)") + S4.becher(BX, BY, BW, BH, EAU, "#a9d3ec", d);
      const p = S4.borne(1 - Math.abs(geste - 0.45) / 0.55), a = -8 - 34 * S4.lisse(p);
      s += S4.groupe(`translate(${CX + 14} 32) rotate(${a})`, S4.trait("M16 -2L120 -26", C.metal2, 7) + S4.forme("M-26 -4Q-22 12 -2 12Q16 12 20 -6Z", C.metal, `stroke="${C.trait}" stroke-width="2"`) + (m <= M ? S4.forme("M-22 -4Q-6 -16 14 -5Z", "#fff") : ""));
      if (m > M) s += T(500, 214, "dépôt", { c: C.rouge }) + S4.trait("M474 210Q430 214 392 228", C.rouge, 1.8);
      return s + T(CX, 280, VOL[v] + " mL d'eau");
    },
    fiche() {
      const M = max(), l = [{ kv: ["sel ajouté", m + " g", C.brun] }, { kv: ["sel dissous", Math.min(m, M) + " g"] }];
      if (m > M) l.push({ v: "saturée, avec un dépôt", non: 1 });
      else l.push({ sep: 1 });
      l.push({ p: "masse maximale dissoute" }, ...VOL.map((x, j) => ({ kv: [`dans ${x} mL`, trouve[j] ? Math.round(x * S) + " g" : "?", trouve[j] ? C.brun : C.doux] })));
      return { titre: "La limite du sel", l };
    }
  });
  function maj() {
    const M = max(); if (m >= M + 1) trouve[v] = true;
    petit.disabled = grand.disabled = m > M;
    if (trouve.every(Boolean) && m > M) S4.texte(readout, "Avec 2 ou 3 fois plus d'eau, on dissout 2 ou 3 fois plus de sel", "La masse maximale est proportionnelle au volume d'eau, mais la solubilité est toujours la même : 360 g/L.");
    else if (m > M) S4.texte(readout, "Un dépôt reste au fond : la solution est saturée", `Dans ${VOL[v]} mL d'eau, on peut dissoudre au maximum ${M} g de sel : ${M} / 0,0${VOL[v]} = 360 g/L. Essaie avec un autre volume d'eau.`);
    else S4.texte(readout, m ? "Tout le sel est dissous" : `Combien de sel peut-on dissoudre dans ${VOL[v]} mL d'eau ?`, m ? "Aucun dépôt au fond : continue à en ajouter." : "Ajoute du sel par petites quantités, jusqu'à ce qu'un dépôt reste visible.");
    sc.maj();
  }
  const verse = q => { m += q; geste = 0; for (let k = 0; k < 6 + 4 * q; k++) grains.push({ t: -0.25 - k * 0.04, x: CX - 16 + Math.random() * 28, reste: m > max() && k % 2 === 0 }); maj(); };
  petit.addEventListener("click", () => verse(1));
  grand.addEventListener("click", () => verse(3));
  const zero = () => { m = 0; tas = 0; grains = []; maj(); };
  $(cfg.resetId).addEventListener("click", zero);
  S4.choix(cfg.volumeIds, k => { v = k; zero(); });
  maj();
}
