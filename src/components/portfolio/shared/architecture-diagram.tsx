'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export type ArchLayer = { node: string; detail: string }

/* Layered architecture diagram — vertical flow with connection lines */
export function ArchitectureDiagram({
  layers,
  className,
}: {
  layers: ArchLayer[]
  className?: string
}) {
  return (
    <div className={cn('relative', className)}>
      <div className="flex flex-col items-stretch gap-0">
        {layers.map((layer, i) => (
          <div key={i} className="relative">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                'relative z-10 rounded-xl border bg-card p-4 shadow-sm transition-colors hover:border-accent/50',
                i % 2 === 0 ? 'sm:ml-8' : 'sm:mr-8'
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="font-mono text-sm font-semibold text-foreground">{layer.node}</div>
                <div className="h-2 w-2 shrink-0 rounded-full bg-accent" />
              </div>
              <div className="mt-1 text-xs text-muted-foreground">{layer.detail}</div>
            </motion.div>
            {i < layers.length - 1 && (
              <div className="flex justify-center py-1.5" aria-hidden>
                <ChevronDown className="h-4 w-4 text-muted-foreground/60" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

/* Horizontal flow diagram for integration/pipeline views */
export function FlowDiagram({
  steps,
  className,
}: {
  steps: { label: string; sub?: string }[]
  className?: string
}) {
  return (
    <div className={cn('flex flex-wrap items-stretch gap-2', className)}>
      {steps.map((s, i) => (
        <React.Fragment key={i}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="flex min-w-[140px] flex-1 flex-col justify-center rounded-lg border bg-card px-4 py-3"
          >
            <div className="font-mono text-xs font-semibold text-foreground">{s.label}</div>
            {s.sub && <div className="mt-0.5 text-[11px] text-muted-foreground">{s.sub}</div>}
          </motion.div>
          {i < steps.length - 1 && (
            <div className="hidden items-center text-muted-foreground/50 sm:flex" aria-hidden>
              →
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  )
}
