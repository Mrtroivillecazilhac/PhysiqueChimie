/* Animations du chapitre 14 — 1ère spé PC */

/* ---------- 1. Explorateur de groupes caractéristiques ---------- */
function initFunctionalGroupExplorer(cfg) {
  const svg = document.getElementById(cfg.svgId);
  const readout = document.getElementById(cfg.readoutId);
  const buttons = cfg.buttonIds.map(id => document.getElementById(id));

  const cx = 110, cy = 90;

  // trait de liaison qui s'arrête AVANT chaque lettre (laisse un espace),
  // avec un décalage perpendiculaire pour les doubles liaisons
  function bond(p1, p2, color, offset, inset1, inset2) {
    offset = offset || 0;
    if (inset1 === undefined) inset1 = 9;
    if (inset2 === undefined) inset2 = inset1;
    const dx = p2[0] - p1[0], dy = p2[1] - p1[1], len = Math.hypot(dx, dy);
    const ux = dx / len, uy = dy / len, perpX = -uy * offset, perpY = ux * offset;
    const x1 = p1[0] + ux * inset1 + perpX, y1 = p1[1] + uy * inset1 + perpY;
    const x2 = p2[0] - ux * inset2 + perpX, y2 = p2[1] - uy * inset2 + perpY;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2"/>`;
  }
  function doubleBond(p1, p2, color) {
    // p1 = carbone, p2 = oxygène : inset plus grand côté C, plus petit côté O
    return bond(p1, p2, color, -3, 12, 2) + bond(p1, p2, color, 3, 12, 2);
  }

  const FAMILIES = {
    alcool: {
      name: "Alcool", color: "var(--teal)",
      formule: "R — OH",
      text: "Groupe hydroxyle −OH : le O ET le H en font partie. Formule générale R−OH.",
      draw() {
        const R = [cx - 60, cy + 16], O = [cx - 32, cy], H = [cx - 4, cy + 16];
        let s = `<text x="${R[0] - 12}" y="${R[1] + 5}" font-size="14" fill="var(--chalk)" text-anchor="middle">R</text>`;
        s += bond(R, O, "var(--chalk)");
        s += bond(O, H, "var(--teal)");
        s += `<text x="${O[0]}" y="${O[1] + 5}" font-size="14" fill="var(--teal)" text-anchor="middle" font-weight="700">O</text>`;
        s += `<text x="${H[0] + 12}" y="${H[1] + 5}" font-size="14" fill="var(--teal)" text-anchor="middle" font-weight="700">H</text>`;
        s += `<rect x="${O[0] - 13}" y="${O[1] - 13}" width="${H[0] - O[0] + 38}" height="${H[1] - O[1] + 26}" fill="none" stroke="var(--teal)" stroke-width="1.3" stroke-dasharray="2,2" rx="6"/>`;
        return s;
      }
    },
    aldehyde: {
      name: "Aldéhyde", color: "var(--coral)",
      formule: "R — CHO",
      text: "Groupe carbonyle en bout de chaîne : le C, le O ET le H qui lui est attaché en font partie. Formule générale R−CHO.",
      draw() {
        const R = [cx - 66, cy + 16], C = [cx - 38, cy], O = [cx - 38, cy - 32], H = [cx - 10, cy + 16];
        let s = `<text x="${R[0] - 12}" y="${R[1] + 5}" font-size="14" fill="var(--chalk)" text-anchor="middle">R</text>`;
        s += bond(R, C, "var(--chalk)");
        s += doubleBond(C, O, "var(--coral)");
        s += bond(C, H, "var(--coral)");
        s += `<text x="${C[0]}" y="${C[1] + 5}" font-size="14" fill="var(--coral)" text-anchor="middle" font-weight="700">C</text>`;
        s += `<text x="${O[0]}" y="${O[1] - 8}" font-size="13" fill="var(--coral)" text-anchor="middle" font-weight="700">O</text>`;
        s += `<text x="${H[0] + 12}" y="${H[1] + 5}" font-size="14" fill="var(--coral)" text-anchor="middle" font-weight="700">H</text>`;
        s += `<rect x="${O[0] - 15}" y="${O[1] - 20}" width="${H[0] - O[0] + 40}" height="${H[1] - O[1] + 33}" fill="none" stroke="var(--coral)" stroke-width="1.3" stroke-dasharray="2,2" rx="6"/>`;
        return s;
      }
    },
    cetone: {
      name: "Cétone", color: "var(--yellow)",
      formule: "R — CO — R'",
      text: "Groupe carbonyle au milieu de la chaîne : seuls le C et le O en font partie, R et R' restent hors du groupe. Formule générale R−CO−R'.",
      draw() {
        const R = [cx - 78, cy + 16], C = [cx - 50, cy], Rp = [cx - 22, cy + 16], O = [cx - 50, cy - 32];
        let s = `<text x="${R[0] - 12}" y="${R[1] + 5}" font-size="14" fill="var(--chalk)" text-anchor="middle">R</text>`;
        s += bond(R, C, "var(--chalk)");
        s += bond(C, Rp, "var(--chalk)");
        s += `<text x="${Rp[0] + 14}" y="${Rp[1] + 5}" font-size="14" fill="var(--chalk)" text-anchor="middle">R'</text>`;
        s += doubleBond(C, O, "var(--yellow)");
        s += `<text x="${C[0]}" y="${C[1] + 5}" font-size="14" fill="var(--yellow)" text-anchor="middle" font-weight="700">C</text>`;
        s += `<text x="${O[0]}" y="${O[1] - 8}" font-size="13" fill="var(--yellow)" text-anchor="middle" font-weight="700">O</text>`;
        s += `<rect x="${C[0] - 15}" y="${O[1] - 20}" width="30" height="${C[1] - O[1] + 33}" fill="none" stroke="var(--yellow)" stroke-width="1.3" stroke-dasharray="2,2" rx="6"/>`;
        return s;
      }
    },
    acide: {
      name: "Acide carboxylique", color: "var(--teal)",
      formule: "R — COOH",
      text: "Groupe carboxyle : le C, les deux O ET le H en font tous partie (carbonyle + hydroxyle sur le même carbone). Formule générale R−COOH.",
      draw() {
        const R = [cx - 78, cy + 16], C = [cx - 50, cy], Od = [cx - 50, cy - 32], Oh = [cx - 22, cy + 16], H = [cx + 6, cy + 16];
        let s = `<text x="${R[0] - 12}" y="${R[1] + 5}" font-size="14" fill="var(--chalk)" text-anchor="middle">R</text>`;
        s += bond(R, C, "var(--chalk)");
        s += doubleBond(C, Od, "var(--teal)");
        s += bond(C, Oh, "var(--teal)");
        s += bond(Oh, H, "var(--teal)");
        s += `<text x="${C[0]}" y="${C[1] + 5}" font-size="14" fill="var(--teal)" text-anchor="middle" font-weight="700">C</text>`;
        s += `<text x="${Od[0]}" y="${Od[1] - 8}" font-size="13" fill="var(--teal)" text-anchor="middle" font-weight="700">O</text>`;
        s += `<text x="${Oh[0]}" y="${Oh[1] + 5}" font-size="13" fill="var(--teal)" text-anchor="middle" font-weight="700">O</text>`;
        s += `<text x="${H[0] + 12}" y="${H[1] + 5}" font-size="14" fill="var(--teal)" text-anchor="middle" font-weight="700">H</text>`;
        s += `<rect x="${C[0] - 15}" y="${Od[1] - 20}" width="${H[0] - C[0] + 38}" height="${H[1] - Od[1] + 33}" fill="none" stroke="var(--teal)" stroke-width="1.3" stroke-dasharray="2,2" rx="6"/>`;
        return s;
      }
    }
  };

  function select(key) {
    const fam = FAMILIES[key];
    svg.innerHTML = fam.draw();
    readout.innerHTML = `<strong style="color:${fam.color}">${fam.name}</strong> — ${fam.text} Formule générale : <strong style="color:${fam.color}">${fam.formule}</strong>.`;
  }

  buttons.forEach((btn, i) => {
    const key = cfg.familyKeys[i];
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active-hist"));
      btn.classList.add("active-hist");
      select(key);
    });
  });
  buttons[0].classList.add("active-hist");
  select(cfg.familyKeys[0]);
}

