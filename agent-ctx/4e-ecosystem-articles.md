# Task 4e — Ecosystem + Articles Sections

**Agent:** full-stack-developer (Ecosystem + Articles)
**Task:** Build `ecosystem-section.tsx` and `articles-section.tsx` for the enterprise architect portfolio.

## Files Created
- `/home/z/my-project/src/components/portfolio/sections/ecosystem-section.tsx`
- `/home/z/my-project/src/components/portfolio/sections/articles-section.tsx`

## Key Decisions

### Ecosystem Section
- **NOT a logo wall.** Interactive explorer: dual-mode category nav (horizontal scroll pills on mobile, vertical sidebar on desktop `lg:grid-cols-[280px_1fr]`).
- `useState<string>` for `active` (default `techEcosystem[0].id` = "oracle"); `current` derived via `.find()`.
- `AnimatePresence mode="wait"` with `motion.div key={current.id}` for smooth panel swap on category change.
- Selected category renders rich tech cards (name prominent + note muted) in a stagger grid.
- Secondary full-overview grid (`sm:grid-cols-2 lg:grid-cols-4`) of all 8 categories — each card jumps back to the explorer and sets the category active.
- Stack philosophy band on navy primary with accent blur halo.

### Articles Section
- Featured article (first entry) rendered as a full-width gradient-bordered card with 3-column highlights grid.
- Grid of remaining 5 articles: `sm:grid-cols-2 lg:grid-cols-3`, hover lift + accent border, clamped excerpt, meta row (date · readTime), highlights count chip.
- **Dialog modal reader (explicitly required):** controlled via `useState<Article | null>`; entire card is the affordance (no DialogTrigger). `DialogContent` is `max-h-[85vh] overflow-y-auto scrollbar-thin`. Shows category, date, readTime, excerpt as lead, numbered highlights list, and an honest "Full article available on request" note (abstracts not fake body copy).
- **Categories filter pills (nice-to-have, wired up):** derived distinct categories with `useState<string>` filter ("All" default) + `useMemo` for live filtering; empty-state fallback included.
- Writing philosophy band on navy primary.

## Cross-Cutting
- Real content only from `@/lib/portfolio-data.ts` (`techEcosystem`, `articles`, `profile`). No placeholder lorem.
- `Reveal` + `staggerContainer`/`staggerItem` for scroll animations on grids.
- Color discipline: `text-accent` for emphasis, `bg-primary` + `text-primary-foreground` for philosophy bands, `bg-card`/`border`/`text-muted-foreground` for surfaces. No indigo/blue.
- Responsive at 375px (single column, horizontal pill scroll, stacked CTAs) and 1280px (sidebar + 4-col overview, 3-col article grid).
- Accessibility: semantic `<nav>`/`<ul>`/`<button>` with `role="tab"`/`aria-selected`, `aria-label` on card buttons, keyboard-accessible controls.
- TypeScript strict, no `any`. `'use client'` at top of both files.
- `bun run lint` — clean. Dev server compiles without errors.

## Dependencies on Previous Work
- Consumed shared components: `Section`, `SectionHeader`, `Eyebrow`, `Reveal`, `staggerContainer`, `staggerItem` (from `shared/section.tsx`), `TechChip` (from `shared/decision-card.tsx`).
- Did NOT modify `portfolio-data.ts`, `globals.css`, `layout.tsx`, or any shared component.
- Did NOT import `Icon` from `shared/icon.tsx` directly — instead used a local `localIconMap` for category icons (Database, Layout, Server, Container, ShieldCheck, Network, MonitorSmartphone) with `Layers` fallback, to avoid coupling to the shared map's stricter set. This keeps the ecosystem section self-contained while still using the same Lucide icons.
