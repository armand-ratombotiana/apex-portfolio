'use client'

import * as React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet'
import { ThemeToggle } from '@/components/portfolio/theme-toggle'
import { profile, navItems, type ViewId } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

export function Navigation({
  active,
  onNavigate,
}: {
  active: ViewId
  onNavigate: (v: ViewId) => void
}) {
  const [scrolled, setScrolled] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (v: ViewId) => {
    onNavigate(v)
    setMobileOpen(false)
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled
          ? 'border-b border-border/80 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60'
          : 'border-b border-transparent bg-background/0'
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <button
          onClick={() => go('home')}
          className="group flex items-center gap-2.5"
          aria-label="Go to home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary font-mono text-sm font-bold text-primary-foreground transition-transform group-hover:scale-105">
            {profile.initials}
          </span>
          <span className="hidden flex-col items-start leading-none sm:flex">
            <span className="text-sm font-semibold text-foreground">{profile.name}</span>
            <span className="text-[11px] text-muted-foreground">Enterprise Architect</span>
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className={cn(
                'relative rounded-md px-3 py-2 text-sm font-medium transition-colors',
                active === item.id
                  ? 'text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {item.label}
              {active === item.id && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-accent"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            size="sm"
            className="hidden sm:inline-flex"
            onClick={() => go('about')}
          >
            Let&apos;s talk
            <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
          </Button>

          {/* Mobile menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[360px]">
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between border-b px-5 py-4">
                  <span className="font-semibold">Navigation</span>
                  <SheetClose asChild>
                    <Button variant="ghost" size="icon" aria-label="Close menu">
                      <X className="h-5 w-5" />
                    </Button>
                  </SheetClose>
                </div>
                <nav className="flex-1 overflow-y-auto px-2 py-3" aria-label="Mobile">
                  {navItems.map((item, i) => (
                    <button
                      key={item.id}
                      onClick={() => go(item.id)}
                      className={cn(
                        'flex w-full items-center justify-between rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors',
                        active === item.id
                          ? 'bg-primary/10 text-primary'
                          : 'text-foreground hover:bg-muted'
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {item.label}
                      </span>
                      {active === item.id && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                    </button>
                  ))}
                </nav>
                <div className="border-t p-5">
                  <Button className="w-full" onClick={() => go('about')}>
                    Start a conversation
                    <ArrowUpRight className="ml-1 h-4 w-4" />
                  </Button>
                  <p className="mt-3 text-center text-xs text-muted-foreground">{profile.email}</p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
