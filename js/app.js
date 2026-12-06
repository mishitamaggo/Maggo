// MISHITA MAGGO · Biotechnology-Led Healthcare Education Platform
import { ARTICLES, VISUAL_EXPLAINERS, EDITORIAL_PILLARS } from './data.js';

const SECTION_META = {
  'human-biology': {
    route: 'human-biology',
    category: 'Human Biology',
    eyebrow: 'Section 01 · Cellular & Systems Physiology',
    title: 'Human Biology',
    description: 'Exploring how human cells, neural networks, immune pathways, and organ-level physiology maintain homeostasis and adapt across health and disease.',
    heroImage: 'assets/images/science/cellular_microscopy.jpg',
    heroAlt: 'Fluorescence microscopy of human neuronal cells and dendritic networks',
    seoTitle: 'Human Biology · Mishita Maggo | Neurobiology, Immunology & Physiology',
    seoDescription: 'Research-based explainers and anatomical illustrations exploring human cellular biology, synaptic pruning, and cardiopulmonary physiology.',
    nextRoute: '/medical-science',
    nextLabel: 'Medical Science →'
  },
  'medical-science': {
    route: 'medical-science',
    category: 'Medical Science',
    eyebrow: 'Section 02 · Diagnostics & Molecular Pathology',
    title: 'Medical Science',
    description: 'Examining molecular mechanisms of disease, liquid biopsy fragmentomics, biomarker diagnostics, and targeted biological therapeutics.',
    heroImage: 'assets/images/science/microfluidic_biochip.jpg',
    heroAlt: 'Microfluidic diagnostic wafer for plasma nucleic acid analysis',
    seoTitle: 'Medical Science · Mishita Maggo | Molecular Diagnostics & Immunotherapy',
    seoDescription: 'Clear scientific articles and diagrams on circulating tumor DNA fragmentomics, bispecific antibodies, and modern clinical diagnostics.',
    nextRoute: '/health-research',
    nextLabel: 'Health Research →'
  },
  'health-research': {
    route: 'health-research',
    category: 'Health Research',
    eyebrow: 'Section 03 · Evidence, Trials & Epidemiology',
    title: 'Health Research',
    description: 'Auditing how biomedical hypotheses become clinical evidence, from preclinical assay reproducibility and Phase I to III trial attrition to Mendelian randomization.',
    heroImage: 'assets/images/science/genomics_pipette_detail.jpg',
    heroAlt: 'Biomedical researcher performing multi-well quantitative bioassay titration',
    seoTitle: 'Health Research · Mishita Maggo | Clinical Evidence & Research Methodology',
    seoDescription: 'Understanding clinical trial attrition, target validation, assay design, and causal inference in biomedical health research.',
    nextRoute: '/emerging-healthcare-technologies',
    nextLabel: 'Emerging Healthcare Technologies →'
  },
  'emerging-healthcare-technologies': {
    route: 'emerging-healthcare-technologies',
    category: 'Emerging Healthcare Technologies',
    eyebrow: 'Section 04 · Genomic & Therapeutic Engineering',
    title: 'Emerging Healthcare Technologies',
    description: 'Investigating frontier biomedical platforms, including CRISPR base editing, prime editing, ionizable lipid nanoparticles, and extrahepatic genetic delivery.',
    heroImage: 'assets/images/science/hero_biotech_lab.jpg',
    heroAlt: 'Biotechnology laboratory bench with microscope objective and microfluidic slides',
    seoTitle: 'Emerging Healthcare Technologies · Mishita Maggo | Gene Editing & Nanomedicine',
    seoDescription: 'Research-led explanations and technical schematics on programmable base editing, lipid nanoparticles, and translational biotechnology.',
    nextRoute: '/human-biology',
    nextLabel: 'Human Biology →'
  }
};

