// All site copy lives here so it can be edited without touching layout code.

export const EMAIL = 'arxenaiservices@gmail.com'

export const SOCIAL = {
  instagram: { label: 'Instagram', handle: '@arxenai', href: 'https://www.instagram.com/arxenai' },
  linkedin: { label: 'LinkedIn', handle: 'Rifat Kai • ARXEN AI', href: 'https://www.linkedin.com/in/rifat-kai-50a211390' },
}

// Client payments (the /pay page). The checkout link must point at a Polar
// product priced as "Pay what you want", so the client can choose the amount.
export const PAY = {
  checkoutUrl: 'https://buy.polar.sh/polar_cl_MJ8qsc4Sn3S15NkFuvwWcZdMFW33b9ACmH8NZ4JPb9i',
  currency: 'USD', // must match the currency of the Polar product
  symbol: '$',
  min: 1,
  max: 100000,
}

// Pages shown in the navigation, in order.
export const navLinks = [
  { href: '/services', label: 'Services' },
  { href: '/approach', label: 'Approach' },
  { href: '/intelligence', label: 'Intelligence' },
  { href: '/about', label: 'About' },
  { href: '/pay', label: 'Pay' },
]

// Browser tab titles per page.
export const titles = {
  '/': 'ARXEN — AI Systems',
  '/services': 'Services — ARXEN',
  '/approach': 'Approach — ARXEN',
  '/intelligence': 'Intelligence — ARXEN',
  '/about': 'About — ARXEN',
  '/contact': 'Contact — ARXEN',
  '/pay': 'Pay — ARXEN',
}

// The three core services. `short` is the name used in the footer and the contact form.
export const services = [
  {
    no: '01',
    key: 'build',
    title: ['AI Website and', 'App Development'],
    short: 'AI Website and App Development',
    copy: 'We architect and build bespoke, high-performance web and mobile applications with native artificial intelligence capabilities engineered into the foundation.',
    features: [
      'Custom AI web applications & SaaS platforms',
      'Modern, high-conversion responsive UX/UI',
      'Scalable full-stack Next.js & React architectures',
      'Seamless LLM & multimodal API integrations',
    ],
    tags: ['Web & Mobile', 'Next.js / React', 'AI-Native UI', 'Full-Stack'],
  },
  {
    no: '02',
    key: 'automation',
    title: ['AI Automation', 'Workflows'],
    short: 'AI Automation (n8n, Make.com, Zapier)',
    copy: 'We eliminate manual operational drag by building custom automated pipelines using n8n, Make.com, and Zapier to connect tools, sync data, and run operations on autopilot.',
    features: [
      'Enterprise workflow orchestration via n8n & Make.com',
      'Zapier multi-step logic & custom webhooks',
      'Cross-platform CRM, ERP, and database sync',
      'Self-healing, zero-touch operational pipelines',
    ],
    tags: ['n8n', 'Make.com', 'Zapier', 'Pipelines', 'Zero-Touch'],
  },
  {
    no: '03',
    key: 'agents',
    title: ['AI Agents and', 'Chatbots'],
    short: 'AI Agents and Chatbots',
    copy: 'Autonomous multi-agent ecosystems and intelligent conversational chatbots trained on your proprietary data to handle customer inquiries, execute tasks, and operate 24/7.',
    features: [
      '24/7 intelligent customer care & lead generation',
      'Autonomous multi-agent execution & task handoff',
      'RAG systems grounded in your enterprise knowledge',
      'Tool-calling agents with API & database execution',
    ],
    tags: ['Autonomous Agents', '24/7 Chatbots', 'RAG Knowledge', 'Tool Calling'],
  },
]

// Engagement steps on the Approach page. Edit freely to match how you really work.
export const process = [
  { no: '01', title: 'Map', copy: 'We trace how decisions and data actually move through your operation.' },
  { no: '02', title: 'Design', copy: 'We architect the system around the points of real leverage.' },
  { no: '03', title: 'Deploy', copy: 'We ship into production, wired into the tools your team already uses.' },
  { no: '04', title: 'Evolve', copy: 'We measure, tune, and extend the system as it learns.' },
]

export const points = [
  { no: '01', title: 'Native, not bolted on', copy: 'Intelligence designed into the architecture, not layered over the legacy.' },
  { no: '02', title: 'Specific, not generic', copy: 'Purpose-built systems tuned to your world, your workflows, and your decisions.' },
  { no: '03', title: 'Human, by design', copy: 'The best systems amplify human judgment. They do not replace the people who have it.' },
]

// About page.
export const facts = [
  { label: 'Established', value: '2024' },
  { label: 'Focus', value: 'AI systems' },
  { label: 'Core services', value: '03' },
  { label: 'Engagement', value: '04 steps' },
]

export const beliefs = [
  'AI is not a feature. It is a new operating layer.',
  'The most powerful technology disappears into the work.',
  'The best systems amplify human judgment. They do not replace the people who have it.',
]

// Contact page. Edit to match what a new client can really expect.
export const nextSteps = [
  { no: '01', title: 'You write to us', copy: 'Tell us about the operation, the goal, and what is in the way.' },
  { no: '02', title: 'We talk it through', copy: 'A conversation about where intelligence would change the outcome.' },
  { no: '03', title: 'We scope it', copy: 'You get a clear plan: what we build, in what order, and what it takes.' },
]

export const ticker = [
  'AI websites and apps',
  'Automation with n8n, Make.com and Zapier',
  'AI agents and chatbots',
  'Infrastructure for intelligence',
  'Native, not bolted on',
  'Human, by design',
]
