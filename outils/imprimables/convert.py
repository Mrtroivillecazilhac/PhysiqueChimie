# Convertit le panneau « Cours » d'une page du site en document LaTeX imprimable
import re, sys, os, subprocess, html
from bs4 import BeautifulSoup, NavigableString, Tag, Comment

REPO = os.environ.get("REPO", "/home/claude/physiquechimie")
OUT = os.environ.get("OUT", "/home/claude/imprim/build")
TW = set(re.findall(r"\\defineTwemoji\{\d+\}\{([0-9a-f-]+)\}",
                    open("/usr/share/texlive/texmf-dist/tex/latex/twemojis/twemojis.sty").read()))

WIDGETS = [".anim-zone", ".anim-controls", ".anim-readout", ".toggle-row", "[class*='-stage']", "[class*='widget']",
           ".mini-anim", ".scene", ".scene-row", ".ctrl-zone", ".ptable-wrap", ".eq-box", ".step-eq", ".step-explain",
           ".step-nav", ".stage-box", ".stock-row", ".mini-explain", ".ch5-box", ".beaker-row"]
BOXES = {"objectifs-box": ("vert", "vertF"), "definition-box": ("bleu", "bleuF"), "recall-box": ("jaune", "jauneF"),
         "warning-box": ("corail", "corailF"), "method-box": ("violet", "violetF")}
BOXRE = re.compile(r"(^| )(definition-box|recall-box|warning-box|method-box|objectifs-box|formula)( |$)")

def classes(t): return t.get("class") or [] if isinstance(t, Tag) else []
def kept(t):
    while isinstance(t, Tag):
        c = classes(t)
        if "print-keep" in c or "print-only" in c: return True
        t = t.parent
    return False

# ---------------------------------------------------------------- nettoyage (comme printCours)
def clean(panel):
    for c in panel.find_all(string=lambda x: isinstance(x, Comment)): c.extract()
    for s in panel.find_all(["script", "style", "button"]): s.decompose()
    for el in panel.select(".print-hide"): el.decompose()
    for sel in WIDGETS:
        for el in panel.select(sel):
            if getattr(el, "decomposed", False) or el.attrs is None: continue
            if not kept(el): el.decompose()
    for el in list(panel.find_all(["svg", "canvas", "input", "select", "textarea"])):
        if getattr(el, "decomposed", False) or el.attrs is None: continue
        if el.parent is None or kept(el) or el.find_parent("svg"): continue
        if el.find_parent(class_=BOXRE):
            p = el.parent
            if p and p.name not in ("div",) or True: el.decompose()
            continue
        block = el
        while block.parent is not None and block.parent is not panel and block.parent.name != "section" \
                and not BOXRE.search(" ".join(classes(block.parent))):
            block = block.parent
        block.decompose()
    for p in list(panel.find_all(["p", "div"])):
        if p.parent is None or getattr(p, "decomposed", False): continue
        if p.get_text().strip().startswith("👉") and not kept(p): p.decompose()
    for lab in panel.find_all("label"):
        if not kept(lab): lab.decompose()
    # intertitres vides
    def has_content(h):
        stop = ("h2",) if h.name == "h2" else ("h2", "h3", "h4")
        el = h.find_next_sibling()
        while el is not None and el.name not in stop:
            if el.name in ("h3", "h4"): return True
            if el.get_text().strip() or el.find("svg"): return True
            el = el.find_next_sibling()
        return False
    for tag in (("h3", "h4"), ("h2",)):
        for h in panel.find_all(list(tag)):
            if not kept(h) and not has_content(h): h.decompose()

