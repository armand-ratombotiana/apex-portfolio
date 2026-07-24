'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Clock,
  FileText,
  Search,
  Sparkles,
  Layers,
} from 'lucide-react'
import { articles, profile, type Article } from '@/lib/portfolio-data'
import {
  Section,
  SectionHeader,
  Eyebrow,
  Reveal,
  staggerContainer,
  staggerItem,
} from '@/components/portfolio/shared/section'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

/* ── Helpers ──────────────────────────────────────────────── */

function formatDate(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

const ALL_FILTER = 'All'

/* ── Article reader dialog ────────────────────────────────── */

function ArticleDialog({
  article,
  open,
  onOpenChange,
}: {
  article: Article | null
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-h-[85vh] overflow-y-auto sm:max-w-2xl scrollbar-thin"
        showCloseButton
      >
        {article && (
          <>
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant="outline"
                  className="border-accent/40 bg-accent/10 text-accent"
                >
                  {article.category}
                </Badge>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Abstract
                </span>
              </div>
              <DialogTitle className="mt-2 text-balance text-xl font-semibold leading-tight sm:text-2xl">
                {article.title}
              </DialogTitle>
              <DialogDescription className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  {formatDate(article.date)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readTime}
                </span>
              </DialogDescription>
            </DialogHeader>

            <Separator />

            <div className="space-y-5">
              {/* Lead / excerpt */}
              <p className="text-base font-medium leading-relaxed text-foreground">
                {article.excerpt}
              </p>

              {/* Highlights */}
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <FileText className="h-4 w-4 text-accent" />
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                    Key highlights
                  </h4>
                </div>
                <ul className="space-y-2.5">
                  {article.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 rounded-lg border bg-muted/30 px-4 py-3"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-accent/15 font-mono text-[10px] font-semibold text-accent">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm leading-relaxed text-foreground">
                        {h}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Note */}
              <div className="rounded-lg border border-dashed border-border bg-muted/20 px-4 py-3">
                <p className="text-xs leading-relaxed text-muted-foreground">
                  <span className="font-medium text-foreground">Full article available on request.</span>{' '}
                  These abstracts document decisions and trade-offs from production
                  systems. Complete write-ups are shared with teams and collaborators
                  directly.
                </p>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

/* ── Article card ─────────────────────────────────────────── */

function ArticleCard({
  article,
  onOpen,
  featured = false,
}: {
  article: Article
  onOpen: (a: Article) => void
  featured?: boolean
}) {
  if (featured) {
    return (
      <button
        type="button"
        onClick={() => onOpen(article)}
        aria-label={`Read article: ${article.title}`}
        className="group relative block w-full overflow-hidden rounded-2xl border bg-card p-6 text-left transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg sm:p-8"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-accent/5 via-transparent to-primary/5 opacity-0 transition-opacity group-hover:opacity-100"
        />
        <div className="flex flex-wrap items-center gap-3">
          <Badge className="bg-accent text-white">{article.category}</Badge>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            Featured
          </span>
        </div>

        <h3 className="mt-4 text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
          {article.title}
        </h3>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
          {article.excerpt}
        </p>

        {/* Highlights as compact list */}
        <ul className="mt-5 grid gap-2 sm:grid-cols-3">
          {article.highlights.map((h, i) => (
            <li
              key={i}
              className="flex items-start gap-2 rounded-lg border bg-muted/30 px-3 py-2"
            >
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span className="text-xs leading-snug text-foreground/90">{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {formatDate(article.date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {article.readTime}
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-transform group-hover:translate-x-0.5">
            Read article
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={() => onOpen(article)}
      aria-label={`Read article: ${article.title}`}
      className="group relative flex h-full w-full flex-col rounded-xl border bg-card p-5 text-left transition-all hover:-translate-y-1 hover:border-accent/50 hover:shadow-md"
    >
      <div className="flex items-center justify-between gap-2">
        <Badge variant="outline" className="border-accent/40 bg-accent/10 text-accent">
          {article.category}
        </Badge>
        <ArrowUpRight className="h-4 w-4 text-muted-foreground/40 transition-colors group-hover:text-accent" />
      </div>

      <h3 className="mt-3 text-base font-semibold leading-snug tracking-tight text-foreground">
        {article.title}
      </h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
        {article.excerpt}
      </p>

      {/* Spacer pushes meta to bottom */}
      <div className="flex-1" />

      <Separator className="my-4" />

      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3 w-3" />
            {formatDate(article.date)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3 w-3" />
            {article.readTime}
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-md border border-border bg-muted/30 px-1.5 py-0.5 font-mono text-[10px]">
          <FileText className="h-3 w-3" />
          {article.highlights.length}
        </span>
      </div>
    </button>
  )
}

/* ── Section ──────────────────────────────────────────────── */

export default function ArticlesSection() {
  const [openArticle, setOpenArticle] = React.useState<Article | null>(null)
  const [filter, setFilter] = React.useState<string>(ALL_FILTER)

  const categories = React.useMemo(
    () => [ALL_FILTER, ...Array.from(new Set(articles.map((a) => a.category)))],
    []
  )

  const featured = articles[0]
  const rest = articles.slice(1)

  const filtered = React.useMemo(
    () => (filter === ALL_FILTER ? rest : rest.filter((a) => a.category === filter)),
    [filter, rest]
  )

  return (
    <Section id="articles" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-dot opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />

      {/* ── Header ──────────────────────────────────────────── */}
      <SectionHeader
        eyebrow="Technical Articles"
        title={
          <span className="text-balance">
            Knowledge shared from{' '}
            <span className="text-accent">the engine room</span>
          </span>
        }
        description="I write to clarify my own thinking — and to leave a trail for the next engineer facing the same problem. These pieces document decisions, trade-offs, and disciplines learned shipping production Oracle systems."
      />

      {/* ── Featured article ────────────────────────────────── */}
      <Reveal className="mt-12">
        <ArticleCard article={featured} onOpen={setOpenArticle} featured />
      </Reveal>

      {/* ── Categories band (filter pills) ──────────────────── */}
      <Reveal className="mt-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Filter by category
            </span>
          </div>
          <div
            role="tablist"
            aria-label="Article categories"
            className="flex flex-wrap gap-2"
          >
            {categories.map((c) => {
              const isActive = c === filter
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(c)}
                  className={cn(
                    'inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                    isActive
                      ? 'border-accent/40 bg-accent/10 text-accent'
                      : 'border-border bg-card text-muted-foreground hover:text-foreground'
                  )}
                >
                  {c}
                </button>
              )
            })}
          </div>
        </div>
      </Reveal>

      {/* ── Article grid ────────────────────────────────────── */}
      <motion.ul
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((article) => (
          <motion.li key={article.id} variants={staggerItem} className="h-full">
            <ArticleCard article={article} onOpen={setOpenArticle} />
          </motion.li>
        ))}
      </motion.ul>

      {filtered.length === 0 && (
        <div className="mt-6 flex flex-col items-center justify-center rounded-xl border border-dashed py-12 text-center">
          <BookOpen className="h-8 w-8 text-muted-foreground/50" />
          <p className="mt-3 text-sm text-muted-foreground">
            No articles in this category yet.
          </p>
        </div>
      )}

      {/* ── Writing philosophy band ─────────────────────────── */}
      <Reveal className="mt-16">
        <div className="relative overflow-hidden rounded-2xl border bg-primary px-6 py-10 text-primary-foreground sm:px-10 sm:py-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-12 -bottom-12 h-48 w-48 rounded-full bg-accent/20 blur-3xl"
          />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5">
              <Layers className="h-6 w-6 text-accent" />
            </div>
            <div className="max-w-3xl">
              <p className="text-lg font-medium leading-snug sm:text-xl">
                I write to make my reasoning inspectable.{' '}
                <span className="text-accent">
                  Every article documents a decision, a trade-off, or a discipline — not a tutorial.
                </span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/70">
                Tutorials age; reasoning compounds. These pieces are written the way
                I think about systems: explicitly, with the constraints visible and
                the alternatives named. If a position here is wrong, the article
                should make that falsifiable.
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* ── Closing CTA ─────────────────────────────────────── */}
      <Reveal className="mt-12">
        <div className="flex flex-col items-start justify-between gap-4 border-t pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-muted-foreground">
            Looking for a perspective on a specific Oracle challenge?{' '}
            <span className="text-foreground">Start a conversation.</span>
          </p>
          <a
            href={`mailto:${profile.email}?subject=Article%20discussion`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
          >
            Get in touch
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </Reveal>

      {/* ── Reader dialog ───────────────────────────────────── */}
      <ArticleDialog
        article={openArticle}
        open={openArticle !== null}
        onOpenChange={(o) => !o && setOpenArticle(null)}
      />
    </Section>
  )
}
