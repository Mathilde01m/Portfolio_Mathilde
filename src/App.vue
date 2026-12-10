<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import {
  recruiterChallenges,
  skillFilters,
  allSkills,
  projectFilters,
  projects,
  timelineItems
} from './data/portfolioData.js'

const linkedinUrl = 'https://www.linkedin.com/in/mathilde-de-oliveira'
const githubUrl = 'https://github.com/Mathilde01m'

// Anti-scraping : l'email n'apparaît jamais en clair ni avec '@' dans le code ou le DOM initial
const getDecodedEmail = () => {
  const user = ['mathilde', 'deoliveira'].join('.')
  const domain = ['icloud', 'com'].join('.')
  return `${user}\u0040${domain}`
}

// Navigation multi-pages réactive ('home' | 'skills' | 'projects')
const currentPage = ref('home')
const activeChallengeId = ref(recruiterChallenges[0].id)
const activeSkillFilter = ref('all')
const skillSearchQuery = ref('')
const activeProjectFilter = ref('all')

const selectedProject = ref(null)
const mobileMenuOpen = ref(false)
const emailRevealed = ref(false)
const revealedEmail = ref('')
const emailCopied = ref(false)
const mouse = ref({ x: 600, y: 300 })
const formLoadedAt = Date.now()

const presetSubjects = [
  'Opportunité Alternance / Stage (jusqu’à Sept. 2027)',
  'Opportunité Alternance / Stage — Pilotage Digital & Com',
  'Opportunité Alternance / Stage — Automatisation & Ops',
  'Opportunité Alternance / Stage — Data & IA',
  'Opportunité Alternance / Stage — IoT Santé & E-Santé',
  'Échange autour de la thèse MBA (IA & Robotique de secours)'
]

// État du formulaire de contact intégré
const contactForm = ref({
  name: '',
  email: '',
  subject: presetSubjects[0],
  message: '',
  honeypot: ''
})
const formStatus = ref('idle') // 'idle' | 'submitting' | 'success' | 'error'
const contactFormRef = ref(null)
const awaitingIframeLoad = ref(false)
let fallbackTimer = null

const isCustomSubject = computed(() => {
  return contactForm.value.subject && !presetSubjects.includes(contactForm.value.subject)
})

const activeChallenge = computed(() => {
  return (
    recruiterChallenges.find((c) => c.id === activeChallengeId.value) ||
    recruiterChallenges[0]
  )
})

const challengeProjects = computed(() => {
  return activeChallenge.value.projectIds
    .map((id) => projects.find((p) => p.id === id))
    .filter(Boolean)
})

const discussChallenge = (topic) => {
  contactForm.value.subject = topic
  navigateTo('home', 'contact')
}

const inquireProject = (project) => {
  selectedProject.value = null
  contactForm.value.subject = `Démo / Support projet — ${project.title}`
  navigateTo('home', 'contact')
}

const handleEmailAction = async () => {
  const address = getDecodedEmail()
  revealedEmail.value = address
  emailRevealed.value = true

  try {
    await navigator.clipboard.writeText(address)
    emailCopied.value = true
    setTimeout(() => {
      emailCopied.value = false
    }, 2500)
  } catch {
    // L'adresse reste affichée à l'écran même si le presse-papiers est bloqué
  }
}

const openFallbackMailClient = () => {
  const address = getDecodedEmail()
  const subject = encodeURIComponent(contactForm.value.subject)
  const body = encodeURIComponent(contactForm.value.message)
  window.location.href = `mailto:${address}?subject=${subject}&body=${body}`
}

const submitContactForm = () => {
  // Blocage anti-bot : champ piège rempli ou envoi trop rapide (< 2s)
  if (contactForm.value.honeypot || Date.now() - formLoadedAt < 2000) return
  if (!contactFormRef.value) return

  // Injection dynamique de l'URL au clic (invisible pour les scrapers)
  // Une fois activé, tu pourras remplacer getDecodedEmail() par le code aléatoire reçu par mail
  contactFormRef.value.action = `https://formsubmit.co/749cef342fd6e94b93be490809c52407`

  // Mode activation (nouvel onglet visible pour valider le premier captcha FormSubmit)
  if (contactFormRef.value.target === '_blank') {
    contactFormRef.value.submit()
    formStatus.value = 'success'
    contactForm.value.name = ''
    contactForm.value.email = ''
    contactForm.value.message = ''
    return
  }

  // Mode silencieux via iframe (après activation)
  formStatus.value = 'submitting'
  awaitingIframeLoad.value = true
  contactFormRef.value.submit()

  clearTimeout(fallbackTimer)
  fallbackTimer = setTimeout(() => {
    if (awaitingIframeLoad.value) {
      awaitingIframeLoad.value = false
      formStatus.value = 'error'
    }
  }, 7000)
}

const handleIframeLoad = () => {
  if (!awaitingIframeLoad.value) return
  clearTimeout(fallbackTimer)
  awaitingIframeLoad.value = false
  formStatus.value = 'success'
  contactForm.value.name = ''
  contactForm.value.email = ''
  contactForm.value.message = ''
}

