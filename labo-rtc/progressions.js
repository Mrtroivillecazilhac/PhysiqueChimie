/* Progressions de M. Troiville. Fichier à modifier au fil de l'année.
   Dépôt public : jamais de sujet, de corrigé ni de nom d'élève ici.

   CHAP : [niveau, numéro, début, fin, état, note]     début = un lundi, fin = un samedi (ou les dates exactes)
   EVEN : [niveau, type, date, titre, état, options]   options : {sem:1} = dans la semaine, jour pas fixé ; {cl:"2C"} ; {note:"…"}
   état : "prevu" (proposition), "cours", "fait"
   type : "tp", "qcm", "eval", "commune", "oral", "autre"
   PLACER : ce dont on ne connaît pas encore la date */
const ANNEE = {nom:"2026-2027", debut:"2026-08-31", fin:"2027-06-04"};

/* À changer à chaque mise à jour : efface chez Robin les changements qu'il a déjà transmis à Claude */
const MAJ = "2026-12-29-b";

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

/* Heures de cours par élève et par semaine, d'après Pronote (export du 29/12/2026), une valeur par classe : 4B et 4F, 2C et 2D, 1ère, TA TB TC */
const HEURES = {
  "4eme":{"2026-08-31":[1.0,0],"2026-09-07":[1.0,1.0],"2026-09-14":[2.0,2.0],"2026-09-21":[1.0,1.0],"2026-09-28":[2.0,2.0],"2026-10-05":[1.0,1.0],"2026-10-12":[2.0,2.0],"2026-11-02":[1.0,1.0],"2026-11-09":[2.0,2.0],"2026-11-16":[1.0,0.5],"2026-11-23":[2.0,2.0],"2026-11-30":[1.5,1.5],"2026-12-07":[2.0,2.0],"2026-12-14":[1.0,1.0],"2027-01-04":[2.0,2.0],"2027-01-11":[0,0.5],"2027-01-18":[2.0,2.0],"2027-01-25":[1.0,1.0],"2027-02-01":[2.0,2.0],"2027-02-08":[1.0,1.0],"2027-02-15":[2.0,2.0],"2027-03-08":[1.0,0.5],"2027-03-15":[2.0,2.0],"2027-03-22":[1.0,1.0],"2027-03-29":[2.0,2.0],"2027-04-05":[1.0,1.0],"2027-04-12":[2.0,2.0],"2027-04-19":[1.0,1.0],"2027-05-10":[2.0,2.0],"2027-05-17":[0,0.5],"2027-05-24":[2.0,2.0],"2027-05-31":[1.0,1.0],"2027-06-07":[2.0,2.0],"2027-06-14":[1.0,1.0],"2027-06-21":[2.0,2.0],"2027-06-28":[1.0,1.0]},
  "2nde":{"2026-08-31":[1.0,0],"2026-09-07":[2.5,3.5],"2026-09-14":[3.5,2.5],"2026-09-21":[2.5,3.5],"2026-09-28":[3.5,2.5],"2026-10-05":[2.5,3.5],"2026-10-12":[3.5,2.5],"2026-11-02":[3.5,3.5],"2026-11-09":[3.5,2.5],"2026-11-16":[1.5,1.0],"2026-11-23":[3.5,2.5],"2026-11-30":[2.5,3.5],"2026-12-07":[4.0,3.0],"2026-12-14":[2.0,3.0],"2027-01-04":[3.5,2.5],"2027-01-11":[2.5,2.5],"2027-01-18":[3.5,2.5],"2027-01-25":[0,0],"2027-02-01":[3.5,2.5],"2027-02-08":[2.5,3.5],"2027-02-15":[3.5,2.5],"2027-03-08":[1.5,1.0],"2027-03-15":[3.5,2.5],"2027-03-22":[2.5,3.5],"2027-03-29":[3.5,2.5],"2027-04-05":[2.5,3.5],"2027-04-12":[3.5,2.5],"2027-04-19":[2.5,3.5],"2027-05-10":[3.5,2.5],"2027-05-17":[1.0,2.5],"2027-05-24":[3.5,2.5],"2027-05-31":[2.5,3.5],"2027-06-07":[3.5,2.5],"2027-06-14":[2.5,3.5],"2027-06-21":[3.5,2.5],"2027-06-28":[2.5,3.5]},
  "1ere":{"2026-08-31":[2.0],"2026-09-07":[4.0],"2026-09-14":[4.0],"2026-09-21":[4.0],"2026-09-28":[4.0],"2026-10-05":[4.0],"2026-10-12":[4.0],"2026-11-02":[4.0],"2026-11-09":[4.0],"2026-11-16":[4.0],"2026-11-23":[2.5],"2026-11-30":[4.0],"2026-12-07":[4.0],"2026-12-14":[2.0],"2027-01-04":[4.0],"2027-01-11":[2.0],"2027-01-18":[4.0],"2027-01-25":[4.0],"2027-02-01":[4.0],"2027-02-08":[4.0],"2027-02-15":[4.0],"2027-03-08":[2.0],"2027-03-15":[4.0],"2027-03-22":[4.0],"2027-03-29":[4.0],"2027-04-05":[4.0],"2027-04-12":[4.0],"2027-04-19":[4.0],"2027-05-10":[4.0],"2027-05-17":[2.0],"2027-05-24":[4.0],"2027-05-31":[4.0],"2027-06-07":[4.0],"2027-06-14":[4.0],"2027-06-21":[4.0],"2027-06-28":[4.0]},
  "term":{"2026-08-31":[0,0,0],"2026-09-07":[1.0,1.0,1.0],"2026-09-14":[1.0,1.0,1.0],"2026-09-21":[1.0,1.0,1.0],"2026-09-28":[1.0,1.0,1.0],"2026-10-05":[1.0,1.0,1.0],"2026-10-12":[1.0,1.0,1.0],"2026-11-02":[1.0,1.0,1.0],"2026-11-09":[1.0,1.0,1.0],"2026-11-16":[1.0,1.0,0],"2026-11-23":[1.0,1.0,1.0],"2026-11-30":[1.0,1.0,1.0],"2026-12-07":[1.0,1.0,1.0],"2026-12-14":[1.0,1.0,1.0],"2027-01-04":[1.0,1.0,1.0],"2027-01-11":[0,0,0],"2027-01-18":[1.0,1.0,1.0],"2027-01-25":[1.0,1.0,1.0],"2027-02-01":[1.0,1.0,1.0],"2027-02-08":[1.0,1.0,1.0],"2027-02-15":[1.0,1.0,1.0],"2027-03-08":[1.0,1.0,0],"2027-03-15":[1.0,1.0,1.0],"2027-03-22":[1.0,1.0,1.0],"2027-03-29":[1.0,1.0,1.0],"2027-04-05":[1.0,1.0,1.0],"2027-04-12":[1.0,1.0,1.0],"2027-04-19":[1.0,1.0,1.0],"2027-05-10":[1.0,1.0,1.0],"2027-05-17":[0,0,1.0],"2027-05-24":[1.0,1.0,1.0],"2027-05-31":[1.0,1.0,1.0],"2027-06-07":[1.0,1.0,1.0],"2027-06-14":[1.0,1.0,1.0],"2027-06-21":[1.0,1.0,1.0],"2027-06-28":[1.0,1.0,1.0]}
};

