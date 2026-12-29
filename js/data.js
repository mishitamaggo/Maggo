// MISHITA MAGGO · Biotechnology-Led Healthcare Education Data Store

export const SCIENTIFIC_DIAGRAMS = {
  cortisolCurve: `
    <svg width="680" height="330" viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram showing the cortisol rhythm rising before waking and falling towards night" style="width:100%;height:auto;display:block;background:#FFFFFF;">
      <title>Diagram showing the cortisol rhythm rising before waking and falling towards night</title>
      <rect width="680" height="330" fill="#FFFFFF"/>
      <text x="28" y="28" font-family="Inter, sans-serif" font-size="11" font-weight="600" letter-spacing="1.2" fill="#000000">TYPICAL 24-HOUR CORTISOL RHYTHM (NIGHT SLEEPER)</text>
      <line x1="28" y1="40" x2="652" y2="40" stroke="#BDBDBD" stroke-width="1"/>

      <!-- Shaded approximate sleep window (11 pm to 7 am) -->
      <rect x="64" y="64" width="192" height="196" fill="#F4F4F4"/>
      <text x="160" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="600" letter-spacing="0.8" fill="#555555">TYPICAL SLEEP WINDOW</text>

      <!-- Horizontal gridlines -->
      <line x1="64" y1="112" x2="640" y2="112" stroke="#E5E5E5" stroke-width="1" stroke-dasharray="3 3"/>
      <line x1="64" y1="162" x2="640" y2="162" stroke="#E5E5E5" stroke-width="1" stroke-dasharray="3 3"/>
      <line x1="64" y1="212" x2="640" y2="212" stroke="#E5E5E5" stroke-width="1" stroke-dasharray="3 3"/>

      <!-- Axes -->
      <line x1="64" y1="260" x2="640" y2="260" stroke="#000000" stroke-width="1.5"/>
      <line x1="64" y1="64" x2="64" y2="260" stroke="#000000" stroke-width="1.5"/>

      <!-- Y-axis labels -->
      <text x="54" y="116" text-anchor="end" font-family="Inter, sans-serif" font-size="9.5" fill="#555555">High</text>
      <text x="54" y="166" text-anchor="end" font-family="Inter, sans-serif" font-size="9.5" fill="#555555">Mid</text>
      <text x="54" y="216" text-anchor="end" font-family="Inter, sans-serif" font-size="9.5" fill="#555555">Low</text>
      <text x="20" y="162" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#000000" transform="rotate(-90 20 162)">CORTISOL LEVEL</text>

      <!-- Dashed ultradian/typical baseline curve (11 pm -> 3 am nadir -> pre-dawn climb -> 7 am peak -> steady decline -> 11 pm low) -->
      <path d="M 64 236 C 92 242 128 242 160 232 C 194 220 220 158 256 104 C 268 88 278 88 292 102 C 322 132 346 146 376 164 C 414 186 456 196 504 216 C 552 232 598 238 640 238"
            fill="none" stroke="#000000" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>

      <!-- Key points -->
      <circle cx="112" cy="239" r="4.5" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
      <text x="112" y="224" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="600" fill="#000000">Lowest</text>

      <circle cx="272" cy="91" r="5" fill="#000000"/>
      <line x1="272" y1="91" x2="272" y2="260" stroke="#BDBDBD" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="284" y="84" font-family="Inter, sans-serif" font-size="9.5" font-weight="600" fill="#000000">Peak around waking</text>

      <circle cx="520" cy="221" r="4.5" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
      <text x="520" y="205" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="600" fill="#000000">Gradual fall</text>

      <!-- X-axis time ticks (24h from 11 pm to 11 pm) -->
      <text x="64" y="278" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#000000">11 pm</text>
      <text x="160" y="278" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#000000">3 am</text>
      <text x="256" y="278" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#000000">7 am</text>
      <text x="376" y="278" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#000000">12 pm</text>
      <text x="496" y="278" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#000000">5 pm</text>
      <text x="640" y="278" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#000000">11 pm</text>

      <!-- Caption note -->
      <text x="28" y="302" font-family="Inter, sans-serif" font-size="10" fill="#555555">
        <tspan x="28" dy="0">Illustrative curve representing the overall daily pattern; real cortisol is released</tspan>
        <tspan x="28" dy="14">in short pulses every 1 to 2 hours and varies between individuals.</tspan>
      </text>
    </svg>
  `
};

