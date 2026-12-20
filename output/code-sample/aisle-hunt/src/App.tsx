import { CartDock } from "./components/CartDock"
import { HuntField } from "./components/HuntField"
import { HuntProvider } from "./hunt"

// A small demo shell for the existing portfolio's scavenger-hunt feature.
export default function App() {
  return (
    <HuntProvider>
      <main>
        <header>
          <p className="eyebrow">React + TypeScript / Interactive code sample</p>
          <h1>Aisle Hunt<span aria-hidden="true">.</span></h1>
          <p className="intro">
            A tiny scavenger hunt with a fresh layout every round. Collect the four
            symbols, unlock a reward, and play again.
          </p>
        </header>
        <div className="game-layout">
          <section className="board" aria-labelledby="board-title">
            <div className="board-heading">
              <h2 id="board-title">Find all four tokens</h2>
              <p>Click a token, or use Tab and Enter.</p>
            </div>
            <HuntField />
          </section>
          <CartDock />
        </div>
        <div className="notes">
          <section id="layout">
            <p className="eyebrow">01 / Layout</p>
            <h2>Randomized, then stable</h2>
            <p>A seeded generator shuffles token order and places each token in a
              separate vertical band. Positions stay fixed as you collect them.</p>
          </section>
          <section id="state">
            <p className="eyebrow">02 / State</p>
            <h2>One source of progress</h2>
            <p>React context connects the tokens and progress panel. Collecting
              the same token twice never increases the count.</p>
          </section>
          <section id="notes">
            <p className="eyebrow">03 / Scope</p>
            <h2>Small by design</h2>
            <p>Four tokens, three rotating rewards, and no server. Progress lives
              in memory and starts over when the page reloads.</p>
          </section>
        </div>
      </main>
    </HuntProvider>
  )
}
