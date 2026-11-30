import React, { useState } from 'react'
import { CirclePlay } from 'lucide-react'
import { services, ticker } from '../content'
import { useIntro, useScramble } from '../hooks'
import { Link } from '../router'
import SignalField from './SignalField'
import { Eyebrow, PrimaryButton } from './ui'

function Ticker() {
  // The list is rendered twice so the loop is seamless.
  const group = [...ticker, ...ticker, ...ticker]
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <div className="ticker-group" key={copy}>
            {group.map((item, i) => (
              <span className="ticker-item" key={i}>
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function FormCaption({ index, ready }) {
  const name = services[index].title.join(' ').toUpperCase()
  const label = useScramble(name, ready, 600)
  return (
    <div className="form-caption" aria-hidden="true">
      <span className="form-count">
        0{index + 1} <i>/ 0{services.length}</i>
      </span>
      <span className="form-name">{label}</span>
    </div>
  )
}

export default function Hero({ ready }) {
  const on = useIntro(ready)
  const [form, setForm] = useState(0)
  const accent = 'engineered.'
  return (
    <section className={`hero ${on ? 'is-ready' : ''}`}>
      <div className="grid-texture" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <SignalField onForm={setForm} />
      <div className="hero-shell">
        <div className="hero-copy">
          <Eyebrow show={on}>AI SYSTEMS / EST. 2024</Eyebrow>
          <h1 aria-label="Intelligence, engineered.">
            <span className="line" aria-hidden="true">
              <span className="line-inner">Intelligence,</span>
            </span>
            <span className="line" aria-hidden="true">
              <em className="chars">
                {accent.split('').map((char, i) => (
                  <span className="char" key={i} style={{ '--i': i }}>
                    {char}
                  </span>
                ))}
              </em>
            </span>
          </h1>
          <p className="hero-description hero-fade" style={{ '--d': '620ms' }}>
            We design, develop, and automate world-class AI systems that turn complex operations into an undeniable competitive advantage.
          </p>
          <div className="hero-actions hero-fade" style={{ '--d': '760ms' }}>
            <PrimaryButton href="/services">Explore our services</PrimaryButton>
            <Link className="text-link" href="/approach">
              <CirclePlay size={17} strokeWidth={1.5} /> See how we think
            </Link>
          </div>
        </div>
      </div>
      <div className="hero-foot hero-fade" style={{ '--d': '1100ms' }}>
        <a className="scroll-hint" href="#services" aria-label="Scroll to services">
          <span className="scroll-line" />
          Scroll to explore
        </a>
        <FormCaption index={form} ready={on} />
      </div>
      <Ticker />
    </section>
  )
}