const navigateTo = (page, anchorId = null) => {
  currentPage.value = page
  mobileMenuOpen.value = false
  window.location.hash = page === 'home' ? '' : `#/${page}`

  setTimeout(() => {
    if (anchorId) {
      const el = document.getElementById(anchorId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, 40)
}

const syncFromHash = () => {
  const hash = window.location.hash.replace('#/', '').replace('#', '')
  if (hash === 'competences' || hash === 'skills') {
    currentPage.value = 'skills'
  } else if (hash === 'realisations' || hash === 'projects') {
    currentPage.value = 'projects'
  } else {
    currentPage.value = 'home'
  }
}

const featuredSkills = computed(() => allSkills.slice(0, 4))

const filteredSkills = computed(() => {
  return allSkills.filter((skill) => {
    const matchesCategory =
      activeSkillFilter.value === 'all' || skill.category === activeSkillFilter.value
    const q = skillSearchQuery.value.trim().toLowerCase()
    if (!q) return matchesCategory

    const inTitle = skill.title.toLowerCase().includes(q)
    const inDesc = skill.desc.toLowerCase().includes(q)
    const inTags = skill.tags.some((t) => t.toLowerCase().includes(q))
    return matchesCategory && (inTitle || inDesc || inTags)
  })
})

const featuredProjects = computed(() => projects.slice(0, 4))

const filteredProjects = computed(() => {
  if (activeProjectFilter.value === 'all') return projects
  return projects.filter((p) => p.category === activeProjectFilter.value)
})

// Liste active pour la pagination dans la modale
const modalProjectList = computed(() => {
  if (
    currentPage.value === 'projects' &&
    filteredProjects.value.some((p) => p.id === selectedProject.value?.id)
  ) {
    return filteredProjects.value
  }
  return projects
})

const selectedProjectIndex = computed(() => {
  if (!selectedProject.value) return -1
  return modalProjectList.value.findIndex((p) => p.id === selectedProject.value.id)
})

const prevProject = () => {
  const list = modalProjectList.value
  if (!list.length || selectedProjectIndex.value === -1) return
  const prevIdx = (selectedProjectIndex.value - 1 + list.length) % list.length
  selectedProject.value = list[prevIdx]
}

const nextProject = () => {
  const list = modalProjectList.value
  if (!list.length || selectedProjectIndex.value === -1) return
  const nextIdx = (selectedProjectIndex.value + 1) % list.length
  selectedProject.value = list[nextIdx]
}

const handleMouseMove = (e) => {
  mouse.value = { x: e.clientX, y: e.clientY }
}

const handleKeydown = (e) => {
  if (e.key === 'Escape') {
    selectedProject.value = null
    mobileMenuOpen.value = false
  } else if (selectedProject.value && e.key === 'ArrowLeft') {
    prevProject()
  } else if (selectedProject.value && e.key === 'ArrowRight') {
    nextProject()
  }
}

onMounted(() => {
  syncFromHash()
  window.addEventListener('hashchange', syncFromHash)
  window.addEventListener('mousemove', handleMouseMove, { passive: true })
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  clearTimeout(fallbackTimer)
  window.removeEventListener('hashchange', syncFromHash)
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

    <!-- Barre de Navigation -->
    <header class="navbar">
      <div class="container nav-inner">
        <button class="brand-btn" @click="navigateTo('home')">
          <span class="brand-dot"></span>
          <span>M.DE_OLIVEIRA</span>
          <span class="brand-version">PORTFOLIO</span>
        </button>

        <nav class="nav-links" aria-label="Navigation principale">
          <button
            class="nav-link-btn"
            :class="{ active: currentPage === 'home' }"
            @click="navigateTo('home')"
          >
            Accueil
          </button>
          <button
            class="nav-link-btn"
            :class="{ active: currentPage === 'skills' }"
            @click="navigateTo('skills')"
          >
            Compétences <span class="count-pill">10</span>
          </button>
          <button
            class="nav-link-btn"
            :class="{ active: currentPage === 'projects' }"
            @click="navigateTo('projects')"
          >
            Réalisations <span class="count-pill">{{ String(projects.length).padStart(2, '0') }}</span>
          </button>
          <button class="nav-link-btn" @click="navigateTo('home', 'parcours')">
            Parcours
          </button>
          <a
            href="/CV_Mathilde_De_Oliveira.pdf"
            download="CV_Mathilde_De_Oliveira.pdf"
            class="nav-pill"
          >
            CV PDF ↓
          </a>
          <button class="btn-nav-cta" @click="navigateTo('home', 'contact')">
            Me contacter
          </button>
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

      <!-- Menu Mobile -->
      <div v-if="mobileMenuOpen" class="mobile-drawer">
        <button class="mobile-nav-item" @click="navigateTo('home')">Accueil</button>
        <button class="mobile-nav-item" @click="navigateTo('skills')">Toutes mes Compétences (10)</button>
        <button class="mobile-nav-item" @click="navigateTo('projects')">Toutes mes Réalisations ({{ projects.length }})</button>
        <button class="mobile-nav-item" @click="navigateTo('home', 'parcours')">Parcours & Distinctions</button>
        <a
          href="/CV_Mathilde_De_Oliveira.pdf"
          download="CV_Mathilde_De_Oliveira.pdf"
          class="mobile-nav-item text-cyan"
          @click="mobileMenuOpen = false"
        >
          Télécharger mon CV (PDF) ↓
        </a>
        <button class="btn-primary" @click="navigateTo('home', 'contact')">Me contacter</button>
      </div>
    </header>

    <!-- ===================================================================== -->
    <!-- PAGE 1 : ACCUEIL                                                      -->
    <!-- ===================================================================== -->
    <main v-if="currentPage === 'home'" id="top">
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
              <button class="btn-primary" @click="navigateTo('projects')">
                Explorer mes réalisations <span aria-hidden="true">↗</span>
              </button>
              <a
                href="/CV_Mathilde_De_Oliveira.pdf"
                download="CV_Mathilde_De_Oliveira.pdf"
                class="btn-secondary"
              >
                Télécharger mon CV <span aria-hidden="true">↓</span>
              </a>
            </div>

            <div class="social-row">
              <a :href="linkedinUrl" target="_blank" rel="noopener noreferrer" class="social-chip">
                LinkedIn ↗
              </a>
              <a :href="githubUrl" target="_blank" rel="noopener noreferrer" class="social-chip">
                GitHub ↗
              </a>
              <button class="social-chip" @click="handleEmailAction">
                <template v-if="emailCopied">✓ Copié : {{ revealedEmail }}</template>
                <template v-else-if="emailRevealed">{{ revealedEmail }}</template>
                <template v-else>✉ Afficher / copier mon email</template>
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
                <span class="stack-val">Python • LightGBM • XGBoost • MCP Agents</span>
              </div>
              <div class="stack-row">
                <span class="stack-key">IOMT & DEV</span>
                <span class="stack-val">ESP32 • MQTT • BLE • Vue 3 • React • Docker</span>
              </div>
            </div>

            <div class="telemetry-footer">
              <span>Lauréate 2e place Concours Com'Handicap 2023</span>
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
          <span>AGENTS IA & MCP</span><span>✦</span>
          <span>AUTOMATISATION MAKE</span><span>✦</span>
          <span>VUE 3 & REACT</span><span>✦</span>
          <span>2E PRIX COM'HANDICAP 2023</span><span>✦</span>
          <span>SEO / SEA & COM DIGITALE</span><span>✦</span>
          <span>GESTION DE PROJET AGILE</span><span>✦</span>
          <span>IOT MÉDICAL & TÉLÉMÉTRIE</span><span>✦</span>
          <span>LIGHTGBM & XGBOOST</span><span>✦</span>
          <span>AGENTS IA & MCP</span><span>✦</span>
        </div>
      </div>

      <!-- SÉLECTEUR INTERACTIF RECRUTEURS : QUEL EST VOTRE ENJEU ? -->
      <section class="section container">
        <div class="section-head">
          <div>
            <span class="section-eyebrow">01 // PARCOURS RECRUTEUR SUR MESURE</span>
            <h2 class="section-title">Quel est <span class="text-acid">votre enjeu</span> ?</h2>
          </div>

          <div class="filter-bar" role="tablist" aria-label="Sélectionner votre besoin">
            <button
              v-for="challenge in recruiterChallenges"
              :key="challenge.id"
              class="filter-btn"
              :class="{ active: activeChallengeId === challenge.id }"
              @click="activeChallengeId = challenge.id"
            >
              {{ challenge.label }}
            </button>
          </div>
        </div>

        <Transition name="slide-fade" mode="out-in">
          <div
            :key="activeChallenge.id"
            class="challenge-panel"
            :style="{ '--ch-accent': activeChallenge.accent }"
          >
            <div class="challenge-pitch">
              <span class="mono-tag" :style="{ color: activeChallenge.accent }">
                {{ activeChallenge.eyebrow }}
              </span>
              <h3>{{ activeChallenge.headline }}</h3>
              <p>{{ activeChallenge.pitch }}</p>

              <div class="challenge-kpi-banner">
                <span class="mono-label" :style="{ color: activeChallenge.accent }">PREUVE D'IMPACT :</span>
                <strong>{{ activeChallenge.highlightKpi }}</strong>
              </div>

              <div class="challenge-actions">
                <button
                  class="btn-primary"
                  @click="discussChallenge(activeChallenge.contactTopic)"
                >
                  Échanger sur cet enjeu ↓
                </button>
                <button class="btn-secondary" @click="navigateTo('skills')">
                  Voir mes outils associés ↗
                </button>
              </div>
            </div>

            <div class="challenge-proofs">
              <span class="mono-label proofs-title">3 RÉALISATIONS QUI LE PROUVENT (CLIQUER POUR INSPECTER) :</span>
              <div class="mini-projects-list">
                <article
                  v-for="proj in challengeProjects"
                  :key="proj.id"
                  class="mini-project-card"
                  @click="selectedProject = proj"
                  tabindex="0"
                  @keydown.enter="selectedProject = proj"
                >
                  <div class="mini-proj-head">
                    <span class="mono-tag" :style="{ color: proj.accent }">{{ proj.code }}</span>
                    <span class="mini-arrow">↗</span>
                  </div>
                  <h4>{{ proj.title }}</h4>
                  <p>{{ proj.subtitle }}</p>
                </article>
              </div>
            </div>
          </div>
        </Transition>
      </section>

      <!-- APERÇU COMPÉTENCES -->
      <section class="section container">
        <div class="section-head">
          <div>
            <span class="section-eyebrow">02 // EXPERTISES CLÉS</span>
            <h2 class="section-title">Un pont entre <span class="text-acid">métiers</span> et <span class="text-cyan">ingénierie</span></h2>
          </div>

          <button class="btn-secondary" @click="navigateTo('skills')">
            Voir les 10 domaines de compétences ↗
          </button>
        </div>

        <div class="bento-grid">
          <article
            v-for="skill in featuredSkills"
            :key="skill.id"
            class="bento-card"
            :class="skill.span"
            :style="{ '--card-accent': skill.accent }"
          >
            <div class="bento-top">
              <span class="mono-tag" :style="{ color: skill.accent }">{{ skill.tag }}</span>
              <span class="level-badge">{{ skill.level }}</span>
            </div>
            <h3>{{ skill.title }}</h3>
            <p>{{ skill.desc }}</p>
            <div class="tag-cloud">
              <span v-for="t in skill.tags" :key="t" class="tech-chip">{{ t }}</span>
            </div>
          </article>
        </div>
      </section>

      <!-- APERÇU RÉALISATIONS -->
      <section class="section container">
        <div class="section-head">
          <div>
            <span class="section-eyebrow">03 // PROJETS PHARES</span>
            <h2 class="section-title">Réalisations & <span class="text-cyan">Études de cas</span></h2>
          </div>

          <button class="btn-secondary" @click="navigateTo('projects')">
            Toutes les réalisations ({{ projects.length }}) ↗
          </button>
        </div>

        <div class="projects-grid">
          <article
            v-for="project in featuredProjects"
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

      <!-- PARCOURS, FORMATION & DISTINCTIONS -->
      <section id="parcours" class="section container">
        <div class="section-head">
          <div>
            <span class="section-eyebrow">04 // TRAJECTOIRE & DISTINCTIONS</span>
            <h2 class="section-title">Expérience, Formation & <span class="text-acid">Palmarès</span></h2>
          </div>
        </div>

        <div class="timeline-grid-3">
          <article
            v-for="item in timelineItems"
            :key="item.title"
            class="timeline-card"
            :style="{ '--tl-accent': item.accent }"
          >
            <div class="tl-meta">
              <span class="mono-tag" :style="{ color: item.accent }">{{ item.period }}</span>
              <span
                class="tl-place"
                :style="{ color: item.accent, background: 'rgba(244, 63, 133, 0.08)' }"
              >
                {{ item.badge }}
              </span>
            </div>
            <h4>{{ item.title }}</h4>
            <p>{{ item.desc }}</p>
          </article>
        </div>
      </section>

      <!-- FORMULAIRE DE CONTACT INTÉGRÉ -->
      <section id="contact" class="section container">
        <div class="contact-layout">
          <div class="contact-info">
            <span class="mono-tag text-acid">05 // CONTACT DIRECT</span>
            <h2>Construisons votre prochain projet ensemble.</h2>
            <p>
              Je suis à la recherche d’une <strong>alternance (1 an) ou d’un stage de fin d’études jusqu’en septembre 2027</strong>
              à Lyon ou en télétravail — également disponible pour des entretiens d’experts autour de ma thèse MBA sur l'IA autonome et la robotique de secours.
            </p>

            <div class="contact-direct-cards">
              <button class="direct-card" @click="handleEmailAction">
                <span class="mono-label text-cyan">EMAIL DIRECT (PROTÉGÉ ANTI-SCRAPING)</span>
                <strong>
                  <template v-if="emailCopied">✓ Adresse copiée : {{ revealedEmail }}</template>
                  <template v-else-if="emailRevealed">{{ revealedEmail }}</template>
                  <template v-else>Cliquer pour afficher & copier l’email ⎘</template>
                </strong>
              </button>

              <a :href="linkedinUrl" target="_blank" rel="noopener noreferrer" class="direct-card">
                <span class="mono-label text-acid">RÉSEAU PROFESSIONNEL</span>
                <strong>linkedin.com/in/mathilde-de-oliveira ↗</strong>
              </a>

              <a :href="githubUrl" target="_blank" rel="noopener noreferrer" class="direct-card">
                <span class="mono-label text-cyan">CODE & PROTOTYPES</span>
                <strong>github.com/Mathilde01m ↗</strong>
              </a>
            </div>

            <div class="cv-box">
              <a
                href="/CV_Mathilde_De_Oliveira.pdf"
                download="CV_Mathilde_De_Oliveira.pdf"
                class="btn-secondary"
              >
                Télécharger mon CV complet (PDF) ↓
              </a>
            </div>
          </div>

          <!-- Formulaire -->
          <div class="contact-form-card">
            <iframe
              name="formsubmit_iframe"
              style="display: none"
              aria-hidden="true"
              @load="handleIframeLoad"
            ></iframe>

            <div v-if="formStatus === 'success'" class="form-success-box">
              <div class="success-icon">✓</div>
              <h3>Message envoyé avec succès !</h3>
              <p>
                Merci pour votre prise de contact. Votre message a bien été transmis et je vous répondrai dans les plus brefs délais.
              </p>
              <button class="btn-secondary" @click="formStatus = 'idle'">
                Envoyer un autre message
              </button>
            </div>

            <form
              v-else
              ref="contactFormRef"
              method="POST"
              target="_blank"
              @submit.prevent="submitContactForm"
              class="contact-form"
            >
              <h3>Envoyer un message direct</h3>

              <!-- Paramètres FormSubmit + anti-spam -->
              <input
                type="hidden"
                name="_subject"
                :value="`[Portfolio] ${contactForm.subject} — ${contactForm.name}`"
              />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="false" />
              <input
                v-model="contactForm.honeypot"
                type="text"
                name="_honey"
                style="display: none"
                tabindex="-1"
                autocomplete="off"
              />

              <div class="form-group">
                <label for="contact-name">Nom & Entreprise *</label>
                <input
                  id="contact-name"
                  name="Nom"
                  v-model="contactForm.name"
                  type="text"
                  required
                  placeholder="Ex : Camille Martin — Sanofi"
                />
              </div>

              <div class="form-group">
                <label for="contact-email">Votre email *</label>
                <input
                  id="contact-email"
                  name="Email"
                  v-model="contactForm.email"
                  type="email"
                  required
                  placeholder="camille.martin@entreprise.com"
                />
              </div>

              <div class="form-group">
                <label for="contact-subject">Sujet de l'échange</label>
                <select id="contact-subject" name="Sujet" v-model="contactForm.subject">
                  <option v-if="isCustomSubject" :value="contactForm.subject">
                    {{ contactForm.subject }}
                  </option>
                  <option v-for="subj in presetSubjects" :key="subj" :value="subj">
                    {{ subj }}
                  </option>
                </select>
              </div>

              <div class="form-group">
                <label for="contact-message">Votre message *</label>
                <textarea
                  id="contact-message"
                  name="Message"
                  v-model="contactForm.message"
                  rows="4"
                  required
                  placeholder="Bonjour Mathilde, nous aimerions échanger avec vous au sujet de..."
                ></textarea>
              </div>

              <p v-if="formStatus === 'error'" class="form-error-msg">
                L'envoi automatique a été bloqué par votre navigateur ou réseau.
                <button
                  type="button"
                  class="fallback-mail-link"
                  @click="openFallbackMailClient"
                >
                  Ouvrir directement dans votre messagerie ↗
                </button>
              </p>

              <button
                type="submit"
                class="btn-primary submit-btn"
                :disabled="formStatus === 'submitting'"
              >
                {{ formStatus === 'submitting' ? 'Envoi en cours...' : 'Envoyer le message ↗' }}
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>

    <!-- ===================================================================== -->
    <!-- PAGE 2 : PAGE DÉDIÉE COMPÉTENCES                                      -->
    <!-- ===================================================================== -->
    <main v-else-if="currentPage === 'skills'" class="page-view container">
      <div class="page-header">
        <button class="back-btn" @click="navigateTo('home')">← Retour à l'accueil</button>
        <span class="section-eyebrow">MATRICE COMPLÈTE // 10 PÔLES D'EXPERTISE</span>
        <h1 class="page-title">
          L'ensemble de mes <span class="text-acid">compétences</span> & <span class="text-cyan">outils</span>
        </h1>
        <p class="page-lead">
          Un profil hybride à l'interface entre la gestion de projet agile, la communication digitale,
          la science des données (LightGBM/XGBoost/MCP) et l'ingénierie IoT médicale.
        </p>

        <div class="skills-toolbar">
          <input
            v-model="skillSearchQuery"
            type="search"
            class="search-input"
            placeholder="Rechercher une compétence ou un outil (ex: Python, MCP, ESP32, Make, SEO, Docker...)"
            aria-label="Rechercher une compétence"
          />

          <div class="filter-bar" role="tablist">
            <button
              v-for="f in skillFilters"
              :key="f.id"
              class="filter-btn"
              :class="{ active: activeSkillFilter === f.id }"
              @click="activeSkillFilter = f.id"
            >
              {{ f.label }}
            </button>
          </div>
        </div>
      </div>

      <div v-if="filteredSkills.length" class="bento-grid">
        <article
          v-for="skill in filteredSkills"
          :key="skill.id"
          class="bento-card"
          :class="skill.span"
          :style="{ '--card-accent': skill.accent }"
        >
          <div class="bento-top">
            <span class="mono-tag" :style="{ color: skill.accent }">{{ skill.tag }}</span>
            <span class="level-badge">{{ skill.level }}</span>
          </div>
          <h3>{{ skill.title }}</h3>
          <p>{{ skill.desc }}</p>
          <div class="tag-cloud">
            <span v-for="t in skill.tags" :key="t" class="tech-chip">{{ t }}</span>
          </div>
        </article>
      </div>

      <div v-else class="empty-state">
        <p>Aucune compétence ne correspond à « {{ skillSearchQuery }} ».</p>
        <button class="btn-secondary" @click="skillSearchQuery = ''; activeSkillFilter = 'all'">
          Réinitialiser les filtres
        </button>
      </div>

      <div class="page-bottom-nav">
        <button class="btn-primary" @click="navigateTo('projects')">
          Découvrir mes réalisations concrètes ↗
        </button>
      </div>
    </main>

    <!-- ===================================================================== -->
    <!-- PAGE 3 : PAGE DÉDIÉE RÉALISATIONS                                     -->
    <!-- ===================================================================== -->
    <main v-else-if="currentPage === 'projects'" class="page-view container">
      <div class="page-header">
        <button class="back-btn" @click="navigateTo('home')">← Retour à l'accueil</button>
        <span class="section-eyebrow">PORTFOLIO // ÉTUDES DE CAS & PROTOTYPES</span>
        <h1 class="page-title">
          Mes <span class="text-cyan">réalisations</span> & <span class="text-acid">projets</span>
        </h1>
        <p class="page-lead">
          Des dispositifs médicaux connectés aux modèles prédictifs SNCF et agents IA MCP,
          en passant par le CRM Pipline, l'app iOS Moby, la refonte Flunova et ma 2e place au concours Com'Handicap.
        </p>

        <div class="filter-bar" role="tablist">
          <button
            v-for="f in projectFilters"
            :key="f.id"
            class="filter-btn"
            :class="{ active: activeProjectFilter === f.id }"
            @click="activeProjectFilter = f.id"
          >
            {{ f.label }}
          </button>
        </div>
      </div>

      <div class="projects-grid">
        <article
          v-for="project in filteredProjects"
          :key="project.id"
          class="project-card"
          :style="{ '--proj-accent': project.accent }"
          @click="selectedProject = project"
          tabindex="0"
          @keydown.enter="selectedProject = project"
        >
          <div class="project-top">
            <span class="mono-tag" :style="{ color: project.accent }">{{ project.code }}</span>
            <span class="inspect-badge">Détails & Livrables ↗</span>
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

      <div class="page-bottom-nav">
        <button class="btn-secondary" @click="navigateTo('skills')">
          Voir la matrice des compétences ↗
        </button>
        <button class="btn-primary" @click="navigateTo('home', 'contact')">
          Me contacter directement ↓
        </button>
      </div>
    </main>

    <!-- FOOTER -->
    <footer class="footer container">
      <span>© 2026 Mathilde De Oliveira — Portfolio Vue 3</span>
      <div class="footer-links">
        <a :href="linkedinUrl" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <span>•</span>
        <a :href="githubUrl" target="_blank" rel="noopener noreferrer">GitHub</a>
        <span>•</span>
        <button class="footer-copy-btn" @click="handleEmailAction">
          <template v-if="emailCopied">✓ Email copié</template>
          <template v-else-if="emailRevealed">{{ revealedEmail }}</template>
          <template v-else>Copier l’email</template>
        </button>
      </div>
    </footer>

    <!-- MODALE DÉTAIL PROJET AVEC PAGINATION & BOUTONS D'ACTION -->
    <Transition name="modal-fade">
      <div v-if="selectedProject" class="modal-backdrop" @click.self="selectedProject = null">
        <div class="modal-panel" role="dialog" aria-modal="true">
          <div class="modal-header">
            <span class="mono-tag" :style="{ color: selectedProject.accent }">{{ selectedProject.code }}</span>
            <div class="modal-header-right">
              <span class="modal-counter">
                {{ String(selectedProjectIndex + 1).padStart(2, '0') }} / {{ String(modalProjectList.length).padStart(2, '0') }}
              </span>
              <button class="close-btn" @click="selectedProject = null" aria-label="Fermer">✕</button>
            </div>
          </div>

          <Transition name="slide-fade" mode="out-in">
            <div :key="selectedProject.id">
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

              <!-- Barre d'actions + Navigation Précédent / Suivant -->
              <div class="modal-footer-nav">
                <div class="modal-primary-cta">
                  <a
                    v-if="selectedProject.repoUrl"
                    :href="selectedProject.repoUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-primary"
                  >
                    Voir le dépôt sur GitHub ↗
                  </a>
                  <button
                    v-else
                    class="btn-primary"
                    @click="inquireProject(selectedProject)"
                  >
                    Demander une démo / le support ↓
                  </button>
                </div>

                <div class="modal-pagination" role="group" aria-label="Navigation entre projets">
                  <button
                    class="btn-page-nav"
                    @click="prevProject"
                    title="Projet précédent (Flèche gauche)"
                  >
                    ← Précédent
                  </button>
                  <button
                    class="btn-page-nav"
                    @click="nextProject"
                    title="Projet suivant (Flèche droite)"
                  >
                    Suivant →
                  </button>
                </div>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style>
:root {
  --bg: #fdfbff;
  --surface: rgba(255, 255, 255, 0.84);
  --surface-elevated: rgba(255, 255, 255, 0.97);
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
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}

/* Transitions Vue */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.22s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.slide-fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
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
.text-acid { color: var(--acid); }
.text-cyan { color: var(--cyan); }
.text-outline {
  background: var(--gradient-mermaid);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.mono-label, .mono-tag {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}

/* Navbar */
.navbar {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(253, 251, 255, 0.82);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(244, 63, 133, 0.15);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
}

.brand-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: none;
  border: none;
  cursor: pointer;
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
  gap: 18px;
}

.nav-link-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  color: var(--text-muted);
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  padding: 6px 10px;
  border-radius: 999px;
  cursor: pointer;
  transition: color 0.2s, background 0.2s;
}

.nav-link-btn:hover,
.nav-link-btn.active {
  color: var(--acid);
  background: rgba(244, 63, 133, 0.08);
}

.count-pill {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(0, 168, 204, 0.12);
  color: var(--cyan);
}

.nav-pill {
  text-decoration: none;
  background: rgba(0, 168, 204, 0.1);
  border: 1px solid rgba(0, 168, 204, 0.35);
  color: var(--cyan);
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  padding: 6px 14px;
  border-radius: 999px;
  transition: all 0.2s;
}

.nav-pill:hover {
  background: rgba(0, 168, 204, 0.18);
}

.btn-nav-cta {
  background: var(--gradient-mermaid);
  color: #ffffff;
  border: none;
  font-family: inherit;
  font-size: 0.88rem;
  padding: 9px 18px;
  border-radius: 999px;
  font-weight: 700;
  cursor: pointer;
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
  background: rgba(255, 255, 255, 0.97);
  border-bottom: 1px solid var(--border);
}

.mobile-nav-item {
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

/* Boutons & Social Chips */
.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: var(--gradient-mermaid);
  color: #ffffff;
  font-family: inherit;
  font-size: 0.95rem;
  font-weight: 700;
  text-decoration: none;
  padding: 14px 26px;
  border-radius: 999px;
  border: none;
  cursor: pointer;
  box-shadow: 0 10px 26px rgba(244, 63, 133, 0.28);
  transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 14px 32px rgba(0, 168, 204, 0.35);
}

.btn-primary:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.88);
  color: var(--text);
  text-decoration: none;
  font-weight: 600;
  padding: 13px 22px;
  border-radius: 999px;
  border: 1px solid rgba(0, 168, 204, 0.35);
  cursor: pointer;
  font-family: inherit;
  font-size: 0.93rem;
  backdrop-filter: blur(8px);
  transition: border-color 0.2s, background 0.2s, transform 0.2s;
}

.btn-secondary:hover {
  border-color: var(--acid);
  background: #ffffff;
  transform: translateY(-2px);
}

.social-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 18px;
}

.social-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--text-muted);
  text-decoration: none;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid rgba(244, 63, 133, 0.2);
  padding: 6px 14px;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.2s;
}

