"""Met à jour la liste des fichiers que le service worker (sw.js) garde pour le mode hors ligne.

- CORE : la page d'accueil et ce qu'il lui faut pour s'afficher (enregistrés dès la première visite) ;
- ALL  : tout le reste du site (projets, captures, PDF), enregistré avec le bouton « Enregistrer hors ligne ».

Usage, après avoir ajouté, renommé ou supprimé des fichiers du site :
    python3 scripts/offline.py
"""
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SW = ROOT / 'sw.js'

CORE = ['./', 'index.html', 'manifest.webmanifest', 'favicon.svg', 'veille.json', 'images/icon-192.png',
        *sorted(f'assets/css/{p.name}' for p in (ROOT / 'assets/css').glob('*.css')),
        *sorted(f'assets/js/{p.name}' for p in (ROOT / 'assets/js').glob('*.js') if p.name != '404.js'),
        *sorted(f'assets/fonts/{p.name}' for p in (ROOT / 'assets/fonts').glob('*-latin-[0-9]*.woff2'))]

# Tout ce que le site affiche ou propose au téléchargement, sauf les sources et les fichiers de travail
EXTENSIONS = {'.html', '.css', '.js', '.json', '.png', '.jpg', '.jpeg', '.webp', '.svg', '.woff2', '.pdf', '.xlsx', '.webmanifest'}
EXCLUDED_DIRS = {'.git', '.github', 'scripts', 'sources', 'node_modules', '__pycache__'}  # sources : HTML des documents PDF
EXCLUDED = {'sw.js', 'documents/cv.html', 'documents/cv-en.html', 'images/og-image.jpg',
            'StratAdvise Infrastructure.html', 'adlivrable.html'}


def site_files():
    for p in sorted(ROOT.rglob('*')):
        rel = p.relative_to(ROOT).as_posix()
        if p.is_file() and p.suffix in EXTENSIONS and not (set(p.relative_to(ROOT).parts) & EXCLUDED_DIRS) and rel not in EXCLUDED:
            yield rel


def main():
    core = [f for f in CORE if f == './' or (ROOT / f).exists()]
    rest = [f for f in site_files() if f not in core]
    block = ('// <fichiers> (généré par scripts/offline.py)\n'
             f'const CORE = {json.dumps(core, ensure_ascii=False, indent=4)};\n'
             f'const ALL = {json.dumps(rest, ensure_ascii=False, indent=4)};\n'
             '// </fichiers>')
    s = SW.read_text(encoding='utf-8')
    s, n = re.subn(r'// <fichiers>.*?// </fichiers>', lambda m: block, s, flags=re.S)
    assert n == 1, 'balises <fichiers> introuvables dans sw.js'
    SW.write_text(s, encoding='utf-8')
    size = sum((ROOT / f).stat().st_size for f in core + rest if f != './')
    print(f'sw.js : {len(core)} fichiers enregistrés dès la première visite, {len(rest)} de plus avec le bouton '
          f'« Enregistrer hors ligne » ({size / 1048576:.1f} Mo au total)')


if __name__ == '__main__':
    main()