/* ---------- 2. Constructeur de nomenclature ---------- */
function initNomenclatureBuilder(cfg) {
  const svg = document.getElementById(cfg.svgId);
  const readout = document.getElementById(cfg.readoutId);
  const nameEl = document.getElementById(cfg.nameId);
  const nRange = document.getElementById(cfg.nRangeId);
  const posRange = document.getElementById(cfg.posRangeId);
  const buttons = cfg.familyBtnIds.map(id => document.getElementById(id));
  const branchBtn = document.getElementById(cfg.branchBtnId);
  const branchZone = document.getElementById(cfg.branchZoneId);
  const branchPosSelect = document.getElementById(cfg.branchPosId);
  const branchAlkylSelect = document.getElementById(cfg.branchAlkylId);

  const RACINES = { 1: "méthan", 2: "éthan", 3: "propan", 4: "butan", 5: "pentan", 6: "hexan", 7: "heptan", 8: "octan" };
  const SUFFIXES = { alcane: "e", alcool: "ol", aldehyde: "al", cetone: "one", acide: "oïque" };
  const FAMILY_LABEL = { alcane: "Alcane", alcool: "Alcool", aldehyde: "Aldéhyde", cetone: "Cétone", acide: "Acide carboxylique" };
  const ALKYLES = {
    methyl: { carbons: 1, name: "méthyl" },
    ethyl: { carbons: 2, name: "éthyl" },
    propyl: { carbons: 3, name: "propyl" },
    butyl: { carbons: 4, name: "butyl" }
  };

  let family = "alcane";
  let hasBranch = false;

  function updatePosRange(n) {
    if (family === "alcane" || family === "aldehyde" || family === "acide") {
      posRange.min = 1; posRange.max = 1; posRange.value = 1; posRange.disabled = true;
    } else if (family === "cetone") {
      posRange.min = 2; posRange.max = Math.max(2, n - 1); posRange.disabled = false;
      if (Number(posRange.value) < 2 || Number(posRange.value) > n - 1) posRange.value = 2;
    } else {
      posRange.min = 1; posRange.max = n; posRange.disabled = false;
      if (Number(posRange.value) > n) posRange.value = n;
    }
  }

  function refreshBranchPosOptions(n) {
    const current = Number(branchPosSelect.value) || 2;
    branchPosSelect.innerHTML = "";
    // une ramification ne peut être que sur un carbone interne (2 à n-1) :
    // sur un carbone terminal, elle allongerait simplement la chaîne principale.
    // Si n < 3, il n'existe aucun carbone interne : pas de ramification possible.
    const maxPos = n - 1;
    for (let p = 2; p <= maxPos; p++) {
      const opt = document.createElement("option");
      opt.value = p; opt.textContent = p;
      if (p === current) opt.selected = true;
      branchPosSelect.appendChild(opt);
    }
    if (current < 2 || current > maxPos) branchPosSelect.value = 2;
  }

  function refreshBranchAlkylOptions(n, pos) {
    // règle réelle : une ramification ne doit jamais donner un chemin plus
    // long que la chaîne principale choisie. Le plus long chemin alternatif
    // passant par la ramification vaut max(pos, n-pos+1) + carbones ; pour
    // que la chaîne principale reste la plus longue, il faut donc :
    // carbones_ramification ≤ min(pos-1, n-pos).
    const maxBranchCarbons = Math.min(pos - 1, n - pos);
    const current = branchAlkylSelect.value;
    branchAlkylSelect.innerHTML = "";
    let firstKey = null;
    Object.entries(ALKYLES).forEach(([key, a]) => {
      if (a.carbons > maxBranchCarbons) return;
      if (firstKey === null) firstKey = key;
      const opt = document.createElement("option");
      opt.value = key; opt.textContent = a.name;
      if (key === current) opt.selected = true;
      branchAlkylSelect.appendChild(opt);
    });
    if (![...branchAlkylSelect.options].some(o => o.value === current) && firstKey) {
      branchAlkylSelect.value = firstKey;
    }
  }

  function draw() {
    const n = Number(nRange.value);
    updatePosRange(n);
    const pos = Number(posRange.value);
    refreshBranchPosOptions(n);
    const branchPos = Number(branchPosSelect.value);
    refreshBranchAlkylOptions(n, branchPos);
    const canBranch = n >= 3;
    branchBtn.style.display = canBranch ? "" : "none";
    if (!canBranch && hasBranch) {
      hasBranch = false;
      branchZone.style.display = "none";
      branchBtn.textContent = "+ Ajouter une ramification";
    }
    const branchKey = branchAlkylSelect.value;

    // nom
    const racine = RACINES[n] || "?";
    const suffixe = SUFFIXES[family];
    const needsPos = family === "alcool" || family === "cetone";
    const branchPrefix = hasBranch ? `${branchPos}-${ALKYLES[branchKey].name}` : "";
    const suffixPart = needsPos ? `-${pos}-${suffixe}` : suffixe;
    // 3 couleurs : préfixe (corail) — racine (blanc) — suffixe (jaune), pour bien voir l'assemblage
    const coloredName = `${branchPrefix ? `<span style="color:var(--coral);">${branchPrefix}</span>` : ""}<span style="color:var(--chalk);">${racine}</span><span style="color:var(--yellow);">${suffixPart}</span>`;
    const name = `${branchPrefix}${racine}${suffixPart}`;
    const fullName = family === "acide" ? `acide ${name}` : name;
    nameEl.innerHTML = family === "acide" ? `acide ${coloredName}` : coloredName;

    // schéma en chaîne carbonée
    const cx0 = 25, step = (200 - 25) / (n - 1 || 1), cy = 65;
    let s = "";
    for (let i = 1; i <= n; i++) {
      const x = cx0 + (i - 1) * step;
      const isFunctional = family !== "alcane" && i === pos;
      s += `<circle cx="${x}" cy="${cy}" r="9" fill="${isFunctional ? 'var(--yellow)' : 'var(--chalk-dim)'}"/>`;
      s += `<text x="${x}" y="${cy + 3}" font-size="8" fill="var(--board)" text-anchor="middle" font-weight="700">${i}</text>`;
      if (i < n) s += `<line x1="${x + 9}" y1="${cy}" x2="${x + step - 9}" y2="${cy}" stroke="var(--chalk-dim)" stroke-width="2"/>`;
      if (isFunctional) {
        const label = family === "alcool" ? "OH" : family === "acide" ? "OOH" : "O";
        s += `<line x1="${x}" y1="${cy - 9}" x2="${x}" y2="${cy - 25}" stroke="var(--yellow)" stroke-width="2"/>`;
        s += `<text x="${x}" y="${cy - 30}" font-size="9" fill="var(--yellow)" text-anchor="middle">${label}</text>`;
      }
    }

    // ramification : 1ère boule tout droit en dessous, puis à 90°, parallèle à la chaîne principale
    if (hasBranch) {
      const bx0 = cx0 + (branchPos - 1) * step;
      const by0 = cy + 26;
      const carbons = ALKYLES[branchKey].carbons;
      s += `<line x1="${bx0}" y1="${cy + 9}" x2="${bx0}" y2="${by0 - 9}" stroke="var(--coral)" stroke-width="2"/>`;
      for (let k = 0; k < carbons; k++) {
        const x = bx0 + k * 22;
        if (k > 0) s += `<line x1="${x - 22 + 9}" y1="${by0}" x2="${x - 9}" y2="${by0}" stroke="var(--coral)" stroke-width="2"/>`;
        s += `<circle cx="${x}" cy="${by0}" r="8" fill="var(--coral)"/>`;
      }
      // (le nom de l'alkyle est déjà écrit dans le nom construit au-dessus, pas la peine de le répéter ici)
    }

    svg.innerHTML = s;

    const branchDesc = hasBranch ? `, ramification ${ALKYLES[branchKey].name} en position ${branchPos}` : "";
    readout.innerHTML = `${n} atomes de carbone (racine "${racine}"), famille <strong style="color:var(--yellow)">${FAMILY_LABEL[family]}</strong> (suffixe "${suffixe}")${needsPos ? `, groupe en position ${pos}` : ""}${branchDesc} → nom : <strong style="color:var(--yellow)">${fullName}</strong>.`;
  }

  buttons.forEach((btn, i) => {
    const key = cfg.familyKeys[i];
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active-hist"));
      btn.classList.add("active-hist");
      family = key;
      draw();
    });
  });
  branchBtn.addEventListener("click", () => {
    hasBranch = !hasBranch;
    branchZone.style.display = hasBranch ? "flex" : "none";
    branchBtn.textContent = hasBranch ? "✕ Retirer la ramification" : "+ Ajouter une ramification";
    draw();
  });
  nRange.addEventListener("input", draw);
  posRange.addEventListener("input", draw);
  branchPosSelect.addEventListener("change", draw);
  branchAlkylSelect.addEventListener("change", draw);

  buttons[0].classList.add("active-hist");
  branchZone.style.display = "none";
  draw();
}

