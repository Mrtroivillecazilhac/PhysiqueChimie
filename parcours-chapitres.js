/* Widget « Ce chapitre dans ton parcours » des chapitres de 2nde et de 1ère.
   Dans la page : <div class="print-hide" data-parcours="2nde-8"></div>, puis parcours-chapitres.css et ce fichier.
   Textes et liens : objets LIEU et LIENS ci-dessous. */
(function () {
"use strict";
/* ================= DONNÉES =================
   LIEU : chaque chapitre ou étape. [niveau, numéro de chapitre, titre court, dessin, phrase du chapitre]
   LIENS : pour chaque chapitre, avant = [lieu, ce qu'il faut savoir, question, réponse] ; apres = [lieu, à quoi ça sert]
   Pour corriger un texte ou un lien, il suffit de modifier la ligne ici : toutes les pages suivent. */
const LIEU = {
"c-mesure":["Collège",0,"Mesures et unités","4-1-0"],"c-matiere":["Collège",0,"Mélanges et masse volumique","0-0-2"],"c-solub":["Collège",0,"Dissolution","0-1-4"],"c-vitesse":["Collège",0,"Vitesse et mouvements","1-0-2"],"c-forces":["Collège",0,"Interactions et forces","1-2-1"],"c-atomes":["Collège",0,"Atomes, ions, molécules","0-0-3"],"c-son":["Collège",0,"Le son","3-1-0"],"c-lumiere":["Collège",0,"La lumière","3-0-1"],"c-etats":["Collège",0,"États de la matière","0-0-2"],"c-elec":["Collège",0,"Circuits électriques","2-1-0"],"c-energie":["Collège",0,"Formes d'énergie","1-1-2"],"c-puissance":["Collège",0,"Énergie et puissance","3-0-2"],
"2nde-1":["2nde",1,"La précision en physique-chimie","4-0-0","Une mesure varie : on l'écrit avec ses chiffres significatifs et son incertitude."],
"2nde-2":["2nde",2,"Corps purs et mélanges","s2","On distingue corps pur et mélange, et on identifie les espèces."],
"2nde-3":["2nde",3,"Solutions aqueuses","0-0-0","On prépare une solution et on mesure sa concentration."],
"2nde-4":["2nde",4,"Description des mouvements","1-0-0","On décrit : référentiel, trajectoire, vecteur vitesse."],
"2nde-5":["2nde",5,"Modéliser une action mécanique","1-0-1","Une action devient une force, donc un vecteur."],
"2nde-6":["2nde",6,"Principe d'inertie","1-0-2","Forces compensées : la vitesse ne change pas."],
"2nde-7":["2nde",7,"De l'atome à l'élément chimique","s7","On décrit le noyau, puis on passe de l'atome à l'ion."],
"2nde-8":["2nde",8,"Vers des entités plus stables","0-0-1","Les électrons expliquent les ions et les liaisons."],
"2nde-9":["2nde",9,"Émission et perception d'un son","3-0-0","Un son est une vibration qui se propage."],
"2nde-10":["2nde",10,"Spectres d'émission","s10","La lumière d'un corps renseigne sur sa température et sa composition."],
"2nde-11":["2nde",11,"La quantité de matière","s11","On compte les entités par paquets : la mole."],
"2nde-12":["2nde",12,"La transformation chimique","0-0-3","On équilibre une équation et on repère le réactif limitant."],
"2nde-13":["2nde",13,"Transformation physique","0-0-2","Changer d'état demande ou libère de l'énergie."],
"2nde-14":["2nde",14,"Réfraction et réflexion","3-0-1","La lumière change de direction en changeant de milieu."],
"2nde-15":["2nde",15,"Lentilles minces convergentes","s15","On construit l'image d'un objet, comme dans l'œil."],
"2nde-16":["2nde",16,"Transformation nucléaire","0-0-4","Le noyau aussi se transforme, avec beaucoup d'énergie."],
"2nde-17":["2nde",17,"Lois de l'électricité","3-0-2","On calcule un circuit et on lit un capteur."],
"1ere-1":["1ère spé",1,"Composition d'un système","p1","On passe aux moles : masse molaire, volume molaire, concentration."],
"1ere-2":["1ère spé",2,"Spectrophotométrie","0-1-0","L'absorbance donne une concentration."],
"1ere-3":["1ère spé",3,"Oxydo-réduction","p3","Un réducteur cède des électrons, un oxydant les capte."],
"1ere-4":["1ère spé",4,"Tableau d'avancement","0-1-1","L'avancement décrit la transformation, du début à la fin."],
"1ere-5":["1ère spé",5,"Titrages colorimétriques","0-1-2","On trouve une quantité inconnue grâce à l'équivalence."],
"1ere-6":["1ère spé",6,"Ondes mécaniques","3-1-0","L'onde se répète dans le temps et dans l'espace."],
"1ere-7":["1ère spé",7,"Lentilles : calculer l'image","p7","On calcule la position et la taille de l'image."],
"1ere-8":["1ère spé",8,"Couleurs","p8","La couleur vue dépend de l'objet et de la lumière."],
"1ere-9":["1ère spé",9,"Structure et polarité","0-1-3","La forme et l'électronégativité expliquent la polarité."],
"1ere-10":["1ère spé",10,"Cohésion de la matière","0-1-4","La polarité explique ce qui se dissout, et dans quoi."],
"1ere-11":["1ère spé",11,"Forces et champs","1-1-0","La force à distance s'explique par un champ."],
"1ere-12":["1ère spé",12,"Fluide au repos","1-1-1","Un fluide appuie : la pression augmente avec la profondeur."],
"1ere-13":["1ère spé",13,"Mouvements d'un système","1-1-2","On relie la variation de vitesse aux forces et à la masse."],
"1ere-14":["1ère spé",14,"Étude énergétique","2-1-1","Vitesse et hauteur s'échangent : l'énergie mécanique."],
"1ere-15":["1ère spé",15,"Entités organiques","0-1-5","On nomme les molécules organiques et on repère leur groupe."],
"1ere-16":["1ère spé",16,"Synthèse chimique","0-1-6","On suit un protocole et on calcule un rendement."],
"1ere-17":["1ère spé",17,"Combustion","0-1-7","L'énergie d'une combustion se calcule avec les liaisons."],
"1ere-18":["1ère spé",18,"Énergie électrique","2-1-0","Un circuit transfère de l'énergie : puissance, effet Joule, rendement."],
"1ere-19":["1ère spé",19,"Lumière : ondes et particules","3-1-2","La lumière est une onde et aussi des photons."],
"t-acide":["Terminale spé",0,"Acides et bases","0-2-0"],"t-analyse":["Terminale spé",0,"Analyser une solution","0-2-1"],"t-titrage":["Terminale spé",0,"Titrages avec un pH-mètre","0-2-2"],"t-vitesse":["Terminale spé",0,"Vitesse d'une réaction","0-2-3"],"t-meca":["Terminale spé",0,"Mécanismes de réaction","0-2-4"],"t-radio":["Terminale spé",0,"Radioactivité","0-2-5"],"t-equi":["Terminale spé",0,"Équilibre et piles","0-2-6"],"t-force":["Terminale spé",0,"Électrolyse","0-2-8"],"t-synth":["Terminale spé",0,"Synthèse organique","0-2-9"],"t-acc":["Terminale spé",0,"L'accélération","1-2-0"],"t-newton":["Terminale spé",0,"Deuxième loi de Newton","1-2-1"],"t-fluide":["Terminale spé",0,"Fluides en mouvement","1-2-2"],"t-gaz":["Terminale spé",0,"Le gaz parfait","2-2-0"],"t-energie":["Terminale spé",0,"Bilans d'énergie","2-2-1"],"t-ondes":["Terminale spé",0,"Phénomènes ondulatoires","3-2-0"],"t-lunette":["Terminale spé",0,"La lunette astronomique","3-2-1"],"t-photon":["Terminale spé",0,"Effet photoélectrique","3-2-2"],"t-rc":["Terminale spé",0,"Le condensateur","3-2-3"],"t-mesure":["Terminale spé",0,"Mesure et incertitudes","4-2-0"]
};
const LIENS = {
"2nde-1":{avant:[["c-mesure","Il faut savoir convertir des unités et utiliser les puissances de 10.","250 mL, c'est combien de litres ?","0,250 L, car il y a 1 000 mL dans 1 L."]],
 apres:[["2nde-3","Tu donneras une concentration avec le bon nombre de chiffres significatifs."],["1ere-2","Tu trouveras une concentration à partir de mesures, avec leur incertitude."],["t-mesure","Tu combineras plusieurs incertitudes et tu compareras ton résultat à une valeur de référence."]]},
"2nde-2":{avant:[["c-matiere","Il faut savoir reconnaître un mélange et calculer une masse volumique.","L'air est-il un corps pur ou un mélange ?","Un mélange, surtout de diazote et de dioxygène."],["2nde-1","Il faut savoir écrire un résultat avec le bon nombre de chiffres.","Combien de chiffres significatifs dans 0,250 ?","3 : les zéros placés au début ne comptent pas."]],
 apres:[["2nde-3","Une solution est un mélange homogène particulier."],["2nde-13","Tu verras ce qui se passe quand un corps pur change d'état."],["1ere-10","Tu expliqueras pourquoi deux liquides se mélangent ou non."]]},
"2nde-3":{avant:[["c-solub","Il faut savoir ce que veut dire « dissoudre ».","Le sucre disparaît-il quand il se dissout ?","Non, il est toujours là : la masse totale ne change pas."],["2nde-2","Il faut savoir reconnaître un mélange homogène.","L'eau salée est-elle un mélange homogène ou hétérogène ?","Homogène : on ne distingue pas ses constituants à l'œil nu."]],
 apres:[["2nde-11","Tu compteras les entités dissoutes, et plus seulement leur masse."],["1ere-1","Tu calculeras des concentrations en moles par litre."],["1ere-2","Un appareil mesurera la couleur d'une solution à la place de ton œil."],["t-titrage","Tu trouveras une concentration en suivant le pH pendant une réaction."]]},
"2nde-4":{avant:[["c-vitesse","Il faut savoir calculer une vitesse et décrire un mouvement.","Un scooter parcourt 100 m en 10 s. Quelle est sa vitesse moyenne ?","v = d / Δt = 100 / 10 = 10 m/s."]],
 apres:[["2nde-6","Tu relieras le vecteur vitesse aux forces qui agissent."],["1ere-13","Tu étudieras comment le vecteur vitesse varie."],["t-acc","Cette variation deviendra un nouveau vecteur : l'accélération."]]},
"2nde-5":{avant:[["c-forces","Il faut savoir reconnaître une interaction entre deux objets.","Donne une action de contact et une action à distance.","Par exemple la main qui pousse une porte, et la Terre qui attire une pomme."],["2nde-4","Il faut savoir ce qui caractérise un vecteur.","Que faut-il préciser pour définir un vecteur ?","Sa direction, son sens et sa valeur."]],
 apres:[["2nde-6","Tu verras l'effet des forces sur le mouvement."],["1ere-11","Tu expliqueras les forces à distance grâce à un champ."],["1ere-14","Tu calculeras l'énergie qu'une force transfère : son travail."],["t-newton","Avec les forces, tu prévoiras toute une trajectoire."]]},
"2nde-6":{avant:[["2nde-4","Il faut savoir décrire un mouvement avec le vecteur vitesse.","Mouvement rectiligne uniforme : que peut-on dire du vecteur vitesse ?","Il reste le même : même direction, même sens, même valeur."],["2nde-5","Il faut savoir faire le bilan des forces.","Quelles forces agissent sur un livre posé sur une table ?","Son poids et la réaction de la table."]],
 apres:[["1ere-13","Tu calculeras la variation de vitesse quand les forces ne se compensent pas."],["t-newton","Le principe d'inertie deviendra un cas particulier de la deuxième loi de Newton."]]},
"2nde-7":{avant:[["c-atomes","Il faut connaître les constituants de l'atome.","De quoi est fait un atome ?","D'un noyau, chargé positivement, et d'électrons, chargés négativement."]],
 apres:[["2nde-8","Tu verras comment les électrons se rangent autour du noyau."],["2nde-16","Tu verras que le noyau peut lui aussi se transformer."],["1ere-11","Les charges du proton et de l'électron serviront à calculer des forces électriques."]]},
"2nde-8":{avant:[["c-atomes","Un atome est neutre, un ion porte une charge, une molécule est un groupe d'atomes liés.","Quels atomes y a-t-il dans une molécule d'eau ?","Deux atomes d'hydrogène et un atome d'oxygène."],["2nde-7","Il faut savoir compter les électrons d'un atome et former un ion.","Combien d'électrons dans un atome de carbone, Z = 6 ?","6, car l'atome est neutre : autant d'électrons que de protons."]],
 apres:[["2nde-12","Dans une réaction, des liaisons se rompent et d'autres se forment."],["1ere-3","Des atomes et des ions vont s'échanger des électrons."],["1ere-9","Avec le schéma de Lewis, tu trouveras la forme d'une molécule."],["t-meca","Tu suivras le trajet des doublets d'électrons pendant une réaction."]]},
"2nde-9":{avant:[["c-son","Il faut savoir qu'un son se propage et qu'il a une fréquence.","Le son se propage-t-il dans le vide ?","Non, il lui faut un milieu matériel, comme l'air ou l'eau."]],
 apres:[["1ere-6","Le son est un exemple d'onde : tu étudieras aussi la houle et les séismes."],["t-ondes","Tu calculeras comment un son s'affaiblit, et pourquoi une sirène change de hauteur en passant."]]},
"2nde-10":{avant:[["c-lumiere","Il faut savoir ce qu'est une source de lumière.","Le Soleil et la Lune sont-ils tous les deux des sources primaires de lumière ?","Non : le Soleil produit sa lumière, la Lune diffuse celle du Soleil."],["2nde-7","Il faut savoir ce qui distingue deux éléments chimiques.","Qu'est-ce qui différencie deux éléments chimiques ?","Leur numéro atomique Z, le nombre de protons."]],
 apres:[["2nde-14","Tu verras comment un prisme sépare les couleurs."],["1ere-8","Tu expliqueras la couleur des objets."],["1ere-19","Tu expliqueras l'origine des raies grâce aux niveaux d'énergie de l'atome."]]},
"2nde-11":{avant:[["2nde-3","Il faut savoir utiliser une concentration en masse.","Quelle masse de sucre dans 0,50 L d'une solution à 20 g/L ?","m = 20 × 0,50 = 10 g."],["2nde-7","Il faut savoir où se trouve la masse d'un atome.","Où se trouve presque toute la masse d'un atome ?","Dans son noyau."]],
 apres:[["2nde-12","Avec les moles, tu trouveras le réactif limitant."],["1ere-1","Tu passeras directement d'une masse ou d'un volume à des moles."],["1ere-4","Tu suivras les quantités de matière pendant une réaction."]]},
"2nde-12":{avant:[["2nde-8","Il faut savoir ce qu'est une liaison entre deux atomes.","Que mettent en commun deux atomes liés par une liaison covalente ?","Deux électrons, un doublet liant."],["2nde-11","Il faut savoir utiliser la mole.","Combien d'entités y a-t-il dans une mole ?","Environ 6,02×10²³."]],
 apres:[["2nde-16","Tu compareras transformations physiques, chimiques et nucléaires."],["1ere-4","Un tableau décrira la réaction du début à la fin."],["1ere-16","Tu fabriqueras une espèce chimique et tu calculeras le rendement."],["t-vitesse","Tu mesureras la vitesse d'une réaction."]]},
"2nde-13":{avant:[["c-etats","Il faut connaître les trois états et les changements d'état.","La masse change-t-elle quand un glaçon fond ?","Non, seul le volume change."],["2nde-2","Il faut savoir ce qu'est un corps pur.","Qu'est-ce qu'un corps pur ?","Un corps qui contient une seule espèce chimique."]],
 apres:[["2nde-16","Tu compareras transformations physiques, chimiques et nucléaires."],["1ere-10","Tu expliqueras ce qui tient les entités ensemble dans un solide."],["t-energie","Tu calculeras tous les échanges d'énergie d'un système."]]},
"2nde-14":{avant:[["c-lumiere","Il faut savoir représenter un rayon lumineux.","Comment la lumière se propage-t-elle dans l'air ?","En ligne droite."],["2nde-10","Il faut connaître la composition de la lumière blanche.","De quoi est faite la lumière blanche ?","De toutes les radiations colorées visibles."]],
 apres:[["2nde-15","Une lentille utilise la réfraction pour former une image."],["1ere-8","Tu expliqueras les couleurs à partir de la lumière blanche."],["t-lunette","Tu associeras deux lentilles pour observer les astres."]]},
"2nde-15":{avant:[["c-lumiere","Il faut savoir pourquoi on voit un objet.","Pourquoi voit-on un livre éclairé ?","Parce qu'il diffuse de la lumière jusque dans l'œil."],["2nde-14","Il faut savoir ce qu'est la réfraction.","Que fait un rayon oblique qui passe de l'air au verre ?","Il change de direction : il se rapproche de la normale."]],
 apres:[["1ere-7","Tu calculeras la position de l'image au lieu de la construire."],["1ere-8","Tu verras comment l'œil perçoit les couleurs."],["t-lunette","Tu associeras deux lentilles pour observer les astres."]]},
"2nde-16":{avant:[["2nde-7","Il faut savoir lire l'écriture d'un noyau.","Combien de neutrons dans le carbone 14, Z = 6 ?","14 − 6 = 8."],["2nde-12","Il faut savoir ce qui se conserve dans une réaction chimique.","Les éléments changent-ils pendant une transformation chimique ?","Non, ils se conservent. Dans une transformation nucléaire, c'est différent !"]],
 apres:[["t-radio","Tu calculeras combien de noyaux restent après un certain temps, par exemple pour dater un objet."]]},
"2nde-17":{avant:[["c-elec","Il faut savoir reconnaître un circuit en série et en dérivation.","Dans un circuit en série, que peut-on dire de l'intensité ?","Elle est la même partout."],["2nde-1","Il faut savoir exploiter une mesure.","Quelle est l'écriture scientifique de 0,025 A ?","2,5×10⁻² A."]],
 apres:[["1ere-18","Tu calculeras l'énergie et la puissance échangées dans un circuit."],["t-rc","Tu étudieras un circuit où le courant varie dans le temps."]]},
"1ere-1":{avant:[["2nde-11","Il faut savoir ce qu'est une mole.","Combien d'entités y a-t-il dans une mole ?","Environ 6,02×10²³."],["2nde-3","Il faut savoir préparer une solution par dilution.","Lors d'une dilution, qu'est-ce qui se conserve ?","La quantité de soluté prélevée."]],
 apres:[["1ere-2","Tu trouveras une concentration en mesurant une absorbance."],["1ere-4","Tu utiliseras les quantités de matière pour décrire une réaction."],["t-gaz","Tu relieras quantité de matière, pression, volume et température d'un gaz."]]},
"1ere-2":{avant:[["2nde-3","Il faut savoir à quoi sert une gamme d'étalonnage.","À quoi sert une gamme d'étalonnage ?","À trouver une concentration inconnue par comparaison."],["1ere-1","Il faut savoir utiliser la concentration en quantité de matière.","Quelle relation lie n, C et V ?","C = n / V."]],
 apres:[["1ere-8","Tu expliqueras la couleur des objets avec les mêmes idées."],["t-analyse","Tu ajouteras d'autres méthodes : pH, conductivité, infrarouge."],["t-vitesse","L'absorbance te servira à suivre une réaction dans le temps."]]},
"1ere-3":{avant:[["2nde-8","Il faut savoir former un ion à partir d'un atome.","Comment l'atome de cuivre devient-il l'ion Cu²⁺ ?","Il perd deux électrons."],["2nde-12","Il faut savoir ajuster une équation.","Que doit-on conserver quand on ajuste une équation ?","Les éléments et la charge électrique."]],
 apres:[["1ere-5","Une réaction d'oxydo-réduction servira à faire un titrage."],["1ere-17","Une combustion est une oxydo-réduction."],["t-acide","Même idée, mais avec un ion H⁺ échangé à la place des électrons."],["t-equi","Tu verras comment une pile produit un courant grâce à l'échange d'électrons."]]},
"1ere-4":{avant:[["2nde-12","Il faut savoir ce qu'est le réactif limitant.","Qu'est-ce que le réactif limitant ?","Celui qui est entièrement consommé en premier."],["1ere-1","Il faut savoir calculer une quantité de matière.","Comment passe-t-on d'une masse à une quantité de matière ?","n = m / M."]],
 apres:[["1ere-5","Tu utiliseras l'avancement pour comprendre un titrage."],["1ere-16","Tu calculeras le rendement d'une synthèse."],["t-equi","Tu verras que certaines transformations s'arrêtent avant la fin."]]},
"1ere-5":{avant:[["1ere-3","Il faut savoir écrire une équation d'oxydo-réduction.","Dans un couple, que fait l'oxydant ?","Il capte des électrons."],["1ere-4","Il faut savoir reconnaître un mélange stœchiométrique.","Que reste-t-il des réactifs à la fin, dans un mélange stœchiométrique ?","Rien, si la transformation est totale : ils sont tous consommés."]],
 apres:[["t-titrage","Tu repéreras l'équivalence avec une courbe de pH ou de conductivité."]]},
"1ere-6":{avant:[["2nde-9","Il faut savoir ce que sont la période et la fréquence.","Quelle relation lie la période et la fréquence ?","f = 1 / T."]],
 apres:[["1ere-19","La lumière aussi est une onde, avec une longueur d'onde."],["t-ondes","Tu verras ce qui se passe quand deux ondes se superposent."]]},
"1ere-7":{avant:[["2nde-14","Il faut savoir ce qu'est la réfraction.","Que se passe-t-il quand la lumière passe de l'air au verre ?","Elle change de direction, sauf si elle arrive selon la normale."],["2nde-15","Il faut savoir tracer les rayons particuliers.","Que devient un rayon parallèle à l'axe optique après la lentille ?","Il passe par le foyer image F′."]],
 apres:[["t-lunette","Tu associeras deux lentilles : l'image de la première devient l'objet de la seconde."]]},
"1ere-8":{avant:[["2nde-10","Il faut connaître la composition de la lumière blanche.","Que fait un prisme à la lumière blanche ?","Il la disperse en un spectre coloré."],["1ere-2","Il faut savoir utiliser les couleurs complémentaires.","Une solution absorbe surtout dans le jaune. De quelle couleur est-elle ?","Bleue, la couleur complémentaire."]],
 apres:[["1ere-19","Tu relieras la couleur d'une lumière à l'énergie de ses photons."],["t-analyse","Les spectres te serviront à identifier des espèces."]]},
"1ere-9":{avant:[["2nde-7","Il faut savoir trouver le nombre d'électrons d'un atome ou d'un ion.","Combien d'électrons dans l'ion O²⁻, avec Z = 8 ?","10 : les 8 de l'atome, plus 2 gagnés."],["2nde-8","Il faut savoir lire un schéma de Lewis et trouver les électrons de valence.","Combien de doublets non liants sur l'oxygène dans l'eau ?","Deux, en plus de ses deux doublets liants."]],
 apres:[["1ere-10","La polarité explique pourquoi le sel se dissout dans l'eau et pas dans l'huile."],["1ere-15","Tu décriras de la même façon les molécules à base de carbone."],["t-meca","Les charges partielles δ+ et δ− montrent où une réaction commence."]]},
"1ere-10":{avant:[["2nde-13","Il faut savoir décrire un solide et un liquide au niveau microscopique.","Que font les entités quand un solide fond ?","Elles restent proches, mais se déplacent en désordre."],["1ere-9","Il faut savoir si une molécule est polaire.","La molécule d'eau est-elle polaire ? Pourquoi ?","Oui : ses liaisons sont polarisées et elle est coudée."]],
 apres:[["1ere-16","Tu choisiras un solvant pour séparer le produit que tu as fabriqué."],["t-analyse","Les ions dissous conduisent le courant : tu mesureras une conductivité."]]},
"1ere-11":{avant:[["2nde-5","Il faut connaître la force de gravitation.","Que devient la force de gravitation si la distance double ?","Elle est divisée par 4."],["2nde-7","Il faut connaître les charges du proton et de l'électron.","Quel est le signe de la charge d'un proton ? d'un électron ?","Positif pour le proton, négatif pour l'électron."]],
 apres:[["1ere-13","Tu verras l'effet de ces forces sur la vitesse d'un système."],["t-newton","Tu calculeras le mouvement d'une particule dans un champ, ou d'un satellite."]]},
"1ere-12":{avant:[["2nde-2","Il faut savoir utiliser la masse volumique.","Comment calcule-t-on une masse volumique ?","ρ = m / V."],["2nde-5","Il faut savoir modéliser une action par une force.","Comment calcule-t-on un poids ?","P = m × g."]],
 apres:[["t-fluide","Tu étudieras un fluide qui s'écoule, et pourquoi un objet flotte."],["t-gaz","La loi de Mariotte deviendra un cas particulier de pV = nRT."]]},
"1ere-13":{avant:[["2nde-4","Il faut savoir tracer un vecteur vitesse.","Quelle est la direction du vecteur vitesse en un point ?","Celle de la tangente à la trajectoire, dans le sens du mouvement."],["2nde-6","Il faut connaître le principe d'inertie.","Le vecteur vitesse change. Que peut-on dire des forces ?","Elles ne se compensent pas."]],
 apres:[["1ere-14","Tu étudieras les mêmes mouvements avec l'énergie."],["t-newton","La relation approchée deviendra une loi exacte, avec l'accélération."]]},
"1ere-14":{avant:[["c-energie","Il faut connaître l'énergie de mouvement et l'énergie de position.","Quelle énergie augmente quand une balle tombe ?","Son énergie cinétique, car sa vitesse augmente."],["2nde-5","Il faut savoir représenter et calculer un poids.","Quelles sont la direction et le sens du poids ?","Vertical, vers le bas."]],
 apres:[["t-newton","L'énergie te donnera une vitesse sans calculer toute la trajectoire."],["t-energie","Tu ajouteras la chaleur au bilan d'énergie."]]},
"1ere-15":{avant:[["2nde-8","Il faut savoir combien de liaisons forme un atome.","Combien de liaisons forment l'hydrogène et l'oxygène ?","1 pour l'hydrogène, 2 pour l'oxygène."],["1ere-9","Il faut savoir décrire la géométrie d'une molécule.","Quelle géométrie autour d'un carbone lié à 4 atomes ?","Tétraédrique."]],
 apres:[["1ere-16","Tu fabriqueras certaines de ces molécules."],["1ere-17","Beaucoup de combustibles sont des molécules organiques."],["t-synth","Tu apprendras à passer d'une molécule à une autre en plusieurs étapes."]]},
"1ere-16":{avant:[["2nde-12","Il faut connaître le montage à reflux.","À quoi sert un chauffage à reflux ?","À accélérer la réaction sans perdre de matière."],["1ere-4","Il faut savoir trouver l'avancement maximal.","Quel réactif permet de trouver l'avancement maximal ?","Le réactif limitant."]],
 apres:[["t-vitesse","Tu verras comment accélérer une réaction avec un catalyseur."],["t-synth","Tu choisiras les étapes d'une synthèse pour améliorer le rendement."]]},
"1ere-17":{avant:[["2nde-12","Il faut savoir reconnaître une transformation exothermique.","Une combustion est-elle exothermique ou endothermique ?","Exothermique : elle libère de l'énergie."],["1ere-3","Il faut savoir reconnaître l'oxydant.","Dans une combustion dans l'air, quel réactif est l'oxydant ?","Le dioxygène."]],
 apres:[["t-energie","Tu suivras cette énergie jusqu'au système qu'elle réchauffe."],["t-force","Tu verras comment stocker de l'énergie sous forme chimique."]]},
"1ere-18":{avant:[["c-puissance","Il faut savoir relier énergie et puissance.","Quelle relation lie l'énergie et la puissance ?","E = P × Δt."],["2nde-17","Il faut savoir utiliser la loi d'Ohm et la loi des mailles.","Quelle tension aux bornes d'une résistance de 100 Ω traversée par 0,020 A ?","U = R × I = 100 × 0,020 = 2,0 V."]],
 apres:[["t-rc","Tu étudieras un circuit où le courant varie dans le temps."],["t-photon","Tu calculeras le rendement d'une cellule photovoltaïque."]]},
"1ere-19":{avant:[["2nde-10","Il faut savoir lire un spectre de raies.","Que montre le spectre d'émission d'un gaz excité ?","Des raies, propres à chaque élément."],["1ere-6","Il faut savoir utiliser la longueur d'onde.","Quelle relation lie v, λ et T ?","v = λ / T."]],
 apres:[["t-photon","Un photon assez énergétique peut arracher un électron à un métal."],["t-ondes","Tu verras la lumière former des franges, comme toute onde."]]}
};
const {SC, SX, DECOR} = (() => {
/* Petites animations : même paillasse que les chapitres du site. Scène de 600 × 270, t en secondes. */
const K={ink:"#21343d",soft:"#54707d",wall:"#d8e7ee",wall2:"#c6dbe5",top:"#f6bd8b",front:"#e8985a",edge:"#cf7c3f",paper:"#fff7ec",line:"#6d92a4",glass:"rgba(255,255,255,.45)",or:"#ee8434",or2:"#f7b477",bl:"#4b91c3",bl2:"#a5cde6",red:"#d4492f",vert:"#3d8b6e",jaune:"#f2cf63",mauve:"#8a6bb8"};
const f1=v=>(+v).toFixed(1),fr=(v,n=1)=>v.toFixed(n).replace(".",","),PI=Math.PI,sin=Math.sin,cos=Math.cos;
const cl=v=>Math.max(0,Math.min(1,v)),es=v=>{v=cl(v);return v*v*(3-2*v)},cy=(t,d)=>(t%d)/d,al=(i,k)=>{const x=.5+k*.37+i*(k%2?.7548777:.5698403);return x-Math.floor(x)},tri=x=>{const m=x%2;return m<1?m:2-m};
const T=(x,y,s,z=28,o={})=>`<text x="${f1(x)}" y="${f1(y)}" font-size="${z}" fill="${o.c||K.ink}" text-anchor="${o.a||"middle"}" font-family="${o.h===0?"'Space Grotesk',sans-serif":"LMRoman,Georgia,serif"}" font-weight="${o.w||700}"${o.op!=null?` opacity="${cl(o.op).toFixed(2)}"`:""}>${s}</text>`;
const P=(d,f,s,w=5,m="")=>`<path d="${d}" fill="${f||"none"}"${s?` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`:""} ${m}/>`;
const R=(x,y,w,h,r,f,m="")=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0,w))}" height="${f1(Math.max(0,h))}" rx="${r}" fill="${f}" ${m}/>`;
const C=(x,y,r,f,s,w=3,m="")=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(0,r))}" fill="${f}"${s?` stroke="${s}" stroke-width="${w}"`:""} ${m}/>`;
const L=(a,b,c,d,s=K.ink,w=4,m="")=>`<line x1="${f1(a)}" y1="${f1(b)}" x2="${f1(c)}" y2="${f1(d)}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" ${m}/>`;
const G=(x,y,s,m="",op)=>`<g transform="translate(${f1(x)} ${f1(y)}) ${m}"${op!=null?` opacity="${cl(op).toFixed(2)}"`:""}>${s}</g>`;
const A=(a,b,c,d,s=K.red,w=6)=>{const l=Math.hypot(c-a,d-b);if(l<4)return"";const u=(c-a)/l,v=(d-b)/l,h=Math.min(18,l*.6);return L(a,b,c-u*h*.8,d-v*h*.8,s,w)+P(`M${f1(c)} ${f1(d)} L${f1(c-u*h-v*h*.55)} ${f1(d-v*h+u*h*.55)} L${f1(c-u*h+v*h*.55)} ${f1(d-v*h-u*h*.55)}Z`,s)};
/* nom de vecteur : lettre avec sa flèche, indice dehors */
const V=(x,y,n,c=K.red,sub="",z=32)=>{const w=n.length*z*.56;return T(x,y,`<tspan font-style="italic">${n}</tspan>`,z,{c})+T(x+w/2+2,y+8,sub,z*.62,{c,a:"start"})+A(x-w/2-1,y-z*(/[A-ZΔ]/.test(n)?.9:.68),x+w/2+5,y-z*(/[A-ZΔ]/.test(n)?.9:.68),c,2.6)};
const pl=(f,a,b,n=60)=>{let d="";for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;d+=(i?"L":"M")+f1(x)+" "+f1(f(x))}return d};
const tab=()=>R(0,222,600,20,0,K.top)+R(0,240,600,30,0,K.front)+L(0,241,600,241,K.edge,3);
const bo=(x,y,r,c,s="",z)=>C(x,y,r,c,K.ink,3)+P(`M${f1(x-r*.5)} ${f1(y-r*.4)}q${f1(r*.2)} ${f1(-r*.3)} ${f1(r*.5)} ${f1(-r*.3)}`,0,"#fff",r*.14,'opacity=".6"')+(s?T(x,y+r*.36,s,z||r*1.05,{c:c===K.paper||c==="#fff"||c===K.jaune||c===K.bl2?K.ink:"#fff",h:0}):"");
const bech=(x,y,w,h,fr0,c,inn="")=>R(x-w/2,y-h*fr0,w,h*fr0,8,c)+inn+P(`M${x-w/2-8} ${y-h}q8 2 8 12V${y-10}q0 10 10 10H${x+w/2-10}q10 0 10 -10V${y-h}`,K.glass,K.line,5);
const axes=(x,y,w,h,lx,ly)=>A(x,y,x+w,y,K.ink,3.5)+A(x,y,x,y-h,K.ink,3.5)+T(x+w-4,y+28,lx,25,{a:"end"})+T(x+10,y-h+14,ly,25,{a:"start"});
const fiche=(x,y,w,h,s,z=30,c)=>R(x+4,y+5,w,h,8,"rgba(33,52,61,.14)")+R(x,y,w,h,8,K.paper)+T(x+w/2,y+h/2+z*.34,s,z,{c});
const it=s=>`<tspan font-style="italic">${s}</tspan>`,ind=s=>`<tspan font-size=".68em" dy=".28em">${s}</tspan>`;
const noy=(x,y,r,n)=>{let s="";for(let i=0;i<n;i++){const a=i*2.4,d=n<2?0:r*1.15*Math.sqrt(i+.35);s+=C(x+d*cos(a),y+d*sin(a),r,i%2?K.bl2:K.red,K.ink,2.5)}return s};
const eau=(x,y,k,a=0)=>G(x,y,L(0,0,-20,17,K.soft,6)+L(0,0,20,17,K.soft,6)+bo(-22,18,11,"#fff")+bo(22,18,11,"#fff")+bo(0,0,17,K.red),`rotate(${f1(a)}) scale(${k})`);

