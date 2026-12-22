#!/usr/bin/env python3
"""Build the bento tile illustrations in present/svg/tiles/.

Every tile is composed ONLY from the real Kahoot! glyphs / logos / answer shapes in present/svg
(inlined whole, uniformly scaled, ids re-prefixed) plus neutral geometry (cards, lines, bars, dots).
Run:  python3 present/svg/tiles/build-tiles.py   -> writes <segment>-<tile>.svg, README.md, contact-sheet.html
"""
import html
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.dirname(HERE)  # present/svg

INK, INK2, MUTE, LINE, FILL, HAIR = '#1d1d1f', '#424245', '#6e6e73', '#e8e8ed', '#f5f5f7', '#d2d2d7'
SHAPE_COL = {'triangle': '#E21B3C', 'diamond': '#1368CE', 'circle': '#D89E00', 'square': '#26890C'}
PURPLE = dict(name='Kahoot! purple #46178F (light #864CBF)', a='#46178F', a2='#864CBF', t='#F3EDFA', t2='#E4D7F5')
BLUE = dict(name='Kahoot! 360 blue #2636BF (light #6A7FE6)', a='#2636BF', a2='#6A7FE6', t='#EEF1FD', t2='#D9E0FA')
FONT = "Montserrat,'Helvetica Neue',Helvetica,Arial,sans-serif"


# ---------------------------------------------------------------- sources
def _file(rel):
    s = open(os.path.join(SRC, rel)).read()
    vb = [float(v) for v in re.search(r'viewBox="([^"]+)"', s).group(1).split()]
    inner = s[s.index('>', s.index('<svg')) + 1:s.rindex('</svg>')]
    return vb, inner


def _gslides():
    """Google Slides file icon, lifted whole from illustrations/import-sync.svg (Figma 18:153702)."""
    s = open(os.path.join(SRC, 'illustrations/import-sync.svg')).read()
    a = s.index('<mask id="k-import-sync-d"')
    b = s.index('<g clip-path="url(#k-import-sync-n)">')
    body = s[a:b]
    defs = ''.join(re.findall(r'<(?:linear|radial)Gradient id="k-import-sync-[gm]".*?</(?:linear|radial)Gradient>', s))
    return [20.25, 78.45, 91.5, 122.8], body + '<defs>' + defs + '</defs>'


def _canva():
    """Canva colour wordmark: the gradient layers that sit under the white fill in logos/partners/canva-white.svg
    (Figma 2858:39331). The white top layer is dropped; the shared path is defined once and reused."""
    vb, inner = _file('logos/partners/canva-white.svg')
    paths = re.findall(r'<path fill="([^"]+)" d="([^"]+)"/>', inner)
    d = paths[0][1]
    fills = [f for f, dd in paths if dd == d and f != '#fff']
    defs = inner[inner.index('<defs>') + 6:inner.index('</defs>')]
    uses = ''.join(f'<use href="#k-canva-w" fill="{f}"/>' for f in fills)
    body = f'<g clip-path="url(#k-canva-white-a)">{uses}</g><defs><path id="k-canva-w" d="{d}"/>{defs}</defs>'
    return vb, body


_CACHE = {}


def src(rel):
    if rel not in _CACHE:
        _CACHE[rel] = {'gslides': _gslides, 'canva': _canva}.get(rel, lambda: _file(rel))()
    return _CACHE[rel]


SRC_LABEL = {'gslides': 'Google Slides icon (from illustrations/import-sync.svg)',
             'canva': 'Canva colour wordmark (from logos/partners/canva-white.svg)'}


# ---------------------------------------------------------------- tile builder
class Tile:
    def __init__(self, seg, tid, pal, label, idea):
        self.seg, self.tid, self.pal, self.label, self.idea = seg, tid, pal, label, idea
        self.name = f'{seg}-{tid}'
        self.p = 'kt-' + self.name
        self.defs, self.kfs, self.rules, self.body, self.used = [], {}, [], [], []
        self.n = 0

    # -- primitives
    def add(self, *parts):
        self.body.extend(parts)

    def glyph(self, rel, x, y, w, color=None):
        vb, inner = src(rel)
        self.n += 1
        pid = f'{self.p}-g{self.n}'
        inner = re.sub(r'(id="|url\(#|href="#)k-', lambda m: m.group(1) + pid + '-', inner)
        if color:
            inner = inner.replace('currentColor', color)
        sc = w / vb[2]
        if rel not in self.used:
            self.used.append(rel)
        return f'<g transform="translate({x - vb[0] * sc:.2f} {y - vb[1] * sc:.2f}) scale({sc:.4f})">{inner}</g>'

    def gc(self, rel, cx, cy, size, color=None):
        """glyph centred on cx,cy; size = longest side of its (padded) viewBox."""
        vb = src(rel)[0]
        sc = size / max(vb[2], vb[3])
        return self.glyph(rel, cx - vb[2] * sc / 2, cy - vb[3] * sc / 2, vb[2] * sc, color)

    def card(self, x, y, w, h, r=18, fill='#fff', sh=True, extra=''):
        f = f' filter="url(#{self.p}-sh)"' if sh else ''
        return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}"{f}'
                f' stroke="#000" stroke-opacity=".045"{extra}/>')

    def rect(self, x, y, w, h, r, fill, extra=''):
        return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}"{extra}/>'

    def ln(self, x, y, w, h=8, c=LINE, extra=''):
        return self.rect(x, y, w, h, h / 2, c, extra)

    def txt(self, x, y, s, size=14, fill=INK, weight=600, anchor='start', extra=''):
        return (f'<text x="{x}" y="{y}" font-family="{FONT}" font-size="{size}" font-weight="{weight}" fill="{fill}"'
                f' text-anchor="{anchor}" letter-spacing="-.01em"{extra}>{s}</text>')

    def check(self, cx, cy, s=1.0, c='#fff', w=2.4):
        return (f'<path d="M{cx - 5 * s:.1f} {cy + .2 * s:.1f}l{3.4 * s:.1f} {3.4 * s:.1f} {6.6 * s:.1f}-{7 * s:.1f}"'
                f' stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>')

    def ans(self, shape, x, y, size, r=None):
        r = size * .2 if r is None else r
        return self.rect(x, y, size, size, r, SHAPE_COL[shape]) + \
            self.gc(f'icons/answer-shapes/{shape}.svg', x + size / 2, y + size / 2, size * .95, '#fff')

    def ansbar(self, shape, x, y, w, h, extra=''):
        return (f'<g{extra}>' + self.rect(x, y, w, h, min(10, h * .24), SHAPE_COL[shape]) +
                self.gc(f'icons/answer-shapes/{shape}.svg', x + h * .58, y + h / 2, h * .92, '#fff') + '</g>')

    def tint_sq(self, x, y, s, rel, gsize, r=12):
        return self.rect(x, y, s, s, r, self.pal['t']) + self.gc(rel, x + s / 2, y + s / 2, gsize, self.pal['a'])

    # -- animation (all wrapped in prefers-reduced-motion: no-preference; default state = final state)
    def kf(self, name, frames):
        self.kfs[name] = frames
        return f'{self.p}-{name}'

    def rule(self, css):
        self.rules.append(css)

    def cls(self, name):
        return f'{self.p}-{name}'

    def std_anims(self):
        p = self.p
        self.kf('fl', '0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}')
        self.kf('up', 'from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}')
        self.kf('gy', 'from{transform:scaleY(.06)}to{transform:none}')
        self.kf('gx', 'from{transform:scaleX(.04)}to{transform:none}')
        self.kf('tw', '0%,100%{opacity:1;transform:scale(1)}50%{opacity:.72;transform:scale(.94)}')
        self.kf('flow', 'to{stroke-dashoffset:-32}')
        self.kf('draw', 'from{stroke-dashoffset:1}to{stroke-dashoffset:0}')
        self.kf('pop', 'from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}')
        self.kf('ring', '0%{opacity:.35;transform:scale(1)}70%,100%{opacity:0;transform:scale(1.45)}')
        self.rule(f'.{p}-fl{{animation:{p}-fl 5s ease-in-out infinite}}')
        self.rule(f'.{p}-up{{animation:{p}-up .9s cubic-bezier(.2,.7,.2,1) both}}')
        self.rule(f'.{p}-gy{{transform-box:fill-box;transform-origin:50% 100%;animation:{p}-gy 1.3s cubic-bezier(.2,.7,.2,1) both}}')
        self.rule(f'.{p}-gx{{transform-box:fill-box;transform-origin:0 50%;animation:{p}-gx 1.4s cubic-bezier(.2,.7,.2,1) both}}')
        self.rule(f'.{p}-tw{{transform-box:fill-box;transform-origin:50% 50%;animation:{p}-tw 4s ease-in-out infinite}}')
        self.rule(f'.{p}-flow{{animation:{p}-flow 4s linear infinite}}')
        self.rule(f'.{p}-draw{{animation:{p}-draw 1.8s cubic-bezier(.3,.6,.2,1) .2s both}}')
        self.rule(f'.{p}-pop{{transform-box:fill-box;transform-origin:50% 50%;animation:{p}-pop .7s cubic-bezier(.2,.8,.2,1) both}}')
        self.rule(f'.{p}-ring{{transform-box:fill-box;transform-origin:50% 50%;animation:{p}-ring 4s ease-out infinite}}')

    def a(self, name, delay=None):
        d = f' style="animation-delay:{delay}s"' if delay is not None else ''
        return f' class="{self.p}-{name}"{d}'

    def svg(self):
        p = self.p
        css = ''
        body = ''.join(self.body)
        rules = [r for r in self.rules if f'class="{re.match(r"[.]([^{]+)[{]", r).group(1)}"' in body]
        if rules:
            kfs = ''.join(f'@keyframes {p}-{k}{{{v}}}' for k, v in self.kfs.items() if f'animation:{p}-{k} ' in ''.join(rules))
            css = '<style>@media (prefers-reduced-motion:no-preference){' + ''.join(rules) + kfs + '}</style>'
        shadow = (f'<filter id="{p}-sh" x="0" y="0" width="600" height="400" filterUnits="userSpaceOnUse"'
                  f' color-interpolation-filters="sRGB"><feDropShadow dx="0" dy="1" stdDeviation="1" flood-opacity=".05"/>'
                  f'<feDropShadow dx="0" dy="8" stdDeviation="11" flood-opacity=".07"/></filter>')
        return (f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 600 400"'
                f' fill="none" role="img" aria-label="{html.escape(self.idea)}"><title>{html.escape(self.idea)}</title>'
                f'<defs>{shadow}{"".join(self.defs)}</defs>{css}{body}</svg>')


