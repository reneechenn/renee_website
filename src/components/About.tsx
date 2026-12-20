import { useState } from "react"
import { about, education } from "../content"

const STATS = [
  { value: "4", label: "internships in NYC" },
  { value: "6", label: "projects on the shelf" },
  { value: "356K", label: "chart rows queried" },
]

export function About() {
  const [done, setDone] = useState<string[]>([])
  const toggle = (c: string) => setDone((d) => (d.includes(c) ? d.filter((x) => x !== c) : [...d, c]))

  return (
    <section className="section" id="about">
      <header className="section__head">
        <p className="kicker">01 · the notebook</p>
        <h2 className="display">about me</h2>
      </header>
      <div className="notebook">
        <div className="notebook__cover" aria-hidden="true">
          <div className="notebook__label">
            <small>composition</small>
            <strong>RENEE CHEN</strong>
            <span>computer science · {education.dates.replace("Expected ", "")}</span>
          </div>
        </div>
        <article className="notebook__page">
          <p className="notebook__lead">{about.lead}</p>
          <p>{about.body}</p>
          <div className="polaroids">
            {STATS.map((s, i) => (
              <div key={s.label} className="polaroid" style={{ ["--tilt" as string]: `${[-4, 3, -2][i]}deg` }}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </article>
        <article className="notebook__page notebook__page--right">
          <p className="tag-label">education</p>
          <h3>{education.school}</h3>
          <p className="muted">
            {education.degree} · {education.place} · {education.dates}
          </p>
          <p className="tag-label">
            coursework <small>· tick the ones you've taken too</small>
          </p>
          <ul className="checklist">
            {education.coursework.map((c) => (
              <li key={c}>
                <label>
                  <input type="checkbox" checked={done.includes(c)} onChange={() => toggle(c)} />
                  <span>{c}</span>
                </label>
              </li>
            ))}
          </ul>
          <p className="checklist__count" aria-live="polite">
            {done.length === 0
              ? "we're classmates in 0 courses so far…"
              : done.length === education.coursework.length
                ? "all of them?! study buddies forever ♡"
                : `we've both taken ${done.length} of these ♡`}
          </p>
        </article>
      </div>
    </section>
  )
}
