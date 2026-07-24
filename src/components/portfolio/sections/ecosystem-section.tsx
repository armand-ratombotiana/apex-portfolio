'use client'

import * as React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Database,
  Layout,
  Server,
  Container,
  ShieldCheck,
  Network,
  MonitorSmartphone,
  Layers,
  Sparkles,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react'
import { techEcosystem, profile } from '@/lib/portfolio-data'
import {
  Section,
  SectionHeader,
  Eyebrow,
  Reveal,
  staggerContainer,
  staggerItem,
} from '@/components/portfolio/shared/section'
import { TechChip } from '@/components/portfolio/shared/decision-card'
import { cn } from '@/lib/utils'

const localIconMap: Record<string, LucideIcon> = {
  Database,
  Layout,
  Server,
  Container,
  ShieldCheck,
  Network,
  MonitorSmartphone,
}

function CategoryIcon({ name, className }: { name: string; className?: string }) {
  const Cmp = localIconMap[name] ?? Layers
  return <Cmp className={className} />
}

export default function EcosystemSection() {
  const [active, setActive] = React.useState<string>(techEcosystem[0].id)
  const current = techEcosystem.find((c) => c.id === active) ?? techEcosystem[0]

  return (
    <Section id="ecosystem" className="relative overflow-hidden">
      {/* Decorative background grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />

      {/* ── Header ────────────────────────────────────────────── */}
      <SectionHeader
        eyebrow="Technology Ecosystem"
        title={
          <span className="text-balance">
            The integrated stack behind{' '}
            <span className="text-accent">enterprise systems</span>
          </span>
        }
        description="These technologies form a cohesive platform, not a checklist. Each layer reinforces the next — the schema encodes the business, PL/SQL centralizes the logic, ORDS exposes governed contracts, APEX projects the system to users, and CI/CD keeps the whole thing safe to change."
      />

      {/* ── Interactive category map ──────────────────────────── */}
      <Reveal className="mt-12">
        <div className="overflow-hidden rounded-2xl border bg-card/60 shadow-sm backdrop-blur-sm">
          <div className="grid lg:grid-cols-[280px_1fr]">
            {/* Sidebar / tabs */}
            <nav
              aria-label="Technology categories"
              className="border-b bg-muted/30 lg:border-b-0 lg:border-r"
            >
              {/* Mobile: horizontal scroll pills */}
              <div
                role="tablist"
                aria-orientation="horizontal"
                className="flex gap-1.5 overflow-x-auto p-3 lg:hidden scrollbar-thin"
              >
                {techEcosystem.map((cat) => {
                  const isActive = cat.id === active
                  return (
                    <button
                      key={cat.id}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActive(cat.id)}
                      className={cn(
                        'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                        isActive
                          ? 'border-accent/40 bg-accent/10 text-accent'
                          : 'border-border bg-card text-muted-foreground hover:text-foreground'
                      )}
                    >
                      <CategoryIcon name={cat.icon} className="h-3.5 w-3.5" />
                      {cat.label}
                    </button>
                  )
                })}
              </div>

              {/* Desktop: vertical list */}
              <ul
                role="tablist"
                aria-orientation="vertical"
                className="hidden p-3 lg:block"
              >
                {techEcosystem.map((cat, idx) => {
                  const isActive = cat.id === active
                  return (
                    <li key={cat.id}>
                      <button
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActive(cat.id)}
                        className={cn(
                          'group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors',
                          isActive
                            ? 'bg-primary/5 text-foreground'
                            : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                        )}
                      >
                        {/* Active indicator bar */}
                        <span
                          aria-hidden
                          className={cn(
                            'absolute left-0 top-1/2 h-7 w-0.5 -translate-y-1/2 rounded-full bg-accent transition-opacity',
                            isActive ? 'opacity-100' : 'opacity-0'
                          )}
                        />
                        <span
                          className={cn(
                            'flex h-8 w-8 shrink-0 items-center justify-center rounded-md border transition-colors',
                            isActive
                              ? 'border-accent/40 bg-accent/10 text-accent'
                              : 'border-border bg-card text-muted-foreground group-hover:text-foreground'
                          )}
                        >
                          <CategoryIcon name={cat.icon} className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium">
                            {cat.label}
                          </span>
                          <span className="block text-[11px] text-muted-foreground/80">
                            {cat.technologies.length} technologies
                          </span>
                        </span>
                        <span
                          aria-hidden
                          className={cn(
                            'font-mono text-[10px] tabular-nums text-muted-foreground/60 transition-opacity',
                            isActive ? 'opacity-100' : 'opacity-0'
                          )}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </nav>

            {/* Main content panel */}
            <div className="min-h-[420px] p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Panel header */}
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                        <CategoryIcon name={current.icon} className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                            {current.label}
                          </h3>
                          <span className="rounded-md border border-border bg-muted/40 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                            {current.technologies.length} tools
                          </span>
                        </div>
                        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                          {current.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="my-6 h-px bg-border" />

                  {/* Tech cards grid */}
                  <motion.ul
                    variants={staggerContainer}
                    initial="hidden"
                    animate="show"
                    className="grid gap-3 sm:grid-cols-2"
                  >
                    {current.technologies.map((tech) => (
                      <motion.li
                        key={tech.name}
                        variants={staggerItem}
                        className="group relative overflow-hidden rounded-xl border bg-card p-4 transition-colors hover:border-accent/40"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-semibold text-foreground">
                            {tech.name}
                          </h4>
                          <span
                            aria-hidden
                            className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/60 transition-transform group-hover:scale-125"
                          />
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                          {tech.note}
                        </p>
                      </motion.li>
                    ))}
                  </motion.ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Reveal>

      {/* ── Full ecosystem overview ───────────────────────────── */}
      <Reveal className="mt-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <Eyebrow>Full landscape</Eyebrow>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight">
              All eight domains at a glance
            </h3>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            Tap any domain above to explore its tools in depth. Below is the
            complete landscape — bounded, deliberate, and proven in production.
          </p>
        </div>

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {techEcosystem.map((cat) => (
            <motion.li key={cat.id} variants={staggerItem}>
              <button
                onClick={() => {
                  setActive(cat.id)
                  if (typeof window !== 'undefined') {
                    document
                      .getElementById('ecosystem')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                }}
                className="group flex h-full w-full flex-col rounded-xl border bg-card p-5 text-left transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-muted/40 text-muted-foreground transition-colors group-hover:border-accent/40 group-hover:text-accent">
                    <CategoryIcon name={cat.icon} className="h-4 w-4" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground/40 transition-colors group-hover:text-accent" />
                </div>
                <h4 className="mt-3 text-sm font-semibold text-foreground">
                  {cat.label}
                </h4>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {cat.technologies.slice(0, 3).map((t) => (
                    <TechChip key={t.name} name={t.name} className="text-[10px]" />
                  ))}
                  {cat.technologies.length > 3 && (
                    <span className="inline-flex items-center rounded-md border border-dashed border-border px-2 py-1 font-mono text-[10px] text-muted-foreground">
                      +{cat.technologies.length - 3}
                    </span>
                  )}
                </div>
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </Reveal>

      {/* ── Stack philosophy band ─────────────────────────────── */}
      <Reveal className="mt-16">
        <div className="relative overflow-hidden rounded-2xl border bg-primary px-6 py-10 text-primary-foreground sm:px-10 sm:py-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-accent/20 blur-3xl"
          />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5">
              <Sparkles className="h-6 w-6 text-accent" />
            </div>
            <div className="max-w-3xl">
              <p className="text-lg font-medium leading-snug sm:text-xl">
                Every technology here is chosen for a reason —{' '}
                <span className="text-accent">fit for an enterprise context, not novelty.</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/70">
                The stack is deliberately bounded. Each tool earns its place by
                solving a real operational problem under real constraints: scale,
                auditability, maintainability, and a multi-year operating horizon.
                Anything that fails those tests stays out of the architecture.
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* ── Closing CTA ───────────────────────────────────────── */}
      <Reveal className="mt-12">
        <div className="flex flex-col items-start justify-between gap-4 border-t pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-muted-foreground">
            Want the rationale behind a specific choice?{' '}
            <span className="text-foreground">The decisions are documented, not improvised.</span>
          </p>
          <a
            href={`mailto:${profile.email}?subject=Ecosystem%20discussion`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
          >
            Discuss the stack
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </Reveal>
    </Section>
  )
}
