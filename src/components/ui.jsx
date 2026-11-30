import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { hasFinePointer, prefersReducedMotion, useInView, useIntro, useScramble } from '../hooks'
import { Link } from '../router'
import SignalField from './SignalField'

// Official ARXEN asset — used exactly as uploaded, never redrawn.
const LOGO_SOURCES = ['/assets/logos/logo-wordmark-white.svg', '/assets/logos/logo-wordmark-white.png']

export function Logo({ compact = false, footer = false, onClick }) {
  // Try the SVG, then the PNG; plain text only if neither file can be loaded.
  const [attempt, setAttempt] = useState(0)
  const missing = attempt >= LOGO_SOURCES.length
  const className = `brand-mark ${compact ? 'is-compact' : ''} ${footer ? 'is-footer' : ''}`
  return (
    <Link className={className} href="/" aria-label="ARXEN home" onClick={onClick}>
      {missing ? (
        <span className="brand-text">ARXEN</span>
      ) : (
        <img src={LOGO_SOURCES[attempt]} alt="ARXEN AI Systems" onError={() => setAttempt((n) => n + 1)} />
      )}
    </Link>
  )
}

/** Fades and lifts its children into place when scrolled into view. */
export function Reveal({ as: Tag = 'div', delay = 0, show, className = '', children, ...rest }) {
  const [ref, inView] = useInView()
  const visible = show ?? inView
  return (
    <Tag ref={ref} className={`reveal ${visible ? 'is-in' : ''} ${className}`} style={{ '--d': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

/** Headline whose lines slide up from behind a mask, one after another. */
export function Lines({ as: Tag = 'h2', lines, delay = 0, show, className = '' }) {
  const [ref, inView] = useInView()
  const visible = show ?? inView
  return (
    <Tag ref={ref} className={`lines ${visible ? 'is-in' : ''} ${className}`}>
      {lines.map((line, i) => (
        <span className="line" key={i}>
          <span className="line-inner" style={{ '--d': `${delay + i * 95}ms` }}>
            {line}
          </span>{' '}
        </span>
      ))}
    </Tag>
  )
}

/** Small mono label that decodes itself when it appears. */
export function Eyebrow({ children, number, show }) {
  const [ref, inView] = useInView()
  const visible = show ?? inView
  const text = `${number ? `${number} / ` : ''}${children}`
  const output = useScramble(text, visible)
  return (
    <div ref={ref} className={`eyebrow ${visible ? 'is-in' : ''}`} aria-label={text}>
      <span className="eyebrow-dot" aria-hidden="true" />
      <span aria-hidden="true">{output}</span>
    </div>
  )
}

/** Wraps one element and pulls it gently toward the cursor. */
export function Magnetic({ children, strength = 0.28 }) {
  const ref = useRef(null)
  useEffect(() => {
    const zone = ref.current
    const target = zone?.firstElementChild
    if (!target || !hasFinePointer() || prefersReducedMotion()) return
    const move = (event) => {
      const rect = zone.getBoundingClientRect()
      const x = (event.clientX - rect.left - rect.width / 2) * strength
      const y = (event.clientY - rect.top - rect.height / 2) * strength
      target.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`
    }
    const leave = () => {
      target.style.transform = ''
    }
    zone.addEventListener('pointermove', move)
    zone.addEventListener('pointerleave', leave)
    return () => {
      zone.removeEventListener('pointermove', move)
      zone.removeEventListener('pointerleave', leave)
    }
  }, [strength])
  return (
    <span className="magnetic" ref={ref}>
      {children}
    </span>
  )
}

/** Arrow that exits top-right and re-enters from bottom-left on hover. */
export function SwapArrow({ size = 17 }) {
  return (
    <span className="swap-arrow" aria-hidden="true" style={{ width: size, height: size }}>
      <ArrowUpRight size={size} strokeWidth={1.6} />
      <ArrowUpRight size={size} strokeWidth={1.6} />
    </span>
  )
}

export function PrimaryButton({ href, children }) {
  // Site pages go through the router; mailto: and other URLs stay plain links.
  const Tag = href.startsWith('/') ? Link : 'a'
  return (
    <Magnetic>
      <Tag className="button button-primary" href={href}>
        <span>{children}</span>
        <SwapArrow />
      </Tag>
    </Magnetic>
  )
}

export function ArrowLink({ href, children, className = '' }) {
  return (
    <Link className={`text-link green-link ${className}`} href={href}>
      {children} <SwapArrow size={16} />
    </Link>
  )
}

/** Header block shared by every inner page. `form` picks the point-field shape shown beside it. */
export function PageHero({ ready, number, label, lines, lede, form, children }) {
  const on = useIntro(ready)
  return (
    <section className={`page-hero ${on ? 'is-ready' : ''}`}>
      <div className="grid-texture" aria-hidden="true" />
      <div className="page-hero-glow" aria-hidden="true" />
      {form ? (
        <SignalField page only={form === 'all' ? undefined : form} />
      ) : (
        <div className="contact-rings page-hero-rings" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
      )}
      <div className="section-shell page-hero-shell">
        <Eyebrow number={number} show={on}>
          {label}
        </Eyebrow>
        <Lines as="h1" lines={lines} show={on} delay={120} />
        {lede && (
          <Reveal as="p" className="page-lede" show={on} delay={420}>
            {lede}
          </Reveal>
        )}
        {children && (
          <Reveal className="page-hero-extra" show={on} delay={540}>
            {children}
          </Reveal>
        )}
      </div>
    </section>
  )
}

// Simple line glyphs for the two social channels (the icon set ships no brand icons).
export function InstagramIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export function LinkedInIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}
