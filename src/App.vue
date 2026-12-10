<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { filters, skills, projects } from './data/portfolioData.js'

const activeFilter = ref('all')
const selectedProject = ref(null)
const showVercelModal = ref(false)
const mobileMenuOpen = ref(false)
const copiedConfig = ref(false)
const mouse = ref({ x: 600, y: 300 })

const filters = [
  { id: 'all', label: 'Tous les pôles (06)' },
  { id: 'pilotage', label: 'Pilotage & Stratégie' },
  { id: 'data', label: 'Data, IA & Ops' },
  { id: 'iot', label: 'IoT Santé & Web' }
]

const skills = [
  {
    id: 'agile',
    category: 'pilotage',
    tag: 'PILOTAGE // 01',
    accent: '#CCFF00',
    title: 'Gestion de Projet Agile & Produit',
    desc: 'Cadrage du besoin métier, gestion de backlog, animation de comités hebdomadaires, recettes fonctionnelles et conduite du changement.',
    tags: ['Agile / Scrum', 'Backlog', 'UX/UI', 'Notion', 'Canva', 'Comités'],
    span: 'col-span-2'
  },
  {
    id: 'data-ml',
    category: 'data',
    tag: 'DATA & ML // 02',
    accent: '#8B5CF6',
    title: 'Data Science & Machine Learning',
    desc: 'Modélisation prédictive de flux opérationnels, pipelines de données et applications interactives d’aide à la décision.',
    tags: ['Python', 'LightGBM', 'XGBoost', 'SQLite', 'Streamlit'],
    span: 'col-span-1'
  },
  {
    id: 'iot-health',
    category: 'iot',
    tag: 'IOMT & SANTÉ // 03',
    accent: '#00F0FF',
    title: 'IoT Médical & Télémétrie',
    desc: 'Acquisition de signaux physiologiques (SpO2, ECG/BLE), prototypage embarqué et supervision multi-rôles temps réel.',
    tags: ['ESP32 / Arduino', 'MQTT', 'BLE Frames', 'MAX30102', 'Wokwi'],
    span: 'col-span-1'
  },
  {
    id: 'automation',
    category: 'data',
    tag: 'LOW-CODE & OPS // 04',
    accent: '#CCFF00',
    title: 'Automatisation & Intranets Métier',
    desc: 'Conception d’outils internes et workflows automatisés divisant par 5 le temps de traitement administratif.',
    tags: ['Make', 'Webhooks', 'Google Workspace', 'Bases de données', 'Formation'],
    span: 'col-span-2'
  },
  {
    id: 'web-seo',
    category: 'iot',
    tag: 'WEB & ACQUISITION // 05',
    accent: '#00F0FF',
    title: 'Développement Web, SEO & SEA',
    desc: 'Refonte complète sous contrainte, cybersécurité applicative, sortie de pénalité algorithmique et campagnes d’acquisition.',
    tags: ['Vue 3 / React', 'TypeScript', 'WordPress / OVH', 'SEO Top 5-10', 'Google Ads'],
    span: 'col-span-2'
  },
  {
    id: 'ai-gov',
    category: 'pilotage',
    tag: 'STRATÉGIE IA // 06',
    accent: '#8B5CF6',
    title: 'Gouvernance IA & Risques',
    desc: 'Analyse des risques opérationnels, financiers et éthiques liés aux agents autonomes et systèmes critiques.',
    tags: ['Agents IA', 'Éthique & Commandement', 'Audit de risques', 'Recherche MBA'],
    span: 'col-span-1'
  }
]

const filteredSkills = computed(() => {
  if (activeFilter.value === 'all') return skills
  return skills.filter((s) => s.category === activeFilter.value)
})