# ---------------------------------------------------------------- texte
SUP = dict(zip("⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿ", "0123456789-+n"))
SUB = dict(zip("₀₁₂₃₄₅₆₇₈₉₊₋", "0123456789+-"))
MATHCH = set("⇌⇄ℓε≈≤≥≠±∞→←↔⇒⇔∝√∆ΔαβγδεθλμνπρστφωΩΣΦΨηκχξζ∑∫∂∈⟶⊥∥°≃≪≫∼⃗")
EMO = re.compile("[\U0001F000-\U0001FAFF\u2600-\u27BF\u2B50\u2B06\u23E9-\u23FA\u231A\u231B\u2934\u2935\u3030\u303D\u3297\u3299\u24C2\u2139](\uFE0F|\u200D[\U0001F000-\U0001FAFF\u2600-\u27BF]\uFE0F?)*")

def emoji(m):
    s = m.group(0)
    cps = [f"{ord(c):x}" for c in s if c not in "\ufe0f"]
    for key in ("-".join(cps), "-".join(cps + ["fe0f"]) if len(cps) == 1 else None):
        if key and key in TW: return f"\\twemoji{{{key}}}"
    full = "-".join(f"{ord(c):x}" for c in s)
    return f"\\twemoji{{{full}}}" if full in TW else ""

ESC = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_", "{": r"\{", "}": r"\}",
       "~": r"\textasciitilde{}", "^": r"\textasciicircum{}"}
ARROWS = set("→←↔⇒⇔⟶")

def tex_text(s, math=False):
    s = s.replace("ᵉ", "\x01").replace("①", "(1)").replace("②", "(2)").replace("③", "(3)").replace("④", "(4)")
    s = s.replace("Dans l'animation ci-dessous, la", "Par exemple, si la").replace("Dans l’animation ci-dessous, la", "Par exemple, si la")
    s = s.replace("\u00a0", " ").replace("\u202f", " ")
    s = re.sub(r"\s*—\s*", ", ", s) if not math else s.replace("—", "-")
    s = re.sub(r"\s+", " ", s)
    out = []; i = 0
    while i < len(s):
        m = EMO.match(s, i)
        if m:
            out.append(("raw", emoji(m))); i = m.end(); continue
        c = s[i]
        if c in SUP:
            j = i
            while j < len(s) and s[j] in SUP: j += 1
            r = "".join(SUP[x] for x in s[i:j]).replace("-", "−" if math else "\\textminus{}")
            out.append(("raw", f"^{{{r}}}" if math else f"\\textsuperscript{{{r}}}")); i = j; continue
        if c in SUB:
            j = i
            while j < len(s) and s[j] in SUB: j += 1
            r = "".join(SUB[x] for x in s[i:j])
            out.append(("raw", f"_{{{r}}}" if math else f"\\textsubscript{{{r}}}")); i = j; continue
        if c == "𝒢":  # champ de gravitation
            out.append(("raw", "\\mathscr{G}" if math else "$\\mathscr{G}$")); i += 1; continue
        if c == "\u20d7":  # flèche combinante
            out.append(("raw", "")); i += 1; continue
        if math:
            out.append(("raw", ESC.get(c, c) if c in "&%$#_{}~^\\" else c))
        else:
            if c in ESC: out.append(("raw", ESC[c]))
            elif c in MATHCH or c == "−" or c == "×" or c == "·" and False: out.append(("raw", f"\\ensuremath{{{c}}}"))
            else: out.append(("raw", c))
        i += 1
    r = "".join(x for _, x in out).replace("\x01", "^{e}" if math else "\\textsuperscript{e}")
    if not math:
        r = re.sub(r"(?<=[a-zà-ÿ]{3})/(?=[a-zà-ÿ]{3})", "/\\\\allowbreak{}", r)
    if math:  # mots de 2 lettres ou plus en romain
        r = re.sub(r"(?<![\\A-Za-zÀ-ÿ])([A-Za-zÀ-ÿ'’]{2,}(?:\s+[A-Za-zÀ-ÿ'’]{2,})*)", lambda m: (f"\\text{{ {m.group(1)} }}" if m.group(1).islower() and len(m.group(1)) > 2 else f"\\text{{{m.group(1)}}}"), r)
        r = r.replace(" ", "\\ ")
    return r

