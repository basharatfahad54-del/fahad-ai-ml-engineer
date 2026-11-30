import {
  ArrowRight,
  BookOpenText,
  Bot,
  DatabaseZap,
  LayoutDashboard,
  ScanEye,
  ServerCog,
  Sparkles,
} from "lucide-react"

import { services, type ServiceIcon } from "../data/services"

const icons: Record<ServiceIcon, typeof Sparkles> = {
  sparkles: Sparkles,
  bot: Bot,
  book: BookOpenText,
  scan: ScanEye,
  server: ServerCog,
  layout: LayoutDashboard,
  database: DatabaseZap,
}

export default function Services() {
  return (
    <section id="services" className="section-shell py-20 sm:py-24">
      <div className="reveal">
        <p className="section-label">Services</p>
        <h2 className="section-heading">
          AI Engineering and Automation Services
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          Practical AI engineering, Python and Node.js APIs, and React.js
          full-stack delivery for teams that need working software, not another
          prototype graveyard.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => {
          const Icon = icons[service.icon]
          return (
            <article
              key={service.title}
              className="glass-card reveal group flex h-full flex-col p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/40"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/25 bg-primary/10">
                  <Icon
                    className="h-5 w-5 text-cyan"
                    aria-hidden="true"
                  />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted/70">
                  {service.tag}
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold">
                {service.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {service.desc}
              </p>
            </article>
          )
        })}
      </div>

      <div className="reveal mt-10 flex flex-col gap-5 overflow-hidden rounded-3xl border border-cyan/25 bg-gradient-to-r from-primary/10 via-violet/10 to-cyan/10 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="font-display text-xl font-semibold">
            Need a Python AI engineer for your next product?
          </p>
          <p className="mt-2 text-sm text-muted">
            Agents, RAG applications, automation workflows, or custom AI web
            apps — let&apos;s scope it and build it.
          </p>
        </div>
        <a href="/#contact" className="primary-button shrink-0 px-6 py-3">
          Discuss your project
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
