"""Figures des fiches, redessinées en SVG à l'échelle exacte (1 unité = 1 pixel à 300 dpi, 118,11 unités = 1 cm)."""
import math
F = "LMRoman,'Latin Modern Roman',serif"
def T(x, y, t, s=38, a='middle', fill='#000', w=400, i=False):
    st = ' font-style="italic"' if i else ''
    return f'<text x="{x}" y="{y}" font-size="{s}" text-anchor="{a}" fill="{fill}" font-weight="{w}"{st}>{t}</text>'
def sub(n, k): return f'{n}<tspan dy="8" font-size="27">{k}</tspan>'
def M(x, y, k, a='middle'): return T(x, y, sub('M', k), 40, a)
def croix(x, y, r=15, w=4.2): return f'<path d="M{x-r} {y}H{x+r}M{x} {y-r}V{y+r}" stroke="#000" stroke-width="{w}" fill="none"/>'
def L(p, c='#000', w=4.2, fill='none', dash='', extra=''):
    d = 'M' + 'L'.join(f'{x} {y}' for x, y in p); d += 'Z' if extra == 'Z' else ''
    return f'<path d="{d}" stroke="{c}" stroke-width="{w}" fill="{fill}"' + (f' stroke-dasharray="{dash}"' if dash else '') + ' stroke-linejoin="miter"/>'
def fleche(x1, y1, x2, y2, w=5):
    a = math.atan2(y2-y1, x2-x1); l = 24; c, s = math.cos(a), math.sin(a)
    return L([(x1, y1), (round(x2-l*.8*c, 1), round(y2-l*.8*s, 1))], w=w) + '<path d="M%g %gL%.1f %.1fL%.1f %.1fZ"/>' % (x2, y2, x2-l*c-10*s, y2-l*s+10*c, x2-l*c+10*s, y2-l*s-10*c)
def vecteur(x, y, nom, ind, larg=26):  # nom surmonté d'une flèche
    ax = x + (6 if larg < 40 else 0)
    return T(x, y, f'{nom}<tspan dy="8" font-size="27" font-style="normal">{ind}</tspan>' if ind else nom, 42, 'start', i=True) + f'<path d="M{ax} {y-36}h{larg}m-9 -5.5l10 5.5l-10 5.5" stroke="#000" stroke-width="2.6" fill="none"/>'
def svg(w, h, corps, alt): return f'<svg class="fig" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w/118.11:.2f}cm" font-family="{F}" role="img" aria-label="{alt}">' + ''.join(corps) + '</svg>'

def luffy():
    vag = lambda y0, ph: '<path fill="none" stroke="#808080" stroke-width="3.2" d="M' + 'L'.join(f'{x} {y0-8.4*math.sin((x-ph)*2*math.pi/148):.1f}' for x in range(22, 782, 6)) + '"/>'
    return svg(1889, 897, [
        T(24, 58, 'Figure A. Luffy suspendu sous le rocher', 38, 'start', w=700), T(968, 58, 'Figure B. Luffy immobile sur un rocher incliné', 38, 'start', w=700),
        L([(23.5, 70), (700, 70), (662, 94), (378, 100), (189, 165), (107, 354), (23.5, 401)], fill='#d9d9d9', extra='Z'), T(118, 124, 'rocher', 34, 'start', '#404040'),
        L([(508.5, 96), (508.5, 460)], '#4d4d4d', 5, dash='21 9'), T(533, 265, 'bras', 34, 'start', '#404040'), T(533, 298, '(modélisé', 34, 'start', '#404040'), T(533, 331, 'par un fil)', 34, 'start', '#404040'),
        croix(508.5, 495.5, 17.5, 5), T(465, 491, 'G', 40), T(36, 808, 'mer', 34, 'start', '#666'), vag(832, 0), vag(867.5, 125),
        L([(994, 779), (1763, 420), (1763, 779)], fill='#e0e0e0', extra='Z'), L([(1404, 587), (1479, 552), (1414, 413), (1339, 448)], '#666', 3.4, 'none', '14 6', 'Z'),
        croix(1409.5, 500.5, 17.5, 5), T(1366, 489, 'G', 40), T(1170, 765, '25°', 36, 'start')], 'Figures A et B : Luffy suspendu, puis sur un rocher incliné')
