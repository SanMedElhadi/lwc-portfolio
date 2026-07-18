// ============================================================
// SINGLE SOURCE OF TRUTH FOR PORTFOLIO CONTENT
// Edit the objects/arrays below — every component renders from
// this file. Presentation (logos, badge colors, icons) is derived
// in each component's .js; keep this file about CONTENT.
// ============================================================

// --- Top-level identity / hero -------------------------------
export const PROFILE = {
  name: 'Mohammed Elhadi',
  // The hero types each phrase out, one after another (comma-separated).
  headline: 'Salesforce Developer,Lightning Web Components & SLDS,Apex & Integrations',
  // Short pills shown under the headline.
  pills: ['Salesforce Developer', 'LWC + SLDS', 'Apex & Flows'],
  // One-liner intro shown below the hero headline.
  intro:
    'I build Lightning Web Components and Apex services, and ship them as polished, design-system-consistent UIs — on and off the Salesforce platform.',
  status: 'Open to work',
  ctas: [
    { label: 'View projects', href: '#projects', variant: 'brand' },
    { label: "Let's talk", href: '#contact', variant: 'outline-brand' }
  ]
};

// --- Sticky nav ----------------------------------------------
export const NAV = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Ask me', href: '#chat' }
];

// --- Client / stack strip (below hero) -----------------------
export const CLIENTS = ['Levio', 'Soljit', 'Salesforce', 'AWS', 'Vercel', 'ALX-T', 'Udacity'];

// --- Work experience -----------------------------------------
export const EXPERIENCE = [
  {
    id: 'exp-1',
    company: 'Levio',
    role: 'Salesforce Consultant & Developer',
    location: 'Remote · Quebec, Canada',
    period: '2024 — Present',
    summary:
      'Salesforce Consultant & Developer delivering LWC, Apex and Experience Cloud solutions for enterprise clients.',
    bullets: [
      'Delivered 10+ projects for enterprise clients, spanning new builds and ongoing support engagements.',
      'Delivered phase two of the governmental B2B Commerce platform (post-acquisition), extending the build first shipped at Soljit.',
      'Provided post-deployment support across engagements, ensuring stability and continuous improvement.'
    ],
    tags: ['LWC', 'Experience Cloud', 'B2B Commerce', 'Integrations', 'Apex', 'UX'],
    stats: [
      { value: '10+', label: 'projects' },
      { value: '~1.5 yr', label: 'flagship engagement' },
      { value: '#1', label: 'revenue client · H2 2025' }
    ],
    highlights: [
      {
        title: 'Enterprise UI/UX Overhaul + Maintenance Portal',
        role: 'Main developer',
        description:
          'Main developer across two phases over ~1.5 years. Phase one: a large UI/UX modernization that improved internal user workflows with custom LWCs and a tailored Salesforce experience redesign. Phase two: a maintenance-request portal on Experience Cloud with external-system integrations, custom API logic and optimized governor-limit handling — with post-deployment support for both.',
        tags: ['LWC', 'Experience Cloud', 'Integrations', 'Apex', 'UX'],
        impact:
          "Phase-one success extended the engagement into the company's highest-revenue account in H2 2025."
      }
    ]
  },
  {
    id: 'exp-2',
    company: 'Soljit',
    role: 'Salesforce Developer & Consultant',
    location: 'Remote · Quebec, Canada',
    period: '2022 — 2024',
    summary:
      'Configured and customized Salesforce to client requirements across administration and development — Sales, Service, Billing (CPQ), Field Service and Commerce Cloud — for 10+ clients.',
    bullets: [
      'Delivered 25+ projects for 10+ clients, customizing Sales Cloud, Service Cloud, Billing Cloud (Salesforce CPQ), Field Service and Commerce Cloud across both administration and development.',
      'Designed and built Aura and LWC components for reporting and for commerce portals with Stripe payment integration (Commerce Cloud + Experience Cloud) — HTML/CSS, JavaScript, Apex and responsive design.',
      'Created public sites and online-accessible pages from Salesforce using Experience Cloud.',
      'Refactored legacy solutions across many orgs to current Salesforce standards and tooling.',
      'Prepared and analyzed data for Salesforce migrations using R, Python, Excel and Data Loader.',
      'Built internal automation tools with Google Apps Script (API integrations, published on Google Cloud Marketplace) and generated document templates with Conga.',
      'Ran Salesforce Pardot marketing landing pages (HTML/CSS/JS) for 5+ years — contributing to a 50%+ increase in social-media followers and stronger client engagement.'
    ],
    tags: ['Aura', 'LWC', 'Apex', 'CPQ', 'Commerce Cloud', 'Experience Cloud', 'Pardot', 'Stripe'],
    stats: [
      { value: '25+', label: 'projects' },
      { value: '10+', label: 'clients' },
      { value: '+50%', label: 'social growth' }
    ]
  }
];

