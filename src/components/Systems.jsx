import React from 'react'
import { Network, ScanLine, Zap } from 'lucide-react'
import { systems } from '../content'
import { Link } from '../router'
import { ArrowLink, Eyebrow, Lines, Reveal, SwapArrow } from './ui'

// --- Small looping diagrams, one per system -------------------------------

const layers = [
  [28, 55, 82],
  [16, 42, 68, 94],
  [28, 55, 82],
]
const layerX = [56, 160, 264]

function CognitiveViz() {
  const edges = []
  for (let l = 0; l < 2; l++)
    layers[l].forEach((y1, a) =>
      layers[l + 1].forEach((y2, b) => edges.push({ l, a, b, x1: layerX[l], y1, x2: layerX[l + 1], y2 })),
    )
  const pulses = edges.filter((e) => (e.a * 3 + e.b * 5 + e.l) % 4 === 0)
  return (
    <svg viewBox="0 0 320 110" className="viz" aria-hidden="true">
      {edges.map((e, i) => (
        <line key={i} className="viz-edge" x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} />
      ))}
      {pulses.map((e, i) => (
        <line
          key={i}
          className={`viz-pulse viz-pulse-${e.l}`}
          pathLength="100"
          x1={e.x1}
          y1={e.y1}
          x2={e.x2}
          y2={e.y2}
          style={{ animationDelay: `${(i % 3) * 0.12}s` }}
        />
      ))}
      {layers.map((ys, l) =>
        ys.map((y, i) => (
          <circle key={`${l}-${i}`} className="viz-node" cx={layerX[l]} cy={y} r="3.6" style={{ animationDelay: `${l * 1.1 + i * 0.15}s` }} />
        )),
      )}
    </svg>
  )
}

function AutonomousViz() {
  const stops = [52, 124, 196, 268]
  return (
    <svg viewBox="0 0 320 110" className="viz" aria-hidden="true">
      <path className="viz-edge" d="M20 48 H300" />
      <path className="viz-edge viz-dashed" d="M268 62 C268 100 52 100 52 62" />
      <path className="viz-pulse viz-run" pathLength="100" d="M20 48 H300" />
      <path className="viz-pulse viz-return" pathLength="100" d="M268 62 C268 100 52 100 52 62" />
      {stops.map((x, i) => (
        <g key={x} className="viz-step" style={{ animationDelay: `${0.22 + i * 0.515}s` }}>
          {i === 1 ? (
            <rect x={x - 10} y={38} width="20" height="20" transform={`rotate(45 ${x} 48)`} />
          ) : i === 3 ? (
            <circle cx={x} cy={48} r="12" />
          ) : (
            <rect x={x - 12} y={36} width="24" height="24" rx="3" />
          )}
        </g>
      ))}
    </svg>
  )
}

// Deterministic "noise" and the clean signal hidden inside it.
const noisePath = (() => {
  let seed = 7
  const next = () => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5) * 2
  let d = ''
  for (let x = 12; x <= 308; x += 6) d += `${x === 12 ? 'M' : 'L'}${x} ${(55 + next() * 22).toFixed(1)}`
  return d
})()
const signalPath = (() => {
  let d = ''
  for (let x = 12; x <= 308; x += 4) {
    const t = (x - 12) / 296
    d += `${x === 12 ? 'M' : 'L'}${x} ${(55 - Math.sin(t * Math.PI * 5) * 24 * (0.45 + t * 0.55)).toFixed(1)}`
  }
  return d
})()

function SignalViz() {
  return (
    <svg viewBox="0 0 320 110" className="viz" aria-hidden="true">
      <path className="viz-noise" d={noisePath} />
      <path className="viz-signal" pathLength="100" d={signalPath} />
      <g className="viz-scan">
        <line x1="0" y1="8" x2="0" y2="102" />
        <rect x="-26" y="8" width="26" height="94" />
      </g>
    </svg>
  )
}

const visuals = { cognitive: CognitiveViz, autonomous: AutonomousViz, signal: SignalViz }
const icons = { cognitive: Network, autonomous: Zap, signal: ScanLine }

function SystemCard({ system, index }) {
  const Viz = visuals[system.key]
  const Icon = icons[system.key]
  const track = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }
  return (
    <Reveal className="system-cell" delay={index * 120}>
      <article className="system-card" onPointerMove={track}>
        <div className="card-viz">
          <Viz />
        </div>
        <div className="card-body">
          <div className="card-top">
            <span className="card-no">{system.no}</span>
            <Icon size={24} strokeWidth={1.2} />
          </div>
          <h3>
            {system.title[0]}
            <br />
            {system.title[1]}
          </h3>
          <p>{system.copy}</p>
          <Link className="card-link" href="/systems">
            Explore this system <SwapArrow size={16} />
          </Link>
        </div>
      </article>
    </Reveal>
  )
}

/** Full-width rows for the Systems page: diagram on one side, detail on the other. */
export function SystemRows() {
  return (
    <section className="system-rows section-pad">
      <div className="section-shell">
        {systems.map((system) => {
          const Viz = visuals[system.key]
          const Icon = icons[system.key]
          return (
            <article className="system-row" key={system.key}>
              <Reveal className="row-viz">
                <span className="row-tag">
                  <Icon size={16} strokeWidth={1.3} /> {system.title.join(' ')}
                </span>
                <Viz />
              </Reveal>
              <div className="row-body">
                <Reveal as="span" className="card-no">
                  {system.no} / 0{systems.length}
                </Reveal>
                <Lines lines={system.title} />
                <Reveal as="p" delay={120}>
                  {system.copy}
                </Reveal>
                <Reveal as="ul" className="row-covers" delay={200}>
                  {system.covers.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </Reveal>
                <Reveal delay={280}>
                  <ArrowLink href="/contact">Discuss this system</ArrowLink>
                </Reveal>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

/** Home page teaser: the three systems as cards. */
export default function Systems() {
  return (
    <section className="systems section-pad" id="systems">
      <div className="section-shell">
        <div className="section-intro">
          <div>
            <Eyebrow number="01">WHAT WE BUILD</Eyebrow>
            <Lines lines={['Beyond automation.', <em key="a">Advantage.</em>]} />
          </div>
          <Reveal as="p" delay={200}>
            AI is not a feature. It is a new operating layer. We build the systems that make it real — from first principle to full scale.
          </Reveal>
        </div>
        <div className="system-list">
          {systems.map((system, i) => (
            <SystemCard key={system.key} system={system} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