def inline(node, math=False):
    if isinstance(node, NavigableString):
        if node.__class__.__name__ == "Comment": return ""
        return tex_text(str(node), math)
    if not isinstance(node, Tag): return ""
    c = classes(node); n = node.name
    kids = lambda m=math: "".join(inline(k, m) for k in node.children)
    if "frac" in c:
        num = node.find(class_="num"); den = node.find(class_="den")
        if num is None or den is None:
            ch = [k for k in node.children if isinstance(k, Tag)]
            if len(ch) >= 2: num, den = ch[0], ch[1]
        a = "".join(inline(k, True) for k in num.children) if num else ""
        b = "".join(inline(k, True) for k in den.children) if den else ""
        f = f"\\dfrac{{{a}}}{{{b}}}"
        return f if math else f"${f}$"
    if "nuc" in c:
        az = node.find(class_="az"); sp = az.find_all("span") if az else []
        A = sp[0].get_text() if sp else ""; Z = sp[1].get_text() if len(sp) > 1 else ""
        X = "".join(str(k) for k in node.children if isinstance(k, NavigableString)).strip()
        f = f"{{}}^{{{A}}}_{{{Z}}}\\mathrm{{{X}}}"
        return f if math else f"${f}$"
    if "vec" in c:
        letters = "".join(str(k) for k in node.children if isinstance(k, NavigableString)).replace("'", "").strip()
        v = "".join(inline(k, True) for k in node.children).strip()
        # une seule lettre avec un indice : la flèche ne couvre que la lettre
        f = f"\\vec{{{v[0]}}}{v[1:]}" if len(letters) == 1 and v[:1] == letters else f"\\vec{{{v}}}" if len(letters) <= 1 else f"\\overrightarrow{{{v}}}"
        return f if math else f"${f}$"
    if "vw" in c:
        v = node.find(class_="vec"); sb = node.find("sub")
        vt = v.get_text().strip() if v else ""
        f = (f"\\vec{{{vt}}}" if len(vt.replace("'", "")) <= 1 else f"\\overrightarrow{{{vt}}}") + (f"_{{\\text{{{tex_text(sb.get_text())}}}}}" if sb else "")
        return f if math else f"${f}$"
    if n in ("strong", "b"):
        if math: return f"\\boldsymbol{{{kids()}}}"
        nx = node.next_sibling; sp = ""
        if nx is not None:
            nt = nx.get_text() if isinstance(nx, Tag) else str(nx)
            if nt[:1].isalnum() and node.get_text()[-1:].isalnum(): sp = " "
        return f"\\textbf{{{kids()}}}{sp}"
    if n in ("em", "i"): return f"\\emph{{{kids()}}}" if not math else kids()
    if n == "sub":
        t = kids(False)
        if math and node.get_text().strip() == "ℓ": return r"_{\ell}"
        return f"_{{\\mathrm{{{t}}}}}" if math else f"\\textsubscript{{{t}}}"
    if n == "sup":
        t = kids(False)
        return f"^{{{t}}}" if math else f"\\textsuperscript{{{t}}}"
    if n == "br": return " " if math else "\\\\ "
    if n == "code": return f"\\texttt{{{kids()}}}"
    if n == "small": return f"{{\\small {kids()}}}"
    if n in ("svg", "canvas", "input", "button", "select", "label"): return ""
    return kids()

# ---------------------------------------------------------------- SVG -> PDF
PAL = {"--chalk": "#1e1e1e", "--chalk-dim": "#555555", "--yellow": "#b8860b", "--teal": "#2a7f6f", "--coral": "#c4573f",
       "--board": "#ffffff", "--board-2": "#f3f3f3", "--line": "#999999", "--blue": "#3e6fa8", "--purple": "#7a5ba6"}