def curve(x1, y1, x2, y2, k=.5):
    dx = (x2 - x1) * k
    return f'M{x1} {y1}C{x1 + dx:.1f} {y1} {x2 - dx:.1f} {y2} {x2} {y2}'


def vcurve(x1, y1, x2, y2, k=.5):
    dy = (y2 - y1) * k
    return f'M{x1} {y1}C{x1} {y1 + dy:.1f} {x2} {y2 - dy:.1f} {x2} {y2}'


def dotted(t, d, c=HAIR, w=2, anim=True):
    cl = t.a('flow') if anim else ''
    return f'<path d="{d}" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-dasharray=".1 8"{cl}/>'


def ring_progress(t, cx, cy, r, pct, w, col, track=LINE):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" stroke="{track}" stroke-width="{w}"/>'
            f'<circle cx="{cx}" cy="{cy}" r="{r}" stroke="{col}" stroke-width="{w}" stroke-linecap="round"'
            f' pathLength="1" stroke-dasharray="{pct} 1" transform="rotate(-90 {cx} {cy})"{t.a("dr2")}/>')


def ring_anim(t, pct):
    t.kf('dr2', f'from{{stroke-dasharray:0 1}}to{{stroke-dasharray:{pct} 1}}')
    t.rule(f'.{t.p}-dr2{{animation:{t.p}-dr2 1.8s cubic-bezier(.3,.6,.2,1) .2s both}}')


