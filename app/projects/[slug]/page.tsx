import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import ReactMarkdown, { type Components } from "react-markdown"
import remarkGfm from "remark-gfm"
import rehypeHighlight from "rehype-highlight"
import rehypeSlug from "rehype-slug"
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  ExternalLink,
  GitFork,
  Github,
  Globe2,
  Star,
} from "lucide-react"

import {
  getProjects,
  getReadme,
  getRepository,
  toProject,
} from "@/lib/github"

type ProjectPageProps = { params: { slug: string } }

export const revalidate = 3600
export const dynamicParams = true

export async function generateStaticParams() {
  const projects = await getProjects()
  // Pre-render flagship + recently updated repositories; ISR handles the rest.
  return projects.slice(0, 12).map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const repo = await getRepository(params.slug)
  if (!repo) return { title: "Project not found" }

  const project = toProject(repo)
  const canonical = `/projects/${encodeURIComponent(project.slug)}`

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: `${project.title} | Muhammad Fahad`,
      description: project.description,
      url: canonical,
      siteName: "Muhammad Fahad",
    },
    twitter: {
      card: "summary",
      title: `${project.title} | Muhammad Fahad`,
      description: project.description,
    },
  }
}

const markdownComponents: Components = {
  a: ({ node: _node, ...props }) =>
    props.href?.startsWith("#") ? (
      <a {...props} />
    ) : (
      <a {...props} target="_blank" rel="noopener noreferrer" />
    ),
  img: ({ node: _node, ...props }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img {...props} alt={props.alt ?? ""} loading="lazy" />
  ),
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(value))
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const repo = await getRepository(params.slug)
  if (!repo) notFound()

  const project = toProject(repo)
  const readme = await getReadme(repo.name)
  const updated = formatDate(repo.updated_at)

  return (
    <div className="section-shell py-12 sm:py-16">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-cyan"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Projects
      </Link>

      <header className="reveal mt-8 rounded-3xl border border-border bg-gradient-to-br from-card/90 via-bg2/80 to-bg p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-cyan/40 bg-cyan/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan">
            {project.category}
          </span>
          {project.featured && (
            <span className="rounded-full border border-violet/40 bg-violet/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-violet">
              Featured project
            </span>
          )}
          {project.fork && (
            <span className="rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Fork
            </span>
          )}
        </div>

        <h1 className="mt-6 max-w-4xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
          {project.description}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-button"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            View Source on GitHub
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          {project.homepage && (
            <a
              href={project.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Live Demo
            </a>
          )}
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-border pt-6 text-sm sm:grid-cols-4">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Primary language
            </dt>
            <dd className="mt-1.5 font-medium text-accent">
              {repo.language ?? "Mixed"}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Stars
            </dt>
            <dd className="mt-1.5 inline-flex items-center gap-1.5 font-medium text-accent">
              <Star className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
              {repo.stargazers_count.toLocaleString("en-US")}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Forks
            </dt>
            <dd className="mt-1.5 inline-flex items-center gap-1.5 font-medium text-accent">
              <GitFork className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
              {repo.forks_count.toLocaleString("en-US")}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Last updated
            </dt>
            <dd className="mt-1.5 inline-flex items-center gap-1.5 font-medium text-accent">
              <CalendarDays
                className="h-3.5 w-3.5 text-cyan"
                aria-hidden="true"
              />
              <time dateTime={repo.updated_at}>{updated}</time>
            </dd>
          </div>
        </dl>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
        <section aria-labelledby="architecture-heading" className="min-w-0">
          <h2
            id="architecture-heading"
            className="font-display text-2xl font-semibold"
          >
            Architecture Overview
          </h2>
          <p className="mt-2 text-sm text-muted">
            Rendered directly from the repository README, refreshed every hour
            and whenever a GitHub webhook triggers revalidation.
          </p>

          <div className="glass-card mt-6 overflow-hidden">
            <div className="flex items-center gap-3 border-b border-border px-5 py-3.5">
              <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_8px_rgba(85,214,255,0.8)]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                README.md
              </span>
              <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.2em] text-muted/70">
                github.com/{repo.full_name}
              </span>
            </div>
            <div className="markdown-body p-5 sm:p-8">
              {readme ? (
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  rehypePlugins={[rehypeHighlight, rehypeSlug]}
                  components={markdownComponents}
                >
                  {readme}
                </ReactMarkdown>
              ) : (
                <p>
                  This repository does not currently include a README. Use the
                  source link above to explore the code directly.
                </p>
              )}
            </div>
          </div>
        </section>

        <aside className="space-y-5" aria-label="Project details">
          <div className="glass-card p-5">
            <h2 className="font-display text-lg font-semibold">Tech Stack</h2>
            <p className="mt-1 text-xs text-muted">
              Extracted from GitHub languages, topics and project keywords.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <li key={tech} className="pill">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card p-5">
            <h2 className="font-display text-lg font-semibold">
              Repository Details
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Owner</dt>
                <dd className="truncate font-medium">{repo.owner.login}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Default branch</dt>
                <dd className="font-mono text-xs">{repo.default_branch}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Open issues</dt>
                <dd>{repo.open_issues_count}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Created</dt>
                <dd>{formatDate(repo.created_at)}</dd>
              </div>
            </dl>
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button mt-5 w-full"
            >
              <Globe2 className="h-4 w-4" aria-hidden="true" />
              Open repository
            </a>
          </div>

          <div className="glass-card p-5">
            <h2 className="font-display text-lg font-semibold">Have a similar idea?</h2>
            <p className="mt-2 text-sm text-muted">
              I build production AI agents, RAG systems and full-stack AI
              products from idea to deployment.
            </p>
            <Link href="/#contact" className="primary-button mt-4 w-full">
              Start a conversation
            </Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
