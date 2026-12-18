// Génère les documents PDF à partir de leurs sources HTML (documents/sources/), avec l'identité du site :
//   documents/sources/teams-rooms/procedure.html -> documents/projets/teams-rooms-procedure-deploiement.pdf
//   documents/sources/teams-rooms/guide.html     -> documents/projets/teams-rooms-guide-utilisateur.pdf
//   documents/sources/intune/procedure.html      -> documents/projets/intune-procedure-enrolement.pdf
//   documents/sources/uniflow/procedure.html     -> documents/projets/uniflow-procedure-deploiement.pdf
//   documents/sources/m365/procedure.html        -> documents/projets/m365-procedure-gestion-comptes.pdf
// Avant d'écrire chaque PDF, vérifie que les polices et les images sont chargées et qu'aucune donnée
// sensible n'apparaît dans le texte (adresse e-mail, mot de passe en clair, identifiant de réunion).
// Les photos de documents/sources/*/img/ doivent déjà être anonymisées (zones masquées dans l'image).
// Usage : node scripts/build_docs.js [filtre]   (nécessite Playwright ; filtre = partie du nom d'une source)
const path = require('path');
const { chromium } = require('playwright');
const DOCS = [
    ['teams-rooms/procedure.html', 'teams-rooms-procedure-deploiement.pdf'],
    ['teams-rooms/guide.html', 'teams-rooms-guide-utilisateur.pdf'],
    ['intune/procedure.html', 'intune-procedure-enrolement.pdf'],
    ['uniflow/procedure.html', 'uniflow-procedure-deploiement.pdf'],
    ['m365/procedure.html', 'm365-procedure-gestion-comptes.pdf'],
];
// Ce qui ne doit jamais apparaître dans un document publié
const SENSITIVE = [
    [/[\w.+-]+@[\w-]+\.[a-z]{2,}/i, 'adresse e-mail'],
    [/\b[A-Za-z]+20\d\d[!@#$%&*?]/, 'mot de passe du type Mot2026!'],
    [/\b\d{3}(?: \d{3}){4}\b/, 'identifiant de réunion Teams'],
    [/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/i, "identifiant (GUID) d'application ou de tenant"],
    [/\b[\w-]+\.onmicrosoft\.com\b/i, 'nom de tenant Microsoft 365'],
];
const FONTS = ['Inter', 'Syncopate', 'JetBrains Mono'];
(async () => {
    const repo = path.join(__dirname, '..');
    const only = process.argv[2] || '';
    const browser = await chromium.launch();
    const page = await browser.newPage();
    for (const [src, out] of DOCS.filter(([s]) => s.includes(only))) {
        await page.goto('file://' + path.join(repo, 'documents/sources', src), { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        const problems = await page.evaluate(fonts => {
            const loaded = new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/["']/g, '')));
            return [
                ...[...document.images].filter(i => !i.complete || !i.naturalWidth).map(i => 'image absente : ' + i.getAttribute('src')),
                ...fonts.filter(f => !loaded.has(f)).map(f => 'police non chargée : ' + f),
            ];
        }, FONTS);
        const text = await page.evaluate(() => document.body.innerText);
        for (const [re, what] of SENSITIVE) if (re.test(text)) problems.push(`donnée sensible possible (${what}) : « ${text.match(re)[0]} »`);
        if (problems.length) { console.error(`${src} :\n  ${problems.join('\n  ')}`); process.exitCode = 1; continue; }
        await page.pdf({ path: path.join(repo, 'documents/projets', out), preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
        console.log(`documents/projets/${out} généré`);
    }
    await browser.close();
})();
