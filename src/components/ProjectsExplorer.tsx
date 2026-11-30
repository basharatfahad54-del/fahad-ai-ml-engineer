"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  GitFork,
  Github,
  Search,
  SlidersHorizontal,
  Star,
} from "lucide-react"

import { CATEGORIES, type PortfolioProject } from "@/lib/github"

type SortKey = "updated" | "stars" | "name"

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "updated", label: "Recently Updated" },
  { value: "stars", label: "Stars" },
  { value: "name", label: "Name (A–Z)" },
]

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value))
}

export default function ProjectsExplorer({
  projects,
}: {
  projects: PortfolioProject[]
}) {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("ALL")
  const [query, setQuery] = useState("")
  const [sort, setSort] = useState<SortKey>("updated")

  const counts = useMemo(() => {
    const result: Record<string, number> = { ALL: projects.length }
    for (const project of projects) {
      result[project.category] = (result[project.category] ?? 0) + 1
    }
    return result
  }, [projects])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const matches = projects.filter((project) => {
      const inCategory = active === "ALL" || project.category === active
      const haystack = [
        project.title,
        project.repoName,
        project.description,
        project.category,
        project.language ?? "",
        ...project.tech,
      ]
        .join(" ")
        .toLowerCase()
      return inCategory && (!needle || haystack.includes(needle))
    })

    return [...matches].sort((a, b) => {
      if (sort === "stars") return b.stars - a.stars
      if (sort === "name") return a.title.localeCompare(b.title)
      return (
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      )
    })
  }, [active, projects, query, sort])

  return (
    <section id="projects" className="section-shell py-20 sm:py-24">
      <div className="reveal">
        <p className="section-label">Featured Projects</p>
        <h2 className="section-heading">AI, ML, and Full-Stack Projects</h2>
        <p className="mt-4 max-w-3xl text-muted">
          Every project below is synced automatically from my public GitHub
          repositories. Open a case study for the live README, architecture,
          tech stack and repository metrics.
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-border bg-card/40 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <label htmlFor="project-search" className="sr-only">
            Search projects or technologies
          </label>
          <input
            id="project-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects, stack or keywords…"
            className="w-full rounded-xl border border-border bg-bg/70 py-2.5 pl-10 pr-4 text-sm text-accent outline-none transition placeholder:text-muted/70 focus:border-cyan/60 focus:ring-1 focus:ring-cyan"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              aria-pressed={active === category}
              className={`rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition ${
                active === category
                  ? "bg-gradient-to-r from-primary to-violet text-white shadow-glow"
                  : "border border-border text-muted hover:border-cyan/40 hover:text-accent"
              }`}
            >
              {category}
              <span className="ml-1.5 opacity-70">{counts[category] ?? 0}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <SlidersHorizontal
            className="h-4 w-4 text-muted"
            aria-hidden="true"
          />
          <label htmlFor="project-sort" className="sr-only">
            Sort projects
          </label>
          <select
            id="project-sort"
            value={sort}
            onChange={(event) => setSort(event.target.value as SortKey)}
            className="rounded-xl border border-border bg-bg/70 px-3 py-2 text-sm text-accent outline-none focus:border-cyan/60 focus:ring-1 focus:ring-cyan"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted/70">
        {filtered.length} {filtered.length === 1 ? "repository" : "repositories"} shown ·
        synced from github.com/basharatfahad54-del
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {filtered.map((project) => (
          <article
            key={project.slug}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card/90 to-bg2/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan/40 hover:shadow-[0_35px_80px_-55px_rgba(85,214,255,0.85)]"
          >
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/10 blur-3xl transition group-hover:bg-violet/15" />

            <div className="relative flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                {project.category}
              </span>
              {project.featured && (
                <span className="inline-flex items-center gap-1 rounded-full border border-cyan/30 bg-cyan/5 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-cyan">
                  <Star className="h-2.5 w-2.5" aria-hidden="true" />
                  Featured
                </span>
              )}
              {project.fork && (
                <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-muted/80">
                  Fork
                </span>
              )}
            </div>

            <h3 className="relative mt-4 font-display text-xl font-semibold leading-snug">
              <Link
                href={`/projects/${encodeURIComponent(project.slug)}`}
                className="transition hover:text-cyan focus:outline-none focus-visible:text-cyan"
              >
                {project.title}
              </Link>
            </h3>
            <p className="relative mt-3 flex-1 text-sm leading-relaxed text-muted">
              {project.description}
            </p>

            <ul
              className="relative mt-5 flex flex-wrap gap-2"
              aria-label={`Technologies used in ${project.title}`}
            >
              {project.tech.slice(0, 6).map((tech) => (
                <li key={tech} className="pill text-[11px]">
                  {tech}
                </li>
              ))}
              {project.tech.length > 6 && (
                <li className="pill text-[11px]">+{project.tech.length - 6}</li>
              )}
            </ul>

            <div className="relative mt-5 flex flex-wrap items-center gap-3 border-t border-border/70 pt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-3 w-3 text-cyan" aria-hidden="true" />
                {project.stars}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GitFork className="h-3 w-3 text-cyan" aria-hidden="true" />
                {project.forks}
              </span>
              <span>Updated {formatDate(project.updatedAt)}</span>
            </div>

            <div className="relative mt-5 flex flex-wrap items-center gap-2.5">
              <Link
                href={`/projects/${encodeURIComponent(project.slug)}`}
                className="secondary-button px-4 py-2"
              >
                View case study
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.repoName} on GitHub`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border text-muted transition hover:border-cyan/50 hover:text-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              {project.homepage && (
                <a
                  href={project.homepage}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open the live demo for ${project.title}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border text-muted transition hover:border-cyan/50 hover:text-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-6 rounded-2xl border border-border bg-card/40 p-8 text-center">
          <p className="text-muted">
            No repositories match that search. Try a broader term like{" "}
            <span className="text-cyan">AI</span>,{" "}
            <span className="text-cyan">Python</span> or{" "}
            <span className="text-cyan">React</span>.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("")
              setActive("ALL")
            }}
            className="secondary-button mt-5"
          >
            Reset filters
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  )
}
