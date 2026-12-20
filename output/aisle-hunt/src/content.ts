export const huntItems = [
  { id: "list", label: "Shopping list", hint: "Spawns somewhere new each round." },
  { id: "badge", label: "Intern badge", hint: "No fixed corner this time." },
  { id: "disc", label: "Playlist disc", hint: "Scan the whole page, not one section." },
  { id: "chip", label: "Skill chip", hint: "They roam now." },
] as const

export type HuntId = (typeof huntItems)[number]["id"]

export type HuntPrize = {
  kicker: string
  title: string
  body: string
  cta: string
  target: string
}

// Demo rewards point to the implementation notes below the game.
export const huntPrizes: HuntPrize[] = [
  {
    kicker: "Prize unlocked",
    title: "Behind the layout",
    body: "You collected every token. See how each round gets a repeatable layout.",
    cta: "Explore the layout",
    target: "#layout",
  },
  {
    kicker: "Prize unlocked",
    title: "Inside the state",
    body: "See how shared state keeps the tokens and progress display in sync.",
    cta: "Explore the state",
    target: "#state",
  },
  {
    kicker: "Prize unlocked",
    title: "One more round",
    body: "Learn about the boundaries of this compact sample.",
    cta: "Read the notes",
    target: "#notes",
  },
]
