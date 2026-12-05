// MISHITA MAGGO · Biotechnology-Led Healthcare Education Platform Engine
import { ARTICLES, VISUAL_EXPLAINERS, EDITORIAL_PILLARS } from './data.js';

// Application State
const state = {
  currentRoute: 'home',
  filters: {
    articles: 'all',
    visuals: 'all'
  }
};

// ==========================================================================
// Utility Helpers
// ==========================================================================
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast show';
  toast.innerHTML = `<span>—</span> <span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 350);
  }, 3500);
}

// ==========================================================================
// Routing & Dynamic SEO
// ==========================================================================
const ROUTE_SEO = {
  home: {
    title: 'Mishita Maggo · Biotechnology-Led Healthcare Education & Science Publication',
    description: 'Mishita Maggo is a biotechnology-led healthcare education platform exploring human biology, health research, medical science, and emerging healthcare technologies.',
    url: 'https://mishitamaggo.github.io/Maggo/'
  },
  articles: {
    title: 'Research & Articles · Mishita Maggo | Evidence-Based Biology & Medical Science',
    description: 'Research-based articles and literature syntheses explaining human biology, genomic medicine, diagnostics, and translational health research.',
    url: 'https://mishitamaggo.github.io/Maggo/articles'
  },
  visuals: {
    title: 'Visual Explainers & Diagrams · Mishita Maggo | Scientific Illustration Archive',
    description: 'Clean biological diagrams, technical mechanisms, laboratory photography, and anatomical illustrations making complex medical science clear.',
    url: 'https://mishitamaggo.github.io/Maggo/visuals'
  },
  about: {
    title: 'About · Mishita Maggo | Independent Science Publication & Evidence Standards',
    description: 'Mission, editorial methodology, and evidence principles behind Mishita Maggo—a research-led biotechnology and healthcare education publication.',
    url: 'https://mishitamaggo.github.io/Maggo/about'
  },
  contact: {
    title: 'Contact & Editorial Inquiries · Mishita Maggo',
    description: 'Connect with Mishita Maggo for research collaborations, scientific peer feedback, and educational publication inquiries.',
    url: 'https://mishitamaggo.github.io/Maggo/contact'
  }
};

function updatePageSEO(route) {
  const meta = ROUTE_SEO[route] || ROUTE_SEO.home;
  document.title = meta.title;

  const setAttr = (selector, attr, val) => {
    const el = document.querySelector(selector);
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

  // Support GitHub Pages /Maggo/ project subpath if present
  if (clean.startsWith('maggo/')) {
    clean = clean.slice('maggo/'.length);
  } else if (clean === 'maggo') {
    clean = '';
  }

  if (clean.includes('/')) {
    clean = clean.split('/')[0];
  }

  if (!clean || clean === 'index' || clean === 'home') return 'home';
  if (clean === 'articles' || clean === 'journal' || clean === 'research' || clean === 'essays') return 'articles';
  if (clean === 'visuals' || clean === 'diagrams' || clean === 'designs' || clean === 'illustrations') return 'visuals';
  if (clean === 'about' || clean === 'story' || clean === 'mission') return 'about';
  if (clean === 'contact' || clean === 'inquiries') return 'contact';

  return 'home';
}

const BASE_PATH = (window.location.pathname.startsWith('/Maggo/') || window.location.pathname === '/Maggo') ? '/Maggo' : '';

export function navigateTo(urlPath) {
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
    const linkRoute = link.getAttribute('data-route');
    link.classList.toggle('active', linkRoute === state.currentRoute);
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
// 1. HOME VIEW (Independent Science Publication Front Page)
// ==========================================================================
function renderHome(container) {
  const leadArticle = ARTICLES[0];
  const featuredRow = ARTICLES.slice(1, 4);
  const featuredVisuals = VISUAL_EXPLAINERS.slice(0, 4);

  container.innerHTML = `
    <!-- LEAD RESEARCH FEATURE -->
    <section class="pub-section">
      <div class="container">
        <div class="pub-cover-grid">
          <div class="pub-cover-visual" onclick="openArticleReader('${leadArticle.id}')" role="button" tabindex="0">
            <img src="${leadArticle.image}" alt="${leadArticle.title}" loading="eager">
          </div>

          <div class="pub-cover-content">
            <span class="pub-rubric">${leadArticle.issue}</span>
            <h1 class="pub-cover-headline">${leadArticle.title}</h1>
            <p class="pub-cover-deck">${leadArticle.subtitle}</p>
            <div class="pub-cover-byline">
              ${leadArticle.category.toUpperCase()} &nbsp;·&nbsp; ${leadArticle.readTime} &nbsp;·&nbsp; ${leadArticle.date}
            </div>
            <p class="pub-cover-abstract">${leadArticle.excerpt}</p>
            <div class="pub-btn-row">
              <button class="pub-btn-primary" onclick="openArticleReader('${leadArticle.id}')">Read Research Feature</button>
              <a href="/articles" class="pub-btn-secondary">Browse All Articles</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- RESEARCH BRIEFINGS (3-COLUMN TRIPTYCH) -->
    <section class="pub-section">
      <div class="container">
        <div class="pub-section-header">
          <div>
            <span class="pub-section-kicker">HUMAN BIOLOGY · MEDICAL SCIENCE · BIOTECHNOLOGY</span>
            <h2 class="pub-section-title">Selected Research Articles</h2>
          </div>
          <a href="/articles" class="pub-see-all">All 6 Articles →</a>
        </div>

        <div class="pub-triptych-grid">
          ${featuredRow.map(article => `
            <article class="pub-article-card" onclick="openArticleReader('${article.id}')">
              <div class="pub-article-thumb">
                <img src="${article.image}" alt="${article.title}" loading="lazy">
              </div>
              <div class="pub-article-body">
                <span class="pub-rubric">${article.category}</span>
                <h3 class="pub-article-title">${article.title}</h3>
                <p class="pub-article-excerpt">${article.excerpt}</p>
                <div class="pub-article-footer">
                  <span>${article.date}</span>
                  <span>${article.readTime} →</span>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- VISUAL STORYTELLING & CLEAN DIAGRAMS -->
    <section class="pub-section">
      <div class="container">
        <div class="pub-section-header">
          <div>
            <span class="pub-section-kicker">VISUAL STORYTELLING · SCHEMATICS &amp; PLATES</span>
            <h2 class="pub-section-title">Diagrams &amp; Medical Illustrations</h2>
          </div>
          <a href="/visuals" class="pub-see-all">View Visual Archive →</a>
        </div>

        <div class="pub-diagrams-grid">
          ${featuredVisuals.map(item => `
            <article class="pub-diagram-card" onclick="openVisualModal('${item.id}')">
              <div class="pub-diagram-canvas">
                ${item.svg ? item.svg : `<img src="${item.image}" alt="${item.title}" class="mono-img" loading="lazy">`}
              </div>
              <div class="pub-diagram-meta">
                <span class="pub-rubric">${item.figureNumber} · ${item.category}</span>
                <h3>${item.title}</h3>
                <p>${item.subtitle}</p>
                <div class="pub-diagram-ref">
                  <span>${item.origin}</span>
                  <span>Inspect Figure →</span>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- PUBLICATION MISSION & EDITORIAL STANDARDS -->
    <section class="pub-section">
      <div class="container">
        <div class="pub-manifesto-grid">
          <div class="pub-manifesto-media">
            <img src="assets/images/science/medical_illustration_anatomy.jpg" alt="Monochrome anatomical neuro-vascular and pulmonary alveolar illustration" loading="lazy">
          </div>
          <div class="pub-quote-block">
            <span class="pub-rubric">PUBLICATION PURPOSE · METHODOLOGY</span>
            <p class="pub-quote-text">
              "Complex biological science deserves clarity without oversimplification—built on primary evidence, intellectual curiosity, and visual precision."
            </p>
            <p>
              Mishita Maggo is a biotechnology-led healthcare education platform examining how human biology, translational health research, and emerging biomedical engineering reshape modern medicine.
            </p>
            <div class="pub-pillars-grid" style="grid-template-columns: 1fr;">
              ${EDITORIAL_PILLARS.map(pillar => `
                <div class="pub-pillar-box">
                  <span class="pub-meta-label">${pillar.label}</span>
                  <h3>${pillar.title}</h3>
                  <p>${pillar.summary}</p>
                </div>
              `).join('')}
            </div>
            <div class="pub-btn-row">
              <a href="/about" class="pub-btn-primary">About the Platform</a>
              <a href="/contact" class="pub-btn-secondary">Editorial Inquiries</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- DISPATCHES / CONTACT CALLOUT -->
    <section class="pub-section" style="border-bottom: none;">
      <div class="container" style="text-align: center; max-width: 680px;">
        <span class="pub-rubric">PUBLICATION DISPATCH</span>
        <h2 style="margin: 0.65rem 0 1rem 0;">Follow the Science</h2>
        <p style="margin-bottom: 1.75rem;">
          New research synthesis articles, molecular mechanism diagrams, and literature reviews published regularly. For academic questions or editorial collaborations, reach out directly.
        </p>
        <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
          <a href="/contact" class="pub-btn-primary">Contact Editorial</a>
          <a href="mailto:mishitamaggo23@gmail.com" class="pub-btn-secondary">mishitamaggo23@gmail.com</a>
        </div>
      </div>
    </section>
  `;
}

// ==========================================================================
// 2. ARTICLES VIEW (Filterable Research Library)
// ==========================================================================
function renderArticles(container) {
  const categories = ['all', 'Human Biology', 'Medical Science', 'Health Research', 'Emerging Healthcare Technologies'];
  const activeCat = state.filters.articles || 'all';

  const filtered = activeCat === 'all'
    ? ARTICLES
    : ARTICLES.filter(a => a.category === activeCat);

  container.innerHTML = `
    <div class="container">
      <div class="pub-page-header">
        <span class="pub-rubric">ARCHIVE · RESEARCH-BASED ARTICLES</span>
        <h1>Human Biology, Medical Science &amp; Biotech</h1>
        <p style="max-width: 660px; margin-top: 0.65rem;">
          Evidence-led explainers and literature reviews translating peer-reviewed biomedical discoveries into accessible scientific narratives.
        </p>
      </div>

      <div class="pub-toolbar">
        <div class="pub-filter-group">
          <span class="pub-meta-label" style="margin-right: 0.4rem;">Topic:</span>
          ${categories.map(cat => `
            <button class="pub-filter-btn ${activeCat === cat ? 'active' : ''}" data-article-filter="${cat}">
              ${cat === 'all' ? 'All Topics' : cat}
            </button>
          `).join('')}
        </div>
        <div class="pub-meta-label">
          ${filtered.length} ${filtered.length === 1 ? 'Article' : 'Articles'}
        </div>
      </div>

      <div class="pub-triptych-grid" style="margin-bottom: 4.5rem;">
        ${filtered.map(article => `
          <article class="pub-article-card" onclick="openArticleReader('${article.id}')">
            <div class="pub-article-thumb">
              <img src="${article.image}" alt="${article.title}" loading="lazy">
            </div>
            <div class="pub-article-body">
              <span class="pub-rubric">${article.category}</span>
              <h3 class="pub-article-title">${article.title}</h3>
              <p class="pub-article-excerpt">${article.excerpt}</p>
              <div class="pub-article-footer">
                <span>${article.date}</span>
                <span>${article.readTime} →</span>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    </div>
  `;

  container.querySelectorAll('[data-article-filter]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      state.filters.articles = e.currentTarget.getAttribute('data-article-filter');
      renderArticles(container);
    });
  });
}

