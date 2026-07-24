'use client'

import { motion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  X,
  GitBranch,
  Package,
  Rocket,
  GitCommit,
  ShieldCheck,
  Mail,
  ChevronRight,
} from 'lucide-react'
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
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { apexExpertise, profile } from '@/lib/portfolio-data'

/* ---------- Content: positioning contrast rows ---------- */

const misconceptions: string[] = [
  'Spreadsheets-in-a-browser mindset',
  'Business logic buried in page items and JavaScript',
  'No version control — only builder exports',
  'Inline DML scattered across page processes',
  'Session state trusted without protection',
]

const enterprisePractice: string[] = [
  'Shared components for consistent UX at scale',
  'Business logic centralized in PL/SQL packages',
  'SQLcl exports versioned in Git, CI-built',
  'Single controlled mutation path per entity',
  'Session state protection enforced on every item',
]

/* ---------- Content: code examples ---------- */

const apexPageProcessCode = `-- APEX page process: validate before submit, then delegate to a package.
-- Every page item is "Restricted - may not be set from browser".
PROCEDURE validate_before_submit IS
  l_pending NUMBER;
BEGIN
  -- Bind-variable queries only. Never concatenate :P1_* items into SQL.
  SELECT COUNT(*) INTO l_pending
    FROM workforce_requests
   WHERE employee_id = :P1_EMPLOYEE_ID
     AND status      = 'PENDING'
     AND ROWNUM      = 1;

  IF l_pending > 0 THEN
    apex_error.add_error(
      p_message          => 'A pending request already exists for this employee.',
      p_display_location => apex_error.c_inline_with_field_and_notif,
      p_page_item_name   => 'P1_EMPLOYEE_ID');
    RETURN;  -- server-side rejection; client gets clear feedback
  END IF;

  -- Delegate mutation to a controlled package. No inline DML here.
  PKG_WORKFORCE.submit_approval(
    p_employee_id  => :P1_EMPLOYEE_ID,
    p_change_type  => :P1_CHANGE_TYPE,
    p_payload      => :P1_PAYLOAD,
    p_submitted_by => :APP_USER);
END validate_before_submit;`

const apexPackageCode = `-- Controlled mutation entry point for workforce requests.
-- Every APEX page that mutates this entity routes through this package.
CREATE OR REPLACE PACKAGE BODY PKG_WORKFORCE AS
  PROCEDURE submit_approval(p_employee_id  IN NUMBER,
                            p_change_type  IN VARCHAR2,
                            p_payload      IN CLOB,
                            p_submitted_by IN NUMBER) AS
    l_request_id workforce_requests.id%TYPE;
  BEGIN
    PKG_ACL.assert_can_request(p_employee_id, p_submitted_by); -- raises if denied
    INSERT INTO workforce_requests (employee_id, change_type, payload_clob,
                                    status, submitted_by, submitted_at)
    VALUES (p_employee_id, p_change_type, p_payload,
            'PENDING', p_submitted_by, SYSTIMESTAMP)
    RETURNING id INTO l_request_id;

    PKG_AUDIT.log(p_action => 'REQUEST_SUBMITTED',  -- autonomous txn
                  p_entity => 'WORKFORCE_REQUEST',
                  p_key    => l_request_id);
    COMMIT;
  EXCEPTION
    WHEN PKG_ACL.e_unauthorized THEN
      RAISE_APPLICATION_ERROR(-20001, 'Not authorized to submit this request.');
    WHEN OTHERS THEN
      ROLLBACK;
      PKG_AUDIT.log(p_action => 'REQUEST_FAILED', p_note => SQLERRM);
      RAISE;
  END submit_approval;
END PKG_WORKFORCE;`

/* ---------- Content: deployment steps ---------- */

