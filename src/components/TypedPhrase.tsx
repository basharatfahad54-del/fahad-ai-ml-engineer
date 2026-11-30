"use client"

import { useEffect, useState } from "react"

const phrases = [
  "intelligent systems",
  "AI agents",
  "RAG pipelines",
  "full-stack AI apps",
] as const

const sizer = phrases.reduce((longest, phrase) =>
  phrase.length > longest.length ? phrase : longest
)

type Phase = "hold" | "erase" | "type"

export default function TypedPhrase() {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState<string>(phrases[0])
  const [phase, setPhase] = useState<Phase>("hold")

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    if (phase === "hold") {
      const timeout = window.setTimeout(() => setPhase("erase"), 2400)
      return () => window.clearTimeout(timeout)
    }

    if (phase === "erase") {
      const timeout = window.setTimeout(() => {
        if (text.length <= 1) {
          setIndex((current) => (current + 1) % phrases.length)
          setText("")
          setPhase("type")
          return
        }
        setText(text.slice(0, -1))
      }, 38)
      return () => window.clearTimeout(timeout)
    }

    const target = phrases[index]
    const timeout = window.setTimeout(() => {
      const next = target.slice(0, text.length + 1)
      setText(next)
      if (next === target) setPhase("hold")
    }, 62)
    return () => window.clearTimeout(timeout)
  }, [index, phase, text])

  return (
    <span className="typed-slot text-[0.82em] sm:text-[0.9em]">
      <span className="typed-sizer" aria-hidden="true">
        {sizer}
      </span>
      <span className="typed-visible" aria-hidden="true">
        {text}
        <span className="typed-cursor" />
      </span>
    </span>
  )
}