def recolor(svg):
    def flip(m):
        h = m.group(1)
        if len(h) == 3: h = "".join(x * 2 for x in h)
        r, g, b = (int(h[k:k + 2], 16) for k in (0, 2, 4))
        mx, mn = max(r, g, b), min(r, g, b)
        if mx - mn < 60:  # couleur grise : on inverse la luminosité
            L = 255 - (r + g + b) // 3
            L = max(30, min(245, L))
            return "#%02x%02x%02x" % (L, L, L)
        return "#" + h
    svg = re.sub(r"#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b", flip, svg)
    # les variables ensuite : PAL donne déjà des couleurs d'impression
    svg = re.sub(r"var\((--[a-z0-9-]+)\s*(?:,\s*([^)]+))?\)", lambda m: PAL.get(m.group(1), m.group(2) or "#333"), svg)
    return svg
SVGN = [0]
def svg_pdf(svg, base):
    SVGN[0] += 1
    name = f"{base}-fig{SVGN[0]}"
    s = str(svg)
    # html.parser met tout en minuscules : on rétablit les noms SVG sensibles à la casse
    for nom in ("viewBox", "markerWidth", "markerHeight", "markerUnits", "refX", "refY", "preserveAspectRatio", "gradientUnits",
                "gradientTransform", "patternUnits", "patternTransform", "clipPathUnits", "textLength", "lengthAdjust"):
        s = re.sub(rf"(?<=\s){nom.lower()}=", nom + "=", s)
    for nom in ("linearGradient", "radialGradient", "clipPath"): s = re.sub(rf"(</?){nom.lower()}\b", rf"\1{nom}", s)
    if "xmlns=" not in s: s = s.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"', 1)
    if 'data-brut' not in s: s = recolor(s)  # schémas de schemas.py : déjà en couleurs d'impression
    vb = re.search(r'viewBox="([\d.\s-]+)"', s)
    w = float(vb.group(1).split()[2]) if vb else 300
    if vb:  # taille explicite en points : sans elle, certaines versions de rsvg-convert rognent la figure
        tete = re.match(r"<svg[^>]*>", s).group(0)
        neuf = re.sub(r'\s(width|height)="[^"]*"', "", tete)
        s = s.replace(tete, neuf.replace("<svg", f'<svg width="{vb.group(1).split()[2]}pt" height="{vb.group(1).split()[3]}pt"', 1), 1)
    open(f"{OUT}/{name}.svg", "w").write(s)
    subprocess.run(["rsvg-convert", "-f", "pdf", "--dpi-x", "72", "--dpi-y", "72", "-o", f"{OUT}/{name}.pdf", f"{OUT}/{name}.svg"], check=True)
    return name, w

