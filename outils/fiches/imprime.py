"""Fiches, séries et évaluations d'entraînement : page du site -> PDF LaTeX dans imprimables/.
Usage : python3 outils/fiches/imprime.py fiche-luffy-2nde.html serie-forces-2nde.html …   (sans argument : toutes)"""
import sys, os, re, glob, subprocess, shutil
ICI = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.dirname(os.path.dirname(ICI)); OUT = os.environ.setdefault('OUT', '/tmp/fiches-build'); os.environ['REPO'] = REPO
sys.path[:0] = [ICI, os.path.join(REPO, 'outils/imprimables')]
import convert as C, maths
from bs4 import BeautifulSoup, NavigableString, Tag
os.makedirs(OUT, exist_ok=True)
# ------- texte
_inl, _txt = C.inline, C.tex_text
def tex_text(s, math=False): return _txt(s.replace('\u00a0', '\x02'), math).replace('\x02', '~' if not math else '\\ ')
def inline(node, math=False):
    if isinstance(node, Tag):
        c = C.classes(node)
        if 'v' in c and node.name == 'i':
            t = node.get_text(); return t if math else f'${t}$'
        if 'pts' in c: return ''
        if 'hp' in c: return f"\\textit{{\\color{{corail}}{''.join(inline(k) for k in node.children)}}}"
        if 'vec' in c and 'pt' in c:
            r = ''.join((f'_{{\\text{{{k.get_text()}}}}}' if isinstance(k, Tag) else f'\\mathrm{{{k}}}') for k in node.children); return f'$\\overrightarrow{{{r}}}$' if not math else f'\\overrightarrow{{{r}}}'
        if 'vw' in c and node.find(class_='vec') is None: return ''.join(inline(k, math) for k in node.children)
        if 'vw' in c and node.find('sub') and node.find(class_='vec').find('sub'): return inline(node.find(class_='vec'), math)
        if node.name in ('em', 'i') and not math: return f"\\textit{{{''.join(inline(k) for k in node.children)}}}"
    return _inl(node, math)
C.inline, C.tex_text = inline, tex_text
def txt(n): return ''.join(inline(k) for k in n.children).strip()
def points(n):
    p = n.find(class_='pts'); return tex_text(p.get_text().strip()) if p else ''
# ------- blocs
NF = [0]
def figure(svg, base, cote=False):
    NF[0] += 1; n = f'{base}-f{NF[0]}'; s = str(svg).replace('viewbox=', 'viewBox=').replace("LMRoman,", '')
    w = re.search(r'width="([\d.]+)cm"', s)[1]; open(f'{OUT}/{n}.svg', 'w').write(s)
    subprocess.run(['rsvg-convert', '-f', 'pdf', '-o', f'{OUT}/{n}.pdf', f'{OUT}/{n}.svg'], check=True)
    g = f'\\includegraphics[width={w}cm]{{{n}.pdf}}'
    return g if cote else f'\\begin{{centre}}{g}\\end{{centre}}\n'
def tableau(t):
    R = [r.find_all(['td', 'th']) for r in t.find_all('tr')]; n = max(map(len, R)); L = []
    for i, r in enumerate(R):
        L.append(' & '.join((f'\\textbf{{{txt(c)}}}' if i == 0 and '\\textbf' not in txt(c) else txt(c)) for c in r) + ' \\\\ \\hline')
    return '\\begin{centre}\\renewcommand{\\arraystretch}{1.35}\\small\\begin{tabularx}{\\linewidth}{|' + '>{\\centering\\arraybackslash}X|' * n + '}\\hline\n' + '\n'.join(L) + '\n\\end{tabularx}\\end{centre}\n'
def bareme(t):
    R = [r.find_all(['td', 'th']) for r in t.find_all('tr')]; n = len(R[0])
    return '\\begin{centre}\\small\\renewcommand{\\arraystretch}{1.3}\\begin{tabular}{|' + 'c|' * n + '}\\hline ' + ' & '.join(f'\\textbf{{{txt(c)}}}' for c in R[0]) + ' \\\\ \\hline ' + ' & '.join(txt(c) for c in R[1]) + ' \\\\ \\hline\\end{tabular}\\end{centre}\n'
def hauteur(n):  # une légende reste avec la figure qui suit
    f = n.find_next_sibling('div'); g = f and f.find('svg')
    if not g: return 3
    v = [float(x) for x in g.get('viewbox').split()]; return round(float(g['width'][:-2]) * v[3] / v[2] + 1.2, 1)
