// MISHITA MAGGO · Biotechnology-Led Healthcare Education Platform
import { ARTICLES, EDITORIAL_PILLARS } from './data.js';

const SCOPING_SVG = `
  <svg width="640" height="400" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Evidence mapping matrix diagram illustrating studies, methods, evidence density, and research gaps in scoping reviews" style="width:100%;height:100%;display:block;background:#FFFFFF;">
    <title>Evidence Mapping Matrix for Scoping Reviews</title>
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

const SITE_ORIGIN = 'https://mishitamaggo.com';

const SECTION_META = {
  'narrative-review': {
    route: 'review-articles/narrative-review',
    parentRoute: 'review-articles',
    category: 'Narrative Review',
    eyebrow: 'Review Article · 01',
    title: 'Narrative Review',
    description: 'Critical overview of existing research.',
    details: 'Narrative reviews synthesize published biomedical literature and peer-reviewed healthcare studies to explain biological mechanisms, trace how scientific evidence has evolved, examine competing interpretations, and identify open questions for future biomedical research.',
    scope: [
      'Contextualizes foundational discoveries alongside recent peer-reviewed research',
      'Weighs strengths, limitations, and unresolved debates across biomedical studies',
      'Clearly distinguished from structured systematic reviews and meta-analyses'
    ],
    structure: 'Abstract · Background · Thematic Discussion · Limitations & Future Directions · References',
    heroImage: 'assets/images/science/cellular_microscopy.jpg',
    heroWidth: 1376,
    heroHeight: 768,
    heroAlt: 'Fluorescence microscopy image of human neuronal cells and branching dendritic networks representing narrative biomedical literature reviews',
    seoTitle: 'Narrative Review · Review Articles · Mishita Maggo',
    seoDescription: 'Critical overview of existing biomedical and healthcare research. Explore narrative review methodology, scope, and structure by Mishita Maggo.',
    seoKeywords: 'narrative review, biomedical literature review, critical overview, healthcare research, biotechnology review articles, scientific synthesis, Mishita Maggo',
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
    details: 'Systematic reviews address a focused biomedical or healthcare research question using a transparent, reproducible protocol defined before screening begins. Database search strategies, eligibility criteria, study selection flow, and risk-of-bias appraisals are documented in full.',
    scope: [
      'Predefined research question and reproducible database search strings',
      'Explicit inclusion, exclusion, and risk-of-bias assessment criteria',
      'Used strictly when a formal systematic review methodology has been followed'
    ],
    structure: 'Abstract · Objectives · Search & Screening Methods · Evidence Synthesis · Risk of Bias · References',
    heroImage: 'assets/images/science/genomics_pipette_detail.jpg',
    heroWidth: 1264,
    heroHeight: 848,
    heroAlt: 'Biomedical researcher using a precision pipette on a 96-well assay plate representing systematic review methodology and structured evidence synthesis',
    seoTitle: 'Systematic Review · Review Articles · Mishita Maggo',
    seoDescription: 'Structured synthesis of biomedical and healthcare research using a predefined, reproducible systematic review methodology by Mishita Maggo.',
    seoKeywords: 'systematic review, evidence synthesis, predefined methodology, risk of bias, PRISMA, biomedical research synthesis, healthcare evidence, Mishita Maggo',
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
    details: 'Scoping reviews chart the breadth, characteristics, and volume of published research across emerging or heterogeneous biotechnology and healthcare topics. They clarify core concepts, catalog study designs, and highlight where primary research or systematic reviews are still needed.',
    scope: [
      'Explores broad or rapidly evolving biomedical and healthcare research areas',
      'Maps study types, conceptual frameworks, and methodological trends',
      'Identifies under-researched areas, limitations, and evidence gaps'
    ],
    structure: 'Abstract · Rationale · Mapping Approach · Evidence Landscape · Research Gaps · References',
    heroImage: null,
    heroWidth: 640,
    heroHeight: 400,
    heroSvg: SCOPING_SVG,
    heroAlt: 'Evidence mapping matrix diagram illustrating studies, methods, evidence density, and research gaps in scoping reviews',
    seoTitle: 'Scoping Review · Review Articles · Mishita Maggo',
    seoDescription: 'Maps existing biomedical evidence, study designs, and research gaps across emerging biotechnology and healthcare topics. By Mishita Maggo.',
    seoKeywords: 'scoping review, evidence mapping, research gaps, healthcare literature mapping, biotechnology evidence, emerging biomedical research, Mishita Maggo',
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
    details: 'Meta-analyses quantitatively combine outcomes from independent, comparable biomedical studies to estimate overall effect size and precision. Statistical heterogeneity, confidence intervals, sensitivity analyses, and publication bias are evaluated transparently.',
    scope: [
      'Pools comparable quantitative data across eligible primary healthcare studies',
      'Reports effect estimates, confidence intervals, and heterogeneity metrics',
      'Assesses robustness through sensitivity analyses and publication bias checks'
    ],
    structure: 'Abstract · Selection Criteria · Statistical Methods · Pooled Findings · Interpretation · References',
    heroImage: 'assets/images/science/microfluidic_biochip.jpg',
    heroWidth: 1264,
    heroHeight: 848,
    heroAlt: 'Silicon and glass microfluidic diagnostic biochip representing quantitative biomedical data and statistical meta-analysis',
    seoTitle: 'Meta-analysis · Review Articles · Mishita Maggo',
    seoDescription: 'Statistical synthesis of comparable biomedical and healthcare research findings, effect sizes, and heterogeneity by Mishita Maggo.',
    seoKeywords: 'meta-analysis, statistical synthesis, quantitative evidence synthesis, effect size, heterogeneity, biomedical statistics, healthcare research, Mishita Maggo',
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
    details: 'Mini reviews offer a crisp, tightly scoped overview of a single biological mechanism, therapeutic class, diagnostic technique, or recent biotechnology shift. Written for clarity and accuracy without sacrificing scientific rigor or peer-reviewed citations.',
    scope: [
      'Concentrates on one clearly bounded biological pathway, method, or clinical question',
      'Distills recent peer-reviewed findings and immediate scientific takeaways',
      'Supported by a focused list of landmark primary and review references'
    ],
    structure: 'Summary · Core Concept or Mechanism · Key Developments · Open Questions · Selected References',
    heroImage: 'assets/images/science/pharmacology_molecular.jpg',
    heroWidth: 1344,
    heroHeight: 756,
    heroAlt: 'Translucent 3D molecular structure model alongside amber reagent vials on a sunlit laboratory bench representing concise pharmacology and biotechnology mini reviews',
    seoTitle: 'Mini Review · Review Articles · Mishita Maggo',
    seoDescription: 'Concise scientific review of a focused biotechnology, pharmacology, or healthcare subject anchored in peer-reviewed research by Mishita Maggo.',
    seoKeywords: 'mini review, concise scientific review, focused biomedical review, biotechnology briefing, pharmacology review, healthcare science summary, Mishita Maggo',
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
    details: 'The Blog translates foundational human biology, emerging scientific discoveries, biotechnology methods, and healthcare topics into clear, engaging prose. Pieces stay grounded in credible peer-reviewed sources while remaining approachable for curious readers beyond narrow sub-specialties.',
    scope: [
      'Plain-language explainers of core biomedical science and healthcare concepts',
      'Thoughtful commentary on new discoveries and scientific research literacy',
      'Evidence-led science communication free from wellness hype or sensational claims'
    ],
    structure: 'Introduction · Plain-Language Breakdown · Why It Matters · Further Reading',
    heroImage: 'assets/images/science/ai_healthcare_imaging.jpg',
    heroWidth: 1344,
    heroHeight: 756,
    heroAlt: 'High-resolution monochrome axial brain MRI displayed on a minimalist clinical radiology workstation representing accessible healthcare science blogging',
    seoTitle: 'Blog · Accessible Science & Healthcare Education · Mishita Maggo',
    seoDescription: 'Explains scientific concepts, biotechnology discoveries, and healthcare topics in a clear, accessible, evidence-led format by Mishita Maggo.',
    seoKeywords: 'science blog, healthcare education blog, biotechnology explainers, human biology articles, medical science communication, accessible science writing, Mishita Maggo',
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
    heroWidth: 1376,
    heroHeight: 768,
    heroAlt: 'Fluorescence microscopy image of human neuronal networks representing scientific review articles and evidence synthesis',
    footerLeft: 'Explore 5 Formats'
  },
  {
    route: 'blog',
    eyebrow: 'Accessible Science',
    title: 'Blog',
    description: 'Explains scientific concepts, discoveries and healthcare topics in an accessible format.',
    heroImage: 'assets/images/science/ai_healthcare_imaging.jpg',
    heroWidth: 1344,
    heroHeight: 756,
    heroAlt: 'Monochrome brain MRI cross-section on a modern clinical workstation representing accessible healthcare education blogs',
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
    title: 'Mishita Maggo · Biotechnology & Healthcare Education Publication',
    description: 'Mishita Maggo is a biotechnology graduate and M.Sc. Biotechnology student sharing scientific review articles, evidence synthesis, and accessible healthcare education blogs.',
    keywords: 'Mishita Maggo, biotechnology, healthcare education, biomedical research, scientific review articles, narrative review, systematic review, scoping review, meta-analysis, mini review, science blog, evidence synthesis, human biology, medical science, health research',
    url: `${SITE_ORIGIN}/`,
    image: `${SITE_ORIGIN}/assets/images/founder_mishita.jpg`,
    imageWidth: '1024',
    imageHeight: '915',
    imageAlt: 'Mishita Maggo, Biotechnology graduate and M.Sc. Biotechnology student, seated at a study desk with genomics and molecular biology books and DNA artwork'
  },
  'review-articles': {
    title: 'Review Articles · Evidence Synthesis Formats · Mishita Maggo',
    description: 'Explore five scientific review formats: Narrative Review, Systematic Review, Scoping Review, Meta-analysis, and Mini Review. Structured healthcare evidence synthesis by Mishita Maggo.',
    keywords: 'review articles, scientific review types, narrative review, systematic review, scoping review, meta-analysis, mini review, evidence synthesis, biomedical literature review, Mishita Maggo',
    url: `${SITE_ORIGIN}/review-articles`,
    image: `${SITE_ORIGIN}/assets/images/science/cellular_microscopy.jpg`,
    imageWidth: '1376',
    imageHeight: '768',
    imageAlt: 'Fluorescence microscopy image of human neuronal cells representing scientific review articles'
  },
  contact: {
    title: 'Contact · Research & Editorial Inquiries · Mishita Maggo',
    description: 'Contact Mishita Maggo for biotechnology research collaborations, scientific review inquiries, peer feedback, academic permissions, and science writing opportunities.',
    keywords: 'contact Mishita Maggo, biotechnology collaboration, scientific writing inquiry, healthcare education contact, editorial desk, research feedback',
    url: `${SITE_ORIGIN}/contact`,
    image: `${SITE_ORIGIN}/assets/images/founder_mishita.jpg`,
    imageWidth: '1024',
    imageHeight: '915',
    imageAlt: 'Mishita Maggo, Biotechnology graduate and M.Sc. Biotechnology student'
  }
};

function updateDynamicJsonLd(route, meta) {
  let script = document.getElementById('static-jsonld') || document.getElementById('dynamic-jsonld');
  if (!script) {
    script = document.createElement('script');
    script.id = 'static-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  if (route === 'home') {
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${SITE_ORIGIN}/#website`,
          url: `${SITE_ORIGIN}/`,
          name: 'Mishita Maggo',
          description: 'Biotechnology-led healthcare education platform featuring scientific review articles, evidence synthesis, and accessible healthcare science blogs.',
          inLanguage: 'en-US',
          publisher: { '@id': `${SITE_ORIGIN}/#person` }
        },
        {
          '@type': 'EducationalOrganization',
          '@id': `${SITE_ORIGIN}/#organization`,
          name: 'Mishita Maggo',
          url: `${SITE_ORIGIN}/`,
          description: 'Independent biotechnology and healthcare education publication dedicated to evidence-based scientific review writing and accessible science communication.',
          email: 'mishitamaggo23@gmail.com',
          founder: { '@id': `${SITE_ORIGIN}/#person` }
        },
        {
          '@type': 'Person',
          '@id': `${SITE_ORIGIN}/#person`,
          name: 'Mishita Maggo',
          url: `${SITE_ORIGIN}/`,
          image: `${SITE_ORIGIN}/assets/images/founder_mishita.jpg`,
          email: 'mailto:mishitamaggo23@gmail.com',
          jobTitle: 'M.Sc. Biotechnology Student & Science Writer',
          knowsAbout: [
            'Biotechnology', 'Human Biology', 'Medical Science', 'Healthcare Education',
            'Narrative Review', 'Systematic Review', 'Scoping Review', 'Meta-analysis',
            'Mini Review', 'Science Communication'
          ]
        }
      ]
    });
    return;
  }

  const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` }];
  const sec = SECTION_META[route];
  const article = ARTICLES.find(a => a.route === route);

  if (article) {
    crumbs.push({ '@type': 'ListItem', position: 2, name: article.category, item: `${SITE_ORIGIN}${article.categoryRoute}` });
    crumbs.push({ '@type': 'ListItem', position: 3, name: article.title, item: meta.url });
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: article.seoTitle,
          description: article.seoDescription,
          url: meta.url,
          mainEntityOfPage: { '@type': 'WebPage', '@id': meta.url },
          datePublished: article.publishedISO,
          dateModified: article.publishedISO,
          keywords: article.seoKeywords,
          inLanguage: 'en-US',
          image: `${SITE_ORIGIN}/${article.heroImage}`,
          author: {
            '@type': 'Person',
            name: article.author,
            url: `${SITE_ORIGIN}/`
          },
          publisher: {
            '@type': 'EducationalOrganization',
            name: 'Mishita Maggo',
            url: `${SITE_ORIGIN}/`
          },
          citation: article.references
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: crumbs
        }
      ]
    });
    return;
  }

  if (route === 'review-articles') {
    crumbs.push({ '@type': 'ListItem', position: 2, name: 'Review Articles', item: `${SITE_ORIGIN}/review-articles` });
  } else if (sec && sec.parentRoute === 'review-articles') {
    crumbs.push({ '@type': 'ListItem', position: 2, name: 'Review Articles', item: `${SITE_ORIGIN}/review-articles` });
    crumbs.push({ '@type': 'ListItem', position: 3, name: sec.title, item: meta.url });
  } else if (sec) {
    crumbs.push({ '@type': 'ListItem', position: 2, name: sec.title, item: meta.url });
  } else if (route === 'contact') {
    crumbs.push({ '@type': 'ListItem', position: 2, name: 'Contact', item: meta.url });
  }

  const payload = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: meta.title,
        description: meta.description,
        url: meta.url,
        inLanguage: 'en-US'
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: crumbs
      }
    ]
  };
  script.textContent = JSON.stringify(payload);
}

function updatePageSEO(route) {
  const article = ARTICLES.find(a => a.route === route);
  const sec = SECTION_META[route];
  const meta = article
    ? {
        title: article.seoTitle,
        description: article.seoDescription,
        keywords: article.seoKeywords,
        url: `${SITE_ORIGIN}/${article.route}`,
        ogType: 'article',
        image: `${SITE_ORIGIN}/${article.heroImage}`,
        imageWidth: String(article.heroWidth),
        imageHeight: String(article.heroHeight),
        imageAlt: article.heroAlt
      }
    : sec
    ? {
        title: sec.seoTitle,
        description: sec.seoDescription,
        keywords: sec.seoKeywords,
        url: `${SITE_ORIGIN}/${sec.route}`,
        ogType: 'website',
        image: sec.heroImage ? `${SITE_ORIGIN}/${sec.heroImage}` : `${SITE_ORIGIN}/assets/images/founder_mishita.jpg`,
        imageWidth: sec.heroImage ? String(sec.heroWidth) : '1024',
        imageHeight: sec.heroImage ? String(sec.heroHeight) : '915',
        imageAlt: sec.heroAlt
      }
    : { ...(STATIC_SEO[route] || STATIC_SEO.home), ogType: 'website' };

  document.title = meta.title;
  const setAttr = (sel, attr, val) => {
    const el = document.querySelector(sel);
    if (el) el.setAttribute(attr, val);
  };
  setAttr('meta[name="description"]', 'content', meta.description);
  setAttr('meta[name="keywords"]', 'content', meta.keywords);
  setAttr('link[rel="canonical"]', 'href', meta.url);
  setAttr('meta[property="og:type"]', 'content', meta.ogType || 'website');
  setAttr('meta[property="og:title"]', 'content', meta.title);
  setAttr('meta[property="og:description"]', 'content', meta.description);
  setAttr('meta[property="og:url"]', 'content', meta.url);
  setAttr('meta[property="og:image"]', 'content', meta.image);
  setAttr('meta[property="og:image:width"]', 'content', meta.imageWidth);
  setAttr('meta[property="og:image:height"]', 'content', meta.imageHeight);
  setAttr('meta[property="og:image:alt"]', 'content', meta.imageAlt);
  setAttr('meta[name="twitter:title"]', 'content', meta.title);
  setAttr('meta[name="twitter:description"]', 'content', meta.description);
  setAttr('meta[name="twitter:url"]', 'content', meta.url);
  setAttr('meta[name="twitter:image"]', 'content', meta.image);
  setAttr('meta[name="twitter:image:alt"]', 'content', meta.imageAlt);

  updateDynamicJsonLd(route, meta);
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
  if (head === 'blog' || head === 'journal' || head === 'articles') {
    const found = ARTICLES.find(a => a.slug === tail && a.category === 'Blog');
    if (found) return found.route;
    return 'blog';
  }
  const directArticle = ARTICLES.find(a => a.slug === head);
  if (directArticle) return directArticle.route;
  if (head === 'contact' || head === 'inquiries') return 'contact';
  return 'home';
}

function getCanonicalPath(route) {
  if (route === 'home') return '/';
  const article = ARTICLES.find(a => a.route === route);
  if (article) return '/' + article.route;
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

  const expectedPath = BASE_PATH + getCanonicalPath(state.currentRoute);
  const activeArticle = ARTICLES.find(a => a.route === state.currentRoute);
  if ((REVIEW_SLUGS.includes(state.currentRoute) || activeArticle) && window.location.pathname !== expectedPath) {
    window.history.replaceState({ route: state.currentRoute }, '', expectedPath);
  }

  document.querySelectorAll('.nav-link').forEach(link => {
    const linkRoute = link.getAttribute('data-route');
    const isActive = Boolean(
      linkRoute === state.currentRoute ||
      (linkRoute === 'review-articles' && REVIEW_SLUGS.includes(state.currentRoute)) ||
      (linkRoute === 'blog' && activeArticle && activeArticle.category === 'Blog')
    );
    link.classList.toggle('active', isActive);
  });

  const mainContent = document.getElementById('main-content');
  if (!mainContent) return;

  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeMobileMenu();
  updatePageSEO(state.currentRoute);

  if (activeArticle) {
    renderBlogArticle(mainContent, activeArticle);
    return;
  }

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
              I created this biotechnology-led healthcare education platform to make complex scientific ideas easier to understand through research-based review articles, evidence synthesis, and visual storytelling, grounded in curiosity and clear explanations of the science shaping human health.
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
            <img
              src="assets/images/founder_mishita.jpg"
              width="1024"
              height="915"
              alt="Mishita Maggo, Biotechnology graduate and M.Sc. Biotechnology student, at a study desk with genomics and molecular biology books and DNA artwork"
              style="aspect-ratio: 4 / 5; object-position: top center;"
              loading="eager"
              fetchpriority="high"
            >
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
              Modern biotechnology and biomedical science progress faster than public scientific literacy. We bridge primary peer-reviewed literature and clear scientific explanation, showing both what we know biologically and where open research questions remain.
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
            <p>Browse our scientific review article formats and accessible healthcare science blog.</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem;">
          ${HOME_CARDS.map(card => {
            const count = card.route === 'blog' ? ARTICLES.filter(a => a.category === 'Blog').length : 0;
            const statusTag = count > 0 ? `${count} Published` : 'Forthcoming';
            return `
            <article class="article-card" onclick="navigateTo('/${card.route}')">
              <div class="article-card-img">
                <img src="${card.heroImage}" width="${card.heroWidth}" height="${card.heroHeight}" alt="${card.heroAlt}" loading="lazy" decoding="async">
              </div>
              <div class="article-card-body">
                <div class="article-card-meta">
                  <span class="eyebrow">${card.eyebrow}</span>
                  <span class="meta-tag">${statusTag}</span>
                </div>
                <h3 class="article-card-title">${card.title}</h3>
                <p class="article-card-excerpt">${card.description}</p>
                <div class="article-card-footer">
                  <span>${card.footerLeft}</span>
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
          Scientific reviews organized by methodology. Each category defines how biomedical literature is selected, analyzed, and synthesized, ensuring clear distinction between narrative overviews, structured systematic reviews, scoping reviews, quantitative meta-analyses, and focused mini reviews.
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
                ${sec.heroSvg ? sec.heroSvg : `<img src="${sec.heroImage}" width="${sec.heroWidth}" height="${sec.heroHeight}" alt="${sec.heroAlt}" loading="lazy" decoding="async">`}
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
              ${meta.heroSvg ? meta.heroSvg : `<img src="${meta.heroImage}" width="${meta.heroWidth}" height="${meta.heroHeight}" alt="${meta.heroAlt}" loading="eager" fetchpriority="high">`}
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
        ` : `
          <div class="visuals-grid" style="margin-bottom: 0;">
            ${sectionArticles.map(art => `
              <article class="article-card" onclick="navigateTo('/${art.route}')">
                <div class="article-card-img">
                  <img src="${art.heroImage}" width="${art.heroWidth}" height="${art.heroHeight}" alt="${art.heroAlt}" loading="lazy" decoding="async">
                </div>
                <div class="article-card-body">
                  <div class="article-card-meta">
                    <span class="eyebrow">${art.eyebrow}</span>
                    <span class="meta-tag">${art.readTime}</span>
                  </div>
                  <h3 class="article-card-title">${art.title}</h3>
                  <p class="article-card-excerpt">${art.excerpt}</p>
                  <div class="article-card-footer">
                    <span>${art.publishedDate}</span>
                    <span>Read Article →</span>
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
        `}
      </div>
    </section>
  `;
}

// ==========================================================================
// 3B. PUBLISHED BLOG ARTICLE (/blog/cortisol-rhythm)
// ==========================================================================
function renderBlogArticle(container, article) {
  container.innerHTML = `
    <article>
      <header class="blog-post-header">
        <div class="container">
          <div class="blog-post-header-inner">
            <div style="margin-bottom: 0.75rem;">
              <a href="${article.categoryRoute}" class="meta-tag" style="text-decoration: underline;">← Back to ${article.category}</a>
            </div>
            <span class="eyebrow">${article.eyebrow}</span>
            <h1>${article.title}</h1>
            <div class="blog-post-meta">
              <span><strong>Author:</strong> ${article.author}, ${article.authorBio}</span>
              <span><strong>Published:</strong> ${article.publishedDate}</span>
              <span><strong>Last updated:</strong> ${article.publishedDate}</span>
              <span>${article.readTime}</span>
            </div>
            <div class="blog-post-disclaimer" role="note">
              <strong>Medical disclaimer:</strong> ${article.medicalDisclaimer}
            </div>
          </div>
        </div>
      </header>

      <div class="container">
        <div class="blog-post-container blog-post-body">
          <p>
            Your cortisol rhythm is a daily cycle: the hormone climbs before dawn, peaks around waking and drops to its lowest near early sleep [1]. But if you’re wide awake at midnight and useless at 7 am, cortisol probably isn’t the whole story. Your body clock, lost sleep, light, caffeine and a busy mind all get a say. Here’s what might be going on, and what you can do about it.
          </p>

          <h2>How the Cortisol Rhythm Works Across 24 Hours</h2>
          <p>
            Think of cortisol as one of your body’s managers. It helps handle energy, blood pressure, immunity and stress. It doesn’t arrive in one steady stream, though. It comes in short bursts, roughly every one to two hours [1]. Together, those bursts trace a bigger daily curve, and your internal body clock sets its timing.
          </p>

          <div class="blog-table-wrap">
            <table class="blog-data-table">
              <thead>
                <tr>
                  ${article.table.headers.map(h => `<th scope="col">${h}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${article.table.rows.map(row => `
                  <tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>
                `).join('')}
              </tbody>
            </table>
            <p class="blog-table-caption">${article.table.caption}</p>
          </div>

          <figure class="blog-figure">
            ${article.diagram}
            <figcaption>${article.diagramCaption}</figcaption>
          </figure>

          <p>
            You’ve probably read that waking up sets off an extra surge, known as the cortisol awakening response (CAR). It’s not that settled. A 2025 study of 201 healthy people found that cortisol didn’t rise any faster after waking than in the hour before [2]. People differed a lot, and scientists are still arguing about it.
          </p>

          <h2>Symptoms: What Wired Evenings and Flat Mornings Feel Like</h2>
          <p>
            You know the feeling: you drag yourself through the day, then your brain perks up the moment your head hits the pillow. It can show up in a few ways:
          </p>
          <ul>
            <li>Feeling tired all day but alert at bedtime</li>
            <li>Racing thoughts once the lights go out</li>
            <li>Heavy, foggy mornings</li>
            <li>Waking at night and struggling to drop off again</li>
            <li>Leaning on caffeine to get through the day</li>
          </ul>
          <p>
            The tricky part is that lots of health problems look like this. So these signs can’t tell you whether your cortisol is high or low. If they stick around, talk to your doctor.
          </p>

          <h2>Causes and Risk Factors for Wired Nights and Tired Mornings</h2>

          <h3>Sleep inertia in the morning</h3>
          <p>
            That thick-headed feeling after the alarm has a name: sleep inertia. It’s usually worse when you’re short on sleep or woken during your biological night [3]. A night owl with a 6 am alarm, for example, may be getting up before their body is ready. And most adults need at least seven hours of sleep on a regular basis [4].
          </p>

          <h3>A natural evening “second wind”</h3>
          <p>
            Your body clock pushes alertness up in the hours before your usual bedtime. Researchers call this the wake maintenance zone [5]. It’s why you can feel sharper at 9 pm than you did at 6 pm. If your clock runs late, that burst can land right when you’re trying to sleep.
          </p>

          <h3>Light, screens and caffeine</h3>
          <p>
            Screens can matter. In one lab study, reading on a light-emitting e-reader pushed people’s body clocks later and left them less alert the next morning [6]. Coffee lingers too. In a small study, a 400 mg dose of caffeine still disrupted sleep when taken six hours before bed [7]. That’s a big dose, and some people are more sensitive than others.
          </p>

          <h3>Stress and hyperarousal</h3>
          <p>
            Sometimes you’re exhausted, but your system won’t stand down. This is called hyperarousal: your brain and body stay “switched on” when they should be settling. It’s a leading explanation for chronic insomnia. Unusual cortisol bursts at night may play a part too, though that’s still a hypothesis [1].
          </p>
          <p>
            The good news is that you can change some of this, like caffeine, evening light and irregular wake times. Other things are harder to shift, such as your natural chronotype, your age or your work schedule.
          </p>

          <h2>Diagnosis: Can a Test Explain Your Symptoms?</h2>
          <p>
            Your doctor will usually start by asking about your sleep, mood, medicines and general health. Bringing a two-week sleep diary helps a lot. Depending on what you describe, they may also check for anaemia, thyroid disease, depression or sleep apnoea.
          </p>
          <p>
            Cortisol tests come in when a doctor suspects something specific, such as Cushing syndrome or adrenal insufficiency. A single random reading won’t say much about your day. And what about “adrenal fatigue”? A systematic review found no support for it as a medical diagnosis [8].
          </p>

          <h2>Treatment Options for Ongoing Sleep Problems</h2>
          <p>
            Treatment is determined by your healthcare provider based on the cause, your health history and your daily needs. There is no single fix for “bad cortisol”.
          </p>
          <p>
            Insomnia counts as chronic when poor sleep affects your days, at least three nights a week, for three months or more. For adults in that situation, the American Academy of Sleep Medicine strongly recommends cognitive behavioural therapy for insomnia (CBT-I) [9]. It usually combines a few things:
          </p>
          <ul>
            <li>Linking the bed with sleep again (stimulus control)</li>
            <li>Carefully adjusting time in bed (sleep restriction therapy)</li>
            <li>Changing unhelpful thoughts about sleep</li>
            <li>Relaxation skills</li>
          </ul>
          <p>
            One caution: sleep restriction isn’t right for everyone. Get guidance first, especially if you have seizures or bipolar disorder, or do safety-critical work. And please don’t start or stop sleep medicines or supplements without medical advice.
          </p>

          <h2>Prevention and Daily Habits That Support Your Body Clock</h2>
          <p>
            You don’t need a perfect routine. These habits can help you sleep better, though they aren’t a substitute for insomnia treatment.
          </p>
          <ul>
            <li>Wake at about the same time every day.</li>
            <li>Get outdoor light early in your day. Natural light is a strong body clock signal [10].</li>
            <li>Dim bright lights and put screens aside before bed.</li>
            <li>Set a caffeine cut-off at least six hours before sleep, or earlier if you are sensitive.</li>
            <li>Write tomorrow’s tasks down before your wind-down starts.</li>
            <li>Get out of bed if you feel wide awake and frustrated, then return when sleepy.</li>
          </ul>
          <p>
            Say you wake at 7 am. You could take breakfast outside, make lunchtime your last coffee and dim the lamps by 10 pm. Don’t try everything at once. Pick one or two changes and note how you sleep for two weeks by keeping a simple sleep diary.
          </p>

          <h2>When to Seek Medical Help</h2>
          <p>
            See a doctor if sleep problems last several weeks or affect work, driving or mood. Book a visit sooner for loud snoring, gasping in sleep, unexplained weight change, fainting or marked weakness.
          </p>
          <p>
            Seek emergency care for collapse, confusion or chest pain. If you have thoughts of harming yourself, contact emergency services or a crisis line at once. In India, Tele-MANAS is available on 14416.
          </p>

          <h2>FAQs About Cortisol, Sleep and Morning Fatigue</h2>

          <div class="blog-faq-item">
            <h3>Why do I get a second wind just before bed?</h3>
            <p>Blame your body clock. It sends a strong “stay awake” signal in the evening, which can hide how tired you’ve become over the day. Bright light or absorbing work can add to it. Try starting your wind-down before that burst usually hits. If it often keeps you up for ages, ask your doctor about insomnia or a delayed body clock.</p>
          </div>

          <div class="blog-faq-item">
            <h3>Is waking at 3 am caused by a cortisol spike?</h3>
            <p>Not necessarily. Cortisol normally climbs in the second half of the night, when sleep also tends to get lighter, and brief wake-ups are common. Alcohol, noise, pain, breathing problems, stress or a full bladder can wake you too. The time on the clock can’t tell you why. If it happens often, lasts long or spoils your day, see your doctor.</p>
          </div>

          <div class="blog-faq-item">
            <h3>Should I wait 90 minutes before my first coffee?</h3>
            <p>There’s no strong proof that everyone needs to. The tip is usually tied to the morning cortisol peak, but that doesn’t show waiting actually helps you. Pay more attention to how much you drink and when you have your last cup. If coffee leaves you shaky or your heart racing, cut back, and see a doctor if it carries on.</p>
          </div>

          <div class="blog-faq-item">
            <h3>Can a saliva test show why I feel wired at night?</h3>
            <p>Usually not by itself. Levels shift from hour to hour and differ between people, and timing, sleep, medicines and collection slip-ups can all skew a result. A late-night saliva test does have a real medical use when Cushing syndrome is suspected. Let a doctor decide whether you need one and read it alongside your symptoms.</p>
          </div>

          <div class="blog-faq-item">
            <h3>Will sleeping in at the weekend fix my tired mornings?</h3>
            <p>It may win back some lost sleep, but there’s a catch. A very late lie-in can push your body clock later and make Monday even rougher. Try to keep your wake time fairly steady and give yourself enough sleep on weeknights. Still unrefreshed after enough sleep? Ask your doctor to look for other causes.</p>
          </div>

          <h2>Conclusion</h2>
          <p>
            Feeling wired at night or flat in the morning doesn’t mean your cortisol rhythm is broken. Sleep length, body clock timing, light, caffeine and a restless mind can all play a part. Start simple: a steady wake time, some morning daylight and a calmer evening. If things don’t improve, get a proper assessment instead of pinning your hopes on one hormone test. Related topics worth exploring next include CBT-I treatment for insomnia and the signs of sleep apnoea.
          </p>

          <section class="blog-references" aria-labelledby="references-heading">
            <h2 id="references-heading">References</h2>
            <ol>
              ${article.references.map(ref => `<li>${ref}</li>`).join('')}
            </ol>
          </section>

          <div class="blog-post-footer">
            <a href="${article.categoryRoute}" class="btn-secondary">← All ${article.category} Posts</a>
            <a href="/contact" class="btn-primary">Questions or Feedback</a>
          </div>
        </div>
      </div>
    </article>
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
        <p>Reach out for scientific feedback, biotechnology research collaborations, academic permissions, or editorial questions.</p>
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