const projects = [
  {
    id: 'respiralien',
    code: 'PRJ // 01 — IOMT & E-SANTÉ',
    title: 'RespiraLien — Télésuivi BPCO',
    subtitle: 'Écosystème IoT complet pour le suivi à domicile de patients atteints de bronchopneumopathie chronique.',
    accent: '#00F0FF',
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
    accent: '#8B5CF6',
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
    accent: '#CCFF00',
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
    accent: '#8B5CF6',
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

const vercelConfigJson = `{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}`

const copyVercelConfig = () => {
  navigator.clipboard?.writeText(vercelConfigJson)
  copiedConfig.value = true
  setTimeout(() => (copiedConfig.value = false), 2200)
}

const handleMouseMove = (e) => {
  mouse.value = { x: e.clientX, y: e.clientY }
}

const handleKeydown = (e) => {
  if (e.key === 'Escape') {
    selectedProject.value = null
    showVercelModal.value = false
    mobileMenuOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('mousemove', handleMouseMove, { passive: true })
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', handleMouseMove)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="portfolio-root">
    <!-- Couches atmosphériques -->
    <div class="bg-grid" aria-hidden="true"></div>
    <div
      class="cursor-glow"
      aria-hidden="true"
      :style="{
        background: `radial-gradient(650px circle at ${mouse.x}px ${mouse.y}px, rgba(0, 240, 255, 0.065), rgba(204, 255, 0, 0.03) 35%, transparent 70%)`
      }"
    ></div>

    <!-- Navigation -->
    <header class="navbar">
      <div class="container nav-inner">
        <a href="#top" class="brand">
          <span class="brand-dot"></span>
          <span>M.DE_OLIVEIRA</span>
          <span class="brand-version">v2026.VUE3</span>
        </a>

        <nav class="nav-links" aria-label="Navigation principale">
          <a href="#expertises">Compétences</a>
          <a href="#projets">Réalisations</a>
          <a href="#parcours">Parcours</a>
          <button class="nav-pill" @click="showVercelModal = true">
            <span class="vercel-triangle">▲</span> Vercel Ready
          </button>
          <a href="#contact" class="btn-nav-cta">Me contacter</a>
        </nav>

        <button
          class="mobile-toggle"
          @click="mobileMenuOpen = !mobileMenuOpen"
          :aria-expanded="mobileMenuOpen"
          aria-label="Menu"
        >
          {{ mobileMenuOpen ? '✕' : '☰' }}
        </button>
      </div>

      <div v-if="mobileMenuOpen" class="mobile-drawer">
        <a href="#expertises" @click="mobileMenuOpen = false">Compétences</a>
        <a href="#projets" @click="mobileMenuOpen = false">Réalisations</a>
        <a href="#parcours" @click="mobileMenuOpen = false">Parcours</a>
        <button class="mobile-vercel-btn" @click="showVercelModal = true; mobileMenuOpen = false">
          ▲ Architecture Vercel
        </button>
        <a href="#contact" class="btn-primary mobile-cta" @click="mobileMenuOpen = false">Me contacter</a>
      </div>
    </header>

    <main id="top">
      <!-- HERO SECTION -->
      <section class="hero container">
        <div class="hero-grid">
          <div class="hero-copy">
            <div class="status-badge">
              <span class="pulse-dot"></span>
              <span>DISPONIBLE — ALTERNANCE / STAGE FIN D'ÉTUDES (JUSQU'À SEPT. 2027) • LYON & REMOTE</span>
            </div>

            <h1 class="hero-title">
              Profil <span class="text-acid">hybride</span> entre
              <span class="text-cyan">pilotage digital</span>,
              Data/IA & <span class="text-outline">IoT Santé</span>.
            </h1>

            <p class="hero-lead">
              Je suis <strong>Mathilde De Oliveira</strong>, étudiante en <strong>MBA2 IoT Médical & Data à Epitech</strong>.
              Je relie la vision stratégique et communicationnelle au prototypage technique concret — de la
              télémétrie biomédicale aux pipelines Machine Learning et automatisations métier.
            </p>

            <div class="hero-actions">
              <a href="#projets" class="btn-primary">
                Explorer mes réalisations <span aria-hidden="true">↗</span>
              </a>
              <button class="btn-secondary" @click="showVercelModal = true">
                ▲ Déploiement Vue 3 & Vercel
              </button>
            </div>
          </div>

          <!-- Carte Télémétrie / Identité -->
          <aside class="telemetry-card" aria-label="Synthèse de profil">
            <div class="telemetry-header">
              <span class="mono-label">SYS.PROFILE // LYON_FR</span>
              <span class="status-pill">ONLINE</span>
            </div>

            <div class="telemetry-kpis">
              <div class="kpi-box">
                <span class="kpi-num text-acid">÷ 5</span>
                <span class="kpi-desc">Temps de contrôle client via Make & Webhooks</span>
              </div>
              <div class="kpi-box">
                <span class="kpi-num text-cyan">Top 5–10</span>
                <span class="kpi-desc">Positionnement SEO France après refonte</span>
              </div>
            </div>

            <div class="telemetry-stack">
              <div class="stack-row">
                <span class="stack-key">PILOTAGE</span>
                <span class="stack-val">Agile • Backlog • UX/UI • SEO/SEA</span>
              </div>
              <div class="stack-row">
                <span class="stack-key">DATA & IA</span>
                <span class="stack-val">Python • LightGBM • XGBoost • Streamlit</span>
              </div>
              <div class="stack-row">
                <span class="stack-key">IOMT & DEV</span>
                <span class="stack-val">ESP32 • MQTT • BLE • Vue 3 • React • Docker</span>
              </div>
            </div>

            <div class="telemetry-footer">
              <span>Cible : Chef de Projet Digital / Data-IA / Com Interne</span>
            </div>
          </aside>
        </div>
      </section>

      <!-- BANDEAU DÉFILANT -->
      <div class="ticker" aria-hidden="true">
        <div class="ticker-track">
          <span>GESTION DE PROJET AGILE</span><span>✦</span>
          <span>IOT MÉDICAL & TÉLÉMÉTRIE</span><span>✦</span>
          <span>LIGHTGBM & XGBOOST</span><span>✦</span>
          <span>AUTOMATISATION MAKE</span><span>✦</span>
          <span>VUE 3 & TYPESCRIPT</span><span>✦</span>
          <span>GOUVERNANCE IA</span><span>✦</span>
          <span>SEO / SEA & COM DIGITALE</span><span>✦</span>
          <span>DOCKER & PYTHON</span><span>✦</span>
          <span>GESTION DE PROJET AGILE</span><span>✦</span>
          <span>IOT MÉDICAL & TÉLÉMÉTRIE</span><span>✦</span>
          <span>LIGHTGBM & XGBOOST</span><span>✦</span>
          <span>AUTOMATISATION MAKE</span><span>✦</span>
        </div>
      </div>

      <!-- COMPÉTENCES (BENTO GRID) -->
      <section id="expertises" class="section container">
        <div class="section-head">
          <div>
            <span class="section-eyebrow">01 // MATRICE DE COMPÉTENCES</span>
            <h2 class="section-title">Un pont entre <span class="text-acid">métiers</span> et <span class="text-cyan">ingénierie</span></h2>
          </div>

          <div class="filter-bar" role="tablist" aria-label="Filtrer les compétences">
            <button
              v-for="f in filters"
              :key="f.id"
              class="filter-btn"
              :class="{ active: activeFilter === f.id }"
              @click="activeFilter = f.id"
            >
              {{ f.label }}
            </button>
          </div>
        </div>

        <div class="bento-grid">
          <article
            v-for="skill in filteredSkills"
            :key="skill.id"
            class="bento-card"
            :class="skill.span"
            :style="{ '--card-accent': skill.accent }"
          >
            <div class="bento-top">
              <span class="mono-tag" :style="{ color: skill.accent }">{{ skill.tag }}</span>
              <span class="bento-corner">↗</span>
            </div>
            <h3>{{ skill.title }}</h3>
            <p>{{ skill.desc }}</p>
            <div class="tag-cloud">
              <span v-for="t in skill.tags" :key="t" class="tech-chip">{{ t }}</span>
            </div>
          </article>
        </div>
      </section>

      <!-- PROJETS PHARES -->
      <section id="projets" class="section container">
        <div class="section-head">
          <div>
            <span class="section-eyebrow">02 // PREUVES PAR L'EXÉCUTION</span>
            <h2 class="section-title">Réalisations & <span class="text-cyan">Études de cas</span></h2>
          </div>
          <p class="section-sub">Cliquez sur un projet pour inspecter son architecture technique et ses livrables.</p>
        </div>

        <div class="projects-grid">
          <article
            v-for="project in projects"
            :key="project.id"
            class="project-card"
            :style="{ '--proj-accent': project.accent }"
            @click="selectedProject = project"
            tabindex="0"
            @keydown.enter="selectedProject = project"
          >
            <div class="project-top">
              <span class="mono-tag" :style="{ color: project.accent }">{{ project.code }}</span>
              <span class="inspect-badge">Inspecter ↗</span>
            </div>

            <h3 class="project-title">{{ project.title }}</h3>
            <p class="project-subtitle">{{ project.subtitle }}</p>

            <div class="project-metrics">
              <div v-for="m in project.metrics" :key="m.label" class="metric-item">
                <strong :style="{ color: project.accent }">{{ m.value }}</strong>
                <span>{{ m.label }}</span>
              </div>
            </div>

            <div class="tag-cloud">
              <span v-for="tech in project.stack" :key="tech" class="tech-chip">{{ tech }}</span>
            </div>
          </article>
        </div>
      </section>

      <!-- PARCOURS & FORMATION -->
      <section id="parcours" class="section container">
        <div class="section-head">
          <div>
            <span class="section-eyebrow">03 // TRAJECTOIRE</span>
            <h2 class="section-title">Expérience & <span class="text-acid">Formation</span></h2>
          </div>
        </div>

        <div class="timeline-grid">
          <div class="timeline-col">
            <h3 class="col-label">EXPÉRIENCE PROFESSIONNELLE</h3>
            <div class="timeline-card">
              <div class="tl-meta">
                <span class="mono-tag text-acid">AOÛT 2025 — SEPT. 2026 (13 MOIS)</span>
                <span class="tl-place">Alternance</span>
              </div>
              <h4>Chef de Projet Digital — Flunova</h4>
              <p>
                Pilotage de la stratégie digitale d’un bureau d’études thermiques : reconstruction complète du site
                WordPress après piratage, levée d’une pénalité Google pour atteindre le Top 5–10 SEO France, gestion
                des campagnes Google Ads/réseaux sociaux et création d’automatisations Make divisant par 5 le temps
                de vérification des dossiers clients.
              </p>
            </div>
          </div>

          <div class="timeline-col">
            <h3 class="col-label">FORMATION ACADÉMIQUE</h3>
            <div class="timeline-card">
              <div class="tl-meta">
                <span class="mono-tag text-cyan">2025 — 2027 • EPITECH LYON</span>
                <span class="tl-place">MBA2 / Bac+5</span>
              </div>
              <h4>MBA2 IoT Médical & Data (IoMT / Santé)</h4>
              <p>
                Spécialisation à la croisée des dispositifs médicaux connectés, de la science des données et du
                management de projets innovants. Rédaction d’une thèse exploratoire sur l’IA décisionnelle autonome
                dans la robotique de secours à horizon 10 ans.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- CONTACT -->
      <section id="contact" class="section container">
        <div class="cta-banner">
          <div class="cta-content">
            <span class="mono-tag text-acid">04 // COLLABORONS ENSEMBLE</span>
            <h2>Prête à piloter vos projets digitaux, Data/IA ou Santé.</h2>
            <p>
              Recherche d’une <strong>alternance (1 an) ou d’un stage de fin d’études jusqu’en septembre 2027</strong>
              à Lyon ou en télétravail.
            </p>
          </div>
          <div class="cta-actions">
            <a href="mailto:mathilde.deoliveira@icloud.com" class="btn-primary">
              Envoyer un email ↗
            </a>
            <button class="btn-secondary" @click="showVercelModal = true">
              Configuration Vercel
            </button>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer container">
      <span>© 2026 Mathilde De Oliveira — Architecture Vue 3 & Vercel</span>
      <span class="mono-label">LYON • IOMT • DATA • DIGITAL PROJECT MANAGEMENT</span>
    </footer>

    <!-- MODALE DÉTAIL PROJET -->
    <div v-if="selectedProject" class="modal-backdrop" @click.self="selectedProject = null">
      <div class="modal-panel" role="dialog" aria-modal="true">
        <div class="modal-header">
          <span class="mono-tag" :style="{ color: selectedProject.accent }">{{ selectedProject.code }}</span>
          <button class="close-btn" @click="selectedProject = null" aria-label="Fermer">✕</button>
        </div>

        <h3 class="modal-title">{{ selectedProject.title }}</h3>
        <p class="modal-sub">{{ selectedProject.subtitle }}</p>

        <div class="modal-body">
          <div class="modal-block">
            <h4>Contexte & Enjeu</h4>
            <p>{{ selectedProject.context }}</p>
          </div>

          <div class="modal-block">
            <h4>Architecture & Méthodologie</h4>
            <p>{{ selectedProject.architecture }}</p>
          </div>

          <div class="modal-block">
            <h4>Livrables Clés</h4>
            <ul class="deliverables-list">
              <li v-for="item in selectedProject.deliverables" :key="item">{{ item }}</li>
            </ul>
          </div>
        </div>

        <div class="tag-cloud">
          <span v-for="t in selectedProject.stack" :key="t" class="tech-chip">{{ t }}</span>
        </div>
      </div>
    </div>

    <!-- MODALE ARCHITECTURE VERCEL -->
    <div v-if="showVercelModal" class="modal-backdrop" @click.self="showVercelModal = false">
      <div class="modal-panel" role="dialog" aria-modal="true">
        <div class="modal-header">
          <span class="mono-tag text-cyan">▲ DEPLOYMENT // VUE 3 + VITE + VERCEL</span>
          <button class="close-btn" @click="showVercelModal = false" aria-label="Fermer">✕</button>
        </div>

        <h3 class="modal-title">Prêt pour le déploiement continu sur Vercel</h3>
        <p class="modal-sub">
          Architecture SFC (Single File Component) Vue 3 optimisée pour le Edge Network de Vercel avec zéro
          configuration serveur.
        </p>

        <div class="modal-block">
          <h4>1. Arborescence recommandée</h4>
          <pre class="code-box">portfolio-mathilde/
├── index.html
├── package.json        # vue ^3.5 + vite ^6
├── vite.config.js
├── vercel.json         # SPA rewrites & cache headers
└── src/
    ├── main.js
    └── App.vue         # Composant principal réactif</pre>
        </div>

        <div class="modal-block">
          <div class="code-head">
            <h4>2. Fichier vercel.json</h4>
            <button class="copy-btn" @click="copyVercelConfig">
              {{ copiedConfig ? '✓ Copié' : 'Copier' }}
            </button>
          </div>
          <pre class="code-box">{{ vercelConfigJson }}</pre>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
:root {
  --bg: #07080b;
  --surface: #0e1118;
  --surface-elevated: #141924;
  --border: rgba(255, 255, 255, 0.09);
  --text: #f3f5f8;
  --text-muted: #98a2b3;
  --acid: #ccff00;
  --cyan: #00f0ff;
  --iris: #8b5cf6;
  --font-display: 'Space Grotesk', sans-serif;
  --font-sans: 'Plus Jakarta Sans', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  background-color: var(--bg);
  color: var(--text);
  font-family: var(--font-sans);
}

body {
  overflow-x: hidden;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

.portfolio-root {
  position: relative;
  min-height: 100vh;
}

.bg-grid {
  position: fixed;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.025) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.025) 1px, transparent 1px);
  background-size: 48px 48px;
  pointer-events: none;
  z-index: 0;
}

