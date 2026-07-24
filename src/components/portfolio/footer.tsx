'use client'

import * as React from 'react'
import { ArrowUpRight, Mail, MapPin, Github, Linkedin } from 'lucide-react'
import { profile, navItems, type ViewId } from '@/lib/portfolio-data'

export function Footer({ onNavigate }: { onNavigate: (v: ViewId) => void }) {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-auto border-t border-border bg-background">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary font-mono text-sm font-bold text-primary-foreground">
                {profile.initials}
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-sm font-semibold text-foreground">{profile.name}</span>
                <span className="text-[11px] text-muted-foreground">{profile.role}</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Enterprise Application Architect specializing in Oracle ecosystems, business-critical
              applications, database engineering, integration architecture, and digital transformation.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                <Mail className="h-3.5 w-3.5" />
                Email
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
            </div>
          </div>

          {/* Sitemap */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Explore
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 lg:grid-cols-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Availability
            </h3>
            <p className="mt-4 text-sm text-foreground">{profile.availability}</p>
            <div className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{profile.location}</span>
            </div>
            <a
              href={`mailto:${profile.email}`}
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-accent"
            >
              {profile.email}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © {year} {profile.name}. Architecting enterprise systems on Oracle technology.
          </p>
          <p className="font-mono">
            Oracle APEX · PL/SQL · ORDS · Kubernetes · CI/CD
          </p>
        </div>
      </div>
    </footer>
  )
}
