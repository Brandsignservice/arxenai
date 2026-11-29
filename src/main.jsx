import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Systems from './components/Systems'
import Approach from './components/Approach'
import Intelligence from './components/Intelligence'
import { Contact, Footer } from './components/Contact'
import PayPage from './components/PayPage'
import { hasFinePointer, prefersReducedMotion } from './hooks'
import './styles.css'

// Soft light that trails the cursor across the whole page.
function CursorGlow() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !hasFinePointer() || prefersReducedMotion()) return
    let frame = 0
    let x = 0
    let y = 0
    const paint = () => {
      frame = 0
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }
    const move = (event) => {
      x = event.clientX
      y = event.clientY
      el.classList.add('is-on')
      if (!frame) frame = requestAnimationFrame(paint)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(frame)
    }
  }, [])
  return <div className="cursor-glow" ref={ref} aria-hidden="true" />
}

function App() {
  // Hold the intro until the web fonts are in, so the headline doesn't reflow mid-reveal.
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let done = false
    const go = () => {
      if (done) return
      done = true
      requestAnimationFrame(() => setReady(true))
    }
    const timer = setTimeout(go, 1200)
    document.fonts?.ready.then(go)
    return () => clearTimeout(timer)
  }, [])

  // The site is a single page; /pay is the one extra view (client payments).
  if (window.location.pathname.replace(/\/+$/, '') === '/pay') {
    return (
      <>
        <PayPage ready={ready} />
        <CursorGlow />
      </>
    )
  }

  return (
    <>
      <Navbar ready={ready} />
      <main>
        <Hero ready={ready} />
        <Systems />
        <Approach />
        <Intelligence />
        <Contact />
      </main>
      <Footer />
      <CursorGlow />
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
