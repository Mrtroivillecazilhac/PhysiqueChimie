/* Progressions de M. Troiville. Fichier à modifier au fil de l'année.
   Dépôt public : jamais de sujet, de corrigé ni de nom d'élève ici.

   CHAP : [niveau, numéro, début, fin, état, note]     début = un lundi, fin = un samedi (ou les dates exactes)
   EVEN : [niveau, type, date, titre, état, options]   options : {sem:1} = dans la semaine, jour pas fixé ; {cl:"2C"} ; {note:"…"}
   état : "prevu" (proposition), "cours", "fait"
   type : "tp", "qcm", "eval", "commune", "oral", "autre"
   PLACER : ce dont on ne connaît pas encore la date */
const ANNEE = {nom:"2026-2027", debut:"2026-08-31", fin:"2027-07-02"};

const VACANCES = [
  ["Vacances d'automne","2026-10-18","2026-11-01"],
  ["Vacances de Noël","2026-12-20","2027-01-03"],
  ["Vacances d'hiver","2027-02-21","2027-03-07"],
  ["Vacances de printemps","2027-04-25","2027-05-09"]
];
const FERIES = [
  ["2026-11-06","Marche verte"],["2026-11-18","Fête de l'Indépendance"],
  ["2027-01-11","Manifeste de l'Indépendance"],["2027-01-14","Nouvel An amazigh"],
  ["2027-03-10","Aïd al-Fitr",1],["2027-03-11","Aïd al-Fitr",1],
  ["2027-05-17","Aïd al-Adha",1],["2027-05-18","Aïd al-Adha",1]
];

const TITRES = {
  "4eme":{1:["C","Constitution de la matière"],2:["C","Transformations chimiques"],3:["C","Organisation de la matière dans l'Univers"],4:["P","Les mouvements"],5:["P","Les interactions"],6:["P","L'énergie"],7:["P","Circuit électrique"],8:["P","Signaux lumineux et sonores"]},
  "2nde":{1:["M","La précision en physique-chimie"],2:["C","Corps purs et mélanges"],3:["C","Solutions aqueuses"],4:["P","Description des mouvements"],5:["P","Modéliser une action mécanique"],6:["P","Principe d'inertie"],7:["C","De l'atome à l'élément chimique"],8:["C","Vers des entités plus stables"],9:["P","Émission et perception d'un son"],10:["P","Spectres d'émission"],11:["C","La quantité de matière"],12:["C","La transformation chimique"],13:["C","Transformation physique"],14:["P","Réfraction et réflexion"],15:["P","Lentilles minces convergentes"],16:["C","Transformation nucléaire"],17:["P","Lois de l'électricité"]},
  "1ere":{1:["C","Composition d'un système chimique"],2:["C","Spectrophotométrie UV-visible"],3:["C","Oxydo-réduction"],4:["C","Tableau d'avancement"],5:["C","Titrages colorimétriques"],6:["P","Ondes mécaniques"],7:["P","Lentilles minces convergentes"],8:["P","Couleurs"],9:["C","Structure et polarité"],10:["C","Cohésion de la matière"],11:["P","Forces et champs"],12:["P","Fluide au repos"],13:["P","Mouvements d'un système"],14:["P","Étude énergétique"],15:["C","Structure des entités organiques"],16:["C","Synthèse chimique"],17:["C","Combustion"],18:["P","Énergie des systèmes électriques"],19:["P","Lumière : ondes et particules"]},
  "term":{0:["M","Une brève histoire de l'électricité"],1:["P","Deux siècles d'énergie électrique"],"2A":["P","Produire et acheminer l'électricité"],"2B":["P","Stocker et optimiser l'énergie"],3:["M","L'intelligence artificielle"]}
};

const CHAP = [
  ["4eme",4,"2027-01-04","2027-01-23","prevu"],
  ["4eme",5,"2027-01-25","2027-02-20","prevu"],
  ["4eme",6,"2027-03-08","2027-04-03","prevu"],
  ["4eme",7,"2027-04-05","2027-05-15","prevu"],
  ["4eme",8,"2027-05-17","2027-06-12","prevu"],

  ["2nde",8,"2027-01-04","2027-01-16","prevu"],
  ["2nde",9,"2027-01-18","2027-01-30","prevu"],
  ["2nde",10,"2027-02-01","2027-02-13","prevu"],
  ["2nde",11,"2027-02-15","2027-03-13","prevu"],
  ["2nde",12,"2027-03-15","2027-03-27","prevu"],
  ["2nde",13,"2027-03-29","2027-04-10","prevu"],
  ["2nde",14,"2027-04-12","2027-04-24","prevu"],
  ["2nde",15,"2027-05-10","2027-05-22","prevu"],
  ["2nde",16,"2027-05-24","2027-06-05","prevu"],
  ["2nde",17,"2027-06-07","2027-06-19","prevu"],

  ["1ere",9,"2027-01-04","2027-01-16","prevu"],
  ["1ere",10,"2027-01-18","2027-01-30","prevu"],
  ["1ere",11,"2027-02-01","2027-02-13","prevu"],
  ["1ere",12,"2027-02-15","2027-03-13","prevu"],
  ["1ere",13,"2027-03-15","2027-03-27","prevu"],
  ["1ere",14,"2027-03-29","2027-04-17","prevu"],
  ["1ere",15,"2027-04-19","2027-05-15","prevu"],
  ["1ere",16,"2027-05-17","2027-05-29","prevu"],
  ["1ere",17,"2027-05-31","2027-06-05","prevu"],
  ["1ere",18,"2027-06-07","2027-06-12","prevu"],
  ["1ere",19,"2027-06-14","2027-06-26","prevu"],

  ["term","2B","2027-01-04","2027-01-30","prevu"],
  ["term",3,"2027-02-01","2027-04-24","prevu"]
];

