import { useMemo, useRef, useState, type PointerEvent } from "react"
import { featuredProjects, skills } from "../content"

type Offset = { x: number; y: number }

const VARIANTS = ["pill", "scallop", "tag", "pill", "bubble"]
const TILTS = [-6, 3, -2, 5, -4, 2, 6, -3]

function norm(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9+]/g, "")
}

export function Skills() {
  const [active, setActive] = useState<string | null>(null)
  const [offsets, setOffsets] = useState<Record<string, Offset>>({})
  const [lifted, setLifted] = useState<string | null>(null)
  const drag = useRef<{ name: string; sx: number; sy: number; ox: number; oy: number; moved: boolean } | null>(null)

  const item = useMemo(() => skills.flatMap((g) => g.items).find((i) => i.name === active), [active])
  const related = useMemo(() => {
    if (!active) return []
    const a = norm(active.split("/")[0]!)
    return featuredProjects.filter((p) => p.stack.some((s) => norm(s) === a || norm(s).startsWith(a)))
  }, [active])

  function down(name: string, e: PointerEvent<HTMLButtonElement>) {
    const o = offsets[name] ?? { x: 0, y: 0 }
    drag.current = { name, sx: e.clientX, sy: e.clientY, ox: o.x, oy: o.y, moved: false }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function move(e: PointerEvent<HTMLButtonElement>) {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.sx
    const dy = e.clientY - d.sy
    if (!d.moved && Math.hypot(dx, dy) < 5) return
    d.moved = true
    setLifted(d.name)
    setOffsets((o) => ({ ...o, [d.name]: { x: d.ox + dx, y: d.oy + dy } }))
  }

  function up(name: string) {
    const d = drag.current
    drag.current = null
    setLifted(null)
    if (d && !d.moved) setActive(active === name ? null : name)
  }

  let n = 0

  return (
    <section className="section" id="skills">
      <header className="section__head">
        <p className="kicker">04 · the sticker sheet</p>
        <h2 className="display">skills</h2>
        <p className="muted">Click a sticker to see where I've used it. Drag them around if you want to redecorate.</p>
      </header>
      <div className="skills-layout">
        <div className="sticker-sheet">
          {skills.map((group) => (
            <div key={group.label} className="sticker-group">
              <p className="tag-label">{group.label}</p>
              <div className="sticker-row">
                {group.items.map((it) => {
                  const i = n++
                  const o = offsets[it.name] ?? { x: 0, y: 0 }
                  return (
                    <button
                      key={it.name}
                      type="button"
                      className={`skill-sticker skill-sticker--${VARIANTS[i % VARIANTS.length]} tone-${i % 5} ${
                        active === it.name ? "is-on" : ""
                      } ${lifted === it.name ? "is-lifted" : ""}`}
                      style={{
                        ["--tilt" as string]: `${TILTS[i % TILTS.length]}deg`,
                        ["--dx" as string]: `${o.x}px`,
                        ["--dy" as string]: `${o.y}px`,
                      }}
                      aria-pressed={active === it.name}
                      onPointerDown={(e) => down(it.name, e)}
                      onPointerMove={move}
                      onPointerUp={() => up(it.name)}
                      onPointerCancel={() => {
                        drag.current = null
                        setLifted(null)
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault()
                          setActive(active === it.name ? null : it.name)
                        }
                      }}
                    >
                      {it.name}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
          {Object.keys(offsets).length > 0 && (
            <button type="button" className="text-btn sticker-sheet__tidy" onClick={() => setOffsets({})}>
              tidy up ✧
            </button>
          )}
        </div>
        <aside className="charm-tag" aria-live="polite">
          <span className="charm-tag__hole" aria-hidden="true" />
          {item ? (
            <>
              <p className="tag-label">used in</p>
              <h3>{item.name}</h3>
              <p>{item.usedIn}</p>
              {related.length > 0 && (
                <div className="charm-tag__cards">
                  {related.map((p) => (
                    <a key={p.id} href={`#card-${p.id}`}>
                      {p.numeral} · {p.name}
                    </a>
                  ))}
                </div>
              )}
            </>
          ) : (
            <>
              <p className="tag-label">pick a sticker</p>
              <h3>every sticker has receipts</h3>
              <p className="muted">
                Each one points back to something real: a project, an internship, or a class.
              </p>
            </>
          )}
        </aside>
      </div>
    </section>
  )
}
