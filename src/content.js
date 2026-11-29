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

export const navLinks = [
  { id: 'systems', label: 'Systems' },
  { id: 'approach', label: 'Approach' },
  { id: 'intelligence', label: 'Intelligence' },
  { id: 'about', label: 'About' },
]

export const systems = [
  {
    no: '01',
    key: 'cognitive',
    title: ['Cognitive', 'Architecture'],
    copy: 'Systems that understand context, learn continuously, and make sense of what others miss.',
  },
  {
    no: '02',
    key: 'autonomous',
    title: ['Autonomous', 'Operations'],
    copy: 'Intelligent workflows that move at machine speed while staying aligned with human intent.',
  },
  {
    no: '03',
    key: 'signal',
    title: ['Signal', 'Intelligence'],
    copy: 'From noise to next move. Find the patterns that shape markets, behavior, and momentum.',
  },
]

// Engagement steps shown under "Our approach". Edit freely to match how you really work.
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

export const ticker = [
  'Cognitive architecture',
  'Autonomous operations',
  'Signal intelligence',
  'Infrastructure for intelligence',
  'Native, not bolted on',
  'Human, by design',
]
