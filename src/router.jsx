import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from './hooks'

// A very small client-side router: real URLs (/systems, /about, …) without a
// full page reload, with a short fade between pages. The host serves
// index.html for every path (see wrangler.jsonc), so deep links work.

const RouterContext = createContext({ path: '/', leaving: false, navigate: () => {} })

export const normalize = (pathname) => pathname.replace(/\/+$/, '') || '/'

export function Router({ children }) {
  const [path, setPath] = useState(() => normalize(window.location.pathname))
  const [leaving, setLeaving] = useState(false)
  const timer = useRef(0)

  const navigate = useCallback((to) => {
    const url = new URL(to, window.location.href)
    const next = normalize(url.pathname)
    if (next === normalize(window.location.pathname) && url.search === window.location.search) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const commit = () => {
      window.history.pushState(null, '', url.pathname + url.search)
      setPath(next)
      setLeaving(false)
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    clearTimeout(timer.current)
    if (prefersReducedMotion()) return commit()
    setLeaving(true)
    timer.current = setTimeout(commit, 240)
  }, [])

  useEffect(() => {
    const onPop = () => {
      clearTimeout(timer.current)
      setLeaving(false)
      setPath(normalize(window.location.pathname))
    }
    window.addEventListener('popstate', onPop)
    return () => {
      window.removeEventListener('popstate', onPop)
      clearTimeout(timer.current)
    }
  }, [])

  return <RouterContext.Provider value={{ path, leaving, navigate }}>{children}</RouterContext.Provider>
}

export const useRouter = () => useContext(RouterContext)

/** Internal link. Behaves like a normal <a> for new-tab clicks, hash links and external URLs. */
export function Link({ href, onClick, children, ...rest }) {
  const { navigate } = useRouter()
  const handle = (event) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (!href.startsWith('/')) return
    event.preventDefault()
    navigate(href)
  }
  return (
    <a href={href} onClick={handle} {...rest}>
      {children}
    </a>
  )
}
