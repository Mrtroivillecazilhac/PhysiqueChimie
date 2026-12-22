/* Animations du chapitre 13 — 1ère spé PC */

/* ---------- 1. Modèle microscopique du courant électrique ---------- */
function initCurrentModel(cfg) {
  const svg = document.getElementById(cfg.svgId);
  const qRange = document.getElementById(cfg.qRangeId);
  const dtRange = document.getElementById(cfg.dtRangeId);
  const formulaEl = document.getElementById(cfg.formulaId);
  const readout = document.getElementById(cfg.readoutId);
  const btnMetal = document.getElementById(cfg.btnMetalId);
  const btnSolution = document.getElementById(cfg.btnSolutionId);

  const tubeY = 90, tubeX0 = 20, tubeX1 = 220, markerX = 130;
  const L = tubeX1 - tubeX0;
  let mode = "metal", rafId = null, startTime = null;

  function frame(now) {
    if (startTime === null) startTime = now;
    const Q = Number(qRange.value);   // nombre de charges = nombre de boules
    const dt = Number(dtRange.value); // durée d'un tour complet, en s
    const speed = L / dt;             // px/s : un tour complet dure pile Δt

    let s = `<rect x="${tubeX0}" y="${tubeY - 22}" width="${L}" height="44" rx="20" fill="rgba(107,191,171,0.08)" stroke="var(--teal)" stroke-width="2"/>`;
    s += `<line x1="${markerX}" y1="${tubeY - 30}" x2="${markerX}" y2="${tubeY + 30}" stroke="var(--yellow)" stroke-width="1.5" stroke-dasharray="3,3"/>`;
    s += `<text x="${markerX}" y="${tubeY - 36}" font-size="8.5" fill="var(--yellow)" text-anchor="middle">section</text>`;

    // Q boules réparties régulièrement sur le tube (bouclé) : comme chaque
    // tour dure Δt, exactement Q boules franchissent la section pendant Δt
    // → le débit visible EST, par construction, I = Q / Δt.
    // (en solution, cations et anions vont en sens opposés, mais les deux
    // sens transportent du courant dans la même direction conventionnelle)
    const elapsed = (now - startTime) / 1000;

    if (mode === "metal") {
      for (let i = 0; i < Q; i++) {
        const offset = (i / Q) * L;
        const x = tubeX0 + ((offset + speed * elapsed) % L);
        const y = tubeY + (((i * 37) % 30) - 15);
        s += `<circle cx="${x}" cy="${y}" r="4.5" fill="var(--teal)"/>`;
      }
    } else {
      const nPos = Math.ceil(Q / 2), nNeg = Q - nPos;
      for (let i = 0; i < nPos; i++) {
        const offset = (i / nPos) * L;
        const x = tubeX0 + ((offset + speed * elapsed) % L); // cations → vers la droite
        const y = tubeY + (((i * 37) % 24) - 12) - 5;
        s += `<circle cx="${x}" cy="${y}" r="4.5" fill="var(--coral)"/>`;
        s += `<text x="${x}" y="${y + 3}" font-size="6" fill="var(--board)" text-anchor="middle" font-weight="700">+</text>`;
      }
      for (let i = 0; i < nNeg; i++) {
        const offset = (i / nNeg) * L;
        const x = tubeX0 + (((offset - speed * elapsed) % L) + L) % L; // anions → vers la gauche
        const y = tubeY + (((i * 37) % 24) - 12) + 5;
        s += `<circle cx="${x}" cy="${y}" r="4.5" fill="var(--teal)"/>`;
        s += `<text x="${x}" y="${y + 3}" font-size="6" fill="var(--board)" text-anchor="middle" font-weight="700">−</text>`;
      }
    }

    svg.innerHTML = s;

    const I = Q / dt;
    formulaEl.innerHTML = `I = <span class="frac"><span class="num">Q</span><span class="den">Δt</span></span> = <span class="frac"><span class="num">${Q} C</span><span class="den">${dt.toFixed(1)} s</span></span> = <strong style="color:var(--yellow)">${I.toFixed(1)}</strong> A`;
    readout.innerHTML = `${mode === "metal" ? "Porteurs : électrons (e⁻)" : "Porteurs : cations (+, vers la droite) et anions (−, vers la gauche) — les deux sens transportent le courant dans la même direction conventionnelle"} — Q boules parcourent tout le tube en Δt secondes : regarde combien franchissent la section repère à chaque tour.`;

    rafId = requestAnimationFrame(frame);
  }

  function setMode(newMode) {
    mode = newMode;
  }

  btnMetal.addEventListener("click", () => { btnMetal.classList.add("active-hist"); btnSolution.classList.remove("active-hist"); setMode("metal"); });
  btnSolution.addEventListener("click", () => { btnSolution.classList.add("active-hist"); btnMetal.classList.remove("active-hist"); setMode("solution"); });
  qRange.addEventListener("input", () => { startTime = null; });
  dtRange.addEventListener("input", () => { startTime = null; });

  btnMetal.classList.add("active-hist");
  rafId = requestAnimationFrame(frame);
}

