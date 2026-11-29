// All site copy lives here so it can be edited without touching layout code.

export const EMAIL = 'hello@arxen.ai'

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
  { href: '/systems', label: 'Systems' },
  { href: '/approach', label: 'Approach' },
  { href: '/intelligence', label: 'Intelligence' },
  { href: '/about', label: 'About' },
  { href: '/pay', label: 'Pay' },
]

// Browser tab titles per page.
export const titles = {
  '/': 'ARXEN — AI Systems',
  '/systems': 'Systems — ARXEN',
  '/approach': 'Approach — ARXEN',
  '/intelligence': 'Intelligence — ARXEN',
  '/about': 'About — ARXEN',
  '/contact': 'Contact — ARXEN',
  '/pay': 'Pay — ARXEN',
}

// `covers` is shown on the Systems page. Edit it to match what you really deliver.
export const systems = [
  {
    no: '01',
    key: 'cognitive',
    title: ['Cognitive', 'Architecture'],
    copy: 'Systems that understand context, learn continuously, and make sense of what others miss.',
    covers: ['Knowledge and retrieval layers built on your own data', 'Reasoning models tuned to your decisions', 'Memory that compounds with every interaction'],
  },
  {
    no: '02',
    key: 'autonomous',
    title: ['Autonomous', 'Operations'],
    copy: 'Intelligent workflows that move at machine speed while staying aligned with human intent.',
    covers: ['Agent workflows across the tools you already run', 'Human checkpoints wherever judgment matters', 'Monitoring and guardrails from day one'],
  },
  {
    no: '03',
    key: 'signal',
    title: ['Signal', 'Intelligence'],
    copy: 'From noise to next move. Find the patterns that shape markets, behavior, and momentum.',
    covers: ['Continuous monitoring of the sources that matter', 'Pattern and anomaly detection', 'Briefings your team can act on'],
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
  { no: '02', title: 'Specific, not generic', copy: 'Purpose-built systems tuned to your world, your data, and your decisions.' },
  { no: '03', title: 'Human, by design', copy: 'The best systems amplify judgment. They do not replace the people who have it.' },
]

// About page.
export const facts = [
  { label: 'Established', value: '2024' },
  { label: 'Focus', value: 'AI systems' },
  { label: 'Systems', value: '03' },
  { label: 'Engagement', value: '04 steps' },
]

export const beliefs = [
  'AI is not a feature. It is a new operating layer.',
  'The most powerful technology disappears into the work.',
  'The best systems amplify judgment. They do not replace the people who have it.',
]

// Contact page. Edit to match what a new client can really expect.
export const nextSteps = [
  { no: '01', title: 'You write to us', copy: 'Tell us about the operation, the goal, and what is in the way.' },
  { no: '02', title: 'We talk it through', copy: 'A conversation about where intelligence would change the outcome.' },
  { no: '03', title: 'We scope it', copy: 'You get a clear plan: what we build, in what order, and what it takes.' },
]

export const ticker = [
  'Cognitive architecture',
  'Autonomous operations',
  'Signal intelligence',
  'Infrastructure for intelligence',
  'Native, not bolted on',
  'Human, by design',
]