# ---------------------------------------------------------------- blocs
def block(node, base):
    if isinstance(node, NavigableString):
        t = str(node).strip()
        return tex_text(t) + "\n\n" if t else ""
    if not isinstance(node, Tag): return ""
    c = classes(node); n = node.name
    if n == "section": return "".join(block(k, base) for k in node.children)
    if n == "h2":
        if node.get("data-print-page"): saut = "\\clearpage\n"  # commence une nouvelle page dans le PDF
        else: saut = ""
        t = node.get_text(" ", strip=True)
        m = re.match(r"^([A-Za-z0-9]{1,3})[.)]\s+(.*)$", t)
        if m: return saut + f"\\partie{{{m.group(1)}}}{{{tex_text(m.group(2))}}}\n"
        return saut + f"\\partie{{}}{{{tex_text(t)}}}\n"
    if n in ("h3", "h4", "h5"): return f"\\souspartie{{{inline(node)}}}\n"
    for k, (col, bg) in BOXES.items():
        if k in c:
            lab = node.find(class_="box-label", recursive=False) or node.find(class_="box-label")
            label = inline(lab) if lab else ""
            if lab: lab.extract()
            body = blocks_or_text(node, base)
            return f"\\Needspace{{6\\baselineskip}}\\begin{{cadre}}{{{col}}}{{{bg}}}{{{label}}}\n{body}\n\\end{{cadre}}\n"
    if "formula" in c or "big-equation" in c:
        extra = ""
        for d in node.find_all("div", recursive=False):
            t = inline(d).strip(); d.extract()
            if t: extra += f"\\begin{{center}}\\vspace{{-4pt}}{{\\small\\itshape {t}}}\\end{{center}}\n"
        r = inline(node, True)
        r = re.sub(r"^(?:\\ |\s)+|(?:\\ |\s)+$", "", r)
        r = re.sub(r"\\ (?=[=×+−<>≈(),~]|\\dfrac)|(?<=[=×+−<>≈(,])\\ ", "", r)
        if re.search(r"→|⇌|⟶|\(aq\)|\(s\)|\(g\)|\(l\)", node.get_text()) and "dfrac" not in r and "vec" not in r and "overrightarrow" not in r:
            r = r"\mathrm{" + r + "}"
        r = r.replace(r"\text{ou}\dfrac", r"\text{ou}\ \dfrac").replace(r"(\text{\ souvent", r"\quad(\text{souvent").replace(r"(\text{\ ", r"(\text{").replace(r"\ })", r"})").replace(r"\ }\ \%)", r"\ }\%)")
        return f"\\formule{{{r}}}\n" + extra
    if "prep-steps" in c: return prep(node, base)
    if "doi" in c: return doi(node)
    if "spectrum" in c: return spectrum(node)
    if "two-spectra" in c: return two_spectra(node)
    if "freq-axis" in c: return freq_axis(node)
    if n == "p" and "0.8rem" in node.get("style", "") and len(node.get_text(strip=True)) < 40: return ""
    if "doi-legend" in c:
        return "{\\small\\itshape " + " ; ".join(tex_text(x.get_text(strip=True)) for x in node.find_all("span")) + "}\\par\n"
    if n in ("ul", "ol"):
        env = "itemize" if n == "ul" else "enumerate"
        items = "".join(f"\\item {blocks_or_text(li, base).strip()}\n" for li in node.find_all("li", recursive=False))
        return f"\\begin{{{env}}}[leftmargin=1.5em,itemsep=1pt,topsep=2pt]\n{items}\\end{{{env}}}\n" if items else ""
    if n == "table": return table(node)
    if n == "svg":
        name, w = svg_pdf(node, base)
        frac = min(0.85, max(0.3, w / 520))
        if node.get("data-print-width"): frac = float(node["data-print-width"])  # largeur imposée dans la page
        if node.get("data-brut"):  # schéma imprimé : peu d'espace autour, pas de coupure avec ce qui précède
            return f"\\par\\nopagebreak\\smallskip{{\\centering\\includegraphics[width={frac:.2f}\\linewidth]{{{name}.pdf}}\\par}}\\smallskip\n"
        return f"\\begin{{center}}\\includegraphics[width={frac:.2f}\\linewidth]{{{name}.pdf}}\\end{{center}}\n"
    if n == "p":
        st = node.get("style", "")
        t = inline(node).strip()
        if not t: return ""
        if "chalk-dim" in st or "hint-dim" in c: return f"{{\\small\\itshape {t}}}\n\n"
        return t + "\n\n"
    if n in ("div", "figure", "span", "blockquote", "details", "summary", "a"):
        r = blocks_or_text(node, base)
        return (r + "\n\n") if (n == "div" and r) else r
    if n in ("strong", "em", "b", "i", "sub", "sup", "br", "code", "small"): return inline(node)
    return ""

BLOCKTAGS = {"p", "div", "ul", "ol", "table", "h2", "h3", "h4", "svg", "section", "figure", "blockquote"}
def blocks_or_text(node, base):
    out, run = [], []
    def flush():
        t = "".join(run).strip()
        if t: out.append(t + "\n\n")
        run.clear()
    for k in node.children:
        if isinstance(k, Tag) and (k.name in BLOCKTAGS or "formula" in classes(k)):
            flush(); out.append(block(k, base))
        else:
            run.append(inline(k))
    flush()
    return "".join(out).strip()

