export const filters = [
  { id: 'all', label: 'Tous les pôles (06)' },
  { id: 'pilotage', label: 'Pilotage & Stratégie' },
  { id: 'data', label: 'Data, IA & Ops' },
  { id: 'iot', label: 'IoT Santé & Web' }
]

export const skills = [
  {
    id: 'agile',
    category: 'pilotage',
    tag: 'PILOTAGE // 01',
    accent: '#F43F85', // Rose framboise lumineux
    title: 'Gestion de Projet Agile & Produit',
    desc: 'Cadrage du besoin métier, gestion de backlog, animation de comités hebdomadaires, recettes fonctionnelles et conduite du changement.',
    tags: ['Agile / Scrum', 'Backlog', 'UX/UI', 'Notion', 'Canva', 'Comités'],
    span: 'col-span-2'
  },
  {
    id: 'data-ml',
    category: 'data',
    tag: 'DATA & ML // 02',
    accent: '#9333EA', // Lilas irisé
    title: 'Data Science & Machine Learning',
    desc: 'Modélisation prédictive de flux opérationnels, pipelines de données et applications interactives d’aide à la décision.',
    tags: ['Python', 'LightGBM', 'XGBoost', 'SQLite', 'Streamlit'],
    span: 'col-span-1'
  },
  {
    id: 'iot-health',
    category: 'iot',
    tag: 'IOMT & SANTÉ // 03',
    accent: '#00A8CC', // Bleu sirène
    title: 'IoT Médical & Télémétrie',
    desc: 'Acquisition de signaux physiologiques (SpO2, ECG/BLE), prototypage embarqué et supervision multi-rôles temps réel.',
    tags: ['ESP32 / Arduino', 'MQTT', 'BLE Frames', 'MAX30102', 'Wokwi'],
    span: 'col-span-1'
  },
  {
    id: 'automation',
    category: 'data',
    tag: 'LOW-CODE & OPS // 04',
    accent: '#F43F85',
    title: 'Automatisation & Intranets Métier',
    desc: 'Conception d’outils internes et workflows automatisés divisant par 5 le temps de traitement administratif.',
    tags: ['Make', 'Webhooks', 'Google Workspace', 'Bases de données', 'Formation'],
    span: 'col-span-2'
  },
  {
    id: 'web-seo',
    category: 'iot',
    tag: 'WEB & ACQUISITION // 05',
    accent: '#00A8CC',
    title: 'Développement Web, SEO & SEA',
    desc: 'Refonte complète sous contrainte, cybersécurité applicative, sortie de pénalité algorithmique et campagnes d’acquisition.',
    tags: ['Vue 3 / React', 'TypeScript', 'WordPress / OVH', 'SEO Top 5-10', 'Google Ads'],
    span: 'col-span-2'
  },
  {
    id: 'ai-gov',
    category: 'pilotage',
    tag: 'STRATÉGIE IA // 06',
    accent: '#9333EA',
    title: 'Gouvernance IA & Risques',
    desc: 'Analyse des risques opérationnels, financiers et éthiques liés aux agents autonomes et systèmes critiques.',
    tags: ['Agents IA', 'Éthique & Commandement', 'Audit de risques', 'Recherche MBA'],
    span: 'col-span-1'
  }
]

