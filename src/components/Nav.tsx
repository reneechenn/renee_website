import { useEffect, useState } from "react"
import { profile } from "../content"

const LINKS = [
  { href: "#about", label: "notebook" },
  { href: "#experience", label: "folders" },
  { href: "#projects", label: "tarot" },
  { href: "#skills", label: "stickers" },
  { href: "#contact", label: "letter" },
]

type Theme = "day" | "night"

function initialTheme(): Theme {
  const saved = localStorage.getItem("rc-theme")
  if (saved === "day" || saved === "night") return saved
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "night" : "day"
}

export function Nav() {
  const [theme, setTheme] = useState<Theme>(initialTheme)
  const [active, setActive] = useState("")

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem("rc-theme", theme)
  }, [theme])

  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(Boolean) as Element[]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`)
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    <header className="nav">
      <a className="nav__mark" href="#top" aria-label="Renee Chen, back to top">
        renee<span aria-hidden="true">✿</span>
      </a>
      <nav className="nav__tabs" aria-label="Primary">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className={active === l.href ? "is-active" : ""}>
            {l.label}
          </a>
        ))}
      </nav>
      <div className="nav__actions">
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setTheme(theme === "day" ? "night" : "day")}
          aria-label={`Switch to ${theme === "day" ? "night" : "day"} mode`}
        >
          <span aria-hidden="true">{theme === "day" ? "☾" : "☀"}</span>
          {theme === "day" ? "night lace" : "day lace"}
        </button>
        <a className="btn btn--small" href={profile.resume} target="_blank" rel="noreferrer">
          resume
        </a>
      </div>
    </header>
  )
}