def table(node):
    rows = node.find_all("tr")
    if not rows: return ""
    ncol = max(sum(int(c.get("colspan", 1)) for c in r.find_all(["td", "th"])) for r in rows)
    spec = ">{\\raggedright\\arraybackslash}X" * ncol
    lines = []
    for i, r in enumerate(rows):
        cells = []
        for c in r.find_all(["td", "th"]):
            t = inline(c).strip()
            if c.name == "th": t = f"\\textbf{{{t}}}"
            cs = int(c.get("colspan", 1))
            cells.append(f"\\multicolumn{{{cs}}}{{l}}{{{t}}}" if cs > 1 else t)
        lines.append(" & ".join(cells) + " \\\\" + (" \\midrule" if r.find("th") and i == 0 else ""))
    if "adv-table" in classes(node) and len(rows) == 1:
        e = " & " * (ncol - 2)
        lines += [f"État initial & $x=0$ {e}\\\\[10pt]", f"En cours & $x$ {e}\\\\[10pt]", f"État final & $x_\\mathrm{{f}}$ {e}\\\\[10pt]"]
        spec = "|".join([">{\\raggedright\\arraybackslash}X"] * ncol)
    cap = node.find("caption")
    capt = f"{{\\small\\itshape {inline(cap)}}}\\par\n" if cap else ""
    return ("\\begin{center}\n" + capt + "{\\renewcommand{\\arraystretch}{1.3}\\small\n\\begin{tabularx}{\\linewidth}{" + spec +
            "}\n\\toprule\n" + "\n".join(lines) + "\n\\bottomrule\n\\end{tabularx}}\n\\end{center}\n")

def wl_rgb(w):
    if w < 380: w = 380
    if w > 780: w = 780
    if w < 440: r, g, b = -(w-440)/60, 0, 1
    elif w < 490: r, g, b = 0, (w-440)/50, 1
    elif w < 510: r, g, b = 0, 1, -(w-510)/20
    elif w < 580: r, g, b = (w-510)/70, 1, 0
    elif w < 645: r, g, b = 1, -(w-645)/65, 0
    else: r, g, b = 1, 0, 0
    f = 1.0 if 420 <= w <= 700 else (0.3 + 0.7*(w-380)/40 if w < 420 else 0.3 + 0.7*(780-w)/80)
    return tuple(max(0, min(1, x*f)) for x in (r, g, b))

def spectrum(node):
    ticks = [t.get_text(strip=True) for t in node.select(".ticks span")]
    cap = " ; ".join(tex_text(t.get_text(strip=True)) for t in node.select(".cap span"))
    W = 12.0; H = 0.8
    try: lo, hi = float(ticks[0]), float(ticks[-1])
    except Exception: lo, hi = 400.0, 800.0
    out = ["\\begin{center}\\begin{tikzpicture}"]
    if "raies" in classes(node):
        out.append(f"\\fill[black] (0,0) rectangle ({W},{H});")
        for i in node.select(".bar i"):
            m = re.search(r"left:([\d.]+)%", i.get("style", "")); col = re.search(r"background:#([0-9a-fA-F]{6})", i.get("style", ""))
            if m:
                x = W*float(m.group(1))/100; c = col.group(1) if col else "ffffff"
                out.append(f"\\definecolor{{r{c}}}{{HTML}}{{{c}}}\\fill[r{c}] ({x-0.04:.2f},0) rectangle ({x+0.04:.2f},{H});")
    else:
        n = 120
        for k in range(n):
            w = lo + (hi-lo)*k/n; r, g, b = wl_rgb(w)
            out.append(f"\\definecolor{{sp}}{{rgb}}{{{r:.3f},{g:.3f},{b:.3f}}}\\fill[sp] ({W*k/n:.3f},0) rectangle ({W*(k+1)/n+0.01:.3f},{H});")
    for j, t in enumerate(ticks):
        x = W*j/(len(ticks)-1) if len(ticks) > 1 else 0
        out.append(f"\\draw ({x:.2f},0) -- ({x:.2f},-0.12) node[below,font=\\small] {{{t}}};")
    out.append(f"\\node[below,font=\\small\\itshape] at ({W/2},-0.55) {{{cap}}};")
    out.append("\\end{tikzpicture}\\end{center}\n")
    return "\n".join(out)