/* ---------- 2. Tracé de la caractéristique U = f(I) ---------- */
function initCharacteristicPlot(cfg) {
  const svg = document.getElementById(cfg.svgId);
  const svgCircuit = document.getElementById(cfg.svgCircuitId);
  const eRange = document.getElementById(cfg.eRangeId);
  const rRange = document.getElementById(cfg.rRangeId);
  const traceBtn = document.getElementById(cfg.traceBtnId);
  const readout = document.getElementById(cfg.readoutId);

  const originX = 40, originY = 170, axisIMax = 200, axisUMax = 150;
  const IMAX = 3, UMAX = 12; // échelle du graphe — I max réduit pour une pente moins abrupte

  function drawCircuit() {
    const left = 75, right = 195, top = 30, bottom = 125;
    let s = "";
    s += `<defs>
      <marker id="tealArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="var(--teal)"/></marker>
      <marker id="yellowArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="var(--yellow)"/></marker>
      <marker id="chalkArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="var(--chalk)"/></marker>
    </defs>`;
    // boucle du circuit : un vrai rectangle continu, sans trou
    // (le cercle "E, r" vient simplement se poser PAR-DESSUS le fil gauche)
    const cy = (top + bottom) / 2;
    s += `<line x1="${left}" y1="${top}" x2="${right}" y2="${top}" stroke="var(--chalk-dim)" stroke-width="2"/>`;
    s += `<line x1="${right}" y1="${top}" x2="${right}" y2="${bottom}" stroke="var(--chalk-dim)" stroke-width="2"/>`;
    s += `<line x1="${right}" y1="${bottom}" x2="${left}" y2="${bottom}" stroke="var(--chalk-dim)" stroke-width="2"/>`;
    s += `<line x1="${left}" y1="${bottom}" x2="${left}" y2="${top}" stroke="var(--chalk-dim)" stroke-width="2"/>`;

    // source réelle : cercle "E, r" sur la branche gauche
    s += `<circle cx="${left}" cy="${cy}" r="18" fill="var(--board)" stroke="var(--coral)" stroke-width="2.5"/>`;
    s += `<text x="${left}" y="${cy + 4}" font-size="10.5" fill="var(--coral)" text-anchor="middle" font-weight="700">E, r</text>`;

    // voltmètre en dérivation de la source, comme dans le livre (avec COM)
    const vX = 25;
    s += `<line x1="${left - 18}" y1="${cy - 12}" x2="${vX}" y2="${cy - 12}" stroke="var(--chalk-dim)" stroke-width="1.6"/>`;
    s += `<line x1="${vX}" y1="${cy - 12}" x2="${vX}" y2="${cy + 12}" stroke="var(--chalk-dim)" stroke-width="1.6"/>`;
    s += `<line x1="${vX}" y1="${cy + 12}" x2="${left - 18}" y2="${cy + 12}" stroke="var(--chalk-dim)" stroke-width="1.6"/>`;
    s += `<circle cx="${vX}" cy="${cy}" r="12" fill="var(--board)" stroke="var(--teal)" stroke-width="1.8"/>`;
    s += `<text x="${vX}" y="${cy + 4}" font-size="10" fill="var(--teal)" text-anchor="middle" font-weight="700">V</text>`;
    s += `<text x="${vX}" y="${cy + 24}" font-size="7" fill="var(--chalk-dim)" text-anchor="middle">COM</text>`;

    // flèche U : entre la source et le voltmètre
    s += `<line x1="${left - 30}" y1="${cy - 22}" x2="${left - 30}" y2="${cy + 22}" stroke="var(--teal)" stroke-width="1.8" marker-end="url(#tealArrow)"/>`;
    s += `<text x="${left - 30}" y="${cy - 28}" font-size="11" fill="var(--teal)" text-anchor="middle" font-weight="700">U</text>`;

    // flèche I : sens du courant sur le fil du haut
    s += `<line x1="${left + 10}" y1="${top - 10}" x2="${left + 38}" y2="${top - 10}" stroke="var(--yellow)" stroke-width="1.8" marker-end="url(#yellowArrow)"/>`;
    s += `<text x="${left + 24}" y="${top - 16}" font-size="10" fill="var(--yellow)" text-anchor="middle" font-weight="700">I</text>`;

    // résistance variable (rhéostat) sur le fil du haut, à droite
    const rhX = 140;
    s += `<rect x="${rhX - 22}" y="${top - 7}" width="44" height="14" fill="none" stroke="var(--chalk)" stroke-width="1.8"/>`;
    s += `<line x1="${rhX - 22}" y1="${top + 12}" x2="${rhX + 22}" y2="${top - 12}" stroke="var(--chalk)" stroke-width="1.8" marker-end="url(#chalkArrow)"/>`;
    s += `<text x="${rhX}" y="${top - 14}" font-size="8.5" fill="var(--chalk-dim)" text-anchor="middle">rhéostat</text>`;

    // ampèremètre
    s += `<circle cx="${right}" cy="${cy}" r="12" fill="var(--board)" stroke="var(--chalk)" stroke-width="1.8"/>`;
    s += `<text x="${right}" y="${cy + 4}" font-size="10" fill="var(--chalk)" text-anchor="middle" font-weight="700">A</text>`;

    s += `<text x="${(left + right) / 2}" y="${bottom + 18}" font-size="8.5" fill="var(--chalk-dim)" text-anchor="middle">Rhéostat : fait varier I.</text>`;
    s += `<text x="${(left + right) / 2}" y="${bottom + 30}" font-size="8.5" fill="var(--chalk-dim)" text-anchor="middle">V et A : mesurent U et I à chaque réglage.</text>`;

    svgCircuit.innerHTML = s;
  }
  drawCircuit();

  function toPx(I, U) {
    return [originX + (I / IMAX) * axisIMax, originY - (U / UMAX) * axisUMax];
  }

  let rafId = null, animStart = null, animating = false;

  function drawAxesAndIdeal(E) {
    let s = "";
    s += `<line x1="${originX}" y1="${originY}" x2="${originX + axisIMax + 10}" y2="${originY}" stroke="var(--chalk-dim)" stroke-width="1.5"/>`;
    s += `<line x1="${originX}" y1="${originY}" x2="${originX}" y2="${originY - axisUMax - 10}" stroke="var(--chalk-dim)" stroke-width="1.5"/>`;
    s += `<text x="${originX + axisIMax + 16}" y="${originY + 4}" font-size="10" fill="var(--chalk-dim)">I (A)</text>`;
    s += `<text x="${originX - 8}" y="${originY - axisUMax - 16}" font-size="10" fill="var(--chalk-dim)" text-anchor="middle">U (V)</text>`;

    // source idéale : U = E, droite horizontale pointillée, toujours visible en référence
    const [ix0, iy0] = toPx(0, Math.min(E, UMAX));
    const [ix1, iy1] = toPx(IMAX, Math.min(E, UMAX));
    s += `<line x1="${ix0}" y1="${iy0}" x2="${ix1}" y2="${iy1}" stroke="var(--teal)" stroke-width="2" stroke-dasharray="4,3"/>`;
    s += `<text x="${ix1 - 5}" y="${iy0 - 6}" font-size="8.5" fill="var(--teal)" text-anchor="end">source idéale (U = E)</text>`;

    s += `<circle cx="${originX}" cy="${toPx(0, E)[1]}" r="3" fill="var(--yellow)"/>`;
    s += `<text x="${originX - 6}" y="${toPx(0, E)[1] + 3}" font-size="8.5" fill="var(--yellow)" text-anchor="end">E</text>`;
    return s;
  }

  function drawStatic() {
    const E = Number(eRange.value);
    svg.innerHTML = drawAxesAndIdeal(E);
    readout.innerHTML = `E et r réglés. Clique sur "Tracer !" pour voir la caractéristique se dessiner.`;
  }

  function frame(now) {
    if (animStart === null) animStart = now;
    const E = Number(eRange.value), r = Number(rRange.value);
    const DURATION = 1600;
    const t = Math.min(1, (now - animStart) / DURATION);

    const IendReal = Math.min(IMAX, r > 0 ? E / r : IMAX);
    const ICurrent = t * IendReal;

    let s = drawAxesAndIdeal(E);
    const [rx0, ry0] = toPx(0, E);
    const [rx1, ry1] = toPx(ICurrent, Math.max(0, E - r * ICurrent));
    s += `<line x1="${rx0}" y1="${ry0}" x2="${rx1}" y2="${ry1}" stroke="var(--coral)" stroke-width="2.5"/>`;
    s += `<circle cx="${rx1}" cy="${ry1}" r="4" fill="var(--coral)"/>`;
    if (t > 0.15) s += `<text x="${(rx0 + rx1) / 2}" y="${(ry0 + ry1) / 2 - 8}" font-size="8.5" fill="var(--coral)">source réelle (U = E − r×I)</text>`;

    svg.innerHTML = s;
    readout.innerHTML = `E = ${E} V, r = ${r} Ω → U = ${E} − ${r}×I. La droite réelle s'écarte de la droite idéale : plus I augmente, plus U chute.`;

    if (t < 1) {
      rafId = requestAnimationFrame(frame);
    } else {
      animating = false;
    }
  }

  function startAnimation() {
    animating = true;
    animStart = null;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(frame);
  }

  eRange.addEventListener("input", () => { if (!animating) drawStatic(); });
  rRange.addEventListener("input", () => { if (!animating) drawStatic(); });
  traceBtn.addEventListener("click", startAnimation);

  drawStatic();
}