# ================================================================= K12 (purple)
def k12_lessons():
    t = Tile('k12', 'lessons', PURPLE, 'Slide sync', 'PowerPoint, PDF, Google Slides and Canva syncing into a Kahoot! slide')
    t.std_anims()
    A = t.pal['a']
    srcs = [('logos/apps/powerpoint.svg', 50), ('gslides', 40), ('logos/apps/pdf.svg', 50), ('canva', 50)]
    ys = [64, 134, 204, 274]
    for i, ((rel, gs), y) in enumerate(zip(srcs, ys)):
        cy = y + 31
        t.add(dotted(t, curve(146, cy, 222, 200, .55)))
    for i, ((rel, gs), y) in enumerate(zip(srcs, ys)):
        t.add(f'<g{t.a("fl", -i * 1.2)}>', t.card(84, y, 62, 62, 17), t.gc(rel, 115, y + 31, gs), '</g>')
    # Kahoot slide card (16:9)
    x, y, w, h = 238, 112, 304, 176
    t.add(t.card(x, y, w, h, 18))
    t.add(t.ln(x + 30, y + 28, 150, 10, INK), t.ln(x + 30, y + 46, 98))
    t.add(t.rect(x + w - 118, y + 22, 94, 58, 10, t.pal['t']))
    t.add(t.gc('icons/kahoot-k.svg', x + w - 71, y + 51, 46, t.pal['a2']))
    bw, bh, gx = 120, 28, 8
    for i, sh in enumerate(['triangle', 'diamond', 'circle', 'square']):
        bx = x + 30 + (i % 2) * (bw + gx)
        by = y + 100 + (i // 2) * (bh + 7)
        t.add(t.ansbar(sh, bx, by, bw, bh, t.a('up', .25 + i * .1)))
    # sync badge
    t.add(f'<circle cx="{x}" cy="200" r="25" fill="{A}" opacity=".35"{t.a("ring")}/>')
    t.add(f'<circle cx="{x}" cy="200" r="25" fill="{A}" stroke="#fff" stroke-width="3"/>')
    t.add(t.gc('icons/slide-sync.svg', x, 200, 40, '#fff'))
    return t


def k12_kahoot_ai():
    t = Tile('k12', 'kahoot-ai', PURPLE, 'Kahoot! Assistant', 'Kahoot! Assistant sparkles generating a question card from a PDF')
    t.std_anims()
    t.add(t.card(214, 84, 172, 200, 18, '#f8f8fa'), t.card(196, 98, 208, 210, 18, '#fcfcfd'))
    x, y, w, h = 178, 114, 244, 212
    t.add(t.card(x, y, w, h, 20))
    t.add(t.rect(x + 20, y + 20, 58, 18, 9, t.pal['t']), t.ln(x + 30, y + 26, 38, 6, t.pal['a2']))
    t.add(t.ln(x + 20, y + 54, 170, 10, INK), t.ln(x + 20, y + 72, 112))
    bw, bh = 99, 40
    for i, sh in enumerate(['triangle', 'diamond', 'circle', 'square']):
        bx = x + 20 + (i % 2) * (bw + 6)
        by = y + 102 + (i // 2) * (bh + 8)
        t.add(t.ansbar(sh, bx, by, bw, bh, t.a('up', .3 + i * .12)))
    t.add(f'<g{t.a("tw")}>', t.gc('icons/ai-sparkles.svg', 444, 112, 112, t.pal['a']), '</g>')
    t.add(dotted(t, curve(160, 236, 178, 236)))
    t.add(f'<g{t.a("fl", -1)}>', t.card(96, 204, 64, 64, 17), t.gc('logos/apps/pdf.svg', 128, 236, 50), '</g>')
    return t


def k12_game_experiences():
    t = Tile('k12', 'game-experiences', PURPLE, 'Game experiences', 'One kahoot, many game experiences: game modes glyph with the four 3D answer shapes')
    t.std_anims()
    t.add(t.card(210, 110, 180, 180, 42))
    t.add(t.gc('icons/game-modes.svg', 300, 200, 124, t.pal['a']))
    for i, (rel, cx, cy, s) in enumerate([('illustrations/shape-3d-triangle-red.svg', 196, 104, 76),
                                          ('illustrations/shape-3d-diamond-blue.svg', 406, 100, 72),
                                          ('illustrations/shape-3d-circle-yellow.svg', 192, 300, 68),
                                          ('illustrations/shape-3d-square-green.svg', 404, 298, 74)]):
        t.add(f'<g{t.a("fl", -i * 1.3)}>', t.gc(rel, cx, cy, s), '</g>')
    return t


def k12_kahootopia():
    t = Tile('k12', 'kahootopia', PURPLE, 'Kahootopia', 'A Kahootopia island that grows as the class learns')
    t.std_anims()
    t.kf('br', '0%,100%{opacity:.9;transform:scale(1)}50%{opacity:.45;transform:scale(1.025)}')
    t.rule(f'.{t.p}-br{{transform-box:fill-box;transform-origin:50% 50%;animation:{t.p}-br 6s ease-in-out infinite}}')
    t.add(f'<circle cx="300" cy="190" r="152" stroke="{t.pal["t2"]}" stroke-width="1.5"{t.a("br")}/>')
    t.add(f'<circle cx="300" cy="190" r="128" stroke="{t.pal["t2"]}" stroke-width="1.5"{t.a("br", -2)}/>')
    t.add(f'<circle cx="300" cy="190" r="104" fill="{t.pal["t"]}"/>')
    t.add(t.gc('icons/kahootopia.svg', 300, 182, 180, t.pal['a']))
    x, y = 368, 284
    t.add(f'<g{t.a("fl", -1.5)}>', t.card(x, y, 168, 56, 28))
    t.add(t.txt(x + 24, y + 25, 'Level 4', 14, INK), t.txt(x + 144, y + 25, '+120', 13, MUTE, 600, 'end'))
    t.add(t.ln(x + 24, y + 34, 120, 6), t.ln(x + 24, y + 34, 84, 6, t.pal['a'], t.a('gx', .4)), '</g>')
    return t


def k12_math():
    t = Tile('k12', 'math', PURPLE, 'Math', 'A personal math path: skills completed, the current skill, the next ones')
    t.std_anims()
    A = t.pal['a']
    P = [(116, 304), (208, 236), (300, 262), (392, 182), (484, 118)]

    def seg(a, b):
        return f'C{a[0] + 52} {a[1]} {b[0] - 52} {b[1]} {b[0]} {b[1]}'
    full = f'M{P[0][0]} {P[0][1]}' + ''.join(seg(P[i], P[i + 1]) for i in range(4))
    done = f'M{P[0][0]} {P[0][1]}' + ''.join(seg(P[i], P[i + 1]) for i in range(2))
    t.add(f'<path d="{full}" stroke="{LINE}" stroke-width="8" stroke-linecap="round"/>')
    t.add(f'<path d="{done}" stroke="{A}" stroke-width="8" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"{t.a("draw")}/>')
    for i, (x, y) in enumerate(P):
        if i < 2:
            t.add(f'<circle cx="{x}" cy="{y}" r="16" fill="{A}" stroke="#fff" stroke-width="3"/>', t.check(x, y, 1.1))
        elif i == 2:
            t.add(f'<circle cx="{x}" cy="{y}" r="20" fill="{A}" opacity=".3"{t.a("ring")}/>')
            t.add(f'<circle cx="{x}" cy="{y}" r="19" fill="#fff" stroke="{A}" stroke-width="4"/>',
                  f'<circle cx="{x}" cy="{y}" r="7" fill="{A}"/>')
        else:
            t.add(f'<circle cx="{x}" cy="{y}" r="14" fill="#fff" stroke="{HAIR}" stroke-width="3"/>')
    t.add(f'<g{t.a("fl")}>', t.card(84, 66, 100, 100, 26), t.gc('icons/math-fx.svg', 134, 116, 78, A), '</g>')
    return t


def k12_reports():
    t = Tile('k12', 'reports', PURPLE, 'Reports', 'A report card: reports glyph and results bars')
    t.std_anims()
    x, y, w, h = 156, 72, 288, 258
    t.add(t.card(x, y, w, h, 24))
    t.add(t.tint_sq(x + 24, y + 24, 44, 'icons/reports.svg', 40))
    t.add(t.ln(x + 80, y + 33, 104, 10, INK), t.ln(x + 80, y + 51, 64))
    base = y + h - 30
    for gy in (base - 40, base - 80, base - 120):
        t.add(f'<path d="M{x + 24} {gy}H{x + w - 24}" stroke="#f0f0f3" stroke-width="1.5"/>')
    hs = [52, 84, 68, 106, 92, 128]
    for i, bh in enumerate(hs):
        bx = x + 28 + i * 42
        col = t.pal['a'] if i == len(hs) - 1 else t.pal['a2']
        op = '' if i == len(hs) - 1 else ' opacity=".55"'
        t.add(t.rect(bx, base - bh, 28, bh, 7, col, op + t.a('gy', .15 + i * .08)))
    t.add(f'<path d="M{x + 24} {base}H{x + w - 24}" stroke="{HAIR}" stroke-width="1.5"/>')
    return t


def k12_schools():
    t = Tile('k12', 'schools', PURPLE, 'Kahoot! EDU', 'One Kahoot! EDU license connecting every teacher')
    t.std_anims()
    t.add(t.card(176, 58, 248, 86, 24))
    t.add(t.gc('logos/kahoot-edu-lockup-light-bg.svg', 300, 101, 196))
    xs = [128, 214, 300, 386, 472]
    ini = ['AM', 'JK', 'LS', 'RP', 'TN']
    for x in xs:
        t.add(f'<path d="{vcurve(300, 144, x, 268, .55)}" stroke="{HAIR}" stroke-width="1.5"/>')
    for i, x in enumerate(xs):
        y = 294
        t.add(f'<circle cx="{x}" cy="{y}" r="27" fill="#fff" filter="url(#{t.p}-sh)"/>',
              f'<circle cx="{x}" cy="{y}" r="23" fill="{FILL}"/>', t.txt(x, y + 5, ini[i], 14, MUTE, 600, 'middle'))
        t.add(f'<g{t.a("pop", .5 + i * .18)}>', f'<circle cx="{x + 20}" cy="{y + 19}" r="12" fill="#fff"/>',
              t.gc('badges/verified.svg', x + 20, y + 19, 26, t.pal['a']), '</g>')
    return t


def k12_proof():
    t = Tile('k12', 'proof', PURPLE, 'Proof', 'Ranked #1 on the Global EdTech Evidence List, used by 10M+ teachers')
    t.std_anims()
    t.add(f'<circle cx="300" cy="160" r="84" fill="#fff" filter="url(#{t.p}-sh)"/>',
          f'<circle cx="300" cy="160" r="68" fill="{t.pal["t"]}"/>')
    t.add(f'<g{t.a("tw")}>', t.gc('icons/evidence-check.svg', 300, 160, 150, t.pal['a']), '</g>')
    for i, (cx, big, small) in enumerate([(206, '#1', 'on evidence'), (394, '10M+', 'teachers')]):
        t.add(f'<g{t.a("fl", -i * 2)}>', t.card(cx - 84, 282, 168, 46, 23))
        t.add(f'<text x="{cx}" y="310" font-family="{FONT}" font-size="15" text-anchor="middle" letter-spacing="-.01em">'
              f'<tspan font-weight="700" fill="{INK}">{big}</tspan><tspan dx="5" font-weight="500" fill="{MUTE}">{small}</tspan></text></g>')
    return t


# ================================================================= HED (360 blue)
def hed_lectures():
    t = Tile('hed', 'lectures', BLUE, 'Lectures', 'A lecture slide turned interactive: pin answers dropping onto the slide image')
    t.std_anims()
    t.kf('drop', 'from{opacity:0;transform:translateY(-16px)}to{opacity:1;transform:none}')
    t.rule(f'.{t.p}-drop{{animation:{t.p}-drop .8s cubic-bezier(.2,.7,.2,1) both}}')
    x, y, w, h = 130, 76, 352, 232
    t.add(t.card(x, y, w, h, 20))
    t.add(t.ln(x + 24, y + 24, 150, 10, INK), t.ln(x + 24, y + 42, 92))
    ix, iy, iw, ih = x + 24, y + 66, w - 48, h - 90
    t.defs.append(f'<clipPath id="{t.p}-img"><rect x="{ix}" y="{iy}" width="{iw}" height="{ih}" rx="12"/></clipPath>')
    t.add(f'<g clip-path="url(#{t.p}-img)">', t.rect(ix, iy, iw, ih, 0, t.pal['t']))
    t.add(f'<path d="M{ix} {iy + 98}C{ix + 70} {iy + 54} {ix + 130} {iy + 92} {ix + 186} {iy + 70}S{ix + 270} {iy + 50} {ix + iw} {iy + 74}V{iy + ih}H{ix}Z" fill="{t.pal["t2"]}"/>')
    t.add(f'<path d="M{ix} {iy + 124}C{ix + 90} {iy + 100} {ix + 170} {iy + 128} {ix + 240} {iy + 108}S{ix + 300} {iy + 104} {ix + iw} {iy + 112}V{iy + ih}H{ix}Z" fill="#C9D3F7" opacity=".7"/></g>')
    for i, (px, py) in enumerate([(236, 222), (322, 196), (410, 214), (282, 262)]):
        s = 36 / 59
        t.add(f'<g{t.a("drop", .3 + i * .18)}>', t.glyph('ui/pin.svg', px - 25 * s, py - 51 * s, 50 * s), '</g>')
    t.add(f'<g{t.a("fl", -1)}>', t.card(92, 252, 66, 66, 18), t.gc('gslides', 125, 285, 42), '</g>')
    return t


def hed_student_voice():
    t = Tile('hed', 'student-voice', BLUE, 'Student voice', 'Live Q&A: student questions ranked by upvotes')
    t.std_anims()
    A = t.pal['a']
    rows = [(96, '24', True), (172, '17', False), (248, '9', False)]
    for i, (y, n, top) in enumerate(rows):
        g = f'<g{t.a("fl", -0.5)}>' if top else f'<g{t.a("up", .2 + i * .12)}>'
        t.add(g, t.card(146, y, 308, 62, 18))
        if top:
            t.add(f'<circle cx="178" cy="{y + 31}" r="17" fill="{A}"/>', t.gc('icons/qa.svg', 178, y + 31, 30, '#fff'))
            t.add(t.ln(206, y + 21, 150, 9, INK), t.ln(206, y + 37, 96))
        else:
            t.add(f'<circle cx="178" cy="{y + 31}" r="16" fill="{FILL}"/>', t.ln(206, y + 21, 132, 9, HAIR), t.ln(206, y + 37, 84))
        pill = t.pal['t'] if top else FILL
        c = A if top else MUTE
        t.add(t.rect(378, y + 17, 56, 28, 14, pill))
        t.add(f'<path d="M391 {y + 34}l5-5 5 5" stroke="{c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>')
        t.add(t.txt(408, y + 36, n, 13, c, 700), '</g>')
    return t


def hed_knowledge_checks():
    t = Tile('hed', 'knowledge-checks', BLUE, 'Assessment', 'Knowledge checks before, during and after the lecture')
    t.std_anims()
    A = t.pal['a']
    t.add(f'<path d="M128 290H472" stroke="{LINE}" stroke-width="3" stroke-linecap="round"/>')
    t.add(f'<path d="M140 290H460" stroke="{A}" stroke-width="3" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"{t.a("draw")}/>')
    xs = [140, 300, 460]
    for x in xs:
        t.add(f'<path d="M{x} 258V280" stroke="{HAIR}" stroke-width="1.5"/>')
    t.add(f'<g{t.a("fl", 0)}>', t.card(80, 138, 120, 120, 26), t.gc('icons/doc-check.svg', 140, 198, 64, A), '</g>')
    t.add(f'<g{t.a("fl", -1.6)}>', t.card(226, 110, 148, 148, 30))
    for i, sh in enumerate(['triangle', 'diamond', 'circle', 'square']):
        t.add(t.ans(sh, 248 + (i % 2) * 56, 132 + (i // 2) * 56, 48, 11))
    t.add('</g>')
    t.add(f'<g{t.a("fl", -3.2)}>', t.card(400, 138, 120, 120, 26), t.gc('icons/reports.svg', 460, 198, 84, A), '</g>')
    for x, lab in zip(xs, ['Before', 'During', 'After']):
        t.add(f'<circle cx="{x}" cy="290" r="8" fill="{A}" stroke="#fff" stroke-width="3"/>')
        t.add(t.txt(x, 330, lab, 14, MUTE, 600, 'middle'))
    return t


def hed_kahoot_ai():
    t = Tile('hed', 'kahoot-ai', BLUE, 'Kahoot! Assistant', 'Course material in, questions out: Kahoot! Assistant sparkles between a document and a question card')
    t.std_anims()
    A = t.pal['a']
    x, y = 84, 100
    t.add(t.card(x, y, 152, 200, 18))
    t.add(t.ln(x + 22, y + 48, 92, 9, INK))
    for i, lw in enumerate([108, 96, 108, 70, 102, 88]):
        t.add(t.ln(x + 22, y + 72 + i * 18, lw, 7))
    t.add(t.gc('logos/apps/pdf.svg', x + 2, y + 6, 58))
    t.add(f'<circle cx="300" cy="200" r="46" fill="{t.pal["t"]}"/>')
    t.add(f'<g{t.a("tw")}>', t.gc('icons/ai-sparkles.svg', 300, 200, 104, A), '</g>')
    t.add(dotted(t, 'M240 200H250'), dotted(t, 'M350 200H360'))
    x2, y2 = 364, 104
    t.add(t.card(x2, y2, 156, 192, 18))
    t.add(t.ln(x2 + 20, y2 + 22, 104, 9, INK), t.ln(x2 + 20, y2 + 38, 70, 7))
    for i, sh in enumerate(['triangle', 'diamond', 'circle', 'square']):
        t.add(t.ansbar(sh, x2 + 20, y2 + 62 + i * 30, 116, 24, t.a('up', .4 + i * .14)))
    return t


def hed_self_study():
    t = Tile('hed', 'self-study', BLUE, 'Self-study', 'A self-paced course with completed steps and a learning-progress ring')
    t.std_anims()
    A = t.pal['a']
    ring_anim(t, .72)
    x, y, w, h = 118, 72, 364, 256
    t.add(t.card(x, y, w, h, 24))
    t.add(t.tint_sq(x + 24, y + 24, 44, 'icons/nav/course.svg', 34))
    t.add(t.ln(x + 80, y + 33, 128, 10, INK), t.ln(x + 80, y + 51, 78))
    for i in range(3):
        ry = y + 104 + i * 44
        cx, cy = x + 40, ry + 14
        if i < 2:
            t.add(f'<g{t.a("pop", .4 + i * .25)}>', f'<circle cx="{cx}" cy="{cy}" r="13" fill="{A}"/>', t.check(cx, cy, .95), '</g>')
            t.add(t.ln(x + 66, ry + 10, [124, 104][i], 8))
        else:
            t.add(f'<circle cx="{cx}" cy="{cy}" r="12" stroke="{A}" stroke-width="2.5"/>', f'<circle cx="{cx}" cy="{cy}" r="4.5" fill="{A}"/>')
            t.add(t.ln(x + 66, ry + 10, 116, 8, HAIR))
    t.add(ring_progress(t, x + 290, y + 152, 46, .72, 10, A))
    t.add(t.txt(x + 290, y + 159, '72%', 20, INK, 700, 'middle'))
    return t


def hed_reports():
    t = Tile('hed', 'reports', BLUE, 'Reports', 'A report that flags the question students struggled with')
    t.std_anims()
    A, R = t.pal['a'], SHAPE_COL['triangle']
    x, y, w, h = 128, 70, 344, 260
    t.add(t.card(x, y, w, h, 24))
    t.add(t.tint_sq(x + 24, y + 24, 44, 'icons/insights-chart.svg', 40))
    t.add(t.ln(x + 80, y + 33, 120, 10, INK), t.ln(x + 80, y + 51, 72))
    for i, pct in enumerate([.86, .74, .31, .90]):
        ry = y + 92 + i * 40
        low = pct < .5
        if low:
            t.add(t.rect(x + 14, ry - 4, w - 28, 36, 12, '#FDEEF1'))
        t.add(t.txt(x + 28, ry + 19, f'Q{i + 1}', 13, R if low else MUTE, 700))
        t.add(t.rect(x + 64, ry + 8, 196, 12, 6, '#fff' if low else FILL))
        t.add(t.rect(x + 64, ry + 8, round(196 * pct), 12, 6, R if low else A, t.a('gx', .2 + i * .1)))
        t.add(t.txt(x + w - 28, ry + 19, f'{round(pct * 100)}%', 13, R if low else INK, 700, 'end'))
    return t


def hed_campus_wide():
    t = Tile('hed', 'campus-wide', BLUE, 'Campus-wide', 'Kahoot! 360 at the centre of lectures, courses, stories and campus events')
    t.std_anims()
    A = t.pal['a']
    sats = [(130, 102, 'icons/host-presentation.svg', 54), (470, 102, 'icons/nav/course.svg', 52),
            (130, 298, 'icons/nav/story.svg', 52), (470, 298, 'icons/calendar.svg', 58)]
    for cx, cy, _, _ in sats:
        t.add(dotted(t, curve(300 + (-1 if cx < 300 else 1) * 86, 200, cx + (38 if cx < 300 else -38), cy, .6)))
    for i, (cx, cy, rel, s) in enumerate(sats):
        t.add(f'<g{t.a("fl", -i * 1.25)}>', t.card(cx - 38, cy - 38, 76, 76, 22), t.gc(rel, cx, cy, s, A), '</g>')
    t.add(t.card(214, 166, 172, 68, 22))
    t.add(t.gc('logos/kahoot-360-lockup-light-bg.svg', 300, 200, 136))
    return t


def hed_ecosystem():
    t = Tile('hed', 'ecosystem', BLUE, 'Ecosystem', 'Kahoot! 360 connected to Canvas, Moodle and SSO')
    t.std_anims()
    A = t.pal['a']
    t.add(dotted(t, curve(212, 200, 140, 130, .6)), dotted(t, curve(388, 200, 460, 130, .6)),
          dotted(t, vcurve(300, 234, 300, 280)))
    t.add(f'<g{t.a("fl", 0)}>', t.card(62, 92, 156, 64, 20), t.gc('logos/partners/canvas.svg', 140, 124, 124), '</g>')
    t.add(f'<g{t.a("fl", -1.7)}>', t.card(382, 92, 156, 64, 20), t.gc('logos/partners/moodle.svg', 460, 124, 112), '</g>')
    t.add(f'<g{t.a("fl", -3.4)}>', t.card(226, 282, 148, 48, 24))
    t.add(t.gc('icons/sso-keyhole.svg', 256, 306, 40, A), t.txt(278, 311, 'SCIM · SSO', 14, INK, 600), '</g>')
    t.add(t.card(212, 166, 176, 68, 22))
    t.add(t.gc('logos/kahoot-360-lockup-light-bg.svg', 300, 200, 140))
    return t


def hed_proof():
    t = Tile('hed', 'proof', BLUE, 'Proof', '97% of the global top 500 universities use Kahoot!')
    t.std_anims()
    ring_anim(t, .97)
    t.add(f'<circle cx="300" cy="196" r="128" fill="#fff" filter="url(#{t.p}-sh)"/>')
    t.add(ring_progress(t, 300, 196, 108, .97, 14, t.pal['a'], t.pal['t']))
    t.add(t.txt(300, 210, '97%', 52, INK, 700, 'middle'))
    t.add(t.txt(300, 240, 'of the top 500', 14, MUTE, 600, 'middle'))
    return t


# ================================================================= BIZ (360 blue)
def biz_presentations():
    t = Tile('biz', 'presentations', BLUE, 'Presentations', 'Your PowerPoint slides, now two-way: live poll results and audience Q&A')
    t.std_anims()
    A, A2 = t.pal['a'], t.pal['a2']
    t.add(dotted(t, 'M150 186H178'))
    t.add(f'<g{t.a("fl", -2)}>', t.card(72, 150, 74, 74, 20), t.gc('logos/apps/powerpoint.svg', 109, 187, 54), '</g>')
    x, y, w, h = 182, 76, 334, 206
    t.add(t.card(x, y, w, h, 20))
    t.add(t.ln(x + 26, y + 26, 150, 10, INK), t.ln(x + 26, y + 44, 92))
    base = y + h - 28
    for i, (bh, sh) in enumerate([(62, 'triangle'), (102, 'diamond'), (40, 'circle'), (78, 'square')]):
        bx = x + 30 + i * 62
        t.add(t.rect(bx, base - bh, 44, bh, 8, A if bh == 102 else A2, ('' if bh == 102 else ' opacity=".5"') + t.a('gy', .2 + i * .1)))
    t.add(f'<path d="M{x + 24} {base}H{x + 270}" stroke="{HAIR}" stroke-width="1.5"/>')
    t.add(f'<g{t.a("fl", 0)}>', t.card(392, 244, 150, 72, 20))
    t.add(f'<circle cx="426" cy="280" r="18" fill="{A}"/>', t.gc('icons/qa.svg', 426, 280, 30, '#fff'))
    t.add(t.ln(454, 270, 66, 8, INK), t.ln(454, 285, 44, 7), '</g>')
    return t


def biz_events():
    t = Tile('biz', 'events', BLUE, 'Events', 'One speaker on stage, every seat in the audience lit up and taking part')
    t.std_anims()
    A = t.pal['a']
    t.kf('seat', '0%,55%,100%{opacity:.8}25%{opacity:.16}')
    t.rule(f'.{t.p}-seat{{animation:{t.p}-seat 5s ease-in-out infinite}}')
    x, y, w, h = 154, 56, 292, 156
    t.add(t.card(x, y, w, h, 18))
    t.add(t.ln(300 - 82, y + 24, 164, 10, INK), t.ln(300 - 52, y + 42, 104))
    bw, bh = 119, 28
    for i, sh in enumerate(['triangle', 'diamond', 'circle', 'square']):
        t.add(t.ansbar(sh, x + 24 + (i % 2) * (bw + 6), y + 70 + (i // 2) * (bh + 6), bw, bh))
    for r, (n, cy) in enumerate([(13, 248), (15, 280), (17, 312)]):
        sp = 26
        x0 = 300 - (n - 1) * sp / 2
        for i in range(n):
            cx = x0 + i * sp
            d = (cx - 80) / 440 * 1.6 + r * .15
            t.add(f'<circle cx="{cx:.0f}" cy="{cy}" r="6.5" fill="{LINE}"/>',
                  f'<circle cx="{cx:.0f}" cy="{cy}" r="6.5" fill="{A}" opacity=".8"{t.a("seat", round(d, 2))}/>')
    return t


def biz_workshops():
    t = Tile('biz', 'workshops', BLUE, 'Workshops', 'A brainstorm: ideas on screen, votes, and the chosen idea')
    t.std_anims()
    A, A2 = t.pal['a'], t.pal['a2']
    t.add(t.rect(232, 42, 136, 36, 18, t.pal['t']))
    t.add(t.gc('icons/speaker-notes.svg', 258, 60, 34, A), t.txt(276, 65, 'Brainstorm', 13, A, 700))
    cards = [(104, 102, 2, [92, 60]), (244, 96, 1, [84, 70]), (384, 104, 3, [90, 54]),
             (110, 206, 1, [80, 64]), (244, 212, 6, [92, 72]), (378, 204, 2, [70, 58])]
    for i, (cx, cy, votes, lw) in enumerate(cards):
        sel = votes == 6
        if sel:
            continue
        t.add(f'<g{t.a("up", .1 + i * .08)}>', t.card(cx, cy, 116, 76, 14))
        t.add(t.ln(cx + 16, cy + 18, lw[0], 8, HAIR), t.ln(cx + 16, cy + 32, lw[1], 7))
        for v in range(votes):
            t.add(f'<circle cx="{cx + 20 + v * 11}" cy="{cy + 58}" r="3.5" fill="{A2}" opacity=".55"/>')
        t.add('</g>')
    cx, cy = 244, 212
    t.add(f'<g{t.a("fl")}>', t.card(cx - 4, cy - 4, 124, 84, 16, '#fff', True, f' stroke-width="0"'))
    t.add(f'<rect x="{cx - 4}" y="{cy - 4}" width="124" height="84" rx="16" stroke="{A}" stroke-width="2.5"/>')
    t.add(t.ln(cx + 14, cy + 16, 92, 8, INK), t.ln(cx + 14, cy + 30, 72, 7))
    for v in range(6):
        t.add(f'<circle cx="{cx + 18 + v * 11}" cy="{cy + 58}" r="3.5" fill="{A}"/>')
    t.add(f'<circle cx="{cx + 116}" cy="{cy - 2}" r="15" fill="#fff"/>', t.gc('badges/verified.svg', cx + 116, cy - 2, 34, A), '</g>')
    t.body = ['<g transform="translate(0 26)">'] + t.body + ['</g>']
    return t


def biz_kahoot_ai():
    t = Tile('biz', 'kahoot-ai', BLUE, 'Kahoot! Assistant', 'The Kahoot! Assistant panel: import slides, PDF to kahoot, create from topic')
    t.std_anims()
    A = t.pal['a']
    t.kf('hl', '0%,40%,100%{opacity:0}8%,32%{opacity:1}')
    t.rule(f'.{t.p}-hl{{animation:{t.p}-hl 7.5s ease-in-out infinite both}}')
    x, y, w, h = 150, 58, 300, 284
    t.add(t.card(x, y, w, h, 24))
    t.add(t.gc('icons/ai-sparkles.svg', x + 42, y + 42, 48, A), t.txt(x + 68, y + 48, 'Kahoot! Assistant', 16, INK, 700))
    rows = [('icons/slide-sync.svg', 'Import slides', 36), ('icons/ai-doc.svg', 'PDF to kahoot', 40), ('icons/ai-pencil.svg', 'Create from topic', 40)]
    for i, (rel, lab, gs) in enumerate(rows):
        ry = y + 84 + i * 64
        t.add(t.rect(x + 20, ry, w - 40, 54, 16, FILL))
        t.add(f'<rect x="{x + 20}" y="{ry}" width="{w - 40}" height="54" rx="16" fill="#fff" stroke="{A}" stroke-width="2"'
              f' opacity="0"{t.a("hl", i * 2.5)}/>')
        t.add(t.rect(x + 32, ry + 9, 36, 36, 11, t.pal['t']), t.gc(rel, x + 50, ry + 27, gs, A))
        t.add(t.txt(x + 82, ry + 32, lab, 14, INK, 600))
        t.add(f'<path d="M{x + w - 46} {ry + 21}l6 6-6 6" stroke="{MUTE}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>')
    return t


def biz_training():
    t = Tile('biz', 'training', BLUE, 'Training', 'A course for the room and a bite-sized story for on the go')
    t.std_anims()
    A = t.pal['a']
    t.kf('seg', 'from{transform:scaleX(0)}to{transform:scaleX(1)}')
    t.rule(f'.{t.p}-seg{{transform-box:fill-box;transform-origin:0 50%;animation:{t.p}-seg 5s linear infinite}}')
    x, y = 106, 84
    t.add(f'<g{t.a("fl", 0)}>', t.card(x, y, 214, 232, 22))
    t.add(t.rect(x + 14, y + 14, 186, 104, 14, t.pal['t']), t.gc('icons/nav/course.svg', x + 107, y + 66, 72, A))
    t.add(t.ln(x + 22, y + 140, 140, 10, INK), t.ln(x + 22, y + 158, 96))
    t.add(t.ln(x + 22, y + 196, 170, 6), t.ln(x + 22, y + 196, 104, 6, A, t.a('gx', .4)), '</g>')
    x2, y2 = 344, 62
    t.add(f'<g{t.a("fl", -2.5)}>', t.card(x2, y2, 152, 270, 24))
    sw = 29.5
    for i in range(4):
        sx = x2 + 14 + i * (sw + 2)
        t.add(t.ln(sx, y2 + 14, sw, 4, A if i < 2 else LINE))
    t.add(t.ln(x2 + 14 + 2 * (sw + 2), y2 + 14, sw, 4, A, t.a('seg')))
    t.add(t.rect(x2 + 14, y2 + 30, 124, 150, 14, t.pal['t']), t.gc('icons/nav/story.svg', x2 + 76, y2 + 105, 72, A))
    t.add(t.ln(x2 + 18, y2 + 202, 104, 9, INK), t.ln(x2 + 18, y2 + 220, 80, 7), t.ln(x2 + 18, y2 + 234, 92, 7), '</g>')
    return t


def biz_onboarding():
    t = Tile('biz', 'onboarding', BLUE, 'Onboarding', 'An onboarding week: day-one agenda items checked off')
    t.std_anims()
    A = t.pal['a']
    x, y, w, h = 160, 66, 280, 268
    t.add(t.card(x, y, w, h, 24))
    t.add(t.tint_sq(x + 24, y + 24, 44, 'icons/onboarding.svg', 40))
    t.add(t.txt(x + 80, y + 43, 'Day 1', 17, INK, 700), t.ln(x + 80, y + 52, 70, 7))
    items = [('09:00', 120, True), ('10:30', 96, True), ('13:00', 110, True), ('15:00', 88, False)]
    for i, (tm, lw, done) in enumerate(items):
        ry = y + 96 + i * 40
        cx, cy = x + 38, ry + 14
        if done:
            t.add(f'<g{t.a("pop", .4 + i * .3)}>', f'<circle cx="{cx}" cy="{cy}" r="12" fill="{A}"/>', t.check(cx, cy, .9), '</g>')
        else:
            t.add(f'<circle cx="{cx}" cy="{cy}" r="11" stroke="{HAIR}" stroke-width="2.5"/>')
        t.add(t.ln(x + 62, ry + 10, lw, 8, LINE if done else HAIR))
        t.add(t.txt(x + w - 24, ry + 19, tm, 12, MUTE, 600, 'end'))
        if i < 3:
            t.add(f'<path d="M{x + 24} {ry + 34}H{x + w - 24}" stroke="#f0f0f3" stroke-width="1.2"/>')
    return t


def biz_feedback():
    t = Tile('biz', 'feedback', BLUE, 'Polls & surveys', 'Poll results: answer shapes with result bars')
    t.std_anims()
    A, A2 = t.pal['a'], t.pal['a2']
    x, y, w, h = 138, 70, 324, 260
    t.add(t.card(x, y, w, h, 24))
    t.add(t.tint_sq(x + 24, y + 24, 44, 'icons/nav/reports.svg', 38))
    t.add(t.ln(x + 80, y + 33, 140, 10, INK), t.ln(x + 80, y + 51, 80))
    for i, (sh, pct) in enumerate([('triangle', .62), ('diamond', .23), ('circle', .10), ('square', .05)]):
        ry = y + 90 + i * 40
        t.add(t.ans(sh, x + 24, ry, 30, 8))
        t.add(t.rect(x + 68, ry + 9, 180, 12, 6, FILL))
        col, op = (A, '') if i == 0 else (A2, ' opacity=".45"')
        t.add(t.rect(x + 68, ry + 9, max(12, round(180 * pct)), 12, 6, col, op + t.a('gx', .2 + i * .1)))
        t.add(t.txt(x + w - 24, ry + 20, f'{round(pct * 100)}%', 13, INK if i == 0 else MUTE, 700, 'end'))
    return t


def biz_enterprise():
    t = Tile('biz', 'enterprise', BLUE, 'Enterprise', 'Enterprise security: SSO keyhole in a shield, your brand domain, your rules for AI')
    t.std_anims()
    A = t.pal['a']
    sh = 'M300 62 371 88Q378 91 378 98V160C378 206 346 238 300 258 254 238 222 206 222 160V98Q222 91 229 88Z'
    t.add(f'<path d="{sh}" fill="#fff" stroke="#000" stroke-opacity=".045" stroke-linejoin="round" filter="url(#{t.p}-sh)"/>')
    t.add(f'<g transform="translate(300 160) scale(.8) translate(-300 -160)"><path d="{sh}" fill="{t.pal["t"]}"/></g>')
    t.add(f'<g{t.a("tw")}>', t.gc('icons/sso-keyhole.svg', 300, 158, 124, A), '</g>')
    t.add(f'<g{t.a("fl", 0)}>', t.card(84, 282, 204, 48, 24))
    t.add(t.gc('badges/verified.svg', 112, 306, 30, A), t.txt(132, 311, 'yourcompany.com', 14, INK, 600), '</g>')
    t.add(f'<g{t.a("fl", -2.5)}>', t.card(312, 282, 204, 48, 24))
    t.add(t.gc('icons/ai-sparkles.svg', 340, 306, 34, A), t.txt(360, 311, 'AI rules', 14, INK, 600))
    t.add(t.rect(452, 294, 44, 24, 12, A), f'<circle cx="484" cy="306" r="9" fill="#fff"/>', '</g>')
    return t


def biz_proof():
    t = Tile('biz', 'proof', BLUE, 'Proof', '97% of the Fortune 500 use Kahoot!: 97 of 100 dots filled')
    t.std_anims()
    A = t.pal['a']
    t.kf('dot', 'from{opacity:0}to{opacity:1}')
    t.rule(f'.{t.p}-dot{{animation:{t.p}-dot .5s ease-out both}}')
    x0, y0, sp = 104, 96, 21
    for i in range(100):
        r_, c_ = divmod(i, 10)
        cx, cy = x0 + c_ * sp, y0 + r_ * sp
        if i < 97:
            t.add(f'<circle cx="{cx}" cy="{cy}" r="6.5" fill="{A}"{t.a("dot", round(.1 + i * .012, 3))}/>')
        else:
            t.add(f'<circle cx="{cx}" cy="{cy}" r="6.5" fill="{LINE}"/>')
    t.add(t.txt(348, 208, '97%', 72, INK, 700))
    t.add(t.txt(352, 240, 'of the Fortune 500', 15, MUTE, 600))
    return t


TILES = [k12_lessons, k12_kahoot_ai, k12_game_experiences, k12_kahootopia, k12_math, k12_reports, k12_schools, k12_proof,
         hed_lectures, hed_student_voice, hed_knowledge_checks, hed_kahoot_ai, hed_self_study, hed_reports, hed_campus_wide,
         hed_ecosystem, hed_proof,
         biz_presentations, biz_events, biz_workshops, biz_kahoot_ai, biz_training, biz_onboarding, biz_feedback,
         biz_enterprise, biz_proof]


def main():
    built = []
    for fn in TILES:
        t = fn()
        out = t.svg()
        path = os.path.join(HERE, t.name + '.svg')
        open(path, 'w').write(out)
        built.append((t, len(out.encode())))
    write_readme(built)
    write_sheet(built)
    for t, n in built:
        print(f'{t.name:28s} {n / 1024:5.1f} KB')


def write_readme(built):
    rows = []
    for t, n in built:
        glyphs = ', '.join(SRC_LABEL[g] if g in SRC_LABEL else f'`{g}`' for g in t.used)
        rows.append(f'| `{t.name}.svg` | {t.seg} / `{t.tid}` ({t.label}) | {t.idea} | {glyphs} | {t.pal["a"]} | {n / 1024:.1f} KB |')
    md = f"""# present/svg/tiles - bento tile illustrations

One illustration per bento tile for the light, Apple-style in-platform presentation (`present/`), for every
section in `present/data/k12.js`, `hed.js` and `biz.js` (file name = `<segment>-<section id>.svg`). The engine picks
the ones it shows.

**How they are made.** Each tile is composed only from the real Kahoot! assets in `present/svg` (icons, logos, answer
shapes, Figma 3D shapes, the pin), inlined whole and scaled uniformly (never cropped, recoloured only where the source
is a `currentColor` glyph), plus neutral geometry: white rounded cards, grey text lines, bars, dots. No generic icon
sets, emoji, look-alikes or generated images. Text is limited to a few short EN labels (product names as spelled in
the product, "Kahoot! Assistant" not "Kahoot! AI").

**Spec.** `viewBox="0 0 600 400"`, transparent background, all artwork inside a 24 px safe margin (shadows included);
works on white tiles and on `#f5f5f7`. Neutrals `#1d1d1f` / `#6e6e73` / `#e8e8ed` / `#f5f5f7`; one accent per tile:
K12 = Kahoot! purple `#46178F` (light `#864CBF`), HED + BIZ = Kahoot! 360 blue `#2636BF` (light `#6A7FE6`), answer-shape
colours only where answers are the point. Soft two-layer drop shadow (SVG filter). Every id and CSS class/keyframe is
prefixed `kt-<file name>-` so any number of tiles can be inlined on one page.

**Motion.** CSS `@keyframes` in each file's `<style>`, all inside `@media (prefers-reduced-motion: no-preference)`;
the static (no-motion) state is the finished composition. Load-once: bars grow, rows rise in, rings/paths draw,
checks pop. Loops (4-7.5 s, ease-in-out): 3 px float, gentle sparkle breathing, dotted connectors flowing, seat wave.
No bounce, no spin. Animations also run when the file is used via `<img>`; inline the SVG if you want them to
restart when a tile scrolls into view (re-insert the node, or toggle a class on the parent).

**Usage.** `<img src="svg/tiles/k12-reports.svg" alt="" loading="lazy">` (decorative, the tile headline carries the
meaning), or inline the markup. Scale with the tile width; the art is centred, so `object-fit: contain` is safe.

**Regenerate.** `python3 present/svg/tiles/build-tiles.py` rewrites every SVG, this README and `contact-sheet.html`
(compositions are defined in that script). `contact-sheet.png` is a headless-Chrome render of the sheet.

| File | Tile (segment / section id) | Composition | Real assets used (paths under present/svg) | Accent | Size |
|---|---|---|---|---|---|
""" + '\n'.join(rows) + '\n'
    open(os.path.join(HERE, 'README.md'), 'w').write(md)


def write_sheet(built):
    items = []
    for t, n in built:
        f = t.name + '.svg'
        items.append(f"""<section><h2>{t.name}.svg <span>{t.label} · {n / 1024:.1f} KB · {t.pal['a']}</span></h2>
<div class="row"><div class="tile w"><img src="{f}" width="600" height="400" alt=""></div>
<div class="tile g"><img src="{f}" width="600" height="400" alt=""></div>
<div class="col"><div class="tile w s"><img src="{f}" width="300" height="200" alt=""></div>
<div class="tile g s"><img src="{f}" width="300" height="200" alt=""></div></div></div></section>""")
    html = f"""<!doctype html><html lang="en"><meta charset="utf-8"><title>present/svg/tiles contact sheet</title>
<style>
body{{margin:0;padding:40px 48px;background:#f5f5f7;font-family:Montserrat,-apple-system,Helvetica,Arial,sans-serif;color:#1d1d1f}}
h1{{font-size:28px;font-weight:600;margin:0 0 4px}} p{{color:#6e6e73;margin:0 0 32px;font-size:14px}}
h2{{font-size:15px;font-weight:600;margin:28px 0 10px}} h2 span{{color:#6e6e73;font-weight:500}}
.row{{display:flex;gap:20px;align-items:flex-start}} .col{{display:flex;flex-direction:column;gap:20px}}
.tile{{border-radius:28px;overflow:hidden;line-height:0}} .tile.s{{border-radius:18px}}
.w{{background:#fff;box-shadow:2px 4px 12px rgba(0,0,0,.12)}} .g{{background:#f5f5f7;outline:1px solid #e3e3e8}}
</style>
<h1>Bento tile illustrations</h1>
<p>{len(built)} tiles · each at 600 px and 300 px, on a white tile and on #f5f5f7 · present/svg/tiles/README.md</p>
{''.join(items)}
</html>"""
    open(os.path.join(HERE, 'contact-sheet.html'), 'w').write(html)


if __name__ == '__main__':
    main()
