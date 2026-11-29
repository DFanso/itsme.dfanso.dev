import { companies, type Company } from '../../data/portfolio'
import { PROJECT_MAILTO } from './contact'

const ORDER = ['codexeed', 'klexd', 'gamexeed'] as const

/** "Co-founder and CTO, since 2025" from the company's founding role. */
function roleLine(c: Company): string {
  const role = c.roles.find((r) => r.kind === 'founder') ?? c.roles[0]
  const title = role.title.includes('CTO') ? 'Co-founder and CTO' : 'Co-founder'
  return `${title}, since ${role.start.slice(0, 4)}`
}

export function Companies() {
  const run = ORDER.map((line) => companies.find((c) => c.line === line)).filter((c): c is Company => !!c?.pitch)
  return (
    <section className="sec" id="companies" aria-labelledby="companies-title">
      <h2 id="companies-title">Companies I run</h2>
      <p className="intro">
        Building a product or need your infrastructure sorted? These are the teams I lead. You work with me directly.
      </p>
      <div className="cos">
        {run.map((c) => (
          <div className="co" key={c.line}>
            <div className="bar" style={{ background: c.color }} />
            <h3>{c.company}</h3>
            <p className="role">{roleLine(c)}</p>
            <p>{c.pitch}</p>
            {c.url && <a href={c.url}>{c.url.replace(/^https:\/\//, '')}</a>}
          </div>
        ))}
      </div>
      <div className="cta">
        <a className="btn primary" href={PROJECT_MAILTO}>
          Start a project with us
        </a>
      </div>
    </section>
  )
}
