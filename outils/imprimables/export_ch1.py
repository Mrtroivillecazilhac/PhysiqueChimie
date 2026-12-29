# Exporte les schémas du chapitre 1 de 1ère en PDF, pour chapitre1-1ere-manuel.tex
# usage : python3 export_ch1.py dossier_de_compilation
import sys, re, subprocess
import schemas_1ere as m
B = sys.argv[1]
for (k, c), (_, svg) in m.F.items():
    if k != 1: continue
    w, h = re.search(r'viewBox="0 0 (\S+) (\S+)"', svg).groups()
    open(f"{B}/ch1-{c}.svg", "w").write(svg.replace("<svg", f'<svg width="{w}pt" height="{h}pt"', 1))
    subprocess.run(["rsvg-convert", "-f", "pdf", "--dpi-x", "72", "--dpi-y", "72", "-o", f"{B}/ch1-{c}.pdf", f"{B}/ch1-{c}.svg"], check=True)
