import { useEffect, useRef, useState } from "react"
import { profile } from "../content"

const LINES: Record<string, string[]> = {
  who: [
    "Renee is a CS student at Stony Brook, graduating May 2027. She builds full-stack apps and data projects.",
    "She's open to internships and full-time roles. Go tell her you saw me ♡",
    "She's interned in NYC city IT, film production, and help-desk support. Very good at taming spreadsheets.",
  ],
  building: [
    "Right now: measuring whether hit songs are dying faster. Spoiler: the median chart run fell from 19 weeks to 2.",
    "DraftIQ, a fantasy baseball auction draft room. It's live, go try it.",
  ],
  fact: [
    "LyricsLens translates whatever's playing on Spotify into 17 languages.",
    "There are four charms hidden on this page. I'm not saying where.",
    "Her hotel model refused to cheat: no post-booking fields allowed.",
    "This whole site switches to night lace. Bats approve of night mode.",
    "Bats find things with echolocation. Renee finds bugs with console.log.",
    "My ghost friend is named Byte. Byte is shy and does not talk.",
  ],
}

const BOOPS = ["eep! ♡", "that tickles", "boop… boop… boop… (that's my echo)", "flap flap flap"]

const OUT = "#2d1b3d"
const BODY = "#5d5566"
const PINK = "#f4a0b9"
const WING =
  "M0 0 C-8 -22 -40 -40 -78 -34 C-72 -22 -74 -10 -82 -2 C-68 -4 -62 6 -62 16 C-50 10 -40 16 -38 26 C-26 18 -14 22 -8 30 C-8 18 -2 8 0 0 Z"
const EAR_L = "M96 82 Q88 46 100 34 Q122 48 126 66 Z"
const EAR_R = "M184 82 Q192 46 180 34 Q158 48 154 66 Z"
const SPARKLES = [
  { x: 96, y: 22, r: 7 },
  { x: 224, y: 40, r: 9 },
  { x: 240, y: 92, r: 6 },
  { x: 30, y: 150, r: 8 },
]

type Heart = { id: number; x: number; y: number; r: number }

