<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { filters, skills, projects } from './data/portfolioData.js'

const activeFilter = ref('all')
const selectedProject = ref(null)
const showVercelModal = ref(false)
const mobileMenuOpen = ref(false)
const copiedConfig = ref(false)
const mouse = ref({ x: 600, y: 300 })

const filteredSkills = computed(() => {
  if (activeFilter.value === 'all') return skills
  return skills.filter((s) => s.category === activeFilter.value)
})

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
        background: `radial-gradient(650px circle at ${mouse.x}px ${mouse.y}px, rgba(0, 180, 216, 0.12), rgba(244, 63, 133, 0.09) 40%, transparent 72%)`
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
              <a
                href="/CV_Mathilde_De_Oliveira.pdf"
                download="CV_Mathilde_De_Oliveira.pdf"
                class="btn-secondary"
              >
                Télécharger mon CV <span aria-hidden="true">↓</span>
              </a>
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
            <a
              href="/CV_Mathilde_De_Oliveira.pdf"
              download="CV_Mathilde_De_Oliveira.pdf"
              class="btn-secondary"
            >
              Télécharger mon CV (PDF) ↓
            </a>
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
    ├── data/
    │   └── portfolioData.js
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
  --bg: #fdfbff;
  --surface: rgba(255, 255, 255, 0.82);
  --surface-elevated: rgba(255, 255, 255, 0.96);
  --border: rgba(232, 121, 169, 0.22);
  --text: #1c192b;
  --text-muted: #5e5a75;
  --acid: #f43f85;
  --cyan: #00a8cc;
  --iris: #9333ea;
  --gradient-mermaid: linear-gradient(135deg, #f43f85 0%, #c084fc 50%, #00b4d8 100%);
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
  background-image:
    radial-gradient(circle at 12% 10%, rgba(255, 182, 213, 0.38) 0%, transparent 42%),
    radial-gradient(circle at 88% 18%, rgba(144, 224, 239, 0.42) 0%, transparent 45%),
    radial-gradient(circle at 50% 75%, rgba(233, 213, 255, 0.35) 0%, transparent 50%);
  background-attachment: fixed;
}

.portfolio-root {
  position: relative;
  min-height: 100vh;
}

.bg-grid {
  position: fixed;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(244, 63, 133, 0.045) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(0, 168, 204, 0.045) 1px, transparent 1px);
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

/* Typographie & Effets Sirène */
.text-acid {
  color: var(--acid);
}

.text-cyan {
  color: var(--cyan);
}

.text-outline {
  background: var(--gradient-mermaid);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.mono-label, .mono-tag {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}

/* Navbar */
.navbar {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(253, 251, 255, 0.78);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(244, 63, 133, 0.15);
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
  width: 11px;
  height: 11px;
  background: var(--gradient-mermaid);
  border-radius: 50%;
  box-shadow: 0 0 12px rgba(244, 63, 133, 0.55);
}

.brand-version {
  font-size: 0.68rem;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(0, 168, 204, 0.1);
  color: var(--cyan);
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
  font-weight: 600;
  transition: color 0.2s;
}

.nav-links a:hover {
  color: var(--acid);
}

.nav-pill {
  background: rgba(0, 168, 204, 0.1);
  border: 1px solid rgba(0, 168, 204, 0.35);
  color: var(--cyan);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 600;
  padding: 6px 14px;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.2s;
}

.nav-pill:hover {
  background: rgba(0, 168, 204, 0.18);
}

.btn-nav-cta {
  background: var(--gradient-mermaid);
  color: #ffffff !important;
  padding: 9px 18px;
  border-radius: 999px;
  font-weight: 700 !important;
  box-shadow: 0 6px 18px rgba(244, 63, 133, 0.25);
}

.mobile-toggle {
  display: none;
  background: #ffffff;
  border: 1px solid var(--border);
  color: var(--text);
  font-size: 1.2rem;
  padding: 6px 12px;
  border-radius: 10px;
  cursor: pointer;
}

.mobile-drawer {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 20px 24px;
  background: rgba(255, 255, 255, 0.96);
  border-bottom: 1px solid var(--border);
}

.mobile-drawer a, .mobile-vercel-btn {
  color: var(--text);
  text-decoration: none;
  font-size: 1rem;
  font-weight: 600;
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
  background: var(--gradient-mermaid);
  color: #ffffff;
  font-weight: 700;
  text-decoration: none;
  padding: 14px 26px;
  border-radius: 999px;
  border: none;
  cursor: pointer;
  box-shadow: 0 10px 26px rgba(244, 63, 133, 0.28);
  transition: transform 0.2s, box-shadow 0.2s;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 32px rgba(0, 168, 204, 0.35);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.85);
  color: var(--text);
  font-weight: 600;
  padding: 14px 24px;
  border-radius: 999px;
  border: 1px solid rgba(0, 168, 204, 0.35);
  cursor: pointer;
  font-family: inherit;
  font-size: 0.95rem;
  backdrop-filter: blur(8px);
  transition: border-color 0.2s, background 0.2s, transform 0.2s;
}

