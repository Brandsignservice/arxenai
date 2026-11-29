import React, { useRef, useState } from 'react'
import { points } from '../content'
import { clamp, prefersReducedMotion, useScrollFrame } from '../hooks'
import { ArrowLink, Eyebrow, Reveal } from './ui'

const sentences = ['Most organizations are asking AI to do more.', 'We ask it to see more.']

// Words light up one by one as the statement scrolls into the viewport, and stay lit.
function Statement() {
  const ref = useRef(null)
  const words = sentences.flatMap((sentence, s) => sentence.split(' ').map((word) => ({ word, accent: s === 1 })))
  const [lit, setLit] = useState(prefersReducedMotion() ? words.length : 0)

  useScrollFrame((y, vh) => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const rect = el.getBoundingClientRect()
    const reached = Math.round(clamp((vh * 0.82 - rect.top) / (vh * 0.45)) * words.length)
    setLit((current) => Math.max(current, reached))
  })

  let n = 0
  return (
    <div className="intel-statement" ref={ref}>
      {sentences.map((sentence, s) => (
        <p key={s} aria-label={sentence}>
          {sentence.split(' ').map((word, i) => {
            const on = n++ < lit
            return (
              <span key={i} aria-hidden="true" className={`word ${on ? 'is-lit' : ''} ${s === 1 ? 'is-accent' : ''}`}>
                {word}{' '}
              </span>
            )
          })}
        </p>
      ))}
      <div className={`statement-line ${lit >= words.length ? 'is-in' : ''}`} />
    </div>
  )
}

/** Home page teaser: just the statement. */
export function StatementBand() {
  return (
    <section className="intelligence statement-band section-pad">
      <div className="section-shell">
        <Eyebrow number="03">THE DIFFERENCE</Eyebrow>
        <Statement />
        <Reveal delay={120}>
          <ArrowLink href="/intelligence">What sets us apart</ArrowLink>
        </Reveal>
      </div>
    </section>
  )
}

/** Intelligence page body. */
export default function Intelligence() {
  return (
    <section className="intelligence section-pad">
      <div className="section-shell">
        <div className="intel-grid">
          <Statement />
          <div className="intel-points">
            {points.map((point, i) => (
              <Reveal className="intel-point" key={point.no} delay={i * 110}>
                <span>{point.no}</span>
                <div>
                  <h3>{point.title}</h3>
                  <p>{point.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
