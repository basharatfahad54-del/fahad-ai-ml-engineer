import { cache } from "react"

export const GITHUB_USERNAME = "basharatfahad54-del"
export const REVALIDATE_INTERVAL = 3600

const API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`
const REPO_URL = (slug: string) =>
  `https://api.github.com/repos/${GITHUB_USERNAME}/${encodeURIComponent(slug)}`

export type ProjectCategory =
  | "AI / ML"
  | "AI AGENTS"
  | "FULL-STACK"
  | "DEVELOPER TOOLS"

export const CATEGORIES = [
  "ALL",
  "AI / ML",
  "AI AGENTS",
  "FULL-STACK",
  "DEVELOPER TOOLS",
] as const

export type GitHubRepo = {
  id: number
  name: string
  full_name: string
  owner: { login: string; html_url: string }
  html_url: string
  description: string | null
  homepage: string | null
  language: string | null
  topics: string[]
  stargazers_count: number
  forks_count: number
  open_issues_count: number
  updated_at: string
  created_at: string
  fork: boolean
  archived: boolean
  default_branch: string
}

export type PortfolioProject = {
  slug: string
  title: string
  repoName: string
  description: string
  category: ProjectCategory
  tech: string[]
  featured: boolean
  githubUrl: string
  homepage: string | null
  stars: number
  forks: number
  language: string | null
  updatedAt: string
  fork: boolean
}

type FeaturedOverride = {
  title: string
  description: string
  category: ProjectCategory
  tech: string[]
}

/**
 * Curated presentation for flagship repositories. The actual content still
 * comes from GitHub at request time — these entries only improve labels,
 * category and the technology summary.
 */
const FEATURED: Record<string, FeaturedOverride> = {
  "devpilot-ai": {
    title: "DevPilot AI — Sandboxed Developer Agent",
    description:
      "A CLI developer agent that plans tasks and runs sandboxed tools behind permission gates, workspace boundaries, secret redaction, and SQLite audit logs.",
    category: "AI AGENTS",
    tech: ["Python", "LLM Agents", "OpenRouter", "SQLite", "pytest"],
  },
  "ai-resume-screening-candidate-ranking-system": {
    title: "TalentMatch AI — Explainable Resume Ranking",
    description:
      "Resume and job-description parsing with an auditable six-part scoring model, evidence for every ranking, and a FastAPI + React delivery stack.",
    category: "AI / ML",
    tech: ["Python", "FastAPI", "NLP", "scikit-learn", "React", "PostgreSQL"],
  },
  "3d-mri-brain-tumor-segmentation": {
    title: "3D MRI Brain Tumor Segmentation",
    description:
      "Volumetric brain tumor segmentation research with a 3D U-Net workflow, preprocessing, training pipelines, and evaluation metrics.",
    category: "AI / ML",
    tech: ["Python", "3D U-Net", "Deep Learning", "Medical Imaging"],
  },
  "ai-resume-screening": {
    title: "TalentMatch AI — Explainable Resume Ranking",
    description:
      "An explainable candidate-ranking system that shows the evidence behind every score instead of making opaque hiring decisions.",
    category: "AI / ML",
    tech: ["Python", "FastAPI", "NLP", "scikit-learn"],
  },
  codera: {
    title: "Codera — AI Development Workspace",
    description:
      "An AI-assisted development workspace combining developer tooling with practical LLM workflows.",
    category: "DEVELOPER TOOLS",
    tech: ["TypeScript", "AI Tools", "Developer Experience"],
  },
}

const ACRONYMS: Record<string, string> = {
  ai: "AI",
  api: "API",
  cli: "CLI",
  mri: "MRI",
  nlp: "NLP",
  rag: "RAG",
  llm: "LLM",
  web: "Web",
  ui: "UI",
  ml: "ML",
  js: "JS",
  "3d": "3D",
}

function githubHeaders(accept = "application/vnd.github+json") {
  const headers: Record<string, string> = {
    Accept: accept,
    "User-Agent": "muhammad-fahad-portfolio",
    "X-GitHub-Api-Version": "2022-11-28",
  }

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  }

  return headers
}

async function githubFetch<T>(url: string, accept?: string): Promise<T | null> {
  try {
    const response = await fetch(url, {
      headers: githubHeaders(accept),
      next: {
        revalidate: REVALIDATE_INTERVAL,
        tags: ["github"],
      },
    })

    if (!response.ok) {
      console.warn(`GitHub request failed (${response.status}): ${url}`)
      return null
    }

    return (await response.json()) as T
  } catch (error) {
    console.warn("GitHub request unavailable:", error)
    return null
  }
}