.cursor-glow {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  transition: background 0.15s ease-out;
}

.container {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1220px;
  margin: 0 auto;
  padding: 0 24px;
}

/* Typographie & Utilitaires */
.text-acid { color: var(--acid); }
.text-cyan { color: var(--cyan); }
.text-outline {
  color: transparent;
  -webkit-text-stroke: 1.5px var(--text);
}

.mono-label, .mono-tag {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

/* Navbar */
.navbar {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(7, 8, 11, 0.82);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--border);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--text);
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.9rem;
}

.brand-dot {
  width: 10px;
  height: 10px;
  background: var(--acid);
  border-radius: 2px;
  box-shadow: 0 0 12px var(--acid);
}

.brand-version {
  font-size: 0.68rem;
  padding: 2px 6px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.06);
  color: var(--text-muted);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 24px;
}

.nav-links a {
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  transition: color 0.2s;
}

.nav-links a:hover {
  color: var(--text);
}

.nav-pill {
  background: rgba(0, 240, 255, 0.08);
  border: 1px solid rgba(0, 240, 255, 0.3);
  color: var(--cyan);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  padding: 6px 12px;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.2s;
}

.nav-pill:hover {
  background: rgba(0, 240, 255, 0.16);
}

.btn-nav-cta {
  background: var(--text);
  color: var(--bg) !important;
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: 700 !important;
}

