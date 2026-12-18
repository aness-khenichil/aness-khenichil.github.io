/* Service worker du portfolio : le site reste consultable sans connexion (par exemple le jour de l'oral).
 *
 * Stratégie « réseau d'abord » : en ligne, le visiteur reçoit toujours la dernière version publiée,
 * et chaque fichier reçu est gardé en copie. Hors ligne (ou réseau trop lent), c'est la copie qui est servie.
 * - à l'installation : les fichiers de la page d'accueil (CORE) sont enregistrés ;
 * - bouton « Enregistrer hors ligne » : tout le reste (projets, captures, PDF) est enregistré.
 * La liste des fichiers est tenue à jour par scripts/offline.py : à relancer après avoir ajouté des fichiers.
 *
 * Pour désactiver le mode hors ligne : remplacer ce fichier par
 *   self.addEventListener('install', () => self.skipWaiting());
 *   self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.map(n => caches.delete(n)))).then(() => self.registration.unregister())));
 */
const CACHE = 'portfolio';
const TIMEOUT = 4000; // au-delà, la copie enregistrée est servie pendant que le réseau termine

// <fichiers> (généré par scripts/offline.py)
const CORE = [
    "./",
    "index.html",
    "manifest.webmanifest",
    "favicon.svg",
    "veille.json",
    "images/icon-192.png",
    "assets/css/fonts.css",
    "assets/css/icons.css",
    "assets/css/style.css",
    "assets/js/boot.js",
    "assets/js/data.js",
    "assets/js/fx.js",
    "assets/js/lab.js",
    "assets/js/main.js",
    "assets/js/terminal.js",
    "assets/fonts/inter-latin-400-normal.woff2",
    "assets/fonts/inter-latin-500-normal.woff2",
    "assets/fonts/inter-latin-600-normal.woff2",
    "assets/fonts/inter-latin-700-normal.woff2",
    "assets/fonts/inter-latin-800-normal.woff2",
    "assets/fonts/jetbrains-mono-latin-400-normal.woff2",
    "assets/fonts/jetbrains-mono-latin-600-normal.woff2",
    "assets/fonts/syncopate-latin-400-normal.woff2",
    "assets/fonts/syncopate-latin-700-normal.woff2"
];
const ALL = [
    "404.html",
    "assets/fonts/inter-latin-ext-400-normal.woff2",
    "assets/fonts/inter-latin-ext-500-normal.woff2",
    "assets/fonts/inter-latin-ext-600-normal.woff2",
    "assets/fonts/inter-latin-ext-700-normal.woff2",
    "assets/fonts/inter-latin-ext-800-normal.woff2",
    "assets/fonts/jetbrains-mono-latin-ext-400-normal.woff2",
    "assets/fonts/jetbrains-mono-latin-ext-600-normal.woff2",
    "assets/fonts/syncopate-latin-ext-400-normal.woff2",
    "assets/fonts/syncopate-latin-ext-700-normal.woff2",
    "assets/js/404.js",
    "documents/CV-Aness-Khenichil-EN.pdf",
    "documents/CV-Aness-Khenichil.pdf",
    "documents/certifications/cisco-exploring-iot-packet-tracer.pdf",
    "documents/certifications/cisco-exploring-networking-packet-tracer.pdf",
    "documents/certifications/cisco-premiers-pas-packet-tracer.pdf",
    "documents/projets/dossier-plateforme-examen.pdf",
    "documents/projets/dossier-salle-de-formation.pdf",
    "documents/projets/intune-procedure-enrolement.pdf",
    "documents/projets/m365-procedure-gestion-comptes.pdf",
    "documents/projets/teams-rooms-guide-utilisateur.pdf",
    "documents/projets/teams-rooms-procedure-deploiement.pdf",
    "documents/projets/uniflow-procedure-deploiement.pdf",
    "documents/tableau-synthese-E5.pdf",
    "documents/tableau-synthese-E5.xlsx",
    "images/active-directory/01-serveur-local.png",
    "images/active-directory/02-ad-ds.png",
    "images/active-directory/03-ou-utilisateurs.png",
    "images/active-directory/04-gpo-mots-de-passe.png",
    "images/active-directory/05-gpo-verrouillage.png",
    "images/active-directory/06-carte-a-puce.png",
    "images/active-directory/07-gpo-audit.png",
    "images/active-directory/08-pare-feu-journalisation.png",
    "images/apple-touch-icon.png",
    "images/certifications/cisco-exploring-iot-packet-tracer.jpg",
    "images/certifications/cisco-exploring-networking-packet-tracer.jpg",
    "images/certifications/cisco-premiers-pas-packet-tracer.jpg",
    "images/icon-512.png",
    "images/icon-maskable-512.png",
    "images/plateforme-examen/01-interfaces-pfsense.png",
    "images/plateforme-examen/02-regles-dmz.png",
    "images/plateforme-examen/03-dmz-vers-lan-bloque.png",
    "images/plateforme-examen/04-nextcloud-https.png",
    "images/plateforme-examen/05-glpi-ticket-https.png",
    "images/plateforme-examen/06-ancien-acces-glpi-refuse.png",
    "images/plateforme-examen/07-ufw.png",
    "images/plateforme-examen/08-mariadb-local.png",
    "images/plateforme-examen/09-tcpdump.png",
    "images/plateforme-examen/10-fail2ban.png",
    "images/salle-formation/01-ipconfig-pc-eleve01.png",
    "images/salle-formation/02-acces-refuse-eleve01.png",
    "images/salle-formation/03-fichier-cree-prof01.png",
    "images/salle-formation/04-zabbix-hotes.png",
    "images/salle-formation/05-taches-sauvegarde.png",
    "images/salle-formation/06-panne-dhcp-zabbix.png",
    "images/salle-formation/07-alerte-telegram.jpg",
    "images/stratadvise/01-topologie.png",
    "images/stratadvise/02-show-vlan-brief.png",
    "images/stratadvise/03-routeur-sous-interfaces.png",
    "images/stratadvise/04-pc1-vlan10.png",
    "images/stratadvise/05-pc2-vlan10-wifi.png",
    "images/stratadvise/06-pc5-vlan10-wifi.png",
    "images/stratadvise/07-pc4-vlan20.png",
    "images/stratadvise/08-pc6-vlan20.png",
    "images/stratadvise/09-ping-pc1.png",
    "images/stratadvise/10-ping-pc4.png",
    "projets/active-directory.html",
    "projets/boot.js",
    "projets/plateforme-examen.html",
    "projets/salle-de-formation.html",
    "projets/slides.css",
    "projets/slides.js",
    "projets/stratadvise.html",
    "projets/vendor/reveal/reveal.css",
    "projets/vendor/reveal/reveal.js",
    "projets/vendor/reveal/theme/black.css"
];
// </fichiers>

