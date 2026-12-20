export const profile = {
  name: "Renee Chen",
  role: "Computer Science · Stony Brook University",
  location: "New York",
  email: "renee.chen.1@stonybrook.edu",
  github: "https://github.com/reneechenn",
  githubUser: "reneechenn",
  linkedin: "https://www.linkedin.com/in/renee-chen-543364284",
  resume: "/Renee_Chen_Resume.pdf",
  grad: "May 2027",
}

export const about = {
  lead: "I build things that feel useful the first time you open them: draft rooms, playlists, dashboards, data stories, and the occasional game.",
  body: "I'm a CS major at Stony Brook, graduating May 2027. I've interned in city IT, film production, and help-desk support, so I care about clean data, clear screens, and tools that still make sense when the plan changes halfway through.",
}

export const education = {
  school: "Stony Brook University",
  degree: "B.S. in Computer Science",
  dates: "Expected May 2027",
  place: "Stony Brook, NY",
  coursework: [
    "Data Structures",
    "Algorithms",
    "Object-Oriented Programming",
    "Software Engineering",
    "Systems Fundamentals I & II",
    "Computer Networks",
    "Data Science",
    "Probability & Statistics",
    "Linear Algebra",
  ],
}

export type FolderPattern = "plaid" | "lace" | "leopard" | "polka"

export type Experience = {
  id: string
  tab: string
  role: string
  org: string
  place: string
  dates: string
  pattern: FolderPattern
  tags: string[]
  bullets: string[]
}

export const experience: Experience[] = [
  {
    id: "ddc",
    tab: "NYC DDC",
    role: "Administrative IT Intern, Technology & Innovation",
    org: "NYC Department of Design and Construction",
    place: "New York, NY",
    dates: "Jul 2026 – Aug 2026",
    pattern: "plaid",
    tags: ["TypeScript", "Office Scripts", "Power BI", "Excel"],
    bullets: [
      "Built an agency-wide procurement tracking system in TypeScript (Office Scripts) that tracked 100+ purchase requests, making workflow clearer and more visible across the agency.",
      "Built and maintained Power BI dashboards that turned operational data into actionable insights for department stakeholders.",
    ],
  },
  {
    id: "magilla",
    tab: "Magilla",
    role: "Production Assistant Intern",
    org: "Magilla Entertainment",
    place: "New York, NY",
    dates: "Jul 2025 – Aug 2025",
    pattern: "lace",
    tags: ["Spreadsheets", "Logistics", "Field production"],
    bullets: [
      "Managed large spreadsheets tracking talent, locations, legal documentation, and logistics for field production.",
      "Kept production details organized while priorities shifted day to day.",
    ],
  },
  {
    id: "hats",
    tab: "Hats & Ladders",
    role: "Help Desk IT Intern",
    org: "Hats & Ladders",
    place: "New York, NY",
    dates: "Mar 2025 – Jun 2025",
    pattern: "leopard",
    tags: ["Tech support", "Databases", "Troubleshooting"],
    bullets: [
      "Provided technical support to SYEP participants, coaches, and staff on training platforms, and worked with the software team to find, troubleshoot, and resolve platform issues.",
      "Managed databases of confidential user information, handling account updates and access issues.",
    ],
  },
  {
    id: "doe",
    tab: "NYC DOE",
    role: "Office of Student Pathways Intern",
    org: "NYC Department of Education",
    place: "New York, NY",
    dates: "Jun 2023 – Aug 2023",
    pattern: "polka",
    tags: ["CS education", "Comms"],
    bullets: [
      "Supported logistics for NYC DOE summer workshops and student programming.",
      "Developed a year-long communication plan for high school seniors around postsecondary pathways.",
    ],
  },
]

export type Project = {
  id: string
  name: string
  numeral: string
  arcana: string
  glyph: string
  status: string
  github?: string
  live?: string
  blurb: string
  highlights: string[]
  stat?: { value: string; label: string }
  stack: string[]
}

