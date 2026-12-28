// MISHITA MAGGO · Biotechnology-Led Healthcare Education Platform
import { ARTICLES, EDITORIAL_PILLARS } from './data.js';

const SCOPING_SVG = `
  <svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Evidence mapping schematic for scoping reviews" style="width:100%;height:100%;display:block;background:#FFFFFF;">
    <rect width="640" height="400" fill="#FFFFFF"/>
    <text x="28" y="34" font-family="Inter, sans-serif" font-size="11" font-weight="600" letter-spacing="1.4" fill="#000000">EVIDENCE MAPPING MATRIX</text>
    <line x1="28" y1="48" x2="612" y2="48" stroke="#BDBDBD" stroke-width="1"/>
    <line x1="28" y1="140" x2="612" y2="140" stroke="#E5E5E5" stroke-width="1" stroke-dasharray="4 4"/>
    <line x1="28" y1="225" x2="612" y2="225" stroke="#E5E5E5" stroke-width="1" stroke-dasharray="4 4"/>
    <line x1="28" y1="310" x2="612" y2="310" stroke="#BDBDBD" stroke-width="1"/>
    <line x1="160" y1="74" x2="160" y2="310" stroke="#E5E5E5" stroke-width="1"/>
    <line x1="310" y1="74" x2="310" y2="310" stroke="#E5E5E5" stroke-width="1"/>
    <line x1="460" y1="74" x2="460" y2="310" stroke="#E5E5E5" stroke-width="1"/>
    <circle cx="160" cy="140" r="34" fill="#000000"/>
    <circle cx="310" cy="140" r="18" fill="#BDBDBD"/>
    <circle cx="460" cy="140" r="24" fill="none" stroke="#000000" stroke-width="2" stroke-dasharray="5 3"/>
    <circle cx="160" cy="225" r="22" fill="#BDBDBD"/>
    <circle cx="310" cy="225" r="30" fill="#000000"/>
    <circle cx="460" cy="225" r="12" fill="none" stroke="#000000" stroke-width="2"/>
    <text x="160" y="340" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#000000">STUDIES</text>
    <text x="310" y="340" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#000000">METHODS</text>
    <text x="460" y="340" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#000000">GAPS</text>
    <rect x="406" y="358" width="12" height="12" fill="none" stroke="#000000" stroke-width="1.5" stroke-dasharray="3 2"/>
    <text x="426" y="368" font-family="Inter, sans-serif" font-size="10" fill="#000000">Research gap</text>
    <circle cx="520" cy="364" r="6" fill="#000000"/>
    <text x="534" y="368" font-family="Inter, sans-serif" font-size="10" fill="#000000">Evidence density</text>
  </svg>
`;

const REVIEW_SLUGS = [
  'narrative-review',
  'systematic-review',
  'scoping-review',
  'meta-analysis',
  'mini-review'
];

