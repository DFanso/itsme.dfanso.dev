import { projects } from '../../data/portfolio'

export function Built() {
  return (
    <section className="built" aria-labelledby="built-title">
      <h2 id="built-title">Things I've built</h2>
      <div className="built-grid">
        {projects.map((p) => (
          <a key={p.name} href={p.url}>
            <b>{p.name}</b>
            <span>{p.blurb}</span>
            <span className="dest">{p.url.replace(/^https?:\/\//, '')}</span>
          </a>
        ))}
      </div>
    </section>
  )
}
