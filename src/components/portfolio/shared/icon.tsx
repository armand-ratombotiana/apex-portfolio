'use client'

import * as React from 'react'
import {
  Layout,
  Database,
  Code2,
  Network,
  Container,
  ShieldCheck,
  Layers,
  Gauge,
  GitBranch,
  Users,
  BookOpen,
  Server,
  MonitorSmartphone,
  Target,
  GraduationCap,
  type LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  Layout,
  Database,
  Code2,
  Network,
  Container,
  ShieldCheck,
  Layers,
  Gauge,
  GitBranch,
  Users,
  BookOpen,
  Server,
  MonitorSmartphone,
  Target,
  GraduationCap,
}

export function Icon({
  name,
  className,
}: {
  name: string
  className?: string
}) {
  const Cmp = iconMap[name] ?? Layout
  return <Cmp className={className} />
}

export { iconMap }