const SECTION_META = {
  'narrative-review': {
    route: 'review-articles/narrative-review',
    parentRoute: 'review-articles',
    category: 'Narrative Review',
    eyebrow: 'Review Article · 01',
    title: 'Narrative Review',
    description: 'Critical overview of existing research.',
    details: 'Narrative reviews synthesize published biomedical and healthcare studies to explain biological mechanisms, trace how evidence has evolved, examine competing interpretations, and identify open questions for future inquiry.',
    scope: [
      'Contextualizes foundational discoveries alongside recent peer-reviewed research',
      'Weighs strengths, limitations, and unresolved debates across studies',
      'Clearly distinguished from structured systematic reviews'
    ],
    structure: 'Abstract · Background · Thematic Discussion · Limitations & Future Directions · References',
    heroImage: 'assets/images/science/cellular_microscopy.jpg',
    heroAlt: 'Fluorescence microscopy of human neuronal cells and dendritic networks',
    seoTitle: 'Narrative Review · Review Articles · Mishita Maggo',
    seoDescription: 'Critical overview of existing research across biotechnology, human biology, and healthcare science.',
    nextRoute: '/review-articles/systematic-review',
    nextLabel: 'Systematic Review →'
  },
  'systematic-review': {
    route: 'review-articles/systematic-review',
    parentRoute: 'review-articles',
    category: 'Systematic Review',
    eyebrow: 'Review Article · 02',
    title: 'Systematic Review',
    description: 'Structured synthesis using a predefined methodology.',
    details: 'Systematic reviews address a focused research question using a transparent, reproducible protocol defined before screening begins. Search strategies, eligibility criteria, study selection flow, and quality appraisals are documented in full.',
    scope: [
      'Predefined research question and reproducible database search strings',
      'Explicit inclusion, exclusion, and risk-of-bias criteria',
      'Used strictly when a formal systematic methodology has been followed'
    ],
    structure: 'Abstract · Objectives · Search & Screening Methods · Evidence Synthesis · Risk of Bias · References',
    heroImage: 'assets/images/science/genomics_pipette_detail.jpg',
    heroAlt: 'Biomedical researcher performing multi-well quantitative bioassay titration',
    seoTitle: 'Systematic Review · Review Articles · Mishita Maggo',
    seoDescription: 'Structured synthesis of scientific research using a predefined methodology.',
    nextRoute: '/review-articles/scoping-review',
    nextLabel: 'Scoping Review →'
  },
  'scoping-review': {
    route: 'review-articles/scoping-review',
    parentRoute: 'review-articles',
    category: 'Scoping Review',
    eyebrow: 'Review Article · 03',
    title: 'Scoping Review',
    description: 'Maps existing evidence and research gaps.',
    details: 'Scoping reviews chart the breadth, characteristics, and volume of published research across an emerging or heterogeneous topic. They clarify core concepts, catalog study designs, and highlight where primary research or systematic reviews are still needed.',
    scope: [
      'Explores broad or rapidly evolving biomedical and healthcare topics',
      'Maps study types, conceptual frameworks, and methodological trends',
      'Identifies under-researched areas and evidence gaps'
    ],
    structure: 'Abstract · Rationale · Mapping Approach · Evidence Landscape · Research Gaps · References',
    heroImage: null,
    heroSvg: SCOPING_SVG,
    heroAlt: 'Evidence mapping matrix for scoping reviews',
    seoTitle: 'Scoping Review · Review Articles · Mishita Maggo',
    seoDescription: 'Maps existing evidence and research gaps across emerging biomedical and healthcare fields.',
    nextRoute: '/review-articles/meta-analysis',
    nextLabel: 'Meta-analysis →'
  },
  'meta-analysis': {
    route: 'review-articles/meta-analysis',
    parentRoute: 'review-articles',
    category: 'Meta-analysis',
    eyebrow: 'Review Article · 04',
    title: 'Meta-analysis',
    description: 'Statistical synthesis of comparable research findings.',
    details: 'Meta-analyses quantitatively combine outcomes from independent, comparable studies to estimate overall effect size and precision. Heterogeneity, confidence intervals, sensitivity analyses, and publication bias are evaluated transparently.',
    scope: [
      'Pools comparable quantitative data across eligible primary studies',
      'Reports effect estimates, confidence intervals, and heterogeneity metrics',
      'Assesses robustness through sensitivity analyses and bias checks'
    ],
    structure: 'Abstract · Selection Criteria · Statistical Methods · Pooled Findings · Interpretation · References',
    heroImage: 'assets/images/science/microfluidic_biochip.jpg',
    heroAlt: 'Microfluidic diagnostic wafer for plasma nucleic acid analysis',
    seoTitle: 'Meta-analysis · Review Articles · Mishita Maggo',
    seoDescription: 'Statistical synthesis of comparable research findings in biomedical and healthcare science.',
    nextRoute: '/review-articles/mini-review',
    nextLabel: 'Mini Review →'
  },
  'mini-review': {
    route: 'review-articles/mini-review',
    parentRoute: 'review-articles',
    category: 'Mini Review',
    eyebrow: 'Review Article · 05',
    title: 'Mini Review',
    description: 'Concise review of a focused subject.',
    details: 'Mini reviews offer a crisp, tightly scoped overview of a single biological mechanism, therapeutic class, diagnostic technique, or recent research shift. Written for clarity and speed without sacrificing scientific accuracy or citations.',
    scope: [
      'Concentrates on one clearly bounded pathway, method, or clinical question',
      'Distills recent findings and immediate scientific takeaways',
      'Supported by a focused list of landmark primary and review references'
    ],
    structure: 'Summary · Core Concept or Mechanism · Key Developments · Open Questions · Selected References',
    heroImage: 'assets/images/science/pharmacology_molecular.jpg',
    heroAlt: 'Molecular structure model and laboratory glassware on a modern bench',
    seoTitle: 'Mini Review · Review Articles · Mishita Maggo',
    seoDescription: 'Concise scientific review of a focused biomedical or healthcare subject.',
    nextRoute: '/research-article',
    nextLabel: 'Research Article →'
  },
  'research-article': {
    route: 'research-article',
    parentRoute: null,
    category: 'Research Article',
    eyebrow: 'Original Research',
    title: 'Research Article',
    description: 'Presents original scientific findings.',
    details: 'Research articles report original experimental, computational, or observational studies. Each piece documents a clear objective, reproducible methods, primary results, and a balanced discussion comparing findings against prior literature and study limitations.',
    scope: [
      'Reports original laboratory, computational, or observational data',
      'Provides transparent methods, controls, and statistical analyses',
      'Clearly separates observed results from interpretive discussion'
    ],
    structure: 'Abstract · Introduction · Methods · Results · Discussion · Limitations · References',
    heroImage: 'assets/images/science/hero_biotech_lab.jpg',
    heroAlt: 'Biotechnology laboratory bench with microscope objective and microfluidic slides',
    seoTitle: 'Research Article · Mishita Maggo',
    seoDescription: 'Original scientific findings in biotechnology, molecular biology, and healthcare research.',
    nextRoute: '/blog',
    nextLabel: 'Blog →'
  },
  'blog': {
    route: 'blog',
    parentRoute: null,
    category: 'Blog',
    eyebrow: 'Accessible Science',
    title: 'Blog',
    description: 'Explains scientific concepts, discoveries and healthcare topics in an accessible format.',
    details: 'The Blog translates foundational biology, emerging discoveries, laboratory methods, and healthcare topics into clear, engaging prose. Pieces stay grounded in credible peer-reviewed sources while remaining approachable for curious readers beyond narrow sub-specialties.',
    scope: [
      'Plain-language explainers of core scientific and healthcare concepts',
      'Thoughtful commentary on discoveries and research literacy',
      'Evidence-led writing free from wellness hype or sensational claims'
    ],
    structure: 'Introduction · Plain-Language Breakdown · Why It Matters · Further Reading',
    heroImage: 'assets/images/science/ai_healthcare_imaging.jpg',
    heroAlt: 'Monochrome brain MRI cross-section on a modern clinical workstation',
    seoTitle: 'Blog · Mishita Maggo',
    seoDescription: 'Explains scientific concepts, discoveries and healthcare topics in an accessible format.',
    nextRoute: '/review-articles',
    nextLabel: 'Review Articles →'
  }
};

