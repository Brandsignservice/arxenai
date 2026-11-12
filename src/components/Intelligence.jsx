import React, { useRef, useState } from 'react'
import { points } from '../content'
import { clamp, prefersReducedMotion, useScrollFrame } from '../hooks'
import { Eyebrow, Lines, Reveal } from './ui'

const sentences = ['Most organizations are asking AI to do more.', 'We ask it to see more.']

// Words light up one by one as the statement scrolls through the viewport.
function Statement() {
  const ref = useRef(null)
  const words = sentences.flatMap((sentence, s) => sentence.split(' ').map((word) => ({ word, accent: s === 1 })))
  const [lit, setLit] = useState(prefersReducedMotion() ? words.length : 0)

  useScrollFrame((y, vh) => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const rect = el.getBoundingClientRect()
    setLit(Math.round(clamp((vh * 0.82 - rect.top) / (vh * 0.45)) * words.length))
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

export default function Intelligence() {
  return (
    <section className="intelligence section-pad" id="intelligence">
      <div className="section-shell">
        <div className="intel-head">
          <Eyebrow number="03">THE DIFFERENCE</Eyebrow>
          <Lines lines={['Built for the', <em key="e">edge.</em>]} />
        </div>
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
