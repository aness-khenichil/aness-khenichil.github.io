/*
 * Contenu bilingue du portfolio (français / anglais).
 * Pour modifier un texte : changer la valeur « fr » ET la valeur « en ».
 * Les réalisations doivent rester identiques au tableau officiel (scripts/tableau.py).
 */

// Les 6 compétences du Bloc 1 du référentiel BTS SIO
window.COMPETENCES = [
    {
        id: 'C1',
        short: { fr: 'Patrimoine', en: 'IT assets' },
        title: { fr: 'Gérer le patrimoine informatique', en: 'Manage IT assets' },
        items: [
            { fr: 'Recenser et identifier les ressources numériques', en: 'Inventory and identify digital resources' },
            { fr: 'Exploiter des référentiels, normes et standards adoptés par le prestataire informatique', en: 'Apply the frameworks, norms and standards adopted by the IT service provider' },
            { fr: 'Mettre en place et vérifier les niveaux d’habilitation associés à un service', en: 'Set up and check the access levels associated with a service' },
            { fr: 'Vérifier les conditions de la continuité d’un service informatique', en: 'Check the conditions for IT service continuity' },
            { fr: 'Gérer des sauvegardes', en: 'Manage backups' },
            { fr: 'Vérifier le respect des règles d’utilisation des ressources numériques', en: 'Check compliance with the rules for using digital resources' }
        ]
    },
    {
        id: 'C2',
        short: { fr: 'Incidents', en: 'Support' },
        title: { fr: 'Répondre aux incidents et aux demandes d’assistance et d’évolution', en: 'Handle incidents and support or change requests' },
        items: [
            { fr: 'Collecter, suivre et orienter des demandes', en: 'Collect, track and route requests' },
            { fr: 'Traiter des demandes concernant les services réseau et système, applicatifs', en: 'Handle requests about network, system and application services' },
            { fr: 'Traiter des demandes concernant les applications', en: 'Handle requests about applications' }
        ]
    },
    {
        id: 'C3',
        short: { fr: 'Présence en ligne', en: 'Online presence' },
        title: { fr: 'Développer la présence en ligne de l’organisation', en: 'Develop the organization’s online presence' },
        items: [
            { fr: 'Participer à la valorisation de l’image de l’organisation sur les médias numériques en tenant compte du cadre juridique et des enjeux économiques', en: 'Help promote the organization’s image on digital media, taking legal and economic issues into account' },
            { fr: 'Référencer les services en ligne de l’organisation et mesurer leur visibilité', en: 'Get the organization’s online services listed and measure their visibility' },
            { fr: 'Participer à l’évolution d’un site Web exploitant les données de l’organisation', en: 'Contribute to a website that uses the organization’s data' }
        ]
    },
    {
        id: 'C4',
        short: { fr: 'Mode projet', en: 'Projects' },
        title: { fr: 'Travailler en mode projet', en: 'Work in project mode' },
        items: [
            { fr: 'Analyser les objectifs et les modalités d’organisation d’un projet', en: 'Analyze a project’s goals and organization' },
            { fr: 'Planifier les activités', en: 'Plan activities' },
            { fr: 'Évaluer les indicateurs de suivi d’un projet et analyser les écarts', en: 'Assess project tracking indicators and analyze variances' }
        ]
    },
    {
        id: 'C5',
        short: { fr: 'Mise à disposition', en: 'Service delivery' },
        title: { fr: 'Mettre à disposition des utilisateurs un service informatique', en: 'Deliver an IT service to users' },
        items: [
            { fr: 'Réaliser les tests d’intégration et d’acceptation d’un service', en: 'Run integration and acceptance tests for a service' },
            { fr: 'Déployer un service', en: 'Deploy a service' },
            { fr: 'Accompagner les utilisateurs dans la mise en place d’un service', en: 'Support users when a service is rolled out' }
        ]
    },
    {
        id: 'C6',
        short: { fr: 'Dév. pro', en: 'Career growth' },
        title: { fr: 'Organiser son développement professionnel', en: 'Manage one’s professional development' },
        items: [
            { fr: 'Mettre en place son environnement d’apprentissage personnel', en: 'Set up a personal learning environment' },
            { fr: 'Mettre en œuvre des outils et stratégies de veille informationnelle', en: 'Use tools and strategies for technology watch' },
            { fr: 'Gérer son identité professionnelle', en: 'Manage one’s professional identity' },
            { fr: 'Développer son projet professionnel', en: 'Develop one’s career plan' }
        ]
    }
];

// Les 3 compétences du Bloc 2 option SISR « Administration des systèmes et des réseaux »
window.COMPETENCES_B2 = [
    {
        id: 'B2.1',
        short: { fr: 'Concevoir', en: 'Design' },
        title: { fr: "Concevoir une solution d'infrastructure réseau", en: 'Design a network infrastructure solution' },
        items: [
            { fr: 'Analyser un besoin exprimé et son contexte juridique', en: 'Analyze a stated need and its legal context' },
            { fr: "Étudier l'impact d'une évolution d'un élément d'infrastructure sur le système informatique", en: 'Study the impact of changing an infrastructure component on the IT system' },
            { fr: "Élaborer un dossier de choix d'une solution d'infrastructure et rédiger les spécifications techniques", en: 'Produce a solution selection file and write the technical specifications' },
            { fr: "Choisir les éléments nécessaires pour assurer la qualité et la disponibilité d'un service", en: 'Choose the components needed for service quality and availability' },
            { fr: "Maquetter et prototyper une solution d'infrastructure permettant d'atteindre la qualité de service attendue", en: 'Mock up and prototype an infrastructure solution that meets the expected quality of service' },
            { fr: "Déterminer et préparer les tests nécessaires à la validation de la solution d'infrastructure retenue", en: 'Define and prepare the tests needed to validate the chosen solution' }
        ]
    },
    {
        id: 'B2.2',
        short: { fr: 'Installer et déployer', en: 'Install & deploy' },
        title: { fr: "Installer, tester et déployer une solution d'infrastructure réseau", en: 'Install, test and deploy a network infrastructure solution' },
        items: [
            { fr: "Installer et configurer des éléments d'infrastructure", en: 'Install and configure infrastructure components' },
            { fr: 'Installer et configurer des éléments nécessaires pour assurer la continuité des services', en: 'Install and configure the components needed for service continuity' },
            { fr: 'Installer et configurer des éléments nécessaires pour assurer la qualité de service', en: 'Install and configure the components needed for quality of service' },
            { fr: "Rédiger ou mettre à jour la documentation technique et utilisateur d'une solution d'infrastructure", en: 'Write or update the technical and user documentation of a solution' },
            { fr: "Tester l'intégration et l'acceptation d'une solution d'infrastructure", en: 'Test the integration and acceptance of an infrastructure solution' },
            { fr: "Déployer une solution d'infrastructure", en: 'Deploy an infrastructure solution' }
        ]
    },
    {
        id: 'B2.3',
        short: { fr: 'Exploiter et superviser', en: 'Operate & monitor' },
        title: { fr: "Exploiter, dépanner et superviser une solution d'infrastructure réseau", en: 'Operate, troubleshoot and monitor a network infrastructure solution' },
        items: [
            { fr: "Administrer sur site et à distance des éléments d'un réseau, de serveurs, de services et d'équipements terminaux", en: 'Administer network components, servers, services and end devices on site and remotely' },
            { fr: "Automatiser des tâches d'administration", en: 'Automate administration tasks' },
            { fr: "Gérer des indicateurs et des fichiers d'activité des éléments d'une solution d'infrastructure", en: 'Manage indicators and activity logs of infrastructure components' },
            { fr: 'Identifier, qualifier, évaluer et réagir face à un incident ou à un problème', en: 'Identify, qualify, assess and respond to an incident or problem' },
            { fr: "Évaluer, maintenir et améliorer la qualité d'un service", en: 'Assess, maintain and improve service quality' }
        ]
    }
];