.social-chip:hover {
  color: var(--acid);
  border-color: var(--acid);
  background: #ffffff;
}

/* Sélecteur Recruteur : Quel est votre enjeu ? */
.challenge-panel {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 28px;
  background: var(--surface);
  border: 1px solid rgba(255, 255, 255, 0.95);
  border-top: 3px solid var(--ch-accent);
  border-radius: 24px;
  padding: 32px;
  backdrop-filter: blur(14px);
  box-shadow: 0 18px 44px rgba(28, 25, 43, 0.06);
}

.challenge-pitch h3 {
  font-family: var(--font-display);
  font-size: 1.55rem;
  line-height: 1.2;
  margin: 10px 0 14px;
}

.challenge-pitch p {
  color: var(--text-muted);
  font-size: 0.96rem;
  margin-bottom: 20px;
}

.challenge-kpi-banner {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 18px;
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(255, 240, 246, 0.8), rgba(235, 250, 255, 0.8));
  border: 1px solid rgba(244, 63, 133, 0.16);
  margin-bottom: 22px;
}

.challenge-kpi-banner strong {
  font-family: var(--font-display);
  font-size: 1.05rem;
  color: var(--text);
}

.challenge-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.proofs-title {
  display: block;
  color: var(--text-muted);
  margin-bottom: 12px;
}