.mobile-toggle {
  display: none;
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text);
  font-size: 1.2rem;
  padding: 6px 12px;
  border-radius: 8px;
  cursor: pointer;
}

.mobile-drawer {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 20px 24px;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}

.mobile-drawer a, .mobile-vercel-btn {
  color: var(--text);
  text-decoration: none;
  font-size: 1rem;
  text-align: left;
  background: none;
  border: none;
  font-family: inherit;
  cursor: pointer;
}

/* Boutons */
.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: var(--acid);
  color: #07080b;
  font-weight: 700;
  text-decoration: none;
  padding: 14px 24px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 28px rgba(204, 255, 0, 0.25);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: var(--surface-elevated);
  color: var(--text);
  font-weight: 600;
  padding: 14px 22px;
  border-radius: 10px;
  border: 1px solid var(--border);
  cursor: pointer;
  font-family: inherit;
  font-size: 0.95rem;
  transition: border-color 0.2s, background 0.2s;
}

.btn-secondary:hover {
  border-color: var(--cyan);
  background: rgba(0, 240, 255, 0.06);
}

/* Hero */
.hero {
  padding: 76px 24px 64px;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.35fr 0.95fr;
  gap: 40px;
  align-items: center;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 14px;
  border-radius: 999px;
  background: rgba(204, 255, 0, 0.07);
  border: 1px solid rgba(204, 255, 0, 0.25);
  color: var(--acid);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  margin-bottom: 24px;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--acid);
  box-shadow: 0 0 0 4px rgba(204, 255, 0, 0.2);
}

