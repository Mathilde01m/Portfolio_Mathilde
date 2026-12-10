export const recruiterChallenges = [
  {
    id: 'pilotage-com',
    label: 'Pilotage Digital & Com',
    eyebrow: 'ENJEU // VISIBILITÉ, PRODUIT & COMMUNICATION',
    accent: '#F43F85',
    headline: 'Structurer votre stratégie digitale, piloter vos refontes et fédérer vos audiences.',
    pitch:
      'De la reconstruction complète d’un site pénalisé jusqu’au Top 5–10 Google France à la conception de campagnes primées au niveau national (2e place Com’Handicap), je pilote vos projets web et éditoriaux en méthode Agile.',
    highlightKpi: 'Top 5–10 SEO France & 2e prix national Com’Handicap',
    contactTopic: 'Opportunité Alternance / Stage — Pilotage Digital & Com',
    projectIds: ['flunova', 'com-handicap', 'neotravel']
  },
  {
    id: 'ops-automation',
    label: 'Automatisation & Ops',
    eyebrow: 'ENJEU // PRODUCTIVITÉ & OUTILS MÉTIER',
    accent: '#F43F85',
    headline: 'Éliminer les tâches répétitives et fluidifier vos processus internes.',
    pitch:
      'J’identifie les goulets d’étranglement opérationnels pour concevoir des outils métier sur mesure (CRM, intranets) et des workflows automatisés (Make, Webhooks) qui réduisent drastiquement le temps de traitement administratif.',
    highlightKpi: '÷ 5 sur le temps de vérification dossier (-80 %)',
    contactTopic: 'Opportunité Alternance / Stage — Automatisation & Ops',
    projectIds: ['flunova', 'pipline-crm', 'moodly']
  },
  {
    id: 'data-ai',
    label: 'Data, ML & Agents IA',
    eyebrow: 'ENJEU // PRÉDICTION, IA APPLIQUÉE & GOUVERNANCE',
    accent: '#9333EA',
    headline: 'Transformer vos données en prédictions fiables et en assistants intelligents.',
    pitch:
      'Je développe des pipelines prédictifs (LightGBM, XGBoost), des interfaces décisionnelles et des agents IA connectés à des données temps réel (MCP), tout en cadrant les risques opérationnels et éthiques.',
    highlightKpi: 'Modèles ensemblistes & Agents IA connectés (MCP)',
    contactTopic: 'Opportunité Alternance / Stage — Data & IA',
    projectIds: ['hephaestus-ia', 'sncf', 'mba-ia']
  },
  {
    id: 'iot-health',
    label: 'IoT Médical & E-Santé',
    eyebrow: 'ENJEU // DISPOSITIFS CONNECTÉS & PARCOURS DE SOIN',
    accent: '#00A8CC',
    headline: 'Prototyper et piloter des solutions connectées au service des patients et soignants.',
    pitch:
      'Spécialisée en MBA2 IoMT à Epitech, je relie les besoins cliniques à l’ingénierie embarquée (ESP32, capteurs biométriques, télémétrie MQTT/BLE) pour concevoir des plateformes de télésuivi intuitives.',
    highlightKpi: 'Prototypage complet capteur biométrique → interface clinique',
    contactTopic: 'Opportunité Alternance / Stage — IoT Santé & E-Santé',
    projectIds: ['respiralien', 'ehpad-malaise', 'post-op']
  }
]

export const skillFilters = [
  { id: 'all', label: 'Toutes les compétences (10)' },
  { id: 'pilotage', label: 'Pilotage & Stratégie' },
  { id: 'data', label: 'Data, IA & Automatisation' },
  { id: 'iot', label: 'IoT Santé & Embarqué' },
  { id: 'dev', label: 'Web, Mobile & SEO' }
]

