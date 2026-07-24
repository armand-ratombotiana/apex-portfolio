'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import {
  Building2,
  Users,
  TrendingUp,
  Cpu,
  AlertTriangle,
  CheckCircle2,
  GitBranch,
  Layers,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react'

import { cn } from '@/lib/utils'
import { caseStudies, profile, type CaseStudy } from '@/lib/portfolio-data'

import {
  Section,
  SectionHeader,
  Eyebrow,
  Reveal,
} from '@/components/portfolio/shared/section'
import { MetricCard } from '@/components/portfolio/shared/metric-card'
import {
  ArchitectureDiagram,
  FlowDiagram,
} from '@/components/portfolio/shared/architecture-diagram'
import {
  DecisionCard,
  TechChip,
} from '@/components/portfolio/shared/decision-card'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'

/* ---------- short titles for tab labels (kept type-safe via id map) ---------- */
const SHORT_TITLES: Record<CaseStudy['id'], string> = {
  'workforce-operations': 'Workforce Operations',
  'financial-reconciliation': 'Financial Reconciliation',
  'field-operations': 'Field Operations',
}

/* ---------- small reusable subheading ---------- */
function BlockHeading({
  icon: Icon,
  eyebrow,
  title,
  description,
}: {
  icon: LucideIcon
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="mb-6 flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <span className="flex size-9 items-center justify-center rounded-lg border bg-card text-accent">
          <Icon className="size-4" />
        </span>
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
            {eyebrow}
          </div>
          <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {title}
          </h3>
        </div>
      </div>
      {description && (
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      )}
    </div>
  )
}

