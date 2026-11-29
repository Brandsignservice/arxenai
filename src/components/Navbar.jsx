import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navLinks } from '../content'
import { useScrollFrame } from '../hooks'
import { Logo, SwapArrow } from './ui'

export default function Navbar({ ready }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [active, setActive] = useState('')
  const lastY = useRef(0)
  const progress = useRef(null)

  useScrollFrame((y, vh) => {
    setScrolled(y > 24)

    // Hide while reading down the page, bring back on any scroll up.
    const delta = y - lastY.current
    if (Math.abs(delta) > 6) {
      setHidden(delta > 0 && y > vh * 0.6)
      lastY.current = y
    }

    const max = document.documentElement.scrollHeight - vh
    if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`

    let current = ''
    for (const { id } of navLinks) {
      const el = document.getElementById(id)
      if (el && el.getBoundingClientRect().top <= vh * 0.42) current = id
    }
    if (max > 0 && y >= max - 4) current = navLinks[navLinks.length - 1].id
    setActive(current)
  })

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    if (!menuOpen) return
    const onKey = (event) => event.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const close = () => setMenuOpen(false)

  return (
    <>
      <div className="scroll-progress" ref={progress} aria-hidden="true" />
      <header
        className={`navbar ${ready ? 'is-ready' : ''} ${scrolled ? 'is-scrolled' : ''} ${hidden && !menuOpen ? 'is-hidden' : ''}`}
      >
        <div className="nav-shell">
          <Logo />
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navLinks.map(({ id, label }) => (
              <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''} aria-current={active === id ? 'true' : undefined}>
                {label}
              </a>
            ))}
            <a href="/pay">Pay</a>
          </nav>
          <a className="nav-cta" href="#contact">
            Start a conversation <SwapArrow size={15} />
          </a>
          <button className="menu-trigger" aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
            <Menu size={23} />
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-label="Mobile navigation" inert={!menuOpen}>
        <div className="mobile-menu-head">
          <Logo compact />
          <button onClick={close} aria-label="Close menu">
            <X size={25} />
          </button>
        </div>
        <nav>
          {navLinks.map(({ id, label }, i) => (
            <a key={id} href={`#${id}`} onClick={close} style={{ '--i': i }}>
              <span>{label}</span>
              <small>0{i + 1}</small>
            </a>
          ))}
          <a href="/pay" onClick={close} style={{ '--i': navLinks.length }}>
            <span>Pay</span>
            <small>0{navLinks.length + 1}</small>
          </a>
        </nav>
        <a className="mobile-menu-contact" href="#contact" onClick={close} style={{ '--i': navLinks.length + 1 }}>
          Start a conversation <ArrowUpRight size={16} />
        </a>
      </div>
    </>
  )
}
