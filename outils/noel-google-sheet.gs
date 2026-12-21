/* ============================================================
   Classement du jeu de Noël 2nde — script du Google Sheet.
   À coller dans Extensions > Apps Script (remplacer tout),
   puis exécuter une fois « installer ».

   Tu remplis seulement les colonnes Classe et Prénom.
   Le jeu remplit les autres.
   ============================================================ */
const FEUILLE = "Élèves";
const TITRES = ["Classe", "Prénom", "Flocons", "Étoiles (/87)", "Niveaux (/29)", "Igloos (/7)", "Jours joués", "Dernière partie", "Sauvegarde (ne pas toucher)"];

function installer() { feuille_(); }

function feuille_() {
  const doc = SpreadsheetApp.getActiveSpreadsheet();
  let f = doc.getSheetByName(FEUILLE);
  if (!f) {
    f = doc.insertSheet(FEUILLE, 0);
    f.getRange(1, 1, 1, TITRES.length).setValues([TITRES]).setFontWeight("bold").setBackground("#bfe3f2");
    f.setFrozenRows(1);
    f.getRange("H2:H").setNumberFormat("dd/mm hh:mm");
    f.hideColumns(9);
  }
  return f;
}

function lignes_(f) {
  const n = f.getLastRow() - 1;
  return n > 0 ? f.getRange(2, 1, n, TITRES.length).getValues() : [];
}
function liste_(l) {
  return l.map(r => ({ c: String(r[0]).trim(), n: String(r[1]).trim(), x: Number(r[2]) || 0, e: Number(r[3]) || 0 })).filter(r => r.c && r.n);
}
function trouver_(l, c, n) {
  return l.findIndex(r => String(r[0]).trim() === String(c) && String(r[1]).trim() === String(n));
}
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// Lecture : la liste, ou la partie enregistrée d'un élève (?classe=…&n=prénom ; « c » est réservé par Google)
function doGet(e) {
  const l = lignes_(feuille_()), p = (e && e.parameter) || {};
  if (!p.n) return json_({ eleves: liste_(l) });
  const i = trouver_(l, p.classe, p.n);
  return json_({ partie: i < 0 ? "" : String(l[i][8]) });
}

// Écriture : seulement les scores d'un élève déjà présent dans le tableau
function doPost(e) {
  const verrou = LockService.getScriptLock();
  verrou.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents), f = feuille_(), l = lignes_(f), i = trouver_(l, d.c, d.n);
    if (i < 0) return json_({ inconnu: true, eleves: liste_(l) });
    const nb = (v, max) => Math.min(max, Math.max(0, Math.floor(Number(v)) || 0));
    const x = nb(d.x, 99999);
    if (x >= (Number(l[i][2]) || 0)) { // on garde toujours le meilleur score
      const s = JSON.stringify(JSON.parse(d.partie));
      const r = [x, nb(d.e, 87), nb(d.niv, 29), nb(d.ig, 7), nb(d.j, 99), new Date(), s.charAt(0) === "{" && s.length < 30000 ? s : ""];
      f.getRange(i + 2, 3, 1, r.length).setValues([r]);
      for (let k = 0; k < r.length; k++) l[i][k + 2] = r[k];
      SpreadsheetApp.flush();
    }
    return json_({ eleves: liste_(l) });
  } finally { verrou.releaseLock(); }
}