const TITRES = {
  "4eme":{1:["C","Constitution de la matière"],2:["C","Atomes et molécules"],3:["C","Les combustions"],4:["P","Les mouvements"],5:["P","Les interactions"],6:["P","L'énergie"],7:["P","Circuit électrique"],8:["P","Signaux lumineux et sonores"]},
  "2nde":{1:["M","La précision en physique-chimie"],2:["C","Corps purs et mélanges"],3:["C","Solutions aqueuses"],4:["P","Description des mouvements"],5:["P","Modéliser une action mécanique"],6:["P","Principe d'inertie"],7:["C","De l'atome à l'élément chimique"],8:["C","Vers des entités plus stables"],9:["P","Émission et perception d'un son"],10:["P","Spectres d'émission"],11:["C","La quantité de matière"],12:["C","La transformation chimique"],13:["C","Transformation physique"],14:["P","Réfraction et réflexion"],15:["P","Lentilles minces convergentes"],16:["C","Transformation nucléaire"],17:["P","Lois de l'électricité"]},
  "1ere":{1:["C","Composition d'un système chimique"],2:["C","Spectrophotométrie UV-visible"],3:["C","Oxydo-réduction"],4:["C","Tableau d'avancement"],5:["C","Titrages colorimétriques"],6:["P","Ondes mécaniques"],7:["P","Lentilles minces convergentes"],8:["P","Couleurs"],9:["C","Structure et polarité"],10:["C","Cohésion de la matière"],11:["P","Forces et champs"],12:["P","Fluide au repos"],13:["P","Mouvements d'un système"],14:["P","Étude énergétique"],15:["C","Structure des entités organiques"],16:["C","Synthèse chimique"],17:["C","Combustion"],18:["P","Énergie des systèmes électriques"],19:["P","Lumière : ondes et particules"]},
  "term":{0:["M","Une brève histoire de l'électricité"],1:["P","Deux siècles d'énergie électrique"],"2A":["P","Produire et acheminer l'électricité"],"2B":["P","Stocker et optimiser l'énergie"],3:["M","L'intelligence artificielle"],4:["P","Les choix énergétiques"]}
};