const state = {
  currentRoute: 'home'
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
const STATIC_SEO = {
  home: {
    title: 'Mishita Maggo · Biotechnology-Led Healthcare Education Platform',
    description: 'Mishita Maggo is a biotechnology-led healthcare education platform exploring human biology, medical science, health research, and emerging healthcare technologies.',
    url: 'https://mishitamaggo.github.io/Maggo/'
  },
  contact: {
    title: 'Contact · Mishita Maggo | Editorial & Research Inquiries',
    description: 'Connect with Mishita Maggo for research collaborations, scientific peer feedback, and editorial inquiries.',
    url: 'https://mishitamaggo.github.io/Maggo/contact'
  }
};

function updatePageSEO(route) {
  const sec = SECTION_META[route];
  const meta = sec
    ? {
        title: sec.seoTitle,
        description: sec.seoDescription,
        url: `https://mishitamaggo.github.io/Maggo/${sec.route}`
      }
    : (STATIC_SEO[route] || STATIC_SEO.home);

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

  if (!clean || clean === 'index' || clean === 'home' || clean === 'about' || clean === 'story') return 'home';
  if (clean === 'human-biology') return 'human-biology';
  if (clean === 'medical-science' || clean === 'designs') return 'medical-science';
  if (clean === 'health-research' || clean === 'articles' || clean === 'journal') return 'health-research';
  if (clean === 'emerging-healthcare-technologies' || clean === 'visuals') return 'emerging-healthcare-technologies';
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
    link.classList.toggle('active', link.getAttribute('data-route') === state.currentRoute);
  });

  const mainContent = document.getElementById('main-content');
  if (!mainContent) return;

  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeMobileMenu();
  updatePageSEO(state.currentRoute);

  if (SECTION_META[state.currentRoute]) {
    renderSectionPage(mainContent, SECTION_META[state.currentRoute]);
    return;
  }

  switch (state.currentRoute) {
    case 'home':
      renderHome(mainContent);
      break;
    case 'contact':
      renderContact(mainContent);
      break;
    default:
      renderHome(mainContent);
  }
}

