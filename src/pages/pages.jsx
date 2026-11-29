import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { EMAIL, beliefs, facts, nextSteps } from '../content'
import { Link } from '../router'
import Hero from '../components/Hero'
import Systems, { SystemRows } from '../components/Systems'
import Approach, { ApproachDetail } from '../components/Approach'
import Intelligence, { StatementBand } from '../components/Intelligence'
import { CopyEmail, CtaBand } from '../components/Shared'
import { ArrowLink, Eyebrow, Lines, PageHero, PrimaryButton, Reveal } from '../components/ui'

export function Home({ ready }) {
  return (
    <>
      <Hero ready={ready} />
      <Systems />
      <Approach />
      <StatementBand />
      <CtaBand />
    </>
  )
}

export function SystemsPage({ ready }) {
  return (
    <>
      <PageHero
        ready={ready}
        number="01"
        label="WHAT WE BUILD"
        form="all"
        lines={['Beyond automation.', <em key="a">Advantage.</em>]}
        lede="AI is not a feature. It is a new operating layer. We build the systems that make it real — from first principle to full scale."
      />
      <SystemRows />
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
        lede="The most powerful technology disappears into the work. We pair deep technical craft with a clear-eyed view of the business to build intelligence that feels inevitable."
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
        lede="Purpose-built systems, designed into the architecture and tuned to your world, your data, and your decisions."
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
        lede="ARXEN is an AI systems studio. We design and deploy intelligent systems that turn complex operations into a competitive advantage."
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
            <ArrowLink href="/systems">What we build</ArrowLink>
            <ArrowLink href="/approach">How we work</ArrowLink>
            <ArrowLink href="/intelligence">What sets us apart</ArrowLink>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

export function ContactPage({ ready }) {
  return (
    <>
      <PageHero
        ready={ready}
        label="BEGIN HERE"
        lines={['Ready to build', <em key="w">what's next?</em>]}
        lede="Tell us where you want to go. We'll help you figure out what it takes to get there."
      >
        <div className="contact-actions">
          <PrimaryButton href={`mailto:${EMAIL}`}>Email us</PrimaryButton>
          <CopyEmail />
        </div>
      </PageHero>
      <section className="next section-pad">
        <div className="section-shell">
          <div className="next-head">
            <Eyebrow>WHAT HAPPENS NEXT</Eyebrow>
            <Lines lines={['Three steps', <em key="s">to a plan.</em>]} />
          </div>
          <ol className="next-steps">
            {nextSteps.map((step, i) => (
              <Reveal as="li" key={step.no} delay={i * 110}>
                <span>{step.no}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal>
            <Link className="pay-strip" href="/pay">
              <span>Already a client?</span>
              <strong>Pay an invoice</strong>
              <ArrowUpRight size={22} strokeWidth={1.3} />
            </Link>
          </Reveal>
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
