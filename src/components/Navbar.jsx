import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navLinks } from '../content'
import { useScrollFrame } from '../hooks'
import { Link, useRouter } from '../router'
import { Logo, SwapArrow } from './ui'

export default function Navbar({ ready }) {
  const { path } = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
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
  })

  // A new page always starts with the bar visible.
  useEffect(() => {
    setHidden(false)
    lastY.current = 0
  }, [path])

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
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href} className={path === href ? 'is-active' : ''} aria-current={path === href ? 'page' : undefined}>
                {label}
              </Link>
            ))}
          </nav>
          <Link className="nav-cta" href="/contact">
            Start a conversation <SwapArrow size={15} />
          </Link>
          <button className="menu-trigger" aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
            <Menu size={23} />
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-label="Mobile navigation" inert={!menuOpen}>
        <div className="mobile-menu-head">
          <Logo compact onClick={close} />
          <button onClick={close} aria-label="Close menu">
            <X size={25} />
          </button>
        </div>
        <nav>
          {navLinks.map(({ href, label }, i) => (
            <Link key={href} href={href} onClick={close} style={{ '--i': i }} className={path === href ? 'is-active' : ''}>
              <span>{label}</span>
              <small>0{i + 1}</small>
            </Link>
          ))}
        </nav>
        <Link className="mobile-menu-contact" href="/contact" onClick={close} style={{ '--i': navLinks.length }}>
          Start a conversation <ArrowUpRight size={16} />
        </Link>
      </div>
    </>
  )
}