const S = {sem:1};
const EVEN = [
  ["4eme","eval","2027-01-18","Chapitre 4","prevu",S],
  ["4eme","eval","2027-02-15","Chapitre 5","prevu",S],
  ["4eme","eval","2027-03-29","Chapitre 6","prevu",S],
  ["4eme","eval","2027-05-10","Chapitre 7","prevu",S],
  ["4eme","eval","2027-06-07","Chapitre 8","prevu",S],

  ["2nde","qcm","2027-01-11","Chapitre 8","prevu",S],
  ["2nde","eval","2027-01-18","Chapitres 7 et 8","prevu",S],
  ["2nde","tp","2027-01-25","Le synthétiseur sans écran","prevu",S],
  ["2nde","qcm","2027-01-25","Chapitre 9","prevu",S],
  ["2nde","tp","2027-02-08","Analyser une lumière","prevu",S],
  ["2nde","qcm","2027-02-08","Chapitre 10","prevu",S],
  ["2nde","eval","2027-02-15","Chapitres 9 et 10","prevu",S],
  ["2nde","tp","2027-03-08","Le bocal de pois chiches","prevu",S],
  ["2nde","qcm","2027-03-08","Chapitre 11","prevu",S],
  ["2nde","tp","2027-03-22","La poche de froid","prevu",S],
  ["2nde","qcm","2027-03-22","Chapitre 12","prevu",S],
  ["2nde","tp","2027-04-05","Glaçons et bar à jus","prevu",S],
  ["2nde","qcm","2027-04-05","Chapitre 13","prevu",S],
  ["2nde","eval","2027-04-12","Chapitres 11 à 13","prevu",S],
  ["2nde","tp","2027-04-19","Le minigolf de lumière","prevu",S],
  ["2nde","qcm","2027-04-19","Chapitre 14","prevu",S],
  ["2nde","tp","2027-05-17","L'œil du robot jardinier","prevu",S],
  ["2nde","qcm","2027-05-17","Chapitre 15","prevu",S],
  ["2nde","eval","2027-05-24","Chapitres 14 et 15","prevu",S],
  ["2nde","tp","2027-05-31","Le phare du bout du monde","prevu",S],
  ["2nde","qcm","2027-05-31","Chapitre 16","prevu",S],
  ["2nde","tp","2027-06-14","La manette en papier","prevu",S],
  ["2nde","qcm","2027-06-14","Chapitre 17","prevu",S],
  ["2nde","eval","2027-06-21","Chapitres 16 et 17","prevu",S],

  ["1ere","eval","2027-01-11","Chapitres 6 à 8","prevu",S],
  ["1ere","tp","2027-02-08","Le sixième sens du poisson-éléphant","prevu",S],
  ["1ere","eval","2027-02-15","Chapitres 9 à 11","prevu",S],
  ["1ere","tp","2027-03-08","La saumure est-elle prête ?","prevu",S],
  ["1ere","tp","2027-03-22","Le rebond à la loupe (Regressi)","prevu",S],
  ["1ere","tp","2027-04-12","Le pendule du musée","prevu",S],
  ["1ere","eval","2027-04-19","Chapitres 12 à 14","prevu",S],
  ["1ere","tp","2027-05-10","Trois flacons sans étiquette","prevu",S],
  ["1ere","eval","2027-06-07","Chapitres 15 à 17","prevu",S],

  ["term","oral","2027-01-18","Débat sur le stockage","prevu",S],
  ["term","eval","2027-01-25","Chapitre 2B","prevu",S],
  ["term","oral","2027-04-12","Intelligence artificielle","prevu",S],
  ["term","eval","2027-04-19","Intelligence artificielle","prevu",S]
];

/* [niveau, texte] : disparaît quand la date est connue et l'élément passé dans CHAP ou EVEN */
const PLACER = [
  ["tous","Épreuve commune de janvier : niveaux, date, durée et chapitres"],
  ["4eme","Chapitres 1 à 3 et l'évaluation sur la solubilité"],
  ["2nde","Chapitres 1 à 7"],["2nde","Évaluations ch. 1 à 3 et ch. 4 à 6"],
  ["2nde","TP : sulfate de cuivre (ch. 3), pointage vidéo (ch. 4), forces (ch. 5), chute libre (ch. 6)"],
  ["1ere","Chapitres 1 à 8"],["1ere","Évaluations ch. 1 à 3 et ch. 4 et 5"],
  ["1ere","TP : titrage de l'eau oxygénée, relation de conjugaison"],
  ["term","Chapitres 0, 1 et 2A"],["term","Débat sur le mix électrique et l'évaluation écrite du 2A"]
];