/* ---------- 3. Lecteur de spectre infrarouge ---------- */
function initIRSpectrumReader(cfg) {
  const svg = document.getElementById(cfg.svgId);
  const readout = document.getElementById(cfg.readoutId);
  const btnAlcool = document.getElementById(cfg.btnAlcoolId);
  const btnAcide = document.getElementById(cfg.btnAcideId);

  const x0 = 30, x1 = 230, y0 = 30, y1 = 140; // axe : sigma de 4000 (x0) à 500 (x1), inversé
  const sigmaMin = 500, sigmaMax = 4000;

  function sigmaToX(sigma) {
    return x0 + ((sigmaMax - sigma) / (sigmaMax - sigmaMin)) * (x1 - x0);
  }

  const SPECTRA = {
    alcool: {
      bands: [{ sigma: 3300, label: "O−H (alcool)", desc: "Bande forte et large entre 3 200 et 3 400 cm⁻¹ : liaison O−H d'un alcool.", color: "var(--teal)" }]
    },
    acide: {
      bands: [
        { sigma: 2900, label: "O−H (acide)", desc: "Bande forte et très large entre 2 600 et 3 200 cm⁻¹ : liaison O−H d'un acide carboxylique.", color: "var(--teal)" },
        { sigma: 1730, label: "C=O", desc: "Bande forte et fine entre 1 700 et 1 760 cm⁻¹ : liaison C=O.", color: "var(--coral)" }
      ]
    }
  };

  let mode = "alcool";

  function baseCurve(bands) {
    // courbe de transmittance simplifiée : proche de 90% partout, avec des creux aux bandes
    let path = `M${x0} ${y0 + 15}`;
    const steps = 60;
    for (let i = 0; i <= steps; i++) {
      const sigma = sigmaMax - (i / steps) * (sigmaMax - sigmaMin);
      const x = sigmaToX(sigma);
      let T = 90;
      bands.forEach(b => {
        const width = 120;
        const dist = Math.abs(sigma - b.sigma);
        if (dist < width) T -= (1 - dist / width) * 65;
      });
      const y = y0 + (100 - T) / 100 * (y1 - y0);
      path += ` L${x} ${y}`;
    }
    return path;
  }

  function draw() {
    const bands = SPECTRA[mode].bands;
    let s = "";
    // axes
    s += `<line x1="${x0}" y1="${y1}" x2="${x1}" y2="${y1}" stroke="var(--chalk-dim)" stroke-width="1.5"/>`;
    s += `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}" stroke="var(--chalk-dim)" stroke-width="1.5"/>`;
    s += `<text x="${(x0 + x1) / 2}" y="${y1 + 18}" font-size="8.5" fill="var(--chalk-dim)" text-anchor="middle">nombre d'ondes σ (cm⁻¹) — décroissant →</text>`;
    s += `<text x="${x0 - 8}" y="${y0 - 6}" font-size="8.5" fill="var(--chalk-dim)" text-anchor="middle">T (%)</text>`;
    [4000, 3000, 2000, 1000].forEach(v => {
      const x = sigmaToX(v);
      s += `<text x="${x}" y="${y1 + 12}" font-size="7.5" fill="var(--chalk-dim)" text-anchor="middle">${v}</text>`;
    });

    // courbe
    s += `<path d="${baseCurve(bands)}" fill="none" stroke="var(--chalk)" stroke-width="1.8"/>`;

    // zones cliquables sur chaque bande
    bands.forEach((b, i) => {
      const x = sigmaToX(b.sigma);
      s += `<rect data-band="${i}" x="${x - 14}" y="${y0}" width="28" height="${y1 - y0}" fill="${b.color}" opacity="0.12" stroke="${b.color}" stroke-width="1" stroke-dasharray="2,2" style="cursor:pointer;"/>`;
    });

    svg.innerHTML = s;

    svg.querySelectorAll("rect[data-band]").forEach(rect => {
      rect.addEventListener("click", () => {
        const b = bands[Number(rect.dataset.band)];
        readout.innerHTML = `<strong style="color:${b.color}">${b.label}</strong> — ${b.desc}`;
      });
    });

    const intro = mode === "alcool"
      ? "Spectre d'un alcool : clique sur la bande pour l'identifier."
      : "Spectre d'un acide carboxylique : clique sur chaque bande pour les identifier (il y en a deux).";
    readout.innerHTML = intro;
  }

  btnAlcool.addEventListener("click", () => { btnAlcool.classList.add("active-hist"); btnAcide.classList.remove("active-hist"); mode = "alcool"; draw(); });
  btnAcide.addEventListener("click", () => { btnAcide.classList.add("active-hist"); btnAlcool.classList.remove("active-hist"); mode = "acide"; draw(); });

  btnAlcool.classList.add("active-hist");
  draw();
}

