'use client'

import * as React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Navigation } from '@/components/portfolio/navigation'
import { Footer } from '@/components/portfolio/footer'
import { type ViewId } from '@/lib/portfolio-data'
import HomeSection from '@/components/portfolio/sections/home-section'
import AboutSection from '@/components/portfolio/sections/about-section'
import CaseStudiesSection from '@/components/portfolio/sections/case-studies-section'
import ApexSection from '@/components/portfolio/sections/apex-section'
import DatabaseSection from '@/components/portfolio/sections/database-section'
import IntegrationSection from '@/components/portfolio/sections/integration-section'
import DevOpsSection from '@/components/portfolio/sections/devops-section'
import EcosystemSection from '@/components/portfolio/sections/ecosystem-section'
import ArticlesSection from '@/components/portfolio/sections/articles-section'

export default function Home() {
  const [view, setView] = React.useState<ViewId>('home')
  const mainRef = React.useRef<HTMLElement>(null)

  const navigate = React.useCallback((v: ViewId) => {
    setView(v)
    // Scroll to top on view change
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  // Update document title on view change for SEO/UX
  React.useEffect(() => {
    const titles: Record<ViewId, string> = {
      home: 'RATOMBOTIANA Armand Judicael — Senior Oracle APEX Developer & Technical Lead',
      about: 'About — Enterprise Application Architect',
      'case-studies': 'Enterprise Case Studies — Oracle APEX Architecture',
      apex: 'Oracle APEX Expertise — Enterprise Application Platform',
      database: 'Database Engineering — Oracle PL/SQL & Performance',
      integration: 'Integration Architecture — ORDS, REST, SSO',
      devops: 'DevOps & Platform Engineering — Kubernetes, CI/CD',
      ecosystem: 'Technology Ecosystem — Oracle Enterprise Stack',
      articles: 'Technical Articles — Oracle, PL/SQL, Architecture',
    }
    document.title = titles[view]
  }, [view])

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navigation active={view} onNavigate={navigate} />

      <main ref={mainRef} className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {view === 'home' && <HomeSection onNavigate={navigate} />}
            {view === 'about' && <AboutSection onNavigate={navigate} />}
            {view === 'case-studies' && <CaseStudiesSection />}
            {view === 'apex' && <ApexSection />}
            {view === 'database' && <DatabaseSection />}
            {view === 'integration' && <IntegrationSection />}
            {view === 'devops' && <DevOpsSection />}
            {view === 'ecosystem' && <EcosystemSection />}
            {view === 'articles' && <ArticlesSection />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} />
    </div>
  )
}
