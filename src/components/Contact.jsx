import React, { useState } from 'react'
import { Check, ChevronRight, Copy } from 'lucide-react'
import { EMAIL } from '../content'
import { Eyebrow, Lines, Logo, PrimaryButton, Reveal } from './ui'

function CopyEmail() {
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

export function Contact() {
  return (
    <section className="contact section-pad" id="contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="contact-rings" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="section-shell contact-shell">
        <div>
          <Eyebrow number="04">BEGIN HERE</Eyebrow>
          <Lines lines={['Ready to build', <em key="w">what's next?</em>]} />
        </div>
        <div className="contact-side">
          <Reveal as="p">Tell us where you want to go. We'll help you figure out what it takes to get there.</Reveal>
          <Reveal className="contact-actions" delay={120}>
            <PrimaryButton href={`mailto:${EMAIL}`}>Start a conversation</PrimaryButton>
            <CopyEmail />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer-shell">
        <div className="footer-brand">
          <Logo footer />
          <p>
            Infrastructure
            <br />
            for intelligence.
          </p>
        </div>
        <div className="footer-links">
          <div>
            <span>EXPLORE</span>
            <a href="#systems">Systems</a>
            <a href="#approach">Approach</a>
            <a href="#intelligence">Intelligence</a>
          </div>
          <div>
            <span>CONNECT</span>
            <a href={`mailto:${EMAIL}`}>Email us</a>
            <a href="#contact">LinkedIn</a>
            <a href="/pay">Pay an invoice</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} ARXEN AI SYSTEMS</span>
        <span>MADE FOR THE NEXT SYSTEM</span>
        <a href="#top">
          Back to top <ChevronRight size={14} />
        </a>
      </div>
    </footer>
  )
}
