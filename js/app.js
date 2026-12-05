// MISHITA MAGGO · Biotechnology-Led Healthcare Education Platform
import { ARTICLES, VISUAL_EXPLAINERS, EDITORIAL_PILLARS } from './data.js';

const state = {
  currentRoute: 'home',
  activeDiagramIndex: 0,
  filters: {
    articles: 'all',
    searchQuery: '',
    visuals: 'all'
  }
};

// ==========================================================================
// Toast Feedback
// ==========================================================================
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast show';
  toast.innerHTML = `<span>✓</span> <span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3400);
}

// ==========================================================================
// Routing & Dynamic SEO
// ==========================================================================
const ROUTE_SEO = {
  home: {
    title: 'Mishita Maggo · Biotechnology-Led Healthcare Education Platform',
    description: 'Mishita Maggo is a biotechnology-led healthcare education platform exploring human biology, health research, medical science, and emerging healthcare technologies.',
    url: 'https://mishitamaggo.github.io/Maggo/'
  },
  articles: {
    title: 'Research Articles · Mishita Maggo | Biology & Medical Science',
    description: 'Evidence-based articles and literature reviews explaining human biology, genomic medicine, diagnostics, and translational research.',
    url: 'https://mishitamaggo.github.io/Maggo/articles'
  },
  visuals: {
    title: 'Visual Explainers & Diagrams · Mishita Maggo',
    description: 'Clean biological diagrams, technical mechanisms, lab photography, and medical illustrations making complex science clear.',
    url: 'https://mishitamaggo.github.io/Maggo/visuals'
  },
  about: {
    title: 'About · Mishita Maggo | Independent Science Publication',
    description: 'Mission, editorial methodology, and evidence standards behind Mishita Maggo.',
    url: 'https://mishitamaggo.github.io/Maggo/about'
  },
  contact: {
    title: 'Contact · Mishita Maggo',
    description: 'Connect with Mishita Maggo for research collaborations, scientific peer feedback, and editorial inquiries.',
    url: 'https://mishitamaggo.github.io/Maggo/contact'
  }
};

function updatePageSEO(route) {
  const meta = ROUTE_SEO[route] || ROUTE_SEO.home;
  document.title = meta.title;
  const setAttr = (sel, attr, val) => {
    const el = document.querySelector(sel);
    if (el) el.setAttribute(attr, val);
  };
  setAttr('meta[name="description"]', 'content', meta.description);
  setAttr('link[rel="canonical"]', 'href', meta.url);
  setAttr('meta[property="og:title"]', 'content', meta.title);
  setAttr('meta[property="og:description"]', 'content', meta.description);
  setAttr('meta[property="og:url"]', 'content', meta.url);
  setAttr('meta[name="twitter:title"]', 'content', meta.title);
  setAttr('meta[name="twitter:description"]', 'content', meta.description);
  setAttr('meta[name="twitter:url"]', 'content', meta.url);
}

function getRouteFromPath(pathname) {
  if (!pathname) return 'home';
  let clean = pathname.replace(/^\/+|\/+$/g, '').toLowerCase().replace(/\.html$/, '');

  if (clean.startsWith('maggo/')) {
    clean = clean.slice('maggo/'.length);
  } else if (clean === 'maggo') {
    clean = '';
  }
  if (clean.includes('/')) clean = clean.split('/')[0];

  if (!clean || clean === 'index' || clean === 'home') return 'home';
  if (clean === 'articles' || clean === 'journal' || clean === 'research' || clean === 'essays') return 'articles';
  if (clean === 'visuals' || clean === 'diagrams' || clean === 'designs' || clean === 'illustrations') return 'visuals';
  if (clean === 'about' || clean === 'story' || clean === 'mission') return 'about';
  if (clean === 'contact' || clean === 'inquiries') return 'contact';
  return 'home';
}

const BASE_PATH = (window.location.pathname.startsWith('/Maggo/') || window.location.pathname === '/Maggo') ? '/Maggo' : '';

export function navigateTo(urlPath, options = {}) {
  if (options.articleCategory) {
    state.filters.articles = options.articleCategory;
    state.filters.searchQuery = '';
  }
  const targetRoute = getRouteFromPath(urlPath);
  const cleanUrl = BASE_PATH + (targetRoute === 'home' ? '/' : '/' + targetRoute);
  if (window.location.pathname !== cleanUrl) {
    window.history.pushState({ route: targetRoute }, '', cleanUrl);
  }
  handleRoute();
}

window.navigateTo = navigateTo;

function initRouter() {
  window.addEventListener('popstate', handleRoute);

  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (!href) return;
    if (href.startsWith('/') && !href.startsWith('//') && !anchor.hasAttribute('target')) {
      e.preventDefault();
      navigateTo(href);
    }
  });

  handleRoute();
}

function handleRoute() {
  state.currentRoute = getRouteFromPath(window.location.pathname);

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('data-route') === state.currentRoute);
  });

  const mainContent = document.getElementById('main-content');
  if (!mainContent) return;

  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeMobileMenu();
  updatePageSEO(state.currentRoute);

  switch (state.currentRoute) {
    case 'home':
      renderHome(mainContent);
      break;
    case 'articles':
      renderArticles(mainContent);
      break;
    case 'visuals':
      renderVisuals(mainContent);
      break;
    case 'about':
      renderAbout(mainContent);
      break;
    case 'contact':
      renderContact(mainContent);
      break;
    default:
      renderHome(mainContent);
  }
}

// ==========================================================================
// 1. HOME VIEW (Modern Research & Education Platform)
// ==========================================================================
const DISCIPLINES = [
  {
    code: '01 · BIOLOGY',
    name: 'Human Biology',
    summary: 'Neuroplasticity, cellular immunology, cardiopulmonary physiology, and tissue dynamics.',
    filter: 'Human Biology'
  },
  {
    code: '02 · RESEARCH',
    name: 'Health Research',
    summary: 'Clinical trial architecture, assay reproducibility, and translational evidence.',
    filter: 'Health Research'
  },
  {
    code: '03 · MEDICINE',
    name: 'Medical Science',
    summary: 'Molecular diagnostics, fragmentomics, pathology frameworks, and biomarkers.',
    filter: 'Medical Science'
  },
  {
    code: '04 · BIOTECH',
    name: 'Emerging Tech',
    summary: 'CRISPR base editing, ionizable lipid nanoparticles, and microfluidic biochips.',
    filter: 'Emerging Healthcare Technologies'
  }
];

function renderHome(container) {
  const leadArticle = ARTICLES[0];
  const featuredArticles = ARTICLES.slice(1, 4);
  const activeDiagram = VISUAL_EXPLAINERS[state.activeDiagramIndex] || VISUAL_EXPLAINERS[0];

  container.innerHTML = `
    <!-- MODERN HERO SECTION -->
    <section class="hero-platform">
      <div class="container">
        <div class="hero-grid">
          <div class="hero-copy">
            <span class="hero-pill">Biotechnology &amp; Healthcare Education</span>
            <h1>The science shaping human health, explained with clarity.</h1>
            <p class="lead">
              Mishita Maggo is a biotechnology-led healthcare education platform exploring human biology, health research, medical science, and emerging healthcare technologies through research-based articles and visual storytelling.
            </p>
            <div class="hero-actions">
              <a href="/articles" class="btn-primary">Explore Research Articles</a>
              <a href="/visuals" class="btn-secondary">Browse Visual Diagrams</a>
            </div>
            <div class="hero-metrics">
              <div class="hero-metric-item">
                <strong>Evidence-Led</strong>
                <span>Anchored in primary literature</span>
              </div>
              <div class="hero-metric-item">
                <strong>Visual First</strong>
                <span>Clean diagrams &amp; lab plates</span>
              </div>
              <div class="hero-metric-item">
                <strong>Independent</strong>
                <span>Zero wellness or clinic hype</span>
              </div>
            </div>
          </div>

          <div class="hero-media-card">
            <img src="${leadArticle.image}" alt="${leadArticle.title}" loading="eager">
            <div class="hero-media-caption">
              <span><strong>Featured Study:</strong> ${leadArticle.title}</span>
              <button type="button" onclick="openArticleReader('${leadArticle.id}')">Read Study →</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4 CORE DISCIPLINES EXPLORER -->
    <section class="disciplines-band">
      <div class="container">
        <div class="disciplines-grid">
          ${DISCIPLINES.map(d => `
            <button type="button" class="discipline-tile" data-discipline-filter="${d.filter}">
              <span class="meta-tag">${d.code}</span>
              <h3>${d.name}</h3>
              <p>${d.summary}</p>
              <span class="discipline-tile-arrow">Explore topic →</span>
            </button>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- FEATURED RESEARCH ARTICLES -->
    <section class="platform-section">
      <div class="container">
        <div class="section-header-row">
          <div class="section-header-copy">
            <span class="eyebrow">Research Library</span>
            <h2>Latest Scientific Articles</h2>
            <p>Peer-reviewed syntheses translating molecular mechanisms and clinical findings into clear, structured explanations.</p>
          </div>
          <a href="/articles" class="btn-secondary">View All ${ARTICLES.length} Articles →</a>
        </div>

        <div class="articles-grid">
          ${featuredArticles.map(article => `
            <article class="article-card" onclick="openArticleReader('${article.id}')">
              <div class="article-card-img">
                <img src="${article.image}" alt="${article.title}" loading="lazy">
              </div>
              <div class="article-card-body">
                <div class="article-card-meta">
                  <span class="eyebrow">${article.category}</span>
                  <span class="meta-tag">${article.readTime}</span>
                </div>
                <h3 class="article-card-title">${article.title}</h3>
                <p class="article-card-excerpt">${article.excerpt}</p>
                <div class="article-card-footer">
                  <span>${article.date}</span>
                  <span>Read Article →</span>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- INTERACTIVE VISUAL STORYTELLING WORKBENCH -->
    <section class="platform-section">
      <div class="container">
        <div class="section-header-row">
          <div class="section-header-copy">
            <span class="eyebrow">Interactive Explainers</span>
            <h2>Visualizing Biological Mechanisms</h2>
            <p>Select a mechanism below to inspect the technical diagram alongside its biological summary and source research.</p>
          </div>
          <a href="/visuals" class="btn-secondary">Full Visual Archive →</a>
        </div>

        <div class="workbench-box">
          <div class="workbench-tabs" role="tablist" aria-label="Scientific Diagrams">
            ${VISUAL_EXPLAINERS.slice(0, 5).map((item, idx) => `
              <button
                type="button"
                role="tab"
                aria-selected="${idx === state.activeDiagramIndex}"
                class="workbench-tab-btn ${idx === state.activeDiagramIndex ? 'active' : ''}"
                data-workbench-tab="${idx}">
                ${item.figureNumber} · ${item.category}
              </button>
            `).join('')}
          </div>

          <div class="workbench-stage" id="workbench-stage">
            <div class="workbench-canvas">
              ${activeDiagram.svg ? activeDiagram.svg : `<img src="${activeDiagram.image}" alt="${activeDiagram.title}">`}
            </div>
            <div class="workbench-info">
              <span class="meta-tag">${activeDiagram.figureNumber} · ${activeDiagram.origin}</span>
              <h3>${activeDiagram.title}</h3>
              <p>${activeDiagram.subtitle}</p>
              <p style="font-size: 0.9rem; border-top: 1px solid var(--color-grey); padding-top: 0.85rem;">${activeDiagram.caption}</p>
              <div style="display: flex; gap: 0.75rem; flex-wrap: wrap; margin-top: 0.5rem;">
                <button type="button" class="btn-primary" onclick="openArticleReader('${activeDiagram.linkedArticleId}')">Read Companion Article</button>
                <button type="button" class="btn-secondary" onclick="openVisualModal('${activeDiagram.id}')">Expand Figure</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ABOUT & EVIDENCE STANDARDS SPLIT -->
    <section class="platform-section">
      <div class="container">
        <div class="mission-split">
          <div class="mission-illustration-frame">
            <img src="assets/images/science/medical_illustration_anatomy.jpg" alt="Neuro-vascular and pulmonary alveolar anatomical medical illustration" loading="lazy">
          </div>

          <div style="display: flex; flex-direction: column; gap: 1rem;">
            <span class="eyebrow">Publication Approach</span>
            <h2>Built for Evidence, Curiosity &amp; Clarity</h2>
            <p>
              Instead of sensational headlines or oversimplified advice, every piece focuses on how biological systems work at the molecular, cellular, and clinical levels.
            </p>
            <div class="mission-list">
              ${EDITORIAL_PILLARS.map(p => `
                <div class="mission-item">
                  <h3>${p.title}</h3>
                  <p>${p.summary}</p>
                </div>
              `).join('')}
            </div>
            <div class="hero-actions">
              <a href="/about" class="btn-primary">About Mishita Maggo</a>
              <a href="/contact" class="btn-secondary">Editorial Inquiries</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  // Wire discipline shortcuts
  container.querySelectorAll('[data-discipline-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      navigateTo('/articles', { articleCategory: btn.getAttribute('data-discipline-filter') });
    });
  });

  // Wire interactive diagram workbench tabs without full scroll jump
  container.querySelectorAll('[data-workbench-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      state.activeDiagramIndex = Number(tab.getAttribute('data-workbench-tab'));
      renderHome(container);
    });
  });
}

