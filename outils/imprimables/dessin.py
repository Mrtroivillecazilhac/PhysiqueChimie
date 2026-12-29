# Outils de dessin des schémas imprimés (SVG, 700 unités = largeur du texte).
# Couleurs d'impression : tout doit rester lisible en noir et blanc.
import re, math
K='#1e1e1e'; G='#777777'; L='#e6e6e6'; M='#bdbdbd'; W='#ffffff'
B='#2f5f99'; BF='#d6e4f4'; O='#b85c12'; OF='#fbe3cd'; V='#2f7a5d'; R='#b8412c'; RF='#f6d5cd'
def n(x): return f'{x:.1f}'.rstrip('0').rstrip('.')
def T(x,y,s,z=13,a='middle',c=K,b=0,i=0):
    """texte ; *italique*, _{indice}, ^{exposant}"""
    out='';dy=0
    for m in re.finditer(r'\*([^*]+)\*|_\{([^}]*)\}|\^\{([^}]*)\}|([^*_^]+)',s):
        it,sb,sp,tx=m.groups()
        if sb is not None or sp is not None:
            d=(z*.24 if sb is not None else -z*.38); v=sb if sb is not None else sp
            out+=f'<tspan dy="{n(d-dy)}" font-size="{n(z*.72)}">{v}</tspan>'; dy=d
        else:
            v=it or tx; att=f' dy="{n(-dy)}"' if dy else ''; dy=0
            out+=f'<tspan{att}{" font-style=\"italic\"" if it else ""}>{v}</tspan>'
    return f'<text xml:space="preserve" x="{n(x)}" y="{n(y)}" font-size="{z}" text-anchor="{a}" fill="{c}"{" font-weight=\"bold\"" if b else ""}{" font-style=\"italic\"" if i else ""}>{out}</text>'
def Ln(x1,y1,x2,y2,c=K,w=1.3,d=''): return f'<line x1="{n(x1)}" y1="{n(y1)}" x2="{n(x2)}" y2="{n(y2)}" stroke="{c}" stroke-width="{w}"{f" stroke-dasharray=\"{d}\"" if d else ""}/>'
def A(x1,y1,x2,y2,c=K,w=2,h=8,d=''):
    a=math.atan2(y2-y1,x2-x1); q=lambda t:(x2-h*math.cos(a+t),y2-h*math.sin(a+t)); p1,p2=q(.42),q(-.42)
    return Ln(x1,y1,x2-h*.7*math.cos(a),y2-h*.7*math.sin(a),c,w,d)+f'<polygon points="{n(x2)},{n(y2)} {n(p1[0])},{n(p1[1])} {n(p2[0])},{n(p2[1])}" fill="{c}"/>'
def AA(x1,y1,x2,y2,c=K,w=1.2,h=6): return A((x1+x2)/2,(y1+y2)/2,x2,y2,c,w,h)+A((x1+x2)/2,(y1+y2)/2,x1,y1,c,w,h)
def Re(x,y,w,h,f='none',c=K,s=1.3,r=0,d=''): return f'<rect x="{n(x)}" y="{n(y)}" width="{n(w)}" height="{n(h)}" rx="{r}" fill="{f}" stroke="{c}" stroke-width="{s}"{f" stroke-dasharray=\"{d}\"" if d else ""}/>'
def C(x,y,r,f='none',c=K,s=1.3,d=''): return f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(r)}" fill="{f}" stroke="{c}" stroke-width="{s}"{f" stroke-dasharray=\"{d}\"" if d else ""}/>'
def E(x,y,a,b,f='none',c=K,s=1.3,d=''): return f'<ellipse cx="{n(x)}" cy="{n(y)}" rx="{n(a)}" ry="{n(b)}" fill="{f}" stroke="{c}" stroke-width="{s}"{f" stroke-dasharray=\"{d}\"" if d else ""}/>'
def Pa(d,c=K,s=1.3,f='none',da=''): return f'<path d="{d}" fill="{f}" stroke="{c}" stroke-width="{s}" stroke-linejoin="round"{f" stroke-dasharray=\"{da}\"" if da else ""}/>'
def Po(pts,c=K,s=1.6,f='none',d=''): return Pa('M'+' L'.join(f'{n(x)} {n(y)}' for x,y in pts),c,s,f,d)
def Ve(x,y,s,sub='',c=K,z=15,a='start'):
    """nom de vecteur, flèche au-dessus ; s peut faire plusieurs lettres (MM')"""
    w=z*.62*len(s.replace("'",''))+(z*.25 if "'" in s else 0); tot=w+len(sub)*z*.36
    if a=='middle': x-=tot/2
    if a=='end': x-=tot
    return T(x,y,f'*{s}*'+(f'_{{{sub}}}' if sub else ''),z,'start',c)+A(x,y-z*.88,x+w+3,y-z*.88,c,1,4)
def S(h,*p,w=700,t=None):
    lab=t or 'schéma'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" data-brut="1" data-print-width="{w/700:.2f}" role="img" aria-label="{lab}" font-family="Latin Modern Roman,LMRoman,serif">'+''.join(p)+'</svg>'
def Be(x,y,w,h,lv,f=L):
    """bécher : (x,y) coin haut gauche, lv = niveau du liquide (0 à 1)"""
    yl=y+h*(1-lv); return Re(x+1,yl,w-2,y+h-yl,f,'none',0)+Ln(x,yl,x+w,yl,K,1)+Pa(f'M{x-4} {y} L{x} {y+4} L{x} {y+h} L{x+w} {y+h} L{x+w} {y+4} L{x+w+4} {y}',K,1.6)