def nox():
    P = [(236, 684), (378, 436), (520, 259), (661, 153), (803, 117), (945, 153), (1087, 259), (1228, 436), (1370, 684)]
    E = [(189, 756), (335, 404), (477, 227), (619, 121), (803, 78), (987, 121), (1129, 227), (1271, 404), (1417, 756)]
    def sol(x0, x1, n):
        s = f'<path d="M{x0} 779H{x1}V896H{x0}Z" fill="#d9d9d9" stroke="#8c8c8c" stroke-width="2.4"/><path d="M{x0} 838H{x1}'
        p = 59.05; k = x0 if x0 else 0.0; xs = []; x = x0 + p
        while x < x1 - 2: xs.append(x); x += p
        return s + ''.join(f'M{a:.1f} 779V896' for a in xs) + '" stroke="#8c8c8c" stroke-width="2.4" fill="none"/>'
    return svg(1771, 897, [T(24, 78, 'Console, 60 images/s', 38, 'start'), T(425, 78, '<tspan font-style="italic">τ</tspan> = 0,10 s', 38, 'start'),
        L([(1323.5, 59), (1559.5, 59)]), L([(1323.5, 40), (1323.5, 78)]), L([(1559.5, 40), (1559.5, 78)]), T(1441, 33, '1 m', 38),
        sol(0, 236, 4), sol(945, 1653.5, 12), L([(165.5, 590.5), (307.5, 590.5), (307.5, 779.5), (165.5, 779.5)], '#999', 3, dash='13 5', extra='Z'),
        T(134, 556, 'Nox', 34, fill='#666'), T(591, 850, 'vide', 38, fill='#666', i=True),
        '<rect x="1212" y="817" width="174" height="44" fill="#d9d9d9"/>', T(1299, 850, 'plateforme', 34, fill='#404040')] + [croix(x, y) for x, y in P] + [M(x, y, k) for k, (x, y) in enumerate(E)], 'Positions successives de Nox pendant le saut')
def petanqueA():
    PTS = [float(v) for v in "13.5 610.5 428.5 611.5 517.5 616.5 464.5 624.5 386.5 627.5 158.5 648.5 349.5 651.5 480.5 661.5 551.5 671.5 335.5 676.5 305.5 681.5 135.5 685.5 397.5 686.5 152.5 687.5 216.5 687.5 33.5 698.5 673.5 698.5 416.5 711.5 580.5 715.5 207.5 718.5 154.5 724.5 672.5 726.5 307.5 738.5 623.5 739.5 561.5 740.5 527.5 745.5 158.5 752.5 341.5 755.5 25.5 758.5 470.5 759.5 280.5 761.5 76.5 789.5 397.5 800.5 542.5 802.5 594.5 802.5 635.5 802.5 278.5 806.5 49.5 810.5 478.5 810.5 251.5 817.5 216.5 828.5 99.5 834 489 836 609 841 507 860 643 864 392 867 432 867 595 876 340 875 515 895 614 898 495 915 268 902 351 891".split()]
    return svg(708, 944, ['<rect y="589.5" width="708" height="354.5" fill="#e6e6e6"/>'] + [f'<circle cx="{x}" cy="{y}" r="3.8" fill="#999"/>' for x, y in zip(PTS[::2], PTS[1::2])] +
        [L([(0, 589.5), (708, 589.5)]), T(14, 66, 'Figure A', 40, 'start', w=700), '<circle cx="354.5" cy="519" r="70.5" fill="none" stroke="#737373" stroke-width="3.6" stroke-dasharray="14 5.4"/>',
         croix(354.5, 519.5), T(262, 492, 'G', 40), T(18, 912, 'terrain', 34, 'start', '#595959')], 'Boule posée sur le terrain')
def petanqueB():
    X = [94.5, 449.5, 744.5, 980.5, 1157.5, 1276]
    return svg(1615, 354, [T(24, 60, 'Figure B', 38, 'start', w=700), T(230, 60, '<tspan font-style="italic">τ</tspan> = 0,20 s', 38, 'start'), T(450, 60, '1 cm ↔ 0,20 m', 38, 'start'),
        L([(35, 200.5), (1497, 200.5)], '#999', 3, dash='13 5')] + [croix(x, 200.5) for x in X] + [M(x, 266, k) for k, x in enumerate(X)] +
        ['<circle cx="1458.5" cy="200.5" r="21.5" fill="#595959" stroke="#000" stroke-width="4"/>', T(1473, 272, 'cochonnet', 34, fill='#666')], 'Positions successives de la boule')
