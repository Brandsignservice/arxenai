import React, { useState } from 'react'
import { Check, ChevronRight, Copy } from 'lucide-react'
import { EMAIL, SOCIAL } from '../content'
import { Link } from '../router'
import { Eyebrow, InstagramIcon, Lines, LinkedInIcon, Logo, PrimaryButton, Reveal } from './ui'

export function CopyEmail() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }
  return (
    <button className={`copy-email ${copied ? 'is-copied' : ''}`} onClick={copy} aria-label={`Copy ${EMAIL} to clipboard`}>
      <span>{copied ? 'Copied to clipboard' : EMAIL}</span>
      {copied ? <Check size={14} /> : <Copy size={14} />}
    </button>
  )
}

/** Closing call to action shown at the bottom of every page except Contact and Pay. */
export function CtaBand() {
  return (
    <section className="contact section-pad">
      <div className="contact-glow" aria-hidden="true" />
      <div className="contact-rings" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="section-shell contact-shell">
        <div>
          <Eyebrow>BEGIN HERE</Eyebrow>
          <Lines lines={['Ready to build', <em key="w">what's next?</em>]} />
        </div>
        <div className="contact-side">
          <Reveal as="p">Tell us where you want to go. We'll help you figure out what it takes to get there.</Reveal>
          <Reveal className="contact-actions" delay={120}>
            <PrimaryButton href="/contact">Start a conversation</PrimaryButton>
            <CopyEmail />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-shell">
        <div className="footer-brand">
          <Logo footer />
          <p>
            Infrastructure
            <br />
            for intelligence.
          </p>
          <div className="footer-social">
            <a href={SOCIAL.instagram.href} target="_blank" rel="noopener noreferrer" aria-label={`ARXEN on Instagram (${SOCIAL.instagram.handle})`}>
              <InstagramIcon size={17} />
            </a>
            <a href={SOCIAL.linkedin.href} target="_blank" rel="noopener noreferrer" aria-label="ARXEN on LinkedIn">
              <LinkedInIcon size={17} />
            </a>
          </div>
        </div>
        <div className="footer-links">
          <div>
            <span>EXPLORE</span>
            <Link href="/services">Services</Link>
            <Link href="/approach">Approach</Link>
            <Link href="/intelligence">Intelligence</Link>
            <Link href="/about">About</Link>
          </div>
          <div>
            <span>CONNECT</span>
            <Link href="/contact">Contact</Link>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={SOCIAL.instagram.href} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={SOCIAL.linkedin.href} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <Link href="/pay">Pay an invoice</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} ARXEN AI SYSTEMS</span>
        <span>MADE FOR THE NEXT SYSTEM</span>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to top <ChevronRight size={14} />
        </button>
      </div>
    </footer>
  )
}
