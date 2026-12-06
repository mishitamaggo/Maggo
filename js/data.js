// MISHITA MAGGO · Biotechnology-Led Healthcare Education Data Store
// Strictly monochrome editorial figures (#FFFFFF, #000000, #BDBDBD)

export const SCIENTIFIC_DIAGRAMS = {
  baseEditing: `
    <svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram comparing CRISPR Double-Strand Break with Base Editing">
      <rect width="640" height="340" fill="#FFFFFF"/>
      <text x="24" y="30" font-family="Inter, sans-serif" font-size="11" font-weight="600" letter-spacing="1.4" fill="#000000">FIG. 01 · PROGRAMMABLE NUCLEOTIDE CONVERSION</text>
      <line x1="24" y1="42" x2="616" y2="42" stroke="#BDBDBD" stroke-width="1"/>

      <!-- Left Panel: Canonical CRISPR-Cas9 -->
      <rect x="24" y="60" width="280" height="252" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="1"/>
      <text x="40" y="84" font-family="Inter, sans-serif" font-size="10" font-weight="600" letter-spacing="1" fill="#000000">A. CANONICAL CAS9 (DSB)</text>
      <!-- DNA Strands Broken -->
      <line x1="48" y1="145" x2="144" y2="145" stroke="#000000" stroke-width="2.5"/>
      <line x1="176" y1="145" x2="280" y2="145" stroke="#000000" stroke-width="2.5"/>
      <line x1="48" y1="175" x2="144" y2="175" stroke="#000000" stroke-width="2.5"/>
      <line x1="176" y1="175" x2="280" y2="175" stroke="#000000" stroke-width="2.5"/>
      <!-- Base pairs -->
      <line x1="68" y1="145" x2="68" y2="175" stroke="#BDBDBD" stroke-width="1.5"/>
      <line x1="94" y1="145" x2="94" y2="175" stroke="#BDBDBD" stroke-width="1.5"/>
      <line x1="120" y1="145" x2="120" y2="175" stroke="#BDBDBD" stroke-width="1.5"/>
      <line x1="202" y1="145" x2="202" y2="175" stroke="#BDBDBD" stroke-width="1.5"/>
      <line x1="228" y1="145" x2="228" y2="175" stroke="#BDBDBD" stroke-width="1.5"/>
      <line x1="254" y1="145" x2="254" y2="175" stroke="#BDBDBD" stroke-width="1.5"/>
      <!-- Scissor Cut Indicator -->
      <line x1="160" y1="120" x2="160" y2="198" stroke="#000000" stroke-width="1.5" stroke-dasharray="4 3"/>
      <rect x="122" y="216" width="76" height="24" fill="#FFFFFF" stroke="#000000" stroke-width="1"/>
      <text x="160" y="232" text-anchor="middle" font-family="monospace" font-size="10" fill="#000000">NHEJ INDELS</text>
      <text x="40" y="274" font-family="Inter, sans-serif" font-size="11" fill="#000000">Double-strand cleavage triggers</text>
      <text x="40" y="290" font-family="Inter, sans-serif" font-size="11" fill="#000000">stochastic insertions/deletions.</text>

      <!-- Right Panel: Cytosine/Adenine Base Editor -->
      <rect x="336" y="60" width="280" height="252" fill="#FFFFFF" stroke="#000000" stroke-width="1.5"/>
      <text x="352" y="84" font-family="Inter, sans-serif" font-size="10" font-weight="600" letter-spacing="1" fill="#000000">B. NICKASE BASE EDITOR</text>
      <!-- Intact DNA Bubble -->
      <path d="M 360 145 L 430 145 Q 476 122 522 145 L 592 145" fill="none" stroke="#000000" stroke-width="2.5"/>
      <path d="M 360 175 L 430 175 Q 476 198 522 175 L 592 175" fill="none" stroke="#000000" stroke-width="2.5"/>
      <!-- Deaminase Enzyme Box -->
      <rect x="444" y="102" width="64" height="24" fill="#000000"/>
      <text x="476" y="118" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#FFFFFF">DEAMINASE</text>
      <!-- Point Conversion -->
      <circle cx="476" cy="145" r="7" fill="#000000"/>
      <text x="476" y="164" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#000000">C → T</text>
      <rect x="418" y="216" width="116" height="24" fill="#000000"/>
      <text x="476" y="232" text-anchor="middle" font-family="monospace" font-size="10" fill="#FFFFFF">SINGLE-BASE EDIT</text>
      <text x="352" y="274" font-family="Inter, sans-serif" font-size="11" fill="#000000">Direct chemical conversion without</text>
      <text x="352" y="290" font-family="Inter, sans-serif" font-size="11" fill="#000000">severing both DNA backbones.</text>
    </svg>
  `,

  lnpDelivery: `
    <svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram of Lipid Nanoparticle Endosomal Escape">
      <rect width="640" height="340" fill="#FFFFFF"/>
      <text x="24" y="30" font-family="Inter, sans-serif" font-size="11" font-weight="600" letter-spacing="1.4" fill="#000000">FIG. 02 · IONIZABLE LNP ENDOSOMAL ESCAPE</text>
      <line x1="24" y1="42" x2="616" y2="42" stroke="#BDBDBD" stroke-width="1"/>

      <!-- Step 1: Neutral pH Bloodstream -->
      <rect x="24" y="64" width="180" height="244" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="1"/>
      <text x="38" y="88" font-family="monospace" font-size="10" fill="#000000">01 · pH 7.4 (NEUTRAL)</text>
      <circle cx="114" cy="166" r="44" fill="#FFFFFF" stroke="#000000" stroke-width="2" stroke-dasharray="5 3"/>
      <circle cx="114" cy="166" r="34" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="1"/>
      <path d="M 96 162 Q 105 152 114 162 T 132 162" fill="none" stroke="#000000" stroke-width="2"/>
      <path d="M 96 174 Q 105 164 114 174 T 132 174" fill="none" stroke="#000000" stroke-width="2"/>
      <text x="114" y="254" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#000000">Uncharged lipid shell</text>
      <text x="114" y="270" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#000000">shields mRNA in serum.</text>

      <!-- Arrow 1 -->
      <line x1="208" y1="184" x2="226" y2="184" stroke="#000000" stroke-width="1.5"/>
      <polygon points="224,180 232,184 224,188" fill="#000000"/>

      <!-- Step 2: Endosomal Acidification -->
      <rect x="234" y="64" width="176" height="244" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="1"/>
      <text x="248" y="88" font-family="monospace" font-size="10" fill="#000000">02 · pH 5.5 (ENDOSOME)</text>
      <circle cx="322" cy="166" r="52" fill="#FFFFFF" stroke="#000000" stroke-width="1.5"/>
      <circle cx="322" cy="166" r="28" fill="#000000"/>
      <text x="322" y="170" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#FFFFFF">+ H+</text>
      <text x="322" y="254" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#000000">Protonation disrupts</text>
      <text x="322" y="270" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#000000">anionic endosome wall.</text>

      <!-- Arrow 2 -->
      <line x1="414" y1="184" x2="432" y2="184" stroke="#000000" stroke-width="1.5"/>
      <polygon points="430,180 438,184 430,188" fill="#000000"/>

      <!-- Step 3: Cytosolic Translation -->
      <rect x="440" y="64" width="176" height="244" fill="#FFFFFF" stroke="#000000" stroke-width="1.5"/>
      <text x="454" y="88" font-family="monospace" font-size="10" font-weight="700" fill="#000000">03 · CYTOSOL RELEASE</text>
      <path d="M 468 158 Q 492 138 518 158 T 568 158" fill="none" stroke="#000000" stroke-width="2.5"/>
      <ellipse cx="518" cy="158" rx="18" ry="12" fill="#000000"/>
      <ellipse cx="518" cy="172" rx="14" ry="8" fill="#FFFFFF" stroke="#000000" stroke-width="1.5"/>
      <text x="528" y="210" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#000000">RIBOSOME TRANSLATION</text>
      <text x="528" y="254" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#000000">Intact transcript</text>
      <text x="528" y="270" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#000000">synthesizes protein.</text>
    </svg>
  `,

  ctdnaFragmentomics: `
    <svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cell-free DNA fragmentomics size distribution graph">
      <rect width="640" height="340" fill="#FFFFFF"/>
      <text x="24" y="30" font-family="Inter, sans-serif" font-size="11" font-weight="600" letter-spacing="1.4" fill="#000000">FIG. 03 · CELL-FREE DNA FRAGMENTOMICS SIGNATURE</text>
      <line x1="24" y1="42" x2="616" y2="42" stroke="#BDBDBD" stroke-width="1"/>

      <!-- Axes -->
      <line x1="80" y1="265" x2="585" y2="265" stroke="#000000" stroke-width="1.5"/>
      <line x1="80" y1="75" x2="80" y2="265" stroke="#000000" stroke-width="1.5"/>
      <!-- Grid lines -->
      <line x1="80" y1="200" x2="585" y2="200" stroke="#BDBDBD" stroke-width="0.75" stroke-dasharray="3 3"/>
      <line x1="80" y1="135" x2="585" y2="135" stroke="#BDBDBD" stroke-width="0.75" stroke-dasharray="3 3"/>

      <!-- Healthy Nucleosomal Peak (~167 bp) -->
      <path d="M 100 265 Q 240 262 320 220 Q 380 86 420 220 Q 470 262 560 265" fill="none" stroke="#BDBDBD" stroke-width="2.5"/>
      <line x1="382" y1="120" x2="382" y2="265" stroke="#BDBDBD" stroke-width="1" stroke-dasharray="4 3"/>
      <rect x="394" y="95" width="128" height="22" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="1"/>
      <text x="458" y="110" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#000000">HEALTHY cfDNA (~167 bp)</text>

      <!-- Tumor-derived ctDNA Shifted Peak (~145 bp) -->
      <path d="M 100 265 Q 190 258 250 185 Q 295 108 335 195 Q 380 258 510 265" fill="none" stroke="#000000" stroke-width="2.5"/>
      <line x1="294" y1="135" x2="294" y2="265" stroke="#000000" stroke-width="1" stroke-dasharray="4 3"/>
      <rect x="132" y="95" width="136" height="22" fill="#000000"/>
      <text x="200" y="110" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#FFFFFF">TUMOR ctDNA (~145 bp)</text>

      <!-- Axis Labels -->
      <text x="332" y="295" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#000000">FRAGMENT LENGTH (BASE PAIRS)</text>
      <text x="38" y="170" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#000000" transform="rotate(-90 38 170)">FREQUENCY</text>
      <text x="160" y="280" font-family="monospace" font-size="9.5" fill="#000000">100 bp</text>
      <text x="282" y="280" font-family="monospace" font-size="9.5" fill="#000000">145 bp</text>
      <text x="370" y="280" font-family="monospace" font-size="9.5" fill="#000000">167 bp</text>
      <text x="490" y="280" font-family="monospace" font-size="9.5" fill="#000000">220 bp</text>
    </svg>
  `,

  synapticMicroglia: `
    <svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Complement-mediated synaptic pruning by microglia">
      <rect width="640" height="340" fill="#FFFFFF"/>
      <text x="24" y="30" font-family="Inter, sans-serif" font-size="11" font-weight="600" letter-spacing="1.4" fill="#000000">FIG. 04 · COMPLEMENT-TAGGED SYNAPTIC PRUNING</text>
      <line x1="24" y1="42" x2="616" y2="42" stroke="#BDBDBD" stroke-width="1"/>

      <!-- Strong Synapse -->
      <rect x="24" y="64" width="280" height="244" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="1"/>
      <text x="40" y="88" font-family="monospace" font-size="10" fill="#000000">A. HIGH-ACTIVITY SYNAPSE</text>
      <path d="M 70 140 L 145 140 C 165 140 165 180 145 180 L 70 180" fill="none" stroke="#000000" stroke-width="2.5"/>
      <path d="M 258 140 L 185 140 C 165 140 165 180 185 180 L 258 180" fill="none" stroke="#000000" stroke-width="2.5"/>
      <circle cx="136" cy="154" r="3" fill="#000000"/>
      <circle cx="144" cy="166" r="3" fill="#000000"/>
      <circle cx="130" cy="166" r="3" fill="#000000"/>
      <rect x="40" y="218" width="248" height="26" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="1"/>
      <text x="164" y="235" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#000000">CD47 "DO NOT EAT" SIGNAL</text>
      <text x="40" y="274" font-family="Inter, sans-serif" font-size="11" fill="#000000">Preserved during circuit refinement.</text>

      <!-- Tagged Weak Synapse -->
      <rect x="336" y="64" width="280" height="244" fill="#FFFFFF" stroke="#000000" stroke-width="1.5"/>
      <text x="352" y="88" font-family="monospace" font-size="10" font-weight="700" fill="#000000">B. C1q / C3 MICROGLIAL PHAGOCYTOSIS</text>
      <path d="M 378 140 L 448 140 C 464 140 464 180 448 180 L 378 180" fill="none" stroke="#BDBDBD" stroke-width="2" stroke-dasharray="4 2"/>
      <!-- C1q/C3 tags -->
      <circle cx="456" cy="144" r="5" fill="#000000"/>
      <circle cx="458" cy="176" r="5" fill="#000000"/>
      <!-- Microglia engulfing -->
      <path d="M 480 120 Q 520 110 550 135 Q 575 160 545 190 Q 510 205 478 184 Q 496 160 480 120 Z" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
      <text x="524" y="164" text-anchor="middle" font-family="monospace" font-size="9.5" font-weight="700" fill="#000000">CR3</text>
      <rect x="352" y="218" width="248" height="26" fill="#000000"/>
      <text x="476" y="235" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#FFFFFF">C1q OPSONIZATION → PRUNING</text>
      <text x="352" y="274" font-family="Inter, sans-serif" font-size="11" fill="#000000">Weak terminals selectively cleared.</text>
    </svg>
  `,

  trialAttrition: `
    <svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Biologic Drug Development Attrition Funnel">
      <rect width="640" height="340" fill="#FFFFFF"/>
      <text x="24" y="30" font-family="Inter, sans-serif" font-size="11" font-weight="600" letter-spacing="1.4" fill="#000000">FIG. 05 · TRANSLATIONAL EVIDENCE PIPELINE</text>
      <line x1="24" y1="42" x2="616" y2="42" stroke="#BDBDBD" stroke-width="1"/>

      <!-- Bars representing survival rate across phases -->
      <rect x="48" y="76" width="544" height="36" fill="#FFFFFF" stroke="#000000" stroke-width="1.5"/>
      <text x="64" y="99" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#000000">PRECLINICAL CANDIDATES</text>
      <text x="576" y="99" text-anchor="end" font-family="monospace" font-size="11" fill="#000000">100% ENTERING IND</text>

      <rect x="98" y="126" width="444" height="36" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="1.5"/>
      <text x="114" y="149" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#000000">PHASE I · SAFETY &amp; PK</text>
      <text x="526" y="149" text-anchor="end" font-family="monospace" font-size="11" fill="#000000">~52% ADVANCE</text>

      <rect x="168" y="176" width="304" height="36" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="1.5"/>
      <text x="184" y="199" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#000000">PHASE II · PROOF OF MECHANISM</text>
      <text x="456" y="199" text-anchor="end" font-family="monospace" font-size="11" fill="#000000">~28% ADVANCE</text>

      <rect x="218" y="226" width="204" height="36" fill="#FFFFFF" stroke="#000000" stroke-width="1.5"/>
      <text x="232" y="249" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#000000">PHASE III · EFFICACY</text>
      <text x="408" y="249" text-anchor="end" font-family="monospace" font-size="11" fill="#000000">~11%</text>

      <rect x="260" y="276" width="120" height="36" fill="#000000"/>
      <text x="320" y="299" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#FFFFFF">APPROVED: ~8–10%</text>
    </svg>
  `,

  bispecificAntibody: `
    <svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bispecific T-cell engager bridging tumor antigen and CD3 receptor">
      <rect width="640" height="340" fill="#FFFFFF"/>
      <text x="24" y="30" font-family="Inter, sans-serif" font-size="11" font-weight="600" letter-spacing="1.4" fill="#000000">FIG. 06 · BISPECIFIC IMMUNOLOGICAL SYNAPSE</text>
      <line x1="24" y1="42" x2="616" y2="42" stroke="#BDBDBD" stroke-width="1"/>

      <!-- Left: Effector T Cell -->
      <circle cx="120" cy="180" r="68" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
      <circle cx="106" cy="175" r="24" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="1.5"/>
      <text x="120" y="268" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#000000">CYTOTOXIC T CELL</text>
      <!-- CD3 Arm -->
      <line x1="188" y1="180" x2="236" y2="180" stroke="#000000" stroke-width="2.5"/>
      <rect x="228" y="168" width="22" height="24" fill="#FFFFFF" stroke="#000000" stroke-width="1.5"/>
      <text x="210" y="158" font-family="monospace" font-size="9.5" fill="#000000">CD3ε</text>

      <!-- Center: Bispecific Antibody Construct -->
      <rect x="256" y="162" width="128" height="36" fill="#000000"/>
      <text x="320" y="184" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#FFFFFF">BISPECIFIC IgG</text>
      <text x="320" y="220" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#000000">Dual paratope bridging bypasses</text>
      <text x="320" y="236" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#000000">MHC-I presentation loss.</text>

      <!-- Right: Target Cell & Antigen -->
      <line x1="384" y1="180" x2="452" y2="180" stroke="#000000" stroke-width="2.5"/>
      <polygon points="390,170 404,180 390,190" fill="#000000"/>
      <circle cx="520" cy="180" r="68" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="520" y="184" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#000000">TARGET ANTIGEN</text>
      <text x="520" y="268" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#000000">MALIGNANT CELL</text>
    </svg>
  `,

  mendelianRandomization: `
    <svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mendelian Randomization causal inference diagram">
      <rect width="640" height="340" fill="#FFFFFF"/>
      <text x="24" y="30" font-family="Inter, sans-serif" font-size="11" font-weight="600" letter-spacing="1.4" fill="#000000">FIG. 07 · GENETIC INSTRUMENT CAUSAL INFERENCE</text>
      <line x1="24" y1="42" x2="616" y2="42" stroke="#BDBDBD" stroke-width="1"/>

      <!-- Confounders (Top) -->
      <rect x="284" y="64" width="210" height="44" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="389" y="83" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="600" fill="#000000">CONFOUNDERS (U)</text>
      <text x="389" y="99" text-anchor="middle" font-family="monospace" font-size="9" fill="#000000">DIET · SOCIOECONOMIC · ENV</text>
      <line x1="330" y1="108" x2="290" y2="176" stroke="#BDBDBD" stroke-width="1.25" stroke-dasharray="3 3"/>
      <line x1="448" y1="108" x2="488" y2="176" stroke="#BDBDBD" stroke-width="1.25" stroke-dasharray="3 3"/>

      <!-- Genetic Variant (Left) -->
      <rect x="34" y="178" width="154" height="58" fill="#000000"/>
      <text x="111" y="202" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#FFFFFF">GENETIC VARIANT (G)</text>
      <text x="111" y="220" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#FFFFFF">Randomly assorted at birth</text>

      <!-- Arrow G -> Exposure -->
      <line x1="188" y1="207" x2="232" y2="207" stroke="#000000" stroke-width="2"/>
      <polygon points="230,202 238,207 230,212" fill="#000000"/>

      <!-- Biomarker Exposure (Center) -->
      <rect x="240" y="178" width="150" height="58" fill="#FFFFFF" stroke="#000000" stroke-width="1.5"/>
      <text x="315" y="202" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#000000">BIOMARKER (X)</text>
      <text x="315" y="220" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#000000">e.g. LDL / Lp(a)</text>

      <!-- Arrow Exposure -> Outcome -->
      <line x1="390" y1="207" x2="434" y2="207" stroke="#000000" stroke-width="2"/>
      <polygon points="432,202 440,207 432,212" fill="#000000"/>

      <!-- Disease Outcome (Right) -->
      <rect x="442" y="178" width="164" height="58" fill="#FFFFFF" stroke="#000000" stroke-width="1.5"/>
      <text x="524" y="202" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#000000">DISEASE RISK (Y)</text>
      <text x="524" y="220" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#000000">Causal effect test</text>

      <text x="320" y="284" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#000000">Exclusion restriction: G influences Y strictly via exposure X, bypassing reverse causation.</text>
    </svg>
  `
};

