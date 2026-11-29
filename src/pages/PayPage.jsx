import React, { useEffect, useState } from 'react'
import { ArrowLeft, Lock } from 'lucide-react'
import { EMAIL, PAY } from '../content'
import { useIntro } from '../hooks'
import { Link } from '../router'
import { Eyebrow, Logo, Reveal, SwapArrow } from '../components/ui'

// Keep digits and a single decimal point, at most two decimals.
function cleanAmount(raw) {
  const text = String(raw).replace(/[^\d.]/g, '')
  const [whole, ...rest] = text.split('.')
  const trimmed = whole.replace(/^0+(?=\d)/, '').slice(0, 7)
  return rest.length ? `${trimmed || '0'}.${rest.join('').slice(0, 2)}` : trimmed
}

const money = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: PAY.currency }).format(value)

const steps = [
  { no: '01', title: 'Enter the amount', copy: 'Use the figure we agreed with you or the total on your invoice.' },
  { no: '02', title: 'Pay securely', copy: 'You finish the payment on our checkout, hosted by Polar.' },
  { no: '03', title: 'Get your receipt', copy: 'A receipt is emailed to you as soon as the payment clears.' },
]

export default function PayPage({ ready: fontsReady }) {
  const ready = useIntro(fontsReady)
  // A link like /pay?amount=250&ref=INV-104 arrives with the form already filled in.
  const query = new URLSearchParams(window.location.search)
  const [amount, setAmount] = useState(() => cleanAmount(query.get('amount') ?? ''))
  const [reference, setReference] = useState(() => (query.get('ref') ?? '').slice(0, 60))
  const [touched, setTouched] = useState(false)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    // Coming back from the checkout with the browser's back button restores the page; re-enable the button.
    const reset = () => setLeaving(false)
    window.addEventListener('pageshow', reset)
    return () => window.removeEventListener('pageshow', reset)
  }, [])

  const value = Number(amount)
  const empty = amount === '' || !Number.isFinite(value) || value === 0
  let error = ''
  if (empty) error = 'Enter the amount you want to pay.'
  else if (value < PAY.min) error = `The minimum payment is ${money(PAY.min)}.`
  else if (value > PAY.max) error = `For payments above ${money(PAY.max)}, email ${EMAIL}.`

  const submit = (event) => {
    event.preventDefault()
    setTouched(true)
    if (error) return
    const url = new URL(PAY.checkoutUrl)
    url.searchParams.set('amount', String(Math.round(value * 100))) // Polar expects the smallest currency unit
    url.searchParams.set('theme', 'dark')
    if (reference.trim()) url.searchParams.set('reference_id', reference.trim())
    setLeaving(true)
    window.location.assign(url.toString())
  }

  return (
    <div className={`pay ${ready ? 'is-ready' : ''}`}>
      <div className="grid-texture" aria-hidden="true" />
      <div className="pay-glow" aria-hidden="true" />

      <header className={`navbar pay-nav ${ready ? 'is-ready' : ''}`}>
        <div className="nav-shell">
          <Logo />
          <Link className="text-link" href="/">
            <ArrowLeft size={15} strokeWidth={1.6} /> Back to site
          </Link>
        </div>
      </header>

      <div className="section-shell pay-shell">
        <div className="pay-intro">
          <Eyebrow show={ready}>CLIENT PAYMENT</Eyebrow>
          <h1 className={`lines ${ready ? 'is-in' : ''}`} aria-label="Pay your invoice.">
            <span className="line" aria-hidden="true">
              <span className="line-inner" style={{ '--d': '120ms' }}>Pay your</span>
            </span>
            <span className="line" aria-hidden="true">
              <em className="line-inner" style={{ '--d': '220ms' }}>invoice.</em>
            </span>
          </h1>
          <Reveal as="p" className="pay-lede" show={ready} delay={380}>
            Enter the amount we agreed and you'll be taken to a secure checkout to complete the payment.
          </Reveal>
          <ol className="pay-steps">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.no} show={ready} delay={500 + i * 90}>
                <span>{step.no}</span>
                <div>
                  <h2>{step.title}</h2>
                  <p>{step.copy}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="pay-cell" show={ready} delay={320}>
          <form className="pay-card" onSubmit={submit} noValidate>
            <label className="pay-label" htmlFor="pay-amount">
              Amount <span>{PAY.currency}</span>
            </label>
            <div className={`pay-amount ${touched && error ? 'has-error' : ''}`}>
              <span aria-hidden="true">{PAY.symbol}</span>
              <input
                id="pay-amount"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                autoFocus
                placeholder="0.00"
                value={amount}
                onChange={(event) => setAmount(cleanAmount(event.target.value))}
                onBlur={() => amount !== '' && setTouched(true)}
                aria-invalid={touched && !!error}
                aria-describedby="pay-status"
              />
            </div>
            <p className={`pay-status ${touched && error ? 'is-error' : ''}`} id="pay-status" role="status">
              {touched && error ? error : empty ? 'Enter the amount shown on your invoice.' : `You will pay ${money(value)} ${PAY.currency}.`}
            </p>

            <label className="pay-label" htmlFor="pay-reference">
              Invoice or project reference <span>Optional</span>
            </label>
            <input
              id="pay-reference"
              className="pay-field"
              type="text"
              maxLength={60}
              autoComplete="off"
              placeholder="e.g. INV-104"
              value={reference}
              onChange={(event) => setReference(event.target.value)}
            />

            <button className="button button-primary pay-submit" type="submit" disabled={leaving}>
              <span>{leaving ? 'Opening secure checkout…' : 'Continue to payment'}</span>
              <SwapArrow />
            </button>
            <p className="pay-secure">
              <Lock size={13} strokeWidth={1.6} /> Card details are entered on Polar's checkout, never on this site.
            </p>
          </form>
        </Reveal>
      </div>

      <footer className="pay-foot">
        <span>© {new Date().getFullYear()} ARXEN AI SYSTEMS</span>
        <a href={`mailto:${EMAIL}`}>Question about a payment? {EMAIL}</a>
      </footer>
    </div>
  )
}
