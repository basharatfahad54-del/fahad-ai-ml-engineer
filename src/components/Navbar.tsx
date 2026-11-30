"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight, Menu, X } from "lucide-react"

import ThemeToggle from "./ThemeToggle"

const links = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/#services", label: "Services" },
  { href: "/#contact", label: "Contact" },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-300 ${
        scrolled
          ? "border-border/80 bg-bg/85 backdrop-blur-xl"
          : "border-transparent bg-bg/40 backdrop-blur-md"
      }`}
    >
      <div className="section-shell flex h-[72px] items-center justify-between gap-4">
        <a
          href="/#home"
          className="group flex items-center gap-3 font-display text-base font-semibold tracking-tight sm:text-lg"
          aria-label="Muhammad Fahad — home"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-cyan/30 bg-gradient-to-br from-primary/25 to-violet/20 font-mono text-xs font-bold text-cyan shadow-[0_0_24px_-10px_rgba(85,214,255,0.9)]">
            MF
            <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border-2 border-bg bg-cyan" />
          </span>
          Muhammad Fahad
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 text-sm text-muted lg:flex"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-accent focus:outline-none focus-visible:text-cyan"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <a
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-xl border border-cyan/40 bg-cyan/10 px-4 py-2 text-sm font-medium text-cyan transition hover:bg-cyan/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
          >
            Get in Touch
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="rounded-xl border border-border p-2 text-accent transition hover:bg-card focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan lg:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="section-shell pb-4 lg:hidden"
        >
          <div className="grid gap-1 rounded-2xl border border-border bg-bg/95 p-2 shadow-2xl backdrop-blur-xl">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm text-muted transition hover:bg-card hover:text-accent"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-1 flex items-center gap-2">
              <ThemeToggle />
              <a
                href="/#contact"
                onClick={() => setOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-violet px-3 py-2.5 text-sm font-medium text-white"
              >
                Get in Touch
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
