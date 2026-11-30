import Link from "next/link"
import { ArrowLeft, Github } from "lucide-react"

export default function NotFound() {
  return (
    <div className="section-shell flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <span className="font-mono text-xs uppercase tracking-[0.35em] text-cyan">
        404 · Signal lost
      </span>
      <h1 className="mt-5 font-display text-4xl font-semibold sm:text-6xl">
        Muhammad Fahad
      </h1>
      <p className="mt-4 max-w-xl text-muted">
        That page or repository isn&apos;t available. Head back to the portfolio
        or explore the source directly on GitHub.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="primary-button">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to home
        </Link>
        <a
          href="https://github.com/basharatfahad54-del"
          target="_blank"
          rel="noopener noreferrer"
          className="secondary-button"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          GitHub profile
        </a>
      </div>
    </div>
  )
}
