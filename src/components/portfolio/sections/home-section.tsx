'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  profile,
  heroMetrics,
  trustIndicators,
  capabilities,
  caseStudies,
  philosophy,
  careerHighlights,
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
import { MetricCard } from '@/components/portfolio/shared/metric-card'
import { Icon } from '@/components/portfolio/shared/icon'

type HomeSectionProps = {
  onNavigate?: (view: ViewId) => void
}

export default function HomeSection({ onNavigate }: HomeSectionProps) {
  return (
    <div className="flex flex-col">
      <Hero onNavigate={onNavigate} />
      <Capabilities />
      <FeaturedCaseStudies onNavigate={onNavigate} />
      <Philosophy />
      <CareerTimeline />
      <ContactCTA onNavigate={onNavigate} />
    </div>
  )
}

/* 1. Hero — tighter, trust tech folded in */
function Hero({ onNavigate }: { onNavigate?: (view: ViewId) => void }) {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden border-b">
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-50" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_50%_0%,oklch(0.55_0.20_27/0.08),transparent_70%)]"
      />

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[76vh] flex-col justify-center py-16 sm:py-20">
          <Reveal>
            <Eyebrow>Enterprise Application Architect</Eyebrow>
          </Reveal>

          <Reveal delay={0.05}>
            <h1
              id="hero-heading"
              className="mt-5 text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl"
            >
              {profile.tagline}
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.supporting}
            </p>
          </Reveal>

          {/* CTAs */}
          <Reveal delay={0.15}>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button size="lg" onClick={() => onNavigate?.('case-studies')} className="group">
                View Case Studies
                <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => onNavigate?.('expertise')}>
                Explore Expertise
              </Button>
            </div>
          </Reveal>

          {/* Hero metrics */}
          <Reveal delay={0.2} className="mt-12 sm:mt-14">
            <motion.dl
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4"
            >
              {heroMetrics.map((m, i) => (
                <motion.div key={m.label} variants={staggerItem}>
                  <MetricCard
                    value={m.value}
                    label={m.label}
                    sub={m.sub}
                    accent={i === 0}
                    className="h-full"
                  />
                </motion.div>
              ))}
            </motion.dl>
          </Reveal>

          {/* Trust tech — folded inline, compact */}
          <Reveal delay={0.25}>
            <div className="mt-10 flex flex-wrap items-center gap-x-2 gap-y-2 border-t pt-6">
              <span className="mr-1 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                Stack
              </span>
              {trustIndicators.map((t) => (
                <span
                  key={t}
                  className="font-mono text-xs text-foreground/70 sm:text-[13px]"
                >
                  {t}
                </span>
              )).reduce<React.ReactNode[]>((acc, el, i, arr) => {
                acc.push(el)
                if (i < arr.length - 1) {
                  acc.push(
                    <span key={`sep-${i}`} aria-hidden className="text-border">
                      ·
                    </span>
                  )
                }
                return acc
              }, [])}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* 2. Enterprise capabilities — cleaner cards, no separator */
