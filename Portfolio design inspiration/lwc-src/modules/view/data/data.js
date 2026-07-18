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
      'End-to-end delivery of Salesforce features: discovery, build, testing and adoption for enterprise clients.',
    bullets: [
      'Built Lightning Web Components for internal sales tooling used across multiple business units.',
      'Designed Apex services and integrations with external REST APIs, bulkified and fully tested.',
      'Implemented SLDS-based UIs consistent with the design system, from mockup to production.'
    ],
    tags: ['LWC', 'Apex', 'SLDS', 'REST'],
    stats: [
      { value: '10+', label: 'Projects shipped' },
      { value: '10+', label: 'LWCs shipped' },
      { value: '90%+', label: 'Apex test coverage' }
    ]
  },
  {
    id: 'exp-2',
    company: 'Soljit',
    role: 'Junior Salesforce Developer',
    location: 'Remote · Quebec, Canada',
    period: '2022 — 2024',
    summary: 'Maintained and extended an established Salesforce org across Aura and LWC surfaces.',
    bullets: [
      'Maintained and modernized Aura and LWC components in a live production org.',
      'Wrote Jest tests for front-end components to lock in reliability before release.'
    ],
    tags: ['Aura', 'LWC', 'Jest'],
    stats: []
  }
];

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
    { label: 'LinkedIn', href: 'https://linkedin.com/in/mohammed-elhadi', variant: 'neutral' },
    { label: 'GitHub', href: 'https://github.com/mohammed-elhadi', variant: 'neutral' }
  ]
};
