import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { hasFinePointer, prefersReducedMotion, useInView, useIntro, useScramble } from '../hooks'
import { Link } from '../router'
import SignalField from './SignalField'

// Official ARXEN asset — used exactly as uploaded, never redrawn.
// Drop the PNG into /public/assets/logos/ (see the .gitkeep there).
const LOGO_SRC = '/assets/logos/logo-wordmark-white.png'

export function Logo({ compact = false, footer = false, onClick }) {
  // Until the official PNG is added, fall back to plain text instead of a broken image.
  const [missing, setMissing] = useState(false)
  const className = `brand-mark ${compact ? 'is-compact' : ''} ${footer ? 'is-footer' : ''}`
  return (
    <Link className={className} href="/" aria-label="ARXEN home" onClick={onClick}>
      {missing ? (
        <span className="brand-text">ARXEN</span>
      ) : (
        <img src={LOGO_SRC} alt="ARXEN AI Systems" onError={() => setMissing(true)} />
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