// ==========================================================================
// 3. VISUALS VIEW (Diagrams, Medical Illustrations & Lab Photography)
// ==========================================================================
function renderVisuals(container) {
  const categories = ['all', 'Mechanisms', 'Delivery Systems', 'Diagnostics', 'Cellular Biology', 'Research Methods', 'Anatomy & Physiology'];
  const activeCat = state.filters.visuals || 'all';

  const filtered = activeCat === 'all'
    ? VISUAL_EXPLAINERS
    : VISUAL_EXPLAINERS.filter(v => v.category === activeCat);

  container.innerHTML = `
    <div class="container">
      <div class="pub-page-header">
        <span class="pub-rubric">VISUAL STORYTELLING · PLATES &amp; DIAGRAMS</span>
        <h1>Scientific Diagrams &amp; Medical Illustrations</h1>
        <p style="max-width: 660px; margin-top: 0.65rem;">
          Monochrome technical schematics, experimental workflows, and anatomical cross-sections designed to illuminate biological mechanisms.
        </p>
      </div>

      <div class="pub-toolbar">
        <div class="pub-filter-group">
          <span class="pub-meta-label" style="margin-right: 0.4rem;">Discipline:</span>
          ${categories.map(cat => `
            <button class="pub-filter-btn ${activeCat === cat ? 'active' : ''}" data-visual-filter="${cat}">
              ${cat === 'all' ? 'All Plates' : cat}
            </button>
          `).join('')}
        </div>
        <div class="pub-meta-label">
          Showing ${filtered.length} ${filtered.length === 1 ? 'Figure' : 'Figures'}
        </div>
      </div>

      <div class="pub-diagrams-grid" style="margin-bottom: 4.5rem;">
        ${filtered.map(item => `
          <article class="pub-diagram-card" onclick="openVisualModal('${item.id}')">
            <div class="pub-diagram-canvas">
              ${item.svg ? item.svg : `<img src="${item.image}" alt="${item.title}" class="mono-img" loading="lazy">`}
            </div>
            <div class="pub-diagram-meta">
              <span class="pub-rubric">${item.figureNumber} · ${item.category}</span>
              <h3>${item.title}</h3>
              <p>${item.subtitle}</p>
              <div class="pub-diagram-ref">
                <span>${item.origin}</span>
                <span>Expand &amp; Read →</span>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    </div>
  `;

  container.querySelectorAll('[data-visual-filter]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      state.filters.visuals = e.currentTarget.getAttribute('data-visual-filter');
      renderVisuals(container);
    });
  });
}

// ==========================================================================
// 4. ABOUT VIEW (Platform Mission, Standards & Editorial Profile)
// ==========================================================================
function renderAbout(container) {
  container.innerHTML = `
    <div class="container">
      <div class="pub-page-header">
        <span class="pub-rubric">ABOUT THE PUBLICATION</span>
        <h1>Mishita Maggo</h1>
        <p class="lead" style="max-width: 720px; margin-top: 0.75rem;">
          A biotechnology-led healthcare education platform exploring human biology, health research, medical science, and emerging healthcare technologies.
        </p>
      </div>

      <div class="pub-about-grid">
        <aside class="pub-sticky-card">
          <img src="assets/images/founder_mishita.jpg" alt="Mishita Maggo, Founder & Science Editor">
          <div>
            <h3 style="font-size: 1.35rem; margin-bottom: 0.25rem;">Mishita Maggo</h3>
            <span class="pub-meta-label">FOUNDER &amp; EDITOR</span>
          </div>
          <p style="font-size: 0.9rem; line-height: 1.65;">
            Exploring the bridge between molecular biotechnology, translational research, and clear public scientific understanding.
          </p>
          <a href="mailto:mishitamaggo23@gmail.com" class="pub-btn-secondary" style="width: 100%; font-size: 0.72rem;">mishitamaggo23@gmail.com</a>
        </aside>

        <div class="pub-prose">
          <div>
            <span class="pub-rubric">01 · EDITORIAL MISSION</span>
            <h2 style="margin: 0.5rem 0 1rem 0;">Why Independent Science Communication Matters</h2>
            <p>
              Modern biomedical research moves at extraordinary speed—spanning CRISPR base editors, liquid biopsy fragmentomics, spatial transcriptomics, and computational protein engineering. Yet public discourse around human health is frequently polarized between dense technical manuscripts locked behind specialized jargon and oversimplified wellness commentary.
            </p>
            <p style="margin-top: 1rem;">
              Through research-based articles and visual storytelling, Mishita Maggo makes complex scientific ideas easier to understand without sacrificing accuracy. Every explainer asks: what is the underlying biological mechanism, what evidence actually supports it, and where do open scientific questions remain?
            </p>
          </div>

          <blockquote>
            "Its focus is on evidence, curiosity, and clear explanations of the science shaping human health."
          </blockquote>

          <div>
            <span class="pub-rubric">02 · SCOPE OF COVERAGE</span>
            <h2 style="margin: 0.5rem 0 1rem 0;">Four Pillars of Inquiry</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.25rem; margin-top: 1rem;">
              <div class="pub-pillar-box">
                <span class="pub-meta-label">DOMAIN 01</span>
                <h3>Human Biology</h3>
                <p>Cellular immunology, neuroplasticity, cardiopulmonary physiology, and systems homeostasis.</p>
              </div>
              <div class="pub-pillar-box">
                <span class="pub-meta-label">DOMAIN 02</span>
                <h3>Health Research</h3>
                <p>Clinical trial design, statistical evidence standards, biomarkers, and translational methodology.</p>
              </div>
              <div class="pub-pillar-box">
                <span class="pub-meta-label">DOMAIN 03</span>
                <h3>Medical Science</h3>
                <p>Molecular diagnostics, liquid biopsies, disease mechanisms, and pathophysiological frameworks.</p>
              </div>
              <div class="pub-pillar-box">
                <span class="pub-meta-label">DOMAIN 04</span>
                <h3>Emerging Technologies</h3>
                <p>Base &amp; prime gene editing, ionizable lipid nanoparticles, microfluidic biochips, and RNA therapeutics.</p>
              </div>
            </div>
          </div>

          <div style="border: 1px solid var(--color-black); padding: 2rem;">
            <span class="pub-rubric">03 · EDITORIAL STANDARDS</span>
            <h3 style="margin: 0.5rem 0 1rem 0;">Publication Commitments</h3>
            <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.75rem; font-size: 0.95rem;">
              <li><strong>— Primary Citations:</strong> Articles cite peer-reviewed journals and landmark clinical literature directly.</li>
              <li><strong>— Mechanism Over Marketing:</strong> Strictly educational; not a clinical clinic, product store, or medical advice substitute.</li>
              <li><strong>— Visual Precision:</strong> Monochrome schematics strip away decorative noise so biological relationships stay legible.</li>
            </ul>
          </div>

          <div class="pub-btn-row">
            <a href="/articles" class="pub-btn-primary">Read Research Articles</a>
            <a href="/visuals" class="pub-btn-secondary">Explore Diagrams</a>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ==========================================================================
// 5. CONTACT VIEW (Editorial & Research Inquiries — Email Only)
// ==========================================================================
function renderContact(container) {
  container.innerHTML = `
    <div class="container">
      <div class="pub-page-header">
        <span class="pub-rubric">CORRESPONDENCE &amp; PEER DIALOGUE</span>
        <h1>Editorial Inquiries</h1>
        <p style="max-width: 620px; margin-top: 0.65rem;">
          For scientific corrections, research collaborations, guest commentary, and academic or media correspondence.
        </p>
      </div>

      <div class="pub-contact-grid">
        <div>
          <h2 style="font-size: 1.75rem; margin-bottom: 1.25rem;">Direct Contact</h2>
          <div style="display: flex; flex-direction: column; gap: 1.5rem; font-size: 0.95rem; line-height: 1.75;">
            <div style="border-bottom: 1px solid var(--color-grey); padding-bottom: 1rem;">
              <span class="pub-meta-label">EDITORIAL &amp; RESEARCH DESK</span><br>
              <a href="mailto:mishitamaggo23@gmail.com" style="text-decoration: underline;">mishitamaggo23@gmail.com</a>
            </div>
            <div style="border-bottom: 1px solid var(--color-grey); padding-bottom: 1rem;">
              <span class="pub-meta-label">PEER FEEDBACK &amp; CITATIONS</span><br>
              <a href="mailto:mishitamaggo23@gmail.com" style="text-decoration: underline;">mishitamaggo23@gmail.com</a>
            </div>
            <div>
              <span class="pub-meta-label">EDUCATIONAL PARTNERSHIPS</span><br>
              <a href="mailto:mishitamaggo23@gmail.com" style="text-decoration: underline;">mishitamaggo23@gmail.com</a>
            </div>
          </div>
        </div>

        <div>
          <h2 style="font-size: 1.75rem; margin-bottom: 1.25rem;">Submit a Note</h2>
          <form id="contact-inquiry-form" class="pub-form-grid">
            <div class="form-group">
              <label class="form-label">Full Name *</label>
              <input type="text" name="name" required placeholder="Dr. Ananya Rao">
            </div>
            <div class="form-group">
              <label class="form-label">Email Address *</label>
              <input type="email" name="email" required placeholder="name@institution.edu">
            </div>
            <div class="form-group full-width">
              <label class="form-label">Subject</label>
              <select name="type">
                <option value="Research & Editorial Inquiry">Research &amp; Editorial Inquiry</option>
                <option value="Scientific Peer Review / Correction">Scientific Peer Review / Correction</option>
                <option value="Visual Storytelling Collaboration">Visual Storytelling Collaboration</option>
                <option value="Academic / Educational Use">Academic / Educational Use</option>
              </select>
            </div>
            <div class="form-group full-width">
              <label class="form-label">Message *</label>
              <textarea name="message" rows="5" required placeholder="Share your research question, manuscript reference, or inquiry..."></textarea>
            </div>
            <div class="form-group full-width">
              <button type="submit" class="pub-btn-primary" style="width: 100%;">Send Correspondence →</button>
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
      const formData = new FormData(form);
      const name = formData.get('name');
      showToast(`Thank you, ${name}. Your note has been routed to mishitamaggo23@gmail.com.`);
      form.reset();
    });
  }
}

// ==========================================================================
// 6. INTERACTIVE MODALS (Article Reader & Visual Diagram Inspector)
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
        <span class="pub-rubric">${article.issue} · ${article.category}</span>
        <button class="pub-modal-close" onclick="closePublicationModal()" aria-label="Close Article">✕</button>
      </div>
      <div class="pub-modal-scroll">
        <div>
          <h2 style="font-size: clamp(1.65rem, 3vw, 2.35rem); margin-bottom: 0.75rem;">${article.title}</h2>
          <p class="lead" style="margin-bottom: 1rem;">${article.subtitle}</p>
          <div class="pub-meta-label" style="border-top: 1px solid var(--color-grey); border-bottom: 1px solid var(--color-grey); padding: 0.55rem 0;">
            BY ${article.author.toUpperCase()} · ${article.date} · ${article.readTime}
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
          <h4>Primary Literature &amp; References</h4>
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
        <span class="pub-rubric">${visual.figureNumber} · ${visual.category}</span>
        <button class="pub-modal-close" onclick="closePublicationModal()" aria-label="Close Diagram">✕</button>
      </div>
      <div class="pub-modal-scroll">
        <div>
          <h2 style="font-size: clamp(1.5rem, 2.5vw, 2.1rem); margin-bottom: 0.5rem;">${visual.title}</h2>
          <p>${visual.subtitle}</p>
        </div>

        <div class="pub-modal-figure">
          ${visual.svg ? visual.svg : `<img src="${visual.image}" alt="${visual.title}">`}
          <div class="pub-modal-caption">${visual.caption}</div>
        </div>

        ${linkedArticle ? `
          <div style="border-top: 1px solid var(--color-grey); padding-top: 1.25rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
            <div>
              <span class="pub-meta-label">COMPANION RESEARCH ARTICLE</span>
              <div style="font-family: var(--font-serif); font-size: 1.15rem; font-weight: 600; margin-top: 0.25rem;">${linkedArticle.title}</div>
            </div>
            <button class="pub-btn-primary" onclick="openArticleReader('${linkedArticle.id}')">Read Full Article →</button>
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
// Mobile Navigation & Boot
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
        showToast('Subscribed to Mishita Maggo Research Dispatches.');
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