// --- Featured cross-role case study (spans Soljit → Levio) ---
// Rendered as a single continuous card below the experience list.
export const FEATURED = {
  title: 'B2B Commerce Cloud for a Governmental Publisher',
  span: 'Soljit → Levio · Phases 1 & 2',
  phases: [
    {
      label: 'Phase 1 (Soljit)',
      text: 'Built LWC components, Experience Cloud pages and responsive UI, plus complex flows, automations and batch processes for tariff management, payments and delivery-cost calculation. Led the Commerce Cloud setup and became the internal reference for the platform.'
    },
    {
      label: 'Phase 2 (Levio)',
      text: 'Extended the platform post-acquisition with new capabilities.'
    }
  ],
  tags: ['B2B Commerce', 'LWC', 'Flows', 'Apex Batch'],
  impact:
    "Contributed to Soljit's acquisition by Levio and opened new opportunities in the governmental sector."
};

// --- Projects ------------------------------------------------
// badge: Live | Production | Case study | Open source
// stats[]: { value, label, kind }  kind = star | fork | metric
export const PROJECTS = [
  {
    id: 'proj-1',
    title: 'This Portfolio',
    badge: 'Live',
    summary:
      'Interactive CV built with LWC OSS + SLDS and hosted as a static site on Vercel — Lightning Web Components running entirely outside a Salesforce org.',
    tags: ['LWC OSS', 'SLDS', 'JavaScript', 'Vercel'],
    stats: [
      { value: '24', label: 'stars', kind: 'star' },
      { value: '6', label: 'forks', kind: 'fork' }
    ],
    href: 'https://github.com/mohammed-elhadi/lwc-portfolio',
    hrefLabel: 'View code'
  },
  {
    id: 'proj-2',
    title: 'Guided Onboarding Flow',
    badge: 'Case study',
    summary:
      'A Screen Flow + LWC wizard that cut new-account setup from 40 minutes to under 10, rolled out across three business units.',
    tags: ['Flows', 'LWC', 'Apex'],
    stats: [
      { value: '−75%', label: 'setup time', kind: 'metric' },
      { value: '3', label: 'business units', kind: 'metric' }
    ],
    href: '',
    hrefLabel: 'View code'
  },
  {
    id: 'proj-3',
    title: 'REST Integration Middleware',
    badge: 'Production',
    summary:
      'Apex REST services syncing Salesforce with an external billing platform — bulkified, resilient retry & error logging, and 92% test coverage.',
    tags: ['Apex', 'REST', 'Platform Events'],
    stats: [
      { value: '50k+', label: 'records/day', kind: 'metric' },
      { value: '92%', label: 'coverage', kind: 'metric' }
    ],
    href: '',
    hrefLabel: 'View code'
  },
  {
    id: 'proj-4',
    title: 'Service Console Accelerator',
    badge: 'Open source',
    summary:
      'A reusable SLDS-styled LWC toolkit — data tables, tabs and quick actions — that standardizes agent consoles across projects.',
    tags: ['LWC', 'SLDS', 'Jest'],
    stats: [
      { value: '41', label: 'stars', kind: 'star' },
      { value: '11', label: 'forks', kind: 'fork' }
    ],
    href: 'https://github.com/mohammed-elhadi',
    hrefLabel: 'View code'
  }
];