export const allSkills = [
  {
    id: 'agile-pm',
    category: 'pilotage',
    tag: 'PILOTAGE // 01',
    accent: '#F43F85',
    title: 'Gestion de Projet Agile & Produit',
    level: 'Avancé',
    desc: 'Cadrage stratégique, rédaction de cahiers des charges, priorisation de backlog, animation de comités hebdomadaires, recettes fonctionnelles et conduite du changement auprès des directions.',
    tags: ['Agile / Scrum', 'Backlog Management', 'Cadrage & Recette', 'Notion', 'Formation équipes'],
    span: 'col-span-2'
  },
  {
    id: 'data-ml',
    category: 'data',
    tag: 'DATA, ML & AGENTS IA // 02',
    accent: '#9333EA',
    title: 'Machine Learning, Agents IA & MCP',
    level: 'Opérationnel',
    desc: 'Conception d’agents IA locaux connectés à des outils temps réel (protocole MCP, APIs, scraping) et entraînement de modèles prédictifs pour l’aide à la décision.',
    tags: ['Python', 'Agents IA & MCP', 'LightGBM & XGBoost', 'Web Scraping', 'Open Data'],
    span: 'col-span-1'
  },
  {
    id: 'iot-medical',
    category: 'iot',
    tag: 'IOMT & SANTÉ // 03',
    accent: '#00A8CC',
    title: 'IoT Médical & Capteurs Biométriques',
    level: 'Spécialisation MBA2',
    desc: 'Prototypage de dispositifs connectés de télésuivi (SpO2, fréquence cardiaque, détection de malaises en EHPAD et suivi post-opératoire).',
    tags: ['ESP32 / Arduino', 'MAX30102 (SpO2)', 'MPU-6050', 'Wokwi', 'Architecture IoMT'],
    span: 'col-span-1'
  },
  {
    id: 'automation-ops',
    category: 'data',
    tag: 'LOW-CODE & CRM // 04',
    accent: '#F43F85',
    title: 'Automatisation de Workflows, CRM & Intranets',
    level: 'Avancé',
    desc: 'Conception de CRM sur mesure (Pipline), d’outils métier et de workflows automatisés divisant par 5 le temps de traitement administratif.',
    tags: ['CRM Sur Mesure', 'Make', 'Webhooks & API REST', 'Google Workspace Low-Code', 'Intranet'],
    span: 'col-span-2'
  },
  {
    id: 'telemetry-ble',
    category: 'iot',
    tag: 'PROTOCOLES // 05',
    accent: '#00A8CC',
    title: 'Télémétrie MQTT & Bluetooth Low Energy',
    level: 'Opérationnel',
    desc: 'Communication machine-to-machine légère et décodage de trames hexadécimales BLE (Heart Rate Measurement, intervalles RR) pour la santé connectée.',
    tags: ['MQTT Broker', 'Bluetooth Low Energy (BLE)', 'Décodage Hexa / RR', 'Edge Telemetry'],
    span: 'col-span-1'
  },
  {
    id: 'fullstack-dev',
    category: 'dev',
    tag: 'DÉVELOPPEMENT // 06',
    accent: '#00A8CC',
    title: 'Développement Web, Mobile iOS & APIs',
    level: 'Prototypage rapide',
    desc: 'Création d’applications web et mobiles (Moby, Moodly, NeoTravel, HEPHAESTUS), tableaux de bord multi-rôles et APIs REST connectées.',
    tags: ['Vue 3', 'React / TypeScript', 'Mobile iOS', 'Node.js / Express', 'Streamlit', 'SQLite'],
    span: 'col-span-2'
  },
  {
    id: 'web-seo-sea',
    category: 'dev',
    tag: 'ACQUISITION & CMS // 07',
    accent: '#F43F85',
    title: 'Refonte Web, Cybersécurité & SEO / SEA',
    level: 'Avancé',
    desc: 'Reconstruction complète de sites sous contrainte, durcissement sécurité, levée de pénalités Google et pilotage de campagnes d’acquisition.',
    tags: ['WordPress / OVH', 'Wordfence Security', 'SEO Top 5–10', 'Google Ads (SEA)', 'Rédaction Web'],
    span: 'col-span-2'
  },
  {
    id: 'ai-governance',
    category: 'pilotage',
    tag: 'GOUVERNANCE IA // 08',
    accent: '#9333EA',
    title: 'Éthique, Risques & Prospective IA',
    level: 'Recherche MBA',
    desc: 'Audit des risques asymétriques (financiers, opérationnels, juridiques) liés aux agents IA autonomes et systèmes critiques de secours.',
    tags: ['Agents IA Autonomes', 'Analyse de Risques', 'Responsabilité & Éthique', 'Prospective 10 ans'],
    span: 'col-span-1'
  },
  {
    id: 'devops-tools',
    category: 'dev',
    tag: 'ENVIRONNEMENT // 09',
    accent: '#9333EA',
    title: 'Conteneurisation, Versioning & Déploiement',
    level: 'Opérationnel',
    desc: 'Isolation d’applications Data/Web sous Docker, gestion de branches Git/GitHub via SSH et déploiement continu sur Vercel.',
    tags: ['Docker Desktop', 'Git & GitHub (SSH)', 'Vercel CI/CD', 'VS Code', 'PowerShell'],
    span: 'col-span-1'
  },
  {
    id: 'design-comm',
    category: 'pilotage',
    tag: 'DESIGN & COM // 10',
    accent: '#F43F85',
    title: 'UX/UI Design, Identité & Communication',
    level: 'Avancé',
    desc: 'Maquettage d’interfaces ergonomiques, identité visuelle, communication institutionnelle et campagnes de sensibilisation (lauréate Com’Handicap).',
    tags: ['UX/UI Prototyping', 'Tailwind CSS', 'Canva', 'Stratégie Social Media', 'Communication Inclusive'],
    span: 'col-span-2'
  }
]