/* ---------- 3. Chaîne de puissance et rendement ---------- */
function initPowerChain(cfg) {
  const svg = document.getElementById(cfg.svgId);
  const etaRange = document.getElementById(cfg.etaRangeId);
  const readout = document.getElementById(cfg.readoutId);

  // flèche épaisse en un seul polygone (hampe + pointe fusionnées) — l'épaisseur
  // représente la puissance transportée, comme un tuyau qui grossit ou rétrécit
  function thickArrow(x1, y1, x2, y2, thickness, color) {
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    const ux = dx / len, uy = dy / len, perpX = -uy, perpY = ux;
    const headLen = Math.min(len * 0.45, thickness + 16);
    const shaftHalf = thickness / 2, headHalf = shaftHalf + 8;
    const sx = x2 - ux * headLen, sy = y2 - uy * headLen;
    const pts = [
      [x1 + perpX * shaftHalf, y1 + perpY * shaftHalf],
      [x1 - perpX * shaftHalf, y1 - perpY * shaftHalf],
      [sx - perpX * shaftHalf, sy - perpY * shaftHalf],
      [sx - perpX * headHalf, sy - perpY * headHalf],
      [x2, y2],
      [sx + perpX * headHalf, sy + perpY * headHalf],
      [sx + perpX * shaftHalf, sy + perpY * shaftHalf]
    ];
    return `<polygon points="${pts.map(p => p.join(",")).join(" ")}" fill="${color}"/>`;
  }

  function draw() {
    const eta = Number(etaRange.value) / 100;
    const P_ENTREE = 100; // référence, unité arbitraire
    const P_exploit = P_ENTREE * eta;
    const P_degrad = P_ENTREE * (1 - eta);

    const THICK_MAX = 20;
    const boxX = 95, boxY = 65, boxW = 60, boxH = 42;
    const boxCx = boxX + boxW / 2, boxMidY = boxY + boxH / 2, boxBottom = boxY + boxH;

    let s = "";
    // flèche d'entrée, toujours pleine épaisseur (référence = 100%)
    s += thickArrow(15, boxMidY, boxX - 4, boxMidY, THICK_MAX, "var(--chalk)");
    s += `<text x="${(15 + boxX) / 2}" y="${boxMidY - 16}" font-size="8" fill="var(--chalk)" text-anchor="middle">P entrée</text>`;

    // convertisseur
    s += `<rect x="${boxX}" y="${boxY}" width="${boxW}" height="${boxH}" rx="6" fill="rgba(255,255,255,0.05)" stroke="var(--yellow)" stroke-width="2"/>`;
    s += `<text x="${boxCx}" y="${boxMidY + 4}" font-size="9" fill="var(--yellow)" text-anchor="middle" font-weight="700">Convertisseur</text>`;

    // flèche exploitable, même direction, épaisseur ∝ η
    const exploitThick = Math.max(2, eta * THICK_MAX);
    s += thickArrow(boxX + boxW + 4, boxMidY, 225, boxMidY, exploitThick, "var(--teal)");
    s += `<text x="${(boxX + boxW + 225) / 2}" y="${boxMidY - 16}" font-size="8" fill="var(--teal)" text-anchor="middle">P exploitable</text>`;

    // flèche dégradée, perpendiculaire vers le bas, épaisseur ∝ (1 − η)
    const degradThick = Math.max(2, (1 - eta) * THICK_MAX);
    if (1 - eta > 0.01) {
      s += thickArrow(boxCx, boxBottom + 4, boxCx, 185, degradThick, "var(--coral)");
      s += `<text x="${boxCx + 34}" y="165" font-size="8" fill="var(--coral)" text-anchor="middle">P dégradée</text>`;
    }

    svg.innerHTML = s;

    readout.innerHTML = `P entrée = P exploitable + P dégradée : ${P_ENTREE.toFixed(0)} = ${P_exploit.toFixed(0)} + ${P_degrad.toFixed(0)}.<br>η = P exploitable / P entrée = <strong style="color:var(--yellow)">${eta.toFixed(2)}</strong> — plus la flèche dégradée est épaisse, plus le rendement est faible.`;
  }

  etaRange.addEventListener("input", draw);

  draw();
}

