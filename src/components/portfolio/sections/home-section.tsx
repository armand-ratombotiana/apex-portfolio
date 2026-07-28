'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Sparkles,
  ChevronRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  profile,
  heroMetrics,
  trustIndicators,
  capabilities,
  caseStudies,
  philosophy,
  careerHighlights,
  techEcosystem,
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
import { TechChip } from '@/components/portfolio/shared/decision-card'
import { Icon } from '@/components/portfolio/shared/icon'

type HomeSectionProps = {
  /** Optional app-shell navigation hook. When provided, CTAs switch views. */
  onNavigate?: (view: ViewId) => void
}

/**
 * HomeSection — the landing view. Renders hero, trust indicators, capabilities,
 * featured case studies, philosophy, tech ecosystem preview, career timeline,
 * and a closing contact CTA. All copy is sourced from portfolio-data.
 */
export default function HomeSection({ onNavigate }: HomeSectionProps) {
  return (
    <div className="flex flex-col">
      <Hero onNavigate={onNavigate} />
      <TrustStrip />
      <Capabilities />
      <FeaturedCaseStudies onNavigate={onNavigate} />
      <Philosophy />
      <TechEcosystemPreview />
      <CareerTimeline />
      <ContactCTA onNavigate={onNavigate} />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 1. Hero                                                                     */
/* -------------------------------------------------------------------------- */

function Hero({ onNavigate }: { onNavigate?: (view: ViewId) => void }) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden border-b"
    >
      {/* Background pattern with radial mask fade */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-60"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,oklch(0.55_0.20_27/0.10),transparent_70%)]"
      />

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[88vh] flex-col justify-center py-20 sm:py-28">
          <Reveal>
            <Eyebrow>Enterprise Application Architect</Eyebrow>
          </Reveal>

          <Reveal delay={0.05}>
            <h1
              id="hero-heading"
              className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
            >
              {profile.tagline}
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
              {profile.supporting}
            </p>
          </Reveal>

          {/* Subrole pills */}
          <Reveal delay={0.15}>
            <ul
              aria-label="Areas of expertise"
              className="mt-6 flex flex-wrap gap-2"
            >
              {profile.subroles.map((role) => (
                <li key={role}>
                  <span className="inline-flex items-center rounded-full border bg-card/70 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm">
                    {role}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* CTAs */}
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                size="lg"
                onClick={() => onNavigate?.('case-studies')}
                className="group"
              >
                View Case Studies
                <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => onNavigate?.('expertise')}
              >
                Explore Expertise
              </Button>
            </div>
          </Reveal>

          {/* Hero metrics — 2x2 mobile / 4-col desktop */}
          <Reveal delay={0.25} className="mt-12 sm:mt-16">
            <motion.dl
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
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
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/* 2. Trust indicators strip                                                   */
/* -------------------------------------------------------------------------- */

function TrustStrip() {
  return (
    <Section className="py-12 sm:py-16">
      <Reveal>
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <Sparkles className="h-4 w-4 text-accent" aria-hidden />
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Technology I architect with
            </p>
          </div>
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-3">
            {trustIndicators.map((t, i) => (
              <li key={t} className="flex items-center gap-3">
                <span className="font-mono text-sm text-foreground sm:text-base">
                  {t}
                </span>
                {i < trustIndicators.length - 1 && (
                  <span
                    aria-hidden
                    className="hidden h-4 w-px bg-border sm:inline-block"
                  />
                )}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  )
}

/* -------------------------------------------------------------------------- */
/* 3. Enterprise capabilities                                                  */
/* -------------------------------------------------------------------------- */

function Capabilities() {
  return (
    <Section id="capabilities" className="border-t">
      <SectionHeader
        eyebrow="Capabilities"
        title="What I architect, build, and operate"
        description="End-to-end ownership across the Oracle stack — from schema and PL/SQL to APEX delivery, integration, DevOps, and security."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="mt-12 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {capabilities.map((c) => (
          <motion.div key={c.title} variants={staggerItem}>
            <Card className="group h-full gap-0 p-6 transition-colors hover:border-accent/40">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border bg-primary/5 text-primary transition-colors group-hover:bg-accent/10 group-hover:text-accent">
                  <Icon name={c.icon} className="h-5 w-5" />
                </span>
                <h3 className="text-base font-semibold leading-tight text-foreground sm:text-lg">
                  {c.title}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {c.description}
              </p>
              <Separator className="my-4" />
              <ul className="space-y-2">
                {c.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2 text-sm text-foreground"
                  >
                    <ChevronRight
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                      aria-hidden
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

/* -------------------------------------------------------------------------- */
/* 4. Featured case studies                                                    */
/* -------------------------------------------------------------------------- */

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
        description="A preview of two recent engagements. Full architecture, ADR-style decisions, and impact analysis live on the case studies view."
      />

      <div className="mt-12 grid gap-6 lg:gap-8 lg:grid-cols-2">
        {featuredCases.map((cs, idx) => (
          <Reveal key={cs.id} delay={idx * 0.1}>
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border bg-card">
              {/* Header band */}
              <header className="border-b bg-primary/[0.03] px-6 py-5">
                <div className="flex items-center justify-between gap-3">
                  <Badge
                    variant="secondary"
                    className="font-mono text-[11px] uppercase tracking-wider"
                  >
                    {cs.domain}
                  </Badge>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {cs.scale.split(' · ')[0]}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-semibold leading-tight tracking-tight sm:text-2xl">
                  {cs.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {cs.summary}
                </p>
              </header>

              {/* Metrics row */}
              <div className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
                {cs.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="bg-card px-4 py-4"
                  >
                    <div className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                      {m.value}
                    </div>
                    <div className="mt-1 text-[11px] leading-tight text-muted-foreground">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Roles */}
              <div className="flex flex-1 flex-col gap-4 px-6 py-5">
                <div>
                  <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    My role
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {cs.role.map((r) => (
                      <li key={r}>
                        <Badge variant="outline" className="font-medium">
                          {r}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto flex items-center gap-2 pt-2 text-sm text-accent">
                  <span className="font-medium">Read the full case study</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 flex justify-center">
        <Button variant="outline" size="lg" onClick={() => onNavigate?.('case-studies')}>
          See all case studies
          <ArrowRight />
        </Button>
      </Reveal>
    </Section>
  )
}

/* -------------------------------------------------------------------------- */
/* 5. Architecture philosophy                                                  */
/* -------------------------------------------------------------------------- */

function Philosophy() {
  return (
    <Section id="philosophy" className="border-t">
      <SectionHeader
        eyebrow="Philosophy"
        title={philosophy.headline}
        description="Six principles I hold to on every engagement — because enterprise systems outlive teams, frameworks, and hype cycles."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="mt-12 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {philosophy.principles.map((p) => (
          <motion.div key={p.title} variants={staggerItem}>
            <Card className="h-full gap-3 p-5 transition-colors hover:border-accent/40 sm:p-6">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border bg-accent/10 text-accent">
                  <Icon name={p.icon} className="h-4 w-4" />
                </span>
                <h3 className="text-base font-semibold leading-tight">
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

/* -------------------------------------------------------------------------- */
/* 6. Technology ecosystem preview                                             */
/* -------------------------------------------------------------------------- */

function TechEcosystemPreview() {
  // Keep the preview compact: 4 representative categories.
  const previewCategories = techEcosystem.slice(0, 4)

  return (
    <Section id="tech-preview" className="border-t bg-muted/30">
      <SectionHeader
        eyebrow="Technology Ecosystem"
        title="The stack behind the systems"
        description="A condensed view of the categories I work in daily. The full ecosystem breakdown lives on the Tech Ecosystem view."
      />

      <div className="mt-12 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {previewCategories.map((cat, idx) => (
          <Reveal key={cat.id} delay={idx * 0.06}>
            <div className="flex h-full flex-col rounded-xl border bg-card p-5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border bg-primary/5 text-primary">
                  <Icon name={cat.icon} className="h-4 w-4" />
                </span>
                <h3 className="text-sm font-semibold leading-tight">
                  {cat.label}
                </h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {cat.technologies.slice(0, 4).map((tech) => (
                  <TechChip key={tech.name} name={tech.name} />
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* -------------------------------------------------------------------------- */
/* 7. Career highlights timeline                                               */
/* -------------------------------------------------------------------------- */

function CareerTimeline() {
  return (
    <Section id="career" className="border-t">
      <SectionHeader
        eyebrow="Career"
        title="Eleven years architecting enterprise systems"
        description="A progression from PL/SQL foundations to enterprise application architecture — each step adding scope, ownership, and operational accountability."
      />

      <div className="mt-12 sm:mt-16">
        <ol className="relative">
          {/* Vertical connecting line */}
          <span
            aria-hidden
            className="absolute left-[calc(3.5rem-1px)] top-2 bottom-2 hidden w-px bg-border sm:block"
          />

          {careerHighlights.map((item, idx) => (
            <Reveal key={item.year} delay={idx * 0.05}>
              <li className="relative flex flex-col gap-3 pb-8 last:pb-0 sm:flex-row sm:gap-8">
                {/* Year (left rail on desktop, header on mobile) */}
                <div className="flex items-center gap-3 sm:w-28 sm:shrink-0 sm:flex-col sm:items-end sm:gap-1">
                  <span className="font-mono text-2xl font-semibold tabular-nums text-accent sm:text-3xl">
                    {item.year}
                  </span>
                  {/* Node dot — desktop only */}
                  <span
                    aria-hidden
                    className="hidden h-2.5 w-2.5 rounded-full border-2 border-accent bg-background sm:block"
                  />
                </div>

                {/* Content card */}
                <div className="flex-1 rounded-xl border bg-card p-5 transition-colors hover:border-accent/40 sm:p-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h3 className="text-base font-semibold leading-tight text-foreground sm:text-lg">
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

/* -------------------------------------------------------------------------- */
/* 8. Contact CTA                                                              */
/* -------------------------------------------------------------------------- */

function ContactCTA({ onNavigate }: { onNavigate?: (view: ViewId) => void }) {
  return (
    <Section id="contact" className="border-t">
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border bg-primary px-6 py-12 text-primary-foreground sm:px-12 sm:py-16">
          {/* Accent decorative shapes */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-12 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-grid opacity-[0.08]"
          />

          <div className="relative mx-auto max-w-3xl text-center">
            <Eyebrow className="justify-center text-accent">Let&apos;s talk</Eyebrow>
            <h2 className="mt-5 text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl">
              Let&apos;s architect your next mission-critical system.
            </h2>
            <p className="mt-5 text-pretty text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
              {profile.availability}. I take on a small number of enterprise
              architecture and technical lead engagements where ownership,
              rigor, and operational accountability are valued over speed
              theater.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                size="lg"
                variant="secondary"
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

            <p className="mt-6 font-mono text-sm text-primary-foreground/70">
              {profile.email}
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
