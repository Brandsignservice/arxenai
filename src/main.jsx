import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import Navbar from './components/Navbar'
import { Footer } from './components/Shared'
import { AboutPage, ApproachPage, ContactPage, Home, IntelligencePage, NotFound, ServicesPage } from './pages/pages'
import PayPage from './pages/PayPage'
import { titles } from './content'
import { hasFinePointer, prefersReducedMotion } from './hooks'
import { Router, useRouter } from './router'
import './styles.css'

const pages = {
  '/': Home,
  '/services': ServicesPage,
  '/approach': ApproachPage,
  '/intelligence': IntelligencePage,
  '/about': AboutPage,
  '/contact': ContactPage,
  '/pay': PayPage,
}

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
  const { path, leaving } = useRouter()

  // Hold the first intro until the web fonts are in, so the headline doesn't reflow mid-reveal.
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

  useEffect(() => {
    document.title = titles[path] ?? 'Page not found — ARXEN'
  }, [path])

  const Page = pages[path] ?? NotFound
  const bare = path === '/pay' // the payment page has its own minimal header and footer

  return (
    <>
      {!bare && <Navbar ready={ready} />}
      {/* Keyed by path so each page mounts fresh and replays its entrance. */}
      <div className={`page ${leaving ? 'is-leaving' : ''}`} key={path}>
        <main>
          <Page ready={ready} />
        </main>
        {!bare && <Footer />}
      </div>
      <CursorGlow />
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <Router>
    <App />
  </Router>,
)
