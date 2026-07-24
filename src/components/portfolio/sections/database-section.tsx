'use client'

import { motion } from 'framer-motion'
import {
  ArrowRight,
  Mail,
  Gauge,
  Search,
  Route,
  ShieldCheck,
  Lock,
  Database,
  Server,
  KeyRound,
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
import { databaseExpertise, profile } from '@/lib/portfolio-data'

/* ---------- Content: code examples ---------- */

const bulkReconcileCode = `-- Reconciliation engine: bulk-match postings to ledger entries.
-- FORALL + SAVE EXCEPTIONS = set-based AND resilient to per-row failure.
PROCEDURE reconcile_batch(p_batch_id IN NUMBER) IS
  CURSOR c_unmatched IS
    SELECT posting_id, ref_key
      FROM staging_postings
     WHERE batch_id = p_batch_id
       AND status   = 'UNMATCHED';
  TYPE t_id_tab IS TABLE OF staging_postings.posting_id%TYPE;
  l_ids t_id_tab;
BEGIN
  OPEN c_unmatched;
  LOOP
    FETCH c_unmatched BULK COLLECT INTO l_ids LIMIT 500;  -- chunked
    EXIT WHEN l_ids.COUNT = 0;

    -- Bulk DML; per-row errors captured, not fatal to the batch.
    FORALL i IN 1..l_ids.COUNT SAVE EXCEPTIONS
      UPDATE postings p
         SET p.status     = 'MATCHED',
             p.matched_at = SYSTIMESTAMP
       WHERE p.posting_id = l_ids(i)
         AND EXISTS (SELECT 1 FROM ledger l
                      WHERE l.ref_key = p.ref_key);
  END LOOP;
  CLOSE c_unmatched;
EXCEPTION
  WHEN OTHERS THEN
    FOR i IN 1..SQL%BULK_EXCEPTIONS.COUNT LOOP
      PKG_AUDIT.log(p_action => 'RECON_ROW_FAIL',
                    p_note   => 'idx ' || SQL%BULK_EXCEPTIONS(i).ERROR_INDEX
                             || ' err ' || SQL%BULK_EXCEPTIONS(i).ERROR_CODE);
    END LOOP;
    RAISE;  -- let the caller decide commit/rollback
END reconcile_batch;`

const planDrivenDdlCode = `-- Discipline: read the plan BEFORE you write the index. Never guess.

EXPLAIN PLAN
SET STATEMENT_ID = 'postings_by_ref'
FOR
  SELECT posting_id, amount, posted_at
    FROM postings
   WHERE ref_key  = :b1
     AND status   = 'MATCHED'
     AND batch_id = :b2;

-- Review access path before any DDL:
--   SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY(NULL,'postings_by_ref','TYPICAL'));
-- If the plan shows FULL TABLE SCAN on a 50M-row table, THEN — and only
-- then — add a composite index aligned to the access pattern:

CREATE INDEX postings_lookup_ix
    ON postings (ref_key, status, batch_id)
    TABLESPACE indx
    COMPRESS 1;   -- leading column is high-cardinality → prefix compression

-- Archival pattern: range-partition by month → partition pruning on posted_at.
ALTER TABLE postings
  PARTITION BY RANGE (posted_at)
  INTERVAL (NUMTOYMINTERVAL(1, 'MONTH'))
  ( PARTITION p_2024_01 VALUES LESS THAN (TO_DATE('2024-02-01','YYYY-MM-DD')) );`

const rlsCode = `-- Row-level security via VPD: tenant scoping enforced at the database.
-- The application CANNOT bypass — predicate is appended to every query.

BEGIN
  DBMS_RLS.ADD_POLICY(
    object_schema   => 'app',
    object_name     => 'postings',
    policy_name     => 'tenant_isolation',
    function_schema => 'sec',
    policy_function => 'rls_tenant.predicate',
    statement_types => 'SELECT, INSERT, UPDATE, DELETE');
END;
/

-- Predicate function: derives tenant filter from session context.
CREATE OR REPLACE FUNCTION sec.rls_tenant.predicate(
  schema_name IN VARCHAR2,
  table_name  IN VARCHAR2) RETURN VARCHAR2 AS
  l_tenant VARCHAR2(30);
BEGIN
  l_tenant := SYS_CONTEXT('app_ctx', 'tenant_id');
  IF l_tenant IS NULL THEN
    RETURN '1 = 0';   -- fail closed: no context = no rows
  END IF;
  RETURN 'tenant_id = ''' || l_tenant || '''';
END predicate;
/`

/* ---------- Content: performance discipline steps ---------- */

const performanceSteps: {
  step: string
  icon: typeof Search
  title: string
  desc: string
}[] = [
  {
    step: '01',
    icon: Search,
    title: 'EXPLAIN PLAN',
    desc: 'Run the dominant query through EXPLAIN PLAN and DBMS_XPLAN before touching a single object. Read the plan — do not guess.',
  },
  {
    step: '02',
    icon: Route,
    title: 'Identify access path',
    desc: 'Is it a FULL scan, index range, or hash join? Are predicates sargable? Find the actual bottleneck, not the assumed one.',
  },
  {
    step: '03',
    icon: Gauge,
    title: 'Index / partition by access pattern',
    desc: 'Only then add the B-tree, bitmap, or partitioning scheme that matches the access path — and re-verify the plan after.',
  },
]

/* ---------- Content: security layers ---------- */

const securityLayers: {
  icon: typeof Server
  label: string
  detail: string
}[] = [
  {
    icon: Server,
    label: 'Application / APEX',
    detail: 'Connects as a low-privilege schema; no direct grants on base tables.',
  },
  {
    icon: KeyRound,
    label: 'Role & privilege',
    detail: 'Least-privilege roles; no SELECT on base tables to the app user.',
  },
  {
    icon: ShieldCheck,
    label: 'VPD policy (DBMS_RLS)',
    detail: 'Predicate appended transparently; cannot be bypassed by the app.',
  },
  {
    icon: Database,
    label: 'Table & audit',
    detail: 'Fine-grained auditing on sensitive columns; encryption at rest.',
  },
]

/* ---------- Component ---------- */

export default function DatabaseSection() {
  return (
    <div className="bg-background">
      {/* ---------- Hero ---------- */}
      <Section id="database-hero" className="pt-12 sm:pt-16 pb-10 sm:pb-14">
        <div className="max-w-3xl">
          <Reveal>
            <Eyebrow>Database Engineering</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              {databaseExpertise.tagline}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {databaseExpertise.intro}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-5 text-base leading-relaxed text-foreground">
              Constraints encode business rules. Packages own mutation logic.
              Indexes are chosen by access pattern — validated against real
              execution plans, never assumptions. This is where enterprise
              systems earn their uptime.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-7 flex flex-wrap gap-2">
              <TechChip name="Oracle Database 19c / 23ai" />
              <TechChip name="PL/SQL packages" />
              <TechChip name="EXPLAIN PLAN" />
              <TechChip name="DBMS_XPLAN" />
              <TechChip name="Partitioning" />
              <TechChip name="VPD / DBMS_RLS" />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ---------- Capabilities grid ---------- */}
      <div className="border-y bg-muted/30">
        <Section id="database-capabilities" className="py-16 sm:py-24">
          <SectionHeader
            eyebrow="Engineering Mastery"
            title="Seven disciplines that keep a database enterprise-grade"
            description="Modeling, mutation, performance, partitioning, security, integrity — each is a discipline I have owned end-to-end on production systems."
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {databaseExpertise.capabilities.map((cap, i) => (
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
      </div>

      {/* ---------- Code examples ---------- */}
      <Section id="database-code" className="py-16 sm:py-24">
        <SectionHeader
          eyebrow="Evidence in Code"
          title="Set-based PL/SQL and plan-driven DDL"
          description="Bulk operations with per-row resilience, and indexing decisions grounded in execution plans — not vendor folklore."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <CodeBlock
              language="sql"
              code={bulkReconcileCode}
              caption="Bulk reconciliation — FORALL + SAVE EXCEPTIONS, chunked fetch, audited per-row failure."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <CodeBlock
              language="sql"
              code={planDrivenDdlCode}
              caption="Plan-driven DDL — EXPLAIN PLAN first, composite index only if full scan, then range partitioning for pruning."
            />
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="font-medium uppercase tracking-wider">
              Patterns shown:
            </span>
            <TechChip name="BULK COLLECT LIMIT" />
            <TechChip name="FORALL SAVE EXCEPTIONS" />
            <TechChip name="SQL%BULK_EXCEPTIONS" />
            <TechChip name="EXPLAIN PLAN + DBMS_XPLAN" />
            <TechChip name="Interval partitioning" />
          </div>
        </Reveal>
      </Section>

      {/* ---------- Performance discipline callout ---------- */}
      <div className="border-y bg-muted/30">
        <Section id="database-performance" className="py-16 sm:py-24">
          <Reveal className="max-w-3xl">
            <Eyebrow>Performance Discipline</Eyebrow>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
              Read the plan before you write the index.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              The most common database mistake is adding an index in panic. The
              disciplined path is the reverse: understand the access path first,
              then shape the physical design to match it. Three steps, every
              time.
            </p>
          </Reveal>

          <motion.ol
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="mt-10 grid gap-4 md:grid-cols-3"
            aria-label="Performance discipline steps"
          >
            {performanceSteps.map((s, idx) => {
              const StepIcon = s.icon
              const isLast = idx === performanceSteps.length - 1
              return (
                <motion.li key={s.step} variants={staggerItem} className="relative">
                  <Card className="h-full bg-card">
                    <CardContent className="flex h-full flex-col gap-4 pt-6">
                      <div className="flex items-center justify-between">
                        <span className="flex size-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                          <StepIcon className="size-5" />
                        </span>
                        <span className="font-mono text-2xl font-bold text-muted-foreground/40">
                          {s.step}
                        </span>
                      </div>
                      <div className="text-lg font-semibold text-foreground">
                        {s.title}
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {s.desc}
                      </p>
                      {!isLast && (
                        <ChevronRight
                          className="absolute -right-3 top-1/2 hidden size-5 -translate-y-1/2 text-accent/50 md:block"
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
            <div className="mt-6 rounded-xl border border-accent/30 bg-accent/[0.04] px-5 py-4">
              <p className="text-sm leading-relaxed text-foreground">
                <span className="font-semibold text-accent">Rule of thumb:</span>{' '}
                if you cannot recite the access path for the query you are
                indexing, you are not tuning — you are gambling. Re-verify the
                plan after every DDL change.
              </p>
            </div>
          </Reveal>
        </Section>
      </div>

      {/* ---------- Security model ---------- */}
      <Section id="database-security" className="py-16 sm:py-24">
        <SectionHeader
          eyebrow="Security Model"
          title="Defense at the data layer — least privilege, enforced"
          description="Security is not bolted on at the application; it is built into the schema. The application connects with the minimum privilege required, and row-level security guarantees that no query can escape its tenant scope."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:items-start">
          {/* Layered diagram */}
          <Reveal>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                <Lock className="size-3.5 text-accent" />
                Layered defense — top to bottom
              </div>
              {securityLayers.map((layer, idx) => {
                const LayerIcon = layer.icon
                return (
                  <div key={layer.label}>
                    <div className="flex items-start gap-4 rounded-xl border bg-card p-4 transition-colors hover:border-accent/40">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <LayerIcon className="size-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono text-xs text-accent/70">
                            L{idx + 1}
                          </span>
                          <span className="text-base font-semibold text-foreground">
                            {layer.label}
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {layer.detail}
                        </p>
                      </div>
                    </div>
                    {idx < securityLayers.length - 1 && (
                      <div
                        className="ml-9 h-3 w-px bg-border"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                )
              })}
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge variant="outline" className="text-muted-foreground">
                  <ShieldCheck className="size-3 text-accent" />
                  Fail-closed predicates
                </Badge>
                <Badge variant="outline" className="text-muted-foreground">
                  <KeyRound className="size-3 text-accent" />
                  No direct base-table grants
                </Badge>
              </div>
            </div>
          </Reveal>

          {/* RLS code */}
          <Reveal delay={0.08}>
            <CodeBlock
              language="sql"
              code={rlsCode}
              caption="VPD policy + predicate function — tenant isolation enforced at the database, not the application."
            />
          </Reveal>
        </div>
      </Section>

      {/* ---------- Closing ---------- */}
      <div className="border-t bg-primary text-primary-foreground">
        <Section id="database-closing" className="py-16 sm:py-20">
          <Reveal className="max-w-3xl">
            <Eyebrow className="text-accent">Closing</Eyebrow>
            <h2 className="mt-4 text-balance text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
              A data platform is engineered — constraints, packages, plans,
              and policies working together.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-primary-foreground/80">
              If your database is the bottleneck, the schema is the spec, or
              the security model needs to survive audit — I would be glad to
              walk through modeling, performance, or a hands-on review of your
              execution plans.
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
