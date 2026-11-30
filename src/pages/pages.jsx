import React, { useState } from 'react'
import { ArrowUpRight, Send } from 'lucide-react'
import { EMAIL, SOCIAL, beliefs, facts, nextSteps, services } from '../content'
import { Link } from '../router'
import Hero from '../components/Hero'
import Services, { ServiceRows } from '../components/Services'
import Approach, { ApproachDetail } from '../components/Approach'
import Intelligence, { StatementBand } from '../components/Intelligence'
import { CopyEmail, CtaBand } from '../components/Shared'
import { ArrowLink, Eyebrow, InstagramIcon, LinkedInIcon, PageHero, PrimaryButton, Reveal } from '../components/ui'

export function Home({ ready }) {
  return (
    <>
      <Hero ready={ready} />
      <Services />
      <Approach />
      <StatementBand />
      <CtaBand />
    </>
  )
}

export function ServicesPage({ ready }) {
  return (
    <>
      <PageHero
        ready={ready}
        number="01"
        label="OUR CORE SERVICES"
        form="all"
        lines={['Beyond automation.', <em key="a">Advantage.</em>]}
        lede="Arxen AI's core capabilities span three dedicated disciplines — engineered from first principles to scale your business with intelligence."
      />
      <ServiceRows />
      <CtaBand />
    </>
  )
}

export function ApproachPage({ ready }) {
  return (
    <>
      <PageHero
        ready={ready}
        number="02"
        label="OUR APPROACH"
        form="coil"
        lines={['Make the', <em key="c">complex</em>, 'inevitable.']}
        lede="The most powerful technology disappears into the work. We pair deep technical craft with a clear-eyed view of your business to build intelligence that feels inevitable."
      />
      <ApproachDetail />
      <CtaBand />
    </>
  )
}

export function IntelligencePage({ ready }) {
  return (
    <>
      <PageHero
        ready={ready}
        number="03"
        label="THE DIFFERENCE"
        form="wave"
        lines={['Built for the', <em key="e">edge.</em>]}
        lede="Purpose-built systems, designed into the architecture and tuned to your world, your workflows, and your decisions."
      />
      <Intelligence />
      <CtaBand />
    </>
  )
}

export function AboutPage({ ready }) {
  return (
    <>
      <PageHero
        ready={ready}
        number="04"
        label="ABOUT ARXEN"
        form="sphere"
        lines={['Infrastructure', <em key="i">for intelligence.</em>]}
        lede="ARXEN is an AI systems studio. We design, develop, and automate AI systems that turn complex operations into a competitive advantage."
      />
      <section className="about section-pad">
        <div className="section-shell">
          <dl className="facts">
            {facts.map((fact, i) => (
              <Reveal className="fact" key={fact.label} delay={i * 90}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </Reveal>
            ))}
          </dl>

          <div className="beliefs">
            <div className="beliefs-head">
              <Eyebrow>WHAT WE BELIEVE</Eyebrow>
            </div>
            <ol>
              {beliefs.map((belief, i) => (
                <Reveal as="li" key={belief} delay={i * 60}>
                  <span>0{i + 1}</span>
                  <p>{belief}</p>
                </Reveal>
              ))}
            </ol>
          </div>

          <Reveal className="about-links">
            <ArrowLink href="/services">What we build</ArrowLink>
            <ArrowLink href="/approach">How we work</ArrowLink>
            <ArrowLink href="/intelligence">What sets us apart</ArrowLink>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

// Opens the visitor's email app with the inquiry already written.
function InquiryForm() {
  const [service, setService] = useState(() => {
    const key = new URLSearchParams(window.location.search).get('service')
    return services.find((item) => item.key === key)?.short ?? ''
  })
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Inquiry: ${service || 'AI Systems'} - ${name || 'Prospective Client'}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nInterested Service: ${service || 'Not specified'}\n\nProject Details:\n${message}`)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <form className="pay-card inquiry" onSubmit={submit}>
      <span className="pay-label" id="inquiry-service">
        Service interest <span>Optional</span>
      </span>
      <div className="pills" role="group" aria-labelledby="inquiry-service">
        {services.map((item) => (
          <button type="button" key={item.key} className="pill" aria-pressed={service === item.short} onClick={() => setService(service === item.short ? '' : item.short)}>
            {item.short}
          </button>
        ))}
      </div>

      <label className="pay-label" htmlFor="inquiry-name">
        Your name
      </label>
      <input id="inquiry-name" className="pay-field" type="text" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} />

      <label className="pay-label" htmlFor="inquiry-email">
        Work email
      </label>
      <input id="inquiry-email" className="pay-field" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />

      <label className="pay-label" htmlFor="inquiry-message">
        Project details
      </label>
      <textarea
        id="inquiry-message"
        className="pay-field"
        rows={4}
        placeholder="Tell us about your project or workflow goals…"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button className="button button-primary pay-submit" type="submit">
        <span>Send project inquiry</span>
        <Send size={16} strokeWidth={1.6} />
      </button>
      <p className="pay-secure" role="status">
        {sent ? 'Opening your email app. We respond within 24 hours.' : 'This opens your email app with the details filled in.'}
      </p>
    </form>
  )
}

function SocialCard({ channel, icon }) {
  return (
    <a className="social-card" href={channel.href} target="_blank" rel="noopener noreferrer">
      <span className="social-icon">{icon}</span>
      <span>
        <strong>{channel.label}</strong>
        <small>{channel.handle}</small>
      </span>
      <ArrowUpRight size={18} strokeWidth={1.4} />
    </a>
  )
}

export function ContactPage({ ready }) {
  return (
    <>
      <PageHero
        ready={ready}
        label="BEGIN HERE"
        lines={['Ready to build', <em key="w">what's next?</em>]}
        lede="Tell us where you want to go. Whether you need a full-scale AI application, end-to-end workflow automation, or custom conversational AI agents, we'll architect the exact system."
      >
        <div className="contact-actions">
          <PrimaryButton href={`mailto:${EMAIL}`}>Email us</PrimaryButton>
          <CopyEmail />
        </div>
      </PageHero>
      <section className="next section-pad">
        <div className="section-shell next-grid">
          <Reveal>
            <InquiryForm />
          </Reveal>
          <div className="next-side">
            <Eyebrow>WHAT HAPPENS NEXT</Eyebrow>
            <ol className="pay-steps">
              {nextSteps.map((step, i) => (
                <Reveal as="li" key={step.no} delay={i * 90}>
                  <span>{step.no}</span>
                  <div>
                    <h2>{step.title}</h2>
                    <p>{step.copy}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
            <Reveal className="social-cards" delay={120}>
              <SocialCard channel={SOCIAL.instagram} icon={<InstagramIcon size={18} />} />
              <SocialCard channel={SOCIAL.linkedin} icon={<LinkedInIcon size={18} />} />
            </Reveal>
            <Reveal delay={180}>
              <Link className="pay-strip" href="/pay">
                <span>Already a client?</span>
                <strong>Pay an invoice</strong>
                <ArrowUpRight size={22} strokeWidth={1.3} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}

export function NotFound({ ready }) {
  return (
    <PageHero
      ready={ready}
      label="ERROR 404"
      lines={['Signal', <em key="l">lost.</em>]}
      lede="The page you were looking for does not exist or has moved."
    >
      <PrimaryButton href="/">Back to home</PrimaryButton>
    </PageHero>
  )
}
