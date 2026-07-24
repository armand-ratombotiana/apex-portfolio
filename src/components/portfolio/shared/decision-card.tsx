'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

/* Technical decision card — ADR style */
export function DecisionCard({
  problem,
  options,
  decision,
  tradeoff,
  result,
}: {
  problem: string
  options: { name: string; note: string }[]
  decision: string
  tradeoff: string
  result: string
}) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <div className="border-b bg-muted/40 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="rounded bg-accent/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
            ADR
          </span>
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Architectural Decision
          </span>
        </div>
        <h4 className="mt-2 text-sm font-semibold text-foreground sm:text-base">{problem}</h4>
      </div>
      <div className="grid gap-4 px-5 py-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Options Considered
          </div>
          <ul className="space-y-1.5">
            {options.map((o, i) => (
              <li key={i} className="flex gap-2 text-sm">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/50" />
                <span>
                  <span className="font-medium text-foreground">{o.name}</span>
                  <span className="text-muted-foreground"> — {o.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
            Decision
          </div>
          <p className="text-sm leading-relaxed text-foreground">{decision}</p>
        </div>
        <div>
          <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Trade-off
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{tradeoff}</p>
        </div>
        <div className="sm:col-span-2 rounded-lg bg-primary/5 px-4 py-3">
          <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Result
          </div>
          <p className="text-sm leading-relaxed text-foreground">{result}</p>
        </div>
      </div>
    </div>
  )
}

/* Technology stack chip */
export function TechChip({ name, className }: { name: string; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border border-border bg-card px-2.5 py-1 font-mono text-xs text-foreground transition-colors hover:border-accent/50 hover:text-accent',
        className
      )}
    >
      {name}
    </span>
  )
}

/* Code block with monospace styling */
export function CodeBlock({
  code,
  language = 'sql',
  caption,
  className,
}: {
  code: string
  language?: string
  caption?: string
  className?: string
}) {
  return (
    <figure className={cn('overflow-hidden rounded-xl border bg-[oklch(0.16_0.02_264)]', className)}>
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-white/40">{language}</span>
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
        <code className="font-mono text-white/90">{code}</code>
      </pre>
      {caption && (
        <figcaption className="border-t border-white/10 px-4 py-2 text-xs text-white/40">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
