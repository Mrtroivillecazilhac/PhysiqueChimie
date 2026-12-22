"""Met en italique les grandeurs (m, V, ρ…) et laisse droits les unités, les points et les mots."""
import re
from bs4 import NavigableString, Tag
UNIT = set('mgLsNCVAJKWh')
OP = r'[=×/+−±<>≤≥≈^]'
def _apres(t):  # texte qui suit le nœud
    n = t.next_sibling
    while n is not None and not isinstance(n, (NavigableString, Tag)): n = n.next_sibling
    return n
def _avant(t):
    s = ''; n = t
    while n is not None and len(s) < 12:
        p = n.previous_sibling
        if p is None:
            n = n.parent
            if n is None or n.name in ('p', 'td', 'th', 'li', 'div', 'summary', 'body', 'h3', 'main'): break
            continue
        s = p.get_text() + s; n = p
    return s
def _suite(t):
    s = ''; n = t
    while n is not None and len(s) < 8:
        q = n.next_sibling
        if q is None:
            n = n.parent
            if n is None or n.name in ('p', 'td', 'th', 'li', 'div', 'summary', 'body', 'h3', 'main'): break
            continue
        s += q.get_text(); n = q
    return s
def est_grandeur(c, av, ap, ind, exp, periode=False):
    av = av.replace('\u00a0', ' ').replace('\u202f', ' '); ap = ap.replace('\u00a0', ' ').replace('\u202f', ' ')
    if 'α' <= c <= 'ω': return c != 'π'
    if c in 'MC': return False
    if re.search(r'\b[Pp]oint $', av): return False
    if c == 'G' and av.endswith(' et ') and ap[:2] == ', ': return True
    if c == 'N' and re.search(r'\)\s$', av): return False
    if c == 'T' and periode: return True
    if c == 'R' and (av.endswith('restaurant ') or ap.startswith(' et C')): return False
    op_ap = bool(re.match(r'\s*' + OP, ap)); op_av = bool(re.search(OP + r'\s*\(?$', av))
    if av.endswith('Δ'): return True
    if c in UNIT and not av.endswith(('U(', 'U (')):
        if ind: return True
        if re.search(r'\d\s?$', av) or re.search(r'[·/]$', av) or ap.startswith('·'): return False
        if re.search(r'\ben $', av) or (re.search(r'\($', av) and ap.startswith(')')): return False
        if re.search(r'^\s*/\s*(L|mL)\b', ap): return False
    if av.endswith(('U(',)): return True
    if c in 'GCOTAB': return bool(re.match(r' = \d', ap)) or (op_av and op_ap) or (c == 'A' and av.endswith('note ')) if c != 'T' else False
    if c == 'S': return False
    if c == 'a': return ap.startswith(' et b') or (op_ap and not av.strip().endswith('il')) or exp or (op_av and ap.startswith(' '))
    if c == 'y': return av.endswith('; ')
    if c in 'JKWH': return op_ap
    if c == 's': return op_ap or ind
    if c in 'bcdef' and re.match(r'\. ?', ap) and (not av.strip() or av.rstrip().endswith(('.', '?', ']', ')', '»'))): return False
    return c.isalpha()
def italiques(racine, periode=False):
    for v in racine.select('.vec'):
        if 'M' in v.get_text(): v['class'] = 'vec pt'  # nom de points : lettres droites
    for t in list(racine.find_all(string=True)):
        if not isinstance(t, NavigableString) or type(t) is not NavigableString: continue
        if t.find_parent(['sub', 'sup', 'svg', 'code', 'script', 'style', 'button', 'a', 'title']) or t.find_parent(class_=['v', 'nuc', 'vec', 'pts', 'qn']): continue
        s = str(t).replace('2ab', '2a\u200bb'); p = t.parent; L = []; k = 0; mod = False
        for m in re.finditer(r"(?<![A-Za-zÀ-ÿŒœ0-9'’₀-₉])([A-Za-zα-ω])(?![A-Za-zÀ-ÿŒœ0-9]|['’][A-Za-zÀ-ÿŒœ])|(?<=\d)([dfab])(?![A-Za-zÀ-ÿ])|(?<=\u200b)(b)", s):
            c = m.group(1) or m.group(2) or m.group(3); i = m.start()
            av = s[:i] if i > 5 else _avant(t) + s[:i]; rest = s[m.end():]; n = _apres(t) if not rest else None
            ap = rest if len(rest) > 5 else rest + _suite(t)
            if ap[:1] and ap[:1] in "-‑": continue
            if m.group(1) and not est_grandeur(c, av, ap, n is not None and getattr(n, 'name', '') == 'sub', n is not None and getattr(n, 'name', '') == 'sup', periode): continue
            L.append(s[k:i]); L.append(('v', c)); k = m.end(); mod = True
        if not mod: continue
        L.append(s[k:]); soup = racine
        while soup.parent is not None: soup = soup.parent
        neufs = []
        for x in L:
            if isinstance(x, tuple):
                e = soup.new_tag('i'); e['class'] = 'v'; e.string = x[1]; neufs.append(e)
            elif x: neufs.append(NavigableString(x.replace('\u200b', '')))
        for x in neufs: t.insert_before(x)
        t.extract()
def espaces(racine):  # espaces insécables et « × 10ⁿ »
    U = r'(?:mm|cm|km|m|µm|nm|kg|mg|g|mL|L|N|J|s|min|ms|°C|V|A|Hz|pts?|points?|m·s|km·h|g·mL|g·L|mg·L|N·kg|images)'
    for t in list(racine.find_all(string=True)):
        if type(t) is not NavigableString or t.find_parent(['svg', 'code', 'script', 'style']): continue
        s = str(t); o = s
        s = re.sub(r'(?<=\d)\s?×\s?(?=10$|10\b)', '\u00a0×\u00a0', s)
        s = re.sub(r'(?<=\d) (?=' + U + r'(?![A-Za-zÀ-ÿ]))', '\u00a0', s); s = re.sub(r'(?<=\d) (?=\d{3}\b)', '\u00a0', s)
        s = re.sub(r' (?=[:;?!»%])', '\u00a0', s); s = re.sub(r'(?<=«) ', '\u00a0', s); s = re.sub(r' (?=[=×≈↔])|(?<=[=×≈↔]) ', '\u00a0', s) if len(s) < 60 else s
        if re.fullmatch(r'\)?\s*[-+−/×=]\s*\(?[\d,½]*\s*[×/]?\s*\(?', s): s = s.replace(' ', '\u00a0')
        s = s.replace("'", '’')
        if s != o: t.replace_with(NavigableString(s))
