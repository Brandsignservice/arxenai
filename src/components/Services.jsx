import React from 'react'
import { Bot, Check, Globe, Workflow } from 'lucide-react'
import { services } from '../content'
import { Link } from '../router'
import { ArrowLink, Eyebrow, Lines, Reveal, SwapArrow } from './ui'

// --- Small looping diagrams, one per service ------------------------------

const layers = [
  [28, 55, 82],
  [16, 42, 68, 94],
  [28, 55, 82],
]
const layerX = [56, 160, 264]

// Agents: signals passing through a network.
function AgentsViz() {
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

// Automation: a pipeline that runs, loops back and runs again.
function FlowViz() {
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


// Websites and apps: an interface assembling itself inside a browser window.
function BuildViz() {
  return (
    <svg viewBox="0 0 320 110" className="viz" aria-hidden="true">
      <rect className="viz-edge" x="62" y="6" width="196" height="98" rx="4" />
      <line className="viz-edge" x1="62" y1="22" x2="258" y2="22" />
      {[72, 80, 88].map((x) => (
        <circle key={x} className="viz-dot" cx={x} cy="14" r="2" />
      ))}
      <rect className="viz-block" x="76" y="34" width="74" height="9" style={{ animationDelay: '0s' }} />
      <rect className="viz-block" x="76" y="49" width="52" height="5" style={{ animationDelay: '.35s' }} />
      <rect className="viz-block" x="76" y="59" width="60" height="5" style={{ animationDelay: '.6s' }} />
      <rect className="viz-block viz-block-solid" x="76" y="76" width="36" height="12" style={{ animationDelay: '.95s' }} />
      <rect className="viz-block viz-block-frame" x="170" y="34" width="74" height="56" style={{ animationDelay: '1.3s' }} />
      <path className="viz-signal" pathLength="100" d="M178 78 L192 66 L204 72 L218 52 L236 44" />
    </svg>
  )
}

const visuals = { build: BuildViz, automation: FlowViz, agents: AgentsViz }
const icons = { build: Globe, automation: Workflow, agents: Bot }

function ServiceCard({ service, index }) {
  const Viz = visuals[service.key]
  const Icon = icons[service.key]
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
            <span className="card-no">{service.no}</span>
            <Icon size={24} strokeWidth={1.2} />
          </div>
          <h3>
            {service.title[0]}
            <br />
            {service.title[1]}
          </h3>
          <p>{service.copy}</p>
          <Link className="card-link" href="/services">
            Explore this service <SwapArrow size={16} />
          </Link>
        </div>
      </article>
    </Reveal>
  )
}

/** Full-width rows for the Services page: diagram on one side, detail on the other. */
export function ServiceRows() {
  return (
    <section className="system-rows section-pad">
      <div className="section-shell">
        {services.map((service) => {
          const Viz = visuals[service.key]
          const Icon = icons[service.key]
          return (
            <article className="system-row" key={service.key}>
              <Reveal className="row-viz">
                <span className="row-tag">
                  <Icon size={16} strokeWidth={1.3} /> {service.title.join(' ')}
                </span>
                <Viz />
                <ul className="row-tags">
                  {service.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </Reveal>
              <div className="row-body">
                <Reveal as="span" className="card-no">
                  {service.no} / 0{services.length}
                </Reveal>
                <Lines lines={service.title} />
                <Reveal as="p" delay={120}>
                  {service.copy}
                </Reveal>
                <Reveal as="ul" className="row-covers" delay={200}>
                  {service.features.map((item) => (
                    <li key={item}>
                      <Check size={14} strokeWidth={1.8} /> {item}
                    </li>
                  ))}
                </Reveal>
                <Reveal delay={280}>
                  <ArrowLink href={`/contact?service=${service.key}`}>Inquire about this service</ArrowLink>
                </Reveal>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

/** Home page teaser: the three services as cards. */
export default function Services() {
  return (
    <section className="systems section-pad" id="services">
      <div className="section-shell">
        <div className="section-intro">
          <div>
            <Eyebrow number="01">OUR CORE SERVICES</Eyebrow>
            <Lines lines={['Beyond automation.', <em key="a">Advantage.</em>]} />
          </div>
          <Reveal as="p" delay={200}>
            Three dedicated disciplines, engineered from first principles to scale your business with intelligence.
          </Reveal>
        </div>
        <div className="system-list">
          {services.map((service, i) => (
            <ServiceCard key={service.key} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
