import { useEffect, useRef, useState } from 'react'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const hasFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

export const clamp = (v, min = 0, max = 1) => (v < min ? min : v > max ? max : v)

/** True once the element has scrolled into view (stays true). */
export function useInView({ margin = '0px 0px -10% 0px', threshold = 0.12 } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { rootMargin: margin, threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [margin, threshold])
  return [ref, inView]
}

// One rAF-throttled scroll/resize listener shared by every subscriber.
const subscribers = new Set()
let ticking = false
const flush = () => {
  ticking = false
  const y = window.scrollY
  const vh = window.innerHeight
  subscribers.forEach((fn) => fn(y, vh))
}
const requestFlush = () => {
  if (ticking) return
  ticking = true
  requestAnimationFrame(flush)
}

/** Calls `callback(scrollY, viewportHeight)` at most once per frame while scrolling. */
export function useScrollFrame(callback) {
  const saved = useRef(callback)
  saved.current = callback
  useEffect(() => {
    const fn = (y, vh) => saved.current(y, vh)
    if (subscribers.size === 0) {
      window.addEventListener('scroll', requestFlush, { passive: true })
      window.addEventListener('resize', requestFlush)
    }
    subscribers.add(fn)
    fn(window.scrollY, window.innerHeight)
    return () => {
      subscribers.delete(fn)
      if (subscribers.size === 0) {
        window.removeEventListener('scroll', requestFlush)
        window.removeEventListener('resize', requestFlush)
      }
    }
  }, [])
}

const GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789<>_'

/** Decodes `text` from random glyphs, left to right, whenever `active` turns true. */
export function useScramble(text, active, duration = 750) {
  const [output, setOutput] = useState(text)
  useEffect(() => {
    if (!active || prefersReducedMotion()) {
      setOutput(text)
      return
    }
    let raf = 0
    let start = 0
    let lastPaint = 0
    const step = (now) => {
      if (!start) start = now
      const progress = Math.min(1, (now - start) / duration)
      if (now - lastPaint > 38 || progress === 1) {
        lastPaint = now
        const solid = Math.floor(progress * text.length)
        let next = ''
        for (let i = 0; i < text.length; i++) {
          const ch = text[i]
          next += i < solid || ch === ' ' || ch === '/' || ch === '—' ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]
        }
        setOutput(next)
      }
      if (progress < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [text, active, duration])
  return output
}

/** False on mount, true a frame later (once `ready`), so entrance transitions replay on every page. */
export function useIntro(ready = true) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!ready) return
    let inner = 0
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setOn(true))
    })
    return () => {
      cancelAnimationFrame(outer)
      cancelAnimationFrame(inner)
    }
  }, [ready])
  return on
}
