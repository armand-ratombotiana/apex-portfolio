'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { Section, Eyebrow } from '@/components/portfolio/shared/section'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Icon } from '@/components/portfolio/shared/icon'
import { apexExpertise, databaseExpertise, integrationExpertise, devopsExpertise } from '@/lib/portfolio-data'
import ApexSection from '@/components/portfolio/sections/apex-section'
import DatabaseSection from '@/components/portfolio/sections/database-section'
import IntegrationSection from '@/components/portfolio/sections/integration-section'
import DevOpsSection from '@/components/portfolio/sections/devops-section'

const tabs = [
  { id: 'apex', label: apexExpertise.label, icon: apexExpertise.icon, tagline: apexExpertise.tagline, Component: ApexSection },
  { id: 'database', label: databaseExpertise.label, icon: databaseExpertise.icon, tagline: databaseExpertise.tagline, Component: DatabaseSection },
  { id: 'integration', label: integrationExpertise.label, icon: integrationExpertise.icon, tagline: integrationExpertise.tagline, Component: IntegrationSection },
  { id: 'devops', label: devopsExpertise.label, icon: devopsExpertise.icon, tagline: devopsExpertise.tagline, Component: DevOpsSection },
] as const

export default function ExpertiseSection() {
  const [active, setActive] = React.useState<string>('apex')
  const current = tabs.find((t) => t.id === active)!

  return (
    <div>
      <Section className="pb-0">
        <div className="max-w-3xl">
          <Eyebrow>Expertise</Eyebrow>
          <h1 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Deep technical mastery across the Oracle enterprise stack
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Four disciplines, one architect. Select a domain to explore the capabilities, patterns,
            and code that underpin the systems I deliver.
          </p>
        </div>

        <Tabs value={active} onValueChange={setActive} className="mt-10">
          <TabsList
            aria-label="Expertise domains"
            className="flex h-auto w-full flex-wrap gap-1 overflow-x-auto rounded-xl border bg-card p-1.5 scrollbar-thin"
          >
            {tabs.map((t) => (
              <TabsTrigger
                key={t.id}
                value={t.id}
                className="flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <Icon name={t.icon} className="h-4 w-4" />
                <span className="whitespace-nowrap">{t.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((t) => (
            <TabsContent key={t.id} value={t.id} className="mt-0 focus-visible:outline-none">
              {active === t.id && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <t.Component />
                </motion.div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </Section>
    </div>
  )
}
