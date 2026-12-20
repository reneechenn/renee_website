import { useState } from "react"
import { charmGlyphs, huntItems } from "../content"
import { useHunt } from "../hunt"

export function CartDock() {
  const { found, complete, prize, reset, round } = useHunt()
  const [collapsed, setCollapsed] = useState(() => window.matchMedia("(max-width: 720px)").matches)
  const min = collapsed && !complete

  return (
    <aside className={`bracelet ${complete ? "is-complete" : ""} ${min ? "is-min" : ""}`} aria-live="polite">
      <button type="button" className="bracelet__top" onClick={() => setCollapsed(!min)} aria-expanded={!min}>
        <span>charm hunt</span>
        <span className="bracelet__count">
          {found.length}/{huntItems.length} {min ? "▴" : "▾"}
        </span>
      </button>
      {!min && (
        <>
          <div className="bracelet__chain">
            {huntItems.map((item) => {
              const got = found.includes(item.id)
              return (
                <span
                  key={item.id}
                  className={`bracelet__charm ${got ? "is-on" : ""}`}
                  title={got ? item.label : item.hint}
                  aria-label={got ? `${item.label} found` : `${item.label}: ${item.hint}`}
                >
                  {got ? charmGlyphs[item.id] : "·"}
                </span>
              )
            })}
          </div>
          <p className="bracelet__status">
            {complete
              ? "bracelet complete ✦"
              : found.length === 0
                ? `round ${round + 1}: four charms are hiding on this page`
                : `${huntItems.length - found.length} more to find…`}
          </p>
          {complete && (
            <div className="prize-card">
              <p className="tag-label">{prize.kicker}</p>
              <strong>{prize.title}</strong>
              <p>{prize.body}</p>
              <div className="prize-card__actions">
                <a className="text-btn" href={prize.target}>
                  {prize.cta}
                </a>
                <button type="button" className="text-btn" onClick={reset}>
                  hide them again
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </aside>
  )
}
