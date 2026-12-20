# Aisle Hunt — React + TypeScript code sample

A small scavenger-hunt interaction extracted from Renee Chen's portfolio website.
Players collect four tokens, unlock a reward, and start another round with a new
layout. The sample demonstrates shared React state, typed component interfaces,
seeded randomization, and a data-driven reward cycle.

## Run locally

Requirements: Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Click the four symbols, or focus them with Tab
and press Enter or Space. After collecting all four, follow the reward link or
choose **Play another round**. No credentials or backend setup are needed.

```sh
npm run build   # Type-check and create a production build in dist/
npm run lint    # Run the project's Oxlint rules
npm run preview
```

## Suggested reading order

1. **`src/hunt.tsx`** — The core logic. `HuntProvider` owns collected IDs, the
   round number, and a layout seed. `useHunt` exposes that state to components
   and throws a clear error if called outside the provider.
2. **`src/components/HuntItem.tsx`** — A token button reads shared state, calls
   `find`, and passes its generated position to CSS custom properties. Native
   buttons provide keyboard activation and an accessible name.
3. **`src/components/CartDock.tsx`** — Shows progress, reveals the current reward,
   and starts a new round. Its live region announces changes to assistive tools.
4. **`src/content.ts`** — Typed token definitions and reward data.
5. **`src/App.tsx`** and **`src/index.css`** — A compact demo shell and responsive
   styles for reviewing the feature independently of the full website.

## How it works

- **Stable layouts during a round:** a seeded pseudorandom generator feeds a
  Fisher–Yates shuffle and position generation. `useMemo` recomputes placements
  only when the seed changes, so collecting a token does not move the others.
- **Duplicate-safe collection:** a functional state update checks whether an ID
  is already present before appending it. Repeated clicks cannot inflate progress.
- **Derived completion:** completion is calculated from the number of collected
  tokens instead of maintained as a separate boolean.
- **Round transitions:** reset clears collected IDs, increments the round, and
  chooses a different seed. Rewards cycle using the round number modulo the
  number of rewards.
- **Typed content:** `HuntId` is derived from the literal token definitions, so
  component props and placement lookups use the same set of valid IDs.

## Scope and tradeoffs

Progress is held in memory and resets on reload. The placement bands are tuned
for four tokens; adding more requires updating the layout algorithm. The
generator is for visual variety, not security. It spaces tokens into bands but
does not implement general collision detection. The reward list must contain
at least one entry. Accessibility features are included, but this sample has
not undergone a full assistive-technology audit.

## Source and packaging

`src/hunt.tsx`, `HuntItem.tsx`, `HuntField.tsx`, and `CartDock.tsx` are copied
unchanged from the existing portfolio workspace. Token definitions are retained;
reward text and targets are adapted for this standalone demo. The demo shell,
stylesheet, and this README were added for the sample. Dependency versions and
the lockfile come from the portfolio project.

The archive contains source code and setup files. Generated builds, installed
dependencies, personal contact information, and the rest of the portfolio are
omitted.

## Validation

Verified locally with Node.js 22.19.0: strict TypeScript checking and the Vite
production build passed. A browser smoke check confirmed collection, duplicate
click handling, reward unlock, and reset to round two with zero progress.

Oxlint completes with one existing `react/only-export-components` warning in
`src/hunt.tsx`, because it exports both a provider component and a hook. This
concerns development Fast Refresh behavior. The original file is preserved;
splitting the hook and context into separate modules would address the warning.

## Manual review checklist

- Collect a token twice: progress should increase only once.
- Collect all four: a reward and replay control should appear.
- Replay: progress returns to zero, the round advances, and positions change.
- Complete four rounds: the three rewards should cycle back to the first.
- Use only Tab and Enter/Space: all tokens and actions should be reachable.