export function Mascot() {
  const svg = useRef<SVGSVGElement>(null)
  const [look, setLook] = useState({ x: 0, y: 0 })
  const [say, setSay] = useState("hi! i'm echo ♡ boop me, or ask me something ↓")
  const [hearts, setHearts] = useState<Heart[]>([])
  const [excited, setExcited] = useState(false)
  const [blink, setBlink] = useState(false)
  const counts = useRef<Record<string, number>>({})
  const boops = useRef(0)

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = svg.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height * 0.5)
      const d = Math.hypot(dx, dy) || 1
      const k = Math.min(1, d / 260)
      setLook({ x: (dx / d) * 3.5 * k, y: (dy / d) * 3 * k })
    }
    window.addEventListener("pointermove", onMove)
    const blinker = window.setInterval(() => {
      setBlink(true)
      window.setTimeout(() => setBlink(false), 140)
    }, 3800)
    return () => {
      window.removeEventListener("pointermove", onMove)
      window.clearInterval(blinker)
    }
  }, [])

  function ask(topic: keyof typeof LINES) {
    const list = LINES[topic]!
    const n = counts.current[topic] ?? 0
    counts.current[topic] = n + 1
    setSay(list[n % list.length]!)
  }

  function boop() {
    boops.current += 1
    setExcited(true)
    window.setTimeout(() => setExcited(false), 900)
    const burst = Array.from({ length: 5 }, (_, i) => ({
      id: Date.now() + i,
      x: 30 + Math.random() * 40,
      y: 15 + Math.random() * 30,
      r: -25 + Math.random() * 50,
    }))
    setHearts((h) => [...h, ...burst])
    window.setTimeout(() => setHearts((h) => h.filter((x) => !burst.includes(x))), 1100)
    const b = boops.current
    setSay(
      b === 10
        ? "ten boops!! you're hired."
        : b > 4 && b % 5 === 0
          ? `${b} boops. i'm keeping count.`
          : BOOPS[(b - 1) % BOOPS.length]!,
    )
  }

  return (
    <div className="mascot">
      <p className="mascot__bubble" aria-live="polite">
        {say}
      </p>
      <button
        type="button"
        className={`mascot__btn ${excited ? "is-excited" : ""}`}
        onClick={boop}
        aria-label="Boop Echo the bat"
      >
        <svg ref={svg} viewBox="0 0 260 220" className="mascot__svg" aria-hidden="true">
          <g className="mascot__ghost">
            <path
              d="M22 64 C22 30 74 30 74 64 L74 100 Q67 92 61 100 Q54 92 48 100 Q41 92 35 100 Q28 92 22 100 Z"
              fill="#fbf8ff"
              stroke={OUT}
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path d="M64 46 C70 52 70 70 68 92" stroke="#d9d0ef" strokeWidth="5" fill="none" strokeLinecap="round" />
            <circle cx="38" cy="62" r="4.2" fill={OUT} />
            <circle cx="58" cy="62" r="4.2" fill={OUT} />
            <circle cx="39.4" cy="60.6" r="1.4" fill="#fff" />
            <circle cx="59.4" cy="60.6" r="1.4" fill="#fff" />
            <path d="M43 70 Q48 77 53 70 Z" fill={OUT} />
            <ellipse cx="31" cy="72" rx="5" ry="3" fill={PINK} opacity="0.7" />
            <ellipse cx="65" cy="72" rx="5" ry="3" fill={PINK} opacity="0.7" />
          </g>
          {SPARKLES.map((s, i) => (
            <path
              key={i}
              className="mascot__sparkle"
              d={`M${s.x} ${s.y - s.r} Q${s.x} ${s.y} ${s.x + s.r} ${s.y} Q${s.x} ${s.y} ${s.x} ${s.y + s.r} Q${s.x} ${s.y} ${s.x - s.r} ${s.y} Q${s.x} ${s.y} ${s.x} ${s.y - s.r} Z`}
              fill="#7d5bb5"
              style={{ animationDelay: `${i * 0.45}s` }}
            />
          ))}
          <g className="mascot__body">
            {(["l", "r"] as const).map((side) => (
              <g key={side} transform={side === "l" ? "translate(108 150)" : "translate(172 150) scale(-1 1)"}>
                <g className={`mascot__wing mascot__wing--${side}`}>
                  <path d={WING} fill="#a88ad8" stroke={OUT} strokeWidth="5" strokeLinejoin="round" />
                  <path d="M0 0 L-62 -26 M0 0 L-62 10 M0 0 L-36 24" stroke="#7d5bb5" strokeWidth="3" strokeLinecap="round" />
                </g>
              </g>
            ))}
            <g stroke={OUT} strokeWidth="10" strokeLinejoin="round" fill={OUT}>
              <path d={EAR_L} />
              <path d={EAR_R} />
              <ellipse cx="140" cy="158" rx="34" ry="32" />
              <ellipse cx="140" cy="108" rx="56" ry="48" />
              <ellipse cx="124" cy="190" rx="9" ry="7" />
              <ellipse cx="156" cy="190" rx="9" ry="7" />
            </g>
            <g fill={BODY}>
              <path d={EAR_L} />
              <path d={EAR_R} />
              <ellipse cx="140" cy="158" rx="34" ry="32" />
              <ellipse cx="140" cy="108" rx="56" ry="48" />
              <ellipse cx="124" cy="190" rx="9" ry="7" />
              <ellipse cx="156" cy="190" rx="9" ry="7" />
            </g>
            <path d="M100 76 Q96 52 104 44 Q116 56 118 66 Z" fill={PINK} />
            <path d="M180 76 Q184 52 176 44 Q164 56 162 66 Z" fill={PINK} />
            <path d="M100 150 C110 150 112 164 120 166" stroke={OUT} strokeWidth="4.5" fill="none" strokeLinecap="round" />
            <path d="M180 150 C170 150 168 164 160 166" stroke={OUT} strokeWidth="4.5" fill="none" strokeLinecap="round" />
            <path d="M96 84 Q104 70 120 66" stroke="#7a7280" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.6" />
            {[116, 164].map((cx) => (
              <g key={cx} transform={`translate(${look.x} ${look.y})`}>
                {blink ? (
                  <path d={`M${cx - 13} 112 Q${cx} 102 ${cx + 13} 112`} stroke={OUT} strokeWidth="5" fill="none" strokeLinecap="round" />
                ) : (
                  <>
                    <ellipse cx={cx} cy="110" rx="15" ry="16" fill={OUT} />
                    <circle cx={cx + 5} cy="103" r="5.5" fill="#fff" />
                    <circle cx={cx - 5} cy="117" r="2.6" fill="#fff" />
                  </>
                )}
              </g>
            ))}
            <ellipse cx="96" cy="130" rx="9" ry="5.5" fill={PINK} opacity="0.75" />
            <ellipse cx="184" cy="130" rx="9" ry="5.5" fill={PINK} opacity="0.75" />
            <path d="M129 126 Q134 131 140 126 Q146 131 151 126 Q148 142 140 142 Q132 142 129 126 Z" fill={OUT} />
            <ellipse cx="140" cy="137" rx="6" ry="4" fill={PINK} />
          </g>
        </svg>
        {hearts.map((h) => (
          <span
            key={h.id}
            className="mascot__heart"
            style={{ left: `${h.x}%`, top: `${h.y}%`, ["--r" as string]: `${h.r}deg` }}
          >
            ♡
          </span>
        ))}
      </button>
      <div className="mascot__asks">
        <button type="button" onClick={() => ask("who")}>
          who's renee?
        </button>
        <button type="button" onClick={() => ask("building")}>
          what's she building?
        </button>
        <button type="button" onClick={() => ask("fact")}>
          fun fact
        </button>
        <a href={`mailto:${profile.email}`}>say hi ↗</a>
      </div>
    </div>
  )
}
