import { Brain, Bot, Eye, Sparkles, Code2, BadgeCheck } from "lucide-react"

const items = [
  { icon: Brain, label: "Machine Learning" },
  { icon: Sparkles, label: "Generative AI" },
  { icon: Bot, label: "AI Agents" },
  { icon: Eye, label: "Computer Vision" },
  { icon: Code2, label: "Full-Stack Development" },
  { icon: BadgeCheck, label: "Microsoft & Huawei Certified" },
]

export default function TrustStrip() {
  return (
    <section
      aria-label="Areas of expertise and certifications"
      className="border-y border-border bg-bg2/40"
    >
      <div className="marquee mx-auto max-w-6xl py-4 text-sm text-muted">
        <div className="marquee-track">
          {[0, 1].map((group) => (
            <div
              key={group}
              className="flex shrink-0 items-center"
              aria-hidden={group === 1 ? true : undefined}
            >
              {items.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 px-5 sm:px-7"
                >
                  <item.icon className="h-4 w-4 text-cyan" aria-hidden="true" />
                  <span>{item.label}</span>
                  <span
                    className="ml-5 h-1 w-1 rounded-full bg-cyan/50 sm:ml-7"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