/* ================================================================== */
/* Partie 2 : animations grand format (diapos, largeur 1780)           */
/* ================================================================== */
var CH15_VERSION = 1;
var CH15 = { chalk: "#f2ede1", dim: "#c9c2b0", y: "#e8c468", t: "#6bbfab", c: "#d97a63", board: "#16261f", water: "#5a96d2", fh: "LMRoman,Georgia,serif", fb: "Space Grotesk, sans-serif" };

function c15$(id) { return id ? document.getElementById(id) : null; }
function c15f(v) { return (+v).toFixed(1); }
function c15fr(v, n) { return (+v).toFixed(n == null ? 2 : n).replace(".", ","); }
function c15op(op) { return op != null ? ' opacity="' + Math.max(0, Math.min(1, op)).toFixed(2) + '"' : ""; }
function c15t(x, y, s, o) {
  o = o || {};
  return '<text x="' + c15f(x) + '" y="' + c15f(y) + '" font-size="' + (o.size || 26) + '" fill="' + (o.fill || CH15.dim) + '" font-family="' + (o.font || CH15.fh) + '" text-anchor="' + (o.anchor || "start") + '"' + (o.weight ? ' font-weight="' + o.weight + '"' : "") + c15op(o.op) + '>' + s + '</text>';
}
function c15s(base, sub, size) {
  const d = c15f(size * 0.24);
  return base + '<tspan dy="' + d + '" font-size="' + c15f(size * 0.62) + '">' + sub + '</tspan><tspan dy="-' + d + '">\u200b</tspan>';
}
function c15arrow(x1, y1, x2, y2, col, w, head, op) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
  if (L < 2) return "";
  const ux = dx / L, uy = dy / L, h = Math.min(head || 20, L), bx = x2 - ux * h, by = y2 - uy * h;
  return '<g' + c15op(op) + '>' + (L > h + 1 ? '<line x1="' + c15f(x1) + '" y1="' + c15f(y1) + '" x2="' + c15f(bx + ux * 2) + '" y2="' + c15f(by + uy * 2) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/>' : "") +
    '<polygon points="' + c15f(x2) + ',' + c15f(y2) + ' ' + c15f(bx - uy * h * 0.55) + ',' + c15f(by + ux * h * 0.55) + ' ' + c15f(bx + uy * h * 0.55) + ',' + c15f(by - ux * h * 0.55) + '" fill="' + col + '"/></g>';
}
/* grandeur vectorielle dans le SVG : texte + flèche au-dessus. parts = [[base, indice], …] */
function c15v(x, y, parts, o) {
  o = o || {};
  const size = o.size || 34, col = o.fill || CH15.chalk;
  let w = 0, str = "";
  parts.forEach((p) => { w += p[0].length * size * 0.5 + (p[1] ? p[1].length * size * 0.34 : 0); str += p[1] ? c15s(p[0], p[1], size) : p[0]; });
  const a = o.anchor || "start", xs = a === "middle" ? x - w / 2 : a === "end" ? x - w : x, ya = y - size * 0.92;
  return c15t(x, y, str, { size: size, fill: col, anchor: a }) + c15arrow(xs, ya, xs + w + size * 0.12, ya, col, Math.max(2, size * 0.07), size * 0.26);
}
/* grandeur vectorielle en HTML (flèche au-dessus) */
function c15vh(x) {
  return '<span style="position:relative;display:inline-block;line-height:1;padding-top:0.16em;">' + x + '<span style="position:absolute;left:0.04em;right:0.14em;top:0.07em;border-top:0.06em solid currentColor;"></span><span style="position:absolute;right:0;top:0;border-style:solid;border-width:0.1em 0 0.1em 0.18em;border-color:transparent transparent transparent currentColor;"></span></span>';
}
function c15btn(id, fn) {
  const b = c15$(id);
  if (b) b.addEventListener("click", (e) => { fn(e); b.blur(); });
  return b;
}
function c15setBtn(b, on) {
  if (!b) return;
  b.style.background = on ? "#e8c468" : "transparent";
  b.style.color = on ? "#16261f" : "#f2ede1";
  b.style.borderColor = on ? "#e8c468" : "rgba(242,237,225,0.35)";
}
function c15clamp(v) { return Math.max(0, Math.min(1, v)); }
function c15ease(t) { t = c15clamp(t); return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
function c15tween(st, dur, onFrame) {
  if (st.raf) cancelAnimationFrame(st.raf);
  const t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / dur);
    onFrame(c15ease(k));
    st.raf = k < 1 ? requestAnimationFrame(step) : 0;
  };
  st.raf = requestAnimationFrame(step);
}
function c15readout(title, body, col) {
  return '<div style="display:flex;flex-direction:column;gap:6px;"><div style="font-family:LMRoman,Georgia,serif;font-size:40px;color:' + (col || "#e8c468") + ';line-height:1.15;">' + title + '</div><div style="font-size:28px;line-height:1.5;text-wrap:pretty;color:#f2ede1;">' + body + '</div></div>';
}
function c15line(x1, y1, x2, y2, col, w, dash, op) {
  return '<line x1="' + c15f(x1) + '" y1="' + c15f(y1) + '" x2="' + c15f(x2) + '" y2="' + c15f(y2) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : "") + c15op(op) + '/>';
}
function c15dot(x, y, r, fill, op, stroke) {
  return '<circle cx="' + c15f(x) + '" cy="' + c15f(y) + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="3"' : "") + c15op(op) + '/>';
}
function c15panel() {
  return '<rect x="1130" y="20" width="630" height="560" rx="22" fill="rgba(0,0,0,0.22)" stroke="rgba(242,237,225,0.16)" stroke-width="2"/>';
}
function c15sep(y) { return c15line(1170, y, 1720, y, "rgba(242,237,225,0.16)", 2); }
function c15bar(x, y, w, h, frac, col) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + h / 2 + '" fill="rgba(242,237,225,0.10)"/>' +
    '<rect x="' + x + '" y="' + y + '" width="' + c15f(Math.max(h, w * c15clamp(frac))) + '" height="' + h + '" rx="' + h / 2 + '" fill="' + col + '"/>';
}
function c15steppers(steps, V, LIM, fmt, onChange) {
  function show() {
    Object.keys(steps).forEach((k) => {
      const ids = steps[k], v = c15$(ids[2]), m = c15$(ids[0]), p = c15$(ids[1]);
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
    c15btn(ids[0], () => go(-1)); c15btn(ids[1], () => go(1));
  });
  show();
}
/* boucle d'animation qui ne dessine que lorsque le SVG est affiché */
function c15loop(svg, fn) {
  const tick = (now) => {
    if (svg.getClientRects().length && !document.hidden) { fn(now); requestAnimationFrame(tick); }
    else setTimeout(() => requestAnimationFrame(tick), 300);
  };
  requestAnimationFrame(tick);
}

function c15nb(v, n) {
  const r = Math.abs(v).toFixed(n || 0), p = r.split(".");
  const neg = v < 0 && Number(r) !== 0;
  return (neg ? "−" : "") + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") + (p[1] ? "," + p[1] : "");
}

function c15row(y, label, value, col, size) {
  return c15t(1165, y, label, { size: size || 32, fill: CH15.chalk }) + c15t(1725, y, value, { size: size || 32, fill: col || CH15.chalk, anchor: "end" });
}

function c15modes(ids, onChange) {
  let k = 0;
  const bt = (ids || []).map((id, i) => c15btn(id, () => { k = i; sync(); onChange(i); }));
  function sync() { bt.forEach((b, i) => c15setBtn(b, i === k)); }
  sync();
}


/* ---------- Outils : boules et liaisons ---------- */
var CH15_COL = { C: "#4a4f4d", O: "#d97a63", H: "#f2ede1" };
function c15atom(el, x, y, k) {
  const r = { C: 34, O: 32, H: 21 }[el] * k;
  return '<circle cx="' + c15f(x) + '" cy="' + c15f(y) + '" r="' + c15f(r) + '" fill="' + CH15_COL[el] + '" stroke="' + (el === "H" ? "#8d897e" : "#f2ede1") + '" stroke-width="3"/>' + c15t(x, y + r * 0.38, el, { size: r * 1.1, fill: el === "H" ? "#16261f" : "#f2ede1", anchor: "middle", font: CH15.fb });
}
function c15bond(a, b, n, col, w, gap) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L;
  let s = "";
  for (let i = 0; i < n; i++) { const d = (i - (n - 1) / 2) * (gap || 14); s += c15line(a[0] + nx * d, a[1] + ny * d, b[0] + nx * d, b[1] + ny * d, col || CH15.chalk, w || 6); }
  return s;
}

