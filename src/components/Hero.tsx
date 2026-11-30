import { Fragment, type CSSProperties } from "react"
import Image from "next/image"
import {
  ArrowRight,
  BadgeCheck,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react"

import { config } from "../data/config"
import TypedPhrase from "./TypedPhrase"

const headline =
  "I build intelligent systems that ship — from AI agents and RAG to production APIs and full-stack products."

const headlineTail = [
  "that",
  "ship",
  "—",
  "from",
  "AI",
  "agents",
  "and",
  "RAG",
  "to",
  "production",
  "APIs",
  "and",
  "full-stack",
  "products.",
]

const wordStyle = (index: number) =>
  ({ "--word-index": index }) as CSSProperties

const socials = [
  {
    label: "GitHub",
    href: config.github,
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: config.linkedin,
    icon: Linkedin,
  },
  {
    label: "Email",
    href: `mailto:${config.email}`,
    icon: Mail,
  },
]

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-16 sm:pb-24 sm:pt-20">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute right-[-8%] top-24 h-80 w-80 rounded-full bg-violet/10 blur-3xl" />
        <div className="absolute bottom-0 left-[8%] h-64 w-64 rounded-full bg-cyan/5 blur-3xl" />
      </div>

      <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="reveal">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan/25 bg-cyan/5 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.24em] text-cyan sm:text-xs sm:tracking-[0.3em]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            Available for AI Engineering Opportunities
          </div>

          <p className="mt-8 font-display text-xs font-semibold uppercase tracking-[0.32em] text-muted sm:text-sm sm:tracking-[0.4em]">
            Engr. Muhammad Fahad
          </p>
          <h1
            aria-label={headline}
            className="hero-headline mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.6rem]"
          >
            <span aria-hidden="true" className="hero-word" style={wordStyle(0)}>
              I
            </span>{" "}
            <span aria-hidden="true" className="hero-word" style={wordStyle(1)}>
              build
            </span>{" "}
            <TypedPhrase />{" "}
            {headlineTail.map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                {index > 0 ? " " : null}
                <span
                  aria-hidden="true"
                  className="hero-word"
                  style={wordStyle(index + 2)}
                >
                  {word}
                </span>
              </Fragment>
            ))}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Microsoft &amp; Huawei certified AI/ML engineer. I turn business
            problems into working software: Python agents with real guardrails,
            grounded LLM applications, FastAPI and Node.js APIs, and clean
            React.js interfaces — built end to end and ready to deploy.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/#projects" className="primary-button px-6 py-3">
              Explore My Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="/#contact" className="secondary-button px-6 py-3">
              Hire an AI Engineer
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted/70">
              Find me on
            </span>
            {socials.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={social.href.startsWith("mailto:") ? undefined : "me noopener noreferrer"}
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card/40 text-muted transition hover:border-cyan/50 hover:text-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              )
            })}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[360px] justify-self-center lg:justify-self-end">
          <div className="absolute -inset-8 -z-10 rounded-full bg-[radial-gradient(circle,rgba(85,214,255,0.2),transparent_68%)] blur-2xl" />
          <div className="absolute -inset-3 -z-10 rounded-[2.5rem] border border-cyan/10 bg-gradient-to-br from-primary/10 via-transparent to-violet/10" />

          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-gradient-to-b from-[var(--hero-from)] via-[var(--hero-via)] to-[var(--hero-to)] shadow-[0_45px_120px_-60px_rgba(91,140,255,0.95)]">
            <div className="absolute inset-0 bg-[var(--hero-glow)]" />
            <div className="absolute left-1/2 top-[12%] h-[74%] w-[74%] -translate-x-1/2 rounded-full border border-cyan/15 shadow-[0_0_90px_-20px_rgba(85,214,255,0.45)]" />
            <Image
              src="/profile-transparent.png"
              alt="Portrait of Engr. Muhammad Fahad, AI/ML and full-stack AI engineer"
              fill
              priority
              sizes="(max-width: 1024px) 80vw, 360px"
              className="relative z-10 object-contain object-bottom p-2 drop-shadow-[0_24px_36px_rgba(0,0,0,0.55)]"
            />
            <div className="absolute inset-x-4 bottom-4 z-20 flex flex-wrap justify-center gap-1.5">
              {["AI AGENTS", "RAG", "FULL-STACK AI"].map((label) => (
                <span
                  key={label}
                  className="rounded-full border border-border bg-bg/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-accent backdrop-blur-md"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-border bg-card/60 px-3 py-2.5 text-xs text-muted backdrop-blur">
            <BadgeCheck className="h-4 w-4 text-cyan" aria-hidden="true" />
            Microsoft Azure AI Fundamentals · Huawei HCIA-AI
          </div>
          <p className="mt-3 flex items-center justify-center gap-2 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted/70">
            <Sparkles className="h-3 w-3 text-violet" aria-hidden="true" />
            Engineering reliable AI, not demos
          </p>
        </div>
      </div>
    </section>
  )
}
