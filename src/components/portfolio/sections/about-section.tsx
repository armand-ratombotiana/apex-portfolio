'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
  profile,
  aboutBio,
  philosophy,
  type ViewId,
} from '@/lib/portfolio-data'
import {
  Section,
  SectionHeader,
  Eyebrow,
  Reveal,
  staggerContainer,
  staggerItem,
} from '@/components/portfolio/shared/section'
import { Icon } from '@/components/portfolio/shared/icon'

type AboutSectionProps = {
  /** Optional app-shell navigation hook. */
  onNavigate?: (view: ViewId) => void
}

/**
 * AboutSection — the "About" view. Renders a header, executive biography,
 * problem-solving methodology, leadership approach, an engineering-principles
 * recap, and a closing credibility statement with a subtle case-studies CTA.
 */
export default function AboutSection({ onNavigate }: AboutSectionProps) {
  return (
    <div className="flex flex-col">
      <AboutHeader />
      <Biography />
      <Methodology />
      <Leadership />
      <PrinciplesRecap />
      <ClosingCTA onNavigate={onNavigate} />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 1. Header                                                                   */
/* -------------------------------------------------------------------------- */

function AboutHeader() {
  return (
    <section
      aria-labelledby="about-heading"
      className="relative isolate overflow-hidden border-b"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-dot mask-fade-b opacity-50"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_40%_at_50%_0%,oklch(0.55_0.20_27/0.08),transparent_70%)]"
      />

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-center py-20 sm:py-28">
          <Reveal>
            <Eyebrow>About</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h1
              id="about-heading"
              className="mt-6 max-w-4xl text-balance text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl"
            >
              An enterprise architect who designs systems that solve complex
              operational problems.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-pretty text-lg font-medium leading-relaxed text-foreground sm:text-xl">
              {aboutBio.lead}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <div className="flex items-center gap-2">
                <dt className="text-muted-foreground">Role</dt>
                <dd className="font-medium text-foreground">{profile.role}</dd>
              </div>
              <div className="flex items-center gap-2">
                <dt className="text-muted-foreground">Location</dt>
                <dd className="font-medium text-foreground">
                  {profile.location}
                </dd>
              </div>
              <div className="flex items-center gap-2">
                <dt className="text-muted-foreground">Experience</dt>
                <dd className="font-medium text-foreground">
                  {profile.yearsExperience} years
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/* 2. Executive biography                                                      */
/* -------------------------------------------------------------------------- */

function Biography() {
  return (
    <Section className="border-t">
      <Reveal>
        <div className="mx-auto max-w-3xl">
          <Eyebrow>Executive biography</Eyebrow>
          <div className="mt-6 space-y-6">
            {aboutBio.paragraphs.map((para, i) => (
              <p
                key={i}
                className="text-pretty text-lg leading-relaxed text-foreground sm:text-xl sm:leading-relaxed"
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  )
}

/* -------------------------------------------------------------------------- */
/* 3. Problem-solving methodology                                              */
/* -------------------------------------------------------------------------- */

function Methodology() {
  return (
    <Section id="methodology" className="border-t bg-muted/30">
      <SectionHeader
        eyebrow="Methodology"
        title="How I deliver enterprise systems"
        description="A disciplined five-step process that has held up across workforce, financial, and field-operations platforms. Each step is owned — not delegated."
      />

      <ol className="mt-12 sm:mt-16">
        {aboutBio.methodology.map((step, idx) => (
          <Reveal key={step.step} delay={idx * 0.05}>
            <li className="relative flex gap-5 pb-8 last:pb-0 sm:gap-8 sm:pb-10">
              {/* Step number block */}
              <div className="flex flex-col items-center">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border bg-card font-mono text-2xl font-semibold tabular-nums text-accent sm:h-16 sm:w-16 sm:text-3xl">
                  {step.step}
                </div>
                {idx < aboutBio.methodology.length - 1 && (
                  <span
                    aria-hidden
                    className="mt-2 w-px flex-1 bg-gradient-to-b from-accent/40 to-border"
                  />
                )}
              </div>

              {/* Step content */}
              <div className="flex-1 pb-2">
                <h3 className="text-lg font-semibold leading-tight text-foreground sm:text-xl">
                  {step.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {step.body}
                </p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

/* -------------------------------------------------------------------------- */
/* 4. Leadership approach                                                      */
/* -------------------------------------------------------------------------- */

function Leadership() {
  return (
    <Section id="leadership" className="border-t">
      <SectionHeader
        eyebrow="Leadership"
        title="How I lead technical teams"
        description="Architecture is half the job. The other half is making the team better — through explicit decisions, principled review, and a relentless focus on business outcomes."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="mt-12 grid gap-4 sm:gap-6 md:grid-cols-3"
      >
        {aboutBio.leadership.map((l) => (
          <motion.div key={l.title} variants={staggerItem}>
            <Card className="group h-full gap-4 p-6 transition-colors hover:border-accent/40">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border bg-accent/10 text-accent transition-colors group-hover:bg-accent/20">
                <Icon name={l.icon} className="h-5 w-5" />
              </span>
              <h3 className="text-base font-semibold leading-tight text-foreground sm:text-lg">
                {l.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {l.body}
              </p>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}

/* -------------------------------------------------------------------------- */
/* 5. Engineering principles recap (compact)                                   */
/* -------------------------------------------------------------------------- */

function PrinciplesRecap() {
  return (
    <Section id="principles" className="border-t bg-muted/30">
      <SectionHeader
        eyebrow="Principles"
        title="The engineering principles I hold to"
        description="A compact recap of the philosophy that governs every system I touch — from schema to deployment."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="mt-12 grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {philosophy.principles.map((p) => (
          <motion.div key={p.title} variants={staggerItem}>
            <div className="flex h-full items-start gap-3 rounded-lg border bg-card p-4 transition-colors hover:border-accent/40">
              <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border bg-primary/5 text-primary">
                <Icon name={p.icon} className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold leading-tight text-foreground">
                  {p.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}

/* -------------------------------------------------------------------------- */
/* 6. Closing credibility statement                                            */
/* -------------------------------------------------------------------------- */

function ClosingCTA({ onNavigate }: { onNavigate?: (view: ViewId) => void }) {
  return (
    <Section className="border-t">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <Separator className="mx-auto mb-10 w-16 bg-accent/60" />
          <p className="text-balance text-2xl font-semibold leading-snug tracking-tight text-foreground sm:text-3xl">
            Eleven years. Forty-plus applications. Thousands of enterprise users
            served by systems I designed, built, and operated end-to-end.
          </p>
          <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            The case studies are the proof. The architecture is the discipline.
            The delivery is the differentiator.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" onClick={() => onNavigate?.('case-studies')} className="group w-full sm:w-auto">
              View case studies
              <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => onNavigate?.('expertise')}
              className="w-full sm:w-auto"
            >
              Explore expertise
              <ArrowUpRight />
            </Button>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
