/*
 * Effets et outils du portfolio (chargé après main.js) :
 *  - écran de démarrage : une fois par session, passable d'une touche, uniquement des chiffres réels ;
 *  - palette de recherche (Ctrl+K, ⌘K ou /) : sections, réalisations, lab E6, compétences, documents,
 *    articles de veille et actions rapides ;
 *  - statut en direct : dernière modification du dépôt (API GitHub) et dernière mise à jour de la veille ;
 *  - mode Matrix : commande « matrix » du terminal ou code Konami ;
 *  - titres qui se décodent, cartes inclinées en 3D au survol, frise du parcours qui se dessine.
 * Les effets animés s'arrêtent quand le visiteur met les animations en pause.
 */
window.FX = (function () {
    'use strict';

    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const root = document.documentElement;
    const motionOn = () => !root.classList.contains('motion-off');
    const L = () => (root.dataset.lang === 'en' ? 'en' : 'fr');
    const tr = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[L()] ?? v.fr) : v;
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    // Dépôt GitHub lu dans le lien « code source » du pied de page (mis à jour par scripts/domaine.py)
    const REPO = (function () {
        const a = document.querySelector('.footer a[href*="github.com/"]');
        const m = ((a && a.href) || 'https://github.com/aness-khenichil/aness-khenichil.github.io').match(/github\.com\/([^/]+\/[^/?#]+)/);
        return m[1];
    })();
    const LINKEDIN = 'https://www.linkedin.com/in/aness-khenichil-630a10224';
    const session = {
        get: k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
        set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} }
    };
    const editable = el => !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
    const modalOpen = () => !!document.querySelector('#drawer:not([hidden]), #viewer:not([hidden])');
    const isMac = /Mac|iPhone|iPad/.test(navigator.platform || '');
    const toast = msg => window.Site && window.Site.toast(msg);
    const detach = el => { if (el && el.parentNode) el.parentNode.removeChild(el); };

    /* ================= Textes ================= */
    const T = {
        fr: {
            bootHead: 'aness@portfolio · démarrage',
            boot: c => [
                'Profil : Aness Khenichil, BTS SIO option SISR',
                'Alternance : alternant IT chez QSRP',
                'Lab E6 : Proxmox VE 9, pfSense, 5 VM et 1 conteneur, 3 zones',
                `${c.reals} réalisations · ${c.comps}/${c.comps} compétences couvertes · ${c.certs} certificats Cisco`,
                `${c.scens} tests du lab prêts à être rejoués`,
                'Veille technologique : actualisée 3 fois par jour'
            ],
            bootReady: 'Système prêt. Bienvenue !',
            bootSkip: 'Appuyez sur une touche pour passer',
            bootTap: 'Touchez l’écran pour passer',
            search: k => `Rechercher dans le portfolio (${k})`,
            palTitle: 'Rechercher dans le portfolio',
            palPh: 'Réalisation, machine du lab, compétence, article…',
            palNone: q => `Aucun résultat pour « ${q} ».`,
            palN: n => (n ? `${n} résultat${n > 1 ? 's' : ''}` : 'Aucun résultat'),
            palKeys: [['↑ ↓', 'naviguer'], ['Entrée', 'ouvrir'], ['Échap', 'fermer']],
            palTip: k => `${k} ou / depuis n’importe où`,
            groups: { top: 'Suggestions', act: 'Actions', sec: 'Sections', lab: 'Tests du lab E6', node: 'Machines du lab E6', real: 'Réalisations', comp: 'Compétences', doc: 'Documents', veille: 'Veille' },
            tags: { act: 'Action', sec: 'Section', lab: 'Test du lab', node: 'Machine', real: 'Réalisation', comp: 'Compétence', doc: 'Document', veille: 'Article' },
            aLang: 'Passer le site en anglais',
            aLangHint: 'English version',
            aThemeL: 'Passer en thème clair',
            aThemeD: 'Passer en thème sombre',
            aMotionOff: 'Mettre les animations en pause',
            aMotionOn: 'Réactiver les animations',
            aCv: 'Ouvrir mon CV',
            aMail: 'Copier mon adresse e-mail',
            aTerm: 'Utiliser le terminal interactif',
            aMatrix: 'Lancer le mode Matrix',
            aMatrixHint: 'Aussi avec le code Konami',
            aBoot: 'Rejouer l’écran de démarrage',
            aOffline: 'Enregistrer le portfolio hors ligne',
            aOfflineHint: 'consultable sans connexion',
            aGit: 'Voir le code source sur GitHub',
            aIn: 'Voir mon profil LinkedIn',
            home: 'Accueil',
            project: 'Projet',
            compHint: 'Voir les réalisations liées',
            docE5: 'Tableau de synthèse E5',
            liveSite: 'Site modifié',
            liveVeille: 'veille actualisée',
            liveLink: 'Voir cette modification sur GitHub',
            stSite: (when, msg, sha) => `Dernière modification du site : ${when} · « ${msg} » (${sha})`,
            stNoGh: 'GitHub ne répond pas pour le moment (hors ligne ou limite de l’API atteinte).',
            stVeille: (n, s, when) => `Veille : ${n} articles de ${s} sources, actualisée ${when} (GitHub Actions, 3 fois par jour)`,
            stContent: c => `Contenu : ${c.reals} réalisations · ${c.comps}/${c.comps} compétences · ${c.scens} tests du lab · ${c.certs} certificats Cisco`,
            stHost: 'Hébergement : GitHub Pages, publié automatiquement à chaque modification',
            matrixHint: 'Échap ou clic pour quitter',
            matrixPaused: 'Les animations sont en pause : réactivez-les pour voir le mode Matrix.',
            konami: 'Code Konami activé'
        },
        en: {
            bootHead: 'aness@portfolio · boot',
            boot: c => [
                'Profile: Aness Khenichil, BTS SIO, SISR option',
                'Work-study: IT apprentice at QSRP',
                'E6 lab: Proxmox VE 9, pfSense, 5 VMs and 1 container, 3 zones',
                `${c.reals} achievements · ${c.comps}/${c.comps} skills covered · ${c.certs} Cisco certificates`,
                `${c.scens} lab tests ready to replay`,
                'Technology watch: refreshed 3 times a day'
            ],
            bootReady: 'System ready. Welcome!',
            bootSkip: 'Press any key to skip',
            bootTap: 'Tap the screen to skip',
            search: k => `Search the portfolio (${k})`,
            palTitle: 'Search the portfolio',
            palPh: 'Achievement, lab machine, skill, article…',
            palNone: q => `No results for “${q}”.`,
            palN: n => (n ? `${n} result${n > 1 ? 's' : ''}` : 'No results'),
            palKeys: [['↑ ↓', 'move'], ['Enter', 'open'], ['Esc', 'close']],
            palTip: k => `${k} or / from anywhere`,
            groups: { top: 'Suggestions', act: 'Actions', sec: 'Sections', lab: 'E6 lab tests', node: 'E6 lab machines', real: 'Achievements', comp: 'Skills', doc: 'Documents', veille: 'Tech watch' },
            tags: { act: 'Action', sec: 'Section', lab: 'Lab test', node: 'Machine', real: 'Achievement', comp: 'Skill', doc: 'Document', veille: 'Article' },
            aLang: 'Switch the site to French',
            aLangHint: 'Version française',
            aThemeL: 'Switch to light theme',
            aThemeD: 'Switch to dark theme',
            aMotionOff: 'Pause animations',
            aMotionOn: 'Resume animations',
            aCv: 'Open my resume',
            aMail: 'Copy my email address',
            aTerm: 'Use the interactive terminal',
            aMatrix: 'Start Matrix mode',
            aMatrixHint: 'Also with the Konami code',
            aBoot: 'Replay the boot screen',
            aOffline: 'Save the portfolio for offline use',
            aOfflineHint: 'works without a connection',
            aGit: 'View the source code on GitHub',
            aIn: 'View my LinkedIn profile',
            home: 'Home',
            project: 'Project',
            compHint: 'See related achievements',
            docE5: 'E5 summary table',
            liveSite: 'Site updated',
            liveVeille: 'news feed refreshed',
            liveLink: 'See this change on GitHub',
            stSite: (when, msg, sha) => `Last site change: ${when} · “${msg}” (${sha})`,
            stNoGh: 'GitHub is not responding right now (offline or API limit reached).',
            stVeille: (n, s, when) => `Tech watch: ${n} articles from ${s} sources, refreshed ${when} (GitHub Actions, 3 times a day)`,
            stContent: c => `Content: ${c.reals} achievements · ${c.comps}/${c.comps} skills · ${c.scens} lab tests · ${c.certs} Cisco certificates`,
            stHost: 'Hosting: GitHub Pages, published automatically on every change',
            matrixHint: 'Esc or click to exit',
            matrixPaused: 'Animations are paused: resume them to see Matrix mode.',
            konami: 'Konami code activated'
        }
    };
    const t = k => T[L()][k];
    const shortcut = () => (isMac ? '⌘K' : 'Ctrl+K');

    // Chiffres réels tirés des données du site
    function counts() {
        return {
            reals: (window.REALISATIONS || []).length,
            comps: (window.COMPETENCES || []).length + (window.COMPETENCES_B2 || []).length,
            certs: $$('#certifications .cert').length,
            scens: window.Lab ? window.Lab.scenarios().length : 0
        };
    }
    const rtf = () => new Intl.RelativeTimeFormat(L(), { numeric: 'auto' });
    function ago(d) {
        const diff = (new Date(d) - Date.now()) / 1000, a = Math.abs(diff);
        if (!isFinite(diff)) return '';
        if (a < 60) return rtf().format(0, 'minute');
        if (a < 3600) return rtf().format(Math.round(diff / 60), 'minute');
        if (a < 86400) return rtf().format(Math.round(diff / 3600), 'hour');
        if (a < 86400 * 30) return rtf().format(Math.round(diff / 86400), 'day');
        return rtf().format(Math.round(diff / (86400 * 30)), 'month');
    }

    /* ================= Écran de démarrage ================= */
    const Boot = (function () {
        let el = null, done = true, timers = [];
        const skip = () => finish(false);
        const EVENTS = ['keydown', 'pointerdown', 'wheel', 'touchstart'];
        function listen(on) { EVENTS.forEach(ev => (on ? addEventListener : removeEventListener)(ev, skip, { capture: true, passive: true })); }
        function finish(instant) {
            if (done) return;
            done = true;
            timers.forEach(clearTimeout);
            timers = [];
            listen(false);
            session.set('booted', '1');
            // La page apparaît pendant que le rideau se lève
            const out = !instant && el && motionOn();
            if (out) el.classList.add('out');
            root.classList.toggle('is-booting', false);
            document.dispatchEvent(new CustomEvent('bootdone'));
            timers.push(setTimeout(() => { if (!el) return; el.classList.remove('out', 'ready'); el.innerHTML = ''; }, out ? 700 : 0));
        }
        function show(listenDelay) {
            timers.forEach(clearTimeout);
            timers = [];
            const lines = t('boot')(counts());
            el.innerHTML = `<div class="boot-box">
                    <p class="boot-head"><span class="monogram">A<span>K</span></span><span>${esc(t('bootHead'))}</span></p>
                    <ol class="boot-lines">${lines.map(l => `<li><span class="boot-ok">[  OK  ]</span><span>${esc(l)}</span></li>`).join('')}</ol>
                    <div class="boot-bar"><i></i></div>
                    <p class="boot-ready">${esc(t('bootReady'))}</p>
                </div>
                <p class="boot-skip">${esc(t(matchMedia('(pointer: coarse)').matches ? 'bootTap' : 'bootSkip'))}</p>`;
            const items = $$('.boot-lines li', el), step = 150, total = 120 + items.length * step;
            el.style.setProperty('--boot-dur', total + 'ms');
            requestAnimationFrame(() => el.classList.add('run'));
            items.forEach((li, i) => timers.push(setTimeout(() => li.classList.add('on'), 120 + i * step)));
            timers.push(setTimeout(() => el.classList.add('ready'), total + 40));
            timers.push(setTimeout(() => finish(false), total + 520));
            if (listenDelay) timers.push(setTimeout(() => listen(true), listenDelay)); else listen(true);
        }
        function start() {
            el = $('#boot');
            done = false;
            // Trop tard (page lente) ou rien à afficher : on passe directement
            if (!el || !root.classList.contains('is-booting') || performance.now() > 3500) return finish(true);
            show(0);
        }
        // Relecture depuis la palette de recherche
        function replay() {
            el = $('#boot');
            if (!done || !el || !motionOn()) return;
            done = false;
            el.classList.toggle('run', false);
            el.classList.toggle('out', false);
            el.classList.toggle('ready', false);
            root.classList.add('is-booting');
            scrollTo({ top: 0, behavior: 'auto' });
            show(250); // le clic ou la touche qui a lancé la relecture ne doit pas l'interrompre
        }
        return { start, replay };
    })();

    /* ================= Statut en direct (GitHub et veille) ================= */
    const Live = (function () {
        let data = null, pending = null;
        function fetchGitHub() {
            try {
                const c = JSON.parse(session.get('fx-gh'));
                if (c && Date.now() - c.at < 10 * 60 * 1000) return Promise.resolve(c.gh);
            } catch (e) {}
            return fetch(`https://api.github.com/repos/${REPO}/commits?per_page=30`, { headers: { Accept: 'application/vnd.github+json' } })
                .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
                .then(list => {
                    const isBot = c => (c.author && c.author.type === 'Bot') || /\[bot\]/i.test((c.commit.author && c.commit.author.name) || '');
                    const pick = c => (c ? { sha: c.sha.slice(0, 7), url: c.html_url, msg: c.commit.message.split('\n')[0], date: c.commit.committer.date } : null);
                    const gh = { human: pick(list.find(c => !isBot(c))) };
                    session.set('fx-gh', JSON.stringify({ at: Date.now(), gh }));
                    return gh;
                });
        }
        function load() {
            if (data) return Promise.resolve(data);
            if (pending) return pending;
            const veille = fetch('veille.json', { cache: 'no-cache' }).then(r => r.json())
                .then(d => ({ updated: d.updated, n: (d.items || []).length, sources: (d.sources || []).length, items: d.items || [] }));
            pending = Promise.allSettled([fetchGitHub(), veille]).then(([g, v]) => {
                data = { gh: g.status === 'fulfilled' ? g.value : null, veille: v.status === 'fulfilled' ? v.value : null };
                pending = null;
                return data;
            });
            return pending;
        }
        function paint() {
            const el = $('#live'), txt = $('#live-text');
            if (!el || !txt || !data) return;
            const parts = [];
            const h = data.gh && data.gh.human;
            if (h) parts.push(`${esc(t('liveSite'))} <a href="${esc(h.url)}" target="_blank" rel="noopener" title="${esc(t('liveLink'))}">${esc(ago(h.date))}</a>`);
            if (data.veille && data.veille.updated) parts.push(`${esc(t('liveVeille'))} ${esc(ago(data.veille.updated))}`);
            el.hidden = !parts.length;
            txt.innerHTML = parts.join(' · ');
        }
        // Lignes pour la commande « status » du terminal
        function lines() {
            return load().then(d => {
                const out = [];
                const h = d.gh && d.gh.human;
                out.push(h ? t('stSite')(ago(h.date), h.msg, h.sha) : t('stNoGh'));
                if (d.veille) out.push(t('stVeille')(d.veille.n, d.veille.sources, ago(d.veille.updated)));
                out.push(t('stContent')(counts()));
                out.push(t('stHost'));
                return out;
            });
        }
        function init() {
            if (!$('#live')) return;
            // Chargé quand le pied de page approche, pour ne rien demander à GitHub inutilement
            const go = () => load().then(paint);
            if ('IntersectionObserver' in window) {
                const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); go(); } }, { rootMargin: '600px 0px' });
                io.observe($('.footer') || $('#live'));
            } else go();
            document.addEventListener('langchange', paint);
        }
        return { init, load, lines };
    })();

    /* ================= Mode Matrix ================= */
    const Matrix = (function () {
        const CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789ABCDEF';
        // Les colonnes épellent parfois des mots du lab
        const WORDS = ['PROXMOX', 'PFSENSE', 'ZABBIX', 'DEBIAN', 'GLPI', 'NEXTCLOUD', 'FAIL2BAN', 'BTS SIO', 'SISR', 'QSRP', '192.168.10.10', 'EXAM.LOCAL', 'DHCP', 'HTTPS', 'DMZ', 'TELEGRAM', 'INTUNE'];
        let cv = null, ctx = null, hint = null, drops = [], raf = 0, last = 0, size = 16, w = 0, h = 0, timer = 0;
        const onKey = e => { if (e.key === 'Escape') { e.stopPropagation(); stop(); } };
        function drop(initial) {
            return { y: initial ? -Math.floor(Math.random() * (h / size)) : -Math.floor(Math.random() * 12), speed: 0.45 + Math.random() * 0.55, word: Math.random() < 0.12 ? WORDS[Math.random() * WORDS.length | 0] : null, wi: 0, prev: '' };
        }
        function resize() {
            const dpr = Math.min(2, devicePixelRatio || 1);
            w = innerWidth; h = innerHeight;
            cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            size = w < 600 ? 14 : 17;
            const cols = Math.ceil(w / size);
            drops = Array.from({ length: cols }, (_, i) => drops[i] || drop(true));
            ctx.fillStyle = '#000';
            ctx.fillRect(0, 0, w, h);
        }
        function frame(now) {
            raf = requestAnimationFrame(frame);
            if (now - last < 50) return;
            last = now;
            ctx.fillStyle = 'rgba(0, 0, 0, 0.085)';
            ctx.fillRect(0, 0, w, h);
            ctx.font = `600 ${size - 2}px "JetBrains Mono", ui-monospace, monospace`;
            ctx.textBaseline = 'top';
            drops.forEach((d, i) => {
                if (Math.random() > d.speed) return;
                const x = i * size, y = d.y * size;
                if (d.y >= 0) {
                    if (d.prev) { ctx.fillStyle = d.word ? '#4ade80' : '#16a34a'; ctx.fillText(d.prev, x, y - size); }
                    const ch = d.word ? d.word[d.wi++] : CHARS[Math.random() * CHARS.length | 0];
                    if (d.word && d.wi >= d.word.length) d.word = null;
                    ctx.fillStyle = '#eafff0';
                    ctx.fillText(ch, x, y);
                    d.prev = ch;
                }
                d.y++;
                if (y > h && Math.random() > 0.97) drops[i] = drop(false);
            });
        }
        function start() {
            if (cv) return;
            if (!motionOn()) { toast(t('matrixPaused')); return; }
            cv = document.createElement('canvas');
            cv.className = 'matrix';
            cv.setAttribute('aria-hidden', 'true');
            ctx = cv.getContext('2d');
            hint = document.createElement('p');
            hint.className = 'matrix-hint';
            hint.textContent = t('matrixHint');
            document.body.append(cv, hint);
            drops = [];
            resize();
            addEventListener('resize', resize);
            document.addEventListener('keydown', onKey, true);
            cv.addEventListener('click', stop);
            hint.addEventListener('click', stop);
            requestAnimationFrame(() => { if (cv) { cv.classList.add('on'); hint.classList.add('on'); } });
            raf = requestAnimationFrame(frame);
            timer = setTimeout(stop, 30000);
        }
        function stop() {
            if (!cv) return;
            cancelAnimationFrame(raf);
            clearTimeout(timer);
            removeEventListener('resize', resize);
            document.removeEventListener('keydown', onKey, true);
            const a = cv, b = hint;
            cv = null; hint = null;
            a.classList.remove('on'); b.classList.remove('on');
            setTimeout(() => { detach(a); detach(b); }, 450);
        }
        document.addEventListener('motionchange', () => { if (!motionOn()) stop(); });
        return { start, stop };
    })();

    // Code Konami : ↑ ↑ ↓ ↓ ← → ← → B A
    (function konami() {
        const seq = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
        let pos = 0;
        document.addEventListener('keydown', e => {
            if (editable(e.target) || !e.key) return;
            const k = e.key.toLowerCase();
            pos = k === seq[pos] ? pos + 1 : (k === seq[0] ? 1 : 0);
            if (pos === seq.length) {
                pos = 0;
                toast(t('konami'));
                Matrix.start();
            }
        });
    })();

    /* ================= Palette de recherche ================= */
    const Palette = (function () {
        const ORDER = ['act', 'sec', 'lab', 'node', 'real', 'comp', 'doc', 'veille'];
        // Le contenu du portfolio passe avant les articles de veille (sites externes)
        const BOOST = { sec: 0.6, real: 0.5, node: 0.45, lab: 0.4, act: 0.3, comp: 0.2, doc: 0.2, veille: -2 };
        const SEC_ICONS = { accueil: 'fas fa-house', profil: 'fas fa-user', competences: 'fas fa-layer-group', realisations: 'fas fa-briefcase', lab: 'fas fa-diagram-project', synthese: 'fas fa-table', veille: 'fas fa-rss', certifications: 'fas fa-award', parcours: 'fas fa-route', contact: 'fas fa-envelope' };
        let box = null, input, list, live, count, lastFocus = null, items = [], view = [], active = 0, veille = null, liveTimer = 0;

        const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’'`«»“”"]/g, ' ').replace(/\s+/g, ' ').trim();
        // Texte visible d'un élément bilingue (sans l'autre langue ni l'effet de décodage)
        function visibleText(el) {
            if (!el) return '';
            const c = el.cloneNode(true);
            $$(`[data-l]:not([data-l="${L()}"]), .l-sep, .dec, .sr-only`, c).forEach(detach);
            return c.textContent.replace(/\s+/g, ' ').trim();
        }
        const allText = el => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');

        function collect() {
            const S = window.Site, Lab = window.Lab, R = window.REALISATIONS || [];
            const out = [];
            const add = (group, icon, label, run, o = {}) => out.push({ group, icon, label, run, hint: o.hint || '', keys: o.keys || '', top: o.top || 0, ext: !!o.ext, focus: o.focus || null });
            const dark = root.dataset.theme !== 'light', motion = motionOn();

            // Actions rapides
            add('act', 'fas fa-language', t('aLang'), () => S.setLang(), { hint: t('aLangHint'), keys: 'langue language anglais english francais french traduction translate fr en', top: 4 });
            add('act', dark ? 'fas fa-sun' : 'fas fa-moon', dark ? t('aThemeL') : t('aThemeD'), () => S.setTheme(), { keys: 'theme clair sombre light dark mode couleurs colors', top: 5 });
            add('act', motion ? 'fas fa-pause' : 'fas fa-play', motion ? t('aMotionOff') : t('aMotionOn'), () => S.setMotion(), { keys: 'animations pause mouvement motion' });
            add('act', 'fas fa-file-pdf', t('aCv'), () => S.openCv(), { hint: 'PDF', keys: 'cv resume curriculum vitae pdf', top: 2 });
            add('act', 'far fa-copy', t('aMail'), () => { const b = $('#copy-email'); if (b) b.click(); }, { keys: 'email e-mail mail courriel contact adresse address copier copy' });
            add('act', 'fas fa-terminal', t('aTerm'), openTerminal, { hint: 'help · ipconfig · ping · scenario', keys: 'terminal shell console commande command cli bash', top: 3, focus: 'term' });
            add('act', 'fas fa-code', t('aMatrix'), () => Matrix.start(), { hint: t('aMatrixHint'), keys: 'matrix konami easter egg pluie rain' });
            add('act', 'fas fa-power-off', t('aBoot'), () => Boot.replay(), { keys: 'boot demarrage startup intro ecran screen' });
            add('act', 'fas fa-download', t('aOffline'), () => S.saveOffline(), { hint: t('aOfflineHint'), keys: 'hors ligne offline enregistrer save telecharger download cache wifi connexion internet oral examen exam' });
            add('act', 'fab fa-github', t('aGit'), () => window.open('https://github.com/' + REPO, '_blank', 'noopener'), { ext: true, keys: 'github code source depot repository git' });
            add('act', 'fab fa-linkedin', t('aIn'), () => window.open(LINKEDIN, '_blank', 'noopener'), { ext: true, keys: 'linkedin reseau network profil profile' });

            // Sections de la page (libellés du menu)
            add('sec', SEC_ICONS.accueil, t('home'), () => goSection('accueil'), { keys: 'accueil home hero haut top debut' });
            $$('#nav-links a[href^="#"]').forEach(a => {
                const id = a.getAttribute('href').slice(1), sec = document.getElementById(id);
                if (!sec) return;
                const num = sec.querySelector('.kicker .num');
                add('sec', SEC_ICONS[id] || 'fas fa-hashtag', visibleText(a), () => goSection(id), {
                    hint: (num ? num.textContent + ' · ' : '') + visibleText(sec.querySelector('.section-head h2')),
                    keys: [id, allText(a), allText(sec.querySelector('.section-head h2')), allText(sec.querySelector('.kicker'))].join(' '),
                    top: id === 'lab' ? 1 : 0
                });
            });

            // Lab E6 : tests rejouables et machines
            if (Lab) {
                Lab.scenarios().forEach((sc, i) => add('lab', 'fas ' + (sc.icon || 'fa-play'), sc.title, () => Lab.playIndex(i), {
                    hint: `${t('project')} ${sc.stage} · ${sc.short}`,
                    keys: `${sc.desc} ${sc.id} test scenario lab e6 rejouer replay`, focus: 'lab', top: sc.id === 'dhcp' ? 6 : 0
                }));
                Lab.nodeList().forEach(n => add('node', n.icon, n.name, () => Lab.focus(n.id), {
                    hint: [n.meta, n.sub].filter(Boolean).join(' · '),
                    keys: `${n.id} ${n.zone} machine serveur server vm lab e6`, focus: 'lab'
                }));
            }

            // Réalisations (fiches détaillées)
            R.forEach((r, i) => add('real', 'fas ' + (r.icon || 'fa-briefcase'), tr(r.title), () => S.openSheet(i), {
                hint: `${tr(r.period)} · ${tr((window.GROUPS || {})[r.group]) || ''}`,
                keys: [r.title.fr, r.title.en, tr(r.summary), (r.techs || []).join(' '), [...(r.comps || []), ...(r.comps2 || [])].join(' '), r.slug].join(' ')
            }));

            // Compétences : filtre les réalisations
            [...(window.COMPETENCES || []), ...(window.COMPETENCES_B2 || [])].forEach(c => add('comp', 'fas fa-layer-group', `${c.id} · ${tr(c.title)}`, () => S.filter(c.id), {
                hint: t('compHint'), keys: [c.title.fr, c.title.en, tr(c.short), (c.items || []).map(tr).join(' ')].join(' ')
            }));

            // Documents : tableau E5, dossiers, présentations et certificats
            const seen = new Set();
            const doc = (href, label, hint) => {
                const k = href.split('#')[0];
                if (seen.has(k)) return;
                seen.add(k);
                add('doc', /\.pdf$/i.test(k) ? 'fas fa-file-pdf' : 'fas fa-display', label, () => S.view(href, label), { hint, keys: k });
            };
            doc('documents/tableau-synthese-E5.pdf', t('docE5'), 'PDF · E5');
            R.forEach(r => (r.links || []).filter(l => l.kind === 'doc').forEach(l => doc(l.href, tr(l.label), tr(r.title))));

            // Articles de veille (seulement dans les résultats d'une recherche)
            (veille || []).forEach(v => add('veille', 'far fa-newspaper', v.title, () => window.open(v.link, '_blank', 'noopener'), {
                hint: `${v.source} · ${ago(v.date)}`, keys: `${v.source} ${v.summary || ''} veille article`, ext: true
            }));

            return out.map(it => Object.assign(it, { nl: norm(it.label), nk: norm([it.label, it.hint, it.keys, t('tags')[it.group]].join(' ')) }));
        }

        function goSection(id) {
            const sec = document.getElementById(id);
            if (!sec) return;
            window.Site.goTo(id);
            const h = sec.querySelector('h1, .section-head h2');
            if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
        }
        function openTerminal() {
            window.Site.goTo('accueil');
            const i = $('#term-input');
            if (i) setTimeout(() => i.focus({ preventScroll: true }), 60);
        }

        function score(it, tokens) {
            let s = 0;
            for (const tok of tokens) {
                const i = it.nl.indexOf(tok);
                if (i === 0) s += 10;
                else if (i > 0) s += it.nl[i - 1] === ' ' ? 7 : 4;
                else {
                    const j = it.nk.indexOf(tok);
                    if (j < 0) return 0;
                    s += j === 0 || it.nk[j - 1] === ' ' ? 2.5 : 1;
                }
            }
            return s + BOOST[it.group];
        }
        // Surligne les termes trouvés, sans tenir compte des accents
        function hl(text, tokens) {
            const src = String(text);
            if (!tokens.length) return esc(src);
            let n = '';
            const map = [];
            for (let i = 0; i < src.length; i++) {
                const c = src[i].normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
                for (let j = 0; j < c.length; j++) { n += c[j]; map.push(i); }
            }
            const marks = new Array(src.length).fill(false);
            tokens.forEach(tok => {
                let from = 0, at;
                while ((at = n.indexOf(tok, from)) >= 0) {
                    for (let k = at; k < at + tok.length; k++) marks[map[k]] = true;
                    from = at + tok.length;
                }
            });
            let out = '', open = false;
            for (let i = 0; i < src.length; i++) {
                if (marks[i] !== open) { out += open ? '</mark>' : '<mark>'; open = marks[i]; }
                out += esc(src[i]);
            }
            return out + (open ? '</mark>' : '');
        }
        function optionHtml(it, k, tokens, tag) {
            return `<div class="pal-item" role="option" id="pal-o-${k}" data-k="${k}" aria-selected="${k === active}">
                <span class="pal-ico pal-${it.group}" aria-hidden="true"><i class="${esc(it.icon)}"></i></span>
                <span class="pal-txt"><span class="pal-label">${hl(it.label, tokens)}</span>${it.hint ? `<span class="pal-hint">${hl(it.hint, tokens)}</span>` : ''}</span>
                ${tag ? `<span class="pal-tag">${esc(t('tags')[it.group])}</span>` : ''}
                <i class="fas ${it.ext ? 'fa-arrow-up-right-from-square' : 'fa-arrow-turn-down fa-rotate-90'} pal-go" aria-hidden="true"></i>
            </div>`;
        }
        function render() {
            const raw = input.value.trim(), tokens = norm(raw).split(' ').filter(Boolean);
            let html = '';
            view = [];
            if (!tokens.length) {
                // Vue d'ensemble : suggestions puis chaque catégorie (la veille n'apparaît qu'en recherche)
                const sugg = items.filter(i => i.top).sort((a, b) => a.top - b.top);
                const groups = [['top', sugg], ...ORDER.filter(g => g !== 'veille').map(g => [g, items.filter(i => i.group === g && !i.top)])];
                groups.forEach(([g, arr]) => {
                    if (!arr.length) return;
                    html += `<div role="group" aria-label="${esc(t('groups')[g])}"><p class="pal-group" aria-hidden="true">${esc(t('groups')[g])}</p>` +
                        arr.map(it => { view.push(it); return optionHtml(it, view.length - 1, [], g === 'top'); }).join('') + '</div>';
                });
            } else {
                view = items.map(it => [it, score(it, tokens)]).filter(([, s]) => s > 0)
                    .sort((a, b) => b[1] - a[1] || ORDER.indexOf(a[0].group) - ORDER.indexOf(b[0].group))
                    .slice(0, 60).map(([it]) => it);
                html = view.map((it, k) => optionHtml(it, k, tokens, true)).join('');
                if (!view.length) html = `<p class="pal-empty">${esc(t('palNone')(raw))}</p>`;
            }
            active = Math.min(active, Math.max(0, view.length - 1));
            list.innerHTML = html;
            count.textContent = tokens.length ? t('palN')(view.length) : '';
            setActive(active, false);
            clearTimeout(liveTimer);
            if (tokens.length) liveTimer = setTimeout(() => { live.textContent = t('palN')(view.length); }, 450);
        }
        function setActive(k, scroll) {
            const prev = $('.pal-item[aria-selected="true"]', list);
            if (prev) prev.setAttribute('aria-selected', 'false');
            active = k;
            const el = document.getElementById('pal-o-' + k);
            if (!el) { input.removeAttribute('aria-activedescendant'); return; }
            el.setAttribute('aria-selected', 'true');
            input.setAttribute('aria-activedescendant', el.id);
            if (scroll) el.scrollIntoView({ block: 'nearest' });
        }
        function move(d) {
            if (!view.length) return;
            let k = active + d;
            if (Math.abs(d) === 1) k = (k + view.length) % view.length;
            else k = Math.max(0, Math.min(view.length - 1, k));
            setActive(k, true);
        }
        function run(k) {
            const it = view[k];
            if (!it) return;
            close(true);
            it.run();
            // Le focus suit le contenu affiché, pour la navigation au clavier
            if (it.focus === 'lab') {
                const p = $('#lab-panel');
                if (p) { p.setAttribute('tabindex', '-1'); p.focus({ preventScroll: true }); }
            }
        }

        function build() {
            if (box) return;
            box = document.createElement('div');
            box.className = 'pal';
            box.id = 'pal';
            box.hidden = true;
            box.innerHTML = `<div class="pal-backdrop" data-close></div>
                <div class="pal-box" role="dialog" aria-modal="true" aria-labelledby="pal-title">
                    <h2 class="sr-only" id="pal-title"></h2>
                    <div class="pal-search">
                        <i class="fas fa-magnifying-glass" aria-hidden="true"></i>
                        <input id="pal-input" type="text" role="combobox" aria-expanded="true" aria-controls="pal-list" aria-autocomplete="list" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go">
                        <span class="pal-count" id="pal-count" aria-hidden="true"></span>
                        <button class="pal-esc" type="button" data-close>Esc</button>
                    </div>
                    <div class="pal-list" id="pal-list" role="listbox"></div>
                    <div class="pal-foot" aria-hidden="true"><span class="pal-keys"></span><span class="pal-tip"></span></div>
                    <p class="sr-only" role="status" aria-live="polite" id="pal-live"></p>
                </div>`;
            document.body.appendChild(box);
            input = $('#pal-input');
            list = $('#pal-list');
            live = $('#pal-live');
            count = $('#pal-count');
            input.addEventListener('input', () => { active = 0; render(); list.scrollTop = 0; });
            input.addEventListener('keydown', e => {
                if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
                else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
                else if (e.key === 'PageDown') { e.preventDefault(); move(8); }
                else if (e.key === 'PageUp') { e.preventDefault(); move(-8); }
                else if (e.key === 'Enter') { e.preventDefault(); run(active); }
                else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); }
                else if (e.key === 'Tab') e.preventDefault(); // le focus reste dans la recherche
            });
            list.addEventListener('mousedown', e => e.preventDefault()); // garde le focus dans le champ
            list.addEventListener('click', e => { const o = e.target.closest('[role="option"]'); if (o) run(+o.dataset.k); });
            list.addEventListener('pointermove', e => { const o = e.target.closest('[role="option"]'); if (o && +o.dataset.k !== active) setActive(+o.dataset.k, false); });
            box.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(true); });
        }
        function paintStatic() {
            if (!box) return;
            $('#pal-title').textContent = t('palTitle');
            input.placeholder = t('palPh');
            input.setAttribute('aria-label', t('palTitle'));
            list.setAttribute('aria-label', t('palTitle'));
            $('.pal-esc', box).setAttribute('aria-label', L() === 'fr' ? 'Esc, fermer la recherche' : 'Esc, close search');
            $('.pal-keys', box).innerHTML = t('palKeys').map(([k, v]) => `<span><kbd>${esc(k)}</kbd> ${esc(v)}</span>`).join('');
            $('.pal-tip', box).textContent = t('palTip')(shortcut());
        }
        function loadVeille() {
            if (veille) return;
            Live.load().then(d => {
                if (!d.veille || veille) return;
                veille = d.veille.items.map(i => ({ title: i.title, link: /^https?:\/\//i.test(i.link || '') ? i.link : '#', source: i.source, date: i.date, summary: i.summary }));
                if (isOpen()) { items = collect(); render(); }
            });
        }
        const isOpen = () => !!box && !box.hidden;
        function open(query = '') {
            if (isOpen() || modalOpen()) return;
            build();
            paintStatic();
            lastFocus = document.activeElement;
            items = collect();
            input.value = query;
            active = 0;
            box.hidden = false;
            document.body.classList.add('no-scroll');
            render();
            list.scrollTop = 0;
            input.focus();
            loadVeille();
        }
        function close(restore) {
            if (!isOpen()) return;
            box.hidden = true;
            live.textContent = '';
            document.body.classList.remove('no-scroll');
            if (restore && lastFocus && document.contains(lastFocus) && lastFocus !== document.body) lastFocus.focus({ preventScroll: true });
        }
        function init() {
            const btn = $('#search-btn');
            const paintBtn = () => {
                if (!btn) return;
                btn.setAttribute('aria-label', t('search')(shortcut()));
                btn.title = t('search')(shortcut());
            };
            paintBtn();
            if (btn) btn.addEventListener('click', () => open());
            document.addEventListener('keydown', e => {
                if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key && e.key.toLowerCase() === 'k') {
                    if (isOpen()) { e.preventDefault(); close(true); return; }
                    if (modalOpen()) return;
                    e.preventDefault();
                    open();
                } else if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !editable(e.target) && !isOpen() && !modalOpen()) {
                    e.preventDefault();
                    open();
                }
            });
            document.addEventListener('langchange', () => {
                paintBtn();
                if (isOpen()) { paintStatic(); items = collect(); render(); }
            });
        }
        return { init, open, close };
    })();

    /* ================= Titres qui se décodent ================= */
    const Decode = (function () {
        const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/#%&*+=';
        const seen = new WeakSet(), running = new Set();
        function run(h) {
            if (seen.has(h)) return;
            seen.add(h);
            if (!motionOn()) return;
            const span = h.querySelector(`[data-l="${L()}"]`) || h;
            if (span.childElementCount) return; // texte simple uniquement
            const text = span.textContent;
            // Le vrai titre reste en place (transparent) pour la mise en page et les lecteurs d'écran
            const over = document.createElement('span');
            over.className = 'dec';
            over.setAttribute('aria-hidden', 'true');
            h.appendChild(over);
            h.classList.add('decoding');
            const start = performance.now(), dur = 480 + text.length * 26;
            let lastSwap = 0, out = text, raf = 0;
            const end = () => { cancelAnimationFrame(raf); running.delete(end); h.classList.remove('decoding'); detach(over); };
            running.add(end);
            (function frame(now) {
                const p = Math.min(1, (now - start) / dur);
                if (p >= 1 || !motionOn()) return end();
                if (now - lastSwap > 45) {
                    lastSwap = now;
                    const edge = p * (text.length + 3) - 3;
                    out = '';
                    for (let i = 0; i < text.length; i++) {
                        const ch = text[i];
                        out += ch === ' ' || i < edge ? ch : GLYPHS[Math.random() * GLYPHS.length | 0];
                    }
                    over.textContent = out;
                }
                raf = requestAnimationFrame(frame);
            })(start);
        }
        function init() {
            const heads = $$('.section-head h2');
            if (!('IntersectionObserver' in window)) return;
            const io = new IntersectionObserver(entries => entries.forEach(e => {
                if (!e.isIntersecting) return;
                io.unobserve(e.target);
                run(e.target);
            }), { threshold: 0.6 });
            heads.forEach(h => io.observe(h));
            document.addEventListener('langchange', () => [...running].forEach(f => f()));
        }
        return { init };
    })();

    /* ================= Cartes inclinées en 3D ================= */
    const Tilt = (function () {
        const SEL = '.real, .cert, .comp-card';
        const fine = matchMedia('(hover: hover) and (pointer: fine)');
        let cur = null;
        function reset(c) {
            c.classList.remove('tilting');
            c.classList.add('untilt');
            c.style.removeProperty('--rx');
            c.style.removeProperty('--ry');
            setTimeout(() => c.classList.remove('untilt'), 450);
        }
        function init() {
            document.addEventListener('pointermove', e => {
                if (e.pointerType !== 'mouse' || !fine.matches) return;
                const card = motionOn() && e.target.closest ? e.target.closest(SEL) : null;
                if (cur && cur !== card) reset(cur);
                cur = card;
                if (!card) return;
                const r = card.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
                card.style.setProperty('--rx', (-py * 6).toFixed(2) + 'deg');
                card.style.setProperty('--ry', (px * 8).toFixed(2) + 'deg');
                card.classList.add('tilting');
            }, { passive: true });
            root.addEventListener('mouseleave', () => { if (cur) { reset(cur); cur = null; } });
        }
        return { init };
    })();

    /* ================= Frise du parcours qui se dessine ================= */
    const Timeline = (function () {
        let tl = null, ticking = false;
        function update() {
            ticking = false;
            if (!tl) return;
            const items = $$('.tl-item', tl);
            if (!motionOn()) {
                tl.style.removeProperty('--tl');
                tl.classList.remove('drawing', 'tl-live');
                items.forEach(li => li.classList.remove('lit'));
                return;
            }
            tl.classList.add('tl-live');
            const r = tl.getBoundingClientRect();
            const p = Math.max(0, Math.min(1, (innerHeight * 0.72 - r.top) / Math.max(1, r.height)));
            tl.style.setProperty('--tl', p.toFixed(4));
            tl.classList.toggle('drawing', p > 0 && p < 1);
            const head = r.top + p * r.height;
            items.forEach(li => {
                const d = $('.tl-dot', li);
                if (!d || li.classList.contains('hidden')) return;
                const b = d.getBoundingClientRect();
                li.classList.toggle('lit', b.top + b.height / 2 <= head + 2);
            });
        }
        const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
        function init() {
            tl = $('.timeline');
            if (!tl) return;
            addEventListener('scroll', req, { passive: true });
            addEventListener('resize', req);
            document.addEventListener('motionchange', req);
            const f = $('#tl-filters');
            if (f) f.addEventListener('click', () => setTimeout(req, 30));
            update();
        }
        return { init };
    })();

    /* ================= Démarrage ================= */
    Boot.start();
    Palette.init();
    Live.init();
    Decode.init();
    Tilt.init();
    Timeline.init();

    return {
        status: () => Live.lines(),
        matrix: () => Matrix.start(),
        search: q => Palette.open(q || ''),
        boot: () => Boot.replay()
    };
})();