// ==========================================================================
// 2. ARTICLES PAGE (Searchable & Filterable Research Library)
// ==========================================================================
function renderArticles(container) {
  const categories = ['all', 'Human Biology', 'Medical Science', 'Health Research', 'Emerging Healthcare Technologies'];
  const activeCat = state.filters.articles || 'all';
  const query = (state.filters.searchQuery || '').trim().toLowerCase();

  const filtered = ARTICLES.filter(a => {
    const matchesCat = activeCat === 'all' || a.category === activeCat;
    const matchesSearch = !query ||
      a.title.toLowerCase().includes(query) ||
      a.subtitle.toLowerCase().includes(query) ||
      a.excerpt.toLowerCase().includes(query) ||
      a.category.toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });

  container.innerHTML = `
    <div class="container">
      <div class="subpage-header">
        <span class="eyebrow">Research Archive</span>
        <h1>Articles &amp; Literature Syntheses</h1>
        <p>Evidence-led explainers examining human biology, diagnostics, translational medicine, and biotechnology.</p>
      </div>

      <div class="controls-toolbar">
        <div class="filter-pills">
          ${categories.map(cat => `
            <button type="button" class="filter-pill-btn ${activeCat === cat ? 'active' : ''}" data-article-filter="${cat}">
              ${cat === 'all' ? 'All Topics' : cat}
            </button>
          `).join('')}
        </div>

        <div class="search-input-wrap">
          <input type="search" id="article-search-input" value="${state.filters.searchQuery || ''}" placeholder="Search topics, CRISPR, biomarkers..." aria-label="Search research articles">
        </div>
      </div>

      ${filtered.length === 0 ? `
        <div style="border: 1px solid var(--color-grey); border-radius: var(--radius-md); padding: 3rem; text-align: center; margin-bottom: 4rem;">
          <h3>No matching articles found</h3>
          <p style="margin: 0.5rem 0 1.25rem 0;">Try clearing your search filter or selecting another scientific discipline.</p>
          <button type="button" class="btn-secondary" id="reset-article-filters">Reset Filters</button>
        </div>
      ` : `
        <div class="articles-grid" style="margin-bottom: 4.5rem;">
          ${filtered.map(article => `
            <article class="article-card" onclick="openArticleReader('${article.id}')">
              <div class="article-card-img">
                <img src="${article.image}" alt="${article.title}" loading="lazy">
              </div>
              <div class="article-card-body">
                <div class="article-card-meta">
                  <span class="eyebrow">${article.category}</span>
                  <span class="meta-tag">${article.readTime}</span>
                </div>
                <h3 class="article-card-title">${article.title}</h3>
                <p class="article-card-excerpt">${article.excerpt}</p>
                <div class="article-card-footer">
                  <span>${article.date}</span>
                  <span>Read Article →</span>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      `}
    </div>
  `;

  container.querySelectorAll('[data-article-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.filters.articles = btn.getAttribute('data-article-filter');
      renderArticles(container);
    });
  });

  const searchInput = container.querySelector('#article-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.filters.searchQuery = e.target.value;
      const cursorPos = searchInput.selectionStart;
      renderArticles(container);
      const refreshed = container.querySelector('#article-search-input');
      if (refreshed) {
        refreshed.focus();
        refreshed.setSelectionRange(cursorPos, cursorPos);
      }
    });
  }

  const resetBtn = container.querySelector('#reset-article-filters');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.filters.articles = 'all';
      state.filters.searchQuery = '';
      renderArticles(container);
    });
  }
}

// ==========================================================================
// 3. VISUALS PAGE (Diagrams, Plates & Medical Illustrations)
// ==========================================================================
function renderVisuals(container) {
  const categories = ['all', 'Mechanisms', 'Delivery Systems', 'Diagnostics', 'Cellular Biology', 'Research Methods', 'Anatomy & Physiology'];
  const activeCat = state.filters.visuals || 'all';

  const filtered = activeCat === 'all'
    ? VISUAL_EXPLAINERS
    : VISUAL_EXPLAINERS.filter(v => v.category === activeCat);

  container.innerHTML = `
    <div class="container">
      <div class="subpage-header">
        <span class="eyebrow">Visual Storytelling</span>
        <h1>Scientific Diagrams &amp; Medical Illustrations</h1>
        <p>Technical schematics, experimental pipelines, and anatomical plates designed to make complex biological mechanisms easier to follow.</p>
      </div>

      <div class="controls-toolbar">
        <div class="filter-pills">
          ${categories.map(cat => `
            <button type="button" class="filter-pill-btn ${activeCat === cat ? 'active' : ''}" data-visual-filter="${cat}">
              ${cat === 'all' ? 'All Figures' : cat}
            </button>
          `).join('')}
        </div>
        <span class="meta-tag">${filtered.length} ${filtered.length === 1 ? 'Figure' : 'Figures'}</span>
      </div>

      <div class="visuals-grid">
        ${filtered.map(item => `
          <article class="visual-card" onclick="openVisualModal('${item.id}')">
            <div class="visual-card-canvas">
              ${item.svg ? item.svg : `<img src="${item.image}" alt="${item.title}" loading="lazy">`}
            </div>
            <div class="visual-card-body">
              <div class="article-card-meta">
                <span class="eyebrow">${item.figureNumber} · ${item.category}</span>
                <span class="meta-tag">${item.origin}</span>
              </div>
              <h3>${item.title}</h3>
              <p style="font-size: 0.9rem;">${item.subtitle}</p>
              <div class="article-card-footer" style="margin-top: 0.5rem;">
                <span>Click to expand figure</span>
                <span>Inspect →</span>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    </div>
  `;

  container.querySelectorAll('[data-visual-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.filters.visuals = btn.getAttribute('data-visual-filter');
      renderVisuals(container);
    });
  });
}

