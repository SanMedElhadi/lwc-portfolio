// ============================================================
// SINGLE SOURCE OF TRUTH FOR PORTFOLIO CONTENT
// Edit the objects/arrays below — every component renders from
// this file. Replace the [PLACEHOLDER] strings with your real
// details. No need to touch the component markup.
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
  avatar: '/resources/assets/images/avatar2.jpg',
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

// --- Work experience -----------------------------------------
// Each entry: company, role, location, period, optional summary,
// bullets[], tags[], and optional stats[] (label/value cards).
export const EXPERIENCE = [
  {
    id: 'exp-1',
    company: 'Levio',
    role: 'Salesforce Consultant & Developer',
    location: 'Remote , [Quebec, Canada]',
    period: '2024 - Present',
    summary:
      'End-to-end delivery of Salesforce features: discovery, build, testing and adoption.',
    bullets: [
      'Built Lightning Web Components for internal sales tooling.',
      'Designed Apex services and integrations with external REST APIs.',
      'Implemented SLDS-based UIs consistent with the design system.'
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
    location: 'Remote , [Quebec, Canada]',
    period: '2022 - 2024',
    summary: 'Maintained and extended an existing Salesforce org.',
    bullets: [
      'Maintained Aura and LWC components.',
      'Wrote Jest tests for front-end components.'
    ],
    tags: ['Aura', 'LWC', 'Jest'],
    stats: []
  }
];

// --- Projects ------------------------------------------------
// Each: title, badge (short status label), summary, tags[],
// optional href + hrefLabel, optional stars/forks.
export const PROJECTS = [
  {
    id: 'proj-1',
    title: 'This Portfolio',
    badge: 'Live',
    summary:
      'Interactive CV built with LWC OSS + SLDS and hosted as a static site on Vercel — Lightning Web Components running entirely outside a Salesforce org.',
    tags: ['LWC OSS', 'SLDS', 'JavaScript', 'Vercel'],
    href: 'https://github.com/your-username/lwc-portfolio',
    hrefLabel: 'View code'
  },
  {
    id: 'proj-2',
    title: '[Project Two]',
    badge: 'Case study',
    summary: '[Short description of what it does and the impact it had.]',
    tags: ['Apex', 'LWC', 'REST'],
    href: '',
    hrefLabel: 'View code'
  }
];

// --- Skills --------------------------------------------------
export const LANGUAGES = [
  { key: 'Arabic', value: 'Native', color: 'slds-item_detail slds-truncate slds-text-color_success', proof :'' },
  { key: 'English', value: 'Professional proficiency', color: 'slds-item_detail slds-truncate slds-text-color_weak', proof : 'https://cert.efset.org/fxXfbx' },
  { key: 'French', value: 'Professional proficiency', color: 'slds-item_detail slds-truncate slds-text-color_weak', proof :'' }
];

export const SKILLS = [
  { group: 'Salesforce', items: ['LWC', 'Aura', 'Apex', 'SOQL', 'SLDS', 'Flows'] },
  { group: 'Web', items: ['JavaScript', 'HTML', 'CSS', 'Jest', 'Git'] },
  { group: 'Platform', items: ['Sales Cloud', 'Service Cloud', 'Experience Cloud'] },
  { group: 'DevOps', items: ['GitHub', 'Vercel', 'Salesforce DX', 'Gearset'] },
  { group: 'Data', items: ['Data Loader', 'Data Import Wizard', 'External Data Sources'] },
  { group: 'Soft Skills', items: ['Communication', 'Problem Solving', 'Teamwork'] }
];

// --- Certifications ------------------------------------------
export const CERTIFICATIONS = [
  { name: 'Salesforce Certified Agentforce Specialist', issuer: 'Salesforce', date: '2025', href: 'https://www.credly.com/badges/55fc193c-bac4-4434-84fe-079610040348/linked_in_profile', hrefLabel: 'View Badge' },
  { name: 'Salesforce Certified Platform Developer I', issuer: 'Salesforce', date: '2026', href: 'https://www.credly.com/badges/55fc193c-bac4-4434-84fe-079610040348/linked_in_profile', hrefLabel: 'View Badge' },
  { name: 'Salesforce Certified Administrator', issuer: 'Salesforce', date: '2022', href: 'https://www.credly.com/badges/55fc193c-bac4-4434-84fe-079610040348/linked_in_profile', hrefLabel: 'View Badge' },
  { name: 'Salesforce Certified JavaScript Developer', issuer: 'Salesforce', date: '2023', href: 'https://www.credly.com/badges/55fc193c-bac4-4434-84fe-079610040348/linked_in_profile', hrefLabel: 'View Badge' },
  { name: 'Process Automation Accredited Professional', issuer: 'Salesforce', date: '2022', href: 'https://www.credly.com/badges/55fc193c-bac4-4434-84fe-079610040348/linked_in_profile', hrefLabel: 'View Badge' }
];

// --- Education -----------------------------------------------
export const EDUCATION = [
  {
    name : 'AWS AI Practitioner Challenge',
    issuer : 'Udacity',
    date : 'May 2025',
    detail : 'The AWS AI Practitioner Challenge is a comprehensive program designed to equip individuals with the skills and knowledge needed to excel in the field of artificial intelligence (AI) using Amazon Web Services (AWS). This challenge provides hands-on experience with AWS AI services, including machine learning, natural language processing, and computer vision. Participants will learn how to build, train, and deploy AI models on the AWS platform, gaining practical skills that can be applied in real-world scenarios.'
  },
  {
    name : 'ALX-T Cloud Developer',
    issuer : 'ALX-T Africa',
    date : 'Oct 2022',
    detail : 'ALX-T Africa is a leading tech education provider, offering comprehensive training programs in software development, data science, and cloud computing. The ALX-T Cloud Developer program equips students with the skills and knowledge needed to excel in cloud development, covering topics such as cloud architecture, serverless computing, and cloud security.'
  },
  {
    name: 'Master\'s Degree, Computer Science',
    issuer: 'ESI',
    date: 'Sep 2015 - Oct 2021',
    detail: 'Ecole Superieure d\'Informatique, Algiers'
  },
  {
    name: 'Engineer\'s Degree, Computer Science',
    issuer: 'ESI',
    date: 'Sep 2015 - Oct 2021',
    detail: 'Ecole Superieure d\'Informatique, Algiers'
  }
];

// --- Contact -------------------------------------------------
export const CONTACT = {
  blurb:
    'I build Salesforce solutions with LWC, Apex and a strong eye for design-system consistency. If you have an interesting problem — let us talk.',
  links: [
    { label: 'Email', href: 'mailto:sanmedelhadi369@gmail.com', variant: 'brand' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/your-username', variant: 'neutral' },
    { label: 'GitHub', href: 'https://github.com/your-username', variant: 'neutral' }
  ]
};