export const projects = [
  {
    id: 'respiralien',
    code: 'PRJ // 01 — IOMT & E-SANTÉ',
    title: 'RespiraLien — Télésuivi BPCO',
    subtitle: 'Écosystème IoT complet pour le suivi à domicile de patients atteints de bronchopneumopathie chronique.',
    accent: '#00A8CC',
    metrics: [
      { value: 'Temps Réel', label: 'Télémétrie MQTT' },
      { value: '3 Rôles', label: 'Patient / Médecin / Aidant' }
    ],
    stack: ['ESP32', 'MAX30102 & MPU-6050', 'MQTT', 'Node.js / Express', 'React / TypeScript'],
    context: 'Conception et démonstration d’un dispositif médical connecté capable de détecter les signaux faibles de décompensation respiratoire à domicile.',
    architecture: 'Simulation matérielle sur Wokwi couplant un microcontrôleur ESP32 aux capteurs SpO2/FC (MAX30102) et accéléromètre (MPU-6050), transmission via broker MQTT vers une API Node.js/Express alimentant un dashboard multi-vues.',
    deliverables: [
      'Firmware embarqué et décodage de trames biométriques',
      'Architecture API & alertes seuils critiques',
      'Interface web responsive multi-profils & soutenance technique'
    ]
  },
  {
    id: 'sncf',
    code: 'PRJ // 02 — DATA & PRÉDICTION',
    title: 'SNCF — Anticipation des Pics d’Affluence',
    subtitle: 'Pipeline Machine Learning et application décisionnelle pour l’allocation des ressources en gare.',
    accent: '#9333EA',
    metrics: [
      { value: 'LightGBM', label: 'Modèle ensembliste' },
      { value: 'Docker', label: 'Déploiement isolé' }
    ],
    stack: ['Python', 'LightGBM', 'XGBoost', 'SQLite', 'Streamlit', 'Docker'],
    context: 'Permettre aux équipes opérationnelles d’anticiper les variations de charge voyageurs afin d’ajuster les effectifs et la gestion des flux en gare.',
    architecture: 'Ingestion et structuration des historiques dans SQLite, ingénierie de variables temporelles/calendaires, entraînement comparatif LightGBM vs XGBoost et restitution interactive via Streamlit conteneurisé.',
    deliverables: [
      'Pipeline ETL et base de données SQLite optimisée',
      'Modèles prédictifs calibrés sur les pics saisonniers',
      'Application web interactive d’aide à la décision'
    ]
  },
  {
    id: 'flunova',
    code: 'PRJ // 03 — PILOTAGE DIGITAL & OPS',
    title: 'Flunova — Refonte Web, SEO & Automatisations',
    subtitle: 'Pilotage digital à 360° pendant 13 mois au sein d’un bureau d’études thermiques.',
    accent: '#F43F85',
    metrics: [
      { value: '15 → 3 min', label: 'Vérification dossier (-80 %)' },
      { value: 'Top 5–10', label: 'Positions Google France' }
    ],
    stack: ['WordPress / OVH', 'Wordfence', 'Make & Webhooks', 'SEO / SEA', 'Google Low-Code'],
    context: 'Reconstruction d’urgence du site piraté dès la première semaine, levée d’une pénalité Google de 6 mois et digitalisation des processus internes.',
    architecture: 'Sécurisation serveur OVH/Wordfence, refonte UX/SEO complète, déploiement d’un intranet copropriétés et automatisation des contrôles documentaires via Make et webhooks.',
    deliverables: [
      'Sortie de pénalité Google et top 5-10 sur mots-clés stratégiques',
      'Workflow Make divisant par 5 le temps de contrôle client',
      'Formation de la direction et pilotage hebdomadaire'
    ]
  },
  {
    id: 'mba-ia',
    code: 'PRJ // 04 — RECHERCHE & GOUVERNANCE IA',
    title: 'IA Autonome & Robotique de Secours',
    subtitle: 'Thèse exploratoire MBA (horizon 10 ans) & audit des risques liés aux agents IA autonomes.',
    accent: '#9333EA',
    metrics: [
      { value: 'Horizon 10 ans', label: 'Prospective stratégique' },
      { value: 'BNP Paribas', label: 'Étude de cas risques IA' }
    ],
    stack: ['Prospective IA', 'Analyse de Risques', 'Éthique & Commandement', 'Entretiens Experts'],
    context: 'Étude approfondie de la manière dont la prise de décision autonome dans la robotique de sauvetage transforme la chaîne de commandement et la responsabilité juridique.',
    architecture: 'Croisement d’une revue de littérature académique (Livrable 2 validé), d’une campagne d’entretiens d’experts jusqu’en mars 2027 et d’analyses de risques asymétriques appliquées à la finance.',
    deliverables: [
      'Cadre théorique et protocole méthodologique complet',
      'Soutenance sur la gouvernance des agents IA (cas BNP Paribas)',
      'Cartographie des risques opérationnels et éthiques'
    ]
  }
]