export const getRepositories = cache(async (): Promise<GitHubRepo[]> => {
  const repos = await githubFetch<GitHubRepo[]>(API_URL)
  if (!Array.isArray(repos)) return []

  return repos
    .filter((repo) => !repo.archived)
    .sort(
      (a, b) =>
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
    )
})

export const getRepository = cache(
  async (slug: string): Promise<GitHubRepo | null> => {
    // Only accept characters that can appear in a GitHub repository name.
    if (!/^[A-Za-z0-9._-]+$/.test(slug)) return null

    const repos = await getRepositories()
    const fromList = repos.find(
      (repo) => repo.name.toLowerCase() === slug.toLowerCase(),
    )
    if (fromList) return fromList

    // New repositories may not be in a stale list yet — fetch directly.
    return githubFetch<GitHubRepo>(REPO_URL(slug))
  },
)

export async function getReadme(slug: string): Promise<string | null> {
  if (!/^[A-Za-z0-9._-]+$/.test(slug)) return null

  try {
    const response = await fetch(
      `${REPO_URL(slug)}/readme`,
      {
        headers: githubHeaders("application/vnd.github.raw+json"),
        next: {
          revalidate: REVALIDATE_INTERVAL,
          tags: ["github", `github-readme-${slug.toLowerCase()}`],
        },
      },
    )

    if (!response.ok) return null
    return await response.text()
  } catch {
    return null
  }
}

export function humanizeRepoName(name: string): string {
  return name
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => {
      const key = word.toLowerCase()
      if (ACRONYMS[key]) return ACRONYMS[key]
      return word.charAt(0).toUpperCase() + word.slice(1)
    })
    .join(" ")
}

export function categorizeRepo(repo: GitHubRepo): ProjectCategory {
  const key = repo.name.toLowerCase()
  const override = FEATURED[key]
  if (override) return override.category

  const haystack = [
    repo.name,
    repo.description ?? "",
    ...(repo.topics ?? []),
  ]
    .join(" ")
    .toLowerCase()

  const agentPattern =
    /\bagent(s|ic)?\b|\bjarvis\b|\bassistant\b|autonomous|tool.?call|langchain|openrouter|devpilot|crewai|autogen/
  const mlPattern =
    /\bai\b|artificial intelligence|machine.?learning|deep.?learning|\bml\b|\bnlp\b|computer.?vision|segmentation|\bmri\b|neural|tensorflow|pytorch|scikit|predict|classif|resume|\brag\b|\bllm\b|model/
  const fullStackPattern =
    /\breact\b|\bnext\.?js\b|\bvite\b|front.?end|back.?end|full.?stack|web.?app|website|dashboard|e.?commerce|shop|template|\bnode\b|express|\bapi\b|\bform\b|quiz|portfolio/
  const toolsPattern =
    /\bcli\b|\btool(s)?\b|utility|script|scrap|download|calculator|game|snake|automation|pipeline|trading|template/

  if (agentPattern.test(haystack)) return "AI AGENTS"
  if (mlPattern.test(haystack)) return "AI / ML"
  if (fullStackPattern.test(haystack)) return "FULL-STACK"
  if (toolsPattern.test(haystack)) return "DEVELOPER TOOLS"
  if (repo.language === "Python") return "AI / ML"
  if (repo.language === "TypeScript" || repo.language === "JavaScript") {
    return "FULL-STACK"
  }
  return "DEVELOPER TOOLS"
}

export function toProject(repo: GitHubRepo): PortfolioProject {
  const override = FEATURED[repo.name.toLowerCase()]
  const curatedTech = override?.tech ?? []

  const tech = Array.from(
    new Set(
      [...curatedTech, repo.language, ...(repo.topics ?? [])]
        .filter((item): item is string => Boolean(item))
        .map((item) => item.trim())
        .filter(Boolean),
    ),
  ).slice(0, 9)

  return {
    slug: repo.name,
    repoName: repo.name,
    title: override?.title ?? humanizeRepoName(repo.name),
    description:
      override?.description ??
      repo.description ??
      "An open-source repository by Muhammad Fahad. Open the case study to read the README and project details.",
    category: categorizeRepo(repo),
    tech,
    featured: Boolean(override),
    githubUrl: repo.html_url,
    homepage: repo.homepage || null,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    language: repo.language,
    updatedAt: repo.updated_at,
    fork: repo.fork,
  }
}

export function getProjects(): Promise<PortfolioProject[]> {
  return getRepositories().then((repos) => repos.map(toProject))
}
