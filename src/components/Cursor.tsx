import { useEffect, useRef } from "react"

const SPARKS = ["✦", "✧", "♡", "⋆"]

export function Cursor() {
  const ring = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLDivElement>(null)
  const layer = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!fine || reduce) return

    document.body.classList.add("has-cursor")
    let x = -100
    let y = -100
    let rx = x
    let ry = y
    let raf = 0
    let last = 0

    const spark = (px: number, py: number, big = false) => {
      const host = layer.current
      if (!host) return
      const s = document.createElement("span")
      s.className = `spark ${big ? "spark--big" : ""}`
      s.textContent = SPARKS[Math.floor(Math.random() * SPARKS.length)]!
      s.style.left = `${px}px`
      s.style.top = `${py}px`
      s.style.setProperty("--sx", `${(Math.random() - 0.5) * (big ? 90 : 30)}px`)
      s.style.setProperty("--sy", `${(big ? -40 : 10) - Math.random() * (big ? 60 : 20)}px`)
      host.appendChild(s)
      window.setTimeout(() => s.remove(), 900)
    }

    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`
      const now = performance.now()
      if (now - last > 70) {
        last = now
        spark(x, y)
      }
      const t = e.target as HTMLElement | null
      document.body.classList.toggle("cursor-hover", !!t?.closest("a, button, label, input"))
    }

    const onDown = (e: PointerEvent) => {
      for (let i = 0; i < 6; i += 1) spark(e.clientX, e.clientY, true)
    }

    const loop = () => {
      rx += (x - rx) * 0.2
      ry += (y - ry) * 0.2
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerdown", onDown)
    raf = requestAnimationFrame(loop)
    return () => {
      document.body.classList.remove("has-cursor", "cursor-hover")
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerdown", onDown)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={layer} className="spark-layer" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  )
}
