import { useEffect, useState } from "react"
import { featuredProjects, profile } from "../content"

type Repo = {
  id: number
  name: string
  html_url: string
  description: string | null
  language: string | null
  homepage: string | null
  fork: boolean
}

export function LiveGithub() {
  const [repos, setRepos] = useState<Repo[] | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    const ctrl = new AbortController()
    fetch(`https://api.github.com/users/${profile.githubUser}/repos?sort=updated&per_page=20`, {
      signal: ctrl.signal,
    })
      .then((r) => {
        if (!r.ok) throw new Error("github")
        return r.json() as Promise<Repo[]>
      })
      .then((data) => setRepos(data.filter((r) => !r.fork)))
      .catch((e: unknown) => {
        if (!(e instanceof DOMException && e.name === "AbortError")) setError(true)
      })
    return () => ctrl.abort()
  }, [])

  const featured = new Set(
    featuredProjects.flatMap((p) => (p.github ? [p.github.split("/").pop()!.toLowerCase()] : [])),
  )

  return (
    <div className="receipt">
      <div className="receipt__head">
        <strong>MORE FROM THE SHELF</strong>
        <span>live from github · @{profile.githubUser}</span>
      </div>
      {error && <p className="muted">GitHub is napping right now. The deck above still works.</p>}
      {!repos && !error && <p className="muted">fetching repos…</p>}
      {repos && (
        <ul className="receipt__list">
          {repos.map((repo) => (
            <li key={repo.id}>
              <a href={repo.html_url} target="_blank" rel="noreferrer">
                <span className="receipt__name">
                  {repo.name}
                  {featured.has(repo.name.toLowerCase()) && <em>♡ in deck</em>}
                </span>
                <small>{repo.description ?? "no description yet"}</small>
              </a>
              <span className="receipt__lang">{repo.language ?? "—"}</span>
            </li>
          ))}
        </ul>
      )}
      <p className="receipt__foot">✦ thank you for browsing ✦</p>
    </div>
  )
}
