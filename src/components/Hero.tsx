import { profile } from "../content"
import { Mascot } from "./Mascot"

function Wobble({ text }: { text: string }) {
  return (
    <span className="wobble" aria-label={text}>
      {[...text].map((ch, i) => (
        <span key={i} aria-hidden="true" style={{ ["--i" as string]: i }}>
          {ch}
        </span>
      ))}
    </span>
  )
}

const MARQUEE = [
  "full-stack apps",
  "data stories",
  "little games",
  "dashboards",
  "lace & code",
  "class of 2027",
  "new york",
]

export function Hero() {
  return (
    <>
      <section className="hero" id="top">
        <div className="hero__copy">
          <p className="kicker">
            <span className="dot" /> CS @ Stony Brook · New York · open to internships &amp; full-time roles
          </p>
          <h1 className="hero__name">
            <Wobble text="RENEE" />
            <Wobble text="CHEN" />
          </h1>
          <p className="hero__script">
            makes full-stack apps, data stories &amp; <em>small delightful things</em>.
          </p>
          <p className="lede">
            I care about clean data and interfaces that make sense on the first click. This page is my
            moodboard: boop Echo the bat, draw a tarot card, and find the four charms hidden around it.
          </p>
          <div className="hero__cta">
            <a className="btn" href="#projects">
              draw a card ✦
            </a>
            <a className="btn btn--ghost" href={profile.resume} target="_blank" rel="noreferrer">
              resume
            </a>
            <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noreferrer">
              github
            </a>
          </div>
        </div>
        <div className="hero__board">
          <div className="lace-card" aria-hidden="true" />
          <span className="sticker sticker--lucky" aria-hidden="true">
            LUCKY
          </span>
          <span className="sticker sticker--star" aria-hidden="true">
            ★
          </span>
          <span className="sticker sticker--tag" aria-hidden="true">
            no. 2027
          </span>
          <Mascot />
        </div>
      </section>
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((k) => (
            <span key={k}>
              {MARQUEE.map((m) => (
                <span key={m}>
                  {m} <b>✦</b>{" "}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