/* ------------------------------------------------------------------ */
/* 1a. Trois façons d'écrire une molécule                               */
/* ------------------------------------------------------------------ */
function initCh15Models(cfg) {
  const svg = c15$(cfg.svgId), readout = c15$(cfg.readoutId);
  if (!svg) return;
  const M = [
    { n: "éthanol", br: [["C", 2], ["H", 6], ["O", ""]], a: [["C", 400, 300], ["C", 540, 300], ["O", 680, 300], ["H", 290, 300], ["H", 400, 190], ["H", 400, 410], ["H", 540, 190], ["H", 540, 410], ["H", 780, 300]], b: [[0, 1, 1], [1, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1], [1, 6, 1], [1, 7, 1], [2, 8, 1]], semi: ["CH", 3, "CH", 2, "OH", ""], up: -1, c: "2 atomes C, 6 atomes H, 1 atome O" },
    { n: "propanone", br: [["C", 3], ["H", 6], ["O", ""]], a: [["C", 400, 340], ["C", 550, 340], ["C", 700, 340], ["O", 550, 200], ["H", 290, 340], ["H", 400, 230], ["H", 400, 450], ["H", 810, 340], ["H", 700, 230], ["H", 700, 450]], b: [[0, 1, 1], [1, 2, 1], [1, 3, 2], [0, 4, 1], [0, 5, 1], [0, 6, 1], [2, 7, 1], [2, 8, 1], [2, 9, 1]], semi: ["CH", 3, "C", "", "CH", 3], up: 1, c: "3 atomes C, 6 atomes H, 1 atome O" },
    { n: "acide éthanoïque", br: [["C", 2], ["H", 4], ["O", 2]], a: [["C", 400, 340], ["C", 550, 340], ["O", 700, 340], ["O", 550, 200], ["H", 290, 340], ["H", 400, 230], ["H", 400, 450], ["H", 800, 340]], b: [[0, 1, 1], [1, 2, 1], [1, 3, 2], [0, 4, 1], [0, 5, 1], [0, 6, 1], [2, 7, 1]], semi: ["CH", 3, "C", "", "OH", ""], up: 1, c: "2 atomes C, 4 atomes H, 2 atomes O" }
  ];
  let k = 0;
  function draw() {
    const m = M[k];
    let s = c15t(550, 70, "modèle moléculaire", { size: 34, anchor: "middle" });
    m.b.forEach((b) => { s += c15bond(m.a[b[0]].slice(1), m.a[b[1]].slice(1), b[2], CH15.chalk, 9, 20); });
    m.a.forEach((a) => { s += c15atom(a[0], a[1], a[2], 1.15); });
    [["C", "carbone"], ["H", "hydrogène"], ["O", "oxygène"]].forEach((q, i) => { s += c15atom(q[0], 280 + i * 230, 550, 0.6) + c15t(312 + i * 230, 560, q[1], { size: 30 }); });
    s += c15panel() + c15t(1165, 80, "Formule brute", { size: 34 }) + c15t(1445, 158, m.br.map((p) => p[1] === "" ? p[0] : c15s(p[0], p[1], 66)).join(""), { size: 66, fill: CH15.y, anchor: "middle" }) + c15t(1445, 212, m.c, { size: 28, anchor: "middle" }) + c15sep(248);
    s += c15t(1165, 304, "Formule semi-développée", { size: 34 });
    const X = [1250, 1445, 1640], Y = 460, T = (x, a, b, col) => c15t(x, Y + 20, b === "" ? a : c15s(a, b, 58), { size: 58, fill: col || CH15.chalk, anchor: "middle" });
    const w = (i) => [m.semi[i * 2] === "CH" ? 52 : m.semi[i * 2] === "OH" ? 44 : 26][0];
    s += T(X[0], m.semi[0], m.semi[1]) + T(X[1], m.semi[2], m.semi[3], m.up > 0 ? CH15.c : null) + T(X[2], m.semi[4], m.semi[5], m.semi[4] === "OH" ? CH15.c : null);
    s += c15line(X[0] + w(0) + 12, Y, X[1] - w(1) - 10, Y, CH15.chalk, 5) + c15line(X[1] + w(1) + 10, Y, X[2] - w(2) - 10, Y, CH15.chalk, 5);
    if (m.up > 0) s += c15bond([X[1], Y - 32], [X[1], Y - 74], 2, CH15.c, 5, 14) + c15t(X[1], Y - 86, "O", { size: 58, fill: CH15.c, anchor: "middle" });
    s += c15t(1445, 552, "les liaisons avec H ne sont pas dessinées", { size: 28, anchor: "middle" });
    svg.innerHTML = s;
    if (readout) readout.innerHTML = c15readout("Une même molécule : " + (/^[aeé]/.test(m.n) ? "l'" : "la ") + m.n, "La formule brute compte les atomes. La formule semi-développée montre en plus comment ils sont liés : elle permet de repérer les groupes d'atomes.");
  }
  c15modes(cfg.modeIds, (i) => { k = i; draw(); });
  draw();
}