self.addEventListener('install', e => {
    e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
    e.waitUntil(caches.keys()
        .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
        .then(() => self.clients.claim()));
});

// Garde une copie d'une réponse complète du site (jamais d'erreur ni de réponse partielle)
function keep(req, res) {
    if (res && res.status === 200 && res.type === 'basic') {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
    }
    return res;
}

async function fromCache(req) {
    return (await caches.match(req)) || (await caches.match(req, { ignoreSearch: true }));
}

async function networkFirst(req) {
    const net = fetch(req).then(res => keep(req, res));
    const timer = new Promise(resolve => setTimeout(resolve, TIMEOUT));
    try {
        const first = await Promise.race([net, timer]);
        if (first) return first;
        // Réseau trop lent : la copie si elle existe, sinon on attend le réseau
        return (await fromCache(req)) || (await net);
    } catch (err) {
        const hit = await fromCache(req);
        if (hit) return hit;
        if (req.mode === 'navigate') return (await caches.match('./')) || (await caches.match('index.html')) || Response.error();
        return Response.error();
    }
}

self.addEventListener('fetch', e => {
    const req = e.request;
    if (req.method !== 'GET' || req.headers.has('range')) return;
    if (new URL(req.url).origin !== self.location.origin) return; // API GitHub, liens externes : réseau seulement
    e.respondWith(networkFirst(req));
});

// Bouton « Enregistrer hors ligne » : télécharge tout le site, 4 fichiers à la fois, et indique la progression
self.addEventListener('message', e => {
    if (!e.data || e.data.type !== 'cache-all') return;
    const client = e.source;
    e.waitUntil((async () => {
        const c = await caches.open(CACHE);
        const list = [...CORE, ...ALL], total = list.length;
        let done = 0, failed = 0, bytes = 0, i = 0;
        async function worker() {
            while (i < list.length) {
                const url = list[i++];
                try {
                    const res = await fetch(url, { cache: 'no-cache' });
                    if (res.status !== 200) throw new Error(res.status);
                    const size = (await res.clone().blob()).size; // lu avant d'additionner : les 4 téléchargements tournent en parallèle
                    bytes += size;
                    await c.put(url, res);
                } catch (err) { failed++; }
                done++;
                if (client) client.postMessage({ type: 'cache-progress', done, total });
            }
        }
        await Promise.all([worker(), worker(), worker(), worker()]);
        if (client) client.postMessage({ type: 'cache-done', done, failed, bytes });
    })());
});
