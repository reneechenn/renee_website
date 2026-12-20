import type { CSSProperties } from "react"
import { useHunt } from "../hunt"
import { charmGlyphs, huntItems, type HuntId } from "../content"

export function HuntItem({ id }: { id: HuntId }) {
  const { found, find, placementFor } = useHunt()
  const already = found.includes(id)
  const placement = placementFor(id)
  const label = huntItems.find((h) => h.id === id)?.label ?? id
  const style = {
    "--hunt-x": placement.x,
    "--hunt-y": placement.y,
    "--hunt-rotate": placement.rotate,
    "--hunt-scale": placement.scale,
  } as CSSProperties

  return (
    <button
      type="button"
      className={`hunt-item hunt-item--${id} ${already ? "is-found" : ""}`}
      onClick={() => find(id)}
      aria-label={already ? `${label} collected` : `Collect the ${label} charm`}
      disabled={already}
      style={style}
    >
      <span aria-hidden="true">{charmGlyphs[id]}</span>
    </button>
  )
}