.btn-secondary:hover {
  border-color: var(--acid);
  background: #ffffff;
  transform: translateY(-2px);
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
  padding: 8px 16px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(244, 63, 133, 0.3);
  color: var(--acid);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  margin-bottom: 24px;
  box-shadow: 0 4px 16px rgba(244, 63, 133, 0.08);
}

.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--acid);
  box-shadow: 0 0 0 4px rgba(244, 63, 133, 0.22);
}

.hero-title {
  font-family: var(--font-display);
  font-size: clamp(2.4rem, 4.6vw, 4.1rem);
  line-height: 1.08;
  letter-spacing: -0.03em;
  color: var(--text);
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
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.92), rgba(240, 249, 255, 0.85));
  border: 1px solid rgba(0, 168, 204, 0.25);
  border-radius: 22px;
  padding: 26px;
  backdrop-filter: blur(16px);
  box-shadow: 0 24px 50px rgba(147, 51, 234, 0.1), 0 8px 24px rgba(0, 168, 204, 0.08);
}

.telemetry-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(244, 63, 133, 0.15);
  margin-bottom: 20px;
}

.status-pill {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--cyan);
  background: rgba(0, 168, 204, 0.12);
  padding: 4px 10px;
  border-radius: 999px;
}

.telemetry-kpis {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-bottom: 20px;
}

.kpi-box {
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(244, 63, 133, 0.18);
  border-radius: 14px;
  padding: 14px;
  box-shadow: 0 4px 14px rgba(244, 63, 133, 0.05);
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
  padding: 9px 12px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.75);
  border: 1px solid rgba(0, 168, 204, 0.12);
}

.stack-key {
  font-family: var(--font-mono);
  color: var(--cyan);
  font-weight: 700;
  font-size: 0.72rem;
}

.stack-val {
  color: var(--text);
  font-weight: 600;
  text-align: right;
}

.telemetry-footer {
  font-family: var(--font-mono);
  font-size: 0.73rem;
  font-weight: 600;
  color: var(--acid);
  padding-top: 12px;
  border-top: 1px dashed rgba(244, 63, 133, 0.25);
}

/* Ticker */
.ticker {
  overflow: hidden;
  border-top: 1px solid rgba(244, 63, 133, 0.15);
  border-bottom: 1px solid rgba(0, 168, 204, 0.15);
  background: linear-gradient(90deg, rgba(255, 228, 240, 0.65), rgba(224, 247, 255, 0.65));
  padding: 14px 0;
  white-space: nowrap;
}

.ticker-track {
  display: inline-flex;
  gap: 28px;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text);
  animation: marquee 28s linear infinite;
}

.ticker-track span:nth-child(even) {
  color: var(--acid);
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
  font-weight: 700;
  color: var(--cyan);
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
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(244, 63, 133, 0.2);
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 600;
  padding: 8px 16px;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.2s;
}