const RG=Array.from({length:48},(_,i)=>i).map(i=>{const h=k=>{const x=Math.sin(k*12.99+4.1)*43758.5;return x-Math.floor(x)};let n=0;for(let j=0;j<48;j++)if(h(j)<h(i))n++;return n});
const SC=[[ /* ---------- MATIÈRE ---------- */
[ t=>{ // échelle de teintes
  let s=tab();const k=es(tri(t/2.2))*4;
  for(let i=0;i<5;i++){const x=60+i*66;s+=R(x-18,120,36,100,16,`rgba(47,127,189,${.12+i*.2})`)+P(`M${x-18} 70V204q0 18 18 18t18 -18V70`,K.glass,K.line,4)+T(x,262,["1","2","3","4","5"][i],25,{h:0})}
  const x=60+k*66;s+=P(`M${f1(x-27)} 58h54v170h-54z`,0,K.or,5);
  return s+bech(480,220,130,130,.6,"rgba(47,127,189,.72)")+T(480,66,"concentration ?",26)},
  t=>{ // configuration électronique de l'oxygène
  const n=Math.min(8,Math.floor(cy(t,7)*11)),c=[["1s",2],["2s",2],["2p",4]];let s=C(150,132,112,"rgba(75,145,195,.16)")+C(150,132,62,"rgba(75,145,195,.25)")+noy(150,132,9,16),k=0;
  for(let i=0;i<n;i++){const a=i*2.4+t*(i<2?.9:.5),r=i<2?56:98+6*sin(t+i);s+=C(150+r*cos(a),132+r*sin(a),8,K.jaune,K.ink,2.5)}
  c.forEach(([l,m],j)=>{const nb=j<2?1:3,y=54+j*64;s+=T(330,y+36,l,32);for(let b=0;b<nb;b++)s+=R(360+b*56,y,50,50,6,K.paper,`stroke="${K.line}" stroke-width="3"`);for(let e=0;e<m;e++,k++)if(k<n){const b=j<2?0:e%3,d=j<2?e:(e>2?1:0);s+=A(360+b*56+16+d*18,d?y+10:y+40,360+b*56+16+d*18,d?y+40:y+10,K.or,4)}});
  return s+T(150,34,"O : 8 électrons",26)},
  t=>{ // fusion de la glace
  const p=cy(t,8),m=es((p-.25)/.4);let s="";
  for(let i=0;i<20;i++){const gx=52+(i%5)*38,gy=90+Math.floor(i/5)*34,lx=34+al(i,2)*190,ly=128+al(i,3)*82,j=2+m*7;s+=C(gx+(lx-gx)*m+j*sin(t*5+i*2),gy+(ly-gy)*m+j*cos(t*4+i*3),13,m>.5?K.bl:K.bl2,K.ink,2.5)}
  s=R(18,106-0,220,118,8,"rgba(165,205,230,.35)")+s+P("M14 60V212q0 12 12 12H226q12 0 12 -12V60",0,K.line,5)+T(126,46,m<.05?"solide":m>.95?"liquide":"fusion",30);
  const F=x=>x<370?200-(x-300)*.95:x<450?133.5:133.5-(x-450)*.75,x=300+p*240;
  return s+axes(290,226,280,190,"temps","T")+P(pl(F,300,x),0,K.or,6)+L(300,133,560,133,K.soft,2,'stroke-dasharray="6 7"')+C(x,F(x),9,K.or,K.ink)+T(560,122,"0 °C",25,{a:"end"})},
  t=>{ // CH4 + 2 O2 -> CO2 + 2 H2O
  const p=cy(t,6),o=1-es((p-.36)/.12),q=es((p-.5)/.12),e=es(p/.4);
  const ch4=(x,y)=>[[-26,-22],[26,-22],[-26,22],[26,22]].map(a=>L(x,y,x+a[0],y+a[1],K.soft,6)+bo(x+a[0],y+a[1],12,"#fff")).join("")+bo(x,y,20,K.ink),o2=(x,y)=>L(x-15,y-4,x+15,y-4,K.soft,5)+L(x-15,y+4,x+15,y+4,K.soft,5)+bo(x-18,y,17,K.red)+bo(x+18,y,17,K.red);
  let s=`<g opacity="${o.toFixed(2)}">`+ch4(80+130*e,104)+o2(500-130*e,66)+o2(500-130*e,140)+"</g>";
  s+=`<g opacity="${q.toFixed(2)}">`+L(125,104,235,104,K.soft,14)+L(125,104,235,104,K.wall,5)+bo(130,104,18,K.red)+bo(230,104,18,K.red)+bo(180,104,20,K.ink)+eau(400,62,1.05)+eau(400,136,1.05)+"</g>";
  if(p>.38&&p<.6)s+=C(300,104,90*sin((p-.38)/.22*PI),"rgba(238,132,52,.35)");
  return s+fiche(40,196,520,54,`CH${ind("4")}<tspan dy="-.19em"> + 2 O</tspan>${ind("2")}<tspan dy="-.19em"> → CO</tspan>${ind("2")}<tspan dy="-.19em"> + 2 H</tspan>${ind("2")}<tspan dy="-.19em">O</tspan>`,31)},
  t=>{ // fusion nucléaire
  const p=cy(t,5),a=es(p/.42),q=es((p-.45)/.4);let s=R(0,0,600,270,0,"#24384a");
  for(let i=0;i<14;i++)s+=C(al(i,2)*600,al(i,3)*190,2,"#fff",0,0,`opacity="${(.4+.4*sin(t*2+i)).toFixed(2)}"`);
  if(p<.45)s+=noy(90+190*a,105,16,2)+noy(510-190*a,105,16,3);else s+=C(300,105,40+130*q,"#f2cf63",0,0,`opacity="${(.75*(1-q)).toFixed(2)}"`)+noy(300-120*q,105,16,4)+C(300+200*q,105,16,K.bl2,K.ink);
  if(p>.55)s+=T(300,58,"énergie libérée",30,{c:K.jaune,op:(p-.55)*6});
  return s+fiche(90,196,420,54,"²H + ³H → ⁴He + ¹n",32)} ],
[ t=>{ // spectrophotométrie
  const c=.15+.85*es(tri(t/2.6));let s=tab();
  s+=R(24,96,92,70,10,K.ink)+C(116,131,16,K.jaune)+P("M120 122H236V140H120Z","rgba(61,139,110,.85)")+R(236,66,64,156,6,`rgba(180,60,140,${(.12+.6*c).toFixed(2)})`)+P("M236 52V216q0 6 6 6h52q6 0 6 -6V52",K.glass,K.line,5)+P("M300 122H400V140H300Z",`rgba(61,139,110,${(.85*Math.pow(10,-c*1.2)).toFixed(2)})`);
  s+=R(400,72,176,150,12,K.paper)+R(418,88,140,54,6,K.ink)+T(488,126,"A = "+fr(c*1.2,2),30,{c:K.or2,h:0})+T(488,192,it("A = ε ℓ C"),32,{c:K.or});return s},
  t=>{ // avancement
  const x=es(cy(t,6)/.7),B=[["A",1-x,K.bl],["B",.75*(4/3)-.5*x-.25,K.or],["C",x,K.vert]];let s=tab();
  B.forEach(([n,v,c],i)=>{const X=90+i*118;s+=R(X-34,222-150*Math.max(0,v),68,150*Math.max(0,v),4,c,`stroke="${K.ink}" stroke-width="3"`)+T(X,262,n,28,{h:0})});
  s+=T(150,44,x>.99?"A est limitant":"A + ½ B → C",30);
  return s+R(396,58,180,130,8,K.paper)+R(396,58,180,42,8,K.or2)+T(486,89,"avancement",27)+T(486,150,it("x")+" = "+fr(x*4),36,{c:K.or})+T(486,178,"mmol",24,{c:K.soft})},
  t=>{ // titrage colorimétrique
  const p=cy(t,7),v=cl(p/.8),e=v>.7;let s=tab()+R(216,12+92*v,20,100-92*v,0,"#9b4fb0")+P("M214 6V112h24V6",K.glass,K.line,4)+R(206,112,40,12,4,K.ink);
  if(v<1&&v>0)s+=C(226,130+cy(t,.45)*60,5,"#9b4fb0");
  const d="M206 140V166L152 212Q150 222 162 222H290Q302 222 300 212L246 166V140Z";s+=P(d,e?"rgba(200,70,160,.7)":"rgba(255,255,255,.55)",K.line,5);
  s+=L(104,12+92*.7,212,12+92*.7,K.red,3,'stroke-dasharray="6 6"')+T(78,88,it("V")+ind("E"),32,{c:K.red});
  return s+fiche(340,60,236,64,e?"équivalence !":"on verse…",32,e?K.red:K.soft)+T(458,170,e?"la couleur persiste":"A est encore limitant",24,{c:K.soft,h:0,w:600})},
  t=>{ // polarité de l'eau
  const a=18*sin(t*1.4);let s="";s+=G(210,110,P("M-150 0a150 104 0 0 1 300 0z","rgba(212,73,47,.18)")+P("M-150 0a150 104 0 0 0 300 0z","rgba(75,145,195,.2)")+L(0,-12,-72,56,K.soft,14)+L(0,-12,72,56,K.soft,14)+bo(-74,58,30,"#fff","H")+bo(74,58,30,"#fff","H")+bo(0,-18,46,K.red,"O"),`rotate(${f1(a)})`);
  s+=T(210,32,"2δ−",32,{c:K.red})+T(72,226,"δ+",32,{c:K.bl})+T(350,226,"δ+",32,{c:K.bl});
  const k=es(tri(t/1.6));return s+fiche(400,60,176,60,"polaire",34,K.or)+T(488,166,"χ(O) > χ(H)",29,{op:.5+.5*k})},
  t=>{ // dissolution de NaCl
  const p=cy(t,8);let s=R(0,0,600,270,0,"#bcdcec");
  for(let i=0;i<13;i++)s+=eau(210+al(i,2)*370+8*sin(t+i),24+al(i,3)*200+8*cos(t*1.2+i),.62,t*20+i*70);
  for(let i=0;i<20;i++){const c=i%5,r=Math.floor(i/5),X=40+c*42,Y=60+r*44,na=(c+r)%2,o=[4,9,14,3,19,8][0]===i?0:[4,9,14,19,3,8].indexOf(i);let x=X,y=Y;if(o>=0){const m=es((p*1.35-o*.14)/.4);x+=m*(130+al(i,2)*200);y+=m*(al(i,3)*150-70)+m*6*sin(t*2+i)}s+=bo(x,y,na?16:21,na?K.jaune:K.vert,na?"+":"−",28)}
  return s+fiche(330,206,254,50,"NaCl se dissout",28)},
  t=>{ // familles
  const F=[["CH₃–CH₂–","OH","alcool"],["CH₃–","CHO","aldéhyde"],["CH₃–CO–CH₃","","cétone"],["CH₃–","COOH","acide carboxylique"]],i=Math.floor(t/2.2)%4,q=es(cy(t,2.2)*5),[a,g,n]=F[i];
  let s=R(40,56,520,96,12,K.paper);
  if(i===2)s+=R(248,70,82,68,10,K.or2,`opacity="${q.toFixed(2)}"`)+T(300,120,a,46);else{const w=a.length*24+g.length*30,x=300-w/2;s+=R(x+a.length*24-4,70,g.length*32+16,68,10,K.or2,`opacity="${q.toFixed(2)}"`)+T(x+a.length*24-6,120,a,46,{a:"end"})+T(x+a.length*24+6,120,g,46,{a:"start",c:K.red})}
  return s+T(300,208,n,38,{c:K.or,op:q})+T(300,36,"groupe caractéristique",25,{c:K.soft})},
  t=>{ // chauffage à reflux
  let s=tab()+R(200,196,120,26,5,K.ink)+C(300,209,5,sin(t*4)>0?K.red:"#7a2b1d");
  s+=C(260,150,50,K.glass,K.line,5)+P("M213 158A50 50 0 0 0 307 158Z",K.or2)+R(246,20,28,86,4,"rgba(165,205,230,.8)",`stroke="${K.line}" stroke-width="4"`)+R(253,8,14,102,2,K.wall);
  for(let i=0;i<5;i++){const q=cy(t+i*.5,2);s+=C(236+i*12,190-q*30,3+q*3,"#fff",0,0,'opacity=".8"');}
  for(let i=0;i<3;i++){const q=cy(t+i*.8,2.4);s+=q<.5?C(260+4*sin(t*4+i),130-q*2*95,5,"#fff",K.line,2):C(256,36+(q-.5)*2*95,5,K.or,0)}
  s+=A(330,64,282,64,K.bl,4)+T(338,56,"eau froide",25,{a:"start",c:K.bl});
  return s+fiche(376,120,206,62,"rendement η",29,K.or)},
  t=>{ // combustion et liaisons
  const f=i=>1+.12*sin(t*9+i),k=es(cy(t,5)/.4),q=es((cy(t,5)-.45)/.3);let s=tab();
  s+=R(80,178,70,44,6,K.soft)+P(`M115 ${f1(178-120*f(0))}Q170 130 146 172Q130 184 84 172Q58 130 115 ${f1(178-120*f(0))}Z`,K.or)+P(`M115 ${f1(176-70*f(2))}Q142 146 130 172Q115 180 100 172Q86 146 115 ${f1(176-70*f(2))}Z`,K.jaune);
  for(let i=0;i<3;i++){const u=cy(t+i*.4,1.2);s+=P(`M${190+u*46} ${90+i*34}q10 -10 20 0t20 0`,0,K.red,5,`opacity="${(1-u).toFixed(2)}"`)}
  s+=T(440,34,"énergie des liaisons",27)+R(330,196-70*k,84,70*k,4,K.bl,`stroke="${K.ink}" stroke-width="3"`)+R(462,196-140*q,84,140*q,4,K.or,`stroke="${K.ink}" stroke-width="3"`);
  return s+R(310,196,260,4,0,K.ink)+T(372,258,"rompues",26,{h:0,w:700})+T(504,258,"formées",26,{h:0,w:700})} ],
[ t=>{ // échange de proton
  const p=cy(t,5),m=p<.5?es((p-.1)/.3):1-es((p-.6)/.3),x=178+244*m,y=112-70*sin(m*PI);
  return bo(120,120,54,K.red,"A",50)+bo(480,120,54,K.bl,"B",50)+P("M190 70Q300 -14 410 70",0,K.soft,3,'stroke-dasharray="5 9"')+bo(x,y,25,K.jaune,"H⁺",25)+T(120,212,m<.5?"acide":"base conjuguée",28)+T(480,212,m<.5?"base":"acide conjugué",28)+T(300,250,"transfert d'un ion H⁺",27,{c:K.or})},
  t=>{ // pH-mètre
  const pH=3-2*es(tri(t/3)),n=Math.round(4+34*(Math.pow(10,-pH)*10));let s=tab(),b="";
  for(let i=0;i<Math.min(38,n);i++)b+=C(78+al(i,2)*144+4*sin(t*3+i),116+al(i,3)*94+4*cos(t*2+i),6,K.red,K.ink,2);
  s+=bech(150,220,170,160,.7,"#bcdcec",b)+R(142,20,18,150,8,K.paper,`stroke="${K.line}" stroke-width="3"`)+C(151,170,12,K.bl2,K.line)+P("M151 20Q160 2 250 12T350 60",0,K.ink,4);
  return s+R(330,46,246,84,12,K.paper)+R(348,60,210,56,6,K.ink)+T(453,100,"pH = "+fr(pH),36,{c:K.or2,h:0})+T(453,186,"pH = −log[H₃O⁺]",30,{c:K.or})},
  t=>{ // courbe de titrage pH-métrique
  const p=cl(cy(t,6)/.85),F=x=>150-62*Math.tanh((x-390)/16)-(x-390)*.09,x=230+p*320;let s=tab();
  s=R(60,14+100*p,18,120-100*p,0,K.bl2)+P("M58 8V134h22V8",K.glass,K.line,4)+R(50,134,38,12,4,K.ink)+(p<1?C(69,152+cy(t,.4)*18,5,K.bl):"")+bech(69,250,96,76,.5+.25*p,x>390?"rgba(238,132,52,.5)":"rgba(165,205,230,.8)");
  return s+axes(214,234,366,214,"V","pH")+P(pl(F,230,x,90),0,K.or,6)+C(x,F(x),9,K.or,K.ink)+(x>390?L(390,F(390),390,234,K.red,3,'stroke-dasharray="6 7"')+C(390,F(390),8,K.red)+T(424,F(390)+30,"E",32,{c:K.red}):"")},
  t=>{ // cinétique
  const p=cl(cy(t,6)/.85),F=k=>x=>46+158*(1-Math.exp(-(x-70)/k)),x=70+p*340;let s=axes(60,226,390,204,"temps","[A]")+P(pl(F(120),70,x),0,K.bl,6)+P(pl(F(45),70,x),0,K.red,6);
  const h=70+120*Math.LN2;if(x>h)s+=L(h,226,h,125,K.bl,3,'stroke-dasharray="6 7"')+L(60,125,h,125,K.bl,3,'stroke-dasharray="6 7"')+T(h+34,212,it("t")+ind("1/2"),28,{c:K.bl});
  return s+T(520,70,"chaud",29,{c:K.red})+T(520,102,"= rapide",25,{c:K.red})+T(520,160,"froid",29,{c:K.bl})+T(520,192,"= lent",25,{c:K.bl})},
  t=>{ // flèche courbe
  const p=cy(t,6),a=es(p/.35),m=es((p-.45)/.3),D=260;let s="";
  const x=110+92*m,cx=330,lx=446+70*m;
  s+=(m<.5?L(cx+30,130,lx-30,130,K.ink,7):"")+(m>=.5?L(x+36,130,cx-30,130,K.ink,7):"")+bo(cx,130,34,K.ink,"C",36)+bo(lx,130,30,K.vert,"Cl",27)+bo(x,130,32,K.red,"HO",25);
  if(m<.5)s+=C(x+42,122,5,K.ink)+C(x+42,138,5,K.ink);
  if(m<.1)s+=P("M158 108Q220 30 306 92",0,K.or,6,`stroke-dasharray="${D}" stroke-dashoffset="${f1(D*(1-a))}"`)+(a>.95?P("M311 96l-20 -2l12 -14z",K.or):"")+P("M388 112Q416 56 440 92",0,K.or,6,`stroke-dasharray="110" stroke-dashoffset="${f1(110*(1-a))}"`)+(a>.95?P("M446 98l-18 -6l14 -10z",K.or):"");
  return s+T(110,56,m<.5?"⊖":"",30,{c:K.red})+T(lx,84,m>=.5?"⊖":"",30,{c:K.vert})+fiche(110,200,380,52,m<.1?"un doublet attaque…":"acte élémentaire",29,K.or)},
  t=>{ // décroissance radioactive
  const u=cy(t,8)*4;let s="";for(let i=0;i<48;i++){const v=-Math.log2(1-(RG[i]+.5)/48),m=u>v;s+=C(38+(i%8)*28,48+Math.floor(i/8)*32,11,m?K.wall2:K.or,K.ink,2.5);if(u>v&&u-v<.3)s+=C(38+(i%8)*28,48+Math.floor(i/8)*32,12+60*(u-v),"none",K.red,3)}
  const F=x=>40+176*(1-Math.pow(2,-(x-310)/62)),x=310+u*62;s+=axes(300,222,284,206,"t",it("N"))+P(pl(F,310,x),0,K.or,6)+C(x,F(x),8,K.or,K.ink);
  if(u>1)s+=L(372,222,372,F(372),K.soft,3,'stroke-dasharray="6 7"')+L(300,F(372),372,F(372),K.soft,3,'stroke-dasharray="6 7"')+T(376,254,it("t")+ind("1/2"),28,{c:K.red});return s},
  t=>{ // pile
  let s=tab();s+=bech(150,220,150,120,.7,"rgba(200,215,222,.9)")+bech(400,220,150,120,.7,"rgba(47,127,189,.65)")+R(108,78,28,122,3,"#9fb2bc",`stroke="${K.ink}" stroke-width="3"`)+R(414,78,28,122,3,"#c9743c",`stroke="${K.ink}" stroke-width="3"`);
  s+=P("M186 190V104q0 -14 14 -14H350q14 0 14 14V190",0,K.or2,18)+P("M122 78V30H428V78",0,K.ink,5)+C(275,30,20,K.jaune,K.ink,4)+C(275,30,30+3*sin(t*5),"rgba(242,207,99,.35)");
  for(let i=0;i<7;i++){const q=cy(t*.35+i/7,1)*402,x=q<48?122:q<354?122+q-48:428,y=q<48?78-q:q<354?30:q-354+30;s+=C(x,y,7,K.bl,"#fff",2)}
  s+=A(170,12,215,12,K.bl,4)+T(140,20,"e⁻",27,{c:K.bl});return s+T(122,262,"Zn (−)",27,{h:0})+T(428,262,"Cu (+)",27,{h:0})+T(538,130,"spontané",23,{c:K.or})},
  t=>{ // prédominance et distribution
  const u=es(tri(t/3.4)),x=60+u*480,F=a=>x=>180-120/(1+Math.pow(10,a*(x-300)/70));let s=axes(50,186,526,160,"","%")+P(pl(F(1),60,550,80),0,K.red,6)+P(pl(F(-1),60,550,80),0,K.bl,6)+L(x,40,x,186,K.or,5)+C(x,F(1)(x),8,K.red,K.ink)+C(x,F(-1)(x),8,K.bl,K.ink)+L(300,120,300,186,K.soft,3,'stroke-dasharray="6 7"');
  return s+R(50,200,250,46,6,`rgba(212,73,47,${x<300?.85:.3})`)+R(300,200,250,46,6,`rgba(75,145,195,${x>=300?.95:.3})`)+T(175,233,"AH domine",28,{c:x<300?"#fff":K.ink})+T(425,233,"A⁻ domine",28,{c:x>=300?"#fff":K.ink})+T(330,30,"p"+it("K")+ind("A"),28)+T(576,232,"pH",22)},
  t=>{ // électrolyse de l'eau
  let s=tab(),b="";for(let i=0;i<14;i++){const q=cy(t*.8+al(i,2)*2,2)/1;b+=C(146+al(i,3)*30,206-q*118,5+al(i,2)*3,"#fff",K.line,2)}for(let i=0;i<7;i++){const q=cy(t*.8+al(i,2)*2,2);b+=C(256+al(i,3)*30,206-q*118,5+al(i,2)*3,"#fff",K.line,2)}
  s+=bech(215,220,230,150,.82,"rgba(165,205,230,.75)",R(152,110,16,96,3,K.ink)+R(262,110,16,96,3,K.ink)+b)+P("M160 110V34H190M270 110V34H240",0,K.ink,5)+C(215,34,25,K.paper,K.ink,4)+T(215,44,"G",30);
  return s+T(78,64,"2 H₂",30,{c:K.bl})+T(352,64,"O₂",30,{c:K.red})+fiche(400,96,180,60,"forcé !",32,K.or)+T(490,192,"un courant impose",22,{h:0,w:600,c:K.soft})+T(490,214,"le sens",22,{h:0,w:600,c:K.soft})},
  t=>{ // stratégie de synthèse
  const i=Math.floor(t/1.8)%3,N=["protéger","transformer","déprotéger"];
  let s=P("M150 126L190 102L230 126L270 102L310 126L350 102L384 122",0,K.ink,7)+L(185,100,185,56,K.ink,6)+L(196,100,196,56,K.ink,6)+T(190,48,"O",36,{c:K.red})+T(i<2?404:416,134,i===2?"OH":"O",36,{c:K.red});
  if(i<2)s+=P("M424 120L456 104L486 120",0,K.ink,7);
  if(i<2)s+=C(190,72,58,"rgba(61,139,110,.22)",K.vert,5,'stroke-dasharray="10 9"');
  N.forEach((n,k)=>{s+=R(18+k*192,190,180,54,10,k===i?K.or:K.paper)+T(108+k*192,226,n,28,{c:k===i?"#fff":K.soft})});return s} ]
],[ /* ---------- MOUVEMENT ---------- */
[ t=>{ // chronophotographie et vecteur vitesse
  const p=cy(t,5),X=u=>50+u*480,Y=u=>70+200*Math.pow(u-.5,2)*2.2-10,n=Math.floor(p*9);let s=P(pl(x=>Y((x-50)/480),50,530),0,K.soft,3,'stroke-dasharray="5 9"');
  for(let i=0;i<=n;i++)s+=C(X(i/9),Y(i/9),8,K.bl,K.ink,2.5);const d=.01,u=p,vx=X(u+d)-X(u),vy=Y(u+d)-Y(u),l=Math.hypot(vx,vy);
  s+=C(X(u),Y(u),18,K.or,K.ink)+A(X(u),Y(u),X(u)+vx/l*92,Y(u)+vy/l*92)+V(X(u)+vx/l*92,Y(u)+vy/l*92+(vy>0?42:-14),"v");return s+T(300,256,"trajectoire dans un référentiel",27)},
  t=>{ // poids et réaction
  const a=es(cy(t,5)*3),b=es(cy(t,5)*3-1);let s=tab()+R(150,150,130,72,8,K.bl,`stroke="${K.ink}" stroke-width="4"`)+L(215,150,215,222,K.or2,12);
  s+=C(215,186,6,K.ink)+A(215,186,215,186+72*a,K.red)+V(252,266,"P",a>.5?"#fff":"none")+A(215,186,215,186-110*b,K.vert)+(b>.6?V(250,92,"R",K.vert):"");
  return s+fiche(350,60,226,60,"une force =",30)+T(463,160,"un vecteur",33,{c:K.or})+T(463,196,"direction, sens, valeur",22,{h:0,w:600,c:K.soft})},
  t=>{ // principe d'inertie : palet
  const x=20+cy(t,4)*520;let s=R(0,190,600,80,0,"#eaf5fa")+L(0,190,600,190,K.line,4);for(let i=0;i<6;i++){const X=60+i*92;if(X<x)s+=R(X-20,168,40,20,6,"rgba(33,52,61,.22)")}
  s+=R(x-28,162,56,28,8,K.ink)+A(x,150,x+92,150,K.red)+V(x+60,134,"v");return s+fiche(150,20,300,56,"forces compensées",30)+T(300,246,"vitesse constante, tout droit",29,{c:K.or})} ],
[ t=>{ // champ électrique
  let s="";for(let k=-3;k<=3;k++){const h=k*36,d=`M170 135Q300 ${f1(135+h*1.9)} 430 135`;s+=P(d,0,K.soft,4)+P(d,0,K.or,5,`stroke-dasharray="18 60" stroke-dashoffset="${f1(-t*46+k*17)}"`)}
  for(const a of[120,155,180,205,240]){const r=a*PI/180;s+=A(170+44*cos(r),135+44*sin(r),170+110*cos(r),135+110*sin(r),K.soft,4)+A(430-104*cos(r),135+104*sin(r),430-44*cos(r),135+44*sin(r),K.soft,4)}
  return s+bo(170,135,36,K.red,"+",52)+bo(430,135,36,K.bl,"−",52)+V(66,74,"E",K.or,"",38)+T(300,265,"lignes de champ",27)},
  t=>{ // pression et profondeur
  const u=es(tri(t/3)),y=56+u*166;let s=R(0,44,330,226,0,K.bl2)+R(0,150,330,120,0,"rgba(47,127,189,.28)")+P(pl(x=>44+4*sin(x/22+t*3),0,330),0,K.bl,5);
  s+=C(130,y,20,K.jaune,K.ink)+[0,1,2,3,4,5,6,7].map(i=>{const r=i*PI/4,l=14+30*u;return A(130+(26+l)*cos(r),y+(26+l)*sin(r),130+24*cos(r),y+24*sin(r),K.red,4)}).join("");
  s+=L(260,46,260,y,K.ink,3)+T(286,(46+y)/2+10,it("h"),32);return s+R(360,40,220,86,12,K.paper)+R(378,54,184,58,6,K.ink)+T(470,95,fr(1+u,2)+" bar",36,{c:K.or2,h:0})+T(470,176,"plus profond,",28)+T(470,210,"plus de pression",28)},
  t=>{ // rôle de la masse
  const u=cl(cy(t,4)/.85),g=(x,y,n)=>{let s=R(x-44,y-34,88,26,4,K.or2,`stroke="${K.ink}" stroke-width="3"`)+C(x-26,y-5,9,K.ink)+C(x+26,y-5,9,K.ink);for(let i=0;i<n;i++)s+=R(x-38+(i%2)*40,y-34-28*(Math.floor(i/2)+1),36,26,3,K.bl,`stroke="${K.ink}" stroke-width="3"`);return s},x1=112+u*u*290,x2=112+u*u*98;
  let s=L(10,112,590,112,K.soft,4)+L(10,232,590,232,K.soft,4)+g(x1,110,1)+g(x2,230,4)+A(x1-104,88,x1-48,88,K.red)+A(x2-104,208,x2-48,208,K.red);
  return s+A(x1+52,92,x1+52+104*u,92,K.vert)+A(x2+52,192,x2+52+35*u,192,K.vert)+T(300,30,"même force, même durée",27)+(u>.3?V(x1+52+50*u,78,"Δv",K.vert)+V(x2+70,180,"Δv",K.vert):"")+T(300,264,"plus lourd : la vitesse varie moins",26)} ],
[ t=>{ // mouvement circulaire uniforme
  const a=t*1.1,x=200+100*cos(a),y=136+100*sin(a);return C(200,136,100,"none",K.soft,3,'stroke-dasharray="6 9"')+C(200,136,5,K.ink)+A(x,y,x-86*sin(a),y+86*cos(a),K.red)+A(x,y,x-66*cos(a),y-66*sin(a),K.vert)+C(x,y,17,K.or,K.ink)+V(x-100*sin(a)+14*cos(a),y+100*cos(a)+12,"v")+V(200+62*cos(a+.38),146+62*sin(a+.38),"a",K.vert)+fiche(368,50,212,96,"",1)+T(474,112,it("a")+" = "+it("v")+"² / "+it("R"),34,{c:K.vert})+T(474,190,"accélération vers",25)+T(474,220,"le centre",25)},
  t=>{ // projectile et Kepler
  const u=cl(cy(t,4)/.9),X=30+u*230,Y=x=>222-4*150*((x-30)/230)*(1-(x-30)/230);let s=R(0,226,290,44,0,K.front)+P(pl(Y,30,X),0,K.soft,4,'stroke-dasharray="4 8"')+C(X,Y(X),13,K.or,K.ink)+(u<.9?A(X,Y(X),X,Y(X)+58,K.vert)+V(X+26,Y(X)+50,"g",K.vert):"")+L(300,10,300,260,K.line,2);
  let M=t*1.3%(2*PI),E=M;for(let i=0;i<6;i++)E=M+.55*sin(E);const cx=448,a=118,b=a*Math.sqrt(1-.3025),px=cx+a*cos(E),py=130+b*sin(E),fx=cx+a*.55;
  s+=`<ellipse cx="${cx}" cy="130" rx="${a}" ry="${f1(b)}" fill="none" stroke="${K.soft}" stroke-width="3" stroke-dasharray="6 8"/>`+C(fx,130,26,K.jaune,K.ink)+L(fx,130,px,py,K.or,4)+C(px,py,12,K.bl,K.ink);return s+T(144,258,"projectile",27)+T(448,258,"lois de Kepler",27)},
  t=>{ // effet Venturi
  const H=x=>84-46*Math.exp(-Math.pow((x-300)/70,2)),D=pl(x=>125-H(x),0,600)+pl(x=>125+H(600-x),0,600).replace(/([ML])([\d.]+)/g,(m,c,v)=>"L"+f1(600-v))+"Z";
  let s=P(D,K.bl2,K.line,5);const N=300,I=[];let S=0;for(let i=0;i<=N;i++){I.push(S);S+=H(i*600/N)/84}
  for(let r=0;r<5;r++)for(let i=0;i<9;i++){const q=((i/9+r*.05+t*.09)%1)*S;let k=I.findIndex(v=>v>q);if(k<0)k=N;const x=k*600/N;s+=C(x,125+(r-2)/2.6*H(x),6,K.bl,"#fff",2)}
  return s+A(60,125,112,125,K.red)+A(250,125,356,125,K.red)+V(86,32,"v")+V(300,72,"v")+T(300,246,"plus étroit : plus vite, pression plus basse",26)} ]
],[ /* ---------- ÉNERGIE ---------- */
[],
[ t=>{ // source réelle et effet Joule
  let s=P("M90 60H510V210H90Z",0,K.ink,5)+R(60,92,60,88,6,K.paper,`stroke="${K.ink}" stroke-width="4"`)+T(90,122,"+",34,{c:K.red})+T(90,172,"−",34,{c:K.bl});
  for(let i=0;i<3;i++){const q=cy(t+i*.5,1.5);s+=P(`M${466+i*34} ${88-q*36}q-9 -9 0 -18t0 -18`,0,K.red,4,`opacity="${(1-q).toFixed(2)}"`)}
  s+=R(488,100,44,74,4,K.or,`stroke="${K.ink}" stroke-width="4"`);const S=1140;for(let i=0;i<14;i++){let q=(i/14+t*.07)%1*S,x,y;if(q<420){x=90+q;y=60}else if(q<570){x=510;y=60+q-420}else if(q<990){x=510-(q-570);y=210}else{x=90;y=210-(q-990)}if(!(x===90&&y>90&&y<182)&&!(x===510&&y>98&&y<176))s+=C(x,y,7,K.jaune,K.ink,2)}
  return s+T(300,116,it("P = U × I"),40,{c:K.or})+T(300,162,it("U = E − r I"),34)+T(300,254,"une partie chauffe : effet Joule",26)},
  t=>{ // énergie mécanique
  const a=.95*cos(t*2),x=170+150*sin(a),y=18+150*cos(a),h=(168-y)/(150*(1-cos(.95)));let s=R(130,6,80,12,3,K.ink)+L(170,18,x,y,K.soft,4)+P(`M${f1(170-150*sin(.95))} ${f1(18+150*cos(.95))}A150 150 0 0 0 ${f1(170+150*sin(.95))} ${f1(18+150*cos(.95))}`,0,K.soft,2,'stroke-dasharray="5 8"')+C(x,y,20,K.or,K.ink);
  const b=(X,v,c,n)=>R(X,206-150*v,56,150*v,4,c,`stroke="${K.ink}" stroke-width="3"`)+T(X+28,240,n,26);s+=b(350,1-h,K.red,"E"+ind("c"))+b(430,h,K.bl,"E"+ind("pp"));return s+R(510,56,56,150*(1-h),0,K.red)+R(510,56+150*(1-h),56,150*h,0,K.bl)+R(510,56,56,150,4,"none",`stroke="${K.ink}" stroke-width="3"`)+T(538,240,"E"+ind("m"),26)+T(170,240,"sans frottement",26)+T(538,40,"constante",24,{c:K.or})} ],
[ t=>{ // gaz parfait
  const u=es(tri(t/3)),w=230-110*u,n=16;let s=R(40,60,w,130,0,"rgba(165,205,230,.6)");
  for(let i=0;i<n;i++){const X=54+tri(al(i,2)*2+t*(.5+al(i,3))*200/w)*(w-28),Y=74+tri(al(i,3)*2+t*(.6+al(i,2)*.8))*102;s+=C(X,Y,8,K.or,K.ink,2.5)}
  s+=P("M280 58H40V192H280",0,K.line,6)+R(40+w,58,16,134,3,K.ink)+R(56+w,116,70,16,3,K.soft);
  return s+R(400,34,176,92,12,K.paper)+R(414,50,148,58,6,K.ink)+T(488,90,fr(230/w,2)+" bar",31,{c:K.or2,h:0})+T(488,176,it("pV = nRT"),33,{c:K.or})+T(160,238,u>.5?"volume plus petit":"volume plus grand",27)},
  t=>{ // premier principe : café qui refroidit
  const p=cl(cy(t,7)/.9),e=Math.exp(-p*3.2),F=x=>54+128*(1-Math.exp(-(x-330)/72)),x=330+p*220;let s=R(0,222,290,20,0,K.top)+R(0,240,290,30,0,K.front);
  s+=P("M70 110H200V190Q200 220 170 220H100Q70 220 70 190Z",K.paper,K.ink,4)+P("M200 126q40 0 36 30t-40 30",0,K.ink,7)+R(78,116,114,22,4,`rgb(${Math.round(120+90*e)},${Math.round(78-10*e)},50)`);
  for(let i=0;i<3;i++){const q=cy(t+i*.6,1.8);s+=P(`M${100+i*36} ${100-q*60}q-10 -10 0 -20t0 -20`,0,K.red,5,`opacity="${((1-q)*e).toFixed(2)}"`)}
  s+=A(62,170,62-44*e-6,170,K.red)+T(32,150,it("Q"),32,{c:K.red});return s+axes(320,222,264,196,"t",it("T"))+L(320,190,570,190,K.bl,3,'stroke-dasharray="6 7"')+P(pl(F,330,x),0,K.or,6)+C(x,F(x),8,K.or,K.ink)+T(462,58,"Δ"+it("U")+" = "+it("W")+" + "+it("Q"),28,{c:K.or})+T(560,212,"T ext.",22,{c:K.bl,a:"end"})} ]
],[ /* ---------- ONDES ---------- */
[ t=>{ // son
  let s=P("M20 90h34l44 -36v150l-44 -36h-34z",K.ink);const w=6*sin(t*8);s+=P(`M98 ${70}q${f1(16+w)} 59 0 118`,K.soft,K.ink,4);
  for(let i=0;i<34;i++)for(let r=0;r<4;r++){const x=128+i*7.2;s+=C(x+9*sin(t*8-x*.075),84+r*32,3.4,K.bl)}
  s+=R(392,12,192,196,10,K.ink)+P(pl(x=>88-52*sin((x-392)*.0655),400,576),0,K.jaune,5)+L(416,184,512,184,K.or,4)+L(416,176,416,192,K.or,4)+L(512,176,512,192,K.or,4)+T(464,174,"période T",25,{c:K.or2});
  return s+T(240,250,"l'air vibre de proche en proche",26)},
  t=>{ // réfraction + dispersion
  const i=(25+35*es(tri(t/3)))*PI/180,r=Math.asin(sin(i)/1.5),O=[200,130];let s=R(0,130,400,140,0,"rgba(75,145,195,.35)")+L(0,130,400,130,K.line,4)+L(200,10,200,262,K.soft,3,'stroke-dasharray="7 8"');
  s+=L(O[0]-140*sin(i)*1,130-140*cos(i),200,130,K.red,7)+L(200,130,200+140*sin(r),130+140*cos(r),K.red,7)+A(200-140*sin(i),130-140*cos(i),200-62*sin(i),130-62*cos(i),K.red,7);
  s+=T(200-52*sin(i/2)-14,130-62*cos(i/2),it("i")+ind("1"),28)+T(200+66*sin(r/2)+14,130+96,it("i")+ind("2"),28)+T(340,116,"air",25)+T(330,166,"verre",25);
  const c=["#d4492f","#ee8434","#f2cf63","#3d8b6e","#4b91c3","#8a6bb8"];s+=P("M490 70L540 160H440Z","rgba(255,255,255,.7)",K.line,5)+L(415,140,466,122,"#fff",8);c.forEach((k,j)=>s+=L(512,112,590,120+j*13,k,7));return s+T(505,232,"dispersion",26)},
  t=>{ // loi des nœuds
  let s=P("M60 60H540V215H60ZM300 60V215",0,K.ink,5)+R(38,104,44,64,5,K.paper,`stroke="${K.ink}" stroke-width="4"`)+T(60,132,"+",28,{c:K.red})+T(60,162,"−",28,{c:K.bl})+R(281,102,38,72,4,K.or,`stroke="${K.ink}" stroke-width="4"`)+R(521,102,38,72,4,K.bl,`stroke="${K.ink}" stroke-width="4"`)+C(300,60,9,K.red);
  for(let i=0;i<12;i++){const q=(i/12+t*.12)%1,X=60+q*240;s+=C(X,60,7,K.jaune,K.ink,2)}
  for(let i=0;i<6;i++){const q=(i/6+t*.12)%1*395,v=(i/6+.08+t*.12)%1*155;s+=q<240?C(300+q,60,7,K.jaune,K.ink,2):(60+q-240<98||60+q-240>178)?C(540,60+q-240,7,K.jaune,K.ink,2):"";s+=(v<38||v>118)?C(300,60+v,7,K.jaune,K.ink,2):""}
  return s+T(170,42,it("I"),32,{c:K.red})+T(420,42,it("I")+ind("2"),32,{c:K.red})+T(344,98,it("I")+ind("1"),32,{c:K.red})+T(430,196,it("I")+" = "+it("I")+ind("1")+`<tspan dy="-.19em"> + ${it("I")}</tspan>`+ind("2"),34,{c:K.or})+T(170,196,it("U = R I"),32)} ],
[ t=>{ // onde progressive
  const F=x=>110-44*sin(x*2*PI/200-t*3);let s=P(pl(F,20,580,90),0,K.or,8);const x0=290;s+=L(x0,F(x0),x0,110,K.soft,2,'stroke-dasharray="4 6"')+C(x0,F(x0),12,K.bl,K.ink);
  const c=((t*3/(2*PI)*200+50)%200)+60;s+=L(c,198,c+200,198,K.red,5)+L(c,188,c,208,K.red,5)+L(c+200,188,c+200,208,K.red,5)+T(c+100,188,"longueur d'onde λ",26,{c:K.red})+A(470,34,560,34,K.ink,5)+T(436,42,it("v"),30);return s+T(300,248,it("v")+" = λ / "+it("T"),34,{c:K.or})},
  t=>{ // lentille + synthèse additive
  const d=100+42*es(tri(t/3)),f=62,q=1/(1/f-1/d),X=175,h=44,H=h*q/d;let s=L(0,130,400,130,K.soft,3)+P(`M${X} 36V224`,0,K.bl,6)+P(`M${X-10} 48L${X} 32L${X+10} 48M${X-10} 212L${X} 228L${X+10} 212`,0,K.bl,6);
  s+=L(X-d,130-h,X,130-h,K.jaune,5)+L(X,130-h,X+q,130+H,K.jaune,5)+L(X-d,130-h,X+q,130+H,K.jaune,5)+A(X-d,130,X-d,130-h,K.red,7)+A(X+q,130,X+q,130+H,K.vert,7)+C(X+f,130,5,K.ink)+T(X+f,162,"F′",25);
  const m=16+12*sin(t);s+=R(418,28,172,172,10,"#10181c")+`<g style="mix-blend-mode:screen">${[["#ff0000",0],["#00ff00",1],["#0000ff",2]].map(([c,i])=>C(504+(28+m*.3)*cos(i*2.094-PI/2),118+(28+m*.3)*sin(i*2.094-PI/2),44,c,0,0,'style="mix-blend-mode:screen"')).join("")}</g>`;
  return s+T(190,260,"image et conjugaison",26)+T(504,234,"couleurs",27)},
  t=>{ // niveaux d'énergie
  const p=cy(t,4),up=p<.5,m=es((p-.18)/.16)-es((p-.66)/.12),y=200-120*m;let s=A(60,236,60,20,K.ink,4)+T(96,40,it("E"),32)+L(110,200,330,200,K.ink,6)+L(110,80,330,80,K.ink,6)+T(364,210,it("E")+ind("1"),30)+T(364,90,it("E")+ind("2"),30);
  const w=(x,o)=>P(pl(X=>140+14*sin((X-x)*.32)*Math.exp(-Math.pow((X-x)/26,2)),x-60,x+60),0,K.red,5,`opacity="${o}"`);if(p<.24)s+=w(20+p/.24*190,1);if(p>.68)s+=w(230+(p-.68)/.32*330,1);
  return s+C(220,y,15,K.jaune,K.ink)+fiche(410,28,176,60,"Δ"+it("E")+" = "+it("h")+" ν",32,K.or)+T(496,218,up?"absorption":"émission",30,{c:K.red})} ],
[ t=>{ // fentes d'Young
  let s="";const ph=(t*34)%26;for(let i=0;i<7;i++){const x=ph+i*26-10;if(x<172&&x>0)s+=L(x,20,x,220,K.bl,4)}
  for(const y of[92,148])for(let i=0;i<14;i++){const r=ph+i*26;if(r<330&&r>4){const a=PI/2.7;s+=P(`M${f1(180+r*cos(a))} ${f1(y-r*sin(a))}A${f1(r)} ${f1(r)} 0 0 1 ${f1(180+r*cos(a))} ${f1(y+r*sin(a))}`,0,y<100?K.bl:K.vert,3,`opacity="${(.85-r/480).toFixed(2)}"`)}}
  s+=R(174,0,12,84,0,K.ink)+R(174,100,12,40,0,K.ink)+R(174,156,12,114,0,K.ink)+R(478,0,122,270,0,K.wall)+R(478,8,26,226,0,"#10181c");
  for(let y=10;y<232;y+=4){const I=Math.pow(cos((y-120)*.075),2)*Math.exp(-Math.pow((y-120)/90,2));s+=R(480,y,22,4.4,0,`rgba(255,90,60,${I.toFixed(2)})`)}
  s+=R(0,234,600,36,0,K.wall2);
  return s+T(300,260,"diffraction puis interférences",26)+T(548,130,"franges",24)},
  t=>{ // lunette afocale
  const a=.06+.05*sin(t*.9),x1=120,x2=430,f=230,g=80,Y=130+f*a;let s=L(0,130,600,130,K.soft,2,'stroke-dasharray="8 8"');
  const o=t*60%40;for(const h of[-52,0,52]){const y1=130+h,y0=y1-a*120,k=(Y-y1)/f,y2=y1+k*(x2-x1);s+=L(0,y0,x1,y1,K.or,4)+L(x1,y1,x2,y2,K.or,4);const b=(130-(130+0)-(Y-130))/-g*-1;s+=L(x2,y2,600,y2+(-(Y-130)/g)*170,K.or,4)}
  s+=L(x1,46,x1,214,K.bl,6)+P("M110 58L120 42L130 58M110 202L120 218L130 202",0,K.bl,6)+L(x2,76,x2,184,K.bl,6)+P("M420 88L430 72L440 88M420 172L430 188L440 172",0,K.bl,6)+C(350,130,5,K.ink);
  return s+T(120,30,"objectif",26)+T(430,58,"oculaire",26)+T(300,256,"grossissement "+it("G")+" = α′ / α",29,{c:K.or})},
  t=>{ // effet photoélectrique
  const b=Math.floor(t/3)%2,p=cy(t,3),c=b?K.mauve:K.red;let s=R(60,176,480,46,8,K.line,`stroke="${K.ink}" stroke-width="4"`);for(let i=0;i<9;i++)s+=C(92+i*52,200,9,K.jaune,K.ink,2.5);
  if(p<.4){const q=p/.4,x=70+q*200,y=30+q*140;s+=G(x,y,P(pl(X=>12*sin(X*(b?.6:.3))*Math.exp(-X*X/900),-55,55),0,c,6),"rotate(35)")}
  else if(b){const q=(p-.4)/.6;s+=C(300+q*190,172-q*150,11,K.jaune,K.ink)+A(300+q*190+10,172-q*150-8,300+q*190+48,172-q*150-38,K.red,5)}
  return s+T(130,130,b?"UV":"rouge",30,{c})+T(300,256,b?"un électron est arraché":"photon pas assez énergétique",27,{c:b?K.or:K.soft})+T(480,130,b&&p>.4?"e⁻":"",30)},
  t=>{ // charge du condensateur
  const p=cl(cy(t,6)/.88),u=1-Math.exp(-p*4),F=x=>210-150*(1-Math.exp(-(x-300)/60)),x=300+p*240;let s=P("M50 70H110M176 70H220V118M220 150V214H50V166M50 122V70",0,K.ink,5)+R(110,54,66,32,4,K.or,`stroke="${K.ink}" stroke-width="4"`)+T(143,44,"R",28)+C(50,144,24,K.paper,K.ink,4)+T(50,154,"E",28)+L(186,120,254,120,K.ink,7)+L(186,148,254,148,K.ink,7)+T(168,144,"C",28);
  for(let i=0;i<Math.round(u*5);i++)s+=T(194+i*13,112,"+",26,{c:K.red})+T(194+i*13,174,"−",26,{c:K.bl});
  return s+axes(290,226,290,208,"t",it("u")+ind("C"))+L(290,60,560,60,K.soft,3,'stroke-dasharray="6 7"')+T(576,52,it("E"),26)+P(pl(F,300,x),0,K.or,6)+C(x,F(x),8,K.or,K.ink)+L(360,F(360),360,226,K.red,3,'stroke-dasharray="6 7"')+T(372,256,"τ = RC",28,{c:K.red})} ]
],[ /* ---------- MESURE ---------- */
[ t=>{ // histogramme
  const n=Math.floor(cy(t,8)*46),H=Array(9).fill(0),z=[4,3,5,4,2,4,5,6,3,4,5,4,3,1,4,5,3,4,7,5,4,3,6,4,5,2,4,3,5,4,6,4,3,5,4];let s=tab();for(let i=0;i<Math.min(n,35);i++){const k=z[i],y=206-H[k]*17;H[k]++;s+=R(62+k*50,y,44,15,3,K.or,`stroke="${K.ink}" stroke-width="2.5"`)}
  const x=62+4.1*50+22;return s+(n>34?L(x,18,x,222,K.red,4,'stroke-dasharray="8 7"')+T(x+16,34,"moyenne",27,{c:K.red,a:"start"}):T(300,34,"on répète la mesure",27))+T(290,262,"valeurs mesurées",25,{h:0})} ],
[ t=>{ // type B : une seule lecture
  const x=286+3*sin(t*.8);let s=R(30,130,540,86,8,"#fff3d6",`stroke="${K.edge}" stroke-width="4"`);for(let i=0;i<=20;i++)s+=L(60+i*24,132,60+i*24,132+(i%5?20:38),K.ink,i%5?3:5);for(let i=0;i<=4;i++)s+=T(60+i*120,204,i+10,28,{h:0});
  s+=R(60,88,x-60,40,4,K.bl,`stroke="${K.ink}" stroke-width="3"`);const k=12*es(tri(t/2));s+=R(x-6-k,60,2*k+12,72,3,"rgba(238,132,52,.45)")+L(x,56,x,136,K.red,4);return s+T(300,40,"une seule lecture, mais une incertitude",26)+T(300,254,it("u")+"(ℓ) évaluée avec la graduation",28,{c:K.or})} ],
[ t=>{ // comparaison à la référence
  const d=170*sin(t*.7),X=300+d,u=55,z=Math.abs(d)/u,ok=z<=2;let s=L(40,140,560,140,K.ink,4)+L(300,62,300,176,K.red,5)+T(300,50,"référence",27,{c:K.red})+R(X-2*u,122,4*u,36,6,"rgba(238,132,52,.25)")+R(X-u,122,2*u,36,6,"rgba(238,132,52,.55)")+C(X,140,11,K.or,K.ink);
  return s+fiche(40,190,330,60,"|"+it("x")+" − "+it("x")+ind("ref")+`<tspan dy="-.19em">| / ${it("u")}(${it("x")}) = ${fr(z)}</tspan>`,29)+T(480,230,ok?"compatible":"à discuter",31,{c:ok?K.vert:K.red})} ]
]];
const DECOR=R(0,0,600,270,0,K.wall)+R(0,175,600,95,0,K.wall2);
/* Dessins propres à un chapitre, quand une partie du BO couvre plusieurs chapitres */
const lent=(X,h)=>P(`M${X} ${130-h}V${130+h}`,0,K.bl,6)+P(`M${X-10} ${142-h}L${X} ${126-h}L${X+10} ${142-h}M${X-10} ${118+h}L${X} ${134+h}L${X+10} ${118+h}`,0,K.bl,6);
const SX={
s2:t=>{let s=tab(),b="";const k=(x,n,c)=>{let r="";for(let i=0;i<n;i++)r+=C(x-52+al(i,2)*104+3*sin(t*3+i),112+al(i,3)*96+3*cos(t*2+i),8,typeof c=="string"?c:c[i%2],K.ink,2);return r};s+=bech(110,220,130,150,.76,"rgba(165,205,230,.45)",k(110,18,K.bl))+bech(300,220,130,150,.76,"rgba(165,205,230,.45)",k(300,18,[K.bl,K.or]));
 s+=bech(490,220,130,150,.4,"rgba(75,145,195,.55)")+R(425,100+3*sin(t*2),130,60,6,"rgba(242,207,99,.9)");return s+T(110,46,"corps pur",26)+T(300,30,"mélange",26)+T(300,56,"homogène",24)+T(490,30,"mélange",26)+T(490,56,"hétérogène",24)},
s7:t=>{const p=es((cy(t,6)-.35)/.3);let s=C(180,130,108,"rgba(75,145,195,.2)")+noy(180,130,10,23);for(let i=0;i<10;i++){const a=i*2.4+t*.6,r=60+(i%3)*18;s+=C(180+r*cos(a),130+r*sin(a),7,K.jaune,K.ink,2.5)}s+=C(270+190*p,70-40*sin(p*PI),8,K.jaune,K.ink,2.5)+T(470,p>.9?46:-20,"e⁻",26);
 return s+fiche(370,96,196,96,"",1)+T(424,132,"23",27)+T(424,172,"11",27)+T(488,162,p>.9?"Na⁺":"Na",52,{c:K.or})+T(468,232,p>.9?"ion : un électron perdu":"atome neutre",25)},
s10:t=>{const T0=es(tri(t/3)),c=["#8a6bb8","#4b6fd3","#3aa0c9","#3d9a5e","#e8d24a","#ee8434","#d4402f"];let g=c.map((k,i)=>`<stop offset="${i/6}" stop-color="${k}"/>`).join(""),s=`<defs><linearGradient id="sp10">${g}</linearGradient></defs>`+R(40,40,520,62,6,"#10181c")+R(40,40,520,62,6,"url(#sp10)",`opacity="${(.35+.65*T0).toFixed(2)}"`)+R(40,40,520*(1-T0)*.55,62,6,"#10181c",'opacity=".85"')+R(40,150,520,62,6,"#10181c");
 [[120,"#6d5bd0"],[196,"#3aa0c9"],[330,"#5dbb5a"],[404,"#e8d24a"],[500,"#d4402f"]].forEach(([x,k],i)=>s+=R(x,150,6,62,0,k,`opacity="${(.7+.3*sin(t*3+i)).toFixed(2)}"`));return s+T(300,30,"corps chaud : spectre continu",25)+T(300,142,"gaz excité : spectre de raies",25)+T(300,248,"λ (nm) →",25)},
s11:t=>{const n=Math.floor(cy(t,6)*8);let s=tab();for(let i=0;i<6;i++)if(i<n){const x=62+(i%3)*78,y=184-Math.floor(i/3)*62;s+=R(x-34,y-24,68,56,7,K.or2,`stroke="${K.ink}" stroke-width="3"`);for(let j=0;j<6;j++)s+=C(x-18+(j%3)*18,y-6+Math.floor(j/3)*20,7,K.bl,K.ink,2)}
 return s+T(140,60,"on compte par paquets",24)+fiche(310,60,270,62,"1 mol = 6,02×10²³",28,K.or)+T(445,176,it("n = N / N")+ind("A"),36)},
s15:t=>{const d=112+40*es(tri(t/3)),f=62,q=1/(1/f-1/d),X=190,h=44,H=h*q/d;let s=L(10,130,590,130,K.soft,3)+lent(X,92)+L(X-d,130-h,X,130-h,K.jaune,5)+L(X,130-h,X+q,130+H,K.jaune,5)+L(X-d,130-h,X+q,130+H,K.jaune,5)+A(X-d,130,X-d,130-h,K.red,7)+A(X+q,130,X+q,130+H,K.vert,7)+C(X+f,130,5,K.ink)+T(X+f+4,118,"F′",25);
 s+=C(505,130,62,K.paper,K.ink,5)+P("M452 98Q434 130 452 162",K.bl2,K.ink,4)+P("M560 104Q572 130 560 156",0,K.red,7);return s+T(190,258,"image renversée",26)+T(505,228,"œil réduit",26)},
p1:t=>{const n=1+Math.floor(cy(t,6)*3),M=18;let s=tab()+R(70,176,180,46,10,K.paper,`stroke="${K.ink}" stroke-width="4"`)+R(110,186,100,28,5,K.ink)+T(160,209,fr(n*M,1)+" g",25,{c:K.or2,h:0})+R(60,166,200,10,4,K.metal||K.line);s+=bech(160,166,100,110,.22*n,K.bl2);
 return s+fiche(330,34,240,60,it("m = n × M"),36,K.or)+T(450,138,it("n")+" = "+n+" mol",34)+T(450,180,"M(H₂O) = 18,0 g/mol",25)+T(450,214,it("C = n / V"),32)},
p3:t=>{const p=cy(t,4),x=170+260*es((p-.15)/.6),d=p>.8;let s=C(130,120,58,K.soft,K.ink,4)+T(130,132,d?"Zn²⁺":"Zn",36,{c:"#fff",h:0})+C(470,120,d?58:48,d?"#c9743c":K.bl,K.ink,4)+T(470,132,d?"Cu":"Cu²⁺",36,{c:"#fff",h:0});if(p>.12&&p<.8)s+=C(x,86-40*sin((x-170)/260*PI),13,K.jaune,K.ink)+C(x+4,124-0*sin(x),13,K.jaune,K.ink);
 return s+T(300,40,"2 e⁻",32,{c:K.or})+T(130,214,"réducteur : cède",25)+T(470,214,"oxydant : capte",25)+T(300,252,"Zn + Cu²⁺ → Zn²⁺ + Cu",29)},
p7:t=>{const d=130+70*es(tri(t/3)),f=80,q=1/(1/f-1/d),X=250,h=42,H=h*q/d;let s=L(10,130,590,130,K.soft,3)+lent(X,92)+L(X-d,130-h,X,130-h,K.jaune,5)+L(X,130-h,X+q,130+H,K.jaune,5)+L(X-d,130-h,X+q,130+H,K.jaune,5)+A(X-d,130,X-d,130-h,K.red,7)+A(X+q,130,X+q,130+H,K.vert,7)+C(X+f,130,5,K.ink)+T(X+f,162,"F′",25)+T(X-d-22,120,"A",25)+T(X+q+24,120,"A′",25);
 return s+R(330,8,262,56,8,K.paper)+T(461,46,"1/OA′ − 1/OA = 1/f′",27,{c:K.or})+T(300,258,"on calcule la position de l'image",26)},
p8:t=>{const i=Math.floor(t/2)%3,l=["#ffffff","#ff3b30","#35c759"][i],n=["lumière blanche","lumière rouge","lumière verte"][i],o=i===2?"#1b1414":"#d4402f";let s=R(0,0,600,270,0,"#24384a")+P(`M96 78L250 40V230L96 118Z`,l,0,0,'opacity=".35"')+R(36,72,64,52,8,K.ink,`stroke="${K.line}" stroke-width="4"`)+C(100,98,16,l);
 s+=C(300,150,62,o,"#0b1114",4)+P("M300 92q-26 -8 -40 6q26 14 40 0q14 14 40 0q-14 -14 -40 -6V74",i===2?"#35c759":i===1?"#1b1414":"#3d8b6e","#0b1114",3);if(i<2)s+=A(366,130,460,104,"#ff5a45",7);return s+P("M480 100Q515 66 550 100Q515 134 480 100Z","#fff",K.ink,4)+C(515,100,14,K.bl)+C(515,100,7,K.ink)+T(130,250,n,26,{c:"#fff"})+T(440,226,i===2?"elle paraît noire":"elle paraît rouge",27,{c:K.or2})}
};
return {SC, SX, DECOR};
})();
const fiche = (k, x) => { const [an, ch, t, sc] = LIEU[k]; return {an, ch, t, sc, url: ch ? `chapitre${ch}-${k.split("-")[0]}.html` : "", ...x}; };
const PARCOURS = Object.fromEntries(Object.entries(LIENS).map(([k, l]) => [k, {sc: LIEU[k][3], ici: "Chapitre " + LIEU[k][1], titre: LIEU[k][2], phrase: LIEU[k][4], avant: l.avant.map(([z, quoi, q, r]) => fiche(z, {quoi, q, r})), apres: l.apres.map(([z, sert]) => fiche(z, {sert}))}]));
const calmeP = matchMedia("(prefers-reduced-motion:reduce)"), vusP = new Set();
const peintP = (s, now) => { const d = s.dataset.dessin, [t, n, r] = d.split("-").map(Number); s.innerHTML = DECOR + (SX[d] || SC[t][n][r])(calmeP.matches ? 2.4 : now / 1000); };
const oeilP = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { vusP.add(e.target); peintP(e.target, performance.now()); } else vusP.delete(e.target); }), {rootMargin: "60px"});
let derP = 0; requestAnimationFrame(function b(now) { if (now - derP > 39 && !calmeP.matches) { derP = now; vusP.forEach(s => s.isConnected ? peintP(s, now) : vusP.delete(s)); } requestAnimationFrame(b); });
const dess = d => `<svg viewBox="0 0 600 270" data-dessin="${d}" aria-hidden="true"></svg>`, niv = x => x.an + (x.ch ? " · ch. " + x.ch : ""), teinteP = x => x.an === "Collège" ? "#c3a6e0" : x.an === "2nde" ? "var(--yellow)" : x.an === "1ère spé" ? "var(--teal)" : "var(--coral)";
const lienP = (x, mot, base) => x.url ? `<a class="pc-lien" href="${base + x.url}" target="_blank" rel="noopener">${mot} →</a>` : "";
const test = x => `<details class="pc-test"><summary>${x.q}</summary><p>${x.r}</p></details>`;
/* ---------- le widget : le chapitre au centre, des flèches vers avant et après ---------- */
function initParcours(el, cle, base = "") {
  const P = PARCOURS[cle], T = [...P.avant.map(x => ({...x, s: "avant"})), ...P.apres.map(x => ({...x, s: "apres"}))];
  const carte = (x, i) => `<button class="pc-c" style="--c:${teinteP(x)}" data-i="${i}" aria-pressed="false">${dess(x.sc).replace("<svg ", `<svg preserveAspectRatio="xMidYMid slice" `)}<span><small>${niv(x)}</small><b>${x.t}</b></span></button>`;
  el.innerHTML = `<div class="pc"><svg class="pc-fl" aria-hidden="true"></svg><div class="pc-col"><p>Ce dont tu as besoin</p>${T.map((x, i) => x.s === "avant" ? carte(x, i) : "").join("")}</div><div class="pc-moi"><p>Tu es ici</p><div class="pc-m">${dess(P.sc)}<div><small>${P.ici}</small><b>${P.titre}</b><span>${P.phrase}</span></div></div></div><div class="pc-col"><p>Ce que ça prépare</p>${T.map((x, i) => x.s === "apres" ? carte(x, i) : "").join("")}</div></div><div class="pc-bulle" aria-live="polite"></div>`;
  const boite = el.querySelector(".pc"), svg = el.querySelector(".pc-fl"), bulle = el.querySelector(".pc-bulle"); let choix = -1;
  const trace = () => {
    const B = boite.getBoundingClientRect(), m = el.querySelector(".pc-m").getBoundingClientRect(), large = matchMedia("(min-width:861px)").matches; svg.setAttribute("width", B.width); svg.setAttribute("height", B.height); if (!large) { svg.innerHTML = ""; return; }
    const cs = [...el.querySelectorAll(".pc-c")]; let h = "";
    for (const s of ["avant", "apres"]) { const l = cs.filter(c => T[c.dataset.i].s === s); l.forEach((c, k) => {
      const r = c.getBoundingClientRect(), y = m.top - B.top + m.height * .36 + (k - (l.length - 1) / 2) * 20, yc = r.top - B.top + r.height / 2, av = s === "avant", x1 = av ? r.right - B.left : m.right - B.left, y1 = av ? yc : y, x2 = av ? m.left - B.left : r.left - B.left, y2 = av ? y : yc, w = (x2 - x1) * .5, on = +c.dataset.i === choix;
      h += `<g style="--c:${c.style.getPropertyValue("--c")}" opacity="${choix >= 0 && !on ? .3 : 1}"><path class="${on ? "on" : ""}" d="M${x1 + 3} ${y1}C${x1 + w} ${y1} ${x2 - w - 6} ${y2} ${x2 - 14} ${y2}"/><path class="pt" d="M${x2 - 2} ${y2}l-14 -7.5v15z"/></g>`; }); }
    svg.innerHTML = h;
  };
  const montre = i => { choix = choix === i ? -1 : i; el.querySelectorAll(".pc-c").forEach(c => c.setAttribute("aria-pressed", +c.dataset.i === choix));
    const x = T[choix], et = matchMedia("(max-width:860px)").matches && x && el.querySelector(`.pc-c[data-i="${choix}"]`); (et || boite).after(bulle); bulle.innerHTML = !x ? `<p class="pc-aide">Clique sur un chapitre pour voir le lien avec celui-ci.</p>` : `<div style="--c:${teinteP(x)}"><small>${x.s === "avant" ? "À revoir" : x.an.includes("spé") && cle.startsWith("2nde") ? "Si tu choisis la spé physique-chimie" : "Pour la suite"} · ${niv(x)}</small><b>${x.t}</b><p>${x.quoi || x.sert}</p>${x.q ? "<p class='pc-q'>Teste-toi, puis clique pour voir la réponse :</p>" + test(x) : ""}${lienP(x, x.s === "avant" ? "Revoir ce chapitre" : "Jeter un œil", base)}</div>`; trace(); };
  el.querySelectorAll(".pc-c").forEach(c => c.addEventListener("click", () => montre(+c.dataset.i)));
  el.querySelectorAll("[data-dessin]").forEach(s => oeilP.observe(s)); new ResizeObserver(trace).observe(boite); montre(-1); document.fonts?.ready.then(trace);
}
/* ---------- la barre repliable : fermée au départ, le choix est retenu d'un chapitre à l'autre ---------- */
function initParcoursRepliable(el, cle, base = "") {
  let ouvert = !!window.PARCOURS_OUVERT; try { const m = localStorage.getItem("parcours-ouvert"); if (m) ouvert = m === "1"; } catch (e) {}
  el.innerHTML = `<div class="pr"><button class="pr-t" aria-expanded="false"><span class="pr-i" aria-hidden="true">🧭</span><span class="pr-n"><b>Ce chapitre dans ton parcours</b><span>Ce qu'il faut revoir avant, et à quoi ça va servir</span></span><svg class="pr-v" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></button><div class="pr-p"><div><div class="pr-c"></div></div></div></div>`;
  const pr = el.firstChild, b = pr.querySelector("button"), corps = pr.querySelector(".pr-c"); let fait = false;
  const maj = () => { if (ouvert && !fait) { fait = true; initParcours(corps, cle, base); } pr.classList.toggle("on", ouvert); b.setAttribute("aria-expanded", ouvert); };
  b.addEventListener("click", () => { ouvert = !ouvert; try { localStorage.setItem("parcours-ouvert", ouvert ? "1" : "0"); } catch (e) {} maj(); });
  maj();
}

document.querySelectorAll("[data-parcours]").forEach(el => { const k = el.dataset.parcours; if (!PARCOURS[k]) return; const h = document.querySelector(".page-head h1"); if (h) { const x = h.cloneNode(true); x.querySelector(".ch-num")?.remove(); PARCOURS[k].titre = x.textContent.trim(); } initParcoursRepliable(el, k); });
window.PARCOURS_TOUT = PARCOURS;
})();