export const featuredProjects: Project[] = [
  {
    id: "draftiq",
    name: "DraftIQ",
    numeral: "I",
    arcana: "The Auctioneer",
    glyph: "◇",
    status: "Live",
    github: "https://github.com/reneechenn/draft_iq_mvp",
    live: "https://416-minimum-viable-product.vercel.app",
    blurb: "A full-stack fantasy baseball auction draft room.",
    highlights: [
      "League setup, roster tracking, draft history, and team comparison tools.",
      "An external player-data API drives valuations during live auction drafts.",
      "REST API in Express + MongoDB for leagues, teams, and picks, unit tested with Jest.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Jest", "Vercel"],
  },
  {
    id: "hits",
    name: "Are Hits Dying Faster?",
    numeral: "II",
    arcana: "The Falling Star",
    glyph: "☆",
    status: "In progress",
    github: "https://github.com/reneechenn/hits-dying-faster",
    blurb: "A SQL deep-dive into how long songs last on the Billboard Hot 100.",
    highlights: [
      "Analyzing 356K weekly Hot 100 entries (1958–2026) in DuckDB.",
      "Measuring how song lifespans changed in the streaming and TikTok era.",
      "75% of songs now debut at their peak.",
    ],
    stat: { value: "19 → 2", label: "median weeks on the chart, 2000 vs 2020–2026" },
    stack: ["Python", "SQL", "DuckDB", "pandas", "Matplotlib", "Wikipedia API"],
  },
  {
    id: "hotel",
    name: "Hotel Cancellation Prediction",
    numeral: "III",
    arcana: "The Oracle",
    glyph: "☾",
    status: "Data science",
    blurb: "Predicting which hotel bookings will cancel, without cheating.",
    highlights: [
      "Analyzed 119K bookings and trained logistic regression, decision tree, and random forest models.",
      "Prevented data leakage by excluding post-booking fields.",
      "Group-aware splits kept 32K duplicate rows out of both train and test.",
    ],
    stat: { value: "119K", label: "bookings analyzed" },
    stack: ["Python", "pandas", "scikit-learn", "Matplotlib"],
  },
  {
    id: "playlister",
    name: "Playlister",
    numeral: "IV",
    arcana: "The Mixtape",
    glyph: "♫",
    status: "Full-stack",
    github: "https://github.com/reneechenn/316-FinalProject-ChenRenee",
    blurb: "A playlist studio with accounts, search, and YouTube playback.",
    highlights: [
      "Authentication, song search, and embedded YouTube playback.",
      "Transaction-based undo/redo editing.",
      "REST endpoints tested with Postman and Vitest.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "YouTube API", "Vitest", "Postman"],
  },
  {
    id: "lyricslens",
    name: "LyricsLens",
    numeral: "V",
    arcana: "The Translator",
    glyph: "文",
    status: "Live",
    github: "https://github.com/reneechenn/lyric-lens",
    live: "https://lyric-lens-tau.vercel.app",
    blurb: "Spotify-connected lyrics, translated into 17 languages.",
    highlights: [
      "Detects what's playing on Spotify and pulls the lyrics.",
      "Translates them into 17 languages, with playback controls.",
      "React front end on Vercel, Express back end on Render.",
    ],
    stat: { value: "17", label: "languages" },
    stack: ["React", "Node.js", "Express", "Spotify API", "Vercel", "Render"],
  },
  {
    id: "marketplace",
    name: "Marketplace Hunt",
    numeral: "VI",
    arcana: "The Seeker",
    glyph: "✿",
    status: "Playable",
    github: "https://github.com/reneechenn/Marketplace_Hunt",
    live: "https://marketplace-hunt.firebaseapp.com/",
    blurb: "A 2D grocery scavenger-hunt game.",
    highlights: [
      "Randomized shopping lists, inventory checks, and NPC movement.",
      "Power-ups, difficulty levels, and Firebase-backed progress.",
    ],
    stack: ["TypeScript", "HTML/CSS", "Wolfie2D", "Firebase"],
  },
]

export type SkillGroup = {
  label: string
  items: { name: string; usedIn: string }[]
}

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: [
      { name: "Java", usedIn: "Data structures, algorithms, and OOP coursework." },
      { name: "Python", usedIn: "Are Hits Dying Faster? and Hotel Cancellation Prediction." },
      { name: "TypeScript", usedIn: "The NYC DDC procurement tracker, Marketplace Hunt, and this site." },
      { name: "JavaScript", usedIn: "DraftIQ, Playlister, and LyricsLens." },
      { name: "SQL", usedIn: "356K Billboard rows in DuckDB, plus backend work." },
      { name: "C/C++", usedIn: "Systems Fundamentals I & II." },
      { name: "R", usedIn: "Data science and statistics coursework." },
      { name: "HTML/CSS", usedIn: "Every front end I ship, including all this lace." },
    ],
  },
  {
    label: "Frameworks & Libraries",
    items: [
      { name: "React", usedIn: "DraftIQ, Playlister, LyricsLens, and this site." },
      { name: "Node.js", usedIn: "The back ends of DraftIQ, Playlister, and LyricsLens." },
      { name: "Express", usedIn: "REST APIs for leagues, playlists, and lyrics." },
      { name: "pandas", usedIn: "Billboard chart analysis and hotel booking models." },
      { name: "NumPy", usedIn: "Data science coursework and analysis." },
      { name: "scikit-learn", usedIn: "Logistic regression, decision trees, and random forests for hotel cancellations." },
      { name: "Matplotlib", usedIn: "Charts for the Billboard and hotel projects." },
      { name: "Jest", usedIn: "Unit tests for the DraftIQ API." },
    ],
  },
  {
    label: "Databases",
    items: [
      { name: "PostgreSQL", usedIn: "Backend and data coursework." },
      { name: "MongoDB", usedIn: "DraftIQ and Playlister." },
      { name: "DuckDB", usedIn: "Are Hits Dying Faster?" },
      { name: "Firebase", usedIn: "Marketplace Hunt's saved progress." },
    ],
  },
  {
    label: "Tools",
    items: [
      { name: "Git/GitHub", usedIn: "Every project." },
      { name: "Power BI", usedIn: "Dashboards at NYC DDC." },
      { name: "Excel", usedIn: "The DDC tracker and production spreadsheets." },
      { name: "Jupyter", usedIn: "Exploring data before it becomes a chart." },
      { name: "Postman", usedIn: "Testing Playlister's REST endpoints." },
      { name: "Vercel", usedIn: "Hosting DraftIQ, LyricsLens, and this site." },
    ],
  },
]

