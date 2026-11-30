import Link from "next/link"
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react"

import { config } from "../data/config"

const navigation = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/#contact" },
]

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg2/40">
      <div className="section-shell py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link
              href="/#home"
              className="inline-flex items-center gap-3 font-display text-lg font-semibold"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan/30 bg-gradient-to-br from-primary/25 to-violet/20 font-mono text-xs font-bold text-cyan">
                MF
              </span>
              Muhammad Fahad
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              AI/ML and full-stack AI engineer building agents, RAG systems,
              FastAPI backends, and production-ready intelligent software.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/5 px-3 py-1.5 text-xs text-cyan">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_8px_rgba(85,214,255,0.9)]" />
              Available for AI engineering opportunities
            </div>
          </div>

          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted transition hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
              Connect
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${config.email}`}
                  className="inline-flex items-center gap-2 text-muted transition hover:text-accent"
                >
                  <Mail className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                  Email
                </a>
              </li>
              <li>
                <a
                  href={config.github}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted transition hover:text-accent"
                >
                  <Github className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={config.linkedin}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted transition hover:text-accent"
                >
                  <Linkedin
                    className="h-3.5 w-3.5 text-cyan"
                    aria-hidden="true"
                  />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={config.upwork}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted transition hover:text-accent"
                >
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-cyan"
                    aria-hidden="true"
                  />
                  Upwork
                </a>
              </li>
              <li>
                <a
                  href={config.fiverr}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted transition hover:text-accent"
                >
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-cyan"
                    aria-hidden="true"
                  />
                  Fiverr
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
              Current focus
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>AI agents with guardrails</li>
              <li>RAG &amp; grounded LLMs</li>
              <li>FastAPI backends</li>
              <li>Full-stack AI products</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Muhammad Fahad. All rights reserved.</p>
          <p className="font-mono text-xs text-muted/70">
            Built with Next.js · Synced with GitHub
          </p>
        </div>
      </div>
    </footer>
  )
}
