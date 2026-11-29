import { certifications, education } from '../../data/portfolio'

const sentenceCase = (s: string) => s.charAt(0) + s.slice(1).toLowerCase()
const year = (s: string) => s.match(/\d{4}/)?.[0] ?? ''

/** Newest first, matching how people read a CV. */
const schools = [...education].sort((a, b) => (a.start < b.start ? 1 : -1))

export function Credentials() {
  return (
    <section className="sec">
      <div className="two">
        <div>
          <h2>Education</h2>
          {schools.map((e) => (
            <div className="item" key={e.id}>
              <b>{e.degree}</b>
              <span>
                {e.institution}, {year(e.start)} to {year(e.end)}.{e.grade && ` ${sentenceCase(e.grade)}.`}
              </span>
            </div>
          ))}
        </div>
        <div>
          <h2>Certifications</h2>
          {certifications.map((c) => (
            <div className="item" key={c.name}>
              <b>{c.name}</b>
              <span>
                {c.issuer}, {year(c.date)}.{c.expiry && ` Valid to ${year(c.expiry)}.`}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
