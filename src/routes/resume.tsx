import { createFileRoute } from '@tanstack/react-router'
import { certifications, education, profile, skillGroups } from '../data/portfolio'
import { formatRange } from '../lib/dates'
import { resumeExperience, resumeYear } from '../lib/resume'

// A print-ready HTML twin of public/resume.pdf (scripts/generate-pdf.tsx):
// same content (src/lib/resume.ts), same identity as the home page.
// Styles are scoped under `.resume-page` so nothing leaks into app.css's page
// styles, and the Overpass faces come from the root's @fontsource imports.

const RESUME_URL = 'https://itsme.dfanso.dev/resume'
const TITLE = `${profile.name}, résumé`
const DESCRIPTION = `Résumé of ${profile.name}, ${profile.title.replace(' | ', ' and ')}.`

const experience = resumeExperience()
const schools = [...education].reverse()

export const Route = createFileRoute('/resume')({
  // Overrides the root's meta by name/property (leaf route wins). The
  // canonical link is computed per path in __root.tsx, so it isn't repeated.
  head: () => ({
    meta: [
      { title: TITLE },
      { name: 'title', content: TITLE },
      { name: 'description', content: DESCRIPTION },
      { name: 'robots', content: 'noindex' },
      { name: 'googlebot', content: 'noindex, nofollow' },
      { property: 'og:title', content: TITLE },
      { property: 'og:description', content: DESCRIPTION },
      { property: 'og:url', content: RESUME_URL },
      { property: 'twitter:title', content: TITLE },
      { property: 'twitter:description', content: DESCRIPTION },
      { property: 'twitter:url', content: RESUME_URL },
    ],
  }),
  component: ResumePage,
})