/* ---------- 4. Énergie électrique : E = P × Δt ---------- */
function initEnergyAccumulator(cfg) {
  const svg = document.getElementById(cfg.svgId);
  const pRange = document.getElementById(cfg.pRangeId);
  const dtRange = document.getElementById(cfg.dtRangeId);
  const formulaEl = document.getElementById(cfg.formulaId);
  const readout = document.getElementById(cfg.readoutId);
  const btn = document.getElementById(cfg.btnId);

  let rafId = null, startTime = null, running = false;
  const P_MIN = Number(pRange.min), P_MAX = Number(pRange.max);

  // cadran circulaire type "potentiomètre" : l'aiguille balaie -135° à +135°
  function drawKnob(cx, cy, r, frac, color, label, valueText) {
    const angle = -135 + Math.max(0, Math.min(1, frac)) * 270;
    const rad = (angle * Math.PI) / 180;
    const nx = cx + r * 0.72 * Math.cos(rad), ny = cy + r * 0.72 * Math.sin(rad);
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--board)" stroke="${color}" stroke-width="2"/>`;
    // petites graduations de -135° à +135°
    [0, 0.25, 0.5, 0.75, 1].forEach(f => {
      const a = (-135 + f * 270) * Math.PI / 180;
      const x1 = cx + (r - 3) * Math.cos(a), y1 = cy + (r - 3) * Math.sin(a);
      const x2 = cx + r * Math.cos(a), y2 = cy + r * Math.sin(a);
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--chalk-dim)" stroke-width="1"/>`;
    });
    s += `<line x1="${cx}" y1="${cy}" x2="${nx}" y2="${ny}" stroke="${color}" stroke-width="2.5"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="3" fill="${color}"/>`;
    s += `<text x="${cx}" y="${cy + r + 15}" font-size="8.5" fill="${color}" text-anchor="middle">${label}</text>`;
    s += `<text x="${cx}" y="${cy + r + 26}" font-size="8" fill="var(--chalk-dim)" text-anchor="middle">${valueText}</text>`;
    return s;
  }

  function draw(on, t, dtMax, P) {
    // colonne gauche : machine + jauge d'énergie, côte à côte
    const cx = 50, cy = 90;
    let s = "";
    s += `<rect x="${cx - 28}" y="${cy - 32}" width="56" height="64" rx="8" fill="${on ? 'rgba(232,196,104,0.25)' : 'rgba(255,255,255,0.04)'}" stroke="${on ? 'var(--yellow)' : 'var(--chalk-dim)'}" stroke-width="2.5"/>`;
    s += `<circle cx="${cx}" cy="${cy - 10}" r="11" fill="${on ? 'var(--yellow)' : 'var(--chalk-dim)'}" opacity="${on ? 1 : 0.4}"/>`;
    s += `<text x="${cx}" y="${cy - 6}" font-size="8.5" fill="var(--board)" text-anchor="middle" font-weight="700">${on ? "ON" : "OFF"}</text>`;
    s += `<text x="${cx}" y="${cy + 20}" font-size="9" fill="${on ? 'var(--yellow)' : 'var(--chalk-dim)'}" text-anchor="middle">machine</text>`;

    // jauge d'énergie, juste à côté du boîtier — en grand, sur toute la hauteur disponible
    const gx = 100, gTop = 20, gBottom = 180, gW = 28;
    const Emax = P * dtMax;
    const fillFrac = Emax > 0 ? (P * t) / Emax : 0;
    s += `<rect x="${gx}" y="${gTop}" width="${gW}" height="${gBottom - gTop}" fill="none" stroke="var(--line)" stroke-width="1.5"/>`;
    const h = Math.max(0, Math.min(1, fillFrac)) * (gBottom - gTop);
    s += `<rect x="${gx}" y="${gBottom - h}" width="${gW}" height="${h}" fill="var(--teal)"/>`;
    s += `<text x="${gx + gW / 2}" y="${gBottom + 14}" font-size="9" fill="var(--chalk-dim)" text-anchor="middle">énergie E</text>`;

    // colonne droite : les deux cadrans, l'un sous l'autre, bien alignés
    const knobX = 200;

    // cadran P (potentiomètre), en haut
    const pFrac = (P - P_MIN) / (P_MAX - P_MIN);
    s += drawKnob(knobX, 55, 24, pFrac, "var(--coral)", "puissance P", `${P} W`);

    // chrono circulaire, en dessous, aligné sur le même x
    const chronoFrac = dtMax > 0 ? t / dtMax : 0;
    const chronoAngle = -90 + Math.max(0, Math.min(1, chronoFrac)) * 360;
    const crad = (chronoAngle * Math.PI) / 180;
    const ccy = 150, cr = 24;
    const chx = knobX + cr * 0.75 * Math.cos(crad), chy = ccy + cr * 0.75 * Math.sin(crad);
    s += `<circle cx="${knobX}" cy="${ccy}" r="${cr}" fill="var(--board)" stroke="var(--yellow)" stroke-width="2"/>`;
    [0, 0.25, 0.5, 0.75].forEach(f => {
      const a = (-90 + f * 360) * Math.PI / 180;
      const x1 = knobX + (cr - 3) * Math.cos(a), y1 = ccy + (cr - 3) * Math.sin(a);
      const x2 = knobX + cr * Math.cos(a), y2 = ccy + cr * Math.sin(a);
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--chalk-dim)" stroke-width="1"/>`;
    });
    s += `<line x1="${knobX}" y1="${ccy}" x2="${chx}" y2="${chy}" stroke="var(--yellow)" stroke-width="2.5"/>`;
    s += `<circle cx="${knobX}" cy="${ccy}" r="3" fill="var(--yellow)"/>`;
    s += `<text x="${knobX}" y="${ccy + cr + 15}" font-size="8.5" fill="var(--yellow)" text-anchor="middle">chrono</text>`;
    s += `<text x="${knobX}" y="${ccy + cr + 26}" font-size="8" fill="var(--chalk-dim)" text-anchor="middle">${t.toFixed(1)} / ${dtMax} s</text>`;

    svg.innerHTML = s;
  }

  function frame(now) {
    if (startTime === null) startTime = now;
    const P = Number(pRange.value);
    const dtMax = Number(dtRange.value);
    const t = Math.min(dtMax, (now - startTime) / 1000);
    const E = P * t;

    draw(true, t, dtMax, P);
    formulaEl.innerHTML = `E = P × t = <span class="frac"><span class="num">${P} W</span><span class="den">× ${t.toFixed(1)} s</span></span> = <strong style="color:var(--yellow)">${E.toFixed(0)} J</strong>`;
    readout.innerHTML = `La machine tourne depuis ${t.toFixed(1)} s à ${P} W → l'énergie consommée augmente avec le temps écoulé.`;

    if (t < dtMax) {
      rafId = requestAnimationFrame(frame);
    } else {
      running = false;
      btn.textContent = "🔌 Rallumer";
      readout.innerHTML = `Après Δt = ${dtMax} s à P = ${P} W : E = P × Δt = <strong style="color:var(--yellow)">${(P * dtMax).toFixed(0)} J</strong>.`;
    }
  }

  function start() {
    running = true;
    startTime = null;
    btn.textContent = "⏸ En marche...";
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(frame);
  }

  function drawIdle() {
    draw(false, 0, Number(dtRange.value), Number(pRange.value));
    formulaEl.innerHTML = "";
    readout.innerHTML = `Machine éteinte. Règle P et Δt, puis clique sur "Allumer !".`;
  }

  btn.addEventListener("click", () => { if (!running) start(); });
  pRange.addEventListener("input", () => { if (!running) drawIdle(); });
  dtRange.addEventListener("input", () => { if (!running) drawIdle(); });

  drawIdle();
}

/* ================================================================== */
/* Partie 2 : animations grand format (diapos, largeur 1780)           */
/* ================================================================== */
var CH18_VERSION = 1;
var CH18 = { chalk: "#f2ede1", dim: "#c9c2b0", y: "#e8c468", t: "#6bbfab", c: "#d97a63", board: "#16261f", water: "#5a96d2", fh: "LMRoman,Georgia,serif", fb: "Space Grotesk, sans-serif" };

