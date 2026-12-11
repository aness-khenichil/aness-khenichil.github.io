/*
 * Lab E6 : carte interactive de l'infrastructure de mes deux projets E6
 * (salle de formation, puis plateforme d'examen sécurisée).
 * Machines, adresses, règles, résultats et captures viennent des dossiers de réalisation.
 * Les scénarios rejouent des tests réellement menés et documentés : rien n'est exécuté en direct.
 */
window.Lab = (function () {
    'use strict';

    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const root = document.documentElement;
    const NS = 'http://www.w3.org/2000/svg';
    const motionOn = () => !root.classList.contains('motion-off');
    const L = () => (root.dataset.lang === 'en' ? 'en' : 'fr');
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const fmt = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
    // Les deux langues sont écrites dans la page : la feuille de style n'affiche que la langue active
    const bi = v => {
        if (v == null) return '';
        if (typeof v !== 'object') return fmt(v);
        return v.fr === v.en ? fmt(v.fr) : `<span data-l="fr">${fmt(v.fr)}</span><span class="l-sep"> / </span><span data-l="en">${fmt(v.en)}</span>`;
    };
    const biSvg = v => (typeof v !== 'object' ? esc(v) : `<tspan data-l="fr">${esc(v.fr)}</tspan><tspan class="l-sep"> / </tspan><tspan data-l="en">${esc(v.en)}</tspan>`);
    const tx = v => (typeof v === 'object' ? v[L()] : v);
    const sleep = ms => new Promise(r => setTimeout(r, ms));

    /* ================= Captures (preuves des dossiers) ================= */
    const P = {
        ipconfig: { p: 1, src: 'images/salle-formation/01-ipconfig-pc-eleve01.png', w: 832, h: 446, t: { fr: 'ipconfig /all sur PC-ELEVE01 : adresse 192.168.10.93, DNS 192.168.10.10, suffixe exam.local', en: 'ipconfig /all on PC-ELEVE01: address 192.168.10.93, DNS 192.168.10.10, exam.local suffix' } },
        refus: { p: 1, src: 'images/salle-formation/02-acces-refuse-eleve01.png', w: 810, h: 571, t: { fr: 'Session EXAM\\eleve01 : la création d’un fichier dans Cours est refusée', en: 'EXAM\\eleve01 session: creating a file in Cours is denied' } },
        prof: { p: 1, src: 'images/salle-formation/03-fichier-cree-prof01.png', w: 752, h: 557, t: { fr: 'Session EXAM\\prof01 : le fichier est créé dans Cours', en: 'EXAM\\prof01 session: the file is created in Cours' } },
        zabbix: { p: 1, src: 'images/salle-formation/04-zabbix-hotes.png', w: 1225, h: 552, t: { fr: 'Les 5 hôtes supervisés par Zabbix', en: 'The 5 hosts monitored by Zabbix' } },
        backup: { p: 1, src: 'images/salle-formation/05-taches-sauvegarde.png', w: 1241, h: 157, t: { fr: 'Les deux tâches de sauvegarde : 01:30 vers pbs-ecole, 02:00 vers backup-ssd (7 copies)', en: 'The two backup jobs: 01:30 to pbs-ecole, 02:00 to backup-ssd (7 copies)' } },
        panne: { p: 1, src: 'images/salle-formation/06-panne-dhcp-zabbix.png', w: 1040, h: 92, t: { fr: 'Panne DHCP simulée : détectée à 09:47:24, résolue à 09:51:24 (UTC), durée 4 min', en: 'Simulated DHCP outage: detected at 09:47:24, resolved at 09:51:24 (UTC), 4 min' } },
        telegram: { p: 1, src: 'images/salle-formation/07-alerte-telegram.jpg', w: 738, h: 1600, t: { fr: 'L’alerte et la résolution reçues sur téléphone par Telegram', en: 'The alert and the resolution received on a phone through Telegram' } },
        ufw: { p: 1, src: 'images/plateforme-examen/07-ufw.png', w: 540, h: 183, t: { fr: 'ufw status verbose : entrées refusées par défaut, chaque port limité à sa source', en: 'ufw status verbose: inbound denied by default, each port limited to its source' } },
        pfIf: { p: 2, src: 'images/plateforme-examen/01-interfaces-pfsense.png', w: 900, h: 412, t: { fr: 'Les trois interfaces de pfSense, une par zone', en: 'pfSense’s three interfaces, one per zone' } },
        dmzRules: { p: 2, src: 'images/plateforme-examen/02-regles-dmz.png', w: 896, h: 487, t: { fr: 'Les quatre règles de la DMZ, appliquées de haut en bas', en: 'The four DMZ rules, applied top to bottom' } },
        dmzPing: { p: 2, src: 'images/plateforme-examen/03-dmz-vers-lan-bloque.png', w: 860, h: 392, t: { fr: 'Depuis la DMZ, le contrôleur de domaine est injoignable : 2 paquets envoyés, 0 reçu', en: 'From the DMZ, the domain controller is unreachable: 2 packets sent, 0 received' } },
        nextcloud: { p: 2, src: 'images/plateforme-examen/04-nextcloud-https.png', w: 907, h: 683, t: { fr: 'Nextcloud, situé en DMZ, ouvert depuis le LAN en HTTPS', en: 'Nextcloud, in the DMZ, opened from the LAN over HTTPS' } },
        glpi: { p: 2, src: 'images/plateforme-examen/05-glpi-ticket-https.png', w: 911, h: 521, t: { fr: 'GLPI en HTTPS : ticket ouvert par prof01 avec son compte du domaine', en: 'GLPI over HTTPS: ticket opened by prof01 with a domain account' } },
        glpiOld: { p: 2, src: 'images/plateforme-examen/06-ancien-acces-glpi-refuse.png', w: 978, h: 748, t: { fr: 'L’ancien accès à GLPI, qui exposait ses fichiers internes, est bloqué', en: 'The old GLPI access, which exposed internal files, is blocked' } },
        mariadb: { p: 2, src: 'images/plateforme-examen/08-mariadb-local.png', w: 1014, h: 190, t: { fr: 'Après durcissement : MariaDB n’écoute plus qu’en local, Webmin et Adminer ont disparu', en: 'After hardening: MariaDB only listens locally, Webmin and Adminer are gone' } },
        tcpdump: { p: 2, src: 'images/plateforme-examen/09-tcpdump.png', w: 991, h: 641, t: { fr: 'tcpdump sur vmbr1 : poignée de main TCP puis GET / HTTP/1.1 lisible en clair', en: 'tcpdump on vmbr1: TCP handshake then GET / HTTP/1.1 readable in clear text' } },
        f2b: { p: 2, src: 'images/plateforme-examen/10-fail2ban.png', w: 821, h: 320, t: { fr: 'fail2ban-client status sshd : le bannissement de test est comptabilisé (Total banned : 1)', en: 'fail2ban-client status sshd: the test ban is counted (Total banned: 1)' } }
    };

    /* ================= Les deux étapes du lab ================= */
    const STAGES = {
        1: {
            title: { fr: 'Projet 1 · Salle de formation', en: 'Project 1 · Training room' },
            short: { fr: 'Projet 1', en: 'Project 1' },
            sub: { fr: 'Novembre 2026 · conception et déploiement de l’infrastructure', en: 'November 2026 · infrastructure design and deployment' },
            slug: 'salle-de-formation', pdf: 'documents/projets/dossier-salle-de-formation.pdf',
            pdfTitle: { fr: 'Dossier de réalisation · Salle de formation', en: 'Project report · Training room (French)' },
            stats: [
                ['5', { fr: 'machines virtuelles', en: 'virtual machines' }],
                ['2', { fr: 'zones réseau (WAN, LAN)', en: 'network zones (WAN, LAN)' }],
                ['5', { fr: 'hôtes supervisés par Zabbix', en: 'hosts monitored by Zabbix' }],
                ['8/8', { fr: 'tests de recette conformes', en: 'acceptance tests passed' }]
            ]
        },
        2: {
            title: { fr: 'Projet 2 · Plateforme d’examen sécurisée', en: 'Project 2 · Secured exam platform' },
            short: { fr: 'Projet 2', en: 'Project 2' },
            sub: { fr: 'Novembre – décembre 2026 · mise en conformité Annexe II.E', en: 'November – December 2026 · Annex II.E compliance' },
            slug: 'plateforme-examen', pdf: 'documents/projets/dossier-plateforme-examen.pdf',
            pdfTitle: { fr: 'Dossier de conformité · Plateforme d’examen', en: 'Compliance report · Exam platform (French)' },
            stats: [
                ['6', { fr: 'machines (5 VM et 1 conteneur)', en: 'machines (5 VMs, 1 container)' }],
                ['3', { fr: 'zones séparées par pfSense', en: 'zones separated by pfSense' }],
                ['13/15', { fr: 'exigences de l’Annexe II.E', en: 'Annex II.E requirements' }],
                ['5', { fr: 'incidents analysés et résolus', en: 'incidents analyzed and solved' }]
            ]
        }
    };

    /* ================= Machines ================= */
    const NODES = {
        internet: {
            stage: 1, zone: 'ext', sm: true, icon: 'fas fa-globe', name: 'Internet', sub: { fr: 'NAT pfSense', en: 'pfSense NAT' },
            meta: { fr: 'Accès sortant', en: 'Outbound access' },
            role: { fr: 'pfSense est le seul point de sortie vers Internet.', en: 'pfSense is the only way out to the Internet.' },
            facts: [
                { fr: 'Toutes les zones sortent par le NAT de pfSense', en: 'Every zone goes out through pfSense NAT' },
                { fr: 'Test de recette : `ping 8.8.8.8` depuis PC-ELEVE01, conforme', en: 'Acceptance test: `ping 8.8.8.8` from PC-ELEVE01, passed' },
                { p: 2, fr: 'La DMZ sort aussi vers Internet, pour les mises à jour (règle 4)', en: 'The DMZ also reaches the Internet, for updates (rule 4)' }
            ]
        },
        telegram: {
            stage: 1, zone: 'ext', sm: true, icon: 'fab fa-telegram', name: 'Telegram', sub: { fr: 'alertes', en: 'alerts' },
            title: { fr: 'Bot Telegram', en: 'Telegram bot' }, meta: { fr: 'Notifications sur téléphone', en: 'Phone notifications' },
            role: { fr: 'Reçoit les alertes de la supervision.', en: 'Receives the monitoring alerts.' },
            facts: [
                { fr: 'Chaque problème et chaque résolution détectés par Zabbix arrivent sur téléphone', en: 'Every problem and every resolution detected by Zabbix reaches the phone' },
                { fr: 'Panne DHCP simulée : alerte, puis résolution, reçues par Telegram', en: 'Simulated DHCP outage: alert, then resolution, received through Telegram' }
            ],
            proofs: ['telegram']
        },
        tailscale: {
            stage: 1, zone: 'ext', sm: true, icon: 'fas fa-user-shield', name: 'Tailscale', sub: '100.64.0.0/10',
            meta: { fr: 'VPN d’administration', en: 'Admin VPN' },
            role: { fr: 'Administration à distance de l’hyperviseur.', en: 'Remote administration of the hypervisor.' },
            facts: [
                { fr: 'L’hyperviseur Proxmox est administré à distance par Tailscale', en: 'The Proxmox hypervisor is managed remotely through Tailscale' },
                { p: 2, fr: 'Les adresses Tailscale (100.64.0.0/10) sont en liste blanche de Fail2Ban', en: 'Tailscale addresses (100.64.0.0/10) are whitelisted in Fail2Ban' }
            ]
        },
        proxmox: {
            stage: 1, zone: 'wan', icon: 'fas fa-server', name: 'Proxmox VE 9', sub: '192.168.1.78',
            meta: { fr: 'Hôte · Dell Latitude 5520 · 32 Go', en: 'Host · Dell Latitude 5520 · 32 GB' },
            role: { fr: 'L’hyperviseur qui héberge tout le lab.', en: 'The hypervisor that runs the whole lab.' },
            facts: [
                { fr: 'Héberge les machines virtuelles VM 100 à VM 104', en: 'Hosts virtual machines VM 100 to VM 104' },
                { p: 2, fr: 'Et le conteneur LXC Nextcloud (CT 105)', en: 'And the Nextcloud LXC container (CT 105)' },
                { fr: 'Ponts virtuels : vmbr0 pour le WAN, vmbr1 pour le LAN', en: 'Virtual bridges: vmbr0 for the WAN, vmbr1 for the LAN' },
                { p: 2, fr: 'Et vmbr2 pour la DMZ', en: 'And vmbr2 for the DMZ' },
                { fr: 'Supervisé par l’agent Zabbix ; sauvegardes chaque nuit à 01:30 et 02:00', en: 'Monitored by the Zabbix agent; backups every night at 01:30 and 02:00' },
                { p: 2, fr: 'Fail2Ban : 3 échecs en 10 minutes, en SSH ou sur l’interface web, entraînent un bannissement d’une heure', en: 'Fail2Ban: 3 failures within 10 minutes, over SSH or on the web interface, trigger a one-hour ban' },
                { p: 2, fr: 'Snapshot avant chaque modification risquée (`avant-dmz`, `avant-https`)', en: 'Snapshot before every risky change (`avant-dmz`, `avant-https`)' },
                { fr: 'Incident réel : disque système plein à 88 %, nettoyage puis SSD dédié aux sauvegardes, retour à 36 %', en: 'Real incident: system disk 88% full, cleanup then a dedicated backup SSD, back to 36%' }
            ],
            proofs: ['f2b']
        },
        ssd: {
            stage: 1, zone: 'wan', icon: 'fas fa-hard-drive', name: 'backup-ssd', sub: { fr: 'SSD 512 Go', en: 'SSD 512 GB' },
            meta: { fr: 'Stockage Proxmox dédié', en: 'Dedicated Proxmox storage' },
            role: { fr: 'Les sauvegardes locales, séparées du disque système.', en: 'Local backups, kept apart from the system disk.' },
            facts: [
                { fr: 'SSD de 512 Go dédié, séparé du disque système de l’hyperviseur', en: 'Dedicated 512 GB SSD, separate from the hypervisor’s system disk' },
                { fr: 'Chaque nuit à 02:00 : vzdump en mode snapshot (sans arrêt), compression zstd', en: 'Every night at 02:00: vzdump in snapshot mode (no downtime), zstd compression' },
                { fr: 'Rétention : 7 sauvegardes par machine (`keep-last=7`)', en: 'Retention: 7 backups per machine (`keep-last=7`)' },
                { fr: 'Restauration testée : VM 102 restaurée dans une VM de test 902, puis supprimée', en: 'Restore tested: VM 102 restored into test VM 902, then deleted' }
            ],
            proofs: ['backup']
        },
        pbs: {
            stage: 1, zone: 'wan', icon: 'fas fa-box-archive', name: { fr: 'PBS école', en: 'School PBS' }, sub: 'pbs-ecole',
            title: 'Proxmox Backup Server', meta: { fr: 'Serveur de sauvegarde de l’école', en: 'The school’s backup server' },
            role: { fr: 'Une seconde copie, hors de l’hyperviseur.', en: 'A second copy, outside the hypervisor.' },
            facts: [
                { fr: 'Copie de toutes les machines chaque nuit à 01:30', en: 'Copy of every machine every night at 01:30' },
                { fr: 'Protège aussi d’un vol ou d’une panne du portable qui héberge le lab', en: 'Also protects against theft or failure of the laptop running the lab' },
                { fr: 'Reste à faire : tester une restauration depuis cette copie', en: 'Still to do: test a restore from this copy' }
            ],
            proofs: ['backup']
        },
        pfsense: {
            stage: 1, zone: 'fw', icon: 'fas fa-shield-halved', name: 'pfSense', sub: '192.168.10.254',
            meta: { fr: 'VM 100 · pare-feu et routeur', en: 'VM 100 · firewall and router' },
            role: { fr: 'Le seul point de passage entre les zones.', en: 'The only way between the zones.' },
            facts: [
                { fr: 'WAN 192.168.1.16 · LAN 192.168.10.254 (passerelle)', en: 'WAN 192.168.1.16 · LAN 192.168.10.254 (gateway)' },
                { p: 2, fr: 'DMZ 192.168.20.254 : passerelle et DNS de la DMZ', en: 'DMZ 192.168.20.254: gateway and DNS for the DMZ' },
                { fr: 'Routage, NAT et serveur NTP du lab', en: 'Routing, NAT and the lab’s NTP server' },
                { p: 2, fr: '4 règles pour la DMZ : DNS autorisé, LAN bloqué, pfSense bloqué, Internet autorisé', en: '4 DMZ rules: DNS allowed, LAN blocked, pfSense blocked, Internet allowed' },
                { p: 2, fr: 'Interface d’administration passée en HTTPS (System > Advanced)', en: 'Admin interface switched to HTTPS (System > Advanced)' },
                { fr: 'Supervisé par Zabbix en SNMP', en: 'Monitored by Zabbix over SNMP' },
                { fr: 'Incident réel : horloge du contrôleur de domaine décalée d’une heure, corrigée par la synchronisation NTP sur pfSense', en: 'Real incident: domain controller clock one hour off, fixed by syncing NTP with pfSense' }
            ],
            proofs: ['pfIf', 'dmzRules']
        },
        dc: {
            stage: 1, zone: 'lan', icon: 'fab fa-windows', name: 'Windows Server', sub: '192.168.10.10',
            title: 'Windows Server 2022', meta: { fr: 'VM 101 · contrôleur de domaine', en: 'VM 101 · domain controller' },
            role: { fr: 'AD DS, DNS, DHCP et partages du domaine `exam.local`.', en: 'AD DS, DNS, DHCP and shares for the `exam.local` domain.' },
            facts: [
                { fr: 'OU Salle-Formation > Eleves et Professeurs ; groupes GG_Eleves et GG_Professeurs', en: 'Salle-Formation OU > Eleves and Professeurs; GG_Eleves and GG_Professeurs groups' },
                { fr: 'Zone DNS inversée `10.168.192.in-addr.arpa`', en: 'Reverse DNS zone `10.168.192.in-addr.arpa`' },
                { fr: 'Étendue DHCP Reseau_Exam : .92 à .103, passerelle .254, DNS .10, bail de 8 jours', en: 'Reseau_Exam DHCP scope: .92 to .103, gateway .254, DNS .10, 8-day lease' },
                { fr: 'Partage Cours : lecture pour les élèves, modification pour les professeurs ; partage Professeurs réservé aux professeurs', en: 'Cours share: read for students, modify for teachers; Professeurs share for teachers only' },
                { p: 2, fr: 'Annuaire utilisé par GLPI pour authentifier les utilisateurs (LDAP)', en: 'Directory used by GLPI to authenticate users (LDAP)' },
                { fr: 'Incident réel : DHCP non autorisé (erreur 20070), autorisé avec le compte Administrateur', en: 'Real incident: DHCP not authorized (error 20070), authorized with the Administrator account' }
            ],
            proofs: ['refus', 'prof']
        },
        debian: {
            stage: 1, zone: 'lan', icon: 'fab fa-linux', name: 'Debian 12', sub: '192.168.10.20',
            meta: { fr: 'VM 102 · serveur applicatif', en: 'VM 102 · application server' },
            role: { fr: 'Intranet, GLPI et base MariaDB, derrière le pare-feu UFW.', en: 'Intranet, GLPI and MariaDB, behind the UFW firewall.' },
            facts: [
                { fr: 'Intranet Apache en HTTPS (intranet.exam.local), redirection automatique depuis le HTTP', en: 'Apache intranet over HTTPS (intranet.exam.local), automatic redirection from HTTP' },
                { fr: 'Pare-feu UFW appliqué par le script `parfeu.sh` : tout refuser en entrée', en: 'UFW firewall applied by the `parfeu.sh` script: deny all inbound' },
                { fr: 'Ports ouverts : 80, 443 et 22 pour le LAN, 10050 pour le serveur Zabbix seul', en: 'Open ports: 80, 443 and 22 for the LAN, 10050 for the Zabbix server only' },
                { p: 2, fr: 'GLPI 10.0.16 et MariaDB 10.11, authentification par l’Active Directory (LDAP)', en: 'GLPI 10.0.16 and MariaDB 10.11, authentication against Active Directory (LDAP)' },
                { p: 2, fr: 'Version d’Apache masquée (`ServerTokens Prod`), cookie GLPI protégé (`httponly`)', en: 'Apache version hidden (`ServerTokens Prod`), GLPI cookie protected (`httponly`)' }
            ],
            proofs: ['ufw', 'glpi', 'glpiOld', 'tcpdump']
        },
        zabbix: {
            stage: 1, zone: 'lan', icon: 'fas fa-chart-line', name: 'Zabbix 7.0', sub: '192.168.10.30',
            meta: { fr: 'VM 103 · supervision', en: 'VM 103 · monitoring' },
            role: { fr: 'Surveille tout le lab et prévient sur téléphone.', en: 'Watches the whole lab and alerts the phone.' },
            facts: [
                { fr: '5 hôtes : pfSense en SNMP ; Windows Server, Debian, Zabbix et Proxmox par l’agent', en: '5 hosts: pfSense over SNMP; Windows Server, Debian, Zabbix and Proxmox through the agent' },
                { fr: 'Scénario web : vérifie chaque minute que l’intranet répond avec le bon contenu', en: 'Web scenario: checks every minute that the intranet answers with the right content' },
                { fr: 'Chaque problème et chaque résolution envoyés par un bot Telegram', en: 'Every problem and every resolution sent by a Telegram bot' },
                { p: 2, fr: 'Base de données PostgreSQL', en: 'PostgreSQL database' }
            ],
            proofs: ['zabbix', 'panne', 'telegram']
        },
        pc: {
            stage: 1, zone: 'lan', icon: 'fas fa-desktop', name: 'PC-ELEVE01', sub: 'DHCP .92 → .103',
            meta: { fr: 'VM 104 · Windows 10 Pro', en: 'VM 104 · Windows 10 Pro' },
            role: { fr: 'Le poste client de la salle.', en: 'The room’s client workstation.' },
            facts: [
                { fr: 'Configuration reçue par DHCP : 192.168.10.93 lors de la recette', en: 'Configuration received by DHCP: 192.168.10.93 during acceptance testing' },
                { fr: 'Joint au domaine `exam.local` ; comptes de test eleve01 et prof01', en: 'Joined to the `exam.local` domain; test accounts eleve01 and prof01' },
                { fr: 'Les 8 tests de la recette ont été menés depuis ce poste, tous conformes', en: 'All 8 acceptance tests were run from this workstation, all passed' }
            ],
            proofs: ['ipconfig', 'refus', 'prof']
        },
        nextcloud: {
            stage: 2, zone: 'dmz', icon: 'fas fa-cloud', name: 'Nextcloud', sub: '192.168.20.40',
            meta: { fr: 'Conteneur LXC · CT 105', en: 'LXC container · CT 105' },
            role: { fr: 'Le travail collaboratif, isolé en DMZ.', en: 'Collaboration, isolated in the DMZ.' },
            facts: [
                { fr: 'Modèle TurnKey 19 (Debian 13), publié en HTTPS : nextcloud.exam.local', en: 'TurnKey 19 template (Debian 13), published over HTTPS: nextcloud.exam.local' },
                { fr: 'Joignable depuis le LAN, mais ne peut jamais ouvrir de connexion vers le LAN', en: 'Reachable from the LAN, but can never open a connection to the LAN' },
                { fr: 'Webmin (12321) et Adminer (12322) désactivés : seuls 22, 80 et 443 restent exposés', en: 'Webmin (12321) and Adminer (12322) disabled: only 22, 80 and 443 remain exposed' },
                { fr: 'MariaDB limitée à 127.0.0.1 par une surcharge systemd', en: 'MariaDB bound to 127.0.0.1 through a systemd override' },
                { fr: 'Incident : installation interrompue, réponses fournies à l’avance dans `/etc/inithooks.conf`', en: 'Incident: interrupted install, answers supplied in advance in `/etc/inithooks.conf`' }
            ],
            proofs: ['nextcloud', 'dmzPing', 'mariadb']
        }
    };

    const ZONES = {
        wan: { stage: 1, name: { fr: 'WAN · réseau de l’école', en: 'WAN · school network' }, net: '192.168.1.0/24' },
        lan: { stage: 1, name: 'LAN', net: '192.168.10.0/24' },
        dmz: { stage: 2, name: 'DMZ', net: '192.168.20.0/24' }
    };
    const BUSES = { wan: { stage: 1, label: 'vmbr0' }, lan: { stage: 1, label: 'vmbr1' }, dmz: { stage: 2, label: 'vmbr2' } };
    // Câblage logique : chaque machine est reliée au pont virtuel de sa zone, pfSense aux trois
    const EDGES = [
        ['telegram', 'internet'], ['tailscale', 'internet'], ['internet', 'wan'], ['proxmox', 'wan'], ['pbs', 'wan'],
        ['ssd', 'proxmox'], ['@f2b', 'wan'], ['pfsense', 'wan'], ['pfsense', 'lan'], ['pfsense', 'dmz'],
        ['dc', 'lan'], ['debian', 'lan'], ['zabbix', 'lan'], ['pc', 'lan'], ['nextcloud', 'dmz']
    ];
    const stageOf = id => (NODES[id] ? NODES[id].stage : BUSES[id] ? BUSES[id].stage : id === '@f2b' ? 2 : 1);
    const ADJ = {};
    EDGES.forEach(([a, b]) => { (ADJ[a] = ADJ[a] || []).push(b); (ADJ[b] = ADJ[b] || []).push(a); });

    // Deux dispositions : large (ordinateur) et étroite (téléphone). Coordonnées dans le viewBox.
    const LAYOUTS = {
        wide: {
            w: 800, h: 560, nw: 140, nh: 50, sw: 124, sh: 44,
            nodes: {
                telegram: [190, 44], internet: [400, 44], tailscale: [610, 44],
                proxmox: [124, 196], ssd: [290, 196], pbs: [676, 196], '@f2b': [520, 196],
                pfsense: [400, 292],
                dc: [84, 468], debian: [229, 468], zabbix: [374, 468], pc: [519, 468], nextcloud: [704, 468]
            },
            buses: { wan: [52, 140, 748, 140], lan: [30, 392, 584, 392], dmz: [632, 392, 776, 392] },
            zones: { wan: [8, 92, 784, 146], lan: [8, 338, 596, 206], dmz: [616, 338, 176, 206] },
            host: [4, 250, 792, 304],
            hostLabel: [786, 268, 'end'],
            over: { 'pfsense>dmz': [[400, 292], [704, 292], [704, 392]] }
        },
        narrow: {
            w: 400, h: 980, nw: 160, nh: 58, sw: 128, sh: 50, breakLabels: true, shortHost: true,
            nodes: {
                telegram: [66, 44], internet: [200, 44], tailscale: [334, 44],
                proxmox: [104, 172], pbs: [296, 172], ssd: [104, 266], '@f2b': [296, 266],
                pfsense: [200, 392],
                dc: [104, 522], debian: [296, 522], zabbix: [104, 628], pc: [296, 628], nextcloud: [200, 880]
            },
            buses: { wan: [200, 116, 200, 304], lan: [200, 470, 200, 690], dmz: [24, 808, 386, 808] },
            zones: { wan: [6, 92, 388, 226], lan: [6, 436, 374, 270], dmz: [6, 770, 388, 196] },
            host: [2, 330, 396, 646],
            hostLabel: [14, 349, 'start'],
            over: { 'pfsense>dmz': [[200, 392], [386, 392], [386, 808]] }
        }
    };
    const HOST_LABEL = { fr: 'Proxmox VE 9 · machines virtuelles', en: 'Proxmox VE 9 · virtual machines' };
    const HOST_SHORT = 'Proxmox VE 9 · VM';

    /* ================= Scénarios : tests réellement menés ================= */
    const SCEN = [
        {
            id: 'eleve', stage: 1, icon: 'fa-user-graduate',
            short: { fr: 'Connexion d’un élève', en: 'Student sign-in' },
            title: { fr: 'Arrivée d’un élève : DHCP, domaine et droits', en: 'A student arrives: DHCP, domain and permissions' },
            desc: { fr: 'Trois tests de la recette, menés depuis PC-ELEVE01 avec les comptes du domaine.', en: 'Three acceptance tests, run from PC-ELEVE01 with domain accounts.' },
            steps: [
                { a: 'pc', b: 'dc', k: 'data', tag: 'DHCP', reset: ['pc'], log: { fr: 'PC-ELEVE01 démarre et demande une adresse au serveur DHCP', en: 'PC-ELEVE01 boots and asks the DHCP server for an address' } },
                { a: 'dc', b: 'pc', k: 'ok', tag: 'DHCP', sub: ['pc', '192.168.10.93'], log: { fr: 'Bail reçu : 192.168.10.93, passerelle .254, DNS 192.168.10.10, suffixe exam.local', en: 'Lease received: 192.168.10.93, gateway .254, DNS 192.168.10.10, exam.local suffix' } },
                { a: 'pc', b: 'dc', k: 'ok', tag: 'AD', log: { fr: 'Connexion avec EXAM\\eleve01 : session du domaine ouverte', en: 'Sign-in as EXAM\\eleve01: domain session opened' } },
                { a: 'pc', b: 'dc', k: 'block', tag: 'SMB', log: { fr: 'eleve01 crée un fichier dans \\\\192.168.10.10\\Cours : accès refusé, GG_Eleves est en lecture seule', en: 'eleve01 creates a file in \\\\192.168.10.10\\Cours: access denied, GG_Eleves is read-only' } },
                { a: 'pc', b: 'dc', k: 'ok', tag: 'SMB', log: { fr: 'prof01 crée le même fichier : fichier créé, GG_Professeurs a le droit de modification', en: 'prof01 creates the same file: file created, GG_Professeurs can modify' } }
            ],
            result: { fr: 'Conforme : les droits sont donnés aux groupes, jamais aux personnes.', en: 'Passed: permissions are granted to groups, never to individuals.' },
            proofs: ['ipconfig', 'refus', 'prof']
        },
        {
            id: 'dhcp', stage: 1, icon: 'fa-triangle-exclamation',
            short: { fr: 'Panne DHCP + alerte', en: 'DHCP outage + alert' },
            title: { fr: 'Panne DHCP simulée', en: 'Simulated DHCP outage' },
            desc: { fr: 'Arrêt volontaire du service DHCP pour vérifier toute la chaîne d’alerte.', en: 'The DHCP service is stopped on purpose to check the whole alert chain.' },
            steps: [
                { node: ['dc', 'alert'], k: 'alert', log: { fr: 'Arrêt volontaire du service DHCPServer sur le Windows Server', en: 'The DHCPServer service is stopped on purpose on Windows Server' } },
                { a: 'dc', b: 'zabbix', k: 'alert', tag: 'agent', log: { fr: '09:47:24 UTC · Zabbix lève le problème « DHCPServer is not running »', en: '09:47:24 UTC · Zabbix raises the problem “DHCPServer is not running”' } },
                { a: 'zabbix', b: 'telegram', k: 'alert', tag: 'Telegram', log: { fr: 'Le bot Telegram envoie l’alerte sur téléphone', en: 'The Telegram bot sends the alert to the phone' } },
                { node: ['dc', 'ok'], k: 'ok', log: { fr: 'Le service DHCP est relancé', en: 'The DHCP service is restarted' } },
                { a: 'dc', b: 'zabbix', k: 'ok', tag: 'agent', log: { fr: '09:51:24 UTC · le problème passe en RESOLVED', en: '09:51:24 UTC · the problem switches to RESOLVED' } },
                { a: 'zabbix', b: 'telegram', k: 'ok', tag: 'Telegram', log: { fr: 'Résolution reçue sur Telegram : incident clos en 4 minutes', en: 'Resolution received on Telegram: incident closed in 4 minutes' } }
            ],
            result: { fr: 'Conforme : détection, alerte et résolution en 4 minutes.', en: 'Passed: detection, alert and resolution in 4 minutes.' },
            proofs: ['panne', 'telegram', 'zabbix']
        },
        {
            id: 'ufw', stage: 1, icon: 'fa-filter',
            short: { fr: 'Pare-feu UFW', en: 'UFW firewall' },
            title: { fr: 'Pare-feu de la Debian (UFW)', en: 'Debian firewall (UFW)' },
            desc: { fr: 'Chaque port n’est ouvert qu’à la source qui en a besoin.', en: 'Each port is only open to the source that needs it.' },
            steps: [
                { a: 'pc', b: 'debian', k: 'ok', tag: '443', log: { fr: 'PC-ELEVE01 → https://intranet.exam.local : la page de l’intranet s’affiche', en: 'PC-ELEVE01 → https://intranet.exam.local: the intranet page loads' } },
                { a: 'pc', b: 'debian', k: 'block', tag: '10050', log: { fr: 'PC-ELEVE01 → port 10050 de la Debian : refusé par le pare-feu', en: 'PC-ELEVE01 → Debian port 10050: refused by the firewall' } },
                { a: 'zabbix', b: 'debian', k: 'ok', tag: '10050', log: { fr: 'Serveur Zabbix 192.168.10.30 → port 10050 : autorisé, c’est la seule source permise', en: 'Zabbix server 192.168.10.30 → port 10050: allowed, it is the only permitted source' } },
                { node: ['debian', 'ok'], k: 'ok', log: { fr: 'Politique : tout refuser en entrée ; 80, 443 et 22 pour le LAN ; journalisation active', en: 'Policy: deny all inbound; 80, 443 and 22 for the LAN; logging on' } }
            ],
            result: { fr: 'Conforme : règles appliquées par le script /usr/local/bin/parfeu.sh.', en: 'Passed: rules applied by the /usr/local/bin/parfeu.sh script.' },
            proofs: ['ufw']
        },
        {
            id: 'backup', stage: 1, icon: 'fa-clock-rotate-left',
            short: { fr: 'Sauvegardes', en: 'Backups' },
            title: { fr: 'Les sauvegardes de la nuit', en: 'Nightly backups' },
            desc: { fr: 'Deux copies de toutes les machines, dont une hors de l’hyperviseur.', en: 'Two copies of every machine, one of them outside the hypervisor.' },
            steps: [
                { a: 'proxmox', b: 'pbs', k: 'data', tag: '01:30', log: { fr: '01:30 · copie de toutes les machines vers le Proxmox Backup Server de l’école', en: '01:30 · every machine copied to the school’s Proxmox Backup Server' } },
                { a: 'proxmox', b: 'ssd', k: 'data', tag: '02:00', glow: ['pfsense', 'dc', 'debian', 'zabbix', 'pc', 'nextcloud'], log: { fr: '02:00 · vzdump en mode snapshot, sans arrêt des machines, compression zstd', en: '02:00 · vzdump in snapshot mode, no machine downtime, zstd compression' } },
                { node: ['ssd', 'ok'], k: 'ok', log: { fr: 'Rétention : 7 sauvegardes conservées par machine', en: 'Retention: 7 backups kept per machine' } },
                { a: 'ssd', b: 'proxmox', k: 'ok', tag: 'restore', log: { fr: 'Restauration testée : VM 102 restaurée dans une VM de test 902, puis supprimée', en: 'Restore tested: VM 102 restored into test VM 902, then deleted' } }
            ],
            result: { fr: 'Conforme : sauvegarde quotidienne, restauration vérifiée.', en: 'Passed: daily backup, restore verified.' },
            limit: { fr: 'Reste à faire : tester une restauration depuis la copie de pbs-ecole.', en: 'Still to do: test a restore from the pbs-ecole copy.' },
            proofs: ['backup']
        },
        {
            id: 'dmz', stage: 2, icon: 'fa-shield-halved',
            short: { fr: 'Isolement de la DMZ', en: 'DMZ isolation' },
            title: { fr: 'Isolement de la DMZ', en: 'DMZ isolation' },
            desc: { fr: 'Nextcloud, le service le plus exposé, ne doit jamais pouvoir joindre le LAN.', en: 'Nextcloud, the most exposed service, must never be able to reach the LAN.' },
            steps: [
                { a: 'nextcloud', b: 'dc', block: 'pfsense', k: 'block', tag: 'ping', log: { fr: 'Nextcloud → ping 192.168.10.10 : bloqué par la règle 2 (DMZ vers LAN), 2 paquets envoyés, 0 reçu', en: 'Nextcloud → ping 192.168.10.10: blocked by rule 2 (DMZ to LAN), 2 packets sent, 0 received' } },
                { a: 'nextcloud', b: 'internet', k: 'ok', tag: 'ping', log: { fr: 'Nextcloud → ping 8.8.8.8 : autorisé par la règle 4 (Internet, pour les mises à jour)', en: 'Nextcloud → ping 8.8.8.8: allowed by rule 4 (Internet, for updates)' } },
                { a: 'pc', b: 'nextcloud', k: 'ok', tag: 'HTTPS', log: { fr: 'PC-ELEVE01 → https://nextcloud.exam.local : la page s’ouvre depuis le LAN', en: 'PC-ELEVE01 → https://nextcloud.exam.local: the page opens from the LAN' } }
            ],
            result: { fr: 'Conforme : une compromission de Nextcloud ne donne pas accès au contrôleur de domaine.', en: 'Passed: a compromised Nextcloud gives no access to the domain controller.' },
            proofs: ['dmzRules', 'dmzPing', 'nextcloud']
        },
        {
            id: 'f2b', stage: 2, icon: 'fa-user-lock',
            short: { fr: 'Fail2Ban', en: 'Fail2Ban' },
            title: { fr: 'Détection d’intrusion avec Fail2Ban', en: 'Intrusion detection with Fail2Ban' },
            desc: { fr: 'L’hyperviseur, seule machine joignable depuis l’extérieur du LAN, bannit les adresses qui insistent.', en: 'The hypervisor, the only machine reachable from outside the LAN, bans addresses that keep failing.' },
            steps: [
                { a: 'tailscale', b: 'proxmox', k: 'ok', tag: 'Tailscale', log: { fr: 'Administration par Tailscale : les adresses 100.64.0.0/10 sont en liste blanche', en: 'Administration through Tailscale: 100.64.0.0/10 addresses are whitelisted' } },
                { node: ['proxmox', 'ok'], k: 'data', log: { fr: 'Règle : 3 échecs en 10 minutes, en SSH ou sur l’interface web, entraînent un bannissement d’une heure', en: 'Rule: 3 failures within 10 minutes, over SSH or on the web interface, trigger a one-hour ban' } },
                { a: '@f2b', b: 'proxmox', k: 'block', tag: 'SSH', ghost: true, log: { fr: 'Test : l’adresse de test 203.0.113.50 est bannie', en: 'Test: the test address 203.0.113.50 is banned' } },
                { node: ['proxmox', 'ok'], k: 'ok', log: { fr: '`fail2ban-client status sshd` : Total banned : 1, la protection est active', en: '`fail2ban-client status sshd`: Total banned: 1, protection is active' } }
            ],
            result: { fr: 'Conforme : la détection et la prévention d’intrusion fonctionnent.', en: 'Passed: intrusion detection and prevention work.' },
            proofs: ['f2b']
        },
        {
            id: 'https', stage: 2, icon: 'fa-magnifying-glass',
            short: { fr: 'Du HTTP au HTTPS', en: 'HTTP to HTTPS' },
            title: { fr: 'Analyse de trafic : du HTTP au HTTPS', en: 'Traffic analysis: from HTTP to HTTPS' },
            desc: { fr: 'Une capture tcpdump a montré ce qui circulait en clair sur le LAN.', en: 'A tcpdump capture showed what travelled in clear text on the LAN.' },
            steps: [
                { a: 'zabbix', b: 'debian', k: 'data', tag: 'SYN', log: { fr: 'Capture tcpdump sur le pont vmbr1 : poignée de main TCP (SYN, SYN-ACK, ACK)', en: 'tcpdump capture on the vmbr1 bridge: TCP handshake (SYN, SYN-ACK, ACK)' } },
                { a: 'zabbix', b: 'debian', k: 'alert', tag: 'HTTP', log: { fr: 'GET / HTTP/1.1 du scénario web Zabbix, lisible en clair, avec la version d’Apache dans la réponse', en: 'GET / HTTP/1.1 from the Zabbix web scenario, readable in clear text, with the Apache version in the response' } },
                { node: ['debian', 'ok'], k: 'ok', log: { fr: 'Correction : HTTPS sur l’intranet, GLPI, Nextcloud et pfSense, redirection automatique depuis le HTTP', en: 'Fix: HTTPS on the intranet, GLPI, Nextcloud and pfSense, automatic redirection from HTTP' } },
                { a: 'pc', b: 'debian', k: 'ok', tag: 'HTTPS', log: { fr: 'Le trafic web est chiffré et la version d’Apache masquée (`ServerTokens Prod`)', en: 'Web traffic is encrypted and the Apache version hidden (`ServerTokens Prod`)' } }
            ],
            result: { fr: 'Conforme : les quatre interfaces web passent en HTTPS.', en: 'Passed: all four web interfaces use HTTPS.' },
            limit: { fr: 'Limite : certificats autosignés ; une autorité de certification interne (AD CS) est prévue.', en: 'Limit: self-signed certificates; an internal certificate authority (AD CS) is planned.' },
            proofs: ['tcpdump']
        },
        {
            id: 'glpi', stage: 2, icon: 'fa-ticket',
            short: { fr: 'Ticket GLPI + AD', en: 'GLPI ticket + AD' },
            title: { fr: 'Un ticket GLPI avec un compte du domaine', en: 'A GLPI ticket with a domain account' },
            desc: { fr: 'GLPI s’appuie sur l’Active Directory pour authentifier les utilisateurs.', en: 'GLPI relies on Active Directory to authenticate users.' },
            steps: [
                { a: 'pc', b: 'debian', k: 'data', tag: 'HTTPS', log: { fr: 'prof01 ouvre https://glpi.exam.local avec son identifiant du domaine', en: 'prof01 opens https://glpi.exam.local with a domain username' } },
                { a: 'debian', b: 'dc', k: 'data', tag: 'LDAP', log: { fr: 'GLPI vérifie le compte auprès de l’Active Directory (LDAP, port 389)', en: 'GLPI checks the account against Active Directory (LDAP, port 389)' } },
                { a: 'dc', b: 'debian', k: 'ok', tag: 'LDAP', log: { fr: 'Compte reconnu : prof01 est connecté à GLPI', en: 'Account recognized: prof01 is signed in to GLPI' } },
                { a: 'pc', b: 'debian', k: 'ok', tag: 'HTTPS', log: { fr: 'Ticket créé : « Imprimante en panne en salle 1 »', en: 'Ticket created: “Imprimante en panne en salle 1” (printer down in room 1)' } },
                { a: 'pc', b: 'debian', k: 'block', tag: 'HTTP', log: { fr: 'L’ancien accès http://192.168.10.20/glpi renvoie « Forbidden » : les fichiers internes ne sont plus exposés', en: 'The old http://192.168.10.20/glpi access returns “Forbidden”: internal files are no longer exposed' } }
            ],
            result: { fr: 'Conforme : la gestion des incidents est authentifiée par l’annuaire.', en: 'Passed: incident management is authenticated by the directory.' },
            limit: { fr: 'Limites connues : liaison LDAP en clair (389) avec le compte Administrateur ; prévu : LDAPS (636) et un compte de service en lecture seule.', en: 'Known limits: clear-text LDAP binding (389) with the Administrator account; planned: LDAPS (636) and a read-only service account.' },
            proofs: ['glpi', 'glpiOld']
        }
    ];

    // Flux réellement configurés, rejoués en fond pour animer la carte
    const AMBIENT = [
        ['zabbix', 'debian'], ['zabbix', 'dc'], ['zabbix', 'proxmox'], ['zabbix', 'pfsense'],
        ['dc', 'pfsense'], ['pc', 'dc'], ['pc', 'debian'], ['zabbix', 'debian'],
        ['nextcloud', 'pfsense', 2], ['pc', 'nextcloud', 2]
    ];

    const T = {
        overview: { fr: 'Vue d’ensemble', en: 'Overview' },
        hint: { fr: 'Cliquez sur une machine pour voir sa configuration et ses preuves, ou rejouez un test.', en: 'Click a machine to see its configuration and evidence, or replay a test.' },
        scens: { fr: 'Scénarios à rejouer', en: 'Scenarios to replay' },
        related: { fr: 'Scénarios liés', en: 'Related scenarios' },
        proofs: { fr: 'Preuves', en: 'Evidence' },
        scenario: { fr: 'Scénario', en: 'Scenario' },
        replay: { fr: 'Rejouer', en: 'Replay' },
        stop: { fr: 'Arrêter', en: 'Stop' },
        sheet: { fr: 'Fiche du projet', en: 'Project details' },
        pdf: { fr: 'Dossier (PDF)', en: 'Report (PDF)' },
        future: { fr: 'Cette machine arrive avec le projet 2 (DMZ).', en: 'This machine comes with project 2 (DMZ).' },
        seeP2: { fr: 'Voir le projet 2', en: 'Show project 2' },
        idle: { fr: 'En fond : flux réels du lab (supervision, DNS, NTP, web). Lancez un scénario pour rejouer un test.', en: 'In the background: the lab’s real flows (monitoring, DNS, NTP, web). Start a scenario to replay a test.' },
        step: { fr: 'Étape', en: 'Step' },
        done: { fr: 'Test rejoué', en: 'Test replayed' },
        toResult: { fr: 'Voir le résultat', en: 'See the result' },
        ghostSub: { fr: 'adresse de test', en: 'test address' }
    };

    /* ================= État ================= */
    const S = { stage: 2, layout: 'wide', sel: null, scen: null, gen: 0, playing: false, visible: false, subs: {} };
    let stageEl, panel, hud, ambTimer = 0;

    /* ================= Géométrie ================= */
    const lay = () => LAYOUTS[S.layout];
    const pos = id => lay().nodes[id];
    function stub(dev, bus) {
        const o = lay().over && lay().over[dev + '>' + bus];
        if (o) return o;
        const [x, y] = pos(dev), [x1, y1, x2, y2] = lay().buses[bus];
        const clamp = (v, a, b) => Math.max(Math.min(a, b), Math.min(Math.max(a, b), v));
        return y1 === y2 ? [[x, y], [clamp(x, x1, x2), y1]] : [[x, y], [x1, clamp(y, y1, y2)]];
    }
    function seg(a, b) {
        if (b in BUSES) return stub(a, b);
        if (a in BUSES) return stub(b, a).slice().reverse();
        return [pos(a), pos(b)];
    }
    function route(a, b) {
        const prev = { [a]: null }, q = [a];
        while (q.length) {
            const n = q.shift();
            if (n === b) break;
            (ADJ[n] || []).forEach(m => { if (!(m in prev)) { prev[m] = n; q.push(m); } });
        }
        if (!(b in prev)) return null;
        const r = [];
        for (let n = b; n != null; n = prev[n]) r.unshift(n);
        return r;
    }
    function points(r) {
        const pts = [];
        for (let i = 0; i < r.length - 1; i++) {
            seg(r[i], r[i + 1]).forEach(p => {
                const l = pts[pts.length - 1];
                if (!l || l[0] !== p[0] || l[1] !== p[1]) pts.push(p);
            });
        }
        return pts;
    }
    const toD = pts => 'M' + pts.map(p => p[0] + ' ' + p[1]).join('L');
    // Demi-taille d'une machine dans la direction d'un segment (le paquet part du bord de la carte)
    function half(id, p, q) {
        const l = lay(), small = id === '@f2b' || (NODES[id] && NODES[id].sm);
        const w = small ? l.sw : l.nw, h = small ? l.sh : l.nh;
        return Math.abs(q[0] - p[0]) >= Math.abs(q[1] - p[1]) ? w / 2 + 3 : h / 2 + 3;
    }
    function trim(pts, a, b) {
        const out = pts.map(p => p.slice());
        const move = (p, q, d) => {
            const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
            if (len <= d) return null;
            return [p[0] + (q[0] - p[0]) * d / len, p[1] + (q[1] - p[1]) * d / len];
        };
        const s = move(out[0], out[1], half(a, out[0], out[1]));
        if (s) out[0] = s;
        const n = out.length - 1;
        const e = move(out[n], out[n - 1], half(b, out[n], out[n - 1]));
        if (e) out[n] = e;
        return out;
    }
    function measure(pts) {
        const segs = [];
        let total = 0;
        for (let i = 0; i < pts.length - 1; i++) {
            const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
            segs.push({ a: pts[i], b: pts[i + 1], len, acc: total });
            total += len;
        }
        return { segs, total };
    }
    function pointAt(geo, d) {
        for (const s of geo.segs) {
            if (d <= s.acc + s.len || s === geo.segs[geo.segs.length - 1]) {
                const t = s.len ? Math.min(1, Math.max(0, (d - s.acc) / s.len)) : 0;
                return [s.a[0] + (s.b[0] - s.a[0]) * t, s.a[1] + (s.b[1] - s.a[1]) * t];
            }
        }
        return geo.segs.length ? geo.segs[0].a : [0, 0];
    }

    /* ================= Dessin de la carte ================= */
    function build() {
        const l = lay();
        stageEl.dataset.layout = S.layout;
        stageEl.style.setProperty('--ar', `${l.w} / ${l.h}`);
        stageEl.style.setProperty('--vw', l.w);
        ['nw', 'nh', 'sw', 'sh'].forEach(k => stageEl.style.setProperty('--' + k, l[k]));
        let svg = `<svg class="lab-svg lab-wires" viewBox="0 0 ${l.w} ${l.h}" aria-hidden="true" focusable="false">`;
        const [hx, hy, hw, hh] = l.host;
        svg += `<g class="lab-host"><rect x="${hx}" y="${hy}" width="${hw}" height="${hh}" rx="18"/><text x="${l.hostLabel[0]}" y="${l.hostLabel[1]}" text-anchor="${l.hostLabel[2]}">${biSvg(l.shortHost ? HOST_SHORT : HOST_LABEL)}</text></g>`;
        Object.entries(ZONES).forEach(([id, z]) => {
            const [x, y, w, h] = l.zones[id];
            svg += `<g class="lab-zone z-${id}" data-stage="${z.stage}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/>` +
                `<text class="lab-zlabel" x="${x + 14}" y="${y + 21}"><tspan class="zn">${biSvg(z.name)}</tspan>` +
                (l.breakLabels && id === 'wan' ? `<tspan class="zip" x="${x + 14}" dy="14">${z.net}</tspan>` : `<tspan class="zip" dx="9">${z.net}</tspan>`) + '</text></g>';
        });
        EDGES.forEach(([a, b]) => {
            const virt = a[0] === '@';
            svg += `<path class="lab-wire${virt ? ' is-virtual' : ''}" data-stage="${Math.max(stageOf(a), stageOf(b))}" d="${toD(seg(a, b))}"/>`;
        });
        Object.entries(BUSES).forEach(([id, b]) => {
            const [x1, y1, x2, y2] = l.buses[id];
            const lbl = y1 === y2 ? `x="${x2 - 4}" y="${y1 - 8}" text-anchor="end"` : `x="${x1 + 9}" y="${y2 - 6}"`;
            svg += `<g class="lab-bus z-${id}" data-stage="${b.stage}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><text ${lbl}>${b.label}</text></g>`;
        });
        svg += '<g class="lab-trails"></g></svg>';

        let nodes = '<div class="lab-nodes">';
        Object.entries(NODES).forEach(([id, n]) => {
            const [x, y] = l.nodes[id];
            nodes += `<button type="button" class="lab-node${n.sm ? ' sm' : ''}" data-node="${id}" data-zone="${n.zone}" data-stage="${n.stage}" style="--x:${(x / l.w * 100).toFixed(3)}%;--y:${(y / l.h * 100).toFixed(3)}%" aria-pressed="false" aria-controls="lab-panel">` +
                `<span class="ln-ico" aria-hidden="true"><i class="${n.icon}"></i></span>` +
                `<span class="ln-txt"><span class="ln-name">${bi(n.name)}</span><span class="ln-sub">${bi(S.subs[id] || n.sub)}</span></span>` +
                '<span class="ln-dot" aria-hidden="true"></span></button>';
        });
        nodes += '</div>';

        const [gx, gy] = l.nodes['@f2b'];
        const fx = `<svg class="lab-svg lab-fx" viewBox="0 0 ${l.w} ${l.h}" aria-hidden="true" focusable="false">` +
            `<g class="lab-ghost" transform="translate(${gx} ${gy})"><rect x="${-l.sw / 2}" y="${-l.sh / 2}" width="${l.sw}" height="${l.sh}" rx="10"/>` +
            `<text y="-2">203.0.113.50</text><text class="sm" y="13">${biSvg(T.ghostSub)}</text></g><g class="lab-pkts"></g></svg>`;
        stageEl.innerHTML = svg + nodes + fx;
        paintStage();
        paintSel();
    }

    function paintStage() {
        stageEl.dataset.stage = S.stage;
        $$('[data-stage]', stageEl).forEach(el => el.classList.toggle('is-future', +el.dataset.stage > S.stage));
        $$('#lab-stage-seg button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.stage === S.stage)));
    }
    function paintSel() {
        $$('.lab-node', stageEl).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.node === S.sel)));
    }
    const nodeEl = id => stageEl.querySelector(`.lab-node[data-node="${id}"]`);
    function flash(id, cls, ms = 750) {
        const el = nodeEl(id);
        if (!el || !motionOn()) return;
        el.classList.remove(cls);
        void el.offsetWidth; // relance l'animation
        el.classList.add(cls);
        setTimeout(() => el.classList.remove(cls), ms);
    }
    function setSub(id, text) {
        S.subs[id] = text;
        const el = nodeEl(id);
        if (el) $('.ln-sub', el).innerHTML = bi(text || NODES[id].sub);
    }

    /* ================= Paquets ================= */
    function send(from, to, { kind = 'data', tag = '', block = null, ambient = false } = {}) {
        return new Promise(resolve => {
            let r = route(from, to);
            if (!r) return resolve();
            if (block) r = r.slice(0, r.indexOf(block) + 1);
            const end = r[r.length - 1];
            const pts = trim(points(r), from, end);
            const geo = measure(pts);
            const tip = pts[pts.length - 1];
            if (!motionOn() || !geo.total) return resolve(tip);
            // Le paquet « entre » dans les machines traversées (pfSense, Internet) au lieu de passer dessus
            const inner = r.slice(1, -1).filter(n => NODES[n]).map(n => {
                const [cx, cy] = pos(n), l = lay(), w = (NODES[n].sm ? l.sw : l.nw) / 2, h = (NODES[n].sm ? l.sh : l.nh) / 2;
                return [cx - w, cy - h, cx + w, cy + h];
            });
            const speed = ambient ? 210 : 280;
            const dur = Math.max(ambient ? 900 : 750, Math.min(2300, geo.total / speed * 1000));
            const trails = $('.lab-trails', stageEl), pkts = $('.lab-pkts', stageEl);
            const trail = document.createElementNS(NS, 'path');
            trail.setAttribute('class', `lab-trail k-${kind}${ambient ? ' amb' : ''}`);
            trail.setAttribute('d', toD(pts));
            trail.style.strokeDasharray = geo.total;
            trail.style.strokeDashoffset = geo.total;
            trails.appendChild(trail);
            const g = document.createElementNS(NS, 'g');
            g.setAttribute('class', `lab-pkt k-${kind}${ambient ? ' amb' : ''}`);
            g.innerHTML = `<circle r="${ambient ? 3 : 5.5}"/>` + (tag && !ambient ? `<text y="-11">${esc(tag)}</text>` : '');
            pkts.appendChild(g);
            const t0 = performance.now();
            const ease = t => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
            (function frame(now) {
                if (!g.isConnected) { trail.remove(); return resolve(tip); } // carte redessinée entre-temps
                const p = Math.min(1, (now - t0) / dur), e = ease(p);
                const [x, y] = pointAt(geo, e * geo.total);
                g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
                g.style.opacity = inner.some(([x1, y1, x2, y2]) => x > x1 && x < x2 && y > y1 && y < y2) ? 0 : '';
                trail.style.strokeDashoffset = (geo.total * (1 - e)).toFixed(1);
                if (p < 1) { requestAnimationFrame(frame); return; }
                g.remove();
                trail.classList.add('done');
                setTimeout(() => trail.remove(), 900);
                resolve(tip);
            })(t0);
        });
    }
    function effect(kind, at) {
        if (!motionOn() || !at) return;
        const g = document.createElementNS(NS, 'g');
        g.setAttribute('class', kind === 'block' ? 'lab-burst' : `lab-ring k-${kind}`);
        g.setAttribute('transform', `translate(${at[0].toFixed(1)} ${at[1].toFixed(1)})`);
        g.innerHTML = kind === 'block'
            ? '<g class="lab-fxa"><circle r="13"/><path d="M-5 -5L5 5M5 -5L-5 5"/></g>'
            : '<g class="lab-fxa"><circle r="11"/></g>';
        $('.lab-pkts', stageEl).appendChild(g);
        setTimeout(() => g.remove(), 1100);
    }
    function clearFx() {
        $$('.lab-trails > *, .lab-pkts > *', stageEl).forEach(n => n.remove());
    }

    // Trafic de fond : les flux réellement configurés (supervision, NTP, DNS, web)
    function ambient() {
        clearTimeout(ambTimer);
        if (!S.visible || S.playing || !motionOn() || document.hidden) return;
        const pool = AMBIENT.filter(f => (f[2] || 1) <= S.stage);
        const [a, b] = pool[Math.floor(Math.random() * pool.length)];
        const back = Math.random() < 0.5;
        send(back ? b : a, back ? a : b, { ambient: true });
        ambTimer = setTimeout(ambient, 800 + Math.random() * 900);
    }

    /* ================= Panneau latéral ================= */
    const scenBtn = sc => `<button type="button" class="lp-scen${S.scen === sc.id ? ' is-on' : ''}" data-act="scen" data-id="${sc.id}">` +
        `<i class="fas ${sc.icon}" aria-hidden="true"></i><span class="lp-scen-t">${bi(sc.short)}</span>` +
        `<span class="lp-p" aria-hidden="true">P${sc.stage}</span><span class="sr-only">${bi({ fr: `(projet ${sc.stage})`, en: `(project ${sc.stage})` })}</span></button>`;
    const proofHtml = (k, group) => {
        const p = P[k];
        return `<a class="lab-proof" href="${p.src}" data-gallery="${group}" data-title-fr="${esc(p.t.fr)}" data-title-en="${esc(p.t.en)}">` +
            `<img src="${p.src}" alt="" width="${p.w}" height="${p.h}" loading="lazy" decoding="async"><span>${bi(p.t)}</span></a>`;
    };
    const proofsBlock = (keys, group) => (keys.length ? `<h4 class="lp-h">${bi(T.proofs)}</h4><div class="proofs">${keys.map(k => proofHtml(k, group)).join('')}</div>` : '');
    function projectLinks(stage) {
        const st = STAGES[stage];
        return `<div class="lp-links"><button type="button" class="btn ghost sm" data-act="sheet" data-slug="${st.slug}"><i class="fas fa-file-lines" aria-hidden="true"></i> ${bi(T.sheet)}</button>` +
            `<a class="btn ghost sm" href="${st.pdf}" target="_blank" rel="noopener" data-title-fr="${esc(st.pdfTitle.fr)}" data-title-en="${esc(st.pdfTitle.en)}"><i class="fas fa-file-pdf" aria-hidden="true"></i> ${bi(T.pdf)}</a></div>`;
    }
    function overview() {
        S.sel = null;
        S.scen = null;
        paintSel();
        const st = STAGES[S.stage];
        panel.innerHTML = `<p class="lp-kicker">${bi(T.overview)}</p>
            <h3 class="lp-title">${bi(st.title)}</h3>
            <p class="lp-meta">${bi(st.sub)}</p>
            <div class="lp-stats">${st.stats.map(([n, label]) => `<div><strong>${n}</strong><span>${bi(label)}</span></div>`).join('')}</div>
            <p class="lp-hint"><i class="fas fa-hand-pointer" aria-hidden="true"></i><span>${bi(T.hint)}</span></p>
            <h4 class="lp-h">${bi(T.scens)}</h4>
            <div class="lp-scens">${SCEN.map(scenBtn).join('')}</div>
            ${projectLinks(S.stage)}`;
        hudIdle();
    }
    function involved(sc) {
        const set = new Set();
        sc.steps.forEach(st => {
            if (st.a) (route(st.a, st.b) || []).forEach(n => { if (NODES[n]) set.add(n); });
            if (st.node) set.add(st.node[0]);
            (st.glow || []).forEach(n => set.add(n));
        });
        return set;
    }
    function showNode(id) {
        stop(false);
        const n = NODES[id], future = n.stage > S.stage;
        S.sel = id;
        S.scen = null;
        paintSel();
        const facts = n.facts.filter(f => future || (f.p || 1) <= S.stage);
        const proofs = (n.proofs || []).filter(k => future || P[k].p <= S.stage);
        const related = SCEN.filter(sc => involved(sc).has(id));
        panel.innerHTML = `<button type="button" class="lp-back" data-act="back"><i class="fas fa-arrow-left" aria-hidden="true"></i> ${bi(T.overview)}</button>
            <div class="lp-node-head"><span class="lp-ico lp-z-${n.zone}" aria-hidden="true"><i class="${n.icon}"></i></span>
                <div><h3 class="lp-title">${bi(n.title || n.name)}</h3><p class="lp-meta">${bi(n.meta)}${n.sub && id !== 'pc' && id !== 'pbs' && id !== 'internet' && id !== 'telegram' ? ' · ' + bi(n.sub) : ''}</p></div></div>
            ${future ? `<p class="lp-future"><i class="fas fa-circle-info" aria-hidden="true"></i><span>${bi(T.future)}</span> <button type="button" class="btn ghost sm" data-act="stage" data-stage="2">${bi(T.seeP2)}</button></p>` : ''}
            <p class="lp-role">${bi(n.role)}</p>
            <ul class="lp-facts">${facts.map(f => `<li><i class="fas fa-check" aria-hidden="true"></i><span>${bi(f)}</span></li>`).join('')}</ul>
            ${proofsBlock(proofs, 'node-' + id)}
            ${related.length ? `<h4 class="lp-h">${bi(T.related)}</h4><div class="lp-scens">${related.map(scenBtn).join('')}</div>` : ''}`;
        hudIdle();
    }

    /* ================= Lecture d'un scénario ================= */
    function hudIdle() {
        hud.classList.remove('is-play', 'is-done');
        hud.innerHTML = `<i class="fas fa-wave-square" aria-hidden="true"></i><span>${bi(T.idle)}</span>`;
    }
    function hudStep(i, n, st) {
        hud.classList.add('is-play');
        hud.classList.remove('is-done');
        hud.innerHTML = `<span class="hud-n">${bi(T.step)} ${i + 1}/${n}</span><span>${bi(st.log)}</span>`;
    }
    function resetStates() {
        $$('.lab-node', stageEl).forEach(el => el.classList.remove('is-alert', 'is-dim', 'is-glow'));
        stageEl.classList.remove('show-f2b');
    }
    function stop(back = true) {
        S.gen++;
        const was = S.playing;
        S.playing = false;
        clearFx();
        resetStates();
        if (was && back) overview();
        ambient();
    }
    const icons = { ok: 'fa-check', block: 'fa-xmark', alert: 'fa-bell', data: 'fa-arrow-right' };
    async function play(id) {
        const sc = SCEN.find(s => s.id === id);
        if (!sc) return false;
        const g = ++S.gen;
        clearTimeout(ambTimer);
        clearFx();
        resetStates();
        if (sc.stage > S.stage) setStage(sc.stage, false);
        S.playing = true;
        S.sel = null;
        S.scen = id;
        paintSel();
        Object.keys(S.subs).forEach(k => setSub(k, null));
        const used = involved(sc);
        $$('.lab-node', stageEl).forEach(el => el.classList.toggle('is-dim', !used.has(el.dataset.node)));
        panel.innerHTML = `<button type="button" class="lp-back" data-act="back"><i class="fas fa-arrow-left" aria-hidden="true"></i> ${bi(T.overview)}</button>
            <p class="lp-kicker"><i class="fas ${sc.icon}" aria-hidden="true"></i> ${bi(T.scenario)} · ${bi(STAGES[sc.stage].short)}</p>
            <h3 class="lp-title">${bi(sc.title)}</h3>
            <p class="lp-desc">${bi(sc.desc)}</p>
            <ol class="lp-log"></ol>
            <div class="lp-result" hidden></div>
            <div class="lp-ctrl"><button type="button" class="btn ghost sm" data-act="replay" data-id="${sc.id}"><i class="fas fa-rotate-right" aria-hidden="true"></i> ${bi(T.replay)}</button>
            <button type="button" class="btn ghost sm" data-act="stop"><i class="fas fa-stop" aria-hidden="true"></i> ${bi(T.stop)}</button></div>`;
        const log = $('.lp-log', panel), anim = motionOn();
        for (let i = 0; i < sc.steps.length; i++) {
            if (g !== S.gen) return false;
            const st = sc.steps[i];
            const li = document.createElement('li');
            li.className = 'lp-step is-run';
            li.innerHTML = `<span class="lp-n">${String(i + 1).padStart(2, '0')}</span><span class="lp-txt">${bi(st.log)}</span><span class="lp-st" aria-hidden="true"><i class="fas ${icons[st.k] || 'fa-check'}"></i></span>`;
            log.appendChild(li);
            log.scrollTop = log.scrollHeight;
            hudStep(i, sc.steps.length, st);
            if (st.ghost) stageEl.classList.add('show-f2b');
            (st.glow || []).forEach(n => { const el = nodeEl(n); if (el) el.classList.add('is-glow'); });
            if (st.a) {
                const tip = await send(st.a, st.b, { kind: st.k, tag: st.tag, block: st.block || (st.k === 'block' ? st.b : null) });
                if (g !== S.gen) return false;
                effect(st.k, tip);
                const target = st.block || st.b;
                flash(target, st.k === 'block' ? 'is-shake' : 'is-hit');
            } else {
                await sleep(anim ? 650 : 250);
                if (g !== S.gen) return false;
            }
            if (st.node) {
                const el = nodeEl(st.node[0]);
                if (el) el.classList.toggle('is-alert', st.node[1] === 'alert');
                flash(st.node[0], 'is-hit');
            }
            if (st.sub) setSub(st.sub[0], st.sub[1]);
            (st.glow || []).forEach(n => { const el = nodeEl(n); if (el) el.classList.remove('is-glow'); });
            li.className = 'lp-step is-' + st.k;
            await sleep(anim ? 520 : 200);
        }
        if (g !== S.gen) return false;
        S.playing = false;
        stageEl.classList.remove('show-f2b');
        $$('.lab-node', stageEl).forEach(el => el.classList.remove('is-dim'));
        const res = $('.lp-result', panel);
        res.innerHTML = `<p class="lp-ok"><i class="fas fa-circle-check" aria-hidden="true"></i><span>${bi(sc.result)}</span></p>` +
            (sc.limit ? `<p class="lp-limit"><i class="fas fa-circle-info" aria-hidden="true"></i><span>${bi(sc.limit)}</span></p>` : '') +
            proofsBlock(sc.proofs.filter(k => P[k]), 'scen-' + sc.id);
        res.hidden = false;
        $('[data-act="stop"]', panel).remove();
        hud.classList.remove('is-play');
        hud.classList.add('is-done');
        hud.innerHTML = `<i class="fas fa-circle-check" aria-hidden="true"></i><span>${bi(T.done)} · ${bi(sc.result)}</span>` +
            (S.layout === 'narrow' ? ` <button type="button" class="hud-go" data-act="result">${bi(T.toResult)} <i class="fas fa-arrow-down" aria-hidden="true"></i></button>` : '');
        ambient();
        return true;
    }

    function setStage(n, refresh = true) {
        n = +n === 1 ? 1 : 2;
        if (S.playing && refresh) stop(false);
        S.stage = n;
        paintStage();
        if (n === 1) setSub('pc', null);
        if (!refresh) return;
        if (S.sel) showNode(S.sel); else overview();
        ambient();
    }

    function scrollToMap() {
        const r = stageEl.getBoundingClientRect();
        if (r.top < 70 || r.top > innerHeight * 0.45) {
            stageEl.scrollIntoView({ behavior: motionOn() ? 'smooth' : 'auto', block: 'start' });
        }
    }

    /* ================= Démarrage ================= */
    function pickLayout() {
        const w = stageEl.clientWidth || stageEl.parentNode.clientWidth;
        const next = w < 640 ? 'narrow' : 'wide';
        if (next === S.layout && stageEl.firstChild) return;
        S.layout = next;
        const wasPlaying = S.playing ? S.scen : null;
        build();
        if (wasPlaying) play(wasPlaying);
    }
    function init() {
        stageEl = $('#lab-stage');
        panel = $('#lab-panel');
        hud = $('#lab-hud');
        if (!stageEl || !panel) return;
        pickLayout();
        overview();
        if ('ResizeObserver' in window) {
            let t = 0;
            new ResizeObserver(() => { clearTimeout(t); t = setTimeout(pickLayout, 120); }).observe(stageEl.parentNode);
        }
        stageEl.addEventListener('click', e => {
            const b = e.target.closest('.lab-node');
            if (!b) return;
            if (S.sel === b.dataset.node && !S.playing) overview(); else showNode(b.dataset.node);
        });
        panel.addEventListener('click', e => {
            const b = e.target.closest('[data-act]');
            if (!b) return;
            const act = b.dataset.act;
            if (act === 'scen' || act === 'replay') { scrollToMap(); play(b.dataset.id); }
            else if (act === 'back') { stop(false); overview(); }
            else if (act === 'stop') stop(true);
            else if (act === 'stage') setStage(b.dataset.stage);
            else if (act === 'sheet' && window.Site) {
                const i = window.REALISATIONS.findIndex(r => r.slug === b.dataset.slug);
                if (i >= 0) window.Site.openSheet(i);
            }
        });
        hud.addEventListener('click', e => {
            if (e.target.closest('[data-act="result"]')) {
                const res = $('.lp-result', panel);
                (res && !res.hidden ? res : panel).scrollIntoView({ behavior: motionOn() ? 'smooth' : 'auto', block: 'center' });
            }
        });
        $('#lab-stage-seg').addEventListener('click', e => {
            const b = e.target.closest('button[data-stage]');
            if (b) setStage(b.dataset.stage);
        });
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(([en]) => { S.visible = en.isIntersecting; ambient(); }, { threshold: 0.15 }).observe(stageEl);
        } else S.visible = true;
        document.addEventListener('visibilitychange', ambient);
        document.addEventListener('motionchange', () => { if (!motionOn()) clearFx(); ambient(); });
    }

    return {
        init,
        play: id => play(id),
        playIndex: i => (SCEN[i] ? (scrollToMap(), play(SCEN[i].id)) : Promise.resolve(false)),
        stop: () => stop(true),
        setStage: n => setStage(n),
        scenarios: () => SCEN.map(s => ({ id: s.id, stage: s.stage, icon: s.icon, title: tx(s.title), short: tx(s.short), desc: tx(s.desc || '') })),
        // Machines du lab pour la recherche du portfolio
        nodeList: () => Object.entries(NODES).map(([id, n]) => ({ id, stage: n.stage, zone: n.zone, icon: n.icon, name: tx(n.title || n.name), sub: tx(n.sub || ''), meta: tx(n.meta || '') })),
        // Affiche une machine sur la carte (passe au projet 2 si elle n'existe qu'à cette étape)
        focus: id => {
            const n = NODES[id];
            if (!n || !stageEl) return false;
            if (n.stage > S.stage) setStage(n.stage);
            scrollToMap();
            showNode(id);
            return true;
        },
        nodes: NODES,
        stages: STAGES
    };
})();
