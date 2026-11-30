import {
  ArrowRight,
  BadgeCheck,
  Bot,
  BrainCircuit,
  DatabaseZap,
  Layers3,
  ServerCog,
} from "lucide-react"

const certifications = [
  {
    title: "Microsoft Azure AI Fundamentals",
    issuer: "Microsoft",
    detail: "AI concepts, workloads and responsible AI foundations.",
  },
  {
    title: "Huawei HCIA-AI",
    issuer: "Huawei",
    detail: "AI/ML fundamentals, neural networks and practical model workflows.",
  },
]

const focusAreas = [
  {
    icon: Bot,
    title: "AI Agents",
    detail: "Planners, tool use, permission gates and auditable execution.",
  },
  {
    icon: Layers3,
    title: "RAG Systems",
    detail: "Grounded LLM answers with retrieval, citations and evaluation.",
  },
  {
    icon: ServerCog,
    title: "FastAPI Backends",
    detail: "Typed, testable APIs with authentication and clean integrations.",
  },
  {
    icon: BrainCircuit,
    title: "Full-Stack AI",
    detail: "React.js interfaces connected to reliable Python and Node.js AI services.",
  },
]

export default function About() {
  return (
    <section id="about" className="section-shell reveal py-20 sm:py-24">
      <p className="section-label">About</p>
      <h2 className="section-heading">
        Engineering AI that works beyond the demo
      </h2>
      <p className="mt-4 max-w-2xl text-muted">
        My approach is simple: understand the problem, design for constraints,
        build the smallest reliable system, then make it explainable and
        maintainable.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="space-y-5">
          <div className="glass-card p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan/30 bg-cyan/10">
                <DatabaseZap className="h-5 w-5 text-cyan" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-semibold">
                Engineering philosophy
              </h3>
            </div>
            <div className="mt-5 space-y-4 leading-relaxed text-muted">
              <p>
                I&apos;m Engr. Muhammad Fahad, a Microsoft &amp; Huawei certified
                AI/ML engineer focused on practical AI engineering and
                intelligent software development. I build autonomous agents,
                automation systems, and Python-based software designed to work
                reliably in the real world.
              </p>
              <p>
                I translate business problems into technical solutions by
                designing AI architectures, integrating LLMs and APIs, building
                RAG systems and agents, developing robust FastAPI and Node.js
                backends, and shipping full-stack AI applications with React.js
                interfaces. My work centers on clarity, explainability, and
                dependable delivery.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="/#projects" className="secondary-button">
                See what I&apos;ve built
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="/#services" className="secondary-button">
                AI engineering services
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
              Certifications
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {certifications.map((certification) => (
                <div
                  key={certification.title}
                  className="rounded-xl border border-border bg-card/50 p-4"
                >
                  <BadgeCheck
                    className="h-5 w-5 text-cyan"
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-sm font-medium text-accent">
                    {certification.title}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan/80">
                    {certification.issuer}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {certification.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
              Core focus areas
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {focusAreas.map((area) => {
                const Icon = area.icon
                return (
                  <div
                    key={area.title}
                    className="group rounded-xl border border-border bg-bg2/60 p-4 transition hover:border-cyan/40 hover:bg-card/60"
                  >
                    <Icon
                      className="h-5 w-5 text-violet transition group-hover:text-cyan"
                      aria-hidden="true"
                    />
                    <p className="mt-3 text-sm font-medium text-accent">
                      {area.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {area.detail}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
