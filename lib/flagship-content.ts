// Flagship candidate content. Every fact here comes from the existing site
// content (lib/content.ts, lib/scene-config.ts) or from the owner's brief.
// Do not add achievements, metrics or history that are not sourced.

export const sheets = [
  { id: 'arrival', code: 'A-01', name: 'Intro' },
  { id: 'translation', code: 'A-02', name: 'What I do' },
  { id: 'evidence', code: 'A-03', name: 'Proof' },
  { id: 'section', code: 'A-04', name: 'Organizations' },
  { id: 'architect', code: 'A-05', name: 'About' },
  { id: 'entry', code: 'A-06', name: 'Work with me' },
] as const

export type SheetId = (typeof sheets)[number]['id']

export const arrival = {
  name: 'Gary L. Mariner II',
  role: 'Founder and lead systems architect, Mariner Nexus.',
  lead: 'Between vision and execution',
  rest: 'is where transformation either lives or collapses.',
}

export const translation = {
  kicker: 'What I do',
  title: 'I turn executive intent into systems people actually use.',
  body: 'Leaders bring me in when the vision is clear but the operation can’t carry it: disconnected tools, manual handoffs, new systems nobody adopts. I map how the work really runs, design the system, and stay until people use it.',
  pairs: [
    { from: 'Executive intent', to: 'Operational execution' },
    { from: 'Complexity', to: 'Shared clarity' },
    { from: 'New technology', to: 'Human adoption' },
    { from: 'Vision', to: 'System architecture' },
  ],
}

export const evidence = {
  case: 'Digital Harmony',
  role: 'My role: three years at Digital Harmony (2019 to 2022), from Customer Service Manager to Director of Customer Service, leading a global support team across the USA, France and Pakistan.',
  hook: 'A customer operation rebuilt around clear workflows, automation and measurable growth.',
  problem:
    'Growth was constrained by disconnected support workflows, manual handoffs and customer experience friction.',
  nodes: [
    {
      id: 'channels',
      name: 'Every channel',
      detail: 'Multi-channel support: customers reach the operation where they already are.',
    },
    {
      id: 'assistant',
      name: 'Self-service',
      detail: 'Automation and self-service tools resolve the requests that do not need a person.',
    },
    {
      id: 'routing',
      name: 'Workflow routing',
      detail: 'Each remaining request is routed to the path that can resolve it, without manual handoffs.',
    },
    {
      id: 'people',
      name: 'People',
      detail: 'Live agents spend their time on the conversations that need judgment.',
    },
    {
      id: 'analytics',
      name: 'Analytics',
      detail: 'Measurement closes the loop, so the operation can see what to change next.',
    },
  ],
  outcomes: [
    { from: '500', to: '4,000', unit: 'customers', note: 'Customer base, 8x' },
    { from: '$75K', to: '$130K', unit: 'per month', note: 'Monthly revenue' },
    { from: '', to: '70%', unit: 'less', note: 'Dependence on live agents' },
    { from: '', to: '90%', unit: 'higher', note: 'Customer satisfaction' },
  ],
  closing: 'Revenue grew without proportional headcount. The leverage was in the system.',
  secondary: {
    case: 'Radco',
    label: 'Operational restructuring',
    occupancy: { from: 80, to: 93 },
    backlog: 94,
  },
}

export const floors = [
  {
    id: 'nexus',
    level: '04',
    name: 'Mariner Nexus',
    role: 'Founder, CEO and lead systems architect',
    body: 'Systems architecture, automation, business intelligence platforms, executive dashboards and advanced web experiences.',
    relation: 'Ideas into functioning infrastructure',
    href: 'https://www.marinernexus.com/',
    linkName: 'Mariner Nexus',
  },
  {
    id: 'operations',
    level: '03',
    name: 'Austell Plaza, Inc. \u00b7 Vest Loans ATL',
    role: 'Operations manager and ownership representative \u00b7 Director of technology and strategic operations',
    body: 'A commercial real estate ownership platform built around an established shopping center on Austell Road, and the daily work of asset management, partnerships and operations.',
    relation: 'Vision into execution',
    href: 'https://www.austellplazainc.com/',
    linkName: 'Austell Plaza, Inc.',
  },
  {
    id: 'undugu',
    level: '02',
    name: 'Undugu Foundation',
    role: 'An independent organization',
    body: 'Brotherhood, personal development, leadership, meaningful dialogue and collective growth.',
    relation: 'Leadership as service',
    href: 'https://www.undugu.org/',
    linkName: 'Undugu Foundation',
  },
  {
    id: 'mans-bible',
    level: '01',
    name: 'The Man’s Bible',
    role: 'Founder and original concept creator',
    body: 'An original concept and initiative.',
    relation: 'Individual ambition, collective impact',
    href: null,
    linkName: null,
  },
] as const

export const foundation = 'Technology should serve people.'

export const architect = {
  title: 'The gap between the people who make decisions and the people on the ground is almost always a gap between systems. My work is closing it.',
  body: 'I look for the work people quietly take on to keep a promise, and the parts a system could carry for them.',
}

export const entry = {
  title: 'Begin a conversation.',
  body: 'It starts with a free call to understand what’s needed. If there’s a fit, a paid assessment maps how the work runs today and what to build first.',
  routes: [
    { label: 'Book a free first call', href: '/contact', note: 'Start with the problem, not the tool.' },
    { label: 'Mariner Nexus', href: 'https://www.marinernexus.com/', note: 'Systems architecture and digital infrastructure.' },
    { label: 'Undugu Foundation', href: 'https://www.undugu.org/', note: 'Brotherhood, leadership and dialogue.' },
  ],
}