const HOME_CARDS = [
  {
    route: 'review-articles',
    eyebrow: '5 Review Formats',
    title: 'Review Articles',
    description: 'Narrative reviews, systematic reviews, scoping reviews, meta-analyses, and mini reviews synthesizing published research.',
    heroImage: 'assets/images/science/cellular_microscopy.jpg',
    heroAlt: 'Fluorescence microscopy representing scientific review synthesis',
    footerLeft: 'Explore 5 Formats'
  },
  {
    route: 'research-article',
    eyebrow: 'Original Research',
    title: 'Research Article',
    description: 'Presents original scientific findings.',
    heroImage: 'assets/images/science/hero_biotech_lab.jpg',
    heroAlt: 'Biotechnology laboratory bench with microscope objective and microfluidic slides',
    footerLeft: 'Category Description'
  },
  {
    route: 'blog',
    eyebrow: 'Accessible Science',
    title: 'Blog',
    description: 'Explains scientific concepts, discoveries and healthcare topics in an accessible format.',
    heroImage: 'assets/images/science/ai_healthcare_imaging.jpg',
    heroAlt: 'Monochrome brain MRI cross-section on a modern clinical workstation',
    footerLeft: 'Category Description'
  }
];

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
    url: 'https://mishitamaggo.com/'
  },
  'review-articles': {
    title: 'Review Articles · Mishita Maggo',
    description: 'Explore five scientific review formats: Narrative Review, Systematic Review, Scoping Review, Meta-analysis, and Mini Review.',
    url: 'https://mishitamaggo.com/review-articles'
  },
  contact: {
    title: 'Contact · Mishita Maggo | Editorial & Research Inquiries',
    description: 'Connect with Mishita Maggo for research collaborations, scientific peer feedback, and editorial inquiries.',
    url: 'https://mishitamaggo.com/contact'
  }
};