const CHAP = [
  ["4eme",1,"2026-08-31","2026-11-07","fait"],
  ["4eme",2,"2026-11-09","2026-11-28","fait"],
  ["4eme",3,"2026-11-30","2027-01-16","cours"],
  ["4eme",4,"2027-01-18","2027-02-06","prevu"],
  ["4eme",5,"2027-02-08","2027-03-13","prevu"],
  ["4eme",6,"2027-03-15","2027-04-03","prevu"],
  ["4eme",7,"2027-04-05","2027-04-24","prevu"],
  ["4eme",8,"2027-05-10","2027-06-04","prevu"],
  ["2nde",1,"2026-08-31","2026-09-12","fait"],
  ["2nde",2,"2026-09-14","2026-09-26","fait"],
  ["2nde",3,"2026-09-28","2026-10-17","fait"],
  ["2nde",4,"2026-11-02","2026-11-14","fait"],
  ["2nde",5,"2026-11-16","2026-11-28","fait"],
  ["2nde",6,"2026-11-30","2026-12-12","fait"],
  ["2nde",7,"2026-12-14","2026-12-19","fait"],
  ["2nde",8,"2027-01-04","2027-01-16","prevu"],
  ["2nde",9,"2027-01-18","2027-02-06","prevu"],
  ["2nde",10,"2027-02-08","2027-02-20","prevu"],
  ["2nde",11,"2027-03-08","2027-03-20","prevu"],
  ["2nde",12,"2027-03-22","2027-04-03","prevu"],
  ["2nde",13,"2027-04-05","2027-04-10","prevu"],
  ["2nde",14,"2027-04-12","2027-04-24","prevu"],
  ["2nde",15,"2027-05-10","2027-05-22","prevu"],
  ["2nde",16,"2027-05-24","2027-05-29","prevu"],
  ["2nde",17,"2027-05-31","2027-06-04","prevu"],
  ["1ere",1,"2026-08-31","2026-09-12","fait"],
  ["1ere",2,"2026-09-14","2026-09-26","fait"],
  ["1ere",3,"2026-09-28","2026-10-10","fait"],
  ["1ere",4,"2026-10-12","2026-11-07","fait"],
  ["1ere",5,"2026-11-09","2026-11-14","fait"],
  ["1ere",6,"2026-11-16","2026-11-28","fait"],
  ["1ere",7,"2026-11-30","2026-12-12","fait"],
  ["1ere",8,"2026-12-14","2027-01-09","cours"],
  ["1ere",9,"2027-01-11","2027-01-23","prevu"],
  ["1ere",10,"2027-01-25","2027-01-30","prevu"],
  ["1ere",11,"2027-02-01","2027-02-13","prevu"],
  ["1ere",12,"2027-02-15","2027-03-13","prevu"],
  ["1ere",13,"2027-03-15","2027-03-27","prevu"],
  ["1ere",14,"2027-03-29","2027-04-10","prevu"],
  ["1ere",15,"2027-04-12","2027-04-24","prevu"],
  ["1ere",16,"2027-05-10","2027-05-15","prevu"],
  ["1ere",17,"2027-05-17","2027-05-22","prevu"],
  ["1ere",18,"2027-05-24","2027-05-29","prevu"],
  ["1ere",19,"2027-05-31","2027-06-04","prevu"],
  ["term",0,"2026-09-07","2026-09-19","fait"],
  ["term",1,"2026-09-21","2026-11-07","fait"],
  ["term","2A","2026-11-09","2026-12-05","fait"],
  ["term","2B","2026-12-07","2027-01-30","cours"],
  ["term",3,"2027-02-01","2027-03-27","prevu"],
  ["term",4,"2027-03-29","2027-04-24","prevu"]
];