const deploymentSteps: {
  step: string
  icon: typeof Package
  title: string
  desc: string
}[] = [
  {
    step: '01',
    icon: Package,
    title: 'Export',
    desc: 'SQLcl automates the application export, split into install.sql and component scripts.',
  },
  {
    step: '02',
    icon: GitCommit,
    title: 'Version',
    desc: 'Export committed to Git alongside schema migrations — every release tagged.',
  },
  {
    step: '03',
    icon: GitBranch,
    title: 'CI build',
    desc: 'Pipeline runs lint, unit tests, and a schema diff against the target snapshot.',
  },
  {
    step: '04',
    icon: ShieldCheck,
    title: 'Smoke test',
    desc: 'Automated REST and UI smoke tests exercise every critical page after install.',
  },
  {
    step: '05',
    icon: Rocket,
    title: 'Gated release',
    desc: 'Promotion gated on green tests; rollback SQL prepared before every deploy.',
  },
]

/* ---------- Component ---------- */

export default function ApexSection() {
  return (
    <div className="bg-background">
      {/* ---------- Hero ---------- */}
      <Section id="apex-hero" className="pt-12 sm:pt-16 pb-10 sm:pb-14">
        <div className="max-w-3xl">
          <Reveal>
            <Eyebrow>Oracle APEX Expertise</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              {apexExpertise.tagline}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {apexExpertise.intro}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-5 text-base leading-relaxed text-foreground">
              The same architectural rigor I would bring to any enterprise
              framework — shared components, centralized PL/SQL logic,
              database-enforced access, and automated deployment. APEX is the
              delivery vehicle; the discipline is what makes it
              enterprise-grade.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-7 flex flex-wrap gap-2">
              <TechChip name="Oracle APEX 22.2 / 24.1" />
              <TechChip name="SQLcl" />
              <TechChip name="ORDS" />
              <TechChip name="PL/SQL packages" />
              <TechChip name="Git + CI/CD" />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ---------- Positioning callout ---------- */}
      <div className="border-y bg-muted/30">
        <Section id="apex-positioning" className="py-12 sm:py-16">
          <Reveal className="max-w-3xl">
            <Eyebrow>Positioning</Eyebrow>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
              Not the APEX stereotype. The enterprise discipline.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Most teams treat APEX as a quick low-code shortcut. I treat it as
              a platform with the same lifecycle expectations as any
              framework — and the contrast below is where that shows up.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {/* Left: misconceptions */}
            <Reveal delay={0.05}>
              <Card className="h-full border-destructive/30 bg-card">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className="border-destructive/40 text-destructive"
                    >
                      <X className="size-3" />
                      The low-code stereotype
                    </Badge>
                  </div>
                  <CardTitle className="text-base text-muted-foreground">
                    How APEX gets misused
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {misconceptions.map((item) => (
                      <li key={item} className="flex gap-3 text-sm">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                          <X className="size-3" />
                        </span>
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Reveal>

            {/* Right: enterprise practice */}
            <Reveal delay={0.12}>
              <Card className="h-full border-accent/40 bg-accent/[0.04]">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-accent text-white">
                      <Check className="size-3" />
                      How I build on APEX
                    </Badge>
                  </div>
                  <CardTitle className="text-base text-foreground">
                    Enterprise platform discipline
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {enterprisePractice.map((item) => (
                      <li key={item} className="flex gap-3 text-sm">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                          <Check className="size-3" />
                        </span>
                        <span className="text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </Section>
      </div>

      {/* ---------- Capabilities grid ---------- */}
      <Section id="apex-capabilities" className="py-16 sm:py-24">
        <SectionHeader
          eyebrow="Platform Mastery"
          title="Eight capabilities that separate a platform from a prototype"
          description="Each capability below is something I have shipped into production at enterprise scale — not a checklist item from a vendor demo."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-10 grid gap-4 sm:grid-cols-2"
        >
          {apexExpertise.capabilities.map((cap, i) => (
            <motion.div key={cap.title} variants={staggerItem}>
              <Card className="group h-full transition-colors hover:border-accent/40">
                <CardHeader>
                  <div className="flex items-center justify-between gap-3">
                    <CardTitle className="text-base sm:text-lg">
                      {cap.title}
                    </CardTitle>
                    <span className="font-mono text-xs font-semibold text-accent/70">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <CardDescription className="text-sm">
                    {cap.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2.5">
                    {cap.points.map((point) => (
                      <li key={point} className="flex gap-2.5 text-sm">
                        <span
                          className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed text-muted-foreground">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* ---------- Code examples ---------- */}
      <div className="border-y bg-muted/30">
        <Section id="apex-code" className="py-16 sm:py-24">
          <SectionHeader
            eyebrow="Evidence in Code"
            title="APEX-era PL/SQL patterns I ship"
            description="These are not toy snippets. They reflect how I structure APEX applications: the page process validates and delegates, and the package owns the mutation — with audit, transaction control, and failure semantics."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <CodeBlock
                language="sql"
                code={apexPageProcessCode}
                caption="Page process — validate, then delegate. Bind variables everywhere; never inline DML."
              />
            </Reveal>
            <Reveal delay={0.08}>
              <CodeBlock
                language="sql"
                code={apexPackageCode}
                caption="Controlled mutation package — ACL assertion, audit (autonomous), rollback on failure."
              />
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="font-medium uppercase tracking-wider">
                Patterns shown:
              </span>
              <TechChip name="Restricted session state" />
              <TechChip name="Bind-variable SQL" />
              <TechChip name="Delegated mutation" />
              <TechChip name="Autonomous audit" />
              <TechChip name="Exception → rollback + raise" />
            </div>
          </Reveal>
        </Section>
      </div>

      {/* ---------- Deployment strategy ---------- */}
      <Section id="apex-deployment" className="py-16 sm:py-24">
        <SectionHeader
          eyebrow="Deployment Strategy"
          title="Repeatable, auditable releases — not builder exports"
          description="APEX applications are shipped like any other codebase: SQLcl-driven exports, Git-tagged, CI-built, smoke-tested, and gated. Below is the path every release takes."
        />

        <motion.ol
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
          aria-label="Deployment pipeline steps"
        >
          {deploymentSteps.map((s, idx) => {
            const StepIcon = s.icon
            const isLast = idx === deploymentSteps.length - 1
            return (
              <motion.li
                key={s.step}
                variants={staggerItem}
                className="relative"
              >
                <Card className="h-full">
                  <CardContent className="flex h-full flex-col gap-3 pt-6">
                    <div className="flex items-center justify-between">
                      <span className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <StepIcon className="size-5" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-muted-foreground">
                        {s.step}
                      </span>
                    </div>
                    <div className="text-base font-semibold text-foreground">
                      {s.title}
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {s.desc}
                    </p>
                    {/* desktop connector */}
                    {!isLast && (
                      <ChevronRight
                        className="absolute -right-3 top-1/2 hidden size-5 -translate-y-1/2 text-accent/50 lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </CardContent>
                </Card>
              </motion.li>
            )
          })}
        </motion.ol>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="font-medium uppercase tracking-wider">
              Tooling:
            </span>
            <TechChip name="SQLcl apex export" />
            <TechChip name="Git LFS-free diffable SQL" />
            <TechChip name="GitHub Actions / Jenkins" />
            <TechChip name="Rollback SQL pre-prepared" />
          </div>
        </Reveal>
      </Section>

      {/* ---------- Closing ---------- */}
      <div className="border-t bg-primary text-primary-foreground">
        <Section id="apex-closing" className="py-16 sm:py-20">
          <Reveal className="max-w-3xl">
            <Eyebrow className="text-accent">Closing</Eyebrow>
            <h2 className="mt-4 text-balance text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
              APEX earns its place when it is engineered like a platform —
              not prototyped like a tool.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-primary-foreground/80">
              If you are evaluating an APEX platform for an enterprise workload,
              or rescuing one that drifted into the stereotype above, I would
              be glad to talk through architecture, migration, or a hands-on
              technical review.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={`mailto:${profile.email}`}
                className={cn(
                  'inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white',
                  'transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary'
                )}
              >
                <Mail className="size-4" />
                Start a technical conversation
              </a>
              <a
                href="#case-studies"
                className={cn(
                  'inline-flex items-center justify-center gap-2 rounded-lg border border-primary-foreground/30 px-5 py-3 text-sm font-semibold text-primary-foreground',
                  'transition-colors hover:border-accent hover:text-accent'
                )}
              >
                View case studies
                <ArrowRight className="size-4" />
              </a>
            </div>
          </Reveal>
        </Section>
      </div>
    </div>
  )
}
