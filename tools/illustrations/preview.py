"""Write a preview page for one or more illustrations: dark and light, still and animated.

  python3 tools/illustrations/preview.py NAME [NAME ...]

Writes tools/illustrations/.preview/index.html (git-ignored) and prints its path. The animated
copies use the same CSS as the site (lifted from styles/base.css), with a replay button.
Run export.py first; new.py --preview does both.
"""
import html, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))
ILL = os.path.join(ROOT, 'docs', 'public', 'illustrations')
CSS = os.path.join(ROOT, 'docs', '.vitepress', 'theme', 'styles', 'base.css')
OUT = os.path.join(HERE, '.preview')


def anim_css():
    css = open(CSS).read()
    return '\n'.join(l for l in css.splitlines() if re.search(r'eo-anim|eo-build|eo-arc', l))


def main(names):
    manifest = {m['name']: m for m in json.load(open(os.path.join(ILL, 'manifest.json')))}
    rows = []
    for n in names:
        if n not in manifest:
            sys.exit(f'{n}: not in the manifest; run export.py first')
        m = manifest[n]
        cells = []
        for mode in ('dark', 'light'):
            still = os.path.relpath(os.path.join(ILL, mode, n + '.svg'), OUT)
            cells.append(f'<div class="cell {mode}"><p>{mode} · still</p><img src="{still}" alt=""></div>')
            anim = os.path.join(ILL, mode, n + '-animated.svg')
            if os.path.exists(anim):
                svg = open(anim).read()
                total = re.search(r'data-total="(\d+)"', svg).group(1)
                steps = len(re.findall(r'<g class="s', svg))
                cells.append(f'<div class="cell {mode}"><p>{mode} · animated · {steps} step{"" if steps == 1 else "s"} · {total} ms '
                             f'<button onclick="replay(this)">Replay</button></p><div class="anim">{svg}</div></div>')
        note = '' if os.path.exists(os.path.join(ILL, 'dark', n + '-animated.svg')) else \
            '<p class="note">Not animated. Add it to animation.json to animate it in page heroes.</p>'
        rows.append(f'<section><h2>{html.escape(n)}</h2><p>{m["width"]} × {m["height"]} · alt: '
                    f'{html.escape(m["alt"])}</p>{note}<div class="cells">{"".join(cells)}</div></section>')
    page = f'''<!doctype html><html lang="en"><meta charset="utf-8"><title>Illustration preview</title>
<style>
body {{ font: 14px/1.5 system-ui, sans-serif; margin: 32px; background: #1a1d24; color: #e6e9f0; }}
h2 {{ margin: 32px 0 4px; font-size: 18px; }} section > p {{ margin: 0; color: #a7aebb; }}
.cells {{ display: flex; flex-wrap: wrap; gap: 16px; margin-top: 12px; }}
.cell {{ border-radius: 12px; padding: 16px; width: 320px; }}
.cell p {{ margin: 0 0 8px; font-size: 12px; display: flex; gap: 8px; align-items: center; }}
.dark {{ background: #0B0D12; color: #a7aebb; }} .light {{ background: #F7F8FB; color: #4a5368; }}
.cell img, .cell svg {{ display: block; width: 100%; height: auto; }}
.note {{ color: #f0c674 !important; }}
{anim_css()}
</style>
{"".join(rows)}
<script>
function replay(b) {{ const box = b.closest('.cell').querySelector('.anim'); box.innerHTML = box.innerHTML }}
</script></html>
'''
    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, 'index.html')
    open(path, 'w').write(page)
    print(f'preview: {path}')


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    main(sys.argv[1:])
