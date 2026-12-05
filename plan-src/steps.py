import re
NATIVE = ('وظ','وقت','واجب','واضح','وصف','وحد','ورق','وسط','وزن','وراه','وش','ويب')
COND = ('لو ','لما ','عشان ','بعد ما ','قبل ما ','لحد ما ')
def _strip_w(p):
    if p.startswith('و') and len(p) > 1 and not p.startswith(NATIVE):
        return p[1:]
    return p
def _commas(s):
    # split on '، ' outside parentheses
    parts, depth, cur = [], 0, ''
    i = 0
    while i < len(s):
        c = s[i]
        if c == '(': depth += 1
        if c == ')': depth = max(0, depth-1)
        if depth == 0 and s.startswith('، ', i):
            parts.append(cur); cur = ''; i += 2; continue
        cur += c; i += 1
    parts.append(cur)
    return [p.strip() for p in parts]
def split_steps(text):
    out = []
    for s in re.split(r'(?<=[^\s.][.!])\s+(?=\S)', text.strip()):
        s = s.strip().rstrip('.').strip()
        if not s: continue
        if '، ' not in s and ':' not in s and ' + ' in s:
            out += [p.strip() for p in s.split(' + ')]; continue
        parts = _commas(s)
        if (len(parts) > 1 and ':' not in s and all(len(p.split()) >= 2 for p in parts)
                and not parts[0].startswith(COND)):
            out += [parts[0]] + [_strip_w(p) for p in parts[1:]]
        else:
            out.append(s)
    return [_strip_w(x) for x in out]

def attach(texts, links):
    S = [dict(t=x, l=[]) for x in texts] or [dict(t='', l=[])]
    rest = []
    for lb, u in links:
        for st in S:
            if lb in st['t']:
                st['l'].append([lb, u]); break
        else:
            rest.append([lb, u])
    S[0]['l'] = rest + S[0]['l']
    return S

def task_steps(t, src=None, buf=False):
    if t['k'] == 'learn' and src and not buf:
        main, alts = src[0], src[1:]
        t['s'] = [dict(t=main[0], n=main[2] or '', l=[['افتح', main[1]]])]
        t['alt'] = [dict(t=a[0], n=a[2] or '', l=[['افتح', a[1]]]) for a in alts]
    else:
        t['s'] = attach(split_steps(t['d']), t['l'])
    return t