BOITE = {'donnees': ('vert', 'vertF', '1f4cb'), 'doc': ('bleu', 'bleuF', '1f4c4'), 'reponse': ('vert', 'vertF', '2705'), 'retenir': ('jaune', 'jauneF', '1f4cc'), 'consignes': ('bleu', 'bleuF', '1f4d8')}
def bloc(n, base):
    if isinstance(n, NavigableString): t = tex_text(str(n)).strip() if type(n) is NavigableString else ''; return t + '\n\n' if t else ''
    c = C.classes(n)
    if n.name == 'h3' and 'partie' in c:
        num = n.find(class_='num').get_text().strip(); p = points(n); t = ''.join(inline(k) for k in n.children if not (isinstance(k, Tag) and {'num', 'pts'} & set(C.classes(k)))).strip()
        return f'\\fpartie{{{num}}}{{{t}}}{{{p}}}\n'
    if n.name == 'p':
        q = n.find(class_='qn', recursive=False)
        if q is not None:
            num = q.get_text().strip(); t = ''.join(inline(k) for k in n.children if k is not q).strip()
            return f"\\{'sousq' if 'subq' in c else 'question'}{{{num}}}{{{t}}}{{{points(n)}}}\n"
        if 'consigne' in c: return f'{{\\small\\itshape {txt(n)}\\par}}\n'
        if 'code' in c: return f'{{\\ttfamily\\small\\quad {txt(n)}\\par}}\n'
        if 'legende' in c: return f'\\Needspace{{{hauteur(n)}cm}}{{\\small\\itshape {txt(n)}\\par}}\n'
        if 'sit' in c: return f'\\Needspace{{4\\baselineskip}}{txt(n)}\n\n'
        return txt(n) + '\n\n'
    if 'cote' in c:
        v = [float(x) for x in re.search(r'viewbox="([\d. ]+)"', str(n), re.I)[1].split()]; w = float(re.search(r'width="([\d.]+)cm"', str(n))[1]); nl = int(w * v[3] / v[2] / 0.495) + 1
        q = n.find_next_sibling('p'); dec = '\\hspace*{-2.1em}' if q is not None and 'q' in C.classes(q) else ''  # wrapfig suit le retrait des questions
        return f'\\begin{{wrapfigure}}[{nl}]{{r}}{{{w}cm}}\\vspace{{-10pt}}\\noindent\\makebox[\\linewidth][l]{{{dec}{figure(n.svg, base, True)}}}\\end{{wrapfigure}}\n'
    if 'figure' in c:
        cap = n.find(class_='legende'); f = figure(n.svg, base)
        return f if not cap else '\\begin{centre}\\begin{minipage}{\\linewidth}\\centering ' + figure(n.svg, base, True) + f'\\\\[3pt]{{\\small\\itshape {txt(cap)}}}\\end{{minipage}}\\end{{centre}}\n'
    if 'boite' in c:
        lab = n.find(class_='lab'); t = txt(lab) if lab else ''
        if lab: lab.extract()
        if 'bar' in c: return '{\\small\\textbf{\\color{corail}Barème :} ' + ' ; '.join(txt(x) for x in n.find_all('li')) + '\\par}\n'
        a, b, e = BOITE[next(k for k in c if k in BOITE)]
        return f"\\begin{{cadre}}{{{a}}}{{{b}}}{{\\twemoji{{{e}}}\\; {t}}}\n{blocs(n, base)}\n\\end{{cadre}}\n"
    if n.name == 'ul': return '\\begin{itemize}[leftmargin=1.2em,itemsep=1.5pt,topsep=1pt,parsep=0pt]\n' + ''.join(f'\\item {txt(x)}\n' for x in n.find_all('li', recursive=False)) + '\\end{itemize}\n'
    if n.name == 'table': return bareme(n) if 'bareme' in c else tableau(n)
    if n.name == 'svg': return figure(n, base)
    if n.name in ('div', 'section', 'tbody'): return blocs(n, base)
    return inline(n)