function c18$(id) { return id ? document.getElementById(id) : null; }
function c18f(v) { return (+v).toFixed(1); }
function c18fr(v, n) { return (+v).toFixed(n == null ? 2 : n).replace(".", ","); }
function c18op(op) { return op != null ? ' opacity="' + Math.max(0, Math.min(1, op)).toFixed(2) + '"' : ""; }
function c18t(x, y, s, o) {
  o = o || {};
  return '<text x="' + c18f(x) + '" y="' + c18f(y) + '" font-size="' + (o.size || 26) + '" fill="' + (o.fill || CH18.dim) + '" font-family="' + (o.font || CH18.fh) + '" text-anchor="' + (o.anchor || "start") + '"' + (o.weight ? ' font-weight="' + o.weight + '"' : "") + c18op(o.op) + '>' + s + '</text>';
}
function c18s(base, sub, size) {
  const d = c18f(size * 0.24);
  return base + '<tspan dy="' + d + '" font-size="' + c18f(size * 0.62) + '">' + sub + '</tspan><tspan dy="-' + d + '">\u200b</tspan>';
}
function c18arrow(x1, y1, x2, y2, col, w, head, op) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
  if (L < 2) return "";
  const ux = dx / L, uy = dy / L, h = Math.min(head || 20, L), bx = x2 - ux * h, by = y2 - uy * h;
  return '<g' + c18op(op) + '>' + (L > h + 1 ? '<line x1="' + c18f(x1) + '" y1="' + c18f(y1) + '" x2="' + c18f(bx + ux * 2) + '" y2="' + c18f(by + uy * 2) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/>' : "") +
    '<polygon points="' + c18f(x2) + ',' + c18f(y2) + ' ' + c18f(bx - uy * h * 0.55) + ',' + c18f(by + ux * h * 0.55) + ' ' + c18f(bx + uy * h * 0.55) + ',' + c18f(by - ux * h * 0.55) + '" fill="' + col + '"/></g>';
}
/* grandeur vectorielle dans le SVG : texte + flèche au-dessus. parts = [[base, indice], …] */
function c18v(x, y, parts, o) {
  o = o || {};
  const size = o.size || 34, col = o.fill || CH18.chalk;
  let w = 0, str = "";
  parts.forEach((p) => { w += p[0].length * size * 0.5 + (p[1] ? p[1].length * size * 0.34 : 0); str += p[1] ? c18s(p[0], p[1], size) : p[0]; });
  const a = o.anchor || "start", xs = a === "middle" ? x - w / 2 : a === "end" ? x - w : x, ya = y - size * 0.92;
  return c18t(x, y, str, { size: size, fill: col, anchor: a }) + c18arrow(xs, ya, xs + w + size * 0.12, ya, col, Math.max(2, size * 0.07), size * 0.26);
}
/* grandeur vectorielle en HTML (flèche au-dessus) */
function c18vh(x) {
  return '<span style="position:relative;display:inline-block;line-height:1;padding-top:0.16em;">' + x + '<span style="position:absolute;left:0.04em;right:0.14em;top:0.07em;border-top:0.06em solid currentColor;"></span><span style="position:absolute;right:0;top:0;border-style:solid;border-width:0.1em 0 0.1em 0.18em;border-color:transparent transparent transparent currentColor;"></span></span>';
}
function c18btn(id, fn) {
  const b = c18$(id);
  if (b) b.addEventListener("click", (e) => { fn(e); b.blur(); });
  return b;
}
function c18setBtn(b, on) {
  if (!b) return;
  b.style.background = on ? "#e8c468" : "transparent";
  b.style.color = on ? "#16261f" : "#f2ede1";
  b.style.borderColor = on ? "#e8c468" : "rgba(242,237,225,0.35)";
}
function c18clamp(v) { return Math.max(0, Math.min(1, v)); }
function c18ease(t) { t = c18clamp(t); return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
function c18tween(st, dur, onFrame) {
  if (st.raf) cancelAnimationFrame(st.raf);
  const t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / dur);
    onFrame(c18ease(k));
    st.raf = k < 1 ? requestAnimationFrame(step) : 0;
  };
  st.raf = requestAnimationFrame(step);
}
function c18readout(title, body, col) {
  return '<div style="display:flex;flex-direction:column;gap:6px;"><div style="font-family:LMRoman,Georgia,serif;font-size:40px;color:' + (col || "#e8c468") + ';line-height:1.15;">' + title + '</div><div style="font-size:28px;line-height:1.5;text-wrap:pretty;color:#f2ede1;">' + body + '</div></div>';
}
function c18line(x1, y1, x2, y2, col, w, dash, op) {
  return '<line x1="' + c18f(x1) + '" y1="' + c18f(y1) + '" x2="' + c18f(x2) + '" y2="' + c18f(y2) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : "") + c18op(op) + '/>';
}
function c18dot(x, y, r, fill, op, stroke) {
  return '<circle cx="' + c18f(x) + '" cy="' + c18f(y) + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="3"' : "") + c18op(op) + '/>';
}
function c18panel() {
  return '<rect x="1130" y="20" width="630" height="560" rx="22" fill="rgba(0,0,0,0.22)" stroke="rgba(242,237,225,0.16)" stroke-width="2"/>';
}
function c18sep(y) { return c18line(1170, y, 1720, y, "rgba(242,237,225,0.16)", 2); }
function c18bar(x, y, w, h, frac, col) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + h / 2 + '" fill="rgba(242,237,225,0.10)"/>' +
    '<rect x="' + x + '" y="' + y + '" width="' + c18f(Math.max(h, w * c18clamp(frac))) + '" height="' + h + '" rx="' + h / 2 + '" fill="' + col + '"/>';
}
function c18steppers(steps, V, LIM, fmt, onChange) {
  function show() {
    Object.keys(steps).forEach((k) => {
      const ids = steps[k], v = c18$(ids[2]), m = c18$(ids[0]), p = c18$(ids[1]);
      if (v) v.textContent = fmt && fmt[k] ? fmt[k](V[k]) : V[k];
      if (m) m.disabled = V[k] <= LIM[k][0] + 1e-9;
      if (p) p.disabled = V[k] >= LIM[k][1] - 1e-9;
    });
  }
  Object.keys(steps || {}).forEach((k) => {
    const ids = steps[k];
    const go = (dir) => {
      const old = V[k];
      V[k] = Math.round(Math.max(LIM[k][0], Math.min(LIM[k][1], V[k] + dir * LIM[k][2])) * 1000) / 1000;
      show();
      if (V[k] !== old) onChange(k, dir);
    };
    c18btn(ids[0], () => go(-1)); c18btn(ids[1], () => go(1));
  });
  show();
}
/* boucle d'animation qui ne dessine que lorsque le SVG est affiché */
function c18loop(svg, fn) {
  const tick = (now) => {
    if (svg.getClientRects().length && !document.hidden) { fn(now); requestAnimationFrame(tick); }
    else setTimeout(() => requestAnimationFrame(tick), 300);
  };
  requestAnimationFrame(tick);
}

function c18nb(v, n) {
  const r = Math.abs(v).toFixed(n || 0), p = r.split(".");
  const neg = v < 0 && Number(r) !== 0;
  return (neg ? "−" : "") + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") + (p[1] ? "," + p[1] : "");
}

function c18row(y, label, value, col, size) {
  return c18t(1165, y, label, { size: size || 32, fill: CH18.chalk }) + c18t(1725, y, value, { size: size || 32, fill: col || CH18.chalk, anchor: "end" });
}

function c18modes(ids, onChange) {
  let k = 0;
  const bt = (ids || []).map((id, i) => c18btn(id, () => { k = i; sync(); onChange(i); }));
  function sync() { bt.forEach((b, i) => c18setBtn(b, i === k)); }
  sync();
}