export const ARTICLES = [
  {
    id: 'art-crispr-base-editing',
    issue: 'ISSUE 01 · GENOMIC MEDICINE',
    category: 'Emerging Healthcare Technologies',
    title: 'Base Editing & Beyond: Programmable Enzymes Without Double-Strand Breaks',
    subtitle: 'How catalytically impaired Cas9 fused with cytidine and adenine deaminases enables single-letter DNA repair for monogenic disorders.',
    author: 'Mishita Maggo',
    readTime: '8 MIN READ',
    date: 'DECEMBER 2026',
    image: 'assets/images/science/hero_biotech_lab.jpg',
    imageCaption: 'Optical bench and microfluidic slides prepared for single-cell genotyping analysis.',
    diagram: SCIENTIFIC_DIAGRAMS.baseEditing,
    diagramCaption: 'FIG. 01: Structural comparison between canonical Cas9 double-strand cleavage and targeted deaminase base editing.',
    excerpt: 'Traditional gene editing relies on breaking both DNA backbones and hoping cellular repair pathways fix the gap cleanly. Base and prime editors bypass double-strand breaks altogether by rewriting point mutations chemically.',
    body: [
      'Most severe inherited genetic conditions arise not from large chromosomal rearrangements, but from single-nucleotide point mutations (for instance, a lone guanine where an adenine belongs, or a cytosine converted to thymine). Early CRISPR-Cas9 systems solved the targeting problem brilliantly, yet their reliance on creating double-strand DNA breaks (DSBs) carried biological risk: unwanted insertions, deletions, chromosomal translocations, and activation of p53 stress responses.',
      'Base editing shifts the biochemical strategy from molecular scissors to molecular pencils. By disabling one of the two catalytic nuclease domains of Cas9 (converting it into a DNA "nickase") and fusing it to a single-stranded DNA deaminase enzyme, researchers can chemically convert one DNA base directly into another within a narrow editing window (typically nucleotides 4 through 8 along the protospacer).',
      'Recent clinical readouts in hereditary transthyretin amyloidosis, sickle cell disease, and heterozygous familial hypercholesterolemia demonstrate why reduced genomic collateral matters. Instead of disrupting an entire gene locus to compensate for a defective pathway, ex vivo and in vivo base editors restore the native physiological reading frame without fracturing chromosomal architecture.',
      'Remaining translational hurdles center on bystander editing (when multiple identical bases sit inside the catalytic window) and delivery specificity beyond hepatocytes. Next-generation engineered deaminases with narrowed active pockets, paired with extrahepatic lipid nanoparticles, represent the defining engineering frontier of translational genomics.'
    ],
    citations: [
      'Komor AC et al. "Programmable editing of a target base in genomic DNA without double-stranded DNA cleavage." Nature 533, 420–424 (2016).',
      'Anzalone AV, Koblan LW, Liu DR. "Genome editing with CRISPR–Cas nucleases, base editors, transposases and prime editors." Nature Biotechnology 38, 824–844 (2020).'
    ]
  },
  {
    id: 'art-neural-plasticity',
    issue: 'ISSUE 02 · NEUROBIOLOGY',
    category: 'Human Biology',
    title: 'Synaptic Pruning & Adult Neuroplasticity: How Microglia Sculpt Human Memory',
    subtitle: 'Far beyond static scaffolding, resident immune cells continuously remodel cortical circuits using complement cascade proteins.',
    author: 'Mishita Maggo',
    readTime: '7 MIN READ',
    date: 'NOVEMBER 2026',
    image: 'assets/images/science/cellular_microscopy.jpg',
    imageCaption: 'Fluorescence microscopy cellular micrography illustrating branching dendritic processes and synaptic spines.',
    diagram: SCIENTIFIC_DIAGRAMS.synapticMicroglia,
    diagramCaption: 'FIG. 04: Complement C1q/C3 opsonization tags under-stimulated synaptic terminals for CR3-mediated microglial pruning.',
    excerpt: 'Long viewed solely as defensive housekeepers of the central nervous system, microglia act as precision sculptors that selectively eliminate redundant synapses through classical immune complement tags.',
    body: [
      'Neuroscience spent much of the twentieth century treating glial cells as metabolic glue while assigning memory consolidation exclusively to electrical firing between neurons. Two-photon live imaging over the past decade overturned that hierarchy: microglial processes physically palpate individual dendritic spines in real time, sampling biochemical activity across cortical networks.',
      'Crucially, synaptic maintenance borrows directly from innate immunity. Less active or discordant synaptic terminals accumulate complement proteins C1q and C3 on their membranes. Nearby microglia expressing complement receptor 3 (CR3) recognize these molecular tags and selectively engulf the weakened terminal without harming adjacent high-activity neighbors.',
      'High-activity synapses remain protected by localized "do not eat me" ligands such as CD47 interacting with microglial SIRP-alpha receptors. This balance between C3 opsonization and CD47 checkpoint protection preserves signal-to-noise fidelity during critical developmental windows as well as adult learning.',
      'Dysregulation of this same pathway increasingly explains neurodevelopmental and neurodegenerative pathology. Excessive reactivation of complement-mediated pruning in adulthood correlates with early synapse loss in Alzheimer’s models, pointing toward targeted complement inhibitors rather than broad neuro-inflammation suppression.'
    ],
    citations: [
      'Schafer DP et al. "Microglia sculpt postnatal neural circuits in an activity and complement-dependent manner." Neuron 74, 691–705 (2012).',
      'Lehrman EK et al. "CD47 protects synapses from excess microglia-mediated pruning during development." Neuron 100, 120–134 (2018).'
    ]
  },
  {
    id: 'art-liquid-biopsy',
    issue: 'ISSUE 03 · DIAGNOSTIC SCIENCE',
    category: 'Medical Science',
    title: 'Circulating Tumor DNA: Detecting Minimal Residual Disease Through Fragmentomics',
    subtitle: 'Why DNA fragment length distributions and epigenetic end-motifs are multiplying the sensitivity of blood-based cancer surveillance.',
    author: 'Mishita Maggo',
    readTime: '6 MIN READ',
    date: 'NOVEMBER 2026',
    image: 'assets/images/science/microfluidic_biochip.jpg',
    imageCaption: 'Silicon-and-glass microfluidic capture wafer engineered for low-volume plasma nucleic acid isolation.',
    diagram: SCIENTIFIC_DIAGRAMS.ctdnaFragmentomics,
    diagramCaption: 'FIG. 03: Modal fragment shift from ~167 bp healthy nucleosomal cfDNA to ~145 bp tumor-derived ctDNA.',
    excerpt: 'Hunting for rare somatic point mutations in blood plasma hits a mathematical wall at very low tumor burdens. Analyzing the physical geometry and chromatin footprints of DNA fragments unlocks earlier detection.',
    body: [
      'When healthy and malignant cells undergo apoptosis, short fragments of genomic DNA shed into peripheral circulation as cell-free DNA (cfDNA). First-generation liquid biopsies focused almost exclusively on sequencing recurrent hotspot mutations, creating a difficult statistical needle-in-a-haystack when circulating tumor DNA (ctDNA) represents fewer than 1 in 10,000 molecules in early-stage disease.',
      'Fragmentomics transforms the problem from counting rare variants to measuring physical chromatin organization across millions of fragments simultaneously. Because DNA wraps tightly around histone octamers inside healthy cells, apoptotic cleavage spares ~167 base-pair segments corresponding to intact mononucleosomes.',
      'By contrast, tumor genomes exhibit altered nucleosome positioning, hypomethylation, and deregulated nuclease activity. Tumor-derived fragments skew noticeably shorter, peaking near 145 base pairs, and display distinct 5-prime end-motif sequence preferences dictated by DNASE1L3 expression levels.',
      'Pairing shallow whole-genome fragmentomics with microfluidic digital partitioning allows clinical laboratories to monitor minimal residual disease post-surgery with greater negative predictive certainty, reducing unnecessary adjuvant toxicity while flagging molecular relapse months before radiographic imaging.'
    ],
    citations: [
      'Cristiano S et al. "Genome-wide cell-free DNA fragmentation in patients with cancer." Nature 570, 385–389 (2019).',
      'Lo YMD et al. "Epigenetics, fragmentomics, and topology of cell-free DNA in liquid biopsies." Science 372, eaaw3616 (2021).'
    ]
  },
  {
    id: 'art-cardiopulmonary-axis',
    issue: 'ISSUE 04 · SYSTEMS PHYSIOLOGY',
    category: 'Human Biology',
    title: 'The Neuro-Vascular Alveolar Interface: Autonomic Control of Oxygen Exchange',
    subtitle: 'Examining how vagal afferents, pulmonary capillary pressure, and endothelial mechanosensors synchronize ventilation with perfusion.',
    author: 'Mishita Maggo',
    readTime: '7 MIN READ',
    date: 'OCTOBER 2026',
    image: 'assets/images/science/medical_illustration_anatomy.jpg',
    imageCaption: 'Anatomical plate: cervical neuro-vascular innervation alongside terminal pulmonary alveolar capillary networks.',
    diagram: null,
    diagramCaption: null,
    excerpt: 'Gas exchange across the 0.5-micron alveolar-capillary barrier is not passive diffusion alone; it depends on millisecond-scale autonomic coordination between cranial nerve afferents and microvascular tone.',
    body: [
      'Every minute at rest, roughly five liters of air meet five liters of deoxygenated venous blood across an alveolar surface area exceeding seventy square meters. This efficiency depends on dynamic ventilation-perfusion (V/Q) matching: redirecting blood away from poorly ventilated alveoli while preserving compliance across thin-walled capillary beds.',
      'At the center of this coordination sits a dense neuro-vascular dialogue. Vagal sensory neurons innervating bronchial smooth muscle and alveolar septa express mechanically gated Piezo2 channels, reporting alveolar stretch directly to brainstem respiratory centers. Simultaneously, carotid body chemoreceptors monitor arterial oxygen partial pressure and hydrogen ion fluctuations.',
      'Inside the capillary bed itself, pulmonary endothelial cells sense shear stress directly. Under localized alveolar hypoxia, unlike systemic vessels that dilate, pulmonary arterioles undergo hypoxic pulmonary vasoconstriction, a calcium- and redox-gated contraction that diverts blood toward better-oxygenated regions of the lung.',
      'Understanding these endothelial and neural feedback loops bridges classic physiology with emerging cardiopulmonary therapeutics, illuminating why chronic autonomic dysregulation amplifies pulmonary hypertension and microvascular remodeling.'
    ],
    citations: [
      'West JB. Respiratory Physiology: The Essentials. 10th Edition, Wolters Kluwer (2016).',
      'Nonomura K et al. "Piezo2 senses airway stretch and mediates lung inflation-induced apnoea." Nature 541, 176–181 (2017).'
    ]
  },
  {
    id: 'art-assay-validation',
    issue: 'ISSUE 05 · TRANSLATIONAL RESEARCH',
    category: 'Health Research',
    title: 'From Preclinical Hit to Phase III Evidence: Why 90% of Candidate Biologics Fail',
    subtitle: 'Deconstructing the Valley of Death in biomedical translation: target validation gaps, surrogate endpoints, and reproducible assay design.',
    author: 'Mishita Maggo',
    readTime: '9 MIN READ',
    date: 'OCTOBER 2026',
    image: 'assets/images/science/genomics_pipette_detail.jpg',
    imageCaption: 'Multi-well quantitative bioassay preparation requiring calibrated liquid handling and blinded replication.',
    diagram: SCIENTIFIC_DIAGRAMS.trialAttrition,
    diagramCaption: 'FIG. 05: Historical survival rates of clinical drug candidates progressing from IND-enabling preclinical validation to regulatory approval.',
    excerpt: 'High-throughput screening generates thousands of promising molecular hits annually, yet fewer than one in ten candidates entering Phase I human trials earn regulatory approval. Evidence failure begins upstream.',
    body: [
      'Public headlines routinely celebrate preclinical breakthroughs in murine models as imminent cures, obscuring a stark statistical reality: across oncology, neurology, and metabolic medicine, roughly 90 percent of investigational molecules entering human clinical testing fail to reach clinical approval.',
      'Phase II proof-of-concept trials remain the single largest bottleneck. When drugs fail for lack of efficacy rather than unexpected toxicity, root-cause audits repeatedly trace the failure back to weak target causality in humans. An engineered knockout mouse often fails to recapitulate decades of gradual human pathology, immune heterogeneity, and multi-organ compensation.',
      'Modern translational pipelines are replacing intuition-driven target selection with human-first genetics and functional genomics. Candidates supported by causal human Mendelian randomization or genome-wide association signals carry more than double the likelihood of advancing from Phase I to approval compared with targets lacking genetic anchoring.',
      'Equally decisive is rigor at the bench: pre-registered animal studies, automated liquid handling to eliminate operator bias in 96- and 384-well potency assays, and clear pharmacokinetic-pharmacodynamic modeling before the first human dose is administered.'
    ],
    citations: [
      'Sun D, Gao W, Hu H, Zhou S. "Why 90% of clinical drug development fails and how to improve it?" Acta Pharmaceutica Sinica B 12(7), 3049–3062 (2022).',
      'King EA, Davis JW, Degner JF. "Are drug targets with genetic support twice as likely to be approved?" PLOS Genetics 15(12), e1008489 (2019).'
    ]
  },
  {
    id: 'art-lnp-delivery',
    issue: 'ISSUE 06 · DRUG DELIVERY',
    category: 'Emerging Healthcare Technologies',
    title: 'Ionizable Lipid Nanoparticles: Solving the Extrahepatic Delivery Bottleneck',
    subtitle: 'Engineering charge-switching lipid chemistry to steer nucleic acid payloads safely past the liver to lung, spleen, and bone marrow.',
    author: 'Mishita Maggo',
    readTime: '7 MIN READ',
    date: 'SEPTEMBER 2026',
    image: 'assets/images/science/microfluidic_biochip.jpg',
    imageCaption: 'Microfluidic mixing architecture used to control lipid nanoparticle self-assembly and uniform hydrodynamic diameter.',
    diagram: SCIENTIFIC_DIAGRAMS.lnpDelivery,
    diagramCaption: 'FIG. 02: Ionizable headgroups transition from neutral in serum (pH 7.4) to positively charged in acidifying endosomes (pH 5.5).',
    excerpt: 'Naked mRNA degrades in seconds inside human plasma. Ionizable lipid nanoparticles solved protection and endosomal escape, and now chemists are tuning surface lipid tropism beyond hepatic uptake.',
    body: [
      'Every genetic medicine, whether mRNA vaccine, siRNA therapeutic, or CRISPR mRNA ribonucleoprotein, faces the same biophysics barrier: large, negatively charged nucleic acids cannot cross hydrophobic mammalian cell membranes unaided, and systemic RNases rapidly cleave unprotected strands.',
      'Ionizable lipids overcame the central toxicity dilemma of earlier permanently cationic lipids. Tuned to an apparent pKa near 6.4, ionizable lipids carry virtually zero net charge while circulating through neutral bloodstream serum (pH 7.4), minimizing non-specific membrane lysis and inflammatory activation.',
      'Once internalized into target cells via endocytosis, maturing endosomes pump protons inward, dropping internal pH below 5.8. The ionizable lipids protonate, acquiring positive charges that electrostatically disrupt the anionic endosomal membrane and release functional nucleic acid into the cytosol prior to lysosomal destruction.',
      'Because standard LNPs adsorb apolipoprotein E (ApoE) in serum, they naturally home to liver hepatocytes via LDL receptors. Incorporating selective organ-targeting (SORT) lipids shifts surface charge and protein corona composition, redirecting genetic payloads selectively toward pulmonary endothelium, splenic T cells, or bone marrow progenitors.'
    ],
    citations: [
      'Cullis PR, Hope MJ. "Lipid nanoparticle systems for enabling gene therapies." Molecular Therapy 25(7), 1467–1475 (2017).',
      'Cheng Q et al. "Selective organ targeting (SORT) nanoparticles for tissue-specific mRNA delivery and CRISPR–Cas gene editing." Nature Nanotechnology 15, 313–320 (2020).'
    ]
  },
  {
    id: 'art-bispecific-antibodies',
    issue: 'ISSUE 07 · IMMUNOTHERAPY',
    category: 'Medical Science',
    title: 'Bispecific Antibodies: Engineering Synthetic Immunological Synapses',
    subtitle: 'How dual-binding immunoglobulin constructs bridge cytotoxic T cells directly to tumor surface antigens independently of MHC-I presentation.',
    author: 'Mishita Maggo',
    readTime: '7 MIN READ',
    date: 'SEPTEMBER 2026',
    image: 'assets/images/science/genomics_pipette_detail.jpg',
    imageCaption: 'Precision titration of bispecific antibody dilutions across a 96-well cellular cytotoxicity assay.',
    diagram: SCIENTIFIC_DIAGRAMS.bispecificAntibody,
    diagramCaption: 'FIG. 06: Dual paratope bridging physically anchors CD3ε on T lymphocytes to malignant target antigens.',
    excerpt: 'Tumors routinely evade cytotoxic T cells by hiding peptide antigens from MHC class I presentation. Bispecific T-cell engagers bypass that escape hatch chemically.',
    body: [
      'Conventional monoclonal antibodies recognize a single molecular epitope with both identical binding arms. While effective at flagging surface proteins or blocking growth signals, single-specificity antibodies cannot recruit circulating cytotoxic T cells unless natural major histocompatibility complex (MHC) recognition remains intact.',
      'Many solid and hematologic malignancies escape immune clearance precisely by downregulating MHC class I expression. Bispecific antibodies circumvent that resistance mechanism by carrying two distinct antigen-binding fragments engineered into one molecular scaffold: one arm binds a tumor-associated surface marker such as CD19, BCMA, or DLL3, while the opposing arm binds CD3 on polyclonal T cells.',
      'Forced physical proximity triggers formation of a synthetic immunological synapse. T lymphocytes release perforin and granzyme B directly across the contact zone, eliminating antigen-positive malignant cells regardless of antigen-presentation defects.',
      'Ongoing clinical engineering concentrates on affinity tuning the CD3 arm and adding masking peptides cleaved strictly inside tumor microenvironments, widening the therapeutic window against cytokine release syndrome.'
    ],
    citations: [
      'Labrijn AF et al. "Bispecific antibodies: a mechanistic review of the pipeline." Nature Reviews Drug Discovery 18, 585–608 (2019).',
      'Goebeler ME, Bargou RC. "T cell-engaging therapies: BiTEs and beyond." Nature Reviews Clinical Oncology 17, 418–434 (2020).'
    ]
  },
  {
    id: 'art-mendelian-randomization',
    issue: 'ISSUE 08 · EPIDEMIOLOGIC METHODS',
    category: 'Health Research',
    title: 'Mendelian Randomization: Separating Biological Causality from Correlation',
    subtitle: 'Using natural genetic assortment at conception as instrumental variables to test whether a blood biomarker truly drives disease.',
    author: 'Mishita Maggo',
    readTime: '8 MIN READ',
    date: 'AUGUST 2026',
    image: 'assets/images/science/hero_biotech_lab.jpg',
    imageCaption: 'Genotyping and cohort bio-banking workflow supporting genome-wide instrumental variable analyses.',
    diagram: SCIENTIFIC_DIAGRAMS.mendelianRandomization,
    diagramCaption: 'FIG. 07: Genetic alleles inherited randomly at meiosis avoid lifestyle confounding and reverse causation bias.',
    excerpt: 'Observational nutrition and biomarker cohorts repeatedly misidentify bystanders as disease causes. Mendelian randomization exploits genetic inheritance to audit causality before running costly trials.',
    body: [
      'In classical observational epidemiology, elevated blood biomarkers often correlate tightly with heart disease, metabolic syndrome, or neurodegeneration. Yet raising HDL cholesterol pharmacologically failed repeatedly in randomized Phase III outcomes trials, proving correlation had masked complex reverse causation and lifestyle confounding.',
      'Mendelian randomization resolves this limitation by treating genetic variants robustly linked to a biomarker (such as alleles lowering LDL cholesterol or Lipoprotein(a)) as natural randomized instruments. Because alleles are assigned independently during meiosis prior to postnatal environmental exposures, carriers and non-carriers mirror two arms of a lifelong randomized trial.',
      'Applying two-sample Mendelian randomization alongside biobank multi-omics allows researchers to prioritize causal drug targets while discarding deceptive secondary markers early in target discovery.',
      'Valid inference still relies on strict statistical checks against horizontal pleiotropy to ensure a genetic variant affects disease risk strictly through the studied biological pathway rather than parallel cellular mechanisms.'
    ],
    citations: [
      'Davey Smith G, Ebrahim S. "‘Mendelian randomization’: can genetic epidemiology contribute to understanding environmental determinants of disease?" International Journal of Epidemiology 32(1), 1–22 (2003).',
      'Sanderson E et al. "Mendelian randomization." Nature Reviews Methods Primers 2, 6 (2022).'
    ]
  }
];