const S = {sem:1};
const EVEN = [
  ["2nde","tp","2026-09-07","Incertitudes","fait",{sem:1,note:"semaine supposée (fin de chapitre)"}],
  ["2nde","tp","2026-09-21","CCM","fait",{sem:1,note:"semaine supposée (fin de chapitre)"}],
  ["2nde","tp","2026-10-12","Sulfate de cuivre","fait",{sem:1,note:"semaine supposée (fin de chapitre)"}],
  ["2nde","eval","2026-11-02","Chapitres 1 à 3","fait",S],
  ["2nde","tp","2026-11-09","Pointage vidéo","fait",{sem:1,note:"semaine supposée (fin de chapitre)"}],
  ["2nde","tp","2026-11-23","Les forces","fait",{sem:1,note:"semaine supposée (fin de chapitre)"}],
  ["2nde","eval","2026-12-14","Chapitres 4 à 6","fait",S],
  ["2nde","qcm","2027-01-11","Chapitre 8","prevu",S],
  ["2nde","commune","2027-01-25","chapitres 1 à 8 (cours supprimés du 25 au 27)","prevu",S],
  ["2nde","tp","2027-02-01","Le synthétiseur sans écran","prevu",S],
  ["2nde","qcm","2027-02-01","Chapitre 9","prevu",S],
  ["2nde","tp","2027-02-15","Analyser une lumière","prevu",S],
  ["2nde","qcm","2027-02-15","Chapitre 10","prevu",S],
  ["2nde","eval","2027-03-22","Chapitres 9 et 10","prevu",S],
  ["2nde","tp","2027-03-15","Le bocal de pois chiches","prevu",S],
  ["2nde","qcm","2027-03-15","Chapitre 11","prevu",S],
  ["2nde","tp","2027-03-29","La poche de froid","prevu",S],
  ["2nde","qcm","2027-03-29","Chapitre 12","prevu",S],
  ["2nde","tp","2027-04-12","Glaçons et bar à jus","prevu",S],
  ["2nde","qcm","2027-04-05","Chapitre 13","prevu",S],
  ["2nde","eval","2027-04-12","Chapitres 11 à 13","prevu",S],
  ["2nde","tp","2027-04-19","Le minigolf de lumière","prevu",S],
  ["2nde","qcm","2027-04-19","Chapitre 14","prevu",S],
  ["2nde","tp","2027-05-24","L'œil du robot jardinier","prevu",S],
  ["2nde","qcm","2027-05-24","Chapitre 15","prevu",S],
  ["2nde","eval","2027-05-31","Chapitres 14 et 15","prevu",S],
  ["2nde","qcm","2027-05-31","Chapitres 16 et 17","prevu",S],
  ["1ere","tp","2026-09-07","Dilution, dissolution","fait",{sem:1,note:"semaine supposée (fin de chapitre)"}],
  ["1ere","tp","2026-09-21","Spectrophotométrie","fait",{sem:1,note:"semaine supposée (fin de chapitre)"}],
  ["1ere","tp","2026-10-05","Oxydo-réduction","fait",{sem:1,note:"semaine supposée (fin de chapitre)"}],
  ["1ere","eval","2026-10-12","Chapitres 1 à 3","fait",S],
  ["1ere","tp","2026-11-09","Titrage de l'eau oxygénée","fait",{sem:1,note:"semaine supposée (fin de chapitre)"}],
  ["1ere","eval","2026-11-30","Chapitres 4 et 5","fait",S],
  ["1ere","tp","2026-12-07","Relation de conjugaison","fait",{sem:1,note:"semaine supposée (fin de chapitre)"}],
  ["1ere","eval","2027-01-11","Chapitres 6 à 8","prevu",S],
  ["1ere","eval","2027-02-01","Chapitres 9 et 10","prevu",S],
  ["1ere","tp","2027-02-08","Le sixième sens du poisson-éléphant","prevu",S],
  ["1ere","tp","2027-03-08","La saumure est-elle prête ?","prevu",S],
  ["1ere","tp","2027-03-22","Le rebond à la loupe (Regressi)","prevu",S],
  ["1ere","eval","2027-03-29","Chapitres 11 à 13","prevu",S],
  ["1ere","tp","2027-04-05","Le pendule du musée","prevu",S],
  ["1ere","tp","2027-04-19","Trois flacons sans étiquette","prevu",S],
  ["1ere","eval","2027-05-10","Chapitres 14 et 15","prevu",S],
  ["1ere","eval","2027-05-31","Chapitres 16 à 18","prevu",S],
  ["4eme","eval","2027-01-18","Atomes, molécules et combustions","prevu",S],
  ["4eme","eval","2027-02-01","Les mouvements","prevu",S],
  ["4eme","eval","2027-03-08","Les interactions","prevu",S],
  ["4eme","eval","2027-03-29","L'énergie","prevu",S],
  ["4eme","eval","2027-04-19","Circuit électrique","prevu",S],
  ["4eme","eval","2027-05-31","Signaux","prevu",S],
  ["term","oral","2026-11-30","Débat : le mix électrique","fait",S],
  ["term","oral","2026-12-07","Débat : le mix électrique (suite)","fait",S],
  ["term","oral","2027-01-18","Débat sur le stockage","prevu",S],
  ["term","eval","2027-01-25","Chapitre 2B","prevu",S],
  ["term","oral","2027-03-15","Intelligence artificielle","prevu",S],
  ["term","eval","2027-03-22","Intelligence artificielle","prevu",S],
  ["term","eval","2027-04-19","Choix énergétiques","prevu",S],
  ["1ere","autre","2026-11-26","Sortie pédagogique","fait"],
  ["1ere","autre","2026-12-15","Bac blanc de français","fait"],
  ["2nde","autre","2026-11-30","Conseil de classe","fait",{cl:"2C"}],
  ["term","autre","2026-11-30","Conseil de classe","fait",{cl:"TC"}],
  ["1ere","autre","2026-12-01","Conseil de classe","fait",{cl:"1A et 1C"}],
  ["4eme","autre","2026-12-01","Conseil de classe","fait",{cl:"4F"}],
  ["4eme","autre","2026-12-07","Conseil de classe","fait",{cl:"4B"}]
];

/* [niveau, texte] : disparaît quand la date est connue et l'élément passé dans CHAP ou EVEN */
const PLACER = [
  ["tous","Dernier jour de cours : pas encore annoncé. Calendrier calé sur le vendredi 4 juin (hypothèse)"],
  ["4eme","Évaluations sur la solubilité et les constituants de la matière, TP noté"],
  ["4eme","Chapitre du site « Organisation de la matière dans l'Univers » (astronomie) : à faire ou non cette année ?"],
  ["2nde","Épreuve commune : jour de l'épreuve de physique-chimie et durée"]
];
