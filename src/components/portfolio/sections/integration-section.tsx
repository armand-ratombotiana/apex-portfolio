'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import {
  Network,
  Shield,
  KeyRound,
  RefreshCw,
  Lock,
  Server,
  AlertCircle,
  CheckCircle2,
  Cloud,
  Database,
  GitBranch,
  ArrowRight,
  Workflow,
  Fingerprint,
  Inbox,
  Layers,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import {
  Section,
  SectionHeader,
  Eyebrow,
  Reveal,
  staggerContainer,
  staggerItem,
} from '@/components/portfolio/shared/section'
import { CodeBlock, TechChip } from '@/components/portfolio/shared/decision-card'
import { integrationExpertise, profile } from '@/lib/portfolio-data'

/* ────────────────────────────────────────────────────────────────────────── */
/*  Integration topology — layered enterprise connectivity diagram            */
/* ────────────────────────────────────────────────────────────────────────── */

type TopologyNode = {
  label: string
  detail: string
  icon: React.ComponentType<{ className?: string }>
  tone?: 'client' | 'gateway' | 'rest' | 'logic' | 'data' | 'side'
}

function TopologyCard({ node, index }: { node: TopologyNode; index: number }) {
  const toneStyles: Record<NonNullable<TopologyNode['tone']>, string> = {
    client: 'border-primary/30 bg-primary/5',
    gateway: 'border-accent/40 bg-accent/5',
    rest: 'border-primary/30 bg-card',
    logic: 'border-border bg-card',
    data: 'border-primary/50 bg-primary/10',
    side: 'border-dashed border-muted-foreground/40 bg-muted/30',
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'relative rounded-xl border p-4 shadow-sm transition-colors hover:border-accent/50',
        toneStyles[node.tone ?? 'rest']
      )}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border bg-background/80">
          <node.icon className="h-4 w-4 text-accent" />
        </div>
        <div className="min-w-0">
          <div className="font-mono text-sm font-semibold text-foreground">{node.label}</div>
          <div className="mt-0.5 text-xs text-muted-foreground">{node.detail}</div>
        </div>
      </div>
    </motion.div>
  )
}

function Connector({ label, vertical = false }: { label?: string; vertical?: boolean }) {
  if (vertical) {
    return (
      <div className="flex items-center justify-center py-1.5" aria-hidden>
        <div className="flex flex-col items-center gap-1">
          <div className="h-3 w-px bg-muted-foreground/40" />
          {label && <span className="text-[10px] uppercase tracking-wider text-muted-foreground/70">{label}</span>}
          <div className="h-3 w-px bg-muted-foreground/40" />
        </div>
      </div>
    )
  }
  return (
    <div className="flex items-center justify-center py-1.5" aria-hidden>
      <div className="flex items-center gap-1.5 text-muted-foreground/40">
        <div className="h-px w-6 bg-muted-foreground/40" />
        {label && <span className="text-[10px] uppercase tracking-wider">{label}</span>}
        <div className="h-px w-6 bg-muted-foreground/40" />
      </div>
    </div>
  )
}

