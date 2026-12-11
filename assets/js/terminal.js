/*
 * Terminal interactif de l'accueil.
 * Commandes : help, whoami, profil, competences, realisations, fiche <n>, lab, ipconfig,
 * ping <ip>, scenario <n>, tableau, veille, certifs, parcours, contact, cv, lang fr|en, theme,
 * animations, status, matrix, clear, ls, cat, date, history, echo, neofetch, ssh, sudo, exit.
 * Les résultats de ping et les scénarios sont ceux relevés pendant les tests des projets E6.
 */
window.Terminal = (function () {
    'use strict';

    const PROMPT = 'aness@portfolio:~$';
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const L = () => (document.documentElement.dataset.lang === 'en' ? 'en' : 'fr');
    const tr = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[L()] || v.fr) : v;
    const sleep = ms => new Promise(r => setTimeout(r, ms));

    // Textes du terminal
    const T = {
        fr: {
            whoami: '<span class="hl">Aness Khenichil</span> · alternant IT chez QSRP',
            skills: ['▸ Microsoft 365 · Entra ID · Intune', '▸ Exchange Online · Azure · Teams Rooms', '▸ Proxmox VE · pfSense · Zabbix', '▸ Windows Server · Active Directory · GPO', '▸ DMZ · HTTPS · Fail2Ban · UFW', '▸ GLPI · support utilisateurs'],
            tip: '<span class="dim"># Tapez</span> <span class="cy">help</span> <span class="dim">pour explorer le portfolio depuis ce terminal.</span>',
            helpTitle: 'Commandes disponibles :',
            help: [
                ['whoami', 'qui suis-je'], ['profil', 'à propos de moi'], ['competences', 'les compétences des Blocs 1 et 2'],
                ['realisations', 'la liste de mes réalisations'], ['fiche <n>', "ouvrir la fiche d'une réalisation"],
                ['lab', 'la carte de mon infrastructure E6'], ['ipconfig', "le plan d'adressage du lab"],
                ['ping <ip>', 'les pings relevés pendant les tests'], ['scenario <n>', 'rejouer un test sur la carte'],
                ['tableau', 'le tableau de synthèse E5'], ['veille', 'ma veille technologique'], ['certifs', 'mes certificats Cisco'],
                ['parcours', 'formation et expériences'], ['contact', 'me contacter'], ['cv', 'ouvrir mon CV'],
                ['lang en', 'switch to English'], ['theme', 'thème clair ou sombre'], ['animations', 'mettre en pause ou relancer'], ['clear', 'effacer le terminal']
            ],
            helpMore: 'Et quelques autres à découvrir : status, ls, cat, history, neofetch, matrix… (Ctrl+K pour tout rechercher)',
            profil: ["Étudiant en BTS SIO option SISR à l'ESUP Paris (2025 – 2027).", 'Alternant IT chez QSRP depuis août 2026.', 'Objectif : administrateur systèmes et cloud Microsoft 365 (identités et postes avec Entra ID et Intune, sécurisation des environnements hybrides et cloud).'],
            seeSection: 'voir la section',
            realHint: 'Tapez <span class="cy">fiche 1</span> à <span class="cy">fiche %n</span> pour ouvrir une fiche.',
            ficheUsage: 'Usage : fiche <numéro> (de 1 à %n). Tapez realisations pour la liste.',
            ficheOpen: 'Ouverture de la fiche',
            tableau: 'Ouverture du tableau de synthèse…',
            veille: ['Thème : la sécurité Active Directory face aux rançongiciels.', '4 fiches de veille + un fil RSS mis à jour 3 fois par jour.'],
            certifs: ['Premiers pas avec Cisco Packet Tracer · 08/10/2025', 'Exploring Internet of Things with Cisco Packet Tracer · 22/10/2025', 'Exploring Networking with Cisco Packet Tracer · 05/11/2025'],
            parcours: ['09/11/2026 Oral blanc E6 : 15/20', '2026 → … Alternant IT · QSRP', '2025 → 2027 BTS SIO SISR · ESUP Paris', '2023 → 2025 Licence Sciences de la Matière · Sorbonne Université', '2023 Baccalauréat général · Lycée Voltaire'],
            contact: ['E-mail : <a href="mailto:anesskhenichilone@gmail.com">anesskhenichilone@gmail.com</a>', 'Téléphone : 06 10 05 79 60', 'LinkedIn : <a href="https://www.linkedin.com/in/aness-khenichil-630a10224" target="_blank" rel="noopener">aness-khenichil</a>'],
            cv: 'Ouverture du CV…',
            langDone: 'Langue : français.',
            themeDone: t => `Thème ${t === 'light' ? 'clair' : 'sombre'} activé.`,
            motionDone: on => (on ? 'Animations relancées.' : 'Animations en pause.'),
            ls: 'profil.txt  competences.txt  <span class="cy">realisations/</span>  <span class="cy">lab/</span>  <span class="cy">veille/</span>  <span class="cy">certifications/</span>  cv.pdf',
            catUsage: 'Usage : cat profil.txt ou cat competences.txt',
            catMissing: f => `cat: ${f}: fichier introuvable`,
            historyEmpty: 'Historique vide.',
            sudo: 'Bien essayé 😉 Accès administrateur refusé : cet incident sera signalé.',
            exit: 'Merci de votre visite ! Le terminal reste ouvert si besoin.',
            unknown: c => `commande introuvable : ${c}`,
            unknownHint: 'Tapez <span class="cy">help</span> pour la liste des commandes.',
            neofetch: ['OS : Portfolio 2026 (FR / EN)', 'Formation : BTS SIO option SISR', 'Alternance : IT · QSRP', 'Réalisations : %n', 'Compétences : Bloc 1 (6/6) et Bloc 2 SISR (3/3)', 'Projets E6 : salle de formation, plateforme d\'examen', 'Lab : Proxmox VE 9 · 6 machines · 3 zones', 'Certificats : 3 × Cisco NetAcad', 'Shell : portfolio-sh'],
            lab: ['Lab E6 : hyperviseur Proxmox VE 9 sur un Dell Latitude 5520 (32 Go).', 'pfSense sépare 3 zones : WAN, LAN 192.168.10.0/24 et DMZ 192.168.20.0/24.', 'AD DS, DNS, DHCP · Debian (intranet, GLPI) · Zabbix · Nextcloud en DMZ.'],
            labHint: 'Tapez <span class="cy">ipconfig</span>, <span class="cy">ping 192.168.10.10</span> ou <span class="cy">scenario</span>.',
            ipTitle: "Plan d'adressage du lab E6 (dossiers de réalisation) :",
            ipDhcp: 'DHCP .92 → .103',
            pingUsage: 'Usage : ping <adresse>. Tests documentés : 8.8.8.8, 192.168.10.10, nextcloud.exam.local, intranet.exam.local',
            pingNote: '# Résultat relevé pendant les tests du projet, pas un ping en direct',
            pingNone: a => `Aucun test documenté vers ${a}. Essayez : 8.8.8.8, 192.168.10.10, nextcloud.exam.local, intranet.exam.local`,
            pingScen: n => `Tapez <span class="cy">scenario ${n}</span> pour voir ce test rejoué sur la carte du lab.`,
            scenTitle: 'Scénarios du lab (tests réellement menés) :',
            scenHint: 'Tapez <span class="cy">scenario 2</span> pour rejouer le test n° 2 sur la carte.',
            scenUsage: n => `Usage : scenario <numéro> (de 1 à ${n}). Tapez scenario pour la liste.`,
            scenPlay: 'Lecture du scénario',
            ssh: n => `ssh: connexion refusée. L'hyperviseur est protégé par Fail2Ban (3 échecs = 1 h de bannissement) 😉${n ? ` Tapez scenario ${n}.` : ''}`,
            statusTitle: 'État du site :',
            statusWait: 'Interrogation de GitHub…',
            matrix: 'Réveille-toi… (Échap pour sortir)'
        },
        en: {
            whoami: '<span class="hl">Aness Khenichil</span> · IT apprentice at QSRP',
            skills: ['▸ Microsoft 365 · Entra ID · Intune', '▸ Exchange Online · Azure · Teams Rooms', '▸ Proxmox VE · pfSense · Zabbix', '▸ Windows Server · Active Directory · GPO', '▸ DMZ · HTTPS · Fail2Ban · UFW', '▸ GLPI · user support'],
            tip: '<span class="dim"># Type</span> <span class="cy">help</span> <span class="dim">to explore the portfolio from this terminal.</span>',
            helpTitle: 'Available commands:',
            help: [
                ['whoami', 'who I am'], ['about', 'about me'], ['skills', 'Block 1 and 2 skills'],
                ['projects', 'list of my achievements'], ['sheet <n>', 'open an achievement'],
                ['lab', 'the map of my E6 infrastructure'], ['ipconfig', 'the lab addressing plan'],
                ['ping <ip>', 'pings recorded during testing'], ['scenario <n>', 'replay a test on the map'],
                ['table', 'the E5 summary table'], ['watch', 'my technology watch'], ['certs', 'my Cisco certificates'],
                ['timeline', 'education and experience'], ['contact', 'get in touch'], ['resume', 'open my resume'],
                ['lang fr', 'passer en français'], ['theme', 'light or dark theme'], ['animations', 'pause or play animations'], ['clear', 'clear the terminal']
            ],
            helpMore: 'And a few more to discover: status, ls, cat, history, neofetch, matrix… (Ctrl+K to search everything)',
            profil: ['BTS SIO student (infrastructure, systems & networks) at ESUP Paris (2025 – 2027).', 'IT apprentice at QSRP since August 2026.', 'Goal: Microsoft 365 systems and cloud administrator (identities and devices with Entra ID and Intune, securing hybrid and cloud environments).'],
            seeSection: 'go to section',
            realHint: 'Type <span class="cy">sheet 1</span> to <span class="cy">sheet %n</span> to open one.',
            ficheUsage: 'Usage: sheet <number> (1 to %n). Type projects for the list.',
            ficheOpen: 'Opening',
            tableau: 'Opening the summary table…',
            veille: ['Topic: securing Active Directory against ransomware.', '4 watch notes + an RSS feed refreshed 3 times a day.'],
            certifs: ['Getting Started with Cisco Packet Tracer · Oct 8, 2025', 'Exploring Internet of Things with Cisco Packet Tracer · Oct 22, 2025', 'Exploring Networking with Cisco Packet Tracer · Nov 5, 2025'],
            parcours: ['11/09/2026 Mock E6 oral exam: 15/20', '2026 → … IT apprentice · QSRP', '2025 → 2027 BTS SIO SISR · ESUP Paris', "2023 → 2025 Bachelor's in Physical Sciences · Sorbonne University", '2023 French baccalaureate · Lycée Voltaire'],
            contact: ['Email: <a href="mailto:anesskhenichilone@gmail.com">anesskhenichilone@gmail.com</a>', 'Phone: +33 6 10 05 79 60', 'LinkedIn: <a href="https://www.linkedin.com/in/aness-khenichil-630a10224" target="_blank" rel="noopener">aness-khenichil</a>'],
            cv: 'Opening resume…',
            langDone: 'Language: English.',
            themeDone: t => `${t === 'light' ? 'Light' : 'Dark'} theme enabled.`,
            motionDone: on => (on ? 'Animations on.' : 'Animations paused.'),
            ls: 'about.txt  skills.txt  <span class="cy">projects/</span>  <span class="cy">lab/</span>  <span class="cy">watch/</span>  <span class="cy">certificates/</span>  resume.pdf',
            catUsage: 'Usage: cat about.txt or cat skills.txt',
            catMissing: f => `cat: ${f}: no such file`,
            historyEmpty: 'History is empty.',
            sudo: 'Nice try 😉 Admin access denied: this incident will be reported.',
            exit: 'Thanks for visiting! The terminal stays open if you need it.',
            unknown: c => `command not found: ${c}`,
            unknownHint: 'Type <span class="cy">help</span> to list commands.',
            neofetch: ['OS: Portfolio 2026 (FR / EN)', 'Education: BTS SIO, SISR option', 'Work-study: IT · QSRP', 'Achievements: %n', 'Skills: Block 1 (6/6) and Block 2 SISR (3/3)', 'E6 projects: training room, exam platform', 'Lab: Proxmox VE 9 · 6 machines · 3 zones', 'Certificates: 3 × Cisco NetAcad', 'Shell: portfolio-sh'],
            lab: ['E6 lab: Proxmox VE 9 hypervisor on a Dell Latitude 5520 (32 GB).', 'pfSense separates 3 zones: WAN, LAN 192.168.10.0/24 and DMZ 192.168.20.0/24.', 'AD DS, DNS, DHCP · Debian (intranet, GLPI) · Zabbix · Nextcloud in the DMZ.'],
            labHint: 'Type <span class="cy">ipconfig</span>, <span class="cy">ping 192.168.10.10</span> or <span class="cy">scenario</span>.',
            ipTitle: 'E6 lab addressing plan (from my project reports):',
            ipDhcp: 'DHCP .92 → .103',
            pingUsage: 'Usage: ping <address>. Documented tests: 8.8.8.8, 192.168.10.10, nextcloud.exam.local, intranet.exam.local',
            pingNote: '# Result recorded during project testing, not a live ping',
            pingNone: a => `No documented test to ${a}. Try: 8.8.8.8, 192.168.10.10, nextcloud.exam.local, intranet.exam.local`,
            pingScen: n => `Type <span class="cy">scenario ${n}</span> to see this test replayed on the lab map.`,
            scenTitle: 'Lab scenarios (tests I actually ran):',
            scenHint: 'Type <span class="cy">scenario 2</span> to replay test #2 on the map.',
            scenUsage: n => `Usage: scenario <number> (1 to ${n}). Type scenario for the list.`,
            scenPlay: 'Playing scenario',
            ssh: n => `ssh: connection refused. The hypervisor is protected by Fail2Ban (3 failures = 1 h ban) 😉${n ? ` Type scenario ${n}.` : ''}`,
            statusTitle: 'Site status:',
            statusWait: 'Asking GitHub…',
            matrix: 'Wake up… (Esc to exit)'
        }
    };
    const t = k => T[L()][k];

    // Alias français / anglais -> commande
    const ALIASES = {
        help: 'help', aide: 'help', '?': 'help',
        whoami: 'whoami',
        profil: 'profil', about: 'profil', apropos: 'profil',
        competences: 'competences', 'compétences': 'competences', skills: 'competences',
        realisations: 'realisations', 'réalisations': 'realisations', projects: 'realisations', projets: 'realisations',
        fiche: 'fiche', sheet: 'fiche', open: 'fiche',
        tableau: 'tableau', table: 'tableau', e5: 'tableau',
        veille: 'veille', watch: 'veille',
        certifs: 'certifs', certifications: 'certifs', certs: 'certifs', certificates: 'certifs',
        parcours: 'parcours', timeline: 'parcours',
        contact: 'contact',
        cv: 'cv', resume: 'cv',
        lang: 'lang', langue: 'lang', language: 'lang',
        theme: 'theme', 'thème': 'theme',
        animations: 'animations', animation: 'animations', anim: 'animations', motion: 'animations',
        lab: 'lab', infra: 'lab', infrastructure: 'lab', e6: 'lab',
        ipconfig: 'ipconfig', ifconfig: 'ipconfig', ip: 'ipconfig', adressage: 'ipconfig',
        ping: 'ping',
        scenario: 'scenario', scenarios: 'scenario', 'scénario': 'scenario', test: 'scenario', tests: 'scenario',
        status: 'status', statut: 'status', etat: 'status', 'état': 'status',
        matrix: 'matrix',
        ssh: 'ssh',
        clear: 'clear', cls: 'clear',
        ls: 'ls', dir: 'ls', cat: 'cat', date: 'date', history: 'history', echo: 'echo',
        neofetch: 'neofetch', sudo: 'sudo', exit: 'exit', quit: 'exit'
    };

    let out, input, body, form;
    let history = [], hIndex = -1, introRunning = false, skipIntro = false, gen = 0;

    function print(html, cls) {
        const p = document.createElement('p');
        if (cls) p.className = cls;
        p.innerHTML = html;
        out.appendChild(p);
        body.scrollTop = body.scrollHeight;
        return p;
    }
    const gap = () => { const d = document.createElement('div'); d.className = 'gap'; out.appendChild(d); };
    const cmdHtml = c => `<span class="ps">${PROMPT}</span> ${esc(c)}`;
    const sectionLink = id => `<span class="dim">→</span> <a href="#${id}">${t('seeSection')} ↓</a>`;

    async function typeCommand(text, g) {
        const p = print(`<span class="ps">${PROMPT}</span> `, 'cmd');
        for (const ch of text) {
            if (g !== gen) return false;
            if (skipIntro) { p.innerHTML = cmdHtml(text); return true; }
            p.insertAdjacentText('beforeend', ch);
            await sleep(45 + Math.random() * 45);
        }
        await sleep(250);
        return g === gen;
    }

    async function intro(animated) {
        const g = ++gen;
        out.innerHTML = '';
        introRunning = true;
        skipIntro = !animated;
        const steps = [
            ['whoami', () => print(t('whoami'))],
            [L() === 'fr' ? 'cat competences.txt' : 'cat skills.txt', () => t('skills').forEach(s => print(s, 'cy'))]
        ];
        for (const [c, fn] of steps) {
            if (animated && !skipIntro) { if (!(await typeCommand(c, g))) return; }
            else print(cmdHtml(c), 'cmd');
            if (g !== gen) return;
            fn();
            if (animated && !skipIntro) await sleep(380);
            if (g !== gen) return;
        }
        gap();
        print(t('tip'));
        introRunning = false;
    }

    function realList() {
        return window.REALISATIONS.map((r, i) => `<span class="hl">${String(i + 1).padStart(2, ' ')}.</span> ${esc(tr(r.title))} <span class="dim">· ${esc(tr(r.period))}</span>`);
    }
    const docName = f => ({ 'profil.txt': 'profil', 'about.txt': 'profil', 'competences.txt': 'skills', 'skills.txt': 'skills' }[f]);

    function run(raw) {
        const line = raw.trim();
        print(cmdHtml(line), 'cmd');
        if (!line) return;
        history.push(line);
        hIndex = history.length;
        const [first, ...args] = line.split(/\s+/);
        const cmd = ALIASES[first.toLowerCase()];
        const S = window.Site;
        const n = window.REALISATIONS.length;
        switch (cmd) {
            case 'help':
                print(t('helpTitle'), 'ok');
                t('help').forEach(([c, d]) => print(`  <span class="cy">${esc(c.padEnd(14, ' '))}</span><span class="dim">${esc(d)}</span>`));
                print(t('helpMore'), 'dim');
                break;
            case 'whoami': print(t('whoami')); break;
            case 'profil': t('profil').forEach(s => print(s)); print(sectionLink('profil')); break;
            case 'competences':
                window.COMPETENCES.forEach(c => {
                    const k = window.REALISATIONS.filter(r => r.comps.includes(c.id)).length;
                    print(`<span class="hl">${c.id}</span> ${esc(tr(c.title))} <span class="dim">· ${k}/${n}</span>`);
                });
                (window.COMPETENCES_B2 || []).forEach(c => {
                    const k = window.REALISATIONS.filter(r => (r.comps2 || []).includes(c.id)).length;
                    print(`<span class="cy">${c.id}</span> ${esc(tr(c.title))} <span class="dim">· ${k}/${n}</span>`);
                });
                print(sectionLink('competences'));
                break;
            case 'realisations':
                realList().forEach(s => print(s));
                print(t('realHint').replace('%n', n), 'dim');
                break;
            case 'fiche': {
                const k = parseInt(args[0], 10);
                if (!k || k < 1 || k > n) { print(esc(t('ficheUsage').replace('%n', n)), 'err'); break; }
                print(`${t('ficheOpen')} <span class="hl">${k}</span> : ${esc(tr(window.REALISATIONS[k - 1].title))}`, 'ok');
                S && S.openSheet(k - 1);
                break;
            }
            case 'lab':
                t('lab').forEach(s => print(s));
                print(t('labHint'), 'dim');
                S && S.goTo('lab');
                break;
            case 'ipconfig': {
                print(t('ipTitle'), 'ok');
                const row = (name, ip) => `  ${esc(name.padEnd(21, ' '))}<span class="cy">${esc(ip)}</span>`;
                print('<span class="hl">[WAN]</span> 192.168.1.0/24');
                print(row('Proxmox VE 9', '192.168.1.78'));
                print(row('pfSense (WAN)', '192.168.1.16'));
                print('<span class="hl">[LAN]</span> 192.168.10.0/24 <span class="dim">· exam.local</span>');
                print(row('pfSense (LAN)', '192.168.10.254'));
                print(row('Windows Server 2022', '192.168.10.10'));
                print(row('Debian 12', '192.168.10.20'));
                print(row('Zabbix 7.0', '192.168.10.30'));
                print(row('PC-ELEVE01', t('ipDhcp')));
                print('<span class="hl">[DMZ]</span> 192.168.20.0/24');
                print(row('pfSense (DMZ)', '192.168.20.254'));
                print(row('Nextcloud (CT 105)', '192.168.20.40'));
                break;
            }
            case 'ping': {
                const target = (args[0] || '').toLowerCase();
                const PINGS = {
                    '8.8.8.8': [['PC-ELEVE01 (LAN)', 'ok', { fr: 'réponses reçues : accès Internet par pfSense', en: 'replies received: Internet access through pfSense' }],
                        ['Nextcloud (DMZ)', 'ok', { fr: 'réponses reçues : règle 4, Internet autorisé', en: 'replies received: rule 4, Internet allowed' }]],
                    '192.168.10.10': [['Nextcloud (DMZ)', 'err', { fr: '2 paquets envoyés, 0 reçu : bloqué par la règle 2 (DMZ vers LAN)', en: '2 packets sent, 0 received: blocked by rule 2 (DMZ to LAN)' }]],
                    'nextcloud.exam.local': [['PC-ELEVE01 (LAN)', 'ok', { fr: 'test HTTPS : https://nextcloud.exam.local s’ouvre depuis le LAN', en: 'HTTPS test: https://nextcloud.exam.local opens from the LAN' }]],
                    'intranet.exam.local': [['PC-ELEVE01 (LAN)', 'ok', { fr: 'test HTTPS : https://intranet.exam.local affiche la page de l’intranet', en: 'HTTPS test: https://intranet.exam.local shows the intranet page' }]]
                };
                PINGS['192.168.20.40'] = PINGS['nextcloud.exam.local'];
                PINGS['192.168.10.20'] = PINGS['intranet.exam.local'];
                if (!target) { print(esc(t('pingUsage')), 'dim'); break; }
                const res = PINGS[target];
                if (!res) { print(esc(t('pingNone')(target)), 'err'); break; }
                print(t('pingNote'), 'dim');
                res.forEach(([from, cls, txt]) => print(`<span class="dim">${esc(from)} →</span> ${esc(target)} : <span class="${cls}">${esc(tr(txt))}</span>`));
                const dmz = window.Lab ? window.Lab.scenarios().findIndex(sc => sc.id === 'dmz') : -1;
                if (target === '192.168.10.10' && dmz >= 0) print(t('pingScen')(dmz + 1), 'dim');
                break;
            }
            case 'scenario': {
                const L2 = window.Lab ? window.Lab.scenarios() : [];
                const k = parseInt(args[0], 10);
                if (!args[0]) {
                    print(t('scenTitle'), 'ok');
                    L2.forEach((sc, i) => print(`<span class="hl">${String(i + 1).padStart(2, ' ')}.</span> ${esc(sc.title)} <span class="dim">· P${sc.stage}</span>`));
                    print(t('scenHint'), 'dim');
                    break;
                }
                if (!k || k < 1 || k > L2.length) { print(esc(t('scenUsage')(L2.length)), 'err'); break; }
                print(`${t('scenPlay')} <span class="hl">${k}</span> : ${esc(L2[k - 1].title)}`, 'ok');
                window.Lab.playIndex(k - 1);
                break;
            }
            case 'status': {
                print(t('statusWait'), 'dim');
                const p = print('…');
                if (window.FX && window.FX.status) {
                    window.FX.status().then(lines => { p.innerHTML = lines.map(l => esc(l)).join('\n'); body.scrollTop = body.scrollHeight; });
                } else p.textContent = '—';
                break;
            }
            case 'matrix':
                print(t('matrix'), 'ok');
                if (window.FX && window.FX.matrix) window.FX.matrix();
                break;
            case 'ssh': {
                const f2b = window.Lab ? window.Lab.scenarios().findIndex(sc => sc.id === 'f2b') + 1 : 0;
                print(esc(t('ssh')(f2b)), 'err');
                break;
            }
            case 'tableau': print(t('tableau'), 'ok'); S && S.goTo('synthese'); break;
            case 'veille': t('veille').forEach(s => print(s)); print(sectionLink('veille')); break;
            case 'certifs': t('certifs').forEach(s => print('🏅 ' + s)); print(sectionLink('certifications')); break;
            case 'parcours': t('parcours').forEach(s => print(s)); print(sectionLink('parcours')); break;
            case 'contact': t('contact').forEach(s => print(s)); print(sectionLink('contact')); break;
            case 'cv': print(t('cv'), 'ok'); S && S.openCv(); break;
            case 'lang': {
                const want = (args[0] || '').toLowerCase();
                const next = want === 'fr' || want === 'en' ? want : (L() === 'fr' ? 'en' : 'fr');
                if (S) S.setLang(next); // le terminal est réinitialisé dans la nouvelle langue
                print(t('langDone'), 'ok');
                break;
            }
            case 'theme': {
                const want = (args[0] || '').toLowerCase();
                const map = { light: 'light', clair: 'light', dark: 'dark', sombre: 'dark' };
                const th = S ? S.setTheme(map[want]) : 'dark';
                print(t('themeDone')(th), 'ok');
                break;
            }
            case 'animations': {
                const want = { on: true, play: true, start: true, marche: true, off: false, pause: false, stop: false, arret: false, 'arrêt': false }[(args[0] || '').toLowerCase()];
                const on = S ? S.setMotion(want) : true;
                print(t('motionDone')(on), 'ok');
                break;
            }
            case 'clear': out.innerHTML = ''; break;
            case 'ls': print(t('ls')); break;
            case 'cat': {
                const f = (args[0] || '').toLowerCase();
                const doc = docName(f);
                if (!f) print(t('catUsage'), 'dim');
                else if (doc === 'profil') t('profil').forEach(s => print(s));
                else if (doc === 'skills') t('skills').forEach(s => print(s, 'cy'));
                else print(esc(t('catMissing')(f)), 'err');
                break;
            }
            case 'date': print(new Date().toLocaleString(L() === 'fr' ? 'fr-FR' : 'en-US', { dateStyle: 'full', timeStyle: 'short' })); break;
            case 'history':
                if (history.length <= 1) print(t('historyEmpty'), 'dim');
                history.slice(0, -1).forEach((h, i) => print(`<span class="dim">${String(i + 1).padStart(3, ' ')}</span>  ${esc(h)}`));
                break;
            case 'echo': print(esc(args.join(' '))); break;
            case 'neofetch': {
                const art = [' █████  ██   ██', '██   ██ ██  ██ ', '███████ █████  ', '██   ██ ██  ██ ', '██   ██ ██   ██'];
                print(`<span class="hl">${art.join('\n')}</span>`);
                print('<span class="ok">aness</span>@<span class="ok">portfolio</span>');
                t('neofetch').map(x => x.replace('%n', window.REALISATIONS.length)).forEach(s => {
                    const i = s.indexOf(':');
                    print(`<span class="cy">${esc(s.slice(0, i).trim())}</span>${L() === 'fr' ? ' : ' : ': '}${esc(s.slice(i + 1).trim())}`);
                });
                break;
            }
            case 'sudo': print(t('sudo'), 'err'); break;
            case 'exit': print(t('exit'), 'ok'); break;
            default:
                print(esc(t('unknown')(first)), 'err');
                print(t('unknownHint'), 'dim');
        }
    }

    function complete() {
        const v = input.value.trimStart();
        if (!v || v.includes(' ')) return;
        const names = Object.keys(ALIASES).filter(k => /^[a-z]+$/.test(k));
        const hits = names.filter(k => k.startsWith(v.toLowerCase()));
        if (hits.length === 1) input.value = hits[0] + ' ';
        else if (hits.length > 1) { print(cmdHtml(v), 'cmd'); print(hits.join('  '), 'dim'); }
    }

    function init() {
        out = document.getElementById('term-out');
        input = document.getElementById('term-input');
        body = document.getElementById('term-body');
        form = document.getElementById('term-form');
        if (!out || !input) return;

        form.addEventListener('submit', e => {
            e.preventDefault();
            if (introRunning) skipIntro = true;
            const v = input.value;
            input.value = '';
            run(v);
        });
        input.addEventListener('keydown', e => {
            if (e.key === 'ArrowUp') {
                if (!history.length) return;
                e.preventDefault();
                hIndex = Math.max(0, hIndex - 1);
                input.value = history[hIndex] || '';
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                hIndex = Math.min(history.length, hIndex + 1);
                input.value = history[hIndex] || '';
            } else if (e.key === 'Tab' && !e.shiftKey && input.value.trim()) {
                // Tab complète une commande en cours ; ligne vide : Tab sort du terminal normalement
                e.preventDefault();
                complete();
            } else if (e.key.toLowerCase() === 'l' && e.ctrlKey) {
                e.preventDefault();
                out.innerHTML = '';
            }
        });
        input.addEventListener('focus', () => { if (introRunning) skipIntro = true; });
        // Un clic dans le terminal place le curseur dans la ligne de commande
        body.addEventListener('click', e => {
            if (e.target.closest('a') || window.getSelection().toString()) return;
            input.focus({ preventScroll: true });
        });

        intro(true);
    }

    // Après un changement de langue : réaffiche l'introduction sans animation
    function reset() {
        if (!out) return;
        skipIntro = true;
        intro(false);
    }

    return { init, reset, run };
})();
