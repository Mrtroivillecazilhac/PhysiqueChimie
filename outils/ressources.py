"""Range les liens de l'en-tête des chapitres (TP, série, fiche, slides, PDF) dans le bloc « ressources ».
Usage : ajouter le lien <a class="slides-link" …>🎥 TP : titre</a> dans l'en-tête, puis `python3 outils/ressources.py`.
Le script reprend aussi les liens déjà rangés : on peut le relancer sans risque."""
import re, glob
def fiche(u, txt):
    t = re.sub(r'<[^>]+>', '', txt).strip(); m = re.match(r'(\W+)\s*(.*)', t); ic, t = m[1].strip(), m[2]
    a, b = ([x.strip() for x in t.split(' : ', 1)] + [''])[:2]; b = b[:1].upper() + b[1:]
    if 'slides/' in u: return 'cours', 'slides', ic, 'Slides', 'Revoir le cours projeté'
    if u.endswith('.pdf'): return 'cours', 'pdf', ic, 'Cours à imprimer', 'Le cours complet en PDF'
    if a == 'TP': return 'classe', 'tp', ic, 'TP', b
    if a.startswith('Série'): return 'maison', 'serie', ic, "Série d'exercices", 'Correction automatique'
    if a == 'Fiche de révision': return 'maison', 'revision', ic, a, b  # corrigé en bas de page : autonomie
    return 'classe', 'fiche', ic, "Fiche d'activité" if a == "Fiche d'exercices" else a, b
def ligne(attrs, u, k, ic, a, b):
    return f'    <a class="res res-{k}"{attrs}><span class="res-ic" aria-hidden="true">{ic}</span><span class="res-tx"><b>{a}</b><span>{b}</span></span></a>'
if __name__ == '__main__':
    for f in sorted(glob.glob('chapitre*.html') + glob.glob('terminale-seances/ch*.html')):
        s = open(f, encoding='utf-8', newline='').read(); h = re.search(r'<header class="page-head".*?</header>', s, re.S)
        if not h: continue
        L = list(re.finditer(r'[ \t]*<a class="(?:slides-link|print-btn)"([^>]*)>(.*?)</a>\n?', h[0], re.S))
        old = re.search(r'\n<nav class="ressources.*?</nav>\n', s, re.S)
        if not L and not old: continue
        G = {'classe': [], 'maison': [], 'cours': []}
        if old:
            for g, corps in re.findall(r'<div class="res-groupe" data-g="(\w+)">(.*?)\n  </div>', old[0], re.S): 
                for c in re.findall(r'    <a class="res .*?</a>', corps):  # le groupe se déduit du type de carte
                    c = c.replace("<b>Fiche d'exercices</b>", "<b>Fiche d'activité</b>")
                    if '<b>Fiche de révision</b>' in c: c = c.replace('res-fiche', 'res-revision')
                    k = re.search(r'res-(\w+)"', c)[1]; G[{'tp': 'classe', 'fiche': 'classe', 'serie': 'maison', 'revision': 'maison'}.get(k, 'cours')].append(c)
        for m in L:
            u = re.search(r'href="([^"]*)"', m[1])[1]; g, k, ic, a, b = fiche(u, m[2]); G[g].append(ligne(m[1], u, k, ic, a, b))
        G['cours'].sort(key=lambda x: 'res-pdf' in x)
        N = {'classe': 'En classe, avec le professeur', 'maison': 'À la maison, en autonomie', 'cours': 'Pour suivre le cours'}; seul = sum(bool(v) for v in G.values()) == 1
        nav = '\n<nav class="ressources%s" aria-label="Ressources du chapitre">\n' % (' seul' if seul else '')
        for g in G:
            if G[g]: nav += f'  <div class="res-groupe" data-g="{g}">\n    <p class="res-titre">{N[g]}</p>\n' + '\n'.join(G[g]) + '\n  </div>\n'
        nav += '</nav>\n'; hh = h[0]
        for m in L: hh = hh.replace(m[0], '', 1)
        p = re.search(r'[ \t]*<p class="sub">(Choisis ton mode.*?)</p>\n', hh, re.S); apres = s[h.end():]
        if old: apres = s[h.end():].replace(old[0], '', 1)
        if p and '<div class="mode-tabs">' in apres:
            hh = hh.replace(p[0], '', 1); apres = apres.replace('<div class="mode-tabs">', f'<p class="mode-aide">{p[1]}</p>\n<div class="mode-tabs">', 1)
        open(f, 'w', encoding='utf-8', newline='').write(s[:h.start()] + hh + '\n' + nav + '\n' + apres.lstrip('\n')); print(f, {g: len(v) for g, v in G.items()})