export const VISUAL_EXPLAINERS = [
  {
    id: 'diag-base-editing',
    figureNumber: 'FIG. 01',
    discipline: 'Emerging Healthcare Technologies',
    category: 'Mechanisms',
    title: 'Canonical Cas9 vs. Nickase Base Editing',
    subtitle: 'Comparing double-strand DNA cleavage against targeted single-nucleotide deamination.',
    origin: 'Genomic Medicine · Vector Schematic',
    svg: SCIENTIFIC_DIAGRAMS.baseEditing,
    linkedArticleId: 'art-crispr-base-editing',
    caption: 'Base editors fuse an engineered deaminase to a DNA nickase, converting C·G to T·A or A·T to G·C without severing both sugar-phosphate backbones.'
  },
  {
    id: 'diag-lnp-delivery',
    figureNumber: 'FIG. 02',
    discipline: 'Emerging Healthcare Technologies',
    category: 'Delivery Systems',
    title: 'pH-Triggered Endosomal Escape of LNPs',
    subtitle: 'How ionizable lipids shield RNA in circulation and destabilize endosomes upon acidification.',
    origin: 'Nanomedicine · Vector Schematic',
    svg: SCIENTIFIC_DIAGRAMS.lnpDelivery,
    linkedArticleId: 'art-lnp-delivery',
    caption: 'Neutral charge at serum pH 7.4 preserves circulatory half-life; protonation at pH 5.5 drives bilayer fusion and cytoplasmic release.'
  },
  {
    id: 'diag-ctdna-fragmentomics',
    figureNumber: 'FIG. 03',
    discipline: 'Medical Science',
    category: 'Diagnostics',
    title: 'Cell-Free DNA Fragment Length Shift',
    subtitle: 'Distinguishing healthy mononucleosomal cfDNA (~167 bp) from shorter tumor-derived fragments (~145 bp).',
    origin: 'Diagnostic Science · Distribution Curve',
    svg: SCIENTIFIC_DIAGRAMS.ctdnaFragmentomics,
    linkedArticleId: 'art-liquid-biopsy',
    caption: 'Altered chromatin accessibility and nuclease cleavage signatures allow early cancer detection independent of rare point mutations.'
  },
  {
    id: 'diag-synaptic-microglia',
    figureNumber: 'FIG. 04',
    discipline: 'Human Biology',
    category: 'Cellular Biology',
    title: 'Complement-Mediated Synaptic Pruning',
    subtitle: 'How C1q/C3 immune opsonization and CD47 protective checkpoints shape cortical networks.',
    origin: 'Neurobiology · Circuit Schematic',
    svg: SCIENTIFIC_DIAGRAMS.synapticMicroglia,
    linkedArticleId: 'art-neural-plasticity',
    caption: 'Microglial CR3 receptors clear under-stimulated synapses tagged with complement proteins while sparing high-activity CD47+ terminals.'
  },
  {
    id: 'diag-trial-attrition',
    figureNumber: 'FIG. 05',
    discipline: 'Health Research',
    category: 'Research Methods',
    title: 'Translational Clinical Trial Attrition Funnel',
    subtitle: 'Empirical progression probabilities from IND-enabling preclinical validation to approval.',
    origin: 'Health Research · Pipeline Data',
    svg: SCIENTIFIC_DIAGRAMS.trialAttrition,
    linkedArticleId: 'art-assay-validation',
    caption: 'Human genetic target validation doubles downstream survival through Phase II and Phase III efficacy milestones.'
  },
  {
    id: 'diag-neurovascular-plate',
    figureNumber: 'PLATE 06',
    discipline: 'Human Biology',
    category: 'Anatomy & Physiology',
    title: 'Neuro-Vascular & Alveolar Capillary Interface',
    subtitle: 'Anatomical cross-section of cervical autonomic pathways and pulmonary gas-exchange alveoli.',
    origin: 'Systems Physiology · Medical Plate',
    image: 'assets/images/science/medical_illustration_anatomy.jpg',
    linkedArticleId: 'art-cardiopulmonary-axis',
    caption: 'Vagal sensory afferents and endothelial mechanosensors synchronize alveolar ventilation with pulmonary capillary perfusion.'
  },
  {
    id: 'diag-bispecific-antibody',
    figureNumber: 'FIG. 06',
    discipline: 'Medical Science',
    category: 'Immunotherapy',
    title: 'Bispecific T-Cell Synaptic Bridging',
    subtitle: 'Engineering dual-paratope constructs connecting CD3ε T cells with tumor surface markers.',
    origin: 'Molecular Medicine · Construct Schematic',
    svg: SCIENTIFIC_DIAGRAMS.bispecificAntibody,
    linkedArticleId: 'art-bispecific-antibodies',
    caption: 'Bispecific constructs enforce effector synapse assembly independently of MHC-I presentation.'
  },
  {
    id: 'diag-mendelian-randomization',
    figureNumber: 'FIG. 07',
    discipline: 'Health Research',
    category: 'Causal Methods',
    title: 'Mendelian Randomization Causal Model',
    subtitle: 'Auditing biomarker causality via natural allele randomization at conception.',
    origin: 'Genetic Epidemiology · Causal Graph',
    svg: SCIENTIFIC_DIAGRAMS.mendelianRandomization,
    linkedArticleId: 'art-mendelian-randomization',
    caption: 'Random inheritance avoids reverse causation and social-behavioral confounding common in cohort correlations.'
  }
];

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