.hero-title {
  font-family: var(--font-display);
  font-size: clamp(2.4rem, 4.6vw, 4.1rem);
  line-height: 1.06;
  letter-spacing: -0.03em;
  margin-bottom: 22px;
}

.hero-lead {
  color: var(--text-muted);
  font-size: 1.08rem;
  max-width: 60ch;
  margin-bottom: 32px;
}

.hero-lead strong {
  color: var(--text);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

/* Telemetry Card */
.telemetry-card {
  background: linear-gradient(160deg, var(--surface-elevated), var(--surface));
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 24px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
}

.telemetry-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 20px;
}

.status-pill {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--cyan);
  background: rgba(0, 240, 255, 0.1);
  padding: 3px 8px;
  border-radius: 4px;
}

.telemetry-kpis {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-bottom: 20px;
}

.kpi-box {
  background: rgba(7, 8, 11, 0.65);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 14px;
}

.kpi-num {
  display: block;
  font-family: var(--font-display);
  font-size: 1.55rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 4px;
}

.kpi-desc {
  font-size: 0.78rem;
  color: var(--text-muted);
  line-height: 1.35;
}

.telemetry-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 18px;
}

.stack-row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 0.82rem;
  padding: 8px 10px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.025);
}

.stack-key {
  font-family: var(--font-mono);
  color: var(--text-muted);
  font-size: 0.72rem;
}