/* ------------------------------------------------------------------ */
/* 1. L'intensité : un débit de charges                                 */
/* ------------------------------------------------------------------ */
function initCh18Current(cfg) {
  const svg = c18$(cfg.svgId), readout = c18$(cfg.readoutId);
  if (!svg) return;
  const V = { Q: 6, T: 2 }, LIM = { Q: [2, 14, 2], T: [1, 5, 1] }, X0 = 80, L = 980, XS = 570;
  let k = 0, ph = 0, last = null;
  function frame(now) {
    const dt = last === null ? 0 : Math.min(0.05, (now - last) / 1000);
    last = now;
    ph = (ph + dt / V.T) % 1;
    let s = '<rect x="' + X0 + '" y="190" width="' + L + '" height="200" rx="' + (k ? 24 : 100) + '" fill="' + (k ? "rgba(90,150,210,0.22)" : "rgba(242,237,225,0.07)") + '" stroke="' + CH18.chalk + '" stroke-width="5"/>';
    const ball = (x, y, col, t) => c18dot(x, y, 24, col) + c18t(x, y + 11, t, { size: 34, fill: "#16261f", anchor: "middle", weight: 700 });
    const clampx = (u) => X0 + 34 + ((u % 1) + 1) % 1 * (L - 68);
    if (k === 0) for (let i = 0; i < V.Q; i++) s += ball(clampx(i / V.Q - ph), 290 + [-52, 34, -8, 58, -34, 12, 48][i % 7], CH18.t, "−");
    else { const h = V.Q / 2; for (let i = 0; i < h; i++) s += ball(clampx(i / h + ph), 235 + (i % 2) * 34, CH18.c, "+") + ball(clampx(i / h - ph + 0.13), 345 - (i % 2) * 30, CH18.t, "−"); }
    s += c18line(XS, 150, XS, 430, CH18.y, 5, "14 12") + c18t(XS, 134, "section S", { size: 32, fill: CH18.y, anchor: "middle" });
    s += c18arrow(400, 490, 740, 490, CH18.y, 8, 30) + c18t(766, 502, "I", { size: 48, fill: CH18.y }) + c18t(380, 501, "sens du courant", { size: 32, fill: CH18.y, anchor: "end" });
    s += k === 0 ? c18arrow(740, 70, 480, 70, CH18.t, 6, 24) + c18t(764, 81, "sens des électrons", { size: 32, fill: CH18.t }) : c18arrow(300, 70, 480, 70, CH18.c, 6, 24) + c18t(280, 81, "cations", { size: 32, fill: CH18.c, anchor: "end" }) + c18arrow(840, 70, 660, 70, CH18.t, 6, 24) + c18t(860, 81, "anions", { size: 32, fill: CH18.t });
    s += c18t(570, 566, "modèle : une bille représente 1 coulomb", { size: 28, anchor: "middle" });
    s += c18panel() + c18t(1165, 80, "Charge traversant la section S", { size: 32 }) + c18row(150, "Q", V.Q + " C", CH18.t, 44) + c18row(220, "pendant Δt", V.T + " s", CH18.chalk, 44) + c18sep(262);
    s += c18t(1445, 352, "I = Q / Δt = " + V.Q + " / " + V.T, { size: 46, fill: CH18.chalk, anchor: "middle" }) + c18t(1445, 458, "I = " + c18nb(V.Q / V.T, 1) + " A", { size: 74, fill: CH18.y, anchor: "middle" }) + c18t(1445, 540, "1 A = 1 C par seconde", { size: 32, anchor: "middle" });
    svg.innerHTML = s;
  }
  function text() {
    if (!readout) return;
    readout.innerHTML = c18readout("En " + V.T + " s, " + V.Q + " C traversent la section : I = " + c18nb(V.Q / V.T, 1) + " A", k === 0 ? "Dans un métal, les porteurs de charge sont les électrons. Ils se déplacent dans le sens opposé au sens conventionnel du courant." : "Dans une solution, les cations vont dans le sens du courant et les anions dans l'autre sens : les deux participent au courant.");
  }
  c18steppers(cfg.steppers, V, LIM, null, text);
  c18modes(cfg.modeIds, (i) => { k = i; text(); });
  text();
  c18loop(svg, frame);
}

/* ------------------------------------------------------------------ */
/* 2. Source réelle : circuit et caractéristique U = f(I)               */
/* ------------------------------------------------------------------ */
function initCh18Source(cfg) {
  const svg = c18$(cfg.svgId), readout = c18$(cfg.readoutId);
  if (!svg) return;
  const V = { E: 9, R: 1, I: 1.5 }, LIM = { E: [3, 12, 1], R: [0, 2, 0.5], I: [0, 3, 0.5] }, tw = {};
  let c = { E: 9, R: 1, I: 1.5 };
  function draw() {
    const U = c.E - c.R * c.I, W = CH18.chalk;
    let s = "";
    /* circuit : source réelle modélisée par E et r en série */
    s += '<path d="M210 130 H620 V470 H210 Z" fill="none" stroke="' + W + '" stroke-width="5"/>';
    s += '<rect x="126" y="170" width="172" height="260" rx="18" fill="#16261f" stroke="' + CH18.c + '" stroke-width="3" stroke-dasharray="12 10"/>' + c18line(210, 130, 210, 470, W, 5);
    s += '<circle cx="210" cy="360" r="40" fill="#16261f" stroke="' + CH18.c + '" stroke-width="5"/>' + c18line(210, 320, 210, 400, CH18.c, 5) + c18t(262, 414, "E", { size: 40, fill: CH18.c });
    s += '<rect x="190" y="200" width="40" height="86" fill="#16261f" stroke="' + CH18.c + '" stroke-width="5"/>' + c18t(246, 256, "r", { size: 40, fill: CH18.c });
    s += c18t(210, 512, "source réelle", { size: 30, fill: CH18.c, anchor: "middle" });
    s += '<circle cx="410" cy="130" r="36" fill="#16261f" stroke="' + CH18.y + '" stroke-width="5"/>' + c18t(410, 144, "A", { size: 40, fill: CH18.y, anchor: "middle" }) + c18arrow(490, 130, 560, 130, CH18.y, 6, 26) + c18t(520, 104, "I", { size: 40, fill: CH18.y, anchor: "middle" });
    s += '<rect x="596" y="240" width="48" height="120" fill="#16261f" stroke="' + W + '" stroke-width="5"/>' + c18arrow(566, 350, 676, 250, W, 4, 18) + c18t(620, 512, "rhéostat", { size: 30, anchor: "middle" });
    s += '<path d="M210 130 H70 V264 M70 336 V470 H210" fill="none" stroke="' + CH18.t + '" stroke-width="4"/><circle cx="70" cy="300" r="36" fill="#16261f" stroke="' + CH18.t + '" stroke-width="5"/>' + c18t(70, 314, "V", { size: 40, fill: CH18.t, anchor: "middle" });
    s += c18arrow(330, 420, 330, 190, CH18.t, 5, 24) + c18t(348, 312, "U", { size: 42, fill: CH18.t });
    s += c18t(400, 580, "U = E − r × I = " + c18nb(c.E, 0) + " − " + c18nb(c.R, 1) + " × " + c18nb(c.I, 1) + " = " + c18nb(U, 1) + " V", { size: 38, fill: W, anchor: "middle" });
    /* caractéristique */
    const X = (i) => 860 + i * 240, Y = (u) => 500 - u * 34;
    s += '<rect x="780" y="20" width="980" height="560" rx="22" fill="rgba(0,0,0,0.22)" stroke="rgba(242,237,225,0.16)" stroke-width="2"/>' + c18arrow(860, 500, 860, 50, W, 3, 18) + c18arrow(860, 500, 1716, 500, W, 3, 18) + c18t(880, 70, "U (V)", { size: 30 }) + c18t(1716, 545, "I (A)", { size: 30, anchor: "end" });
    for (let i = 0; i <= 3; i++) s += c18line(X(i), 494, X(i), 508, W, 3) + c18t(X(i), 542, i, { size: 28, anchor: "middle" });
    for (let u = 0; u <= 12; u += 3) s += c18line(854, Y(u), 866, Y(u), W, 3) + c18t(842, Y(u) + 10, u, { size: 28, anchor: "end" });
    s += c18line(X(0), Y(c.E), X(3), Y(c.E), CH18.t, 4, "14 12") + c18t(X(3), Y(c.E) - 16, "source idéale : U = E", { size: 30, fill: CH18.t, anchor: "end" });
    s += c18line(X(0), Y(c.E), X(3), Y(c.E - 3 * c.R), CH18.c, 7);
    if (c.R > 0.1) { const yl = Math.min(446, Y(c.E - 3 * c.R) + 44); s += c18t(X(3), yl, "source réelle :", { size: 30, fill: CH18.c, anchor: "end" }) + c18t(X(3), yl + 38, "U = E − r × I", { size: 30, fill: CH18.c, anchor: "end" }); }
    s += c18line(X(c.I), Y(U), X(c.I), 500, CH18.y, 3, "8 8") + c18line(860, Y(U), X(c.I), Y(U), CH18.y, 3, "8 8") + c18dot(X(c.I), Y(U), 14, CH18.y);
    svg.innerHTML = s;
  }
  function text() {
    if (!readout) return;
    const U = V.E - V.R * V.I;
    readout.innerHTML = V.R === 0 ? c18readout("r = 0 Ω : la source est idéale", "La tension U reste égale à E, quelle que soit l'intensité I.", "#6bbfab") : c18readout("Source réelle : U = " + c18nb(U, 1) + " V pour I = " + c18nb(V.I, 1) + " A", "Quand I augmente, U diminue. Plus la résistance interne r est grande, plus la droite est inclinée.", "#d97a63");
  }
  c18steppers(cfg.steppers, V, LIM, { R: (v) => c18nb(v, 1), I: (v) => c18nb(v, 1) }, () => { const a = { E: c.E, R: c.R, I: c.I }; c18tween(tw, 450, (e) => { ["E", "R", "I"].forEach((q) => { c[q] = a[q] + (V[q] - a[q]) * e; }); draw(); }); text(); });
  draw();
  text();
}

