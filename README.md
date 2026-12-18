# Portfolio BTS SIO SISR · Aness Khenichil

Site : **https://aness-khenichil.github.io** · version anglaise : **https://aness-khenichil.github.io/?lang=en**

Portfolio de l'épreuve E5 du BTS SIO (option SISR), en français et en anglais : compétences des Blocs 1 et 2, réalisations professionnelles avec fiches détaillées, carte interactive du lab E6, tableau de synthèse, veille technologique avec fil RSS automatique, certifications et parcours.

### Ce que le site sait faire

- **Lab E6 interactif** : la carte de l'infrastructure (Proxmox, pfSense, WAN, LAN, DMZ) avec, pour chaque machine, ses informations et les captures qui le prouvent. Huit tests réellement menés pendant les projets se rejouent sur la carte, paquet par paquet.
- **Recherche (Ctrl+K, ⌘K ou /)** : sections, réalisations, machines et tests du lab, compétences, documents, articles de veille et actions rapides (langue, thème, CV…).
- **Terminal** : `help`, `ipconfig`, `ping 192.168.10.10`, `scenario 2`, `status`, `matrix`… Les résultats affichés sont ceux relevés pendant les tests, jamais inventés.
- **Statut en direct** : date de la dernière modification du site (API GitHub) et de la dernière mise à jour de la veille, en bas de page.
- **Écran de démarrage** (une fois par session, passable d'une touche), thème clair ou sombre, animations que le visiteur peut mettre en pause, version imprimable.
- **Hors ligne et installable** : un service worker garde une copie du site. Le bouton « Enregistrer le portfolio pour le consulter hors ligne » (bas de page, ou recherche Ctrl+K) télécharge tout, projets, captures et PDF compris : le portfolio s'ouvre ensuite sans connexion, par exemple le jour de l'oral. Le site peut aussi être installé comme une application.
- **Aucune ressource externe** : polices, icônes et moteur des présentations sont hébergés sur le site. Rien n'est chargé depuis Google ou un CDN, donc aucune adresse IP de visiteur ne leur est transmise.
- **Sécurité** : politique de sécurité du contenu (CSP) stricte sur chaque page (seuls les scripts du site peuvent s'exécuter) et Referrer-Policy.
- **Mesures** : Lighthouse 100 / 100 / 100 / 100 sur ordinateur (performance, accessibilité, bonnes pratiques, référencement), 0 violation axe-core, HTML valide.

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
| `assets/css/fonts.css`, `assets/fonts/` | Polices Inter, Syncopate et JetBrains Mono hébergées sur le site (licences dans le dossier) |
| `assets/css/icons.css` | Icônes Font Awesome utilisées par le site, générées par `scripts/icons.py` |
| `assets/js/boot.js` | Langue, thème et écran de démarrage appliqués avant l'affichage |
| `sw.js`, `manifest.webmanifest` | Mode hors ligne (service worker) et application installable |
| `projets/` | Présentations des projets (salle de formation, plateforme d'examen, Active Directory, StratAdvise), en français et en anglais ; `projets/vendor/reveal/` contient reveal.js 4.3.1 |
| `documents/` | CV (français et anglais), tableau de synthèse E5, dossiers des projets E6, procédure et guide utilisateur des salles Teams Rooms, procédures d'enrôlement Intune, de déploiement uniFLOW et de gestion des comptes Microsoft 365 (versions publiques anonymisées), certificats Cisco |
| `documents/sources/` | Sources HTML des documents PDF aux couleurs du site (guides Teams Rooms, procédures Intune, uniFLOW et gestion des comptes Microsoft 365 ; captures déjà anonymisées) ; `docs.css` commun, `icons.css` généré par `scripts/icons.py` |
| `images/` | Captures des projets, certificats, icône et image de partage |
| `veille.json` | Articles du fil de veille, mis à jour automatiquement |
| `scripts/veille.py` | Récupère les flux RSS de veille (lancé par GitHub Actions) |
| `scripts/tableau.py` | Remplit le tableau de synthèse et génère le PDF |
| `scripts/build_pdf.js` | Génère les deux CV en PDF à partir de `documents/cv.html` et `documents/cv-en.html` |
| `scripts/build_docs.js` | Génère les PDF de `documents/projets/` à partir de `documents/sources/`, après avoir vérifié polices, images et absence de données sensibles |
| `scripts/qr.py` | Place dans les CV le QR code qui mène au portfolio |
| `scripts/domaine.py` | Change l'adresse du site partout en une seule commande |
| `scripts/icons.py` | Régénère `assets/css/icons.css` (site) et `documents/sources/icons.css` (documents PDF) avec les icônes utilisées |
| `scripts/offline.py` | Met à jour la liste des fichiers gardés pour le mode hors ligne (`sw.js`) |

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

Le script vérifie que chaque CV tient sur une page, régénère les deux PDF et met à jour le numéro de version des liens vers le CV (`…pdf?v=…` dans `index.html`, `assets/js/404.js` et `assets/js/main.js`) : les visiteurs voient tout de suite le nouveau CV au lieu de l'ancien gardé en cache par leur navigateur.

**Les documents PDF** (guides Teams Rooms, procédures Intune, uniFLOW et gestion des comptes Microsoft 365) : modifier la source dans `documents/sources/` (`teams-rooms/`, `intune/`, `uniflow/` ou `m365/`), puis lancer (ajouter un filtre, par exemple `intune`, pour ne régénérer qu'un document) :

```bash
node scripts/build_docs.js
```

Le script vérifie que les polices et les images sont chargées, et refuse de générer un PDF dont le texte contient une adresse e-mail, un mot de passe du type `Mot2026!`, un identifiant de réunion Teams, un identifiant d'application (GUID) ou un nom de tenant `…onmicrosoft.com`. Les captures des dossiers `img/` sont déjà anonymisées (zones peintes dans l'image elle-même) : une nouvelle capture doit l'être avant d'être ajoutée.

**Le lab E6** : les machines, les captures et les scénarios sont décrits en haut de `assets/js/lab.js` (valeurs `fr` et `en`). Chaque information vient des dossiers de réalisation des projets.

**La veille** : rien à faire, le fil se met à jour tout seul. Pour forcer une mise à jour : onglet *Actions* → *Veille RSS* → *Run workflow*.

**Une icône** : écrire `<i class="fas fa-nom-de-l-icone" aria-hidden="true"></i>` (nom pris sur fontawesome.com, version gratuite 6.4), puis régénérer les icônes :

```bash
npm install @fortawesome/fontawesome-free@6.4.0
python3 scripts/icons.py node_modules/@fortawesome/fontawesome-free
```

**De nouveaux fichiers** (captures, PDF, pages) : mettre à jour la liste du mode hors ligne :

```bash
python3 scripts/offline.py
```

## Sécurité

Chaque page déclare sa politique de sécurité du contenu dans une balise `<meta http-equiv="Content-Security-Policy">` en haut du `<head>` : seuls les scripts, styles, polices et images du site sont autorisés (plus l'API GitHub pour le statut en direct). Conséquence : **aucun script dans la page** (`<script>…</script>` ou `onclick="…"`), il est bloqué. Tout script va dans un fichier `.js` du site.

Pour désactiver le mode hors ligne, remplacer `sw.js` par la version qui se désinstalle, indiquée en tête du fichier.

## Changer l'adresse du site

Après avoir acheté un nom de domaine (ou renommé le dépôt), lancer par exemple :

```bash
python3 scripts/domaine.py anesskhenichil.fr
```

Le script remplace l'adresse dans toutes les pages, le CV, le tableau E5 et le plan du site, régénère le QR code des CV (module `qrcode` : `pip install qrcode`), puis les PDF.