// ==========================================================================
// 4. ABOUT PAGE
// ==========================================================================
function renderAbout(container) {
  container.innerHTML = `
    <div class="container">
      <div class="subpage-header">
        <span class="eyebrow">About the Platform</span>
        <h1>Mishita Maggo</h1>
        <p class="lead">
          A biotechnology-led healthcare education platform exploring human biology, health research, medical science, and emerging healthcare technologies.
        </p>
      </div>

      <div class="about-layout">
        <aside class="about-profile-card">
          <img src="assets/images/founder_mishita.jpg" alt="Mishita Maggo, Founder & Editor">
          <div>
            <h3>Mishita Maggo</h3>
            <span class="meta-tag">Founder &amp; Science Editor</span>
          </div>
          <p style="font-size: 0.9rem;">
            Focused on translating biotechnology, clinical research methodology, and human biology into clear visual and written explainers.
          </p>
          <a href="mailto:mishitamaggo23@gmail.com" class="btn-secondary" style="width: 100%; font-size: 0.78rem;">mishitamaggo23@gmail.com</a>
        </aside>

        <div class="about-content">
          <div>
            <span class="eyebrow">Mission</span>
            <h2 style="margin: 0.4rem 0 0.85rem 0;">Making Complex Science Understandable</h2>
            <p>
              Biomedical discovery evolves rapidly across gene editing, liquid biopsies, spatial biology, and nucleic acid delivery. Yet meaningful explanations are often trapped either inside dense technical papers or oversimplified consumer wellness blogs.
            </p>
            <p style="margin-top: 1rem;">
              Through research-based articles and visual storytelling, Mishita Maggo bridges that gap—examining what happens at the biological level, what evidence supports emerging medical technologies, and what scientific challenges remain unsolved.
            </p>
          </div>

          <blockquote class="about-quote">
            "Focus on evidence, curiosity, and clear explanations of the science shaping human health."
          </blockquote>

          <div>
            <span class="eyebrow">Core Pillars</span>
            <h2 style="margin: 0.4rem 0 0.85rem 0;">What We Cover</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 1rem;">
              ${DISCIPLINES.map(d => `
                <div class="mission-item">
                  <span class="meta-tag">${d.code}</span>
                  <h3 style="margin-top: 0.35rem;">${d.name}</h3>
                  <p>${d.summary}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <div style="border: 1px solid var(--color-black); border-radius: var(--radius-md); padding: 1.75rem;">
            <span class="eyebrow">Editorial Standards</span>
            <h3 style="margin: 0.4rem 0 0.85rem 0;">Independent Science Publication Principles</h3>
            <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.65rem; font-size: 0.94rem;">
              <li><strong>— Primary Peer-Reviewed Sources:</strong> Articles directly cite foundational journals and clinical data.</li>
              <li><strong>— Educational Focus Only:</strong> An independent learning resource—never a clinic, hospital, or commercial wellness brand.</li>
              <li><strong>— Visual Precision:</strong> Clean schematic diagrams designed to clarify mechanisms step by step.</li>
            </ul>
          </div>

          <div class="hero-actions">
            <a href="/articles" class="btn-primary">Read Research Articles</a>
            <a href="/visuals" class="btn-secondary">Explore Diagrams</a>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ==========================================================================
// 5. CONTACT PAGE (Email Correspondence Only)
// ==========================================================================
function renderContact(container) {
  container.innerHTML = `
    <div class="container">
      <div class="subpage-header">
        <span class="eyebrow">Correspondence</span>
        <h1>Contact &amp; Editorial Inquiries</h1>
        <p>Reach out for scientific feedback, research collaborations, academic permissions, or editorial questions.</p>
      </div>

      <div class="contact-layout">
        <div class="contact-card">
          <h2 style="font-size: 1.6rem; margin-bottom: 1.25rem;">Direct Contact</h2>
          <div style="display: flex; flex-direction: column; gap: 1.25rem;">
            <div style="border-bottom: 1px solid var(--color-grey); padding-bottom: 1rem;">
              <span class="meta-tag">Editorial &amp; Research Desk</span>
              <div style="margin-top: 0.35rem;">
                <a href="mailto:mishitamaggo23@gmail.com" style="text-decoration: underline; font-weight: 500;">mishitamaggo23@gmail.com</a>
              </div>
            </div>
            <div style="border-bottom: 1px solid var(--color-grey); padding-bottom: 1rem;">
              <span class="meta-tag">Peer Feedback &amp; Citations</span>
              <div style="margin-top: 0.35rem;">
                <a href="mailto:mishitamaggo23@gmail.com" style="text-decoration: underline; font-weight: 500;">mishitamaggo23@gmail.com</a>
              </div>
            </div>
            <div>
              <span class="meta-tag">Academic &amp; Visual Permissions</span>
              <div style="margin-top: 0.35rem;">
                <a href="mailto:mishitamaggo23@gmail.com" style="text-decoration: underline; font-weight: 500;">mishitamaggo23@gmail.com</a>
              </div>
            </div>
          </div>
        </div>

        <div class="contact-card">
          <h2 style="font-size: 1.6rem; margin-bottom: 1.25rem;">Send a Message</h2>
          <form id="contact-inquiry-form" class="form-grid">
            <div class="form-group">
              <label class="form-label">Full Name *</label>
              <input type="text" name="name" required placeholder="Dr. Ananya Rao">
            </div>
            <div class="form-group">
              <label class="form-label">Email Address *</label>
              <input type="email" name="email" required placeholder="name@institution.edu">
            </div>
            <div class="form-group full-width">
              <label class="form-label">Topic</label>
              <select name="type">
                <option value="Research & Editorial Inquiry">Research &amp; Editorial Inquiry</option>
                <option value="Scientific Peer Review / Feedback">Scientific Peer Review / Feedback</option>
                <option value="Visual Storytelling Collaboration">Visual Storytelling Collaboration</option>
                <option value="Educational Partnership">Educational Partnership</option>
              </select>
            </div>
            <div class="form-group full-width">
              <label class="form-label">Message *</label>
              <textarea name="message" rows="4" required placeholder="Share your question, feedback, or inquiry..."></textarea>
            </div>
            <div class="form-group full-width">
              <button type="submit" class="btn-primary" style="width: 100%;">Send Message →</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;

  const form = container.querySelector('#contact-inquiry-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = new FormData(form).get('name');
      showToast(`Thank you, ${name}. Your note has been prepared for mishitamaggo23@gmail.com.`);
      form.reset();
    });
  }
}

// ==========================================================================
// 6. INTERACTIVE READER & DIAGRAM MODALS
// ==========================================================================
function ensureModal() {
  let modal = document.getElementById('pub-reader-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'pub-reader-modal';
    modal.className = 'pub-modal-backdrop';
    document.body.appendChild(modal);
  }
  return modal;
}

window.closePublicationModal = function() {
  const modal = document.getElementById('pub-reader-modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
};

window.openArticleReader = function(articleId) {
  const article = ARTICLES.find(a => a.id === articleId);
  if (!article) return;

  const modal = ensureModal();
  modal.innerHTML = `
    <div class="pub-modal-dialog" onclick="event.stopPropagation()">
      <div class="pub-modal-header">
        <span class="eyebrow">${article.category} · ${article.readTime}</span>
        <button type="button" class="pub-modal-close" onclick="closePublicationModal()" aria-label="Close">✕</button>
      </div>
      <div class="pub-modal-scroll">
        <div>
          <h2 style="font-size: clamp(1.55rem, 2.8vw, 2.2rem); margin-bottom: 0.65rem;">${article.title}</h2>
          <p class="lead" style="margin-bottom: 0.85rem;">${article.subtitle}</p>
          <div class="meta-tag" style="border-top: 1px solid var(--color-grey); border-bottom: 1px solid var(--color-grey); padding: 0.5rem 0;">
            BY ${article.author.toUpperCase()} · ${article.date}
          </div>
        </div>

        <div class="pub-modal-figure">
          <img src="${article.image}" alt="${article.title}">
          <div class="pub-modal-caption">${article.imageCaption}</div>
        </div>

        <div class="pub-modal-body">
          ${article.body.slice(0, 2).map(p => `<p>${p}</p>`).join('')}
        </div>

        ${article.diagram ? `
          <div class="pub-modal-figure">
            ${article.diagram}
            <div class="pub-modal-caption">${article.diagramCaption}</div>
          </div>
        ` : ''}

        <div class="pub-modal-body">
          ${article.body.slice(2).map(p => `<p>${p}</p>`).join('')}
        </div>

        <div class="pub-citations-box">
          <h4>Primary References</h4>
          <ul>
            ${article.citations.map((cite, idx) => `<li>[${idx + 1}] ${cite}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  `;

  modal.onclick = window.closePublicationModal;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

window.openVisualModal = function(visualId) {
  const visual = VISUAL_EXPLAINERS.find(v => v.id === visualId);
  if (!visual) return;

  const linkedArticle = ARTICLES.find(a => a.id === visual.linkedArticleId);
  const modal = ensureModal();

  modal.innerHTML = `
    <div class="pub-modal-dialog" onclick="event.stopPropagation()">
      <div class="pub-modal-header">
        <span class="eyebrow">${visual.figureNumber} · ${visual.category}</span>
        <button type="button" class="pub-modal-close" onclick="closePublicationModal()" aria-label="Close">✕</button>
      </div>
      <div class="pub-modal-scroll">
        <div>
          <h2 style="font-size: clamp(1.45rem, 2.5vw, 2rem); margin-bottom: 0.45rem;">${visual.title}</h2>
          <p>${visual.subtitle}</p>
        </div>

        <div class="pub-modal-figure">
          ${visual.svg ? visual.svg : `<img src="${visual.image}" alt="${visual.title}">`}
          <div class="pub-modal-caption">${visual.caption}</div>
        </div>

        ${linkedArticle ? `
          <div style="border-top: 1px solid var(--color-grey); padding-top: 1.15rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
            <div>
              <span class="meta-tag">Companion Research Article</span>
              <div style="font-family: var(--font-serif); font-size: 1.12rem; font-weight: 600; margin-top: 0.25rem;">${linkedArticle.title}</div>
            </div>
            <button type="button" class="btn-primary" onclick="openArticleReader('${linkedArticle.id}')">Read Full Article →</button>
          </div>
        ` : ''}
      </div>
    </div>
  `;

  modal.onclick = window.closePublicationModal;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

// ==========================================================================
// Boot & Mobile Menu
// ==========================================================================
function toggleMobileMenu() {
  const drawer = document.getElementById('mobile-menu-drawer');
  if (drawer) drawer.classList.toggle('active');
}

function closeMobileMenu() {
  const drawer = document.getElementById('mobile-menu-drawer');
  if (drawer) drawer.classList.remove('active');
}

document.addEventListener('DOMContentLoaded', () => {
  initRouter();

  const menuToggle = document.getElementById('menu-toggle-btn');
  if (menuToggle) menuToggle.addEventListener('click', toggleMobileMenu);

  const mobileClose = document.getElementById('mobile-menu-close');
  if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);

  const newsletterForm = document.getElementById('footer-newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input[type="email"]');
      if (input && input.value) {
        showToast('Subscribed to Mishita Maggo research updates.');
        input.value = '';
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileMenu();
      window.closePublicationModal?.();
    }
  });
});