export const projectFilters = [
  { id: 'all', label: 'Tous les projets (13)' },
  { id: 'iot', label: 'IoT Santé (03)' },
  { id: 'data', label: 'Data & IA (04)' },
  { id: 'digital', label: 'Web, Mobile & Ops (06)' }
]

export const projects = [
  {
    id: 'respiralien',
    category: 'iot',
    code: 'PRJ // 01 — IOMT & E-SANTÉ',
    title: 'RespiraLien — Télésuivi BPCO à Domicile',
    subtitle: 'Écosystème IoT médical de bout en bout pour le suivi des patients atteints de bronchopneumopathie chronique.',
    accent: '#00A8CC',
    repoUrl: 'https://github.com/NathanBvn/Projet1_Sp-_Sant-_MBA2',
    metrics: [
      { value: 'Temps Réel', label: 'Télémétrie MQTT' },
      { value: '3 Rôles', label: 'Patient / Médecin / Aidant' }
    ],
    stack: ['ESP32', 'MAX30102 & MPU-6050', 'MQTT', 'Node.js / Express', 'React / TypeScript'],
    context: 'Concevoir et démontrer un dispositif connecté capable de détecter précocement les signes de décompensation respiratoire chez les patients BPCO à domicile.',
    architecture: 'Simulation matérielle sur Wokwi couplant un microcontrôleur ESP32 aux capteurs optiques SpO2/FC (MAX30102) et accéléromètre (MPU-6050), envoi via broker MQTT vers un backend Node.js/Express alimentant un tableau de bord multi-vues.',
    deliverables: [
      'Firmware embarqué et traitement des flux biométriques',
      'Architecture API & système d’alertes sur seuils critiques',
      'Dashboard web responsive multi-profils & soutenance technique'
    ]
  },
  {
    id: 'hephaestus-ia',
    category: 'data',
    code: 'PRJ // 02 — AGENT IA & MCP',
    title: 'Projet HEPHAESTUS — Agent IA d’Orientation',
    subtitle: 'Assistant intelligent d’aide à la recherche d’études combinant un agent IA local et un système d’outils MCP temps réel.',
    accent: '#9333EA',
    repoUrl: 'https://github.com/Mathilde01m/HEPHAESTUS',
    metrics: [
      { value: 'Agent + MCP', label: 'Outils & APIs temps réel' },
      { value: 'React + Python', label: 'Architecture Full-Stack' }
    ],
    stack: ['React', 'Python', 'Agent IA Local', 'MCP (Model Context Protocol)', 'Web Scraping', 'APIs Temps Réel'],
    context: 'Faciliter l’orientation académique des étudiants en leur permettant d’interroger en langage naturel des données de formations actualisées en continu.',
    architecture: 'Frontend conversationnel en React connecté à un backend Python orchestrant un agent IA local et un serveur d’outils MCP (Model Context Protocol) capable d’exécuter des requêtes API et du scraping ciblé en temps réel.',
    deliverables: [
      'Orchestration d’un agent IA local avec appels d’outils dynamiques (MCP)',
      'Connecteurs de collecte temps réel (APIs éducatives & scraping)',
      'Interface web réactive en React dédiée à l’exploration des cursus'
    ]
  },
  {
    id: 'ehpad-malaise',
    category: 'iot',
    code: 'PRJ // 03 — IOMT & GÉRIATRIE',
    title: 'Détection de Malaises en EHPAD',
    subtitle: 'Système d’alerte connectée pour la surveillance préventive et la sécurité des résidents en établissement.',
    accent: '#00A8CC',
    repoUrl: 'https://github.com/Mathilde01m/Detection_malaise_EHPAD',
    metrics: [
      { value: 'Alerte < 2s', label: 'Détection d’anomalie' },
      { value: 'EHPAD', label: 'Aide aux soignants' }
    ],
    stack: ['IoT Santé', 'Capteurs Inertiels & Cardio', 'Alerting Temps Réel', 'Prototypage'],
    context: 'Réduire le délai d’intervention du personnel soignant en EHPAD lors de chutes ou de malaises brutaux chez les résidents.',
    architecture: 'Acquisition continue des paramètres physiologiques et de mouvement, détection de seuils critiques et remontée instantanée d’alertes vers le poste de soins.',
    deliverables: [
      'Logique de détection de malaise et filtrage des faux positifs',
      'Système de notification prioritaire pour les équipes soignantes',
      'Démonstrateur fonctionnel orienté terrain'
    ]
  },
  {
    id: 'post-op',
    category: 'iot',
    code: 'PRJ // 04 — E-SANTÉ & SUIVI CHIRURGICAL',
    title: 'Monitoring Post-Opératoire',
    subtitle: 'Plateforme de suivi des constantes et de récupération patient après intervention chirurgicale.',
    accent: '#00A8CC',
    repoUrl: 'https://github.com/Mathilde01m/monitoring-post-operatoire',
    metrics: [
      { value: 'Suivi Continu', label: 'Constantes vitales' },
      { value: 'Sécurisé', label: 'Parcours ambulatoire' }
    ],
    stack: ['IoT Médical', 'Data Santé', 'Interface Clinique', 'Télémétrie'],
    context: 'Sécuriser le retour à domicile après chirurgie en permettant aux équipes médicales de suivre l’évolution des paramètres vitaux du patient.',
    architecture: 'Centralisation des mesures biométriques post-opératoires, visualisation des tendances de récupération et déclenchement d’alertes en cas de complication.',
    deliverables: [
      'Tableau de bord de suivi des constantes post-opératoires',
      'Indicateurs d’évolution et seuils de vigilance clinique',
      'Architecture collaborative orientée parcours de soin'
    ]
  },
  {
    id: 'hackathon-elysee',
    category: 'data',
    code: 'PRJ // 05 — HACKATHON ÉLYSÉE & OPEN DATA',
    title: 'Hackathon Élysée — Radar Épidémiologique COVID',
    subtitle: 'Interface temps réel connectée aux données publiques de l’État pour estimer les populations à risque et les besoins vaccinals.',
    accent: '#9333EA',
    repoUrl: 'https://github.com/Mathilde01m/Hackaton_elysee',
    metrics: [
      { value: 'Live Data', label: 'Flux Open Data État' },
      { value: 'Santé Publique', label: 'Scoring vulnérabilité' }
    ],
    stack: ['Open Data Gouvernement', 'Python / Data', 'Visualisation Temps Réel', 'Scoring Risque'],
    context: 'Exploiter en direct les jeux de données officiels de l’État afin d’offrir une lecture territoriale des personnes vulnérables au COVID-19 et d’anticiper les besoins en vaccination.',
    architecture: 'Connexion aux APIs et jeux de données publics nationaux, croisement démographique et sanitaire pour modéliser les zones prioritaires et restituer une interface cartographique/analytique en direct.',
    deliverables: [
      'Pipeline d’ingestion en direct des données officielles de l’État',
      'Modèle d’estimation des populations sensibles et besoins vaccinaux',
      'Interface décisionnelle de pilotage sanitaire'
    ]
  },
  {
    id: 'sncf',
    category: 'data',
    code: 'PRJ // 06 — DATA & MACHINE LEARNING',
    title: 'SNCF — Anticipation des Pics d’Affluence',
    subtitle: 'Pipeline prédictif Machine Learning et application décisionnelle pour l’allocation des ressources en gare.',
    accent: '#9333EA',
    metrics: [
      { value: 'LightGBM', label: 'Modèle ensembliste' },
      { value: 'Docker', label: 'Déploiement isolé' }
    ],
    stack: ['Python', 'LightGBM', 'XGBoost', 'SQLite', 'Streamlit', 'Docker'],
    context: 'Aider les équipes opérationnelles à anticiper les variations de flux voyageurs afin d’optimiser les effectifs et l’accueil en gare.',
    architecture: 'Structuration des historiques dans SQLite, ingénierie de variables temporelles/calendaires, benchmark LightGBM vs XGBoost et restitution interactive via Streamlit conteneurisé sous Docker.',
    deliverables: [
      'Pipeline ETL et base de données SQLite optimisée',
      'Modèles prédictifs calibrés sur les pics saisonniers et horaires',
      'Application web interactive d’aide à la décision opérationnelle'
    ]
  },
  {
    id: 'mba-ia',
    category: 'data',
    code: 'PRJ // 07 — RECHERCHE & GOUVERNANCE IA',
    title: 'IA Autonome & Robotique de Secours',
    subtitle: 'Thèse exploratoire MBA (horizon 10 ans) & audit des risques liés aux agents IA autonomes.',
    accent: '#9333EA',
    metrics: [
      { value: 'Horizon 10 ans', label: 'Prospective stratégique' },
      { value: 'BNP Paribas', label: 'Étude de cas risques IA' }
    ],
    stack: ['Prospective IA', 'Analyse de Risques', 'Éthique & Commandement', 'Entretiens Experts'],
    context: 'Analyser comment l’autonomie décisionnelle dans la robotique de sauvetage transforme la chaîne de commandement, la responsabilité juridique et la gouvernance.',
    architecture: 'Revue de littérature académique (Livrable 2 validé), campagne d’entretiens d’experts jusqu’en mars 2027 et analyse des risques asymétriques appliquée au secteur bancaire.',
    deliverables: [
      'Cadre théorique et protocole méthodologique complet',
      'Soutenance sur la gouvernance des agents IA (cas BNP Paribas)',
      'Cartographie des risques opérationnels, financiers et éthiques'
    ]
  },
  {
    id: 'pipline-crm',
    category: 'digital',
    code: 'PRJ // 08 — PRODUIT & CRM SUR MESURE',
    title: 'Pipline — CRM Métier Sur Mesure',
    subtitle: 'Conception et développement d’un outil CRM personnalisé pour le suivi commercial et la gestion de pipeline.',
    accent: '#F43F85',
    repoUrl: 'https://github.com/Mathilde01m/pipline',
    metrics: [
      { value: '100 % Custom', label: 'Architecture dédiée' },
      { value: 'Pipeline Ops', label: 'Suivi leads & clients' }
    ],
    stack: ['Développement Web', 'Architecture Base de Données', 'UX Métier', 'Gestion de Pipeline'],
    context: 'Remplacer les suivis dispersés par une interface CRM légère, ergonomique et adaptée aux processus réels de prospection et de suivi client.',
    architecture: 'Modélisation des étapes du cycle de vente, création des vues de suivi par statut, gestion des fiches contacts et automatisation des relances.',
    deliverables: [
      'Interface de gestion de pipeline commercial visuel',
      'Base de données structurée des prospects et opportunités',
      'Parcours utilisateur optimisé pour la productivité quotidienne'
    ]
  },
  {
    id: 'moodly',
    category: 'digital',
    code: 'PRJ // 09 — APPLICATION, API & DATA',
    title: 'Moodly — Écosystème Suivi Bien-Être',
    subtitle: 'Application connectée couplée à une API REST dédiée et à un module d’analyse de données utilisateurs.',
    accent: '#F43F85',
    repoUrl: 'https://github.com/Mathilde01m/Moodly_COD',
    metrics: [
      { value: 'Full-Stack', label: 'App + API + Data' },
      { value: 'UX Soignée', label: 'Suivi quotidien intuitif' }
    ],
    stack: ['Développement Applicatif', 'API REST', 'Structuration Data', 'UX/UI Design'],
    context: 'Offrir une interface fluide et engageante permettant aux utilisateurs de suivre leur état émotionnel et d’en visualiser l’évolution dans le temps.',
    architecture: 'Architecture modulaire séparant l’interface client, une API REST dédiée aux échanges de données et une couche de traitement analytique.',
    deliverables: [
      'Application interactive de saisie et visualisation',
      'API backend structurée pour la gestion des entrées',
      'Module d’exploitation et de synthèse des données'
    ]
  },
  {
    id: 'neotravel',
    category: 'digital',
    code: 'PRJ // 10 — PLATEFORME WEB & TOURISME',
    title: 'NeoTravel — Planification de Voyages',
    subtitle: 'Plateforme web conçue pour simplifier la découverte de destinations et l’organisation d’itinéraires.',
    accent: '#F43F85',
    repoUrl: 'https://github.com/Yioux37/Neotravel',
    metrics: [
      { value: 'Expérience UX', label: 'Parcours voyageur fluide' },
      { value: 'Web App', label: 'Architecture collaborative' }
    ],
    stack: ['Développement Web', 'UX/UI Design', 'Intégration Frontend', 'Travail Collaboratif Git'],
    context: 'Centraliser l’inspiration et la préparation de séjours au sein d’une interface web moderne, claire et responsive.',
    architecture: 'Conception des parcours de recherche, structuration des fiches destinations et développement collaboratif via GitHub.',
    deliverables: [
      'Interface web responsive orientée découverte et planification',
      'Parcours utilisateur ergonomique multi-écrans',
      'Code source collaboratif versionné sur GitHub'
    ]
  },
  {
    id: 'moby-ios',
    category: 'digital',
    code: 'PRJ // 11 — MOBILE IOS & MOBILITÉ DURABLE',
    title: 'Moby — App iPhone Recharge & Commerces Locaux',
    subtitle: 'Application iOS de localisation de bornes de recharge électrique couplée aux commerçants de proximité.',
    accent: '#F43F85',
    repoUrl: 'https://github.com/Mathilde01m/Moby',
    metrics: [
      { value: 'iOS / iPhone', label: 'Application mobile' },
      { value: 'Local + EV', label: 'Synergie commerçants' }
    ],
    stack: ['iOS Mobile', 'Géolocalisation', 'Écomobilité', 'Partenariats Locaux', 'UX Mobile'],
    context: 'Valoriser le temps d’attente lors de la recharge d’un véhicule électrique en connectant les conducteurs aux commerçants partenaires situés à proximité immédiate.',
    architecture: 'Détection géographique des points de charge disponibles sur iPhone, couplage avec une carte interactive des commerces alentours et offres dédiées pendant le temps de charge.',
    deliverables: [
      'Application iPhone de recherche et navigation vers bornes EV',
      'Module de mise en avant des commerçants de proximité',
      'Expérience mobile pensée pour l’usage en mobilité'
    ]
  },
  {
    id: 'flunova',
    category: 'digital',
    code: 'PRJ // 12 — PILOTAGE DIGITAL & OPS',
    title: 'Flunova — Refonte Web, SEO & Automatisations',
    subtitle: 'Pilotage digital à 360° pendant 13 mois au sein d’un bureau d’études thermiques.',
    accent: '#F43F85',
    metrics: [
      { value: '15 → 3 min', label: 'Vérification dossier (-80 %)' },
      { value: 'Top 5–10', label: 'Positions Google France' }
    ],
    stack: ['WordPress / OVH', 'Wordfence', 'Make & Webhooks', 'SEO / SEA', 'Google Low-Code'],
    context: 'Reconstruction d’urgence du site piraté dès la première semaine, sortie d’une pénalité Google de 6 mois et automatisation des processus internes.',
    architecture: 'Sécurisation serveur OVH/Wordfence, refonte UX/SEO complète, création d’un intranet copropriétés et automatisation des contrôles clients via Make et webhooks.',
    deliverables: [
      'Sortie de pénalité Google et classement Top 5–10 France',
      'Workflow Make divisant par 5 le temps de contrôle documentaire',
      'Formation de la direction et pilotage hebdomadaire'
    ]
  },
  {
    id: 'com-handicap',
    category: 'digital',
    code: 'PRJ // 13 — COMMUNICATION & IMPACT',
    title: 'Concours National Com’Handicap — 2e Place',
    subtitle: 'Conception d’une campagne de communication créative et inclusive autour du handicap en entreprise.',
    accent: '#F43F85',
    metrics: [
      { value: '2e Place', label: 'Podium National 2023' },
      { value: '360°', label: 'Stratégie & Création' }
    ],
    stack: ['Stratégie de Communication', 'Storytelling', 'Direction Artistique', 'Sensibilisation'],
    context: 'Déconstruire les préjugés liés au handicap au travail grâce à une approche créative percutante, accessible et fédératrice.',
    architecture: 'Définition du positionnement éditorial, création des supports visuels et présentation devant un jury de professionnels de la communication et du handicap.',
    deliverables: [
      'Concept créatif et plan de déploiement multi-supports',
      'Supports visuels et messages clés de sensibilisation',
      'Pitch final récompensé par la 2e place du concours'
    ]
  }
]