/* ---------- Executive summary header card ---------- */
function ExecutiveSummary({ cs }: { cs: CaseStudy }) {
  return (
    <Card className="overflow-hidden">
      <CardContent className="flex flex-col gap-6">
        {/* top: domain + title + summary */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className="border-accent/40 bg-accent/10 text-accent"
            >
              <Building2 className="size-3" />
              {cs.domain}
            </Badge>
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Case Study · {cs.id}
            </span>
          </div>
          <h3 className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {cs.title}
          </h3>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {cs.summary}
          </p>
        </div>

        <Separator />

        {/* metrics row */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {cs.metrics.map((m, i) => (
            <MetricCard
              key={i}
              value={m.value}
              label={m.label}
              accent={i === 0}
              className="p-4"
            />
          ))}
        </div>

        <Separator />

        {/* scale + role rows */}
        <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:items-start">
          <div className="flex flex-col gap-1.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Scale
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <Layers className="size-4 shrink-0 text-accent" />
              {cs.scale}
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Role
            </div>
            <div className="flex flex-wrap gap-1.5">
              {cs.role.map((r) => (
                <Badge
                  key={r}
                  variant="secondary"
                  className="bg-primary/10 text-foreground"
                >
                  {r}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

/* ---------- Business challenge block ---------- */
function BusinessChallenge({ cs }: { cs: CaseStudy }) {
  return (
    <div>
      <BlockHeading
        icon={AlertTriangle}
        eyebrow="Problem Space"
        title="Business Challenge"
        description={cs.challenge}
      />
      <ul className="grid gap-2.5 sm:grid-cols-2">
        {cs.challengePoints.map((p, i) => (
          <li
            key={i}
            className="flex items-start gap-2.5 rounded-lg border bg-card p-3"
          >
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-500 dark:text-amber-400" />
            <span className="text-sm leading-relaxed text-foreground">{p}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ---------- My Role band ---------- */
function MyRole({ cs }: { cs: CaseStudy }) {
  return (
    <div className="rounded-xl border bg-primary/[0.03] p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <Users className="size-4 text-accent" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
            My Role
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {cs.role.map((r) => (
            <Badge
              key={r}
              className="border-accent/30 bg-accent/10 text-accent"
              variant="outline"
            >
              {r}
            </Badge>
          ))}
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Clear ownership across the lifecycle — from data model and architecture
        to release engineering and production operation.
      </p>
    </div>
  )
}

/* ---------- Architecture block ---------- */
function Architecture({ cs }: { cs: CaseStudy }) {
  // derive a horizontal flow view from the same layers (top 3 → bottom 3) for a
  // secondary "integration flow" angle when it adds value (>= 4 layers).
  const flowSteps = cs.architecture.layers.map((l) => ({
    label: l.node,
    sub: l.detail,
  }))

  return (
    <div>
      <BlockHeading
        icon={Layers}
        eyebrow="System Design"
        title="Architecture"
        description={cs.architecture.description}
      />
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div className="rounded-xl border bg-muted/20 p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Layered View
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">
              top → down
            </span>
          </div>
          <ArchitectureDiagram layers={cs.architecture.layers} />
        </div>
        <div className="flex flex-col gap-4">
          <div className="rounded-xl border bg-muted/20 p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Integration Flow
              </span>
              <span className="font-mono text-[10px] text-muted-foreground">
                left → right
              </span>
            </div>
            <FlowDiagram steps={flowSteps} />
          </div>
          <div className="rounded-xl border bg-card p-4 text-xs leading-relaxed text-muted-foreground">
            <span className="font-medium text-foreground">Reading guide:</span>{' '}
            the layered view shows the vertical separation of concerns —
            presentation, business logic, data, and integration. The horizontal
            flow view shows how a request traverses those layers end-to-end.
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- Technical decisions block ---------- */
function TechnicalDecisions({ cs }: { cs: CaseStudy }) {
  return (
    <div>
      <BlockHeading
        icon={GitBranch}
        eyebrow="ADR Record"
        title="Technical Decisions"
        description="Every significant decision recorded as an architectural decision record — options considered, the call made, the trade-off accepted, and the outcome in production."
      />
      <div className="flex flex-col gap-4">
        {cs.decisions.map((d, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <DecisionCard {...d} />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

/* ---------- Technology stack block ---------- */
function TechnologyStack({ cs }: { cs: CaseStudy }) {
  return (
    <div>
      <BlockHeading
        icon={Cpu}
        eyebrow="Tooling"
        title="Technology Stack"
        description="The concrete stack this system was built and operated on — enterprise Oracle at the core, modern delivery practices around it."
      />
      <div className="flex flex-wrap gap-2 rounded-xl border bg-card p-5">
        {cs.stack.map((s) => (
          <TechChip key={s} name={s} />
        ))}
      </div>
    </div>
  )
}

/* ---------- Impact block ---------- */
function Impact({ cs }: { cs: CaseStudy }) {
  return (
    <div>
      <BlockHeading
        icon={TrendingUp}
        eyebrow="Outcomes"
        title="Impact"
        description="Evidence of outcomes — measured in production, against the operational problem the system was built to solve."
      />
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-card">
          <CardContent className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-md bg-accent/10 text-accent">
                <TrendingUp className="size-4" />
              </span>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                  Business Impact
                </div>
                <div className="text-sm font-semibold text-foreground">
                  Outcomes that mattered to the operation
                </div>
              </div>
            </div>
            <ul className="flex flex-col gap-2.5">
              {cs.impactBusiness.map((b, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-sm leading-relaxed text-foreground">{b}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardContent className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Cpu className="size-4" />
              </span>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                  Technical Impact
                </div>
                <div className="text-sm font-semibold text-foreground">
                  Engineering outcomes & systemic properties
                </div>
              </div>
            </div>
            <ul className="flex flex-col gap-2.5">
              {cs.impactTechnical.map((t, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <Cpu className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span className="text-sm leading-relaxed text-foreground">{t}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
      <p className="mt-4 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground">
        Metrics reflect production outcomes — never invented.
      </p>
    </div>
  )
}

/* ---------- Single case study panel (rendered inside a tab) ---------- */
function CaseStudyPanel({ cs }: { cs: CaseStudy }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-10 pt-6 sm:gap-12"
    >
      <Reveal>
        <ExecutiveSummary cs={cs} />
      </Reveal>
      <Reveal>
        <BusinessChallenge cs={cs} />
      </Reveal>
      <Reveal>
        <MyRole cs={cs} />
      </Reveal>
      <Reveal>
        <Architecture cs={cs} />
      </Reveal>
      <Reveal>
        <TechnicalDecisions cs={cs} />
      </Reveal>
      <Reveal>
        <TechnologyStack cs={cs} />
      </Reveal>
      <Reveal>
        <Impact cs={cs} />
      </Reveal>
    </motion.div>
  )
}

/* ---------- Closing CTA ---------- */
function ClosingCTA() {
  return (
    <Reveal>
      <div className="relative mt-16 overflow-hidden rounded-2xl border bg-primary text-primary-foreground">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.06]" />
        <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-accent/20 blur-3xl" />
        <div className="relative flex flex-col items-start gap-6 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <Eyebrow className="text-accent-foreground/80">
              <span className="text-accent">Technical Discussion</span>
            </Eyebrow>
            <h3 className="mt-3 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
              Want the deeper technical walk-through?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
              These case studies are condensed. For any of them I can walk
              through the schema, the PL/SQL packages, the ADRs, the deployment
              pipeline, and the production telemetry — including the trade-offs
              that didn&apos;t make the summary.
            </p>
          </div>
          <Button
            size="lg"
            variant="secondary"
            className="shrink-0 bg-accent text-accent-foreground hover:bg-accent/90"
            asChild
          >
            <a href={`mailto:${profile.email}`}>
              Request a technical deep-dive
              <ArrowRight className="size-4" />
            </a>
          </Button>
        </div>
      </div>
    </Reveal>
  )
}

/* ---------- Default export: full Case Studies section ---------- */
export default function CaseStudiesSection() {
  const [active, setActive] = React.useState<CaseStudy['id']>(caseStudies[0].id)

  return (
    <Section id="case-studies" className="bg-background">
      <div className="flex flex-col gap-10">
        {/* 1. Page intro */}
        <SectionHeader
          eyebrow="Enterprise Case Studies"
          title="Systems architected, delivered, and operated at enterprise scale"
          description="Three representative engagements — each owned end-to-end across the full delivery lifecycle, from data model and architecture through release engineering and production operation."
        />
        <Reveal>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            These are not demos or prototypes. Every system below is in
            production use, owned from build through operate. Each case study
            documents the operational problem, the architecture, the decisions
            recorded, and the outcomes measured against the problem it was built
            to solve.
          </p>
        </Reveal>

        {/* 2. Case study selector + 3. full content panels */}
        <Reveal>
          <Tabs
            value={active}
            onValueChange={(v) => setActive(v as CaseStudy['id'])}
            className="gap-6"
          >
            <div className="overflow-x-auto pb-1 [scrollbar-width:thin]">
              <TabsList className="inline-flex w-max min-w-full">
                {caseStudies.map((cs) => (
                  <TabsTrigger
                    key={cs.id}
                    value={cs.id}
                    className="min-w-[180px] flex-1"
                  >
                    {SHORT_TITLES[cs.id]}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {caseStudies.map((cs) => (
              <TabsContent key={cs.id} value={cs.id} className="mt-2">
                <CaseStudyPanel cs={cs} />
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>

        {/* 4. Closing CTA */}
        <ClosingCTA />
      </div>
    </Section>
  )
}