def blocs(n, base): return ''.join(bloc(k, base) for k in n.children)
MACROS = r"""
\usepackage{wrapfig,colortbl}
\geometry{margin=1.6cm,top=1.2cm,bottom=1.5cm,footskip=20pt}
\newenvironment{centre}{\par\vspace{3pt}\begingroup\centering}{\par\endgroup\vspace{3pt}}
\newcommand{\fpts}[1]{\if\relax\detokenize{#1}\relax\else\unskip\nobreak\hfil\penalty50\hskip1em\null\nobreak\hfil\mbox{\small\bfseries\color{corail}#1}\parfillskip=0pt\finalhyphendemerits=0\fi}
\newcommand{\fpartie}[3]{\par\Needspace{7\baselineskip}\vspace{7pt}{\large\bfseries\colorbox{orange}{\color{white}\,#1\,}\; #2\if\relax\detokenize{#3}\relax\else\hfill{\normalsize\color{corail}#3}\fi\par}\nobreak\vspace{-7pt}{\color{orange}\rule{\linewidth}{0.8pt}}\par\nobreak\vspace{1pt}}
\newcommand{\question}[3]{\par\Needspace{2\baselineskip}{\leftskip=2.1em\noindent\hskip-2.1em\hbox to 2.1em{\bfseries\color{orange!85!black}#1\hss}\ignorespaces#2\fpts{#3}\par}}
\newcommand{\sousq}[3]{\par{\leftskip=3.6em\noindent\hskip-1.5em\hbox to 1.5em{\bfseries\color{orange!85!black}#1\hss}\ignorespaces#2\fpts{#3}\par}}
"""
def document(base, type_, chap, titre, corps, duree='', note='', corrige=False, nom=True, em='1f4dd'):
    head = open(f'{REPO}/outils/imprimables/preambule.tex', encoding='utf-8').read().replace('@FOOT@', tex_text(chap)).replace('\\emergencystretch', MACROS + '\\emergencystretch')
    ligne = ''
    if nom and not corrige:
        ligne = '\\vspace{2pt}{\\small Nom : \\dotfill\\quad Classe : \\makebox[2.6cm]{\\dotfill}' + (f'\\quad Note : \\makebox[1.4cm]{{\\dotfill}} / {note}' if note else '') + '\\par}\n'
    t2 = 'Corrigé et barème. À lire après avoir cherché.' if corrige else (duree or ('À lire après avoir cherché.' if 'orrigé' in type_ else 'Répondre sur copie.'))
    ty = ('Corrigé · ' + type_) if corrige else type_
    tex = head + '\n\\begin{document}\n\\fontsize{10.5}{12.9}\\selectfont\n\\setlength{\\parskip}{2.6pt}\\noindent\\begin{minipage}[t]{0.42\\linewidth}\\vspace{0pt}\\textbf{\\large Physique-Chimie, Seconde}\\\\{\\small\\itshape ' + tex_text(t2) + '}\\end{minipage}\\hfill\\begin{minipage}[t]{0.56\\linewidth}\\vspace{0pt}\\raggedleft\\adjustbox{max width=\\linewidth}{\\tcbox[colback=orangeF,colframe=orange,boxrule=0.6pt,arc=2pt,left=6pt,right=6pt]{\\twemoji{' + ('2705' if corrige else em) + '}\\; \\textbf{' + tex_text(ty) + '}}}\\\\[1pt]{\\small ' + tex_text(chap) + '}\\end{minipage}\\par\n\\vspace{3pt}{\\color{orange}\\rule{\\linewidth}{0.6pt}}\\par\n' + ligne + '\\begin{centre}\\vspace{2pt}\\adjustbox{max width=\\linewidth}{\\LARGE\\bfseries ' + tex_text(titre) + '}\\end{centre}\n' + corps + '\n\\end{document}\n'
    tex = re.sub(r'(?<=«)~|~(?=[»:;?!])', lambda m: ' ' if m[0] != '~' or tex[m.end():m.end()+1] in ':;?!' else '', tex)  # polyglossia gère ces espaces
    tex = re.sub(r'\\ensuremath\{√\}\(([^()]*)\)', lambda m: '$\\sqrt{' + m[1].replace('$', '').replace('~', '\\ ') + '}$', tex)
    open(f'{OUT}/{base}.tex', 'w', encoding='utf-8').write(tex)
    for _ in 1, 2: subprocess.run(['xelatex', '-interaction=nonstopmode', base + '.tex'], cwd=OUT, stdout=subprocess.DEVNULL)
    log = open(f'{OUT}/{base}.log', errors='replace').read(); err = re.findall(r'^!.*', log, re.M); manq = set(re.findall(r'Missing character: There is no (\S+)', log)); ov = [x for x in re.findall(r'Overfull \\hbox \(([\d.]+)pt', log) if float(x) > 6]
    pg = re.search(r'Output written on .*?\((\d+) page', log); print(base, 'pages', pg and pg[1], 'erreurs', err[:3], 'manquants', manq, 'trop large', ov)
    shutil.copy(f'{OUT}/{base}.pdf', f'{REPO}/imprimables/{base}.pdf')
