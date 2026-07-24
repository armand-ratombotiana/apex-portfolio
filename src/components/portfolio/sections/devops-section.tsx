'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import {
  Container,
  GitBranch,
  Server,
  Gauge,
  AlertCircle,
  CheckCircle2,
  Cloud,
  TerminalSquare,
  Workflow,
  GitCommit,
  ShieldCheck,
  Activity,
  Database,
  HardDriveDownload,
  RotateCcw,
  Lock,
  ArrowRight,
  Eye,
  Bell,
  FileSearch,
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
import { devopsExpertise, profile } from '@/lib/portfolio-data'

/* ────────────────────────────────────────────────────────────────────────── */
/*  Delivery pipeline — horizontal stage diagram                              */
/* ────────────────────────────────────────────────────────────────────────── */

type PipelineStage = {
  label: string
  sub: string
  icon: React.ComponentType<{ className?: string }>
  gate?: boolean
}

function DeliveryPipeline() {
  const stages: PipelineStage[] = [
    { label: 'Commit', sub: 'Git push · signed', icon: GitCommit },
    { label: 'CI Build', sub: 'Lint · type check · image', icon: GitBranch },
    { label: 'Automated Tests', sub: 'Unit · integration · APEX', icon: CheckCircle2 },
    { label: 'SQLcl Deploy', sub: 'APEX export · PL/SQL · schema', icon: TerminalSquare },
    { label: 'Smoke Tests', sub: 'Health · contract · seeded', icon: Activity },
    { label: 'Approval Gate', sub: 'Manual sign-off · audit', icon: ShieldCheck, gate: true },
    { label: 'Production Release', sub: 'Rolling · versioned', icon: Cloud },
    { label: 'Monitor', sub: 'SLOs · alerts · tracing', icon: Gauge },
  ]

  return (
    <div className="overflow-hidden rounded-2xl border bg-background/60 p-4 sm:p-6">
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Workflow className="h-4 w-4 text-accent" />
          <h3 className="text-sm font-semibold text-foreground">CI/CD Pipeline · Git → Production</h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <TechChip name="GitHub Actions" />
          <TechChip name="SQLcl" />
          <TechChip name="Docker" />
          <TechChip name="Helm" />
        </div>
      </div>

      {/* pipeline rail */}
      <div className="grid gap-2 lg:grid-cols-8 lg:gap-1.5">
        {stages.map((stage, i) => (
          <React.Fragment key={stage.label}>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                'relative flex flex-col items-center rounded-xl border bg-card p-3 text-center transition-colors hover:border-accent/40',
                stage.gate && 'border-accent/40 bg-accent/5'
              )}
            >
              <div
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-lg border',
                  stage.gate ? 'border-accent/50 bg-accent/10' : 'border-border bg-background/60'
                )}
              >
                <stage.icon className={cn('h-4 w-4', stage.gate ? 'text-accent' : 'text-foreground')} />
              </div>
              <div className="mt-2 font-mono text-[11px] font-semibold text-foreground">{stage.label}</div>
              <div className="mt-0.5 text-[10px] leading-snug text-muted-foreground">{stage.sub}</div>
              <div className="absolute -top-2 left-2 rounded bg-background px-1 font-mono text-[9px] text-muted-foreground">
                {String(i + 1).padStart(2, '0')}
              </div>
              {stage.gate && (
                <Badge
                  variant="outline"
                  className="mt-2 border-accent/40 px-1.5 py-0 font-mono text-[9px] text-accent"
                >
                  GATE
                </Badge>
              )}
            </motion.div>
            {i < stages.length - 1 && (
              <div
                className="hidden items-center justify-center text-muted-foreground/30 lg:flex"
                aria-hidden
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* annotation row */}
      <div className="mt-5 grid gap-3 border-t pt-4 sm:grid-cols-3">
        <div className="flex items-start gap-2">
          <GitBranch className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Triggered on merge.</span> Every change to{' '}
            <code className="rounded bg-muted px-1 py-0.5 font-mono">main</code> builds, tests, and
            deploys to a non-production environment automatically.
          </p>
        </div>
        <div className="flex items-start gap-2">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Gated production.</span> No code reaches
            prod without automated smoke tests passing and a named human approval recorded for audit.
          </p>
        </div>
        <div className="flex items-start gap-2">
          <RotateCcw className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Rollback by design.</span> Versioned SQLcl
            artifacts + previous image tag = single-command rollback inside the SLO window.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Environment management band                                               */
/* ────────────────────────────────────────────────────────────────────────── */

function EnvironmentBand() {
  const envs: { name: string; purpose: string; data: string }[] = [
    { name: 'dev', purpose: 'Feature work', data: 'Synthetic seed' },
    { name: 'test', purpose: 'Integration & QA', data: 'Masked subset' },
    { name: 'staging', purpose: 'Release rehearsal', data: 'Full masked copy' },
    { name: 'production', purpose: 'Live traffic', data: 'Real data · RLS enforced' },
  ]
  return (
    <div className="overflow-hidden rounded-2xl border bg-card p-5 sm:p-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Server className="h-4 w-4 text-accent" />
            <h3 className="text-lg font-semibold tracking-tight text-foreground">
              Environment Parity
            </h3>
          </div>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Four environments, one topology. Parity is enforced by provisioning from the same
            manifests — only configuration and data differ.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <TechChip name="Helm" />
          <TechChip name="Data Masking" />
          <TechChip name="ConfigMaps" />
        </div>
      </div>

      <Separator className="my-5" />

      {/* stepper */}
      <div className="grid gap-3 md:grid-cols-4">
        {envs.map((env, i) => (
          <motion.div
            key={env.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="relative rounded-xl border bg-background/50 p-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm font-semibold text-foreground">{env.name}</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full border bg-card font-mono text-[10px] text-muted-foreground">
                {i + 1}
              </span>
            </div>
            <div className="mt-2 text-xs font-medium text-foreground">{env.purpose}</div>
            <div className="mt-1 text-[11px] text-muted-foreground">{env.data}</div>
            {i < envs.length - 1 && (
              <div
                className="absolute -right-2 top-1/2 hidden -translate-y-1/2 text-muted-foreground/40 md:block"
                aria-hidden
              >
                <ArrowRight className="h-4 w-4" />
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* data masking callout */}
      <div className="mt-5 flex flex-col gap-3 rounded-lg border border-accent/30 bg-accent/5 p-4 sm:flex-row sm:items-center">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/40 bg-background">
          <Lock className="h-4 w-4 text-accent" />
        </div>
        <div className="flex-1">
          <div className="text-sm font-semibold text-foreground">
            Data masking is non-negotiable in non-production.
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">
            PII and credential columns are deterministically masked via a masking package before any
            production extract is loaded into test or staging. Schema, volume, and indexes stay
            identical — only sensitive values are replaced.
          </p>
        </div>
        <Badge variant="outline" className="border-accent/40 font-mono text-[10px] text-accent">
          GDPR · Audit-ready
        </Badge>
      </div>
    </div>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Observability & recovery band                                             */
/* ────────────────────────────────────────────────────────────────────────── */

function ObservabilityRecoveryBand() {
  const observability: { icon: React.ComponentType<{ className?: string }>; title: string; text: string }[] = [
    {
      icon: Gauge,
      title: 'Metrics on SLOs',
      text: 'Latency, error rate, saturation, availability — alerted against SLOs, not raw thresholds.',
    },
    {
      icon: FileSearch,
      title: 'Structured logging',
      text: 'JSON events with correlation IDs, shipped centrally; queryable across services.',
    },
    {
      icon: Activity,
      title: 'Distributed tracing',
      text: 'Request flow traced from APEX → ORDS → PL/SQL → DB, with bind-variable visibility.',
    },
    {
      icon: Bell,
      title: 'Alerting on impact',
      text: 'Page on user-impact symptoms; suppress noise from non-burn-rate spikes.',
    },
  ]
  const recovery: { icon: React.ComponentType<{ className?: string }>; title: string; text: string }[] = [
    {
      icon: HardDriveDownload,
      title: 'RMAN + logical backups',
      text: 'Image copies, incremental level-1, plus logical exports for surgical recovery.',
    },
    {
      icon: RotateCcw,
      title: 'Point-in-time recovery',
      text: 'Flashback + PITR qualified for any timestamp within the retention window.',
    },
    {
      icon: CheckCircle2,
      title: 'Tested restores',
      text: 'Restore drills run monthly into an isolated environment — restore is a skill, not a hope.',
    },
    {
      icon: AlertCircle,
      title: 'Documented RTO / RPO',
      text: 'Per-system RTO and RPO negotiated with the business and proven by drill.',
    },
  ]

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Reveal>
        <Card className="h-full">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border bg-background/60">
                <Eye className="h-4 w-4 text-accent" />
              </div>
              <div>
                <CardTitle className="text-base">Observability</CardTitle>
                <p className="text-xs text-muted-foreground">You operate what you can see.</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {observability.map((o) => (
              <div key={o.title} className="rounded-lg border bg-background/40 p-3">
                <div className="flex items-center gap-2">
                  <o.icon className="h-3.5 w-3.5 text-accent" />
                  <span className="text-xs font-semibold text-foreground">{o.title}</span>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{o.text}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </Reveal>

      <Reveal delay={0.1}>
        <Card className="h-full">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border bg-background/60">
                <Database className="h-4 w-4 text-accent" />
              </div>
              <div>
                <CardTitle className="text-base">Backup & Recovery</CardTitle>
                <p className="text-xs text-muted-foreground">Recovery is designed, not hoped for.</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {recovery.map((r) => (
              <div key={r.title} className="rounded-lg border bg-background/40 p-3">
                <div className="flex items-center gap-2">
                  <r.icon className="h-3.5 w-3.5 text-accent" />
                  <span className="text-xs font-semibold text-foreground">{r.title}</span>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{r.text}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </Reveal>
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
/*  Manifest examples                                                         */
/* ────────────────────────────────────────────────────────────────────────── */

const dockerfile = `# Multi-stage build for an ORDS + APEX platform service
# Stage 1 — build static assets & validate configs
FROM container-registry.oracle.com/database/ords:24.3 AS builder
COPY ords-config/conf/ /etc/ords/conf/
COPY sqlcl/             /opt/sqlcl/
RUN ords --config /etc/ords/conf install --silent \\
    --admin-user SYS --admin-password "\${DB_ADMIN_PWD}" \\
    --proxy port=8080

# Stage 2 — minimal runtime image, non-root
FROM container-registry.oracle.com/database/ords:24.3-slim
ENV ORDS_CONFIG=/etc/ords/conf  JAVA_OPTS="-Xms512m -Xmx1g -XX:MaxRAMPercentage=70"
COPY --from=builder /etc/ords/conf/ \${ORDS_CONFIG}/
EXPOSE 8080
USER ords
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \\
  CMD curl -fsS http://localhost:8080/ords/actuator/health || exit 1
ENTRYPOINT ["ords","serve","--config","\${ORDS_CONFIG}"]`

const k8sManifest = `# Kubernetes Deployment + Service for the ORDS platform service
apiVersion: apps/v1
kind: Deployment
metadata:
  name: ords-platform
  namespace: apex-prod
  labels: { app: ords, tier: platform }
spec:
  replicas: 3
  selector: { matchLabels: { app: ords } }
  template:
    metadata: { labels: { app: ords } }
    spec:
      securityContext: { runAsNonRoot: true, fsGroup: 1000 }
      containers:
        - name: ords
          image: registry.internal/ords-platform:24.3.1
          ports: [{ containerPort: 8080 }]
          resources:
            requests: { cpu: "250m", memory: "512Mi" }
            limits:   { cpu: "1000m", memory: "1Gi" }
          envFrom:
            - secretRef: { name: ords-db-creds }   # vault-injected
          readinessProbe:
            httpGet: { path: /ords/actuator/health, port: 8080 }
            periodSeconds: 10
          livenessProbe:
            httpGet: { path: /ords/actuator/health, port: 8080 }
            initialDelaySeconds: 60
---
apiVersion: v1
kind: Service
metadata: { name: ords-platform, namespace: apex-prod }
spec:
  selector: { app: ords }
  ports: [{ port: 80, targetPort: 8080 }]`

/* ────────────────────────────────────────────────────────────────────────── */
/*  Main section                                                              */
/* ────────────────────────────────────────────────────────────────────────── */

export default function DevOpsSection() {
  return (
    <Section id="devops" className="py-16 sm:py-24">
      {/* Hero */}
      <div className="max-w-3xl">
        <Reveal>
          <Eyebrow>DevOps &amp; Platform Engineering</Eyebrow>
          <h1 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {devopsExpertise.tagline}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {devopsExpertise.intro}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <TechChip name="Docker" />
            <TechChip name="Kubernetes" />
            <TechChip name="GitHub Actions" />
            <TechChip name="SQLcl" />
            <TechChip name="Helm" />
            <TechChip name="RMAN" />
          </div>
        </Reveal>
      </div>

      <Separator className="my-10 sm:my-14" />

      {/* Pipeline */}
      <Reveal>
        <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-accent">
              <span className="h-px w-6 bg-accent/60" />
              Delivery Pipeline
            </div>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              From commit to production — gated, observable, reversible
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            Every merge triggers build, test, deploy, and smoke validation. Production is reached only
            through a manual approval gate, with rollback always one command away.
          </p>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <DeliveryPipeline />
      </Reveal>

      {/* Capabilities */}
      <div className="mt-16 sm:mt-24">
        <SectionHeader
          eyebrow="Platform Maturity"
          title="Capabilities that make delivery repeatable"
          description="Containers, CI/CD, environment parity, observability, recovery, and infrastructure-as-code — engineered so that releasing is a routine, boring operation."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-10 grid gap-5 md:grid-cols-2"
        >
          {devopsExpertise.capabilities.map((cap, i) => (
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

      {/* Manifest examples */}
      <div className="mt-16 sm:mt-24">
        <SectionHeader
          eyebrow="Manifests & Pipelines"
          title="Real manifests, not diagrams"
          description="A multi-stage Dockerfile for the ORDS platform service, and a Kubernetes Deployment with probes, resource limits, and vault-injected secrets. This is what ships."
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <CodeBlock
              code={dockerfile}
              language="dockerfile"
              caption="Multi-stage ORDS image — minimal runtime, non-root, health-checked."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <CodeBlock
              code={k8sManifest}
              language="yaml · k8s"
              caption="Deployment + Service — 3 replicas, readiness/liveness probes, resource limits, secrets from vault."
            />
          </Reveal>
        </div>
      </div>

      {/* Environment management band */}
      <div className="mt-16 sm:mt-24">
        <SectionHeader
          eyebrow="Environment Management"
          title="Parity across the lifecycle"
          description="dev → test → staging → production share one topology, provisioned from the same manifests. Only configuration and data differ — and sensitive data never leaves production unmasked."
        />
        <div className="mt-8">
          <Reveal>
            <EnvironmentBand />
          </Reveal>
        </div>
      </div>

      {/* Observability & recovery */}
      <div className="mt-16 sm:mt-24">
        <SectionHeader
          eyebrow="Operate & Recover"
          title="Observability and recovery, side by side"
          description="Operating production means seeing failure before users do, and recovering faster than the business expects. Both are engineered — not improvised during an incident."
        />
        <div className="mt-8">
          <ObservabilityRecoveryBand />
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
                Ownership
              </div>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                I do not hand over a build artifact. I hand over a way to operate it.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
                Containerized services, automated pipelines, environment parity, observable SLOs, and
                recovery that has been drilled — not theorized. That is what makes an Oracle platform
                safe to evolve, and safe to depend on.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
                >
                  Discuss a platform challenge
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <span className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/20 px-4 py-2 text-sm text-primary-foreground/80">
                  99.9% uptime owned across {profile.applicationsDelivered}+ production systems
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