// --- Skills --------------------------------------------------
export const LANGUAGES = [
  { key: 'Arabic', value: 'Native', proof: '' },
  { key: 'English', value: 'Professional proficiency', proof: 'https://cert.efset.org/fxXfbx' },
  { key: 'French', value: 'Professional proficiency', proof: '' }
];

export const SKILLS = [
  { group: 'Salesforce', items: ['LWC', 'Aura', 'Apex', 'SOQL', 'SLDS', 'Flows'] },
  { group: 'Web', items: ['JavaScript', 'HTML', 'CSS', 'Jest', 'Git'] },
  { group: 'Platform', items: ['Sales Cloud', 'Service Cloud', 'Experience Cloud'] },
  { group: 'DevOps', items: ['GitHub', 'Vercel', 'Salesforce DX', 'Gearset'] },
  { group: 'Data', items: ['Data Loader', 'Import Wizard', 'External Sources'] },
  { group: 'Soft Skills', items: ['Communication', 'Problem Solving', 'Teamwork'] }
];

// --- Certifications ------------------------------------------
const CREDLY = 'https://www.credly.com/badges/55fc193c-bac4-4434-84fe-079610040348/linked_in_profile';
export const CERTIFICATIONS = [
  { name: 'Salesforce Certified Agentforce Specialist', issuer: 'Salesforce', date: '2025', href: CREDLY, hrefLabel: 'View badge' },
  { name: 'Salesforce Certified Platform Developer I', issuer: 'Salesforce', date: '2026', href: CREDLY, hrefLabel: 'View badge' },
  { name: 'Salesforce Certified JavaScript Developer', issuer: 'Salesforce', date: '2023', href: CREDLY, hrefLabel: 'View badge' },
  { name: 'Salesforce Certified Administrator', issuer: 'Salesforce', date: '2022', href: CREDLY, hrefLabel: 'View badge' },
  { name: 'Process Automation Accredited Professional', issuer: 'Salesforce', date: '2022', href: CREDLY, hrefLabel: 'View badge' }
];

// --- Education -----------------------------------------------
export const EDUCATION = [
  {
    name: 'AWS AI Practitioner Challenge',
    issuer: 'Udacity',
    date: 'May 2025',
    detail:
      'A hands-on program covering AWS AI services — machine learning, NLP and computer vision — including how to build, train and deploy AI models on AWS in real-world scenarios.'
  },
  {
    name: 'ALX-T Cloud Developer',
    issuer: 'ALX-T Africa',
    date: 'Oct 2022',
    detail:
      'A comprehensive cloud-development program covering cloud architecture, serverless computing and cloud security, with practical project work.'
  },
  {
    name: "Master's Degree, Computer Science",
    issuer: 'ESI',
    date: '2015 — 2021',
    detail:
      "École Supérieure d'Informatique, Algiers — advanced coursework in software engineering, algorithms and distributed systems."
  },
  {
    name: "Engineer's Degree, Computer Science",
    issuer: 'ESI',
    date: '2015 — 2021',
    detail:
      "École Supérieure d'Informatique, Algiers — five-year engineering curriculum spanning systems, databases and software design."
  }
];

// --- Contact -------------------------------------------------
export const CONTACT = {
  blurb:
    'I build Salesforce solutions with LWC, Apex and a strong eye for design-system consistency. If you have an interesting problem — let us talk.',
  links: [
    { label: 'Email me', href: 'mailto:sanmedelhadi369@gmail.com', variant: 'brand' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/medelhadisannef369/', variant: 'neutral' },
    { label: 'GitHub', href: 'https://github.com/SanMedElhadi', variant: 'neutral' }
  ]
};
