# Versions imprimables des cours (PDF LaTeX)

Les PDF du dossier `imprimables/` sont générés à partir du panneau « Cours » de chaque page.

- `convert.py` : convertit une page du site en fichier LaTeX (encadrés colorés, formules, tableaux, schémas fixes).
- `preambule.tex` : mise en page commune (couleurs pastel, emojis, en-tête, pied de page).
- `build.sh page.html …` : convertit et compile avec XeLaTeX.
- `chapitre1-1ere-manuel.tex` : version faite à la main du chapitre 1 de 1ère spé (avec exemples), modèle de référence.

## Fiches, séries et évaluations d'entraînement

- `outils/fiches/imprime.py page.html …` : fiche, série ou évaluation d'entraînement -> PDF (sujet, et corrigé s'il est dans la page). Sans argument : toutes.
- `outils/fiches/figures.py` : figures à l'échelle, en SVG. `outils/fiches/maths.py` : grandeurs en italique, espaces insécables.
- `fiche.css` : mise en page de la feuille affichée sur le site.
- `outils/fiches/serie-entites-2nde/` : source LaTeX du PDF de la série du chapitre 8 (`xelatex serie-entites-2nde.tex`, deux fois). Ce PDF n'est pas généré par `imprime.py` : si on change la page, modifier aussi le .tex.
- `outils/fiches/serie-atome-2nde/` : même principe pour la série du chapitre 7.
- `outils/fiches/serie-transformation-2nde/` : même principe pour la série du chapitre 12.
- `outils/fiches/serie-changements-etat-2nde/` : même principe pour la série du chapitre 13.
- `outils/fiches/serie-refraction-2nde/` : même principe pour la série du chapitre 14.
- `outils/fiches/serie-lentilles-2nde/` : même principe pour la série du chapitre 15.
- `outils/fiches/serie-nucleaire-2nde/` : même principe pour la série du chapitre 16.
- `outils/fiches/serie-electricite-2nde/` : même principe pour la série du chapitre 17.


## Schémas imprimés (4ème, 2nde et 1ère spé)

- `schemas.py` : version fixe des animations, une fonction `fig(chapitre, clé, ancre, svg)` par schéma. `dessin.py` : outils (flèches, vecteurs, béchers, texte avec indices).
- `schemas_1ere.py` : même chose pour la 1ère spé (réutilise les outils de `schemas.py`).
- `schemas_4eme.py` : même chose pour la 4ème (un schéma par animation, mêmes situations et mêmes valeurs que `animations-chN-4eme.js` : si l'un change, changer l'autre). Chapitres 1 à 3 : contenu réellement fait en classe (2026-2027). Univers et pH sont mis de côté dans `univers-4eme.html` et `ph-4eme.html`, non liés.
- `animations-complements-4eme.js` : animations ajoutées aux chapitres 4 à 8 (vitesse moyenne, distance d'arrêt, DOI, kWh, conducteurs, tension, écho) ; leurs schémas sont à la fin de `schemas_4eme.py`.
- `python3 schemas.py`, `schemas_1ere.py` ou `schemas_4eme.py` réécrit dans les pages les blocs `<!--schema:clé-->…<!--/schema-->` (classe `print-only`, invisibles à l'écran). Ne pas modifier ces blocs à la main.
- Ordre : modifier `schemas.py` ou la page, lancer `schemas.py`, puis `build.sh`, puis copier les PDF dans `imprimables/`.
- `data-print-width="0.6"` sur un svg impose sa largeur ; `data-print-page="1"` sur un `<h2>` commence une nouvelle page.
- Les encadrés « Définition » et « À retenir » reprennent la formulation des slides : si l'un change, changer l'autre.
- Ch. 1 de 1ère : le PDF vient de `chapitre1-1ere-manuel.tex`. Ses schémas (`ch1-*.pdf`, commande `\schema`) sont à exporter depuis `schemas_1ere.py` avant de compiler : `python3 export_ch1.py <dossier>`.
- La classe `print-hide` retire un élément du PDF.