.mini-projects-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.mini-project-card {
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(0, 168, 204, 0.18);
  border-radius: 16px;
  padding: 16px 18px;
  cursor: pointer;
  transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
}

.mini-project-card:hover {
  transform: translateX(4px);
  border-color: var(--acid);
  box-shadow: 0 10px 24px rgba(244, 63, 133, 0.1);
}

.mini-proj-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.mini-arrow {
  font-family: var(--font-mono);
  color: var(--cyan);
  font-weight: 700;
}

.mini-project-card h4 {
  font-family: var(--font-display);
  font-size: 1.05rem;
  margin-bottom: 4px;
}

.mini-project-card p {
  font-size: 0.84rem;
  color: var(--text-muted);
  line-height: 1.4;
}

/* Vues Pages Dédiées */
.page-view {
  padding: 44px 24px 80px;
}

.page-header {
  margin-bottom: 38px;
}

.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(244, 63, 133, 0.25);
  color: var(--acid);
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 600;
  padding: 7px 14px;
  border-radius: 999px;
  cursor: pointer;
  margin-bottom: 22px;
  transition: background 0.2s;
}

.back-btn:hover {
  background: #ffffff;
}

.page-title {
  font-family: var(--font-display);
  font-size: clamp(2.1rem, 4vw, 3.3rem);
  line-height: 1.1;
  margin-bottom: 14px;
}