def grad_bar(style, W=10.0, H=0.6, y=0):
    stops = [(m.group(1), float(m.group(2))) for m in re.finditer(r"#([0-9a-fA-F]{6})\s+([\d.]+)%", style)]
    if len(stops) < 2: return ""
    rgb = lambda h: tuple(int(h[k:k+2], 16)/255 for k in (0, 2, 4))
    out = []; n = 100
    for k in range(n):
        pc = 100*(k+0.5)/n
        for j in range(len(stops)-1):
            if stops[j][1] <= pc <= stops[j+1][1] or j == len(stops)-2: break
        a, b = stops[j], stops[j+1]
        t = 0 if b[1] == a[1] else max(0, min(1, (pc-a[1])/(b[1]-a[1])))
        ca, cb = rgb(a[0]), rgb(b[0]); c = tuple(ca[i]+(cb[i]-ca[i])*t for i in range(3))
        out.append(f"\\definecolor{{gb}}{{rgb}}{{{c[0]:.3f},{c[1]:.3f},{c[2]:.3f}}}\\fill[gb] ({W*k/n:.3f},{y}) rectangle ({W*(k+1)/n+0.01:.3f},{y+H});")
    return "\n".join(out)

def two_spectra(node):
    out = ["\\begin{center}\\begin{tikzpicture}"]; y = 0
    for d in node.find_all("div", recursive=False):
        bar = d.find("div"); lab = d.get_text(" ", strip=True)
        out.append(grad_bar(bar.get("style", "") if bar else "", y=y))
        out.append(f"\\node[right,font=\\small] at (10.2,{y+0.3}) {{{tex_text(lab)}}};"); y -= 0.9
    out.append("\\end{tikzpicture}\\end{center}\n")
    return "\n".join(out)

def freq_axis(node):
    z = [tex_text(x.get_text(strip=True)) for x in node.select(".zones span")]
    t = [tex_text(x.get_text(strip=True)) for x in node.select(".ticks span")]
    out = ["\\begin{center}\\begin{tikzpicture}", "\\draw[thick,->] (0,0) -- (12,0) node[right,font=\\small] {" + (t[2] if len(t) > 2 else "") + "};"]
    for i, x in enumerate((2, 6, 10)):
        if i < len(z): out.append(f"\\node[above,font=\\small\\bfseries,text={'vert' if i == 1 else 'corail'}] at ({x},0.1) {{{z[i]}}};")
    for i, x in enumerate((4, 8)):
        out.append(f"\\draw[dashed,jaune,thick] ({x},-0.15) -- ({x},0.7);")
        if i < len(t): out.append(f"\\node[below,font=\\small] at ({x},-0.15) {{{t[i]}}};")
    out.append("\\end{tikzpicture}\\end{center}\n")
    return "\n".join(out)

def doi(node):
    parts = []; x = 0
    for k in node.find_all(recursive=False):
        kc = classes(k)
        if "doi-link" in kc:
            st = "dashed" if "dash" in kc else "solid"
            parts.append(f"\\draw[{st},thick,<->] (n{x-1}.east) -- ++(1.6,0) coordinate (c{x});")
        else:
            t = "\\\\".join(tex_text(z) for z in k.get_text("\n", strip=True).split("\n"))
            shape = "rounded corners=8pt" if "doi-node" in kc else ""
            col = "corail" if "coral" in k.get("style", "") else ("vert" if "teal" in k.get("style", "") else "black")
            pos = f"right=1.6cm of n{x-1}" if x else ""
            parts.append(f"\\node[draw={col},text={col},thick,{shape},align=center,inner sep=5pt{','+pos if pos else ''}] (n{x}) {{{t}}};")
            x += 1
    return "\\begin{center}\\begin{tikzpicture}\n" + "\n".join(p for p in parts if "\\draw" not in p) + "\n" + \
        "\n".join(f"\\draw[{'dashed' if 'dashed' in p else 'solid'},thick,<->] (n{i}.east) -- (n{i+1}.west);" for i, p in enumerate([q for q in parts if "\\draw" in q])) + \
        "\n\\end{tikzpicture}\\end{center}\n"