/* ------------------------------------------------------------------ */
/* 1b. Quatre groupes caractéristiques, quatre familles                 */
/* ------------------------------------------------------------------ */
function initCh15Groups(cfg) {
  const svg = c15$(cfg.svgId), readout = c15$(cfg.readoutId);
  if (!svg) return;
  const G = [
    { f: "alcool", g: "hydroxyle", col: CH15.t, ex: "éthanol", exf: "CH₃–CH₂–OH", t: "Le groupe hydroxyle –OH est lié à un atome de carbone de la chaîne." },
    { f: "aldéhyde", g: "carbonyle", col: CH15.c, ex: "éthanal", exf: "CH₃–CHO", t: "Le groupe carbonyle C=O est en bout de chaîne : le carbone porte aussi un atome H." },
    { f: "cétone", g: "carbonyle", col: CH15.y, ex: "propanone", exf: "CH₃–CO–CH₃", t: "Le groupe carbonyle C=O est à l'intérieur de la chaîne : le carbone est lié à deux autres atomes C." },
    { f: "acide carboxylique", g: "carboxyle", col: "#b79be0", ex: "acide éthanoïque", exf: "CH₃–COOH", t: "Sur le même carbone, on trouve C=O et O–H : c'est le groupe carboxyle –COOH." }
  ];
  let k = 0;
  function draw() {
    const g = G[k], Y = 370, S = 96, T = (x, y, t, on) => c15t(x, y + 34, t, { size: S, fill: on ? g.col : CH15.chalk, anchor: "middle" });
    let s = "";
    const box = (x, y, w, h) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="24" fill="rgba(242,237,225,0.05)" stroke="' + g.col + '" stroke-width="4" stroke-dasharray="14 12"/>';
    if (k === 0) s += box(510, 280, 290, 180) + T(330, Y, "R") + c15line(385, Y, 535, Y, CH15.chalk, 9) + T(600, Y, "O", 1) + c15line(652, Y, 690, Y, g.col, 9) + T(738, Y, "H", 1);
    else {
      const X = k === 2 ? 555 : 480, end = k === 3 ? 860 : 740;
      s += box(X - 75, 90, k === 2 ? 150 : k === 3 ? 440 : 330, 370);
      s += T(X - 230, Y, "R") + c15line(X - 180, Y, X - 48, Y, CH15.chalk, 9) + T(X, Y, "C", 1) + c15bond([X, Y - 48], [X, Y - 128], 2, g.col, 9, 24) + T(X, 185, "O", 1);
      if (k === 2) s += c15line(X + 48, Y, X + 180, Y, CH15.chalk, 9) + T(X + 236, Y, "R'");
      else if (k === 1) s += c15line(X + 48, Y, X + 150, Y, g.col, 9) + T(X + 200, Y, "H", 1);
      else s += c15line(X + 48, Y, X + 140, Y, g.col, 9) + T(X + 192, Y, "O", 1) + c15line(X + 244, Y, X + 272, Y, g.col, 9) + T(X + 320, Y, "H", 1);
    }
    s += c15t(550, 560, "R : groupe hydrocarboné (atomes C et H)", { size: 32, anchor: "middle" });
    s += c15panel() + c15t(1165, 82, "Groupe caractéristique", { size: 32 }) + c15t(1165, 148, g.g, { size: 60, fill: g.col }) + c15sep(190) + c15t(1165, 246, "Famille", { size: 32 }) + c15t(1165, 312, g.f, { size: k === 3 ? 54 : 60, fill: g.col }) + c15sep(354) + c15t(1165, 410, "Exemple : " + g.ex, { size: 34 }) + c15t(1445, 498, g.exf, { size: 54, fill: CH15.chalk, anchor: "middle" });
    svg.innerHTML = s;
    if (readout) readout.innerHTML = c15readout("Groupe " + g.g + " : famille des " + (k === 3 ? "acides carboxyliques" : g.f + "s"), g.t, g.col);
  }
  c15modes(cfg.modeIds, (i) => { k = i; draw(); });
  draw();
}