export const ARTICLES = [
  {
    id: 'cortisol-rhythm',
    slug: 'cortisol-rhythm',
    route: 'blog/cortisol-rhythm',
    category: 'Blog',
    categoryRoute: '/blog',
    eyebrow: 'Blog · Circadian & Sleep Science',
    title: 'Cortisol Rhythm Explained: Wired Nights, Tired Mornings',
    subtitle: 'Your cortisol rhythm climbs before dawn, peaks around waking, and drops near early sleep. Here is why evenings can still feel wired, mornings feel flat, and what evidence supports trying.',
    excerpt: 'Cortisol peaks around waking and drops to its lowest near early sleep. Learn why your body clock, sleep inertia, light, caffeine, and hyperarousal shape wired nights and tired mornings.',
    author: 'Mishita Maggo',
    authorBio: 'B.Sc. Biotechnology · M.Sc. Biotechnology Student',
    publishedDate: 'December 30, 2026',
    publishedISO: '2026-12-30',
    readTime: '7 min read',
    heroImage: 'assets/images/science/ai_healthcare_imaging.jpg',
    heroWidth: 1344,
    heroHeight: 756,
    heroAlt: 'Diagram showing the cortisol rhythm rising before waking and falling towards night',
    seoTitle: 'Cortisol Rhythm Explained: Wired Nights, Tired Mornings',
    seoDescription: 'Cortisol rhythm peaks near waking and is lowest around early sleep. Learn why evenings feel wired, mornings feel flat and what evidence supports trying.',
    seoKeywords: 'cortisol rhythm, cortisol awakening response, wired at night, tired mornings, sleep inertia, wake maintenance zone, CBT-I, circadian rhythm, sleep science, Mishita Maggo',
    medicalDisclaimer: 'This content is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or a qualified health provider.',
    diagram: SCIENTIFIC_DIAGRAMS.cortisolCurve,
    diagramCaption: 'Diagram showing the cortisol rhythm rising before waking and falling towards night. Individual timing varies.',
    table: {
      headers: ['Time in your sleep cycle', 'What cortisol usually does', 'What you may notice'],
      rows: [
        ['First half of the night', 'Stays near its lowest', 'Deep sleep is common'],
        ['Second half of the night', 'Rises steadily', 'Sleep often feels lighter'],
        ['Around waking', 'Reaches its daily high', 'Alertness builds, often slowly'],
        ['Afternoon and evening', 'Gradually falls', 'Energy varies with sleep and body clock']
      ],
      caption: 'The typical daily pattern for someone who sleeps at night. Timing differs between people.'
    },
    references: [
      'Vargas I, Vgontzas AN, Abelson JL, Faghih RT, Morales KH, Perlis ML. Altered ultradian cortisol rhythmicity as a potential neurobiologic substrate for chronic insomnia. Sleep Med Rev. 2018;41:234-243.',
      'Klaas S, Upton TJ, Zavala E, et al. Awakening not associated with an increased rate of cortisol secretion. Proc Biol Sci. 2025;292:20241844.',
      'Hilditch CJ, McHill AW. Sleep inertia: current insights. Nat Sci Sleep. 2019;11:155-165.',
      'Watson NF, Badr MS, Belenky G, et al. Recommended amount of sleep for a healthy adult. J Clin Sleep Med. 2015;11:591-592.',
      'Strogatz SH, Kronauer RE, Czeisler CA. Circadian pacemaker interferes with sleep onset at specific times each day. Am J Physiol. 1987;253:R172-R178.',
      'Chang AM, Aeschbach D, Duffy JF, Czeisler CA. Evening use of light-emitting eReaders negatively affects sleep, circadian timing, and next-morning alertness. Proc Natl Acad Sci USA. 2015;112:1232-1237.',
      'Drake C, Roehrs T, Shambroom J, Roth T. Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed. J Clin Sleep Med. 2013;9:1195-1200.',
      'Cadegiani FA, Kater CE. Adrenal fatigue does not exist: a systematic review. BMC Endocr Disord. 2016;16:48.',
      'Edinger JD, Arnedt JT, Bertisch SM, et al. Behavioral and psychological treatments for chronic insomnia disorder in adults. J Clin Sleep Med. 2021;17:255-262.',
      'Wright KP Jr, McHill AW, Birks BR, et al. Entrainment of the human circadian clock to the natural light-dark cycle. Curr Biol. 2013;23:1554-1558.'
    ]
  }
];

export const VISUAL_EXPLAINERS = [];

export const EDITORIAL_PILLARS = [
  {
    label: '01 · EVIDENTIARY RIGOR',
    title: 'Primary Literature Over Hype',
    summary: 'Every explanation is anchored in peer-reviewed studies, biological mechanisms, and transparent statistical uncertainty.'
  },
  {
    label: '02 · VISUAL STORYTELLING',
    title: 'Clean Diagrams & Technical Clarity',
    summary: 'Complex biochemical cascades, diagnostic workflows, and cellular structures broken down into readable schematics.'
  },
  {
    label: '03 · SCIENTIFIC CURIOSITY',
    title: 'Independent Healthcare Education',
    summary: 'Written for curious readers, students, and researchers, free from commercial clinic marketing or wellness trends.'
  }
];
