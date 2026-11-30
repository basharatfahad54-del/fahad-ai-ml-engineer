"use client"

import { useEffect } from "react"
import { Moon, Sun } from "lucide-react"

function applyTheme(theme: "dark" | "light") {
  const root = document.documentElement
  const light = theme === "light"
  root.classList.toggle("dark", !light)
  root.classList.toggle("light", light)
  root.style.colorScheme = light ? "light" : "dark"
  try {
    localStorage.setItem("theme", theme)
  } catch {
    // Storage can be unavailable in private browsing; theme still applies.
  }
}

export default function ThemeToggle() {
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === "theme") {
        applyTheme(event.newValue === "light" ? "light" : "dark")
      }
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [])

  const toggleTheme = () => {
    const isLight = document.documentElement.classList.contains("light")
    applyTheme(isLight ? "dark" : "light")
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle light and dark theme"
      title="Toggle light / dark theme"
      className="theme-toggle inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card/40 text-muted transition hover:border-cyan/50 hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
    >
      <Sun className="icon-sun h-4 w-4" aria-hidden="true" />
      <Moon className="icon-moon h-4 w-4" aria-hidden="true" />
    </button>
  )
}