/* ------------------------------------------------------------------ */
/* 2. Construire un nom : préfixe, racine, suffixe                      */
/* ------------------------------------------------------------------ */
function c15name(f, n, p, b) {
  const R = ["", "méthan", "éthan", "propan", "butan", "pentan", "hexan"][n];
  const suf = f === 0 ? "e" : f === 1 ? (n <= 2 ? "ol" : "-" + p + "-ol") : f === 2 ? "al" : f === 3 ? "-" + p + "-one" : "oïque";
  return { acid: f === 4 ? "acide " : "", pre: b ? b + "-méthyl" : "", rac: R, suf: suf };
}
function initCh15Name(cfg) {
  const svg = c15$(cfg.svgId), readout = c15$(cfg.readoutId);
  if (!svg) return;
  const FAM = ["alcane", "alcool", "aldéhyde", "cétone", "acide carboxylique"], V = { N: 4, P: 2, B: 0 }, LIM = { N: [1, 6, 1], P: [1, 1, 1], B: [0, 0, 1] };
  let f = 1;
  const okB = (b) => b >= 2 && b <= V.N - 1 && !(f === 3 && b === V.P) && !(f === 0 && b > Math.ceil(V.N / 2)) && !((f === 1 || f === 3) && 2 * V.P === V.N + 1 && b > V.P);
  function fix() {
    LIM.N[0] = f === 3 ? 3 : 1;
    V.N = Math.max(LIM.N[0], V.N);
    const mid = Math.ceil(V.N / 2);
    LIM.P[0] = f === 3 ? 2 : 1; LIM.P[1] = f === 1 ? mid : f === 3 ? Math.max(2, mid) : 1;
    V.P = Math.max(LIM.P[0], Math.min(LIM.P[1], V.P));
    if (V.B && !okB(V.B)) V.B = 0;
  }
  const el = (k, i) => c15$(cfg.steppers[k][i]);
  function next(k, dir) {
    if (k !== "B") return Math.max(LIM[k][0], Math.min(LIM[k][1], V[k] + dir));
    let b = V.B;
    for (let i = 0; i < 8; i++) { b += dir; if (b < 0 || b > 6) return V.B; if (b === 0 || okB(b)) return b; }
    return V.B;
  }
  function show() {
    ["N", "P", "B"].forEach((k) => {
      el(k, 2).textContent = k === "B" ? (V.B ? "en " + V.B : "aucun") : k === "P" && (f === 0 || f === 2 || f === 4) ? "–" : V[k];
      el(k, 0).disabled = next(k, -1) === V[k]; el(k, 1).disabled = next(k, 1) === V[k];
    });
  }
  ["N", "P", "B"].forEach((k) => [-1, 1].forEach((d, i) => c15btn(cfg.steppers[k][i], () => { V[k] = next(k, d); fix(); show(); draw(); })));
  function draw() {
    const rev = f === 2 || f === 4, n = V.N, st = Math.min(190, 860 / Math.max(1, n - 1 + (f === 4 ? 0.8 : 0))), W = st * (n - 1 + (f === 4 ? 0.8 : 0)), x0 = 555 - W / 2, Y = 330, X = (i) => x0 + (rev ? n - i : i - 1) * st, sz = n > 5 ? 46 : 54;
    const fc = f === 0 ? 0 : rev ? 1 : V.P;
    let s = "";
    for (let i = 1; i <= n; i++) {
      const on = i === fc, bonds = (i > 1 ? 1 : 0) + (i < n ? 1 : 0) + (i === V.B ? 1 : 0) + (on ? (f === 1 ? 1 : f === 4 ? 3 : 2) : 0), h = 4 - bonds;
      const lab = h === 0 ? "C" : h === 1 ? "CH" : c15s("CH", h, sz), hw = (h === 0 ? 0.32 : h === 1 ? 0.62 : 0.8) * sz;
      s += c15t(X(i), Y + 18, lab, { size: sz, fill: on ? CH15.y : CH15.chalk, anchor: "middle" });
      if (i < n) { const a = Math.min(X(i), X(i + 1)), z = Math.max(X(i), X(i + 1)); s += c15line(a + 0.84 * sz, Y, z - 0.84 * sz, Y, CH15.chalk, 5); }
      if (on && f === 1) s += c15line(X(i), Y - 42, X(i), Y - 92, CH15.y, 6) + c15t(X(i), Y - 106, "OH", { size: sz, fill: CH15.y, anchor: "middle" });
      if (on && f > 1) s += c15bond([X(i), Y - 42], [X(i), Y - 92], 2, CH15.y, 5, 15) + c15t(X(i), Y - 106, "O", { size: sz, fill: CH15.y, anchor: "middle" });
      if (on && f === 4) s += c15line(X(i) + 0.4 * sz, Y, X(i) + st * 0.8 - 0.75 * sz, Y, CH15.y, 5) + c15t(X(i) + st * 0.8, Y + 18, "OH", { size: sz, fill: CH15.y, anchor: "middle" });
      if (i === V.B) s += c15line(X(i), Y + 34, X(i), Y + 82, CH15.c, 6) + c15t(X(i), Y + 130, c15s("CH", 3, sz), { size: sz, fill: CH15.c, anchor: "middle" });
      s += '<circle cx="' + c15f(X(i)) + '" cy="510" r="24" fill="' + (on ? CH15.y : "rgba(242,237,225,0.14)") + '"/>' + c15t(X(i), 521, i, { size: 30, fill: on ? "#16261f" : CH15.chalk, anchor: "middle" });
    }
    s += c15t(555, 578, f === 0 ? "numéros des carbones" : "numérotation : le carbone fonctionnel a le plus petit numéro possible", { size: 28, anchor: "middle" });
    const N = c15name(f, n, V.P, V.B);
    s += c15panel() + c15t(1165, 76, "Nom de la molécule", { size: 32 });
    const full = N.acid + N.pre + N.rac + N.suf, z = Math.min(66, 1000 / full.length);
    s += '<text x="1445" y="168" font-size="' + c15f(z) + '" font-family="' + CH15.fh + '" text-anchor="middle" fill="' + CH15.chalk + '"><tspan fill="' + CH15.y + '">' + N.acid + '</tspan><tspan fill="' + CH15.c + '">' + N.pre + "</tspan><tspan>" + N.rac + '</tspan><tspan fill="' + CH15.y + '">' + N.suf + "</tspan></text>" + c15sep(212);
    [["préfixe", N.pre || "aucun", "groupe alkyle et sa position", CH15.c], ["racine", N.rac, n + (n > 1 ? " atomes" : " atome") + " C dans la chaîne principale", CH15.chalk], ["suffixe", N.acid + (N.acid ? "…" : "") + N.suf, "famille : " + FAM[f], CH15.y]].forEach((r, i) => { const y = 276 + i * 108; s += c15t(1165, y, r[0], { size: 34, fill: r[3] }) + c15t(1725, y, r[1], { size: 40, fill: r[3], anchor: "end" }) + c15t(1165, y + 42, r[2], { size: 28 }); });
    svg.innerHTML = s;
    if (readout) readout.innerHTML = c15readout(full.charAt(0).toUpperCase() + full.slice(1), "On repère la famille (suffixe), on compte les carbones de la chaîne la plus longue qui porte le groupe caractéristique (racine), puis on ajoute les ramifications (préfixe).");
  }
  c15modes(cfg.modeIds, (i) => { f = i; fix(); show(); draw(); });
  /* départ : alcool */
  cfg.modeIds.forEach((id, i) => c15setBtn(c15$(id), i === 1));
  fix(); show(); draw();
}

