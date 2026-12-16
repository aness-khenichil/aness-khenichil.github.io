// Génère les CV en PDF à partir de leur source HTML :
//   documents/cv.html    -> documents/CV-Aness-Khenichil.pdf
//   documents/cv-en.html -> documents/CV-Aness-Khenichil-EN.pdf
// puis met à jour le numéro de version (?v=…) des liens vers les CV : les navigateurs
// affichent ainsi tout de suite la nouvelle version au lieu de celle gardée en cache.
// Usage : node scripts/build_pdf.js   (nécessite Playwright)
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { chromium } = require('playwright');
const CVS = [['cv.html', 'CV-Aness-Khenichil.pdf'], ['cv-en.html', 'CV-Aness-Khenichil-EN.pdf']];
// Fichiers du site qui contiennent des liens vers les CV
const LINKS = ['index.html', 'assets/js/404.js', 'assets/js/main.js'];
(async () => {
    const repo = path.join(__dirname, '..'), root = path.join(repo, 'documents');
    const browser = await chromium.launch();
    const page = await browser.newPage();
    const versions = {};
    for (const [src, out] of CVS) {
        await page.goto('file://' + path.join(root, src), { waitUntil: 'networkidle' });
        // Vérifie que tout tient sur une page A4
        const overflow = await page.evaluate(() => {
            const bottom = document.querySelector('.page').getBoundingClientRect().bottom;
            return Math.max(...[...document.querySelectorAll('.page > * *')].map(e => e.getBoundingClientRect().bottom)) - bottom;
        });
        if (overflow > 0) { console.error(`${src} dépasse la page de ${Math.ceil(overflow)} px : raccourcir le contenu.`); process.exitCode = 1; }
        await page.pdf({ path: path.join(root, out), format: 'A4', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
        versions[out] = crypto.createHash('sha1').update(fs.readFileSync(path.join(root, out))).digest('hex').slice(0, 8);
        console.log(`${out} généré (version ${versions[out]})`);
    }
    await browser.close();
    // Liens vers les CV : « CV-….pdf » ou « CV-….pdf?v=ancienne » deviennent « CV-….pdf?v=nouvelle »
    for (const f of LINKS) {
        const p = path.join(repo, f);
        const before = fs.readFileSync(p, 'utf8');
        let s = before;
        for (const [out, v] of Object.entries(versions)) {
            s = s.replace(new RegExp(out.replace(/\./g, '\\.') + '(\\?v=[0-9a-f]+)?', 'g'), `${out}?v=${v}`);
        }
        if (s !== before) { fs.writeFileSync(p, s); console.log(`Liens vers les CV mis à jour dans ${f}`); }
    }
})();