def fiche(f):
    base = f[:-5]; s = BeautifulSoup(open(f'{REPO}/{f}', encoding='utf-8').read(), 'html.parser'); m = s.find('main'); d = m.attrs
    ti = m.find(class_='titre'); titre = ti.get_text(); ti.decompose(); m.find(class_='entete').decompose(); det = m.find('details')
    if det: det.extract()
    ty, ch, du, no = d['data-type'], d['data-chapitre'], d.get('data-duree', ''), d.get('data-note', '')
    document(base, ty, ch, titre, blocs(m, base), du, no, nom='orrigé' not in ty)
    if det: det.summary.decompose(); document(base + '-corrige', ty, ch, titre, blocs(det, base + '-c'), corrige=True)
def classe(b):  # exercice 6, cherché en classe : outils/fiches/classe/<série>.tex
    p = f'{ICI}/classe/{b}.tex'; return open(p, encoding='utf-8').read() if os.path.exists(p) else ''
def serie(f):  # le contenu est calculé par la page (mode ?papier)
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(); pg.goto(f'file://{REPO}/{f}?papier'); pg.wait_for_selector('.paper-wrap'); h = pg.inner_html('.paper-wrap'); h1 = re.sub(r' \(chapitre.*', '', pg.title()); sub = pg.inner_text('.sub'); b.close()
    s = BeautifulSoup('<main>' + h + '</main>', 'html.parser'); m = s.main; new = lambda n, c, k=(): (lambda e: ([e.append(x) for x in list(k)], e)[1])(s.new_tag(n, attrs={'class': c}))
    for x in m.select('.p-info'): x.b.decompose(); l = new('p', 'lab'); l.string = 'Consignes'; pp = s.new_tag('p'); [pp.append(k) for k in list(x.children)]; x.append(l); x.append(pp); x['class'] = 'boite consignes'
    for x in m.select('.p-bar'): x['class'] = 'bareme'
    for x in m.select('.p-ex h2'):
        a = re.fullmatch(r'Exercice (\d)\. (.*?) \(([^)]*)\)', x.get_text().strip()); x.name = 'h3'; x['class'] = 'partie'; x.clear()
        for c, v in (('num', a[1]), ('', a[2]), ('pts', a[3])): e = s.new_tag('span', attrs={'class': c}); e.string = v; x.append(e)
    for x in m.select('.p-data'): x.b.name = 'p'; x.p['class'] = 'lab'; x['class'] = 'boite donnees'
    for x in m.select('.p-q'):
        n = x.find('b'); n.name = 'span'; n['class'] = 'qn'; y = x.select_one('.p-pts'); y.name = 'span'; y['class'] = 'pts'; y.string = y.get_text().strip(' []')
        fs = x.select('.p-fig'); [g.extract() for g in fs]; x.name = 'p'; x['class'] = 'q'
        for g in reversed(fs): g['class'] = 'figure'; g.find(class_='p-cap')['class'] = 'legende'; x.insert_after(g)
    for g in m.find_all('svg'):
        for t in g.find_all('text'): t.attrs.pop('font-family', None)
        g['font-family'] = "'Latin Modern Roman'"
    s = BeautifulSoup(str(s), 'html.parser'); m = s.main; maths.italiques(m, periode='mouvements' in f); maths.espaces(m)
    ch = re.match(r'(Chapitre \d+), ([^.]*)', sub); document(f[:-5], 'Série d’exercices', f'{ch[1]} · {ch[2]}', h1.split(' : ')[1][:1].upper() + h1.split(' : ')[1][1:], blocs(m, f[:-5]) + classe(f[:-5]), 'À faire à la maison, puis se corriger en ligne.', nom=False, em='270f')
if __name__ == '__main__':
    os.chdir(REPO)
    for f in sys.argv[1:] or sorted(glob.glob('fiche-*2nde.html') + glob.glob('serie-*2nde.html') + glob.glob('entrainement-*2nde*.html')):
        if os.path.exists(f'outils/fiches/{os.path.basename(f)[:-5]}/'): continue  # PDF écrit à la main en LaTeX (schémas de Lewis), voir ce dossier
        (serie if f.startswith('serie') else fiche)(os.path.basename(f))