/* ------------------------------------------------------------------ */
/* 3a. Puissance, durée, énergie                                       */
/* ------------------------------------------------------------------ */
function initCh18Energy(cfg) {
  const svg = c18$(cfg.svgId), readout = c18$(cfg.readoutId);
  if (!svg) return;
  const D = [["lampe LED", 10], ["ordinateur", 100], ["bouilloire", 2000]], V = { T: 2 }, LIM = { T: [1, 5, 1] };
  let k = 0, start = null;
  function item(now) {
    const c = CH18.chalk;
    if (k === 0) return '<circle cx="280" cy="250" r="98" fill="rgba(232,196,104,0.30)" stroke="' + c + '" stroke-width="5"/><path d="M240 344 H320 V390 H240Z M250 390 H310 V412 H250Z" fill="#2c453a" stroke="' + c + '" stroke-width="5" stroke-linejoin="round"/><path d="M250 330 V260 L280 290 L310 260 V330" fill="none" stroke="' + CH18.y + '" stroke-width="7" stroke-linejoin="round"/>';
    if (k === 1) return '<rect x="150" y="170" width="260" height="170" rx="14" fill="#2c453a" stroke="' + c + '" stroke-width="5"/><rect x="170" y="190" width="220" height="130" fill="rgba(107,191,171,0.35)"/><path d="M110 372 H450 L424 344 H136Z" fill="#2c453a" stroke="' + c + '" stroke-width="5" stroke-linejoin="round"/><path d="M192 290 L240 240 L280 270 L350 212" fill="none" stroke="' + CH18.y + '" stroke-width="6"/>';
    let s = '<path d="M196 200 H344 L380 400 H160Z" fill="#2c453a" stroke="' + c + '" stroke-width="5" stroke-linejoin="round"/><path d="M352 236 Q430 236 420 330 Q414 372 376 372 M200 210 L142 186 L166 262 M230 200 Q270 168 310 200" fill="none" stroke="' + c + '" stroke-width="10" stroke-linejoin="round"/><rect x="150" y="400" width="240" height="18" rx="6" fill="' + CH18.c + '"/>';
    for (let i = 0; i < 3; i++) { const p = (now / 1800 + i / 3) % 1; s += c18dot(134 - 20 * p + 12 * Math.sin(now / 300 + i * 2), 170 - 90 * p, 10 + 14 * p, c, 0.45 * (1 - p)); }
    return s;
  }
  function frame(now) {
    if (start === null) start = now;
    const u = Math.min(1, ((now - start) / 1000) % 6 / 4), P = D[k][1], h = V.T * u, E = P * h / 1000;
    let s = item(now) + c18t(280, 486, D[k][0], { size: 44, fill: CH18.chalk, anchor: "middle" }) + c18t(280, 544, "P = " + c18nb(P) + " W", { size: 44, fill: CH18.c, anchor: "middle" });
    s += '<circle cx="640" cy="270" r="104" fill="rgba(0,0,0,0.22)" stroke="' + CH18.chalk + '" stroke-width="6"/>';
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; s += c18line(640 + 90 * Math.sin(a), 270 - 90 * Math.cos(a), 640 + 78 * Math.sin(a), 270 - 78 * Math.cos(a), CH18.dim, 3); }
    const a = h * Math.PI / 6, m = h * 2 * Math.PI;
    s += c18line(640, 270, 640 + 48 * Math.sin(a), 270 - 48 * Math.cos(a), CH18.y, 9) + c18line(640, 270, 640 + 74 * Math.sin(m), 270 - 74 * Math.cos(m), CH18.chalk, 5) + c18dot(640, 270, 8, CH18.chalk);
    s += c18t(640, 486, "durée", { size: 34, anchor: "middle" }) + c18t(640, 544, "Δt = " + c18nb(h, 1) + " h", { size: 44, fill: CH18.y, anchor: "middle" });
    s += '<rect x="850" y="150" width="230" height="250" rx="18" fill="#2c453a" stroke="' + CH18.chalk + '" stroke-width="5"/><rect x="874" y="184" width="182" height="78" rx="8" fill="#0f1a15"/>' + c18t(1046, 240, c18nb(E, k === 0 ? 3 : 2), { size: 50, fill: CH18.t, anchor: "end" }) + c18t(965, 308, "kWh", { size: 36, fill: CH18.chalk, anchor: "middle" }) + c18t(965, 486, "compteur", { size: 34, anchor: "middle" });
    s += '<circle cx="965" cy="356" r="22" fill="none" stroke="' + CH18.dim + '" stroke-width="4"/>' + c18line(965, 356, 965 + 22 * Math.sin(E * 12), 356 - 22 * Math.cos(E * 12), CH18.c, 5);
    const T = P * V.T / 1000, J = T * 3.6;
    s += c18panel() + c18t(1165, 80, "En " + V.T + " h", { size: 38, fill: CH18.y }) + c18sep(112) + c18t(1165, 172, "E = P × Δt", { size: 44, fill: CH18.chalk }) + c18t(1165, 236, "= " + c18nb(P / 1000, 2) + " kW × " + V.T + " h", { size: 40, fill: CH18.chalk }) + c18t(1445, 330, c18nb(T, 2) + " kWh", { size: 72, fill: CH18.t, anchor: "middle" }) + c18sep(378);
    s += c18t(1165, 432, "En joules (1 kWh = 3,6 × 10⁶ J)", { size: 30 }) + c18t(1445, 518, "E = " + (J >= 10 ? c18nb(J / 10, 1) + " × 10⁷" : J >= 1 ? c18nb(J, 1) + " × 10⁶" : J >= 0.1 ? c18nb(J * 10, 1) + " × 10⁵" : c18nb(J * 100, 1) + " × 10⁴") + " J", { size: 48, fill: CH18.y, anchor: "middle" });
    svg.innerHTML = s;
  }
  function text() {
    if (!readout) return;
    readout.innerHTML = c18readout("Un appareil puissant convertit l'énergie plus vite", "La bouilloire a une puissance 200 fois plus grande que la lampe : en une même durée, elle reçoit 200 fois plus d'énergie. Les puissances indiquées sont des ordres de grandeur.");
  }
  c18steppers(cfg.steppers, V, LIM, null, () => { start = null; });
  c18modes(cfg.modeIds, (i) => { k = i; start = null; });
  text();
  c18loop(svg, frame);
}

