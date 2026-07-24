# Task 4c — APEX + Database Sections

**Agent:** full-stack-developer (APEX + Database)
**Task:** Build `apex-section.tsx` and `database-section.tsx`

## Work Log

1. Read `/home/z/my-project/worklog.md` to understand the design system (navy primary / Oracle-red accent, oklch palette), data model (`ExpertiseArea` type), and shared components already built.
2. Read `src/lib/portfolio-data.ts` to extract the exact `apexExpertise` (8 capabilities) and `databaseExpertise` (7 capabilities) content, plus the `profile` object for the closing CTA email.
3. Inspected shared primitives: `Section`, `SectionHeader`, `Eyebrow`, `Reveal`, `staggerContainer`/`staggerItem` (from `shared/section.tsx`); `CodeBlock`, `TechChip` (from `shared/decision-card.tsx`); `Icon` (from `shared/icon.tsx`).
4. Inspected shadcn/ui `Card`, `Badge`, `Separator`, `Accordion` APIs to use them idiomatically.
5. Authored `apex-section.tsx` — six blocks: hero, positioning callout (✗/✓ contrast), capabilities grid (8 cards, staggered), two PL/SQL `CodeBlock` examples (APEX page process + `PKG_WORKFORCE.submit_approval` controlled-mutation package), 5-step deployment pipeline visual, closing CTA.
6. Authored `database-section.tsx` — six blocks: hero, capabilities grid (7 cards, staggered, 3-col on desktop), two `CodeBlock` examples (bulk reconcile with `FORALL SAVE EXCEPTIONS` + plan-driven DDL with `EXPLAIN PLAN`/`DBMS_XPLAN`/interval partitioning), 3-step performance discipline callout, security model mini-section with layered defense diagram + VPD/`DBMS_RLS` RLS code, closing CTA.
7. Ran `bun run lint` — clean, no errors.
8. Checked `dev.log` — compiles cleanly, no errors.

## Key decisions

- **Code realism over decoration:** Every `CodeBlock` contains real, syntactically credible PL/SQL with comments — controlled mutation packages, autonomous audit, `FORALL SAVE EXCEPTIONS`, `SQL%BULK_EXCEPTIONS`, `EXPLAIN PLAN` + `DBMS_XPLAN`, interval partitioning, `DBMS_RLS` VPD with fail-closed predicate. This is what proves credibility to a technical reviewer.
- **Capabilities have no per-item icon in the data model** — used a numbered `01`/`02` monospace badge in the card header instead, giving the page a "engineering documentation" feel.
- **Positioning callout** uses a destructive-tinted card (✗) vs an accent-tinted card (✓) for the APEX "low-code toy vs enterprise platform" contrast.
- **Deployment & performance visuals** built inline with `motion` staggered cards + `ChevronRight` connectors between steps (desktop only).
- **Security model** uses a vertical 4-layer defense diagram (L1–L4) with connector lines, paired with the RLS `CodeBlock` side-by-side on desktop.
- **Closing CTA** uses `profile.email` for a mailto + a `#case-studies` anchor link, styled on the `bg-primary` band for visual weight.
- Responsive at 375px (single column, stacked steps) and 1280px (2–3 col grids, horizontal step flow).
- `'use client'` at top of both files; TypeScript strict with no `any`.

## Files created

- `/home/z/my-project/src/components/portfolio/sections/apex-section.tsx`
- `/home/z/my-project/src/components/portfolio/sections/database-section.tsx`

## Code examples included

**APEX section:**
- APEX page process — session-state-protected, bind-variable validation, delegation to package (`validate_before_submit`)
- `PKG_WORKFORCE.submit_approval` — controlled mutation package body with ACL assertion, autonomous audit, rollback + raise on failure

**Database section:**
- `reconcile_batch` — bulk reconcile with `BULK COLLECT LIMIT 500`, `FORALL SAVE EXCEPTIONS`, per-row audit via `SQL%BULK_EXCEPTIONS`
- Plan-driven DDL — `EXPLAIN PLAN` + `DBMS_XPLAN` review, composite index with prefix compression, interval range partitioning
- `DBMS_RLS.ADD_POLICY` + `rls_tenant.predicate` — VPD tenant isolation with fail-closed `1 = 0` predicate
