import { useState, type KeyboardEvent } from "react"
import { experience } from "../content"

export function Experience() {
  const [open, setOpen] = useState(0)
  const job = experience[open]!

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
    e.preventDefault()
    const next = (open + (e.key === "ArrowRight" ? 1 : experience.length - 1)) % experience.length
    setOpen(next)
    document.getElementById(`folder-tab-${experience[next]!.id}`)?.focus()
  }

  return (
    <section className="section" id="experience">
      <header className="section__head">
        <p className="kicker">02 · the folders</p>
        <h2 className="display">experience</h2>
        <p className="muted">Click a folder tab (or use the arrow keys) to flip through.</p>
      </header>
      <div className="folders">
        <div className="folders__tabs" role="tablist" aria-label="Internships" onKeyDown={onKey}>
          {experience.map((j, i) => (
            <button
              key={j.id}
              id={`folder-tab-${j.id}`}
              type="button"
              role="tab"
              aria-selected={open === i}
              aria-controls="folder-panel"
              tabIndex={open === i ? 0 : -1}
              className={`folder-tab pattern--${j.pattern} ${open === i ? "is-open" : ""}`}
              onClick={() => setOpen(i)}
            >
              <span>{j.tab}</span>
            </button>
          ))}
        </div>
        <div
          key={job.id}
          id="folder-panel"
          role="tabpanel"
          aria-labelledby={`folder-tab-${job.id}`}
          className={`folder-panel pattern--${job.pattern}`}
        >
          <div className="folder-panel__paper">
            <div className="folder-panel__head">
              <div>
                <h3>{job.role}</h3>
                <p className="muted">
                  {job.org} · {job.place}
                </p>
              </div>
              <span className="date-stamp">{job.dates}</span>
            </div>
            <ul className="hearts-list">
              {job.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <div className="chip-row">
              {job.tags.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
            <span className="paperclip" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  )
}