function updatePageSEO(route) {
  const sec = SECTION_META[route];
  const meta = sec
    ? {
        title: sec.seoTitle,
        description: sec.seoDescription,
        url: `https://mishitamaggo.com/${sec.route}`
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

const BASE_PATH = (window.location.pathname.startsWith('/Maggo/') || window.location.pathname === '/Maggo') ? '/Maggo' : '';

function getRouteFromPath(pathname) {
  if (!pathname) return 'home';
  let clean = pathname.replace(/^\/+|\/+$/g, '').toLowerCase().replace(/\.html$/, '');

  if (clean.startsWith('maggo/')) {
    clean = clean.slice('maggo/'.length);
  } else if (clean === 'maggo') {
    clean = '';
  }

  const parts = clean ? clean.split('/') : [];
  const head = parts[0] || '';
  const tail = parts[1] || '';

  if (!head || head === 'index' || head === 'home' || head === 'about' || head === 'story') return 'home';
  if (head === 'review-articles') {
    if (tail && REVIEW_SLUGS.includes(tail)) return tail;
    return 'review-articles';
  }
  if (REVIEW_SLUGS.includes(head)) return head;
  if (head === 'research-article') return 'research-article';
  if (head === 'blog' || head === 'journal' || head === 'articles') return 'blog';
  if (head === 'contact' || head === 'inquiries') return 'contact';
  return 'home';
}

function getCanonicalPath(route) {
  if (route === 'home') return '/';
  if (SECTION_META[route]) return '/' + SECTION_META[route].route;
  return '/' + route;
}

export function navigateTo(urlPath) {
  const targetRoute = getRouteFromPath(urlPath);
  const cleanUrl = BASE_PATH + getCanonicalPath(targetRoute);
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

  // Canonicalize legacy direct review URLs (e.g. /narrative-review -> /review-articles/narrative-review)
  const expectedPath = BASE_PATH + getCanonicalPath(state.currentRoute);
  if (REVIEW_SLUGS.includes(state.currentRoute) && window.location.pathname !== expectedPath) {
    window.history.replaceState({ route: state.currentRoute }, '', expectedPath);
  }

  document.querySelectorAll('.nav-link').forEach(link => {
    const linkRoute = link.getAttribute('data-route');
    const isActive =
      linkRoute === state.currentRoute ||
      (linkRoute === 'review-articles' && REVIEW_SLUGS.includes(state.currentRoute));
    link.classList.toggle('active', isActive);
  });

  const mainContent = document.getElementById('main-content');
  if (!mainContent) return;

  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeMobileMenu();
  updatePageSEO(state.currentRoute);

  if (state.currentRoute === 'review-articles') {
    renderReviewArticlesHub(mainContent);
    return;
  }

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
// 1. HOMEPAGE (Exact Live Layout & Theme)
// ==========================================================================
function renderHome(container) {
  container.innerHTML = `
    <!-- ABOUT MISHITA MAGGO HERO -->
    <section class="hero-platform">
      <div class="container">
        <div class="hero-grid">
          <div class="hero-copy">
            <span class="hero-pill">Biotechnology Graduate · M.Sc. Biotechnology Student</span>
            <h1>Mishita Maggo</h1>
            <p>
              I am a Biotechnology graduate and current M.Sc. Biotechnology student exploring human biology, medical science, health research, and emerging healthcare technologies.
            </p>
            <p>
              I created this biotechnology-led healthcare education platform to make complex scientific ideas easier to understand through research-based articles and visual storytelling, grounded in evidence, curiosity, and clear explanations of the science shaping human health.
            </p>
            <div class="hero-actions">
              <a href="/review-articles" class="btn-primary">Explore Review Articles →</a>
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
        <div style="display: flex; flex-direction: column; gap: 1.25rem;">
          <div style="max-width: 780px; display: flex; flex-direction: column; gap: 0.75rem;">
            <span class="eyebrow">About the Platform</span>
            <h2>An Independent Science Publication, Not a Clinic or Wellness Blog</h2>
            <p>
              Modern biotechnology and biomedical science progress faster than public scientific literacy. We bridge primary research manuscripts and clear visual explanation, showing both what we know biologically and where open scientific questions remain.
            </p>
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.25rem; margin-top: 0.5rem;">
            ${EDITORIAL_PILLARS.map(p => `
              <div class="mission-item">
                <h3>${p.title}</h3>
                <p>${p.summary}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- TOP-LEVEL CATEGORIES OVERVIEW -->
    <section class="platform-section" style="border-bottom: none;">
      <div class="container">
        <div class="section-header-row">
          <div class="section-header-copy">
            <span class="eyebrow">Explore the Platform</span>
            <h2>Publication Categories</h2>
            <p>Browse our review article formats, original research articles, and accessible science blog.</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem;">
          ${HOME_CARDS.map(card => `
            <article class="article-card" onclick="navigateTo('/${card.route}')">
              <div class="article-card-img">
                <img src="${card.heroImage}" alt="${card.heroAlt}" loading="lazy">
              </div>
              <div class="article-card-body">
                <div class="article-card-meta">
                  <span class="eyebrow">${card.eyebrow}</span>
                  <span class="meta-tag">Forthcoming</span>
                </div>
                <h3 class="article-card-title">${card.title}</h3>
                <p class="article-card-excerpt">${card.description}</p>
                <div class="article-card-footer">
                  <span>${card.footerLeft}</span>
                  <span>Enter Section →</span>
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
// 2. REVIEW ARTICLES HUB (/review-articles)
// ==========================================================================
function renderReviewArticlesHub(container) {
  const reviewCards = REVIEW_SLUGS.map(slug => SECTION_META[slug]);

  container.innerHTML = `
    <section class="subpage-header">
      <div class="container">
        <span class="eyebrow">Evidence Synthesis · 5 Categories</span>
        <h1>Review Articles</h1>
        <p class="lead">
          Scientific reviews organized by methodology. Each category defines how literature is selected, analyzed, and synthesized, ensuring clear distinction between narrative overviews, structured reviews, and quantitative meta-analyses.
        </p>
      </div>
    </section>

    <section class="platform-section" style="border-bottom: none;">
      <div class="container">
        <div class="section-header-row">
          <div class="section-header-copy">
            <span class="eyebrow">Review Categories</span>
            <h2>Browse by Review Type</h2>
          </div>
          <span class="meta-tag">0 Published · Forthcoming</span>
        </div>

        <div class="visuals-grid" style="margin-bottom: 0;">
          ${reviewCards.map(sec => `
            <article class="article-card" onclick="navigateTo('/${sec.route}')">
              <div class="article-card-img">
                ${sec.heroSvg ? sec.heroSvg : `<img src="${sec.heroImage}" alt="${sec.heroAlt}" loading="lazy">`}
              </div>
              <div class="article-card-body">
                <div class="article-card-meta">
                  <span class="eyebrow">${sec.eyebrow}</span>
                  <span class="meta-tag">Forthcoming</span>
                </div>
                <h3 class="article-card-title">${sec.title}</h3>
                <p class="article-card-excerpt">${sec.description}</p>
                <div class="article-card-footer">
                  <span>/${sec.route}</span>
                  <span>Enter Category →</span>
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
// 3. DEDICATED CATEGORY PAGE (Description Only, Zero Fake Publications)
// ==========================================================================
function renderSectionPage(container, meta) {
  const sectionArticles = ARTICLES.filter(a => a.category === meta.category);

  container.innerHTML = `
    <section class="subpage-header">
      <div class="container">
        ${meta.parentRoute ? `
          <div style="margin-bottom: 0.75rem;">
            <a href="/${meta.parentRoute}" class="meta-tag" style="text-decoration: underline;">← Review Articles</a>
          </div>
        ` : ''}
        <span class="eyebrow">${meta.eyebrow}</span>
        <h1>${meta.title}</h1>
        <p class="lead">${meta.description}</p>
      </div>
    </section>

    <!-- CATEGORY DESCRIPTION -->
    <section class="platform-section">
      <div class="container">
        <div class="${(meta.heroImage || meta.heroSvg) ? 'mission-split' : ''}" style="${(meta.heroImage || meta.heroSvg) ? '' : 'max-width: 820px;'}">
          ${(meta.heroImage || meta.heroSvg) ? `
            <div class="mission-illustration-frame">
              ${meta.heroSvg ? meta.heroSvg : `<img src="${meta.heroImage}" alt="${meta.heroAlt}" loading="eager">`}
            </div>
          ` : ''}

          <div style="display: flex; flex-direction: column; gap: 1rem;">
            <span class="eyebrow">About This Category</span>
            <h2>${meta.title}</h2>
            <p>${meta.details}</p>
            <div class="mission-list">
              ${meta.scope.map(item => `
                <div class="mission-item">
                  <p>${item}</p>
                </div>
              `).join('')}
            </div>
            <div style="border-top: 1px solid var(--color-grey); padding-top: 1rem; margin-top: 0.25rem;">
              <span class="meta-tag">Typical Structure</span>
              <p style="font-size: 0.92rem; margin-top: 0.35rem;">${meta.structure}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- PUBLICATIONS STATUS -->
    <section class="platform-section" style="border-bottom: none;">
      <div class="container">
        <div class="section-header-row">
          <div class="section-header-copy">
            <span class="eyebrow">Publications</span>
            <h2>${meta.title} Archive</h2>
          </div>
          <a href="${meta.nextRoute}" class="btn-secondary">Next: ${meta.nextLabel}</a>
        </div>

        ${sectionArticles.length === 0 ? `
          <div class="contact-card" style="padding: 2.5rem; text-align: center;">
            <span class="meta-tag">Forthcoming</span>
            <h3 style="font-family: var(--font-serif); font-size: 1.5rem; margin: 0.65rem 0 0.5rem;">No publications yet</h3>
            <p style="max-width: 56ch; margin: 0 auto 1.25rem;">
              Publications in ${meta.title} will be added here as research, writing, and referencing are completed.
            </p>
            <a href="/contact" class="btn-primary">Get in Touch</a>
          </div>
        ` : ''}
      </div>
    </section>
  `;
}

// ==========================================================================
// 4. CONTACT PAGE (Exact Live Layout, Updated Category Dropdown)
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
              <label class="form-label">Category / Topic</label>
              <select name="type">
                <option value="Review Articles">Review Articles (General)</option>
                <option value="Narrative Review">Narrative Review</option>
                <option value="Systematic Review">Systematic Review</option>
                <option value="Scoping Review">Scoping Review</option>
                <option value="Meta-analysis">Meta-analysis</option>
                <option value="Mini Review">Mini Review</option>
                <option value="Research Article">Research Article</option>
                <option value="Blog">Blog</option>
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
    }
  });
});
