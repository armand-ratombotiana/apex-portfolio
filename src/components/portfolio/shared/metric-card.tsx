'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

/* Executive metric card */
export function MetricCard({
  value,
  label,
  sub,
  className,
  accent = false,
}: {
  value: string
  label: string
  sub?: string
  className?: string
  accent?: boolean
}) {
  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-xl border bg-card p-5 transition-colors hover:border-accent/40',
        className
      )}
    >
      <div
        className={cn(
          'pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl transition-opacity',
          accent ? 'bg-accent/20 opacity-100' : 'bg-primary/10 opacity-0 group-hover:opacity-100'
        )}
      />
      <div
        className={cn(
          'text-3xl font-semibold tracking-tight sm:text-4xl',
          accent ? 'text-accent' : 'text-foreground'
        )}
      >
        {value}
      </div>
      <div className="mt-2 text-sm font-medium text-foreground">{label}</div>
      {sub && <div className="mt-1 text-xs text-muted-foreground">{sub}</div>}
    </div>
  )
}

/* Inline stat pill */
export function StatPill({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex items-baseline gap-2 rounded-full border bg-card/60 px-4 py-2">
      <span className="text-sm font-semibold text-accent">{value}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  )
}

/* Animated number counter for hero metrics */
export function AnimatedValue({
  value,
  className,
}: {
  value: string
  className?: string
}) {
  return (
    <motion.span
      className={className}
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {value}
    </motion.span>
  )
}