function ResumePage() {
  return (
    <div className="resume-page">
      <style>{RESUME_CSS}</style>
      <nav className="r-tools" aria-label="Résumé">
        <a href="/">Back to the map</a>
        <a href="/resume.pdf">Download PDF</a>
      </nav>

      <article className="r-sheet">
        <header className="r-head">
          <div>
            <h1>{profile.name}</h1>
            <p className="r-title">{profile.title}</p>
          </div>
          <dl className="r-contact">
            <dt>Based in</dt>
            <dd>Colombo, Sri Lanka</dd>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </dd>
            <dt>LinkedIn</dt>
            <dd>
              <a href={profile.linkedin}>{profile.linkedinHandle}</a>
            </dd>
            <dt>Portfolio</dt>
            <dd>
              <a href={profile.portfolio}>{profile.portfolioHandle}</a>
            </dd>
            <dt>GitHub</dt>
            <dd>
              <a href={profile.github}>{profile.githubHandle}</a>
            </dd>
          </dl>
        </header>

        <div className="r-body">
          <section className="r-main">
            <h2>Experience</h2>
            {experience.map((c) => (
              <div className="r-company" key={c.company}>
                <h3>
                  <span className="r-bar" style={{ background: c.color }} aria-hidden="true" />
                  {c.company}
                </h3>
                {c.roles.map((r) => (
                  <div className="r-role" key={r.id}>
                    <div className="r-role-head">
                      <h4>{r.title}</h4>
                      <span>{r.period}</span>
                    </div>
                    <ul>
                      {r.responsibilities.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                    {r.tech.length > 0 && <p className="r-tech">{r.tech.join(', ')}</p>}
                  </div>
                ))}
              </div>
            ))}
          </section>

          <aside className="r-side">
            <section>
              <h2>About</h2>
              <p>{profile.summary}</p>
            </section>

            <section>
              <h2>Skills</h2>
              {skillGroups.map((g) => (
                <div className="r-item" key={g.name}>
                  <b>{g.name}</b>
                  <span>{g.skills.join(', ')}</span>
                </div>
              ))}
            </section>

            <section>
              <h2>Certifications</h2>
              {certifications.map((c) => (
                <div className="r-item" key={c.name}>
                  <b>{c.name}</b>
                  <span>
                    {c.issuer}, {resumeYear(c.date)}
                    {c.expiry && `. Valid to ${resumeYear(c.expiry)}`}
                  </span>
                  {c.id && <span>{c.id}</span>}
                </div>
              ))}
            </section>

            <section>
              <h2>Education</h2>
              {schools.map((e) => (
                <div className="r-item" key={e.id}>
                  <b>{e.degree}</b>
                  <span>{e.institution}</span>
                  <span>{formatRange(e.start, e.end, 'resume')}</span>
                  {e.grade && <span>{e.grade}</span>}
                </div>
              ))}
            </section>
          </aside>
        </div>
      </article>
    </div>
  )
}

const RESUME_CSS = `
.resume-page {
  --r-ink: #000000;
  --r-muted: #5b6066;
  --r-rule: #e3e5e7;
  color: var(--r-ink);
  background: #ffffff;
  font-family: 'Overpass', system-ui, sans-serif;
  font-size: 14px;
  line-height: 1.45;
  padding: 28px 16px 64px;
}
.resume-page *, .resume-page *::before, .resume-page *::after { box-sizing: border-box; }
.resume-page a { color: inherit; text-underline-offset: 2px; }
.resume-page a:focus-visible { outline: 3px solid var(--r-ink); outline-offset: 2px; }

.r-tools, .r-sheet { max-width: 900px; margin: 0 auto; }
.r-tools { display: flex; justify-content: space-between; gap: 16px; font-weight: 600; font-size: 15px; margin-bottom: 28px; }

.r-head { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 24px; align-items: end; padding-bottom: 18px; border-bottom: 3px solid var(--r-ink); }
.r-head h1 { font-size: clamp(36px, 6vw, 56px); font-weight: 900; letter-spacing: -0.035em; line-height: 0.95; margin: 0; }
.r-title { font-size: 17px; font-weight: 600; margin: 8px 0 0; }
.r-contact { display: grid; grid-template-columns: auto auto; gap: 2px 10px; margin: 0; font-size: 13px; }
.r-contact dt { color: var(--r-muted); text-align: right; }
.r-contact dd { margin: 0; }
.r-contact a { text-decoration: none; }
.r-contact a:hover { text-decoration: underline; }

.r-body { display: grid; grid-template-columns: minmax(0, 1fr) 260px; gap: 36px; margin-top: 24px; }
.resume-page h2 { font-size: 18px; font-weight: 800; letter-spacing: -0.01em; margin: 0 0 12px; padding-bottom: 5px; border-bottom: 1px solid var(--r-ink); }
.r-side section + section { margin-top: 24px; }
.r-side p { margin: 0; }

.r-company + .r-company { margin-top: 18px; }
.r-company h3 { display: flex; align-items: center; gap: 10px; font-size: 16px; font-weight: 800; margin: 0 0 6px; }
.r-bar { display: inline-block; width: 24px; height: 3px; flex: none; }
.r-role { padding-left: 34px; break-inside: avoid; }
.r-role + .r-role { margin-top: 12px; }
.r-role-head { display: flex; justify-content: space-between; gap: 12px; align-items: baseline; }
.r-role-head h4 { font-size: 15px; font-weight: 600; margin: 0; }
.r-role-head span { font-size: 13px; color: var(--r-muted); white-space: nowrap; }
.r-role ul { margin: 4px 0 0; padding-left: 16px; list-style: '– '; }
.r-role li + li { margin-top: 2px; }
.r-tech { font-size: 12.5px; color: var(--r-muted); margin: 5px 0 0; }

.r-item { display: flex; flex-direction: column; break-inside: avoid; }
.r-item + .r-item { margin-top: 9px; }
.r-item b { font-weight: 600; }
.r-item span { font-size: 13px; color: var(--r-muted); }

@media (max-width: 720px) {
  .r-head, .r-body { grid-template-columns: 1fr; }
  .r-contact dt { text-align: left; }
  .r-role { padding-left: 0; }
}

@media print {
  @page { size: A4; margin: 12mm 13mm; }
  .resume-page { padding: 0; font-size: 10.5px; }
  .r-tools { display: none; }
  .r-sheet { max-width: none; }
  .r-head h1 { font-size: 34px; }
  .r-title { font-size: 13px; }
  .r-contact { font-size: 10px; }
  .r-body { grid-template-columns: minmax(0, 1fr) 190px; gap: 22px; margin-top: 16px; }
  .resume-page h2 { font-size: 13px; }
  .r-company h3 { font-size: 12px; }
  .r-role-head h4 { font-size: 11px; }
  .r-role-head span, .r-item span, .r-tech { font-size: 9.5px; }
  .r-role { padding-left: 34px; }
  .resume-page a { text-decoration: none; }
}
`