export const timelineItems = [
  {
    type: 'experience',
    period: 'AOÛT 2025 — SEPT. 2026 (13 MOIS)',
    badge: 'Alternance',
    accent: '#F43F85',
    title: 'Chef de Projet Digital — Flunova',
    desc: 'Pilotage de la stratégie digitale d’un bureau d’études thermiques : reconstruction complète du site WordPress après piratage, levée d’une pénalité Google (Top 5–10 SEO France), gestion Google Ads/réseaux sociaux et création d’automatisations Make divisant par 5 le temps de vérification des dossiers clients.'
  },
  {
    type: 'education',
    period: '2025 — 2027 • EPITECH LYON',
    badge: 'MBA2 / Bac+5',
    accent: '#00A8CC',
    title: 'MBA2 IoT Médical & Data (IoMT / Santé)',
    desc: 'Spécialisation à la croisée des dispositifs médicaux connectés, de la science des données et du management de projets innovants. Rédaction d’une thèse exploratoire sur l’IA décisionnelle autonome dans la robotique de secours à horizon 10 ans.'
  },
  {
    type: 'award',
    period: '2023 • DISTINCTION NATIONALE',
    badge: '2e Place / Podium',
    accent: '#9333EA',
    title: 'Lauréate — 2e Place au Concours Com’Handicap',
    desc: 'Distinction obtenue lors du concours national Com’Handicap pour la conception et la soutenance d’une campagne de communication inclusive visant à sensibiliser et faire évoluer le regard sur le handicap en milieu professionnel.'
  }
]