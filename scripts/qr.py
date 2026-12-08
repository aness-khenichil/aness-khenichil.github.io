"""Ajoute le QR code du portfolio dans les deux CV.

L'adresse est lue dans index.html (lien canonique) : le QR code du CV français mène au site
en français, celui du CV anglais à la version anglaise (?lang=en).

Usage :
    pip install qrcode
    python3 scripts/qr.py
    node scripts/build_pdf.js      # régénère les PDF

Le QR code est placé entre les commentaires <!-- qr --> et <!-- /qr --> de chaque CV ;
le script peut être relancé sans risque (il remplace l'ancien).
"""
import os
import re
import sys

try:
    import qrcode
except ImportError:
    sys.exit('Module manquant : lancer « pip install qrcode » puis relancer ce script.')

RACINE = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
INDEX = open(os.path.join(RACINE, 'index.html'), encoding='utf-8').read()
SITE = re.search(r'<link rel="canonical" href="(https://[^"]+)">', INDEX).group(1)

CVS = [
    ('documents/cv.html', SITE, 'Portfolio et lab E6 interactif', 'QR code vers le portfolio'),
    ('documents/cv-en.html', SITE + '?lang=en', 'Portfolio and interactive E6 lab', 'QR code to the portfolio'),
]

CSS = """    main { position: relative; }
    .qr { position: absolute; top: 9mm; right: 10mm; width: 21mm; text-align: center; text-decoration: none; color: #5f6a6a; font-size: 6.3pt; line-height: 1.25; }
    .qr svg { display: block; width: 19mm; height: 19mm; margin: 0 auto 1.2mm; fill: #1b2631; }
"""


def svg(url, label):
    """QR code en SVG : un seul tracé, une bande par suite de modules noirs."""
    qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=0, box_size=1)
    qr.add_data(url)
    qr.make(fit=True)
    m = qr.get_matrix()
    n = len(m)
    d = []
    for y, row in enumerate(m):
        x = 0
        while x < n:
            if row[x]:
                s = x
                while x < n and row[x]:
                    x += 1
                d.append(f'M{s} {y}h{x - s}v1h-{x - s}z')
            else:
                x += 1
    return f'<svg viewBox="0 0 {n} {n}" shape-rendering="crispEdges" role="img" aria-label="{label}"><path d="{"".join(d)}"/></svg>'


def main():
    for rel, url, caption, label in CVS:
        path = os.path.join(RACINE, rel)
        s = open(path, encoding='utf-8').read()
        bloc = f'<!-- qr --><a class="qr" href="{url}">{svg(url, label)}{caption}</a><!-- /qr -->'
        if '<!-- qr -->' in s:
            s = re.sub(r'<!-- qr -->.*?<!-- /qr -->', lambda _: bloc, s, flags=re.S)
        else:
            s = s.replace('<main>\n', '<main>\n        ' + bloc + '\n', 1)
        if '.qr {' not in s:
            s = s.replace('</style>', CSS + '</style>', 1)
        open(path, 'w', encoding='utf-8').write(s)
        print(f'{rel} : QR code vers {url}')


if __name__ == '__main__':
    main()
