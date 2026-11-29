import React, { useRef, useState } from 'react'
import { process } from '../content'
import { clamp, prefersReducedMotion, useScrollFrame } from '../hooks'
import { ArrowLink, Eyebrow, Lines, Reveal } from './ui'

function Process() {
  const ref = useRef(null)
  const [reached, setReached] = useState(prefersReducedMotion() ? process.length : 0)
  const furthest = useRef(0)

  // The rail fills as the block scrolls through the viewport; steps light up as it reaches them.
  useScrollFrame((y, vh) => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const rect = el.getBoundingClientRect()
    const progress = Math.max(furthest.current, clamp((vh * 0.85 - rect.top) / Math.max(vh * 0.55, rect.height)))
    furthest.current = progress // the rail only ever fills, it never drains on scroll up
    el.style.setProperty('--p', progress.toFixed(3))
    setReached(Math.min(process.length, Math.floor(progress * process.length + 0.98)))
  })

  return (
    <div className="process" ref={ref} style={prefersReducedMotion() ? { '--p': 1 } : undefined}>
      <Reveal className="process-head">
        <span>How an engagement runs</span>
        <span>04 steps</span>
      </Reveal>
      <div className="process-track">
        <div className="process-rail" aria-hidden="true">
          <i />
        </div>
        <ol className="process-steps">
          {process.map((step, i) => (
            <li key={step.no} className={i < reached ? 'is-reached' : ''}>
              <span className="process-node" aria-hidden="true" />
              <span className="process-no">{step.no}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

function Orbit() {
  return (
    <div className="approach-orbit" aria-hidden="true">
      <span className="orbit orbit-a"><i /></span>
      <span className="orbit orbit-b"><i /></span>
      <span className="orbit orbit-c"><i /></span>
    </div>
  )
}

/** Home page teaser. */
export default function Approach() {
  return (
    <section className="approach section-pad">
      <div className="grid-texture" aria-hidden="true" />
      <Orbit />
      <div className="section-shell">
        <div className="approach-shell">
          <div className="approach-title">
            <Eyebrow number="02">OUR APPROACH</Eyebrow>
            <Lines lines={['Make the', <em key="c">complex</em>, 'inevitable.']} />
          </div>
          <div className="approach-body">
            <Reveal as="p" className="large-copy">
              The most powerful technology disappears into the work. We pair deep technical craft with a clear-eyed view of the business to build
              intelligence that feels inevitable.
            </Reveal>
            <Reveal delay={160}>
              <ArrowLink href="/approach">How we work</ArrowLink>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Approach page body: the founding question, then the engagement timeline. */
export function ApproachDetail() {
  return (
    <section className="approach approach-detail-section section-pad">
      <div className="grid-texture" aria-hidden="true" />
      <Orbit />
      <div className="section-shell">
        <Reveal className="question">
          <span>Every engagement begins with a blank page and a sharp question</span>
          <p>
            What becomes possible when intelligence is <em>native</em> to the operation?
          </p>
        </Reveal>
        <Process />
      </div>
    </section>
  )
}