// Groupes de réalisations (mêmes sections que le tableau officiel)
window.GROUPS = {
    formation: { fr: 'Réalisations en cours de formation', en: 'Work during training' },
    alternance: { fr: 'Réalisations en milieu professionnel · Alternance chez QSRP', en: 'Work in a professional setting · Work-study at QSRP' }
};

// Réalisations professionnelles : mêmes intitulés, périodes et compétences que le tableau officiel
window.REALISATIONS = [
    // ---- En formation ----
    {
        slug: 'salle-de-formation',
        group: 'formation',
        icon: 'fa-chalkboard-user',
        badge: { fr: 'Projet E6', en: 'E6 project' },
        title: { fr: "Déploiement d'une salle de formation virtualisée : Proxmox, pfSense, Active Directory, supervision Zabbix", en: 'Deploying a virtualized training room: Proxmox, pfSense, Active Directory, Zabbix monitoring' },
        period: { fr: '11/26', en: 'Nov 2026' },
        comps: ['C1', 'C2', 'C4', 'C5'],
        comps2: ['B2.1', 'B2.2', 'B2.3'],
        techs: ['Proxmox VE 9', 'pfSense', 'Windows Server 2022', 'AD DS · DNS · DHCP', 'Debian 12', 'Apache', 'GLPI', 'Zabbix 7.0', 'UFW', 'Tailscale'],
        summary: { fr: "Infrastructure complète d'un établissement virtualisée sous Proxmox : pare-feu pfSense, domaine Active Directory, partages avec droits, intranet HTTPS, supervision Zabbix avec alertes Telegram et sauvegardes testées.", en: 'A full school infrastructure virtualized on Proxmox: pfSense firewall, Active Directory domain, shares with permissions, HTTPS intranet, Zabbix monitoring with Telegram alerts and tested backups.' },
        context: { fr: "Projet de l'épreuve E6 : simuler l'infrastructure d'un établissement où chaque poste étudiant rejoint un domaine, reçoit son adresse automatiquement et accède aux ressources selon son profil, le tout supervisé et sauvegardé. L'hyperviseur Proxmox VE 9 tourne sur un portable Dell Latitude 5520 (32 Go), administré à distance par Tailscale.", en: "E6 exam project: simulate a school's infrastructure where every student workstation joins a domain, gets its address automatically and accesses resources according to its profile, all monitored and backed up. The Proxmox VE 9 hypervisor runs on a Dell Latitude 5520 laptop (32 GB), managed remotely through Tailscale." },
        goals: { fr: "Réaliser les trois niveaux du sujet : serveurs, réseau, DHCP, DNS et poste client ; annuaire, partages avec droits et intranet ; supervision avec alertes, pannes simulées et automatisation par script.", en: 'Deliver the three levels of the brief: servers, network, DHCP, DNS and client workstation; directory, shares with permissions and intranet; monitoring with alerts, simulated failures and script automation.' },
        done: {
            fr: [
                'pfSense isole le LAN 192.168.10.0/24 et assure le routage, le NAT et le NTP',
                'Domaine exam.local : OU Salle-Formation (Élèves, Professeurs), groupes GG_Eleves et GG_Professeurs, zone DNS inversée',
                "DHCP de 192.168.10.92 à .103, serveur autorisé dans l'Active Directory, poste Windows 10 joint au domaine",
                'Partages Cours et Professeurs avec droits NTFS par groupe : lecture seule pour les élèves, modification pour les professeurs',
                'Intranet Apache en HTTPS (intranet.exam.local) et GLPI sur Debian 12, pare-feu UFW appliqué par script (parfeu.sh)',
                "Zabbix 7.0 supervise 5 hôtes, vérifie l'intranet chaque minute et envoie les alertes par Telegram",
                "Sauvegarde nocturne de toutes les machines (vzdump, 7 copies) sur un SSD dédié, copie sur le Proxmox Backup Server de l'école, restauration testée",
                "Recette de 8 tests conformes et guide d'utilisation pour les élèves, les professeurs et l'administrateur",
                'Panne DHCP simulée, détectée et résolue en 4 minutes ; incidents réels documentés : disque plein à 88 %, DHCP non autorisé, horloge décalée'
            ],
            en: [
                'pfSense isolates the 192.168.10.0/24 LAN and handles routing, NAT and NTP',
                'exam.local domain: Salle-Formation OU (Students, Teachers), GG_Eleves and GG_Professeurs groups, reverse DNS zone',
                'DHCP from 192.168.10.92 to .103, server authorized in Active Directory, Windows 10 workstation joined to the domain',
                'Cours and Professeurs shares with NTFS permissions per group: read-only for students, modify for teachers',
                'Apache intranet over HTTPS (intranet.exam.local) and GLPI on Debian 12, UFW firewall applied by script (parfeu.sh)',
                'Zabbix 7.0 monitors 5 hosts, checks the intranet every minute and sends alerts through Telegram',
                "Nightly backup of every machine (vzdump, 7 copies) to a dedicated SSD, copy to the school's Proxmox Backup Server, restore tested",
                'Acceptance test plan of 8 passed tests and a user guide for students, teachers and the administrator',
                'Simulated DHCP outage detected and fixed in 4 minutes; real incidents documented: disk 88% full, unauthorized DHCP, clock drift'
            ]
        },
        links: [
            { kind: 'doc', label: { fr: 'Présentation du projet', en: 'Project presentation' }, href: 'projets/salle-de-formation.html' },
            { kind: 'doc', label: { fr: 'Dossier de réalisation (PDF)', en: 'Project report (PDF, French)' }, href: 'documents/projets/dossier-salle-de-formation.pdf' }
        ]
    },
    {
        slug: 'plateforme-examen',
        group: 'formation',
        icon: 'fa-lock',
        badge: { fr: 'Projet E6', en: 'E6 project' },
        title: { fr: "Mise en conformité sécurité de la plateforme d'examen : DMZ, HTTPS, Fail2Ban, Nextcloud (Annexe II.E)", en: 'Security compliance of the exam platform: DMZ, HTTPS, Fail2Ban, Nextcloud (Annex II.E)' },
        period: { fr: '11/26 au 12/26', en: 'Nov – Dec 2026' },
        comps: ['C1', 'C2', 'C4', 'C5'],
        comps2: ['B2.1', 'B2.2', 'B2.3'],
        techs: ['pfSense · DMZ', 'Nextcloud (LXC)', 'HTTPS', 'Fail2Ban', 'UFW', 'tcpdump', 'GLPI · LDAP', 'MariaDB', 'Zabbix 7.0', 'Proxmox Backup Server'],
        summary: { fr: "Évolution de la salle de formation pour respecter l'Annexe II.E du référentiel : 13 exigences sur 15 réalisées et prouvées, avec une DMZ, le chiffrement HTTPS, la détection d'intrusions et une surface d'attaque réduite.", en: 'Upgrading the training room to meet Annex II.E of the curriculum: 13 of 15 requirements met and proven, with a DMZ, HTTPS encryption, intrusion detection and a reduced attack surface.' },
        context: { fr: "Projet de l'épreuve E6 : faire évoluer l'infrastructure de la salle de formation pour qu'elle respecte l'Annexe II.E du référentiel BTS SIO : plusieurs périmètres de sécurité, chiffrement des échanges, gestion des incidents, détection d'intrusions, sauvegarde et supervision.", en: 'E6 exam project: upgrade the training room infrastructure so it meets Annex II.E of the BTS SIO curriculum: several security perimeters, encrypted traffic, incident management, intrusion detection, backup and monitoring.' },
        goals: { fr: 'Mettre en place chaque exigence, la tester, en conserver la preuve et documenter les limites restantes.', en: 'Implement each requirement, test it, keep the evidence and document the remaining limits.' },
        done: {
            fr: [
                'Réseau découpé en trois zones (WAN, LAN, DMZ) séparées par pfSense, une par pont virtuel Proxmox',
                'Nextcloud isolé en DMZ par 4 règles pfSense : la DMZ ne peut jamais joindre le LAN (ping du contrôleur de domaine refusé)',
                "HTTPS sur l'intranet, GLPI, Nextcloud et l'administration de pfSense, avec redirection automatique depuis le HTTP",
                "GLPI 10.0.16 authentifié par l'Active Directory (LDAP) ; l'ancien accès qui exposait les fichiers internes est bloqué",
                'Pare-feu UFW : tout refuser en entrée, chaque port limité à sa source (80, 443 et 22 pour le LAN, 10050 pour Zabbix seul)',
                "Fail2Ban sur l'hyperviseur : 3 échecs en 10 minutes entraînent un bannissement d'une heure, testé",
                "Surface d'attaque réduite : Webmin et Adminer désactivés, MariaDB limitée à la machine locale, version d'Apache masquée, cookie GLPI protégé",
                'Analyse de trafic avec tcpdump : requête HTTP lisible en clair, ce qui a justifié le passage au HTTPS',
                "Deux sauvegardes chaque nuit : SSD dédié (7 copies) et Proxmox Backup Server de l'école",
                'Snapshot Proxmox avant chaque modification risquée ; 5 incidents analysés et résolus'
            ],
            en: [
                'Network split into three zones (WAN, LAN, DMZ) separated by pfSense, one per Proxmox virtual bridge',
                'Nextcloud isolated in a DMZ by 4 pfSense rules: the DMZ can never reach the LAN (ping to the domain controller refused)',
                'HTTPS on the intranet, GLPI, Nextcloud and the pfSense admin page, with automatic redirection from HTTP',
                'GLPI 10.0.16 authenticated against Active Directory (LDAP); the old access that exposed internal files is blocked',
                'UFW firewall: deny all inbound, each port limited to its source (80, 443 and 22 for the LAN, 10050 for Zabbix only)',
                'Fail2Ban on the hypervisor: 3 failures in 10 minutes trigger a one-hour ban, tested',
                'Reduced attack surface: Webmin and Adminer disabled, MariaDB bound to localhost, Apache version hidden, GLPI cookie protected',
                'Traffic analysis with tcpdump: an HTTP request readable in clear text, which justified switching to HTTPS',
                "Two backups every night: dedicated SSD (7 copies) and the school's Proxmox Backup Server",
                'Proxmox snapshot before every risky change; 5 incidents analyzed and solved'
            ]
        },
        links: [
            { kind: 'doc', label: { fr: 'Présentation du projet', en: 'Project presentation' }, href: 'projets/plateforme-examen.html' },
            { kind: 'doc', label: { fr: 'Dossier de conformité (PDF)', en: 'Compliance report (PDF, French)' }, href: 'documents/projets/dossier-plateforme-examen.pdf' }
        ]
    },
    {
        slug: 'controleur-de-domaine',
        group: 'formation',
        icon: 'fa-server',
        title: { fr: "Mise en production d'un contrôleur de domaine sous Windows Server 2019 (AD DS, DNS, DHCP)", en: 'Deploying a Windows Server 2019 domain controller (AD DS, DNS, DHCP)' },
        period: { fr: '03/26 au 04/26', en: 'Mar 2026 – Apr 2026' },
        comps: ['C1', 'C5'],
        comps2: ['B2.2'],
        techs: ['Windows Server 2019', 'AD DS', 'DNS', 'PowerShell', 'VirtualBox'],
        summary: { fr: 'Déploiement du domaine esup.local sur le serveur SRV-AD01 et création des comptes utilisateurs par script.', en: 'Set up the esup.local domain on the SRV-AD01 server and created user accounts with a script.' },
        context: { fr: "Projet du Bloc 1 en formation : mettre en place l'annuaire centralisé d'une ESN fictive.", en: 'Block 1 training project: build the centralized directory of a fictional IT services company.' },
        goals: { fr: "Installer les rôles AD DS et DNS, structurer l'annuaire en unités d'organisation et créer les comptes.", en: 'Install the AD DS and DNS roles, organize the directory into organizational units and create the accounts.' },
        done: {
            fr: [
                'Adresse IP statique 192.168.1.10 sur le serveur SRV-AD01',
                'Promotion du serveur en contrôleur du domaine esup.local',
                "Création de l'OU ESUP_Entreprise et de ses sous-OU : admin, alternant, salariés",
                'Groupes de sécurité Direction et Technique',
                'Import des utilisateurs depuis un fichier CSV avec PowerShell'
            ],
            en: [
                'Static IP address 192.168.1.10 on the SRV-AD01 server',
                'Server promoted to domain controller for esup.local',
                'Created the ESUP_Entreprise OU and its sub-OUs: admin, alternant, salariés',
                'Direction and Technique security groups',
                'User import from a CSV file with PowerShell'
            ]
        },
        links: [{ kind: 'doc', label: { fr: 'Présentation du projet', en: 'Project presentation' }, href: 'projets/active-directory.html' }]
    },
    {
        slug: 'politique-mots-de-passe',
        group: 'formation',
        icon: 'fa-shield-halved',
        title: { fr: "Mise en place d'une politique de sécurité des mots de passe via AD DS", en: 'Implementing a password security policy with AD DS' },
        period: { fr: '30/03/26', en: 'Mar 30, 2026' },
        comps: ['C1', 'C5'],
        comps2: ['B2.2'],
        techs: ['GPO', 'AD DS', { fr: 'Observateur d’événements', en: 'Event Viewer' }, { fr: 'Pare-feu Windows', en: 'Windows Firewall' }],
        summary: { fr: 'Durcissement du domaine par GPO : complexité des mots de passe, verrouillage des comptes, carte à puce, audit des connexions.', en: 'Domain hardening with GPOs: password complexity, account lockout, smart card and logon auditing.' },
        context: { fr: 'Suite du projet Active Directory : sécuriser les comptes du domaine esup.local.', en: 'Follow-up to the Active Directory project: secure the accounts of the esup.local domain.' },
        goals: { fr: 'Protéger les comptes contre les attaques par force brute et tracer les tentatives de connexion.', en: 'Protect accounts against brute-force attacks and log sign-in attempts.' },
        done: {
            fr: [
                'Mots de passe complexes de 7 caractères minimum, historique de 24 mots de passe',
                'Verrouillage du compte pendant 30 minutes après 3 échecs',
                'Carte à puce exigée pour ouvrir une session avec le compte de Lefebvre',
                'Audit des événements de connexion et des accès aux objets (réussites et échecs)',
                'Pare-feu : connexions entrantes bloquées par défaut, journalisation activée'
            ],
            en: [
                'Complex passwords of at least 7 characters, history of 24 passwords',
                'Account locked for 30 minutes after 3 failed attempts',
                "Smart card required to sign in with Lefebvre's account",
                'Auditing of logon events and object access (success and failure)',
                'Firewall: inbound connections blocked by default, logging enabled'
            ]
        },
        links: [{ kind: 'doc', label: { fr: 'Présentation du projet', en: 'Project presentation' }, href: 'projets/active-directory.html#/5' }]
    },
    {
        slug: 'stratadvise',
        group: 'formation',
        icon: 'fa-network-wired',
        title: { fr: 'StratAdvise : infrastructure réseau segmentée (VLAN, DHCP, routage inter-VLAN)', en: 'StratAdvise: segmented network infrastructure (VLANs, DHCP, inter-VLAN routing)' },
        period: { fr: '11/25', en: 'Nov 2025' },
        comps: ['C5'],
        comps2: ['B2.1', 'B2.2'],
        techs: ['Cisco Packet Tracer', 'VLAN', '802.1Q', { fr: 'Routage inter-VLAN', en: 'Inter-VLAN routing' }, 'DHCP', 'Wi-Fi'],
        summary: { fr: "Conception et test du réseau d'un cabinet de conseil : VLAN Accueil et Gestion, routage entre VLAN, postes filaires et Wi-Fi.", en: 'Designed and tested the network of a consulting firm: Reception and Management VLANs, inter-VLAN routing, wired and Wi-Fi workstations.' },
        context: { fr: 'Projet de formation pour le cabinet fictif StratAdvise : séparer les flux des visiteurs et du personnel.', en: 'Training project for the fictional firm StratAdvise: separate visitor traffic from staff traffic.' },
        goals: { fr: 'Segmenter le réseau, adresser les postes et valider la communication entre les VLAN.', en: 'Segment the network, address the workstations and validate communication between VLANs.' },
        done: {
            fr: [
                'VLAN 10 Accueil (192.168.10.0/24) et VLAN 20 Gestion (192.168.20.0/24) sur le commutateur',
                'Sous-interfaces 802.1Q sur le routeur pour le routage inter-VLAN',
                'Adressage DHCP des postes du VLAN 10, filaires et Wi-Fi',
                'Plan de tests : ping vers la passerelle, dans le même VLAN et entre VLAN, entièrement réussi'
            ],
            en: [
                'VLAN 10 Reception (192.168.10.0/24) and VLAN 20 Management (192.168.20.0/24) on the switch',
                '802.1Q subinterfaces on the router for inter-VLAN routing',
                'DHCP addressing for VLAN 10 workstations, wired and Wi-Fi',
                'Test plan: ping to the gateway, within the same VLAN and between VLANs, all passed'
            ]
        },
        links: [{ kind: 'doc', label: { fr: 'Présentation du projet', en: 'Project presentation' }, href: 'projets/stratadvise.html' }]
    },
    {
        slug: 'glpi',
        group: 'formation',
        icon: 'fa-ticket',
        title: { fr: 'Gestion du parc et support utilisateur avec la solution ITSM GLPI', en: 'IT asset management and user support with the GLPI ITSM solution' },
        period: { fr: '12/25 au 05/27', en: 'Dec 2025 – May 2027' },
        comps: ['C1', 'C2'],
        techs: ['GLPI', 'ITSM'],
        summary: { fr: "Inventaire du parc informatique et traitement des tickets d'assistance dans GLPI.", en: 'Inventoried IT equipment and handled support tickets in GLPI.' },
        context: { fr: 'Mise en œuvre de GLPI en formation pour gérer le parc et les demandes des utilisateurs.', en: 'GLPI used during training to manage IT assets and user requests.' },
        goals: { fr: 'Recenser les ressources matérielles et logicielles, suivre les demandes de leur création à leur clôture.', en: 'Inventory hardware and software, and track requests from creation to closure.' },
        done: {
            fr: ['Inventaire des postes de travail', 'Création et suivi de tickets : incidents et demandes', 'Catégorisation et priorisation des tickets'],
            en: ['Workstation inventory', 'Creating and tracking tickets: incidents and requests', 'Ticket categorization and prioritization']
        },
        links: []
    },
    {
        slug: 'portfolio',
        group: 'formation',
        icon: 'fa-code',
        title: { fr: 'Création et mise à jour de ce portfolio', en: 'Building and maintaining this portfolio' },
        period: { fr: 'Depuis 09/25', en: 'Since Sep 2025' },
        comps: ['C3', 'C6'],
        techs: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages', 'GitHub Actions'],
        summary: { fr: 'Conception et publication de ce site bilingue sur GitHub Pages pour présenter mes compétences et mes réalisations.', en: 'Designed and published this bilingual website on GitHub Pages to present my skills and work.' },
        context: { fr: "Portfolio exigé pour l'épreuve E5 du BTS SIO.", en: 'Portfolio required for the E5 exam of the BTS SIO.' },
        goals: { fr: 'Valoriser mon identité professionnelle en ligne et rendre mes réalisations accessibles au jury et aux recruteurs.', en: 'Showcase my professional identity online and make my work accessible to the exam board and recruiters.' },
        done: {
            fr: ['Développement du site en HTML, CSS et JavaScript', 'Version française et anglaise', 'Hébergement sur GitHub Pages, gestion des versions avec Git', 'Fil de veille RSS mis à jour automatiquement par GitHub Actions'],
            en: ['Website built with HTML, CSS and JavaScript', 'French and English versions', 'Hosted on GitHub Pages, version control with Git', 'Technology watch RSS feed updated automatically by GitHub Actions']
        },
        links: [{ kind: 'ext', label: { fr: 'Code source', en: 'Source code' }, href: 'https://github.com/aness-khenichil/aness-khenichil.github.io' }]
    },
    {
        slug: 'linkedin',
        group: 'formation',
        icon: 'fa-id-card',
        title: { fr: 'Création d’un profil LinkedIn présentant mes réalisations techniques', en: 'Creating a LinkedIn profile showcasing my technical work' },
        period: { fr: '12/25', en: 'Dec 2025' },
        comps: ['C3', 'C6'],
        techs: ['LinkedIn'],
        summary: { fr: "Construction d'un profil professionnel en ligne : parcours, compétences et projets.", en: 'Built an online professional profile: background, skills and projects.' },
        context: { fr: "Travail sur l'identité professionnelle numérique en formation.", en: 'Work on my digital professional identity during training.' },
        goals: { fr: "Être visible des recruteurs et suivre l'actualité du secteur.", en: 'Be visible to recruiters and follow industry news.' },
        done: {
            fr: ['Rédaction du profil', 'Mise en avant des projets', "Constitution d'un réseau et abonnement à des comptes de veille"],
            en: ['Wrote the profile', 'Highlighted my projects', 'Built a network and followed technology watch accounts']
        },
        links: [{ kind: 'ext', label: { fr: 'Voir le profil', en: 'View profile' }, href: 'https://www.linkedin.com/in/aness-khenichil-630a10224' }]
    },
    {
        slug: 'cisco-netacad',
        group: 'formation',
        icon: 'fa-award',
        title: { fr: 'Parcours Cisco Networking Academy : Premiers pas avec Packet Tracer, Exploring Internet of Things, Exploring Networking', en: 'Cisco Networking Academy courses: Getting Started with Packet Tracer, Exploring Internet of Things, Exploring Networking' },
        period: { fr: '08/10/25 au 05/11/25', en: 'Oct 8 – Nov 5, 2025' },
        comps: ['C5', 'C6'],
        techs: ['Cisco Packet Tracer', 'Cisco NetAcad'],
        summary: { fr: "Trois parcours Cisco Networking Academy validés par un certificat de réussite : simulation de réseaux et d'objets connectés.", en: 'Three Cisco Networking Academy courses, each validated by a certificate of completion: network and IoT simulation.' },
        context: { fr: 'Autoformation sur la plateforme Cisco Networking Academy.', en: 'Self-study on the Cisco Networking Academy platform.' },
        goals: { fr: 'Savoir construire, configurer et tester un réseau simulé.', en: 'Be able to build, configure and test a simulated network.' },
        done: {
            fr: ['Premiers pas avec Cisco Packet Tracer : certificat obtenu le 08/10/2025', 'Exploring Internet of Things with Cisco Packet Tracer : certificat obtenu le 22/10/2025', 'Exploring Networking with Cisco Packet Tracer : certificat obtenu le 05/11/2025'],
            en: ['Getting Started with Cisco Packet Tracer: certificate earned on Oct 8, 2025', 'Exploring Internet of Things with Cisco Packet Tracer: certificate earned on Oct 22, 2025', 'Exploring Networking with Cisco Packet Tracer: certificate earned on Nov 5, 2025']
        },
        links: [
            { kind: 'doc', label: { fr: 'Certificat Premiers pas', en: 'Getting Started certificate' }, href: 'documents/certifications/cisco-premiers-pas-packet-tracer.pdf' },
            { kind: 'doc', label: { fr: 'Certificat IoT', en: 'IoT certificate' }, href: 'documents/certifications/cisco-exploring-iot-packet-tracer.pdf' },
            { kind: 'doc', label: { fr: 'Certificat Networking', en: 'Networking certificate' }, href: 'documents/certifications/cisco-exploring-networking-packet-tracer.pdf' }
        ]
    },
    // ---- En milieu professionnel ----
    {
        slug: 'teams-rooms',
        group: 'alternance',
        icon: 'fa-video',
        title: { fr: 'Déploiement de 3 salles de réunion Microsoft Teams Rooms', en: 'Deploying 3 Microsoft Teams Rooms meeting rooms' },
        period: { fr: '09/26', en: 'Sep 2026' },
        comps: ['C1', 'C4', 'C5'],
        techs: ['Microsoft Teams Rooms', 'Logitech Rally Bar Huddle', 'Logitech Tap IP', 'Microsoft 365', 'Teams Rooms Pro'],
        summary: { fr: 'Équipement de trois salles de réunion en visioconférence Teams : installation du matériel Logitech, création des comptes, attribution des licences, puis rédaction de la procédure de déploiement et du guide utilisateur.', en: 'Equipped three meeting rooms for Teams video conferencing: installed the Logitech hardware, created the accounts, assigned the licenses, then wrote the deployment procedure and the user guide.' },
        context: { fr: 'Chez QSRP : les salles de réunion devaient permettre de lancer une réunion Teams directement depuis la salle, sans ordinateur portable.', en: 'At QSRP: the meeting rooms needed to start a Teams meeting directly from the room, without a laptop.' },
        goals: { fr: 'Rendre les 3 salles opérationnelles pour la visioconférence et simples à utiliser pour les collaborateurs.', en: 'Make the 3 rooms ready for video conferencing and easy for staff to use.' },
        done: {
            fr: ["Installation et raccordement de la barre vidéo Logitech Rally Bar Huddle (HDMI, réseau) et de la console tactile Logitech Tap IP alimentée en PoE, dans chaque salle", 'Création d’un compte de ressource Microsoft 365 par salle', 'Attribution de la licence Microsoft Teams Rooms Pro', "Initialisation de la caméra par son portail web local (LNA) : mot de passe d'administration, mise à jour CollabOS, choix de la plateforme Microsoft Teams", 'Appairage de la console Tap IP avec la barre vidéo, sur le même réseau (VLAN)', "Tests d'appel et de partage d'écran avant la mise en service", 'Rédaction de la procédure technique de déploiement et d’un guide utilisateur illustré pour les collaborateurs'],
            en: ['Installed and connected the Logitech Rally Bar Huddle video bar (HDMI, network) and the PoE-powered Logitech Tap IP touch console in each room', 'Created one Microsoft 365 resource account per room', 'Assigned the Microsoft Teams Rooms Pro license', 'Set up the camera through its local web portal (LNA): admin password, CollabOS update, Microsoft Teams as the platform', 'Paired the Tap IP console with the video bar on the same network (VLAN)', 'Tested calls and screen sharing before go-live', 'Wrote the technical deployment procedure and an illustrated user guide for staff']
        },
        links: [
            { kind: 'doc', label: { fr: 'Procédure de déploiement (PDF)', en: 'Deployment procedure (PDF, French)' }, href: 'documents/projets/teams-rooms-procedure-deploiement.pdf' },
            { kind: 'doc', label: { fr: 'Guide utilisateur (PDF)', en: 'User guide (PDF, French)' }, href: 'documents/projets/teams-rooms-guide-utilisateur.pdf' }
        ]
    },
    {
        slug: 'comptes-microsoft-365',
        group: 'alternance',
        icon: 'fa-users-gear',
        title: { fr: 'Administration des comptes utilisateurs et des licences Microsoft 365', en: 'Managing Microsoft 365 user accounts and licenses' },
        period: { fr: 'Depuis le 24/08/26', en: 'Since Aug 24, 2026' },
        comps: ['C1', 'C2'],
        techs: [{ fr: 'Centre d’administration Microsoft 365', en: 'Microsoft 365 admin center' }, { fr: 'Licences Microsoft', en: 'Microsoft licenses' }, { fr: 'Comptes utilisateurs', en: 'User accounts' }, 'Microsoft Entra ID', 'Exchange Online'],
        summary: { fr: 'Création, modification et désactivation des comptes utilisateurs et gestion des licences Microsoft 365.', en: 'Creating, updating and disabling user accounts, and managing Microsoft 365 licenses.' },
        context: { fr: 'Chez QSRP : gestion du cycle de vie des comptes (arrivées, départs, changements de poste).', en: 'At QSRP: account lifecycle management (new hires, departures, role changes).' },
        goals: { fr: 'Donner à chaque utilisateur les bons accès et les bonnes licences, sans licence inutilisée.', en: 'Give every user the right access and licenses, with no unused licenses.' },
        done: {
            fr: ['Création des comptes des nouveaux arrivants : domaine de la marque, mot de passe à changer à la première connexion', 'Groupes copiés sur le profil du poste, après validation du pôle avec les RH', 'Création des comptes des restaurants : groupes région et fournisseurs, licence Office 365 E1, registre de suivi', 'Attribution et retrait des licences par groupes (Microsoft 365 E3)', 'Gestion des droits et des boîtes aux lettres partagées', 'Désactivation des comptes au départ des collaborateurs', 'Mise à jour et réécriture de la procédure de gestion des comptes'],
            en: ['Created accounts for new hires: brand mail domain, password to change at first sign-in', "Copied groups from the role's profile, after checking the department with HR", 'Created restaurant accounts: region and supplier groups, Office 365 E1 license, tracking register', 'Assigned and removed licenses through groups (Microsoft 365 E3)', 'Managed permissions and shared mailboxes', 'Disabled accounts when staff left', 'Updated and rewrote the account management procedure']
        },
        links: [
            { kind: 'doc', label: { fr: 'Procédure de gestion des comptes (PDF)', en: 'Account management procedure (PDF, French)' }, href: 'documents/projets/m365-procedure-gestion-comptes.pdf' }
        ]
    },
    {
        slug: 'intune',
        group: 'alternance',
        icon: 'fa-laptop',
        title: { fr: 'Enrôlement des nouveaux postes de travail dans Microsoft Intune', en: 'Enrolling new workstations in Microsoft Intune' },
        period: { fr: 'Depuis le 24/08/26', en: 'Since Aug 24, 2026' },
        comps: ['C1', 'C5'],
        techs: ['Microsoft Intune', 'Microsoft Entra ID', 'Windows', 'Microsoft 365', { fr: 'Gestion de parc', en: 'IT asset management' }],
        summary: { fr: 'Préparation des nouveaux PC (premier démarrage, compte administrateur, mises à jour), jonction à Microsoft Entra ID et inscription dans Intune avant leur remise aux collaborateurs.', en: 'Prepared new PCs (first start-up, admin account, updates), joined them to Microsoft Entra ID and enrolled them in Intune before handing them over to staff.' },
        context: { fr: 'Chez QSRP : arrivée de nouveaux collaborateurs et renouvellement du matériel.', en: 'At QSRP: new staff arriving and hardware renewal.' },
        goals: { fr: "Livrer des postes prêts à l'emploi, conformes et inventoriés.", en: 'Deliver ready-to-use, compliant and inventoried workstations.' },
        done: {
            fr: ["Préparation du poste au premier démarrage : contournement de l'étape réseau (OOBE\\BYPASSNRO), compte administrateur local, mises à jour Windows", 'Nommage des postes par entité pour les retrouver facilement dans Intune', 'Jonction à Microsoft Entra ID et inscription automatique dans Intune', 'Installation des applications', "Connexion du compte de l'utilisateur (code PIN, Microsoft Authenticator) et vérification du bon fonctionnement", "Mise à jour de l'inventaire du parc", "Mise à jour et réécriture de la procédure d'enrôlement de l'équipe, complétée de la préparation du poste"],
            en: ['Prepared each PC at first start-up: skipped the network step (OOBE\\BYPASSNRO), created the local admin account, installed Windows updates', 'Named devices by entity so they are easy to find in Intune', 'Joined devices to Microsoft Entra ID with automatic Intune enrollment', 'Installed the applications', "Signed in the user's account (PIN, Microsoft Authenticator) and checked that everything works", 'Updated the IT asset inventory', "Updated and rewrote the team's enrollment procedure, adding the device preparation steps"]
        },
        links: [
            { kind: 'doc', label: { fr: "Procédure d'enrôlement (PDF)", en: 'Enrollment procedure (PDF, French)' }, href: 'documents/projets/intune-procedure-enrolement.pdf' }
        ]
    },
    {
        slug: 'telephonie',
        group: 'alternance',
        icon: 'fa-phone',
        title: { fr: 'Gestion de la téléphonie : lignes et téléphones', en: 'Telephony management: phone lines and handsets' },
        period: { fr: 'Depuis le 24/08/26', en: 'Since Aug 24, 2026' },
        comps: ['C1', 'C2'],
        techs: [{ fr: 'Téléphonie mobile', en: 'Mobile telephony' }, { fr: 'Gestion de lignes', en: 'Line management' }, { fr: 'Inventaire', en: 'Inventory' }],
        summary: { fr: "Gestion des lignes téléphoniques de l'entreprise, de la création de la ligne au changement de titulaire ou de numéro, et des téléphones.", en: "Managed the company's phone lines, from creating a line to changing its holder or number, as well as the handsets." },
        context: { fr: 'Chez QSRP : demandes liées aux arrivées, départs et changements de poste des collaborateurs.', en: 'At QSRP: requests linked to staff arrivals, departures and role changes.' },
        goals: { fr: 'Fournir à chaque collaborateur une ligne et un téléphone fonctionnels et tenir à jour le suivi des lignes.', en: 'Provide each employee with a working line and phone, and keep line tracking up to date.' },
        done: {
            fr: ['Création de lignes', 'Changements de titulaire et de numéro', 'Préparation et remise des téléphones', 'Résolution des problèmes sur les appareils'],
            en: ['Created phone lines', 'Changed line holders and numbers', 'Prepared and handed over phones', 'Fixed device issues']
        },
        links: []
    },
    {
        slug: 'support-utilisateurs',
        group: 'alternance',
        icon: 'fa-headset',
        title: { fr: 'Support utilisateurs : impression, SharePoint, cloud et matériel', en: 'User support: printing, SharePoint, cloud and hardware' },
        period: { fr: 'Depuis le 24/08/26', en: 'Since Aug 24, 2026' },
        comps: ['C1', 'C2'],
        techs: ['SharePoint', 'OneDrive', { fr: 'Impression', en: 'Printing' }, { fr: 'Écrans', en: 'Screens' }, 'Microsoft 365', 'uniFLOW', 'Microsoft Intune', 'Microsoft Entra ID'],
        summary: { fr: 'Résolution des demandes et incidents des collaborateurs : impression, SharePoint, cloud, écrans en panne.', en: 'Solved staff requests and incidents: printing, SharePoint, cloud storage, faulty screens.' },
        context: { fr: 'Chez QSRP : support informatique des collaborateurs au quotidien.', en: 'At QSRP: day-to-day IT support for staff.' },
        goals: { fr: "Rétablir rapidement le service pour l'utilisateur.", en: 'Restore service quickly for the user.' },
        done: {
            fr: ["Traitement des problèmes d'impression", "Déploiement du client d'impression uniFLOW SmartClient avec Intune : affectation au groupe, suivi et diagnostic des échecs", "Résolution des accès refusés à uniFLOW Online (erreur AADSTS50105) par l'attribution de l'application dans Microsoft Entra ID", 'Accès et partages SharePoint', 'Problèmes de stockage cloud', 'Diagnostic et remplacement des écrans défectueux', 'Mise à jour et réécriture de la procédure uniFLOW'],
            en: ['Fixed printing issues', 'Deployed the uniFLOW SmartClient print client with Intune: group assignment, monitoring and failure troubleshooting', 'Fixed denied access to uniFLOW Online (error AADSTS50105) by assigning the app in Microsoft Entra ID', 'SharePoint access and sharing', 'Cloud storage problems', 'Diagnosed and replaced faulty screens', 'Updated and rewrote the uniFLOW procedure']
        },
        links: [
            { kind: 'doc', label: { fr: 'Procédure uniFLOW (PDF)', en: 'uniFLOW procedure (PDF, French)' }, href: 'documents/projets/uniflow-procedure-deploiement.pdf' }
        ]
    }
];

