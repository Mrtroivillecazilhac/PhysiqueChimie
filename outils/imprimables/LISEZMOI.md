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
- `chapitre13-2nde.pdf` : pour tenir sur 2 pages, ajouter dans le .tex généré, juste avant le titre de la partie 2b, `\enlargethispage{2\baselineskip}\renewcommand{\Needspace}[1]{}`.