function Capabilities() {
  return (
    <Section id="capabilities" className="border-t">
      <SectionHeader
        eyebrow="Capabilities"
        title="What I architect, build, and operate"
        description="End-to-end ownership across the Oracle stack — from schema and PL/SQL to APEX, integration, DevOps, and security."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="mt-10 grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {capabilities.map((c) => (
          <motion.div key={c.title} variants={staggerItem}>
            <Card className="group h-full gap-0 p-5 transition-colors hover:border-accent/40 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border bg-primary/5 text-primary transition-colors group-hover:bg-accent/10 group-hover:text-accent">
                  <Icon name={c.icon} className="h-[18px] w-[18px]" />
                </span>
                <h3 className="text-base font-semibold leading-tight text-foreground">
                  {c.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {c.description}
              </p>
              <ul className="mt-4 space-y-1.5">
                {c.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-[13px] text-foreground/80">
                    <span
                      aria-hidden
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                    />
                    <span className="leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}

/* 3. Featured case studies */
function FeaturedCaseStudies({
  onNavigate,
}: {
  onNavigate?: (view: ViewId) => void
}) {
  const featuredCases = caseStudies.slice(0, 2)

  return (
    <Section id="featured-work" className="border-t bg-muted/30">
      <SectionHeader
        eyebrow="Selected Work"
        title="Enterprise case studies"
        description="Two recent engagements. Full architecture, decisions, and impact analysis live on the case studies view."
      />

      <div className="mt-10 grid gap-5 lg:gap-6 lg:grid-cols-2">
        {featuredCases.map((cs, idx) => (
          <Reveal key={cs.id} delay={idx * 0.1}>
            <article className="flex h-full flex-col overflow-hidden rounded-xl border bg-card">
              <header className="border-b bg-primary/[0.025] px-5 py-4 sm:px-6 sm:py-5">
                <div className="flex items-center justify-between gap-3">
                  <Badge variant="secondary" className="font-mono text-[11px] uppercase tracking-wider">
                    {cs.domain}
                  </Badge>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {cs.scale.split(' · ')[0]}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold leading-tight tracking-tight sm:text-xl">
                  {cs.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {cs.summary}
                </p>
              </header>

              <div className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
                {cs.metrics.map((m) => (
                  <div key={m.label} className="bg-card px-4 py-3.5">
                    <div className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                      {m.value}
                    </div>
                    <div className="mt-0.5 text-[11px] leading-tight text-muted-foreground">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-1 flex-col gap-4 px-5 py-4 sm:px-6 sm:py-5">
                <div>
                  <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    My role
                  </div>
                  <ul className="flex flex-wrap gap-1.5">
                    {cs.role.map((r) => (
                      <li key={r}>
                        <Badge variant="outline" className="font-medium">
                          {r}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onNavigate?.('case-studies')}
                  className="mt-auto flex items-center gap-1.5 pt-1 text-sm font-medium text-accent transition-opacity hover:opacity-80"
                >
                  Read the full case study
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8 flex justify-center">
        <Button variant="outline" size="lg" onClick={() => onNavigate?.('case-studies')}>
          See all case studies
          <ArrowRight />
        </Button>
      </Reveal>
    </Section>
  )
}

/* 4. Architecture philosophy */
function Philosophy() {
  return (
    <Section id="philosophy" className="border-t">
      <SectionHeader
        eyebrow="Philosophy"
        title={philosophy.headline}
        description="Six principles I hold to on every engagement — because enterprise systems outlive teams and hype cycles."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="mt-10 grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {philosophy.principles.map((p) => (
          <motion.div key={p.title} variants={staggerItem}>
            <Card className="h-full gap-2.5 p-5 transition-colors hover:border-accent/40">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border bg-accent/10 text-accent">
                  <Icon name={p.icon} className="h-4 w-4" />
                </span>
                <h3 className="text-[15px] font-semibold leading-tight">
                  {p.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {p.body}
              </p>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}

/* 5. Career highlights timeline */
function CareerTimeline() {
  return (
    <Section id="career" className="border-t bg-muted/30">
      <SectionHeader
        eyebrow="Career"
        title="Eleven years architecting enterprise systems"
        description="From PL/SQL foundations to enterprise application architecture — each step adding scope and operational ownership."
      />

      <div className="mt-10 sm:mt-12">
        <ol className="relative">
          <span
            aria-hidden
            className="absolute left-[calc(3.5rem-1px)] top-2 bottom-2 hidden w-px bg-border sm:block"
          />

          {careerHighlights.map((item, idx) => (
            <Reveal key={item.year} delay={idx * 0.05}>
              <li className="relative flex flex-col gap-3 pb-6 last:pb-0 sm:flex-row sm:gap-8">
                <div className="flex items-center gap-3 sm:w-28 sm:shrink-0 sm:flex-col sm:items-end sm:gap-1">
                  <span className="font-mono text-xl font-semibold tabular-nums text-accent sm:text-2xl">
                    {item.year}
                  </span>
                  <span
                    aria-hidden
                    className="hidden h-2.5 w-2.5 rounded-full border-2 border-accent bg-background sm:block"
                  />
                </div>

                <div className="flex-1 rounded-xl border bg-card p-5 transition-colors hover:border-accent/40">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h3 className="text-base font-semibold leading-tight text-foreground">
                      {item.title}
                    </h3>
                    <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {item.org}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  )
}

/* 6. Contact CTA */
function ContactCTA({ onNavigate }: { onNavigate?: (view: ViewId) => void }) {
  return (
    <Section id="contact" className="border-t">
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border bg-primary px-6 py-12 text-primary-foreground sm:px-12 sm:py-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-grid opacity-[0.08]"
          />

          <div className="relative mx-auto max-w-2xl text-center">
            <Eyebrow className="justify-center text-accent">Let&apos;s talk</Eyebrow>
            <h2 className="mt-4 text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl md:text-4xl">
              Let&apos;s architect your next mission-critical system.
            </h2>
            <p className="mt-4 text-pretty text-[15px] leading-relaxed text-primary-foreground/80 sm:text-base">
              {profile.availability}. I take on a small number of engagements where rigor and
              operational ownership are valued over speed theater.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                size="lg"
                className="group w-full bg-accent text-accent-foreground hover:bg-accent/90 sm:w-auto"
                asChild
              >
                <a href={`mailto:${profile.email}`}>
                  <Mail className="h-4 w-4" />
                  Start a conversation
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground sm:w-auto"
                onClick={() => onNavigate?.('case-studies')}
              >
                Review the work
                <ArrowRight />
              </Button>
            </div>

            <p className="mt-5 font-mono text-xs text-primary-foreground/70 sm:text-sm">
              {profile.email}
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