// Textes de l'interface générés par JavaScript
window.UI = {
    fr: {
        title: 'Aness Khenichil · Portfolio BTS SIO SISR',
        description: "Portfolio BTS SIO option SISR d'Aness Khenichil, alternant IT chez QSRP : réalisations professionnelles, lab E6 interactif (Proxmox, pfSense, DMZ), compétences des Blocs 1 et 2, tableau de synthèse E5 et veille technologique.",
        roles: ['Administration systèmes et réseaux', 'Proxmox · pfSense · Zabbix', 'Microsoft 365 · Intune · Teams Rooms', 'Sécurité Active Directory', 'Réseaux Cisco', 'Support utilisateurs'],
        themeToDark: 'Passer en thème sombre', themeToLight: 'Passer en thème clair',
        motionPause: 'Mettre les animations en pause', motionPlay: 'Relancer les animations',
        menuOpen: 'Ouvrir le menu', menuClose: 'Fermer le menu',
        langSwitch: 'Switch to English',
        all: 'Toutes', formation: 'Formation', alternance: 'Alternance', alternanceTag: 'Alternance QSRP',
        nResults: n => n > 1 ? `${n} réalisations affichées` : `${n} réalisation affichée`,
        compCount: n => n > 1 ? `${n} réalisations` : `${n} réalisation`,
        compShow: n => n > 1 ? `Voir les ${n} réalisations` : 'Voir la réalisation',
        meterLabel: (n, total) => `${n} réalisation${n > 1 ? 's' : ''} sur ${total} mobilise${n > 1 ? 'nt' : ''} cette compétence`,
        meterShort: 'Réalisations concernées', bloc1: 'Bloc 1', bloc2: 'Bloc 2 SISR',
        openSheet: 'Voir la fiche', sheet: 'Fiche',
        context: 'Contexte', goals: 'Objectifs', done: "Ce que j'ai réalisé", skills: 'Compétences mobilisées', tech: 'Technologies', docs: 'Documents',
        noDocs: 'Documents et captures présentés à l’oral.',
        prev: 'Réalisation précédente', next: 'Réalisation suivante', close: 'Fermer',
        of: 'sur',
        tableHead: 'Réalisation professionnelle', period: 'Période', total: 'Total', yes: 'oui',
        feedAll: 'Toute l’actualité', feedTheme: 'Mon thème (AD, rançongiciels)', feedAllSources: 'Toutes les sources',
        feedUpdated: d => `Dernière mise à jour : ${d}`, feedEmpty: 'Aucun article ne correspond.', feedLoading: 'Chargement du fil…', feedError: 'Fil indisponible pour le moment.',
        feedMore: 'Afficher plus', feedSearch: 'Rechercher un article…', themeBadge: 'Mon thème',
        copied: 'Adresse copiée dans le presse-papiers', copyFail: 'Copie impossible : sélectionnez l’adresse',
        viewerTab: 'Nouvel onglet', document: 'Document', prevPic: 'Capture précédente', nextPic: 'Capture suivante',
        termLabel: 'Terminal interactif : tapez une commande puis Entrée',
        offlineStart: 'Enregistrement en cours…',
        offlineProgress: (d, t) => `Enregistrement : ${d} fichiers sur ${t}…`,
        offlineDone: (n, size) => `Disponible hors ligne : ${n} fichiers, ${size}.`,
        offlinePartial: n => `Enregistrement incomplet : ${n} fichier${n > 1 ? 's' : ''} non téléchargé${n > 1 ? 's' : ''}. Réessayez avec une connexion.`,
        offlineSaved: d => `Disponible hors ligne, enregistré le ${d.toLocaleDateString('fr-FR')}.`,
        offlineToast: 'Portfolio enregistré : il s’ouvrira même sans connexion.',
        offlineNo: 'Le mode hors ligne n’est pas disponible dans ce navigateur.',
        offlineNow: 'Hors ligne : la version enregistrée reste consultable.',
        onlineAgain: 'Connexion rétablie.',
        mb: 'Mo'
    },
    en: {
        title: 'Aness Khenichil · BTS SIO SISR Portfolio',
        description: 'Portfolio of Aness Khenichil, IT apprentice at QSRP and BTS SIO student (infrastructure, systems and networks): professional achievements, interactive E6 lab (Proxmox, pfSense, DMZ), Block 1 and 2 skills, summary table and technology watch.',
        roles: ['Systems & network administration', 'Proxmox · pfSense · Zabbix', 'Microsoft 365 · Intune · Teams Rooms', 'Active Directory security', 'Cisco networking', 'User support'],
        themeToDark: 'Switch to dark theme', themeToLight: 'Switch to light theme',
        motionPause: 'Pause animations', motionPlay: 'Play animations',
        menuOpen: 'Open menu', menuClose: 'Close menu',
        langSwitch: 'Passer en français',
        all: 'All', formation: 'Training', alternance: 'Work-study', alternanceTag: 'Work-study · QSRP',
        nResults: n => `${n} achievement${n > 1 ? 's' : ''} shown`,
        compCount: n => `${n} achievement${n > 1 ? 's' : ''}`,
        compShow: n => n > 1 ? `See the ${n} achievements` : 'See the achievement',
        meterLabel: (n, total) => `${n} of ${total} achievements use this skill`,
        meterShort: 'Achievements using it', bloc1: 'Block 1', bloc2: 'Block 2 SISR',
        openSheet: 'View details', sheet: 'Details',
        context: 'Context', goals: 'Goals', done: 'What I did', skills: 'Skills used', tech: 'Technologies', docs: 'Documents',
        noDocs: 'Documents and screenshots shown during the oral exam.',
        prev: 'Previous achievement', next: 'Next achievement', close: 'Close',
        of: 'of',
        tableHead: 'Professional achievement', period: 'Period', total: 'Total', yes: 'yes',
        feedAll: 'All news', feedTheme: 'My topic (AD, ransomware)', feedAllSources: 'All sources',
        feedUpdated: d => `Last update: ${d}`, feedEmpty: 'No matching article.', feedLoading: 'Loading feed…', feedError: 'Feed unavailable right now.',
        feedMore: 'Show more', feedSearch: 'Search articles…', themeBadge: 'My topic',
        copied: 'Address copied to clipboard', copyFail: 'Copy failed: please select the address',
        viewerTab: 'New tab', document: 'Document', prevPic: 'Previous screenshot', nextPic: 'Next screenshot',
        termLabel: 'Interactive terminal: type a command then press Enter',
        offlineStart: 'Saving…',
        offlineProgress: (d, t) => `Saving: ${d} of ${t} files…`,
        offlineDone: (n, size) => `Available offline: ${n} files, ${size}.`,
        offlinePartial: n => `Incomplete: ${n} file${n > 1 ? 's' : ''} could not be downloaded. Try again with a connection.`,
        offlineSaved: d => `Available offline, saved on ${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}.`,
        offlineToast: 'Portfolio saved: it will open even without a connection.',
        offlineNo: 'Offline mode isn’t available in this browser.',
        offlineNow: 'You’re offline: the saved version is still available.',
        onlineAgain: 'Back online.',
        mb: 'MB'
    }
};
