import { useRef, useState, type PointerEvent } from "react"
import { featuredProjects, type Project } from "../content"
import { LiveGithub } from "./LiveGithub"

function TarotCard({
  project,
  flipped,
  drawn,
  onFlip,
}: {
  project: Project
  flipped: boolean
  drawn: boolean
  onFlip: () => void
}) {
  const tilt = useRef<HTMLDivElement>(null)

  function onMove(e: PointerEvent<HTMLDivElement>) {
    const el = tilt.current
    if (!el || e.pointerType !== "mouse") return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.setProperty("--rx", `${(py - 0.5) * -12}deg`)
    el.style.setProperty("--ry", `${(px - 0.5) * 14}deg`)
    el.style.setProperty("--gx", `${px * 100}%`)
    el.style.setProperty("--gy", `${py * 100}%`)
  }

  function onLeave() {
    tilt.current?.style.setProperty("--rx", "0deg")
    tilt.current?.style.setProperty("--ry", "0deg")
  }

  return (
    <div
      ref={tilt}
      id={`card-${project.id}`}
      className={`tarot ${flipped ? "is-flipped" : ""} ${drawn ? "is-drawn" : ""}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="tarot__inner">
        <button
          type="button"
          className="tarot__face tarot__front"
          onClick={onFlip}
          aria-label={`${project.name}: ${project.arcana}. Flip for details`}
          tabIndex={flipped ? -1 : 0}
        >
          <span className="tarot__numeral">{project.numeral}</span>
          <span className="tarot__art" aria-hidden="true">
            <span className="tarot__rays" />
            <span className="tarot__glyph">{project.glyph}</span>
          </span>
          <span className="tarot__name">{project.name}</span>
          <span className="tarot__title">{project.arcana}</span>
        </button>
        <div className="tarot__face tarot__back" aria-hidden={!flipped}>
          <div className="tarot__backtop">
            <span className="status-pill">{project.status}</span>
            <button type="button" className="tarot__close" onClick={onFlip} tabIndex={flipped ? 0 : -1}>
              flip back ↺
            </button>
          </div>
          <h3>{project.name}</h3>
          <p className="tarot__blurb">{project.blurb}</p>
          {project.stat && (
            <p className="tarot__stat">
              <strong>{project.stat.value}</strong>
              <span>{project.stat.label}</span>
            </p>
          )}
          <ul className="hearts-list hearts-list--small">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <div className="chip-row chip-row--small">
            {project.stack.map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </div>
          <div className="tarot__links">
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" tabIndex={flipped ? 0 : -1}>
                code ↗
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" tabIndex={flipped ? 0 : -1}>
                live demo ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

const READINGS = [
  "The cards say: you will open a pull request today.",
  "A full-stack fortune: your API returns 200 OK.",
  "The stars align: someone should email Renee.",
  "An omen of clean data and zero merge conflicts.",
]

export function Projects() {
  const [flipped, setFlipped] = useState<string[]>([])
  const [drawn, setDrawn] = useState<string | null>(null)
  const [reading, setReading] = useState("Six cards. Click one to read it, or let fate pick.")

  const toggle = (id: string) =>
    setFlipped((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))

  function draw() {
    const pool = featuredProjects.filter((p) => !flipped.includes(p.id))
    const deck = pool.length ? pool : featuredProjects
    const pick = deck[Math.floor(Math.random() * deck.length)]!
    if (!pool.length) setFlipped([])
    setDrawn(pick.id)
    window.setTimeout(() => setFlipped((f) => (f.includes(pick.id) ? f : [...f, pick.id])), 450)
    window.setTimeout(() => setDrawn(null), 1400)
    document.getElementById(`card-${pick.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" })
    setReading(
      `You drew ${pick.numeral} · ${pick.arcana}. ${READINGS[Math.floor(Math.random() * READINGS.length)]}`,
    )
  }

  return (
    <section className="section section--tarot" id="projects">
      <header className="section__head">
        <p className="kicker">03 · the deck</p>
        <h2 className="display">projects</h2>
        <div className="reading">
          <button type="button" className="btn" onClick={draw}>
            shuffle &amp; draw ✦
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => setFlipped(featuredProjects.map((p) => p.id))}>
            reveal all
          </button>
          <p className="reading__text" aria-live="polite">
            {reading}
          </p>
        </div>
      </header>
      <div className="tarot-grid">
        {featuredProjects.map((p) => (
          <TarotCard
            key={p.id}
            project={p}
            flipped={flipped.includes(p.id)}
            drawn={drawn === p.id}
            onFlip={() => toggle(p.id)}
          />
        ))}
      </div>
      <LiveGithub />
    </section>
  )
}
