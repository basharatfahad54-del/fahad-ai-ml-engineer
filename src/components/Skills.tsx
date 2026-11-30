import {
  BrainCircuit,
  CloudCog,
  Code2,
  DatabaseZap,
  MonitorSmartphone,
  Sparkles,
} from "lucide-react"

import { skills } from "../data/skills"

const categoryIcons: Record<string, typeof BrainCircuit> = {
  "AI & Machine Learning": BrainCircuit,
  "Generative AI": Sparkles,
  "Python & Backend": Code2,
  "Frontend & Full-Stack": MonitorSmartphone,
  "Automation & Data": DatabaseZap,
  "Dev & Deployment": CloudCog,
}

export default function Skills() {
  return (
    <section id="skills" className="section-shell py-20 sm:py-24">
      <div className="reveal">
        <p className="section-label">Technical Skills</p>
        <h2 className="section-heading">
          Python, Generative AI, and ML Engineering
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          The technologies I use to build AI agents, RAG systems, machine
          learning applications, FastAPI services, and production-ready
          full-stack software.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {Object.entries(skills).map(([category, items]) => {
          const Icon = categoryIcons[category] ?? Code2
          return (
            <article
              key={category}
              className="glass-card reveal group flex h-full flex-col p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan/40 hover:shadow-[0_30px_70px_-50px_rgba(85,214,255,0.8)]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-bg/60 transition group-hover:border-cyan/40">
                  <Icon
                    className="h-5 w-5 text-cyan"
                    aria-hidden="true"
                  />
                </span>
                <h3 className="font-display text-lg font-semibold">{category}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label={category}>
                {(items as string[]).map((skill) => (
                  <li key={skill} className="pill">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}