/* ------------------------------------------------------------------ */
/* 3b. Bilan de puissance et rendement                                  */
/* ------------------------------------------------------------------ */
function initCh18Balance(cfg) {
  const svg = c18$(cfg.svgId), readout = c18$(cfg.readoutId);
  if (!svg) return;
  const D = [["moteur", "mécanique", 0.85], ["lampe LED", "lumineuse", 0.4], ["lampe à incandescence", "lumineuse", 0.05]], V = { P: 100 }, LIM = { P: [20, 200, 20] };
  let k = 0, eta = 0.85;
  function frame(now) {
    eta += (D[k][2] - eta) * 0.12;
    if (Math.abs(D[k][2] - eta) < 0.002) eta = D[k][2];
    // Diagramme de flux : la largeur de chaque flèche est proportionnelle à la puissance.
    const H = 170, Y = 170, hu = H * eta, hd = H - hu, X = 510, xe = 1050, w = 20, r = 40;
    const hl = 44 + hu * 0.28, ye = 520, xi = X + r, xo = xi + hd, dl = 34 + hd * 0.2, U0 = V.P * D[k][2];
    let s = '<defs><linearGradient id="' + cfg.svgId + 'In" x1="0" x2="1"><stop offset="0" stop-color="' + CH18.y + '" stop-opacity="0"/><stop offset="0.35" stop-color="' + CH18.y + '"/></linearGradient></defs>';
    s += '<rect x="40" y="' + Y + '" width="' + (X - 130) + '" height="' + H + '" fill="url(#' + cfg.svgId + 'In)"/>';
    // puissance dégradée : virage régulier, puis pointe à épaulements
    s += '<path d="M' + (X - 20) + " " + c18f(Y + hu) + " H" + xi + " A" + c18f(hd) + " " + c18f(hd) + " 0 0 1 " + c18f(xo) + " " + (Y + H) + " V" + c18f(ye - dl) + " H" + c18f(xo + w) + " L" + c18f((xi + xo) / 2) + " " + ye + " L" + (xi - w) + " " + c18f(ye - dl) + " H" + xi + " V" + (Y + H + r) + " A" + r + " " + r + " 0 0 0 " + X + " " + (Y + H) + " H" + (X - 20) + 'Z" fill="' + CH18.c + '" stroke="' + CH18.c + '" stroke-width="3" stroke-linejoin="round"/>';
    // puissance exploitable
    s += '<path d="M' + (X - 20) + " " + Y + " H" + c18f(xe - hl) + " V" + (Y - w) + " L" + xe + " " + c18f(Y + hu / 2) + " L" + c18f(xe - hl) + " " + c18f(Y + hu + w) + " V" + c18f(Y + hu) + " H" + (X - 20) + 'Z" fill="' + CH18.t + '" stroke="' + CH18.t + '" stroke-width="3" stroke-linejoin="round"/>';
    s += '<rect x="' + (X - 180) + '" y="' + (Y - 28) + '" width="180" height="' + (H + 56) + '" rx="22" fill="#16261f" stroke="' + CH18.chalk + '" stroke-width="4"/>' + c18t(X - 90, Y + H / 2 + 13, k === 0 ? "moteur" : "lampe", { size: 40, fill: CH18.chalk, anchor: "middle" });
    s += c18t(228, Y + H / 2 + 15, V.P + " W", { size: 44, fill: "#16261f", anchor: "middle" });
    if (hu > 52) s += c18t((X + xe - hl) / 2 + 20, Y + hu / 2 + 15, c18nb(U0, U0 % 1 ? 1 : 0) + " W", { size: 44, fill: "#16261f", anchor: "middle" });
    s += c18t(40, 118, "entrée : électrique", { size: 32, fill: CH18.y }) + c18t(X + 30, 118, "exploitable : " + D[k][1], { size: 32, fill: CH18.t });
    s += c18t(xo + w + 26, 440, "dégradée :", { size: 32, fill: CH18.c }) + c18t(xo + w + 26, 480, "thermique, " + c18nb(V.P - U0, U0 % 1 ? 1 : 0) + " W", { size: 32, fill: CH18.c });
    const U = V.P * D[k][2];
    s += c18panel() + c18t(1165, 76, "Bilan : la puissance se conserve", { size: 32 }) + c18row(136, "entrée", V.P + " W", CH18.y, 38) + c18row(192, "exploitable", c18nb(U, U % 1 ? 1 : 0) + " W", CH18.t, 38) + c18row(248, "dégradée", c18nb(V.P - U, U % 1 ? 1 : 0) + " W", CH18.c, 38) + c18sep(284);
    s += c18t(1445, 356, "η = " + c18nb(U, U % 1 ? 1 : 0) + " / " + V.P, { size: 44, fill: CH18.chalk, anchor: "middle" }) + c18t(1445, 456, "η = " + c18nb(D[k][2], 2), { size: 76, fill: CH18.y, anchor: "middle" }) + c18t(1445, 536, "soit " + c18nb(D[k][2] * 100) + " %", { size: 40, anchor: "middle" });
    svg.innerHTML = s;
  }
  function text() {
    if (!readout) return;
    readout.innerHTML = c18readout("Rendement " + (k === 0 ? "du moteur" : "de la " + D[k][0]) + " : environ " + c18nb(D[k][2] * 100) + " %", ["La plus grande partie de la puissance reçue devient de la puissance mécanique.", "Une LED chauffe moins qu'une lampe à incandescence : son rendement est bien meilleur.", "Presque toute la puissance reçue est dégradée par effet Joule : le filament chauffe."][k] + " Le rendement ne dépend pas ici de la puissance d'entrée. Valeurs : ordres de grandeur.");
  }
  c18steppers(cfg.steppers, V, LIM, null, text);
  c18modes(cfg.modeIds, (i) => { k = i; text(); });
  text();
  c18loop(svg, frame);
}