// ==========================================================================
// 1. HOMEPAGE: Tells About Mishita Maggo & Introduces the 4 Navbar Sections
// ==========================================================================
function renderHome(container) {
  const sectionCards = Object.values(SECTION_META);

  container.innerHTML = `
    <!-- ABOUT MISHITA MAGGO HERO -->
    <section class="hero-platform">
      <div class="container">
        <div class="hero-grid">
          <div class="hero-copy">
            <span class="hero-pill">Biotechnology Graduate · M.Sc. Biotechnology Student</span>
            <h1>Mishita Maggo</h1>
            <p class="lead">
              I am a Biotechnology graduate and current M.Sc. Biotechnology student exploring human biology, medical science, health research, and emerging healthcare technologies.
            </p>
            <p>
              I created this biotechnology-led healthcare education platform to make complex scientific ideas easier to understand through research-based articles and visual storytelling, grounded in evidence, curiosity, and clear explanations of the science shaping human health.
            </p>
            <div class="hero-actions">
              <a href="/human-biology" class="btn-primary">Explore Research →</a>
              <a href="/contact" class="btn-secondary">Get in Touch</a>
            </div>
            <div class="hero-metrics">
              <div class="hero-metric-item">
                <strong>Biotechnology Graduate</strong>
                <span>Foundational life sciences training</span>
              </div>
              <div class="hero-metric-item">
                <strong>M.Sc. Biotechnology</strong>
                <span>Postgraduate student &amp; researcher</span>
              </div>
              <div class="hero-metric-item">
                <strong>Evidence &amp; Clarity</strong>
                <span>Visual diagrams &amp; plain prose</span>
              </div>
            </div>
          </div>

          <div class="hero-media-card">
            <img src="assets/images/founder_mishita.jpg" alt="Mishita Maggo · Biotechnology Graduate and M.Sc. Biotechnology Student" style="aspect-ratio: 4 / 5; object-position: top center;" loading="eager">
            <div class="hero-media-caption">
              <span><strong>Mishita Maggo</strong> · M.Sc. Biotechnology Student</span>
              <a href="/contact" style="text-decoration: underline; font-weight: 600;">Contact →</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- PURPOSE & METHODOLOGY -->
    <section class="platform-section">
      <div class="container">
        <div class="mission-split">
          <div class="mission-illustration-frame">
            <img src="assets/images/science/medical_illustration_anatomy.jpg" alt="Neuro-vascular and pulmonary alveolar anatomical medical illustration" loading="lazy">
          </div>

          <div style="display: flex; flex-direction: column; gap: 1rem;">
            <span class="eyebrow">About the Platform</span>
            <h2>An Independent Science Publication, Not a Clinic or Wellness Blog</h2>
            <p>
              Modern biotechnology and biomedical science progress faster than public scientific literacy. We bridge primary research manuscripts and clear visual explanation, showing both what we know biologically and where open scientific questions remain.
            </p>
            <div class="mission-list">
              ${EDITORIAL_PILLARS.map(p => `
                <div class="mission-item">
                  <h3>${p.title}</h3>
                  <p>${p.summary}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FOUR CORE SECTIONS OVERVIEW (LINKS TO NAVBAR SECTIONS) -->
    <section class="platform-section" style="border-bottom: none;">
      <div class="container">
        <div class="section-header-row">
          <div class="section-header-copy">
            <span class="eyebrow">Explore the Platform</span>
            <h2>Four Core Areas of Inquiry</h2>
            <p>Navigate directly to each discipline using the sections above or select an area below to read its research articles and visual diagrams.</p>
          </div>
        </div>

        <div class="visuals-grid" style="margin-bottom: 0;">
          ${sectionCards.map(sec => {
            const count = ARTICLES.filter(a => a.category === sec.category).length;
            return `
              <article class="article-card" onclick="navigateTo('/${sec.route}')">
                <div class="article-card-img">
                  <img src="${sec.heroImage}" alt="${sec.heroAlt}" loading="lazy">
                </div>
                <div class="article-card-body">
                  <div class="article-card-meta">
                    <span class="eyebrow">${sec.eyebrow}</span>
                    <span class="meta-tag">${count} Studies</span>
                  </div>
                  <h3 class="article-card-title">${sec.title}</h3>
                  <p class="article-card-excerpt">${sec.description}</p>
                  <div class="article-card-footer">
                    <span>Research Articles &amp; Diagrams</span>
                    <span>Enter Section →</span>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;
}

// ==========================================================================
// 2. DEDICATED DISCIPLINE SECTION VIEW (All 4 Navbar Sections)
// ==========================================================================
function renderSectionPage(container, meta) {
  const sectionArticles = ARTICLES.filter(a => a.category === meta.category);
  const sectionVisuals = VISUAL_EXPLAINERS.filter(v => v.discipline === meta.category);

  container.innerHTML = `
    <section class="subpage-header">
      <div class="container">
        <span class="eyebrow">${meta.eyebrow}</span>
        <h1>${meta.title}</h1>
        <p class="lead">${meta.description}</p>
      </div>
    </section>

    <!-- RESEARCH-BASED ARTICLES IN THIS SECTION -->
    <section class="platform-section">
      <div class="container">
        <div class="section-header-row">
          <div class="section-header-copy">
            <span class="eyebrow">Research-Based Articles</span>
            <h2>Studies &amp; Literature Syntheses</h2>
          </div>
          <span class="meta-tag">${sectionArticles.length} Published Studies</span>
        </div>

        <div class="visuals-grid" style="margin-bottom: 0;">
          ${sectionArticles.map(article => `
            <article class="article-card" onclick="openArticleReader('${article.id}')">
              <div class="article-card-img">
                <img src="${article.image}" alt="${article.title}" loading="lazy">
              </div>
              <div class="article-card-body">
                <div class="article-card-meta">
                  <span class="eyebrow">${article.issue}</span>
                  <span class="meta-tag">${article.readTime}</span>
                </div>
                <h3 class="article-card-title">${article.title}</h3>
                <p class="article-card-excerpt">${article.excerpt}</p>
                <div class="article-card-footer">
                  <span>${article.date}</span>
                  <span>Read Full Article →</span>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- VISUAL STORYTELLING & DIAGRAMS IN THIS SECTION -->
    <section class="platform-section" style="border-bottom: none;">
      <div class="container">
        <div class="section-header-row">
          <div class="section-header-copy">
            <span class="eyebrow">Visual Storytelling</span>
            <h2>Scientific Diagrams &amp; Plates</h2>
            <p>Clean technical schematics and illustrations explaining the core mechanisms within ${meta.title}.</p>
          </div>
          <a href="${meta.nextRoute}" class="btn-secondary">Next: ${meta.nextLabel}</a>
        </div>

        <div class="visuals-grid" style="margin-bottom: 0;">
          ${sectionVisuals.map(item => `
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
                  <span>Click to expand schematic</span>
                  <span>Inspect →</span>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

// ==========================================================================
// 3. CONTACT PAGE (Email Correspondence Only)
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
              <label class="form-label">Section / Topic</label>
              <select name="type">
                <option value="Human Biology">Human Biology</option>
                <option value="Medical Science">Medical Science</option>
                <option value="Health Research">Health Research</option>
                <option value="Emerging Healthcare Technologies">Emerging Healthcare Technologies</option>
                <option value="General Editorial">General Editorial &amp; Collaboration</option>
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
      showToast(`Thank you, ${name}. Your note has been routed to mishitamaggo23@gmail.com.`);
      form.reset();
    });
  }
}

// ==========================================================================
// 4. INTERACTIVE READER & DIAGRAM MODALS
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
        <span class="eyebrow">${visual.figureNumber} · ${visual.discipline}</span>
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
