/* ============================================================
   Classement du jeu de Noël 2nde (revisions-noel-2nde.html).
   Les prénoms et les flocons sont dans le Google Sheet de
   M. Troiville, via le script outils/noel-google-sheet.gs.

   >>> À configurer une seule fois : le lien de l'application Web.
   Tant qu'il est vide, le jeu marche comme avant, sans classement.
   Aperçu avec des prénoms inventés : ajouter ?demo à l'adresse.
   ============================================================ */
const NOEL_URL = "https://script.google.com/macros/s/AKfycbwwb_8l0LwxOMm94zR-swHkuB4w5Gq3lUi3jcKeTDcGzk032DT3bSlbzwh7tGpqe56A/exec";

function initClassementNoel() {
  // S, NODES, BANK, PROF, save, renderMap, toast, totalStars viennent de la page du jeu
  const demo = new URLSearchParams(location.search).has("demo");
  if (PROF || !(NOEL_URL || demo)) return;
  const CLE = demo ? "noel2nde-eleve-demo" : "noel2nde-eleve";
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = x => Math.max(0, Math.floor(Number(x)) || 0);
  let eleves = [], moi = null, minuterie = null, aEnvoyer = false, enCours = false, derniere = "";
  try { moi = JSON.parse(localStorage.getItem(CLE)); } catch (e) { /* stockage bloqué */ }
  function retenir(m) { moi = m; derniere = ""; try { m ? localStorage.setItem(CLE, JSON.stringify(m)) : localStorage.removeItem(CLE); } catch (e) { /* idem */ } }
  const estMoi = e => !!moi && e.c === moi.c && e.n === moi.n;

  /* ----- Échanges avec le tableau ----- */
  const fauxTableau = [["2nde A", "Anouk P.", 475, 11], ["2nde A", "Basile R.", 950, 21], ["2nde A", "Célia M.", 0, 0], ["2nde B", "Dorian V.", 380, 8], ["2nde B", "Elsa T.", 855, 18], ["2nde B", "Félix G.", 0, 0]].map(r => ({ c: r[0], n: r[1], x: r[2], e: r[3] }));
  async function lire(param) {
    if (demo) return param ? { partie: "" } : { eleves: fauxTableau };
    const r = await fetch(NOEL_URL + (param ? "?" + new URLSearchParams(param) : ""));
    return r.json();
  }
  async function ecrire(d) {
    if (demo) { const l = fauxTableau.find(estMoi); if (l && d.x >= l.x) { l.x = d.x; l.e = d.e; } return { eleves: fauxTableau }; }
    const r = await fetch(NOEL_URL, { method: "POST", body: JSON.stringify(d), keepalive: true });
    return r.json();
  }

  /* ----- Top 3 ----- */
  const panneau = document.createElement("aside");
  panneau.className = "podium";
  panneau.setAttribute("aria-label", "Classement");
  document.getElementById("map").before(panneau);
  const voile = document.createElement("div");
  voile.className = "modal choixnom";
  voile.innerHTML = '<div class="mbox" role="dialog" aria-modal="true"></div>';
  document.body.appendChild(voile);
  const boite = voile.firstChild, $ = id => document.getElementById(id);

  function dessiner() {
    const l = eleves.filter(e => e.x > 0).sort((a, b) => b.x - a.x || b.e - a.e), rang = l.findIndex(estMoi);
    let h = "<h2>🏆 Top 3</h2>" + (l.length
      ? "<ol>" + l.slice(0, 3).map((e, i) => '<li class="' + (estMoi(e) ? "moi" : "") + '"><span>' + ["🥇", "🥈", "🥉"][i] + '</span><span class="n">' + esc(e.n) + "<small>" + esc(e.c) + "</small></span><b>" + e.x + " ❄️</b></li>").join("") + "</ol>"
      : "<p>Personne n'a encore de flocons. La première place est à prendre !</p>");
    if (moi) h += '<p class="toi">' + (rang < 0 ? esc(moi.n) + " : gagne des flocons pour entrer au classement" : rang < 3 ? "Tu es sur le podium, " + esc(moi.n) + " !" : esc(moi.n) + " : " + (rang + 1) + "e, à " + (l[2].x - l[rang].x) + " ❄️ du podium") + '</p><button class="lien" id="pChoix">Ce n\'est pas moi</button>';
    else h += '<button class="btn small" id="pChoix">Choisir mon nom</button>';
    panneau.innerHTML = h;
    $("pChoix").onclick = () => choisir();
  }

  /* ----- Envoi des scores ----- */
  async function actualiser() {
    try { eleves = (await lire()).eleves || eleves; dessiner(); } catch (e) { /* hors ligne : on garde l'affichage */ }
  }
  async function envoyer() {
    clearTimeout(minuterie); minuterie = null;
    if (!moi || !aEnvoyer || enCours) return;
    aEnvoyer = false; enCours = true;
    let igloos = 0;
    for (let c = 1; c <= 7; c++) if (["1", "2", "3", "y"].every(k => S.done["c" + c + "-" + k] != null)) igloos++;
    const qui = moi;
    try {
      const r = await ecrire({ c: moi.c, n: moi.n, x: S.xp, e: totalStars(), niv: Object.keys(S.done).length, ig: igloos,
        j: Object.values(S.days).filter(j => j.xp > 0).length, partie: JSON.stringify({ done: S.done, xp: S.xp, days: S.days, err: S.err }) });
      if (r.eleves) eleves = r.eleves;
      if (r.inconnu && moi === qui) { retenir(null); dessiner(); choisir(); } // prénom retiré ou corrigé dans le tableau
      else dessiner();
    } catch (e) { aEnvoyer = true; /* réessai plus tard */ }
    enCours = false;
    if (aEnvoyer && !minuterie) minuterie = setTimeout(envoyer, 20000);
  }
  window.noelSync = function () {
    const etat = S.xp + "/" + totalStars() + "/" + Object.keys(S.done).length;
    if (!moi || etat === derniere) return; // appelée à chaque réponse : on n'envoie que si le score change
    derniere = etat; aEnvoyer = true;
    if (!minuterie) minuterie = setTimeout(envoyer, 1500);
  };

  // Garde le meilleur des deux parties (changement d'ordinateur)
  function fusionner(texte) {
    let d; try { d = JSON.parse(texte); } catch (e) { return; }
    if (!d) return;
    Object.keys(d.done || {}).forEach(k => { if (NODES.some(n => n.id === k)) S.done[k] = Math.max(S.done[k] || 0, Math.min(3, num(d.done[k]))); });
    if (num(d.xp) > S.xp) Object.keys(d.err || {}).forEach(k => { if (BANK.some(b => b.id === k)) S.err[k] = num(d.err[k]) || 1; });
    S.xp = Math.max(S.xp, num(d.xp));
    Object.keys(d.days || {}).forEach(j => {
      if (!/^\d{4}-\d\d-\d\d$/.test(j)) return;
      const a = S.days[j] || { xp: 0, lv: 0 }, b = d.days[j] || {};
      S.days[j] = { xp: Math.max(a.xp || 0, num(b.xp)), lv: Math.max(a.lv || 0, num(b.lv)) };
    });
  }

  /* ----- Choix du nom ----- */
  const fermer = () => voile.classList.remove("open");
  function choisir(classe) {
    const classes = [...new Set(eleves.map(e => e.c))].sort();
    if (!classe) {
      boite.innerHTML = '<h2>👋 Qui es-tu ?</h2><p>Tes flocons compteront pour le Top 3. Choisis ta classe :</p><div class="classes">' +
        classes.map((c, i) => '<button class="btn" data-i="' + i + '">' + esc(c) + "</button>").join("") + '</div><div class="mrow"><button class="lien" id="cSans">' + (moi ? "Annuler" : "Jouer sans classement") + "</button></div>";
      boite.querySelectorAll("[data-i]").forEach(b => b.onclick = () => choisir(classes[+b.dataset.i]));
      $("cSans").onclick = fermer;
    } else {
      const l = eleves.filter(e => e.c === classe).sort((a, b) => a.n.localeCompare(b.n, "fr"));
      boite.innerHTML = "<h2>" + esc(classe) + '</h2><p>Clique sur ton prénom :</p><div class="noms">' + l.map((e, i) => '<button class="binbtn" data-i="' + i + '">' + esc(e.n) + "</button>").join("") +
        '</div><div class="mrow"><button class="lien" id="cRet">← Autre classe</button></div>';
      boite.querySelectorAll("[data-i]").forEach(b => b.onclick = () => confirmer(l[+b.dataset.i]));
      $("cRet").onclick = () => choisir();
    }
    voile.classList.add("open");
  }
  function confirmer(e) {
    boite.innerHTML = "<h2>Tu es bien " + esc(e.n) + " ?</h2><p>" + (e.x > 0 ? "Ce prénom a déjà <b>" + e.x + " flocons</b>. Si c'est ta partie, tu vas la retrouver ici. Sinon, reviens en arrière !" : "L'ordinateur s'en souviendra la prochaine fois.") +
      '</p><div class="mrow"><button class="btn ghost" id="cNon">Non, retour</button><button class="btn gold" id="cOui">Oui, c\'est moi</button></div>';
    $("cNon").onclick = () => choisir(e.c);
    $("cOui").onclick = async ev => {
      const b = ev.target; b.disabled = true; b.textContent = "Un instant…";
      try { if (e.x > 0) fusionner((await lire({ classe: e.c, n: e.n })).partie); }
      catch (err) { b.disabled = false; b.textContent = "Oui, c'est moi"; toast("Connexion impossible, réessaie"); return; }
      retenir({ c: e.c, n: e.n });
      if (!S.name) S.name = e.n;
      fermer(); save(); renderMap(); dessiner();
    };
  }

  (async function () {
    await actualiser();
    if (!eleves.length) { panneau.remove(); voile.remove(); window.noelSync = null; return; } // tableau vide ou injoignable : jeu sans classement
    if (moi) window.noelSync(); else choisir();
    setInterval(() => { if (!document.hidden) aEnvoyer ? envoyer() : actualiser(); }, 120000);
    addEventListener("online", envoyer);
    document.addEventListener("visibilitychange", () => { if (document.hidden) envoyer(); });
  })();
}