def prep(node, base):
    steps = node.find_all(class_="prep-step")
    cells = []
    for s in steps:
        num = s.find(class_="prep-step-num"); tit = s.find(class_="prep-step-title"); svg = s.find("svg"); p = s.find("p")
        img = ""
        if svg:
            name, w = svg_pdf(svg, base); img = f"\\includegraphics[height=2.6cm]{{{name}.pdf}}\\\\[2pt]"
        cells.append(f"\\begin{{minipage}}[t]{{{0.95/len(steps):.3f}\\linewidth}}\\centering\\small "
                     f"\\textbf{{{num.get_text() if num else ''}. {inline(tit) if tit else ''}}}\\\\[2pt]{img}"
                     f"\\raggedright {inline(p) if p else ''}\\end{{minipage}}")
    return "\\par\\noindent " + "\\hfill\n".join(cells) + "\\par\n"

# ---------------------------------------------------------------- document
LEVEL = {"1ere": "Première spécialité", "2nde": "Seconde", "4eme": "Quatrième", "terminale": "Terminale"}
def convert(fname):
    src = open(f"{REPO}/{fname}", encoding="utf-8").read()
    soup = BeautifulSoup(src, "html.parser")
    panel = soup.find(id="panelCours")
    base = fname[:-5]
    lvl = "terminale" if fname.startswith("terminale") else re.search(r"-(1ere|2nde|4eme)", fname).group(1)
    h = soup.find("h1"); cn = h.find(class_="ch-num")  # « Chapitre 18 » est dans son propre span
    if cn: cn.replace_with(cn.get_text(strip=True) + " — ")
    h1 = " ".join(h.get_text().split())
    m = re.match(r"^(.*?)\s*[—–-]\s+(.*)$", h1)
    chap, title = (m.group(1), m.group(2)) if m else ("", h1)
    badge = soup.find(class_="badge-inline")
    theme = badge.get_text(strip=True) if badge else ""
    bc = classes(badge) if badge else []
    em = "2697" if "chimie" in bc or "mixte" in bc else ("269b" if "physique" in bc else "1f4d6")
    clean(panel)
    body = "".join(block(k, base) for k in panel.children)
    body = re.sub(r"\n{3,}", "\n\n", body)
    head = open("/home/claude/imprim/preambule.tex", encoding="utf-8").read()
    doc = head.replace("@FOOT@", tex_text(chap)) + f"""
\\begin{{document}}
\\noindent
\\begin{{minipage}}[t]{{0.56\\linewidth}}\\vspace{{0pt}}
\\textbf{{\\large {"Enseignement scientifique" if lvl == "terminale" else "Physique-Chimie"}, {LEVEL[lvl]}}}\\\\
{{\\small\\itshape Cours à garder dans le classeur, à relire avec la page du site.}}
\\end{{minipage}}\\hfill
\\begin{{minipage}}[t]{{0.42\\linewidth}}\\vspace{{0pt}}\\raggedleft
\\adjustbox{{max width=\\linewidth}}{{\\tcbox[colback=orangeF,colframe=orange,boxrule=0.6pt,arc=2pt,left=6pt,right=6pt]{{\\twemoji{{{em}}}\\; \\textbf{{{tex_text(theme + ' · ' if theme else '')}{tex_text(chap)}}}}}}}
\\end{{minipage}}\\par
\\vspace{{3pt}}{{\\color{{orange}}\\rule{{\\linewidth}}{{0.6pt}}}}
\\begin{{center}}\\LARGE\\bfseries {tex_text(title)}\\end{{center}}
{body}
\\end{{document}}
"""
    os.makedirs(OUT, exist_ok=True)
    open(f"{OUT}/{base}.tex", "w", encoding="utf-8").write(doc)
    return base

if __name__ == "__main__":
    for f in sys.argv[1:]: print(convert(f))