def bowl(cor=False):
    P = [(189.5, 106.5), (204.5, 251.5), (268.5, 430.5), (405.5, 616.5), (624.5, 760.5), (898.5, 815.5), (1171.5, 760.5), (1390.5, 616.5), (1528.5, 430.5), (1591.5, 251.5), (1606.5, 106.5)]
    E = [(254, 158), (273, 247), (331, 408), (454, 575), (652, 705), (898, 754), (1144, 705), (1341, 575), (1465, 408), (1522, 247), (1541, 158)]
    c = ['<path d="M0 106.5H124.5A773.5 773.5 0 0 0 1671.5 106.5H1795" fill="none" stroke="#8c8c8c" stroke-width="9"/>'] + [croix(x, y) for x, y in P] + [M(x, y, k) for k, (x, y) in enumerate(E)] + \
        [L([(35.5, 933.5), (272.5, 933.5)], w=5), L([(35.5, 917), (35.5, 950)], w=5), L([(272.5, 917), (272.5, 950)], w=5), T(154, 893, '0,50 m', 40), T(1768, 933, 'Figure 1', 40, 'end', i=True)]
    if cor:
        def v(a, b, cm):
            d = math.hypot(b[0]-a[0], b[1]-a[1]); k = cm*118.11/d; return fleche(a[0], a[1], round(a[0]+(b[0]-a[0])*k, 1), round(a[1]+(b[1]-a[1])*k, 1))
        c += [fleche(*P[0], *P[10]), T(898, 78, sub('M', 0) + '<tspan dy="-8">M</tspan><tspan dy="8" font-size="27">10</tspan>', 42), '<path d="M842 30h112m-9 -5.5l10 5.5l-10 5.5" stroke="#000" stroke-width="2.6" fill="none"/>',
              v(P[1], P[2], 4.0), v(P[5], P[6], 5.9), vecteur(405, 697, 'v', '1'), vecteur(1624, 637, 'v', '5')]
    return svg(1795, 980, c, 'Figure 1 : positions du point G dans le bowl' + (', corrigée' if cor else ''))
def pinata(cor=False):
    c = ['<path d="M11 35L556 17" stroke="#4d4d4d" stroke-width="21" stroke-linecap="round"/>', L([(283.5, 28), (283.5, 254)]), '<circle cx="284" cy="354" r="100" fill="#ebebeb" stroke="#000" stroke-width="4"/>']
    for p in ([(176, 206), (257, 267), (208, 301)], [(392, 206), (311, 267), (360, 301)], [(108, 411), (210, 410), (191, 353)], [(459, 411), (358, 410), (376, 353)], [(254, 442), (314, 442), (284, 539)]): c.append(L(p, w=3.8, fill='#fff', extra='Z'))
    c += ['<path d="M272 342L296 367M296 342L272 367" stroke="#000" stroke-width="5.4"/>', T(324, 388, 'G', 42), T(554, 858, 'Figure 2', 40, 'end', i=True)]
    if cor: c += [fleche(293, 355, 293, 95, 6), fleche(284, 355, 284, 615, 6), vecteur(320, 118, 'F', 'corde/S'), vecteur(320, 613, 'P', '')]
    return svg(566, 874, c, 'Figure 2 : la piñata suspendue' + (', corrigée' if cor else ''))
def trampoline():
    Y = [826.5, 566.5, 363.5, 219.5, 132.5, 103.5]; E = [(269, 836), (269, 576), (269, 373), (269, 229), (269, 151)]
    return svg(448, 968, [croix(224.5, y) for y in Y] + [M(x, y, k, 'start') for k, (x, y) in enumerate(E)] + [M(180, 107, 5, 'end'), L([(71.5, 589.5), (71.5, 708.5)], w=6), L([(55, 589.5), (88, 589.5)], w=5), L([(55, 708.5), (88, 708.5)], w=5),
        T(71, 562, '0,20 m', 38), '<path d="M34.5 960V867.5H413.5V960" fill="none" stroke="#737373" stroke-width="9"/>', T(212, 933, 'Figure 3', 40, i=True)], 'Figure 3 : positions du sauteur pendant la montée')
FIG = {'fiche-luffy-2nde-a3a9fd76': luffy, 'fiche-nox-2nde-46ce2cb4': nox, 'fiche-petanque-2nde-93667896': petanqueA, 'fiche-petanque-2nde-72416aed': petanqueB,
       'entrainement-ch4-6-2nde-fig1': bowl, 'entrainement-ch4-6-2nde-fig1-corrige': lambda: bowl(True), 'entrainement-ch4-6-2nde-fig2': pinata, 'entrainement-ch4-6-2nde-fig2-corrige': lambda: pinata(True), 'entrainement-ch4-6-2nde-fig3': trampoline}
