# Versions imprimables des cours (PDF LaTeX)

Les PDF du dossier `imprimables/` sont générés à partir du panneau « Cours » de chaque page.

- `convert.py` : convertit une page du site en fichier LaTeX (encadrés colorés, formules, tableaux, schémas fixes).
- `preambule.tex` : mise en page commune (couleurs pastel, emojis, en-tête, pied de page).
- `build.sh page.html …` : convertit et compile avec XeLaTeX.
- `chapitre1-1ere-manuel.tex` : version faite à la main du chapitre 1 de 1ère spé (avec exemples), modèle de référence.