.filter-btn:hover, .filter-btn.active {
  border-color: transparent;
  color: #ffffff;
  background: var(--gradient-mermaid);
  box-shadow: 0 6px 16px rgba(244, 63, 133, 0.22);
}

/* Bento Grid */
.bento-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.col-span-2 { grid-column: span 2; }
.col-span-1 { grid-column: span 1; }

.bento-card {
  background: var(--surface);
  border: 1px solid rgba(255, 255, 255, 0.9);
  border-radius: 20px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  backdrop-filter: blur(12px);
  box-shadow: 0 12px 32px rgba(28, 25, 43, 0.05);
  transition: transform 0.22s, box-shadow 0.22s, border-color 0.22s;
}

.bento-card:hover {
  transform: translateY(-4px);
  border-color: var(--card-accent);
  box-shadow: 0 18px 40px rgba(0, 168, 204, 0.14);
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
  font-weight: 600;
  padding: 5px 11px;
  border-radius: 999px;
  background: linear-gradient(135deg, rgba(244, 63, 133, 0.08), rgba(0, 168, 204, 0.08));
  border: 1px solid rgba(0, 168, 204, 0.2);
  color: var(--text);
}

/* Projets */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 22px;
}

.project-card {
  background: var(--surface);
  border: 1px solid rgba(255, 255, 255, 0.95);
  border-radius: 22px;
  padding: 30px;
  cursor: pointer;
  backdrop-filter: blur(12px);
  box-shadow: 0 14px 36px rgba(28, 25, 43, 0.05);
  transition: transform 0.22s, border-color 0.22s, box-shadow 0.22s;
}

.project-card:hover {
  transform: translateY(-4px);
  border-color: var(--proj-accent);
  background: var(--surface-elevated);
  box-shadow: 0 22px 46px rgba(244, 63, 133, 0.14);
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
  font-weight: 600;
  color: var(--cyan);
  background: rgba(0, 168, 204, 0.08);
  padding: 4px 12px;
  border-radius: 999px;
  border: 1px solid rgba(0, 168, 204, 0.25);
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
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(255, 240, 246, 0.7), rgba(235, 250, 255, 0.7));
  border: 1px solid rgba(244, 63, 133, 0.15);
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
  font-weight: 700;
  color: var(--acid);
  margin-bottom: 14px;
}

.timeline-card {
  background: var(--surface);
  border: 1px solid rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 28px;
  box-shadow: 0 12px 32px rgba(28, 25, 43, 0.05);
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
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(244, 63, 133, 0.1);
  color: var(--acid);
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
  background: linear-gradient(135deg, rgba(255, 224, 238, 0.85), rgba(214, 246, 255, 0.88));
  border: 1px solid rgba(244, 63, 133, 0.28);
  border-radius: 26px;
  padding: 42px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  box-shadow: 0 20px 50px rgba(244, 63, 133, 0.12);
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
  border-top: 1px solid rgba(244, 63, 133, 0.15);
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
  background: rgba(28, 25, 43, 0.45);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.modal-panel {
  background: #ffffff;
  border: 1px solid rgba(244, 63, 133, 0.25);
  border-radius: 22px;
  max-width: 660px;
  width: 100%;
  max-height: 88vh;
  overflow-y: auto;
  padding: 30px;
  box-shadow: 0 30px 80px rgba(28, 25, 43, 0.22);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.close-btn {
  background: rgba(244, 63, 133, 0.08);
  border: 1px solid rgba(244, 63, 133, 0.2);
  color: var(--acid);
  width: 34px;
  height: 34px;
  border-radius: 50%;
  cursor: pointer;
  font-weight: 700;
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
  background: rgba(0, 168, 204, 0.12);
  border: 1px solid rgba(0, 168, 204, 0.35);
  color: var(--cyan);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 999px;
  cursor: pointer;
}

.code-box {
  background: #f6f4fb;
  border: 1px solid rgba(147, 51, 234, 0.18);
  border-radius: 12px;
  padding: 14px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: #1c192b;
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