function IntegrationTopology() {
  const clients: TopologyNode[] = [
    { label: 'APEX Web App', detail: 'SSO-authenticated browser sessions', icon: Layers, tone: 'client' },
    { label: 'Mobile / Field', detail: 'OAuth-secured REST clients', icon: Cloud, tone: 'client' },
    { label: 'Partner APIs', detail: 'Client-credentials machine flow', icon: GitBranch, tone: 'client' },
    { label: 'Batch Jobs', detail: 'Scheduled integrations & ETL', icon: RefreshCw, tone: 'client' },
  ]

  return (
    <div className="overflow-hidden rounded-2xl border bg-background/60 p-4 sm:p-6">
      {/* diagram canvas */}
      <div className="grid gap-4 lg:grid-cols-[1fr_220px] lg:gap-6">
        {/* main spine */}
        <div className="flex flex-col">
          {/* clients row */}
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Clients & External Systems
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {clients.map((n, i) => (
              <TopologyCard key={n.label} node={n} index={i} />
            ))}
          </div>

          <Connector label="HTTPS / mTLS" />

          {/* gateway */}
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
            Identity & Access Tier
          </div>
          <TopologyCard
            index={4}
            node={{
              label: 'OAuth 2.0 Gateway · API Gateway',
              detail: 'Token issuance, rate-limit, route, validate JWT',
              icon: Shield,
              tone: 'gateway',
            }}
          />

          <Connector label="authorized request" />

          {/* ORDS */}
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Oracle REST Data Services
          </div>
          <TopologyCard
            index={5}
            node={{
              label: 'ORDS REST Layer · /ords/r/{schema}/v1/*',
              detail: 'Versioned modules · resource templates · JSON',
              icon: Network,
              tone: 'rest',
            }}
          />

          <Connector label="PL/SQL handler" />

          {/* logic */}
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Business Logic Tier
          </div>
          <TopologyCard
            index={6}
            node={{
              label: 'PL/SQL Handler Packages',
              detail: 'API_OPS · API_AUTHZ · API_VALIDATIONS · audit',
              icon: Workflow,
              tone: 'logic',
            }}
          />

          <Connector label="SQL · row-level security" />

          {/* data */}
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
            System of Record
          </div>
          <TopologyCard
            index={7}
            node={{
              label: 'Oracle Database 19c / 23ai',
              detail: 'Schema · VPD policies · FGA audit · indexes',
              icon: Database,
              tone: 'data',
            }}
          />
        </div>

        {/* side rail — identity + legacy adapters */}
        <div className="flex flex-col gap-4 border-t pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <div>
            <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Identity Provider
            </div>
            <TopologyCard
              index={8}
              node={{
                label: 'LDAP / SSO (OIDC)',
                detail: 'Directory-backed federation into APEX & ORDS',
                icon: KeyRound,
                tone: 'side',
              }}
            />
          </div>
          <div>
            <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Legacy Adapters
            </div>
            <TopologyCard
              index={9}
              node={{
                label: 'Anti-Corruption Layer',
                detail: 'SOAP / file / DB-link adapters → canonical model',
                icon: GitBranch,
                tone: 'side',
              }}
            />
          </div>
          <div>
            <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Resilience
            </div>
            <TopologyCard
              index={10}
              node={{
                label: 'Circuit Breaker · DLQ',
                detail: 'Retry, backoff, dead-letter, idempotent consumers',
                icon: RefreshCw,
                tone: 'side',
              }}
            />
          </div>
        </div>
      </div>

      {/* legend */}
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-4 text-[11px] text-muted-foreground">
        <span className="font-semibold uppercase tracking-wider">Legend</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm border border-primary/40 bg-primary/10" /> Client
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm border border-accent/50 bg-accent/10" /> Security
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm border border-border bg-card" /> Compute
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm border border-primary/60 bg-primary/20" /> Data
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm border border-dashed border-muted-foreground/50 bg-muted/40" /> Cross-cutting
        </span>
      </div>
    </div>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Identity & security band                                                  */
/* ────────────────────────────────────────────────────────────────────────── */

function IdentityBand() {
  const flow: { label: string; sub: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { label: 'User / Service', sub: 'Credentials or SSO session', icon: Fingerprint },
    { label: 'LDAP / SSO', sub: 'OIDC federation, directory lookup', icon: KeyRound },
    { label: 'OAuth 2.0 Token', sub: 'Authorization code / client credentials', icon: Lock },
    { label: 'Signed JWT', sub: 'Claims: sub, scope, exp, iss', icon: Shield },
    { label: 'ORDS API', sub: 'Validated at gateway, authorized in PL/SQL', icon: Network },
  ]
  return (
    <div className="overflow-hidden rounded-2xl border bg-card p-5 sm:p-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-accent" />
            <h3 className="text-lg font-semibold tracking-tight text-foreground">
              Identity & Security Flow
            </h3>
          </div>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Federated identity, short-lived tokens, and claims-based authorization — enforced at the
            gateway and re-validated inside every PL/SQL handler. No business rule trusts the network alone.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <TechChip name="OAuth 2.0" />
          <TechChip name="OIDC" />
          <TechChip name="JWT" />
          <TechChip name="LDAP" />
        </div>
      </div>

      <Separator className="my-5" />

      <div className="grid gap-2 lg:grid-cols-9 lg:items-center">
        {flow.map((step, i) => (
          <React.Fragment key={step.label}>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-lg border bg-background/60 p-3 lg:col-span-1"
            >
              <step.icon className="h-4 w-4 text-accent" />
              <div className="mt-2 font-mono text-[11px] font-semibold text-foreground">
                {step.label}
              </div>
              <div className="mt-0.5 text-[10px] leading-snug text-muted-foreground">{step.sub}</div>
            </motion.div>
            {i < flow.length - 1 && (
              <div
                className="hidden items-center justify-center text-muted-foreground/40 lg:flex"
                aria-hidden
              >
                <ArrowRight className="h-4 w-4" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {[
          {
            icon: Lock,
            title: 'Short-lived credentials',
            text: 'Token TTL ≤ 15 min, refresh-token rotation, revocation lists.',
          },
          {
            icon: KeyRound,
            title: 'Least-privilege scopes',
            text: 'Scope-to-PL/SQL-operation map enforced in API_AUTHZ package.',
          },
          {
            icon: AlertCircle,
            title: 'Defense at every tier',
            text: 'Gateway validation, ORDS privilege checks, VPD row predicates.',
          },
        ].map((b) => (
          <div key={b.title} className="rounded-lg border bg-background/40 p-3">
            <div className="flex items-center gap-2">
              <b.icon className="h-3.5 w-3.5 text-accent" />
              <span className="text-xs font-semibold text-foreground">{b.title}</span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{b.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Resilience patterns grid                                                  */
/* ────────────────────────────────────────────────────────────────────────── */

function ResilienceGrid() {
  const patterns: { icon: React.ComponentType<{ className?: string }>; title: string; text: string }[] = [
    {
      icon: AlertCircle,
      title: 'Circuit Breaker',
      text: 'Trip after N consecutive failures; half-open probe before restoring traffic.',
    },
    {
      icon: RefreshCw,
      title: 'Retry with Backoff',
      text: 'Exponential backoff + jitter, capped retries, only on idempotent or safe ops.',
    },
    {
      icon: Inbox,
      title: 'Dead-Letter Queue',
      text: 'Poison messages diverted to AQ/Kafka DLQ for inspection and manual replay.',
    },
    {
      icon: CheckCircle2,
      title: 'Idempotent Consumer',
      text: 'Idempotency keys dedupe retried writes; safe to reprocess at-least-once.',
    },
  ]
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {patterns.map((p, i) => (
        <motion.div
          key={p.title}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4, delay: i * 0.06 }}
          className="group rounded-xl border bg-card p-4 transition-colors hover:border-accent/40"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border bg-background/60">
            <p.icon className="h-4 w-4 text-accent" />
          </div>
          <div className="mt-3 text-sm font-semibold text-foreground">{p.title}</div>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{p.text}</p>
        </motion.div>
      ))}
    </div>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Capabilities grid                                                         */
/* ────────────────────────────────────────────────────────────────────────── */

function CapabilityCard({
  title,
  description,
  points,
  index,
}: {
  title: string
  description: string
  points: string[]
  index: number
}) {
  return (
    <motion.div variants={staggerItem}>
      <Card className="h-full transition-colors hover:border-accent/40">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="font-mono text-[10px] text-muted-foreground">
              {String(index + 1).padStart(2, '0')}
            </Badge>
            <CardTitle className="text-base font-semibold tracking-tight sm:text-lg">{title}</CardTitle>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {points.map((pt) => (
              <li key={pt} className="flex gap-2 text-sm">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent/80" />
                <span className="text-foreground/90">{pt}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  ORDS REST module code example                                             */
/* ────────────────────────────────────────────────────────────────────────── */

const ordsModuleJson = `-- ORDS REST module: workforce/v1 — versioned, OAuth-protected
BEGIN
  ORDS.DEFINE_MODULE(
    p_module_name    => 'workforce.v1',
    p_base_path      => '/workforce/v1/',
    p_items_per_page => 50,
    p_status         => 'PUBLISHED'
  );

  -- GET /workforce/v1/employees/:id  (OAuth scope: workforce.read)
  ORDS.DEFINE_TEMPLATE(
    p_module_name => 'workforce.v1',
    p_pattern     => 'employees/:id',
    p_method      => 'GET',
    p_source_type => ORDS.source_type_plsql,
    p_source      => 'BEGIN api_employees.get(p_id => :id); END;'
  );

  -- POST /workforce/v1/employees  (idempotent via X-Idempotency-Key)
  ORDS.DEFINE_TEMPLATE(
    p_module_name => 'workforce.v1',
    p_pattern     => 'employees',
    p_method      => 'POST',
    p_source_type => ORDS.source_type_plsql,
    p_source      => 'BEGIN api_employees.create_(p_body => :body); END;'
  );
END;
/`

/* ────────────────────────────────────────────────────────────────────────── */
/*  Main section                                                              */
/* ────────────────────────────────────────────────────────────────────────── */

export default function IntegrationSection() {
  return (
    <Section id="integration" className="py-16 sm:py-24">
      {/* Hero */}
      <div className="max-w-3xl">
        <Reveal>
          <Eyebrow>Integration Architecture</Eyebrow>
          <h1 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {integrationExpertise.tagline}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {integrationExpertise.intro}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <TechChip name="ORDS" />
            <TechChip name="OAuth 2.0" />
            <TechChip name="JWT" />
            <TechChip name="LDAP / SSO" />
            <TechChip name="Oracle AQ" />
            <TechChip name="REST" />
          </div>
        </Reveal>
      </div>

      <Separator className="my-10 sm:my-14" />

      {/* Topology */}
      <Reveal>
        <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-accent">
              <span className="h-px w-6 bg-accent/60" />
              Integration Topology
            </div>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              How enterprise connectivity is structured
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            Every external caller traverses a governed path: identity verification, REST contract,
            PL/SQL handler, and row-secured data — with cross-cutting resilience and legacy adapters.
          </p>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <IntegrationTopology />
      </Reveal>

      {/* Capabilities */}
      <div className="mt-16 sm:mt-24">
        <SectionHeader
          eyebrow="Integration Mastery"
          title="Capabilities that make integration a contract"
          description="Each capability is engineered for evolution — versioned APIs, federated identity, anti-corruption at boundaries, and failure modes that degrade gracefully instead of cascading."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-10 grid gap-5 md:grid-cols-2"
        >
          {integrationExpertise.capabilities.map((cap, i) => (
            <CapabilityCard
              key={cap.title}
              index={i}
              title={cap.title}
              description={cap.description}
              points={cap.points}
            />
          ))}
        </motion.div>
      </div>

      {/* Code example */}
      <div className="mt-16 sm:mt-24">
        <SectionHeader
          eyebrow="Implementation"
          title="A versioned ORDS REST module, the way I ship it"
          description="Versioned base path, OAuth-protected templates, PL/SQL handlers as the single mutation path, and idempotency keys for safe retries. This is what production ORDS modules look like."
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <CodeBlock
              code={ordsModuleJson}
              language="sql · ords"
              caption="ORDS module definition — versioned path, PL/SQL-backed handlers, pagination defaults."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-base">Why this shape</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>
                  <span className="font-medium text-foreground">Versioned path.</span> The{' '}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">/v1/</code> segment lets a
                  new contract ship alongside the old without breaking consumers.
                </p>
                <p>
                  <span className="font-medium text-foreground">PL/SQL handlers.</span> All mutations route
                  through <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">api_*</code>{' '}
                  packages — one auditable, instrumented entry point per entity.
                </p>
                <p>
                  <span className="font-medium text-foreground">OAuth scopes.</span> Each template declares
                  a scope; <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">api_authz</code>{' '}
                  re-checks claims before any DML executes.
                </p>
                <p>
                  <span className="font-medium text-foreground">Idempotency.</span> POST accepts an{' '}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">X-Idempotency-Key</code>{' '}
                  header; duplicates return the original response instead of double-applying.
                </p>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>

      {/* Identity & security band */}
      <div className="mt-16 sm:mt-24">
        <SectionHeader
          eyebrow="Identity & Security"
          title="Federated identity, enforced at every tier"
          description="Trust is established once at the identity provider, carried as a signed JWT, and re-validated inside the database. The network is never an authorization boundary."
        />
        <div className="mt-8">
          <Reveal>
            <IdentityBand />
          </Reveal>
        </div>
      </div>

      {/* Resilience */}
      <div className="mt-16 sm:mt-24">
        <SectionHeader
          eyebrow="Resilience Patterns"
          title="Designed for predictable failure"
          description="Integration partners fail, networks partition, and downstream systems degrade. These patterns keep the platform safe under partial failure."
        />
        <div className="mt-8">
          <Reveal>
            <ResilienceGrid />
          </Reveal>
        </div>
      </div>

      {/* Closing */}
      <div className="mt-16 sm:mt-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border bg-primary p-6 text-primary-foreground sm:p-10">
            <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-accent">
                <span className="h-px w-6 bg-accent/70" />
                The Contract
              </div>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Integration is a commitment to consumers — and to future maintainers.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
                Versioned contracts, federated identity, observable failure modes, and PL/SQL as the
                single source of truth. That is what lets enterprise systems evolve without breaking
                the partners, jobs, and platforms that depend on them.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
                >
                  Discuss an integration challenge
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <span className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/20 px-4 py-2 text-sm text-primary-foreground/80">
                  {profile.systemsIntegrated}+ systems integrated in production
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
