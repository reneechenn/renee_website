import { useState } from "react"
import { profile } from "../content"

export function Contact() {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section className="section section--contact" id="contact">
      <header className="section__head">
        <p className="kicker">05 · the letter</p>
        <h2 className="lucky" aria-label="Lucky">
          LUCKY
        </h2>
        <p className="muted">…you made it to the bottom. That makes you lucky. There's a letter for you.</p>
      </header>
      <div className={`envelope ${open ? "is-open" : ""}`}>
        <button
          type="button"
          className="envelope__seal"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="letter"
        >
          {open ? "close ♡" : "open me ♡"}
        </button>
        <div className="envelope__back" aria-hidden="true" />
        <div className="envelope__letter" id="letter" hidden={!open}>
          <p className="letter__hi">dear visitor,</p>
          <p>
            Thanks for stopping by. I'm open to internships and full-time roles (graduating May 2027), and I'm always happy to walk
            someone through how something I built works. Write me anytime.
          </p>
          <div className="letter__actions">
            <a className="btn" href={`mailto:${profile.email}`}>
              email me
            </a>
            <button type="button" className="btn btn--ghost" onClick={copy}>
              {copied ? "copied ♡" : "copy email"}
            </button>
            <a className="btn btn--ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
              linkedin
            </a>
            <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noreferrer">
              github
            </a>
          </div>
          <p className="letter__sign">
            xo,
            <br />
            <span>Renee</span>
          </p>
        </div>
        <div className="envelope__front" aria-hidden="true" />
        <div className="envelope__flap" aria-hidden="true" />
      </div>
    </section>
  )
}