.stack-val {
  color: var(--text);
  font-weight: 500;
  text-align: right;
}

.telemetry-footer {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--acid);
  padding-top: 12px;
  border-top: 1px dashed var(--border);
}

/* Ticker */
.ticker {
  overflow: hidden;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  background: rgba(14, 17, 24, 0.75);
  padding: 14px 0;
  white-space: nowrap;
}

.ticker-track {
  display: inline-flex;
  gap: 28px;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-muted);
  animation: marquee 28s linear infinite;
}

@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

/* Sections */
.section {
  padding: 84px 24px;
}

.section-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  margin-bottom: 36px;
}

.section-eyebrow {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--text-muted);
  margin-bottom: 8px;
}

.section-title {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 3.2vw, 2.6rem);
  line-height: 1.15;
}

.section-sub {
  color: var(--text-muted);
  font-size: 0.95rem;
}

/* Filtres */
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-btn {
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  padding: 8px 14px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}

.filter-btn:hover, .filter-btn.active {
  border-color: var(--acid);
  color: var(--acid);
  background: rgba(204, 255, 0, 0.07);
}

/* Bento Grid */
.bento-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.col-span-2 { grid-column: span 2; }
.col-span-1 { grid-column: span 1; }

.bento-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 26px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.22s, border-color 0.22s;
}

.bento-card:hover {
  transform: translateY(-3px);
  border-color: var(--card-accent);
}

.bento-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.bento-corner {
  color: var(--text-muted);
  font-family: var(--font-mono);
}

.bento-card h3 {
  font-family: var(--font-display);
  font-size: 1.3rem;
  margin-bottom: 10px;
}