export const huntItems = [
  { id: "bow", label: "Ribbon bow", hint: "Somewhere new every round." },
  { id: "heart", label: "Lace heart", hint: "Check the whole page, not one section." },
  { id: "star", label: "Lucky star", hint: "Look between the sections." },
  { id: "moon", label: "Little moon", hint: "They move each round." },
] as const

export type HuntId = (typeof huntItems)[number]["id"]

export const charmGlyphs: Record<HuntId, string> = {
  bow: "⋈",
  heart: "♡",
  star: "★",
  moon: "☾",
}

export type HuntPrize = {
  kicker: string
  title: string
  body: string
  cta: string
  target: string
}

export const huntPrizes: HuntPrize[] = [
  {
    kicker: "Bracelet complete",
    title: "Lucky you ♡",
    body: "You found every charm. Your reward: a shortcut to the tarot deck. Draw a card.",
    cta: "Go to projects",
    target: "#projects",
  },
  {
    kicker: "Bracelet complete",
    title: "Two for two",
    body: "Still hunting? Okay, you're clearly my kind of person. Come say hi.",
    cta: "Open the letter",
    target: "#contact",
  },
  {
    kicker: "Bracelet complete",
    title: "Charm collector",
    body: "Three rounds. Echo the bat is impressed and would like you to read the notebook.",
    cta: "Read the notebook",
    target: "#about",
  },
]
