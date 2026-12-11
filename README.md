# Portfolio BTS SIO SISR · Aness Khenichil

Site : **https://aness-khenichil.github.io** · version anglaise : **https://aness-khenichil.github.io/?lang=en**

Portfolio de l'épreuve E5 du BTS SIO (option SISR), en français et en anglais : compétences des Blocs 1 et 2, réalisations professionnelles avec fiches détaillées, carte interactive du lab E6, tableau de synthèse, veille technologique avec fil RSS automatique, certifications et parcours.

### Ce que le site sait faire

- **Lab E6 interactif** : la carte de l'infrastructure (Proxmox, pfSense, WAN, LAN, DMZ) avec, pour chaque machine, ses informations et les captures qui le prouvent. Huit tests réellement menés pendant les projets se rejouent sur la carte, paquet par paquet.
- **Recherche (Ctrl+K, ⌘K ou /)** : sections, réalisations, machines et tests du lab, compétences, documents, articles de veille et actions rapides (langue, thème, CV…).
- **Terminal** : `help`, `ipconfig`, `ping 192.168.10.10`, `scenario 2`, `status`, `matrix`… Les résultats affichés sont ceux relevés pendant les tests, jamais inventés.
- **Statut en direct** : date de la dernière modification du site (API GitHub) et de la dernière mise à jour de la veille, en bas de page.
- **Écran de démarrage** (une fois par session, passable d'une touche), thème clair ou sombre, animations que le visiteur peut mettre en pause, version imprimable.

## Contenu du dépôt

| Chemin | Rôle |
| --- | --- |
| `index.html` | Page principale (textes fixes en français et en anglais) |
| `assets/js/data.js` | **Contenu bilingue** : compétences, réalisations, textes de l'interface |
| `assets/js/main.js` | Interactions : langue, thème, fiches, filtres, tableau, veille, animations |
| `assets/js/terminal.js` | Terminal interactif de l'accueil |
| `assets/js/lab.js` | Carte interactive du lab E6 : machines, preuves et scénarios de test |
| `assets/js/fx.js` | Écran de démarrage, recherche Ctrl+K, statut en direct, mode Matrix et effets visuels |
| `assets/css/style.css` | Style du site (thème sombre et clair) |
| `projets/` | Présentations des projets (salle de formation, plateforme d'examen, Active Directory, StratAdvise), en français et en anglais |
| `documents/` | CV (français et anglais), tableau de synthèse E5, dossiers des projets E6, certificats Cisco |
| `images/` | Captures des projets, certificats, icône et image de partage |
| `veille.json` | Articles du fil de veille, mis à jour automatiquement |
| `scripts/veille.py` | Récupère les flux RSS de veille (lancé par GitHub Actions) |
| `scripts/tableau.py` | Remplit le tableau de synthèse et génère le PDF |
| `scripts/build_pdf.js` | Génère les deux CV en PDF à partir de `documents/cv.html` et `documents/cv-en.html` |
| `scripts/qr.py` | Place dans les CV le QR code qui mène au portfolio |
| `scripts/domaine.py` | Change l'adresse du site partout en une seule commande |

## Modifier le contenu

**Un texte de la page** : dans `index.html` (comme dans les pages de `projets/`), chaque texte existe en deux versions côte à côte :

```html
<span data-l="fr">Texte en français</span><span class="l-sep"> / </span><span data-l="en">English text</span>
```

Modifier les deux. Le petit `<span class="l-sep"> / </span>` entre les deux versions est invisible sur le site : il évite que les outils qui lisent la page sans sa mise en forme (IA, mode lecture, certains robots) collent les deux langues (« relayé parvia »). À garder quand on ajoute un texte court en deux langues.

**Une réalisation** : modifier la liste `REALISATIONS` dans `assets/js/data.js` (valeurs `fr` et `en`), puis la liste correspondante dans `scripts/tableau.py`, et lancer :

```bash
python3 scripts/tableau.py
```

**Le CV** : modifier `documents/cv.html` (français) et `documents/cv-en.html` (anglais), puis lancer :

```bash
node scripts/build_pdf.js
```

Le script vérifie que chaque CV tient sur une page, régénère les deux PDF et met à jour le numéro de version des liens vers le CV (`…pdf?v=…` dans `index.html`, `404.html` et `assets/js/main.js`) : les visiteurs voient tout de suite le nouveau CV au lieu de l'ancien gardé en cache par leur navigateur.

**Le lab E6** : les machines, les captures et les scénarios sont décrits en haut de `assets/js/lab.js` (valeurs `fr` et `en`). Chaque information vient des dossiers de réalisation des projets.

**La veille** : rien à faire, le fil se met à jour tout seul. Pour forcer une mise à jour : onglet *Actions* → *Veille RSS* → *Run workflow*.

## Changer l'adresse du site

Après avoir acheté un nom de domaine (ou renommé le dépôt), lancer par exemple :

```bash
python3 scripts/domaine.py anesskhenichil.fr
```

Le script remplace l'adresse dans toutes les pages, le CV, le tableau E5 et le plan du site, régénère le QR code des CV (module `qrcode` : `pip install qrcode`), puis les PDF.