.bento-card p {
  color: var(--text-muted);
  font-size: 0.93rem;
  margin-bottom: 20px;
}

.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tech-chip {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 4px 10px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.07);
  color: var(--text);
}

/* Projets */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.project-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 28px;
  cursor: pointer;
  transition: transform 0.22s, border-color 0.22s, background 0.22s;
}

.project-card:hover {
  transform: translateY(-4px);
  border-color: var(--proj-accent);
  background: var(--surface-elevated);
}

.project-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.inspect-badge {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-muted);
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--border);
}

.project-title {
  font-family: var(--font-display);
  font-size: 1.45rem;
  margin-bottom: 8px;
}

.project-subtitle {
  color: var(--text-muted);
  font-size: 0.94rem;
  margin-bottom: 20px;
}

.project-metrics {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  padding: 14px;
  border-radius: 12px;
  background: rgba(7, 8, 11, 0.6);
  border: 1px solid var(--border);
  margin-bottom: 18px;
}

.metric-item strong {
  display: block;
  font-family: var(--font-display);
  font-size: 1.15rem;
}

.metric-item span {
  font-size: 0.78rem;
  color: var(--text-muted);
}

/* Parcours */
.timeline-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 22px;
}

.col-label {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-muted);
  margin-bottom: 14px;
}

.timeline-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 26px;
}

.tl-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.tl-place {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 3px 8px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.06);
  color: var(--text);
}

.timeline-card h4 {
  font-family: var(--font-display);
  font-size: 1.25rem;
  margin-bottom: 10px;
}

.timeline-card p {
  color: var(--text-muted);
  font-size: 0.93rem;
}

/* CTA & Footer */
.cta-banner {
  background: linear-gradient(135deg, rgba(204, 255, 0, 0.08), rgba(0, 240, 255, 0.08));
  border: 1px solid rgba(204, 255, 0, 0.25);
  border-radius: 20px;
  padding: 38px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
}

.cta-content h2 {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 2.8vw, 2.2rem);
  margin: 8px 0 10px;
}

.cta-content p {
  color: var(--text-muted);
  max-width: 58ch;
}

.cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.footer {
  border-top: 1px solid var(--border);
  padding: 28px 24px 44px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  color: var(--text-muted);
  font-size: 0.85rem;
}

/* Modales */
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(4, 5, 8, 0.82);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.modal-panel {
  background: var(--surface-elevated);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 18px;
  max-width: 660px;
  width: 100%;
  max-height: 88vh;
  overflow-y: auto;
  padding: 28px;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.65);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.close-btn {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--border);
  color: var(--text);
  width: 34px;
  height: 34px;
  border-radius: 8px;
  cursor: pointer;
}

.modal-title {
  font-family: var(--font-display);
  font-size: 1.6rem;
  margin-bottom: 8px;
}

.modal-sub {
  color: var(--text-muted);
  margin-bottom: 22px;
}

.modal-block {
  margin-bottom: 18px;
}

.modal-block h4 {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  text-transform: uppercase;
  color: var(--acid);
  margin-bottom: 6px;
}

.modal-block p {
  color: var(--text);
  font-size: 0.94rem;
}

.deliverables-list {
  padding-left: 18px;
  color: var(--text);
  font-size: 0.93rem;
}

.deliverables-list li {
  margin-bottom: 4px;
}

.code-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.copy-btn {
  background: rgba(0, 240, 255, 0.12);
  border: 1px solid rgba(0, 240, 255, 0.35);
  color: var(--cyan);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 4px 10px;
  border-radius: 6px;
  cursor: pointer;
}

.code-box {
  background: #07080b;
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 14px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: #d0d7de;
  overflow-x: auto;
  line-height: 1.5;
}

/* Responsive */
@media (max-width: 960px) {
  .hero-grid,
  .projects-grid,
  .timeline-grid {
    grid-template-columns: 1fr;
  }

  .bento-grid {
    grid-template-columns: 1fr;
  }

  .col-span-2, .col-span-1 {
    grid-column: span 1;
  }
}

@media (max-width: 768px) {
  .nav-links {
    display: none;
  }

  .mobile-toggle {
    display: inline-flex;
  }

  .hero {
    padding-top: 48px;
  }

  .cta-banner {
    padding: 26px;
  }
}
</style>