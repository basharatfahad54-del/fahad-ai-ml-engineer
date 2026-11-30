"use client"

import { useMemo, useState, type FormEvent } from "react"
import {
  BriefcaseBusiness,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
  ShoppingBag,
} from "lucide-react"

import { config } from "../data/config"

const channels = [
  {
    label: "Email",
    detail: config.email,
    href: `mailto:${config.email}`,
    icon: Mail,
  },
  {
    label: "WhatsApp",
    detail: "Chat instantly",
    href: `https://wa.me/${config.whatsapp}`,
    icon: MessageCircle,
  },
  {
    label: "LinkedIn",
    detail: "Professional profile",
    href: config.linkedin,
    icon: Linkedin,
  },
  {
    label: "GitHub",
    detail: "Open-source work",
    href: config.github,
    icon: Github,
  },
  {
    label: "Upwork",
    detail: "Freelance engagements",
    href: config.upwork,
    icon: BriefcaseBusiness,
  },
  {
    label: "Fiverr",
    detail: "Freelance services",
    href: config.fiverr,
    icon: ShoppingBag,
  },
]

export default function Contact() {
  const [name, setName] = useState("")
  const [fromEmail, setFromEmail] = useState("")
  const [message, setMessage] = useState("")
  const [copied, setCopied] = useState(false)

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `AI project enquiry from ${name.trim() || "a portfolio visitor"}`,
    )
    const body = encodeURIComponent(
      `${message.trim() || "Hi Muhammad, I'd like to discuss an AI project."}\n\nFrom: ${name.trim() || "—"}\nReply to: ${fromEmail.trim() || "—"}`,
    )
    return `mailto:${config.email}?subject=${subject}&body=${body}`
  }, [fromEmail, message, name])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    window.location.href = mailtoHref
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(config.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${config.email}`
    }
  }

  return (
    <section id="contact" className="section-shell py-20 sm:py-24">
      <div className="reveal overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card/80 via-bg2 to-bg">
        <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:p-12">
          <div>
            <p className="section-label">Contact</p>
            <h2 className="section-heading">Have an AI project in mind?</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">
              Whether you&apos;re building an AI product, automating a workflow,
              or looking for a full-stack AI engineer, tell me what you want to
              build and I&apos;ll get back to you.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {channels.map((channel) => {
                const Icon = channel.icon
                return (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={
                      channel.href.startsWith("mailto:") ? undefined : "_blank"
                    }
                    rel={
                      channel.href.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-bg/40 px-4 py-3 transition hover:border-cyan/40 hover:bg-card/70"
                  >
                    <span className="flex items-center gap-3">
                      <Icon
                        className="h-4 w-4 shrink-0 text-cyan"
                        aria-hidden="true"
                      />
                      <span>
                        <span className="block text-sm font-medium text-accent">
                          {channel.label}
                        </span>
                        <span className="block truncate text-xs text-muted">
                          {channel.detail}
                        </span>
                      </span>
                    </span>
                    <Send
                      className="h-3.5 w-3.5 text-muted transition group-hover:translate-x-0.5 group-hover:text-cyan"
                      aria-hidden="true"
                    />
                  </a>
                )
              })}
            </div>

            <button
              type="button"
              onClick={copyEmail}
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm text-muted transition hover:border-cyan/40 hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
            >
              {copied ? (
                <Check className="h-4 w-4 text-cyan" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              {copied ? "Email copied" : "Copy email address"}
            </button>
          </div>

          <div className="glass-card p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold">
                  Quick message
                </h3>
                <p className="mt-1 text-xs text-muted">
                  Opens your email app with the message prefilled.
                </p>
              </div>
              <span className="rounded-full border border-cyan/30 bg-cyan/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-cyan">
                Usually replies in 24h
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted"
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Jane Doe"
                  required
                  className="mt-2 w-full rounded-xl border border-border bg-bg/60 px-4 py-3 text-sm text-accent outline-none transition placeholder:text-muted/60 focus:border-cyan/60 focus:ring-1 focus:ring-cyan"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted"
                >
                  Your email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={fromEmail}
                  onChange={(event) => setFromEmail(event.target.value)}
                  placeholder="jane@company.com"
                  required
                  className="mt-2 w-full rounded-xl border border-border bg-bg/60 px-4 py-3 text-sm text-accent outline-none transition placeholder:text-muted/60 focus:border-cyan/60 focus:ring-1 focus:ring-cyan"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted"
                >
                  What are you building?
                </label>
                <textarea
                  id="contact-message"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  rows={4}
                  required
                  placeholder="I need an AI agent that..."
                  className="mt-2 w-full resize-y rounded-xl border border-border bg-bg/60 px-4 py-3 text-sm text-accent outline-none transition placeholder:text-muted/60 focus:border-cyan/60 focus:ring-1 focus:ring-cyan"
                />
              </div>
              <button type="submit" className="primary-button w-full py-3">
                Send via email
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
