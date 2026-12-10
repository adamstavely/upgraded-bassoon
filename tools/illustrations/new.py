"""Start a new illustration: writes drawings/<name>.py from a template, exports it and opens a preview.

  python3 tools/illustrations/new.py NAME --alt "What the picture shows" [--template scene] [--animate]

Templates (all in the house style):
  scene   on the foundation: a SuperApp, two Workbench tools, the edge tower (the 80 / 15 / 5 world)
  stack   three floating layers over a slab                                  (architecture, layering)
  row     a rising row of blocks, blue then violet                           (sequence, progress)
  grid    on the foundation: 3 x 3 blue and violet blocks                    (a library, a set)
  blank   just the foundation

Then edit drawings/<name>.py and rerun `npm run illustrations` (or `new.py --preview NAME`).
--animate adds the illustration to animation.json, so a PageHero showing it builds it in on load.
"""
import argparse, json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))
MANIFEST = os.path.join(ROOT, 'docs', 'public', 'illustrations', 'manifest.json')

HEAD = '''"""{alt}"""
from kit import *

NAME = {name!r}
ALT = {alt!r}
SCALE = {scale}  # px per world unit: 16 for glyphs and heroes, 24 to 34 for wide scenes


def draw():
    I = Iso()
    # Draw back to front: larger x + y is nearer the viewer, so draw it later.
    # Each I.step(n) starts build step n of the animation; steps play n x 140 ms apart.
'''

BODIES = {
    'scene': '''    I.step(0); foundation(I)
    I.step(1); superapp(I, 0.6, 3.6, 0.6, 5.4, 0.4, 2.2)
    for y0 in (1.0, 3.1):
        screen(I, 1.0, 3.2, y0, y0 + 1.8, 2.2)
    I.step(3); edge(I, 4.4, 5.2, 0.6, 1.4, 0.4, 3.6)
    I.step(4); tool(I, 4.2, 5.2, 2.6, 3.6, 0.4, 1.3)
    I.step(5); tool(I, 4.2, 5.2, 4.2, 5.2, 0.4, 1.0)
    return I
''',
    'stack': '''    I.step(0); slab(I, 0, 5, 0, 5, 0, 0.25, 'white')
    I.step(1)
    for (x0, y0) in [(0.6, 0.6), (2.7, 0.6), (0.6, 2.7), (2.7, 2.7)]:
        superapp(I, x0, x0 + 1.7, y0, y0 + 1.7, 2.2, 2.6)
    I.step(2); slab(I, 0, 5, 0, 5, 4.6, 4.75, 'violet', dashed=True)
    return I
''',
    'row': '''    for i in range(5):
        I.step(i)
        x = i * 1.6
        (superapp if i < 3 else tool)(I, x, x + 1.1, 0, 1.1, 0, 0.6 + 0.45 * i)
    return I
''',
    'grid': '''    I.step(0); foundation(I)
    cells = sorted([(x, y) for x in (0.7, 2.4, 4.1) for y in (0.7, 2.4, 4.1)], key=lambda c: c[0] + c[1])
    for n, (x0, y0) in enumerate(cells):
        I.step(1 + n)
        (tool if n % 3 == 1 else superapp)(I, x0, x0 + 1.2, y0, y0 + 1.2, 0.4, 1.0 + 0.3 * (n % 2))
    return I
''',
    'blank': '''    I.step(0); foundation(I)
    return I
''',
}


def export_and_preview(names):
    subprocess.run([sys.executable, os.path.join(HERE, 'export.py')], check=True)
    subprocess.run([sys.executable, os.path.join(HERE, 'deep2d.py')], check=True)
    subprocess.run([sys.executable, os.path.join(HERE, 'preview.py'), *names], check=True)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('name', nargs='?', help='kebab-case, e.g. concept-data-mesh')
    ap.add_argument('--alt', help='alt text: what the picture shows, in plain words, no "image of"')
    ap.add_argument('--template', choices=sorted(BODIES), default='scene')
    ap.add_argument('--scale', type=int, default=16)
    ap.add_argument('--animate', action='store_true', help='build it in on load when shown in a page hero')
    ap.add_argument('--preview', nargs='+', metavar='NAME', help='only re-export and preview these illustrations')
    a = ap.parse_args()

    if a.preview:
        return export_and_preview(a.preview)
    if not a.name or not a.alt:
        ap.error('NAME and --alt are required')
    if not re.fullmatch(r'[a-z][a-z0-9]*(-[a-z0-9]+)*', a.name):
        ap.error('NAME must be kebab-case: lowercase letters, digits and single hyphens')
    taken = {m['name'] for m in json.load(open(MANIFEST))}
    path = os.path.join(HERE, 'drawings', a.name + '.py')
    if a.name in taken or os.path.exists(path):
        ap.error(f'{a.name} already exists')
    alt = a.alt.strip().rstrip('.')
    if re.match(r'(?i)(an? )?(image|picture|illustration) of', alt):
        ap.error('alt text should say what is shown, without "image of"')
    if '—' in alt:
        ap.error('no em dashes in alt text; use a colon, comma or a new sentence')

    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w') as f:
        f.write(HEAD.format(name=a.name, alt=alt, scale=a.scale) + BODIES[a.template])
    print(f'wrote {os.path.relpath(path, ROOT)}')

    if a.animate:
        p = os.path.join(HERE, 'animation.json')
        cfg = json.load(open(p))
        cfg['illustrations'][a.name] = {}
        with open(p, 'w') as f:
            json.dump(cfg, f, indent=2, ensure_ascii=False)
            f.write('\n')
        print(f'added {a.name} to animation.json')

    export_and_preview([a.name])


if __name__ == '__main__':
    main()
