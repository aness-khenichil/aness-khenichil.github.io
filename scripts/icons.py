"""Génère les feuilles d'icônes : seulement les icônes Font Awesome réellement utilisées.

- assets/css/icons.css : icônes du site ;
- documents/sources/icons.css : icônes des sources HTML des documents PDF (scripts/build_docs.js).

Chaque icône est dessinée en CSS avec un masque SVG intégré : plus de police d'icônes ni de CDN
à télécharger, et le balisage reste le même (<i class="fas fa-globe" aria-hidden="true"></i>).

Usage, après avoir ajouté ou retiré une icône dans le site ou dans un document :
    npm install @fortawesome/fontawesome-free@6.4.0
    python3 scripts/icons.py node_modules/@fortawesome/fontawesome-free
"""
import json
import pathlib
import re
import sys
import urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent.parent
SOURCES = [ROOT / 'index.html', ROOT / '404.html', *sorted(ROOT.glob('projets/*.html')),
           *sorted(ROOT.glob('assets/js/*.js')), ROOT / 'projets/slides.js']
OUT = ROOT / 'assets/css/icons.css'
DOC_SOURCES = sorted(ROOT.glob('documents/sources/**/*.html'))
DOC_OUT = ROOT / 'documents/sources/icons.css'
# Classes de Font Awesome qui modifient une icône au lieu d'en désigner une
MODIFIERS = {
    'fa-rotate-90': 'transform:rotate(90deg)',
    'fa-rotate-180': 'transform:rotate(180deg)',
    'fa-rotate-270': 'transform:rotate(270deg)',
    'fa-flip-horizontal': 'transform:scaleX(-1)',
    'fa-flip-vertical': 'transform:scaleY(-1)',
    'fa-fw': 'width:1.25em',
}
IGNORED = {'fa-solid', 'fa-regular', 'fa-brands'}


def main(package):
    meta = json.loads((pathlib.Path(package) / 'metadata/icon-families.json').read_text(encoding='utf-8'))
    version = json.loads((pathlib.Path(package) / 'package.json').read_text(encoding='utf-8'))['version']
    alias = {a: name for name, v in meta.items() for a in ((v.get('aliases') or {}).get('names') or [])}
    build(meta, version, alias, SOURCES, OUT, 'le site')
    if DOC_SOURCES:
        build(meta, version, alias, DOC_SOURCES, DOC_OUT, 'les documents PDF')


def build(meta, version, alias, sources, out, label):
    text = '\n'.join(p.read_text(encoding='utf-8') for p in sources if p.exists())
    names = sorted(set(re.findall(r'\bfa-[a-z0-9]+(?:-[a-z0-9]+)*', text)) - set(MODIFIERS) - IGNORED)
    used_regular = set(re.findall(r'\bfar\s+(fa-[a-z0-9-]+)', text))
    used_brands = set(re.findall(r'\bfab\s+(fa-[a-z0-9-]+)', text))
    used_modifiers = sorted(m for m in MODIFIERS if re.search(r'\b' + re.escape(m) + r'\b', text))

    def rule(selector, svg):
        x, y, w, h = svg['viewBox']
        path = svg['path'] if isinstance(svg['path'], str) else ' '.join(svg['path'])
        data = f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='{x} {y} {w} {h}'><path d='{path}'/></svg>"
        data = urllib.parse.quote(data, safe=" /:=',.-+~_" + 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789')
        width = f'{w / h:.4f}'.rstrip('0').rstrip('.')
        return f'{selector}{{--fa-i:url("data:image/svg+xml,{data}");--fa-w:{width}}}'

    rules, missing = [], []
    for cls in names:
        name = cls[3:]
        key = name if name in meta else alias.get(name)
        if not key:
            missing.append(cls)
            continue
        styles = meta[key]['svgs']['classic']
        default = 'brands' if (cls in used_brands or 'solid' not in styles) and 'brands' in styles else ('solid' if 'solid' in styles else 'regular')
        rules.append(rule(f'.{cls}', styles[default]))
        if cls in used_regular and 'regular' in styles and default != 'regular':
            rules.append(rule(f'.far.{cls}', styles['regular']))
        if cls in used_brands and 'brands' in styles and default != 'brands':
            rules.append(rule(f'.fab.{cls}', styles['brands']))
    if missing:
        sys.exit('Icônes introuvables dans Font Awesome Free ' + version + ' : ' + ', '.join(missing))

    css = [
        f'/* Font Awesome Free {version} by @fontawesome - https://fontawesome.com',
        ' * Icônes sous licence CC BY 4.0 (https://fontawesome.com/license/free).',
        f' * Fichier généré par scripts/icons.py : seulement les icônes utilisées par {label}, dessinées par un masque SVG. */',
        '.fas,.far,.fab{display:inline-block;width:calc(var(--fa-w,1)*1em);height:1em;vertical-align:-.125em;flex-shrink:0;font-style:normal;'
        'background-color:currentColor;-webkit-mask:var(--fa-i) center/contain no-repeat;mask:var(--fa-i) center/contain no-repeat;'
        '-webkit-print-color-adjust:exact;print-color-adjust:exact}',
        '@media (forced-colors:active){.fas,.far,.fab{forced-color-adjust:none;background-color:CanvasText}}',
        *[f'.{m}{{{MODIFIERS[m]}}}' for m in used_modifiers],
        *rules,
    ]
    out.write_text('\n'.join(css) + '\n', encoding='utf-8')
    print(f'{out.relative_to(ROOT)} : {len(names)} icônes, {len(used_modifiers)} modificateur(s), {out.stat().st_size // 1024} Ko')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