.page-lead {
  color: var(--text-muted);
  font-size: 1.05rem;
  max-width: 66ch;
  margin-bottom: 26px;
}

.skills-toolbar {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.search-input {
  width: 100%;
  max-width: 560px;
  padding: 13px 20px;
  border-radius: 999px;
  border: 1px solid rgba(0, 168, 204, 0.35);
  background: rgba(255, 255, 255, 0.92);
  font-family: inherit;
  font-size: 0.94rem;
  color: var(--text);
  outline: none;
  box-shadow: 0 6px 20px rgba(0, 168, 204, 0.06);
}

.search-input:focus {
  border-color: var(--acid);
}

.empty-state {
  text-align: center;
  padding: 48px 20px;
  background: var(--surface);
  border-radius: 20px;
  border: 1px dashed rgba(244, 63, 133, 0.3);
}

.empty-state p {
  color: var(--text-muted);
  margin-bottom: 16px;
}

.page-bottom-nav {
  margin-top: 48px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
}

/* Hero */
.hero {
  padding: 72px 24px 60px;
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
  margin-bottom: 30px;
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
  padding: 72px 24px;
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

/* Filtres */
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-btn {
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(244, 63, 133, 0.22);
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
  border: 1px solid rgba(255, 255, 255, 0.92);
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

.level-badge {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(147, 51, 234, 0.08);
  color: var(--iris);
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
.timeline-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.timeline-card {
  background: var(--surface);
  border: 1px solid rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 26px;
  box-shadow: 0 12px 32px rgba(28, 25, 43, 0.05);
  transition: transform 0.2s, border-color 0.2s;
}

.timeline-card:hover {
  transform: translateY(-3px);
  border-color: var(--tl-accent);
}

.tl-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.tl-place {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 999px;
}

.timeline-card h4 {
  font-family: var(--font-display);
  font-size: 1.2rem;
  margin-bottom: 10px;
}

.timeline-card p {
  color: var(--text-muted);
  font-size: 0.91rem;
}

/* Formulaire de Contact Intégré */
.contact-layout {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 32px;
  background: linear-gradient(135deg, rgba(255, 232, 243, 0.78), rgba(222, 247, 255, 0.82));
  border: 1px solid rgba(244, 63, 133, 0.25);
  border-radius: 28px;
  padding: 40px;
  box-shadow: 0 22px 54px rgba(244, 63, 133, 0.1);
}

.contact-info h2 {
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 2.8vw, 2.25rem);
  line-height: 1.15;
  margin: 10px 0 14px;
}

.contact-info p {
  color: var(--text-muted);
  font-size: 0.96rem;
  margin-bottom: 24px;
}

.contact-direct-cards {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 22px;
}

.direct-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  text-align: left;
  text-decoration: none;
  background: rgba(255, 255, 255, 0.88);
  border: 1px solid rgba(0, 168, 204, 0.22);
  border-radius: 14px;
  padding: 12px 16px;
  cursor: pointer;
  font-family: inherit;
  transition: border-color 0.2s, transform 0.2s;
}

.direct-card:hover {
  border-color: var(--acid);
  transform: translateX(3px);
}

.direct-card strong {
  color: var(--text);
  font-size: 0.92rem;
}

.contact-form-card {
  background: #ffffff;
  border: 1px solid rgba(244, 63, 133, 0.2);
  border-radius: 22px;
  padding: 30px;
  box-shadow: 0 16px 40px rgba(28, 25, 43, 0.07);
}

.contact-form h3,
.form-success-box h3 {
  font-family: var(--font-display);
  font-size: 1.35rem;
  margin-bottom: 18px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
}

.form-group label {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 12px 15px;
  border-radius: 12px;
  border: 1px solid rgba(0, 168, 204, 0.3);
  background: #fcfbfe;
  font-family: inherit;
  font-size: 0.94rem;
  color: var(--text);
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: var(--acid);
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(244, 63, 133, 0.12);
}

.submit-btn {
  width: 100%;
  margin-top: 6px;
}

.form-error-msg {
  color: #be123c;
  font-size: 0.85rem;
  margin-bottom: 12px;
}

.fallback-mail-link {
  background: none;
  border: none;
  color: inherit;
  font-family: inherit;
  font-size: inherit;
  font-weight: 700;
  text-decoration: underline;
  cursor: pointer;
  margin-left: 4px;
}

.form-success-box {
  text-align: center;
  padding: 28px 12px;
}

.success-icon {
  width: 54px;
  height: 54px;
  border-radius: 50%;
  background: var(--gradient-mermaid);
  color: #ffffff;
  font-size: 1.5rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
  box-shadow: 0 10px 24px rgba(244, 63, 133, 0.3);
}

.form-success-box p {
  color: var(--text-muted);
  margin-bottom: 22px;
}

/* Footer */
.footer {
  border-top: 1px solid rgba(244, 63, 133, 0.15);
  padding: 28px 24px 44px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  color: var(--text-muted);
  font-size: 0.85rem;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  font-family: var(--font-mono);
  font-size: 0.76rem;
}

.footer-links a,
.footer-copy-btn {
  color: var(--text-muted);
  text-decoration: none;
  font-weight: 600;
  background: none;
  border: none;
  font-family: inherit;
  font-size: inherit;
  cursor: pointer;
}

.footer-links a:hover,
.footer-copy-btn:hover {
  color: var(--acid);
}

/* Modales & Pagination */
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
  max-width: 680px;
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
  gap: 12px;
  margin-bottom: 12px;
}

.modal-header-right {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.modal-counter {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--text-muted);
  background: rgba(0, 168, 204, 0.08);
  padding: 4px 10px;
  border-radius: 999px;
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
  transition: background 0.2s;
}

.close-btn:hover {
  background: rgba(244, 63, 133, 0.16);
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

.modal-footer-nav {
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid rgba(244, 63, 133, 0.15);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
}

.modal-pagination {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.btn-page-nav {
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(0, 168, 204, 0.3);
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 600;
  padding: 9px 14px;
  border-radius: 999px;
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s, background 0.2s;
}

.btn-page-nav:hover {
  border-color: var(--acid);
  color: var(--acid);
  background: rgba(244, 63, 133, 0.05);
}

/* Responsive */
@media (max-width: 980px) {
  .hero-grid,
  .challenge-panel,
  .projects-grid,
  .timeline-grid-3,
  .contact-layout {
    grid-template-columns: 1fr;
  }

  .bento-grid {
    grid-template-columns: 1fr;
  }

  .col-span-2, .col-span-1 {
    grid-column: span 1;
  }
}

@media (max-width: 820px) {
  .nav-links {
    display: none;
  }

  .mobile-toggle {
    display: inline-flex;
  }

  .hero {
    padding-top: 48px;
  }

  .contact-layout,
  .challenge-panel {
    padding: 24px;
  }

  .modal-footer-nav {
    flex-direction: column;
    align-items: stretch;
  }

  .modal-primary-cta .btn-primary {
    width: 100%;
  }

  .modal-pagination {
    justify-content: space-between;
  }
}
</style>