/* ------------------------------------------------------------------ */
/* 3. Lire un spectre infrarouge                                       */
/* ------------------------------------------------------------------ */
function initCh15IR(cfg) {
  const svg = c15$(cfg.svgId), readout = c15$(cfg.readoutId);
  if (!svg) return;
  const OH = { s: 3330, w: 150, d: 62, a: 3200, b: 3400, l: "O–H", n: "forte et large", col: CH15.t }, OA = { s: 2950, w: 260, d: 58, a: 2600, b: 3200, l: "O–H", n: "forte et très large", col: CH15.t }, CO = { s: 1715, w: 26, d: 76, a: 1650, b: 1760, l: "C=O", n: "forte et fine", col: CH15.c };
  const S = [{ f: "un alcool", b: [OH], fin: [[1050, 40, 60], [1380, 30, 28], [880, 25, 20]], ch: 48 }, { f: "une cétone", b: [CO], fin: [[1360, 28, 45], [1220, 28, 50], [900, 25, 15]], ch: 24 }, { f: "un acide carboxylique", b: [OA, CO], fin: [[1410, 35, 40], [1290, 38, 55], [930, 40, 35]], ch: 12 }];
  let k = 0, on = false;
  const X = (v) => 110 + (4000 - v) / 3500 * 950, Y = (t) => 60 + (100 - t) * 4.4;
  const rb = c15btn(cfg.revealId, () => { on = !on; draw(); });
  function draw() {
    const q = S[k];
    let s = c15arrow(110, Y(0), 110, 34, CH15.chalk, 3, 16) + c15arrow(110, Y(0), 1090, Y(0), CH15.chalk, 3, 16) + c15t(130, 44, "T (%)", { size: 30 });
    [0, 50, 100].forEach((t) => { s += c15line(102, Y(t), 118, Y(t), CH15.chalk, 3) + c15t(94, Y(t) + 10, t, { size: 26, anchor: "end" }); });
    [4000, 3500, 3000, 2500, 2000, 1500, 1000, 500].forEach((v) => { s += c15line(X(v), Y(0) - 6, X(v), Y(0) + 8, CH15.chalk, 3) + c15t(X(v), Y(0) + 38, c15nb(v), { size: 26, anchor: "middle" }); });
    s += c15t(1080, Y(0) + 78, "nombre d'ondes σ (cm⁻¹)", { size: 28, anchor: "end" });
    if (on) q.b.forEach((b) => { s += '<rect x="' + c15f(X(b.b)) + '" y="' + Y(100) + '" width="' + c15f(X(b.a) - X(b.b)) + '" height="440" fill="' + b.col + '" opacity="0.18"/>'; });
    let d = "";
    for (let v = 4000; v >= 500; v -= 5) {
      let t = 95;
      const g = (c, w, h) => { t -= h * Math.exp(-Math.pow((v - c) / w, 2)); };
      q.b.forEach((b) => g(b.s, b.w, b.d)); g(2960, 32, q.ch); g(2880, 28, q.ch * 0.6); q.fin.forEach((z) => g(z[0], z[1], z[2]));
      d += (d ? " L" : "M") + c15f(X(v)) + " " + c15f(Y(Math.max(5, t)));
    }
    s += '<path d="' + d + '" fill="none" stroke="' + CH15.chalk + '" stroke-width="4.5" stroke-linejoin="round"/>';
    if (on) q.b.forEach((b) => { s += c15t(X((b.a + b.b) / 2), 44, b.l, { size: 40, fill: b.col, anchor: "middle" }); });
    s += c15panel();
    if (!on) s += c15t(1445, 240, "Quelles bandes", { size: 46, fill: CH15.y, anchor: "middle" }) + c15t(1445, 300, "reconnais-tu ?", { size: 46, fill: CH15.y, anchor: "middle" }) + c15t(1445, 380, "Cherche au-dessus", { size: 32, anchor: "middle" }) + c15t(1445, 422, "de 1 500 cm⁻¹.", { size: 32, anchor: "middle" });
    else {
      s += c15t(1165, 80, "Bandes caractéristiques", { size: 36, fill: CH15.y }) + c15sep(110);
      q.b.forEach((b, i) => { const y = 170 + i * 150; s += c15t(1165, y, "liaison " + b.l, { size: 42, fill: b.col }) + c15t(1165, y + 46, c15nb(b.a) + " à " + c15nb(b.b) + " cm⁻¹", { size: 34, fill: CH15.chalk }) + c15t(1165, y + 88, b.n, { size: 30 }); });
      s += c15sep(470) + c15t(1445, 540, "→ " + q.f, { size: q.f.length > 12 ? 42 : 48, fill: CH15.t, anchor: "middle" });
    }
    svg.innerHTML = s;
    if (rb) { rb.textContent = on ? "Cacher les bandes" : "Identifier les bandes"; c15setBtn(rb, on); }
    if (!readout) return;
    readout.innerHTML = on ? c15readout("C'est le spectre d'" + q.f.replace(/^une? /, (m) => m), ["Une seule bande caractéristique : celle de la liaison O–H du groupe hydroxyle.", "Une seule bande caractéristique : celle de la liaison C=O du groupe carbonyle. Il n'y a pas de bande O–H.", "Deux bandes caractéristiques : O–H, très large, et C=O, fine. Elles signent le groupe carboxyle."][k] + " Les pics fins vers 2 900 cm⁻¹ viennent des liaisons C–H.") : c15readout("Spectre " + (k + 1), "Plus la transmittance T est faible, plus le rayonnement est absorbé : les bandes d'absorption pointent vers le bas.");
  }
  c15modes(cfg.modeIds, (i) => { k = i; on = false; draw(); });
  draw();
}
