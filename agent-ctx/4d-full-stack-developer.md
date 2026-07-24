# Task 4d — Integration + DevOps Section Builder

## Agent
full-stack-developer (Integration + DevOps)

## Files Created
- `src/components/portfolio/sections/integration-section.tsx` (default export `IntegrationSection`)
- `src/components/portfolio/sections/devops-section.tsx` (default export `DevOpsSection`)

## What Was Built

### integration-section.tsx
1. Hero — Eyebrow "Integration Architecture", h1 = `integrationExpertise.tagline`, intro as lead, tech chips.
2. **Custom Integration Topology** (inline motion divs, not generic FlowDiagram):
   - Clients row: APEX Web App / Mobile / Partner APIs / Batch Jobs
   - OAuth 2.0 Gateway · API Gateway
   - ORDS REST Layer (`/ords/r/{schema}/v1/*`)
   - PL/SQL Handler Packages
   - Oracle Database 19c / 23ai
   - Side rail: LDAP/SSO (OIDC) identity, Anti-Corruption legacy adapters, Circuit Breaker · DLQ resilience
   - Legend row + tone-coded card styling (client / gateway / compute / data / cross-cutting)
3. Capabilities grid (6 cards) using `staggerContainer`/`staggerItem`.
4. ORDS REST module code example — `ORDS.DEFINE_MODULE` + `DEFINE_TEMPLATE` with versioned path, OAuth scopes, idempotency key on POST. Plus a "Why this shape" explanation card.
5. Identity & Security band — 5-step horizontal flow (User → LDAP/SSO → OAuth Token → JWT → ORDS API) with icons + 3 supporting cards.
6. Resilience patterns grid — Circuit Breaker, Retry w/ Backoff, DLQ, Idempotent Consumer.
7. Closing CTA card on navy primary.

### devops-section.tsx
1. Hero — Eyebrow "DevOps & Platform Engineering", h1 = `devopsExpertise.tagline`, intro as lead.
2. **Delivery Pipeline visual** — 8 stages: Commit → CI Build → Automated Tests → SQLcl Deploy → Smoke Tests → Approval Gate (highlighted GATE) → Production Release → Monitor. Numbered badges + 3 annotation callouts.
3. Capabilities grid (6 cards).
4. Two realistic manifests:
   - **Dockerfile** — multi-stage ORDS 24.3 build, slim runtime, non-root, healthcheck, JVM opts.
   - **K8s Deployment + Service** — 3 replicas, runAsNonRoot, resource requests/limits, vault-injected secret, readiness + liveness probes.
5. Environment Management band — 4-step dev → test → staging → production stepper with data-source column + accent data-masking callout (GDPR/audit-ready badge).
6. Observability & Recovery band — 2-column Cards: Observability (Metrics on SLOs, Structured logging, Distributed tracing, Alerting on impact) + Backup & Recovery (RMAN + logical, PITR, Tested restores, Documented RTO/RPO).
7. Closing CTA card on navy primary with uptime stats.

## Key Decisions
- Built custom inline topology + pipeline diagrams (motion divs) for richer semantics than generic `FlowDiagram`.
- `'use client'` at top; no `any`; React.ComponentType for icon props; strict TS throughout.
- Code/manifest examples are technically credible with real ORDS, real Oracle container registry, real K8s `apps/v1` syntax.
- Mobile-first responsive (375px stacks → 1280px grid); semantic `<section>`; `Reveal` scroll animations; `aria-hidden` on decorative connectors.
- All copy is real, no lorem.

## Lint Status
`bun run lint` — clean (no errors, no warnings). Dev server compiles successfully.
