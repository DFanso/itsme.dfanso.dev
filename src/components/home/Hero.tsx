import { profile } from '../../data/portfolio'
import { PROJECT_MAILTO } from './contact'

export function Hero() {
  return (
    <header className="title">
      <div>
        <h1>{profile.name}</h1>
        <p className="lede">{profile.lede}</p>
      </div>
      <div className="actions">
        <a className="btn primary" href="/resume.pdf">
          Download résumé
        </a>
        <a className="btn" href={PROJECT_MAILTO}>
          Start a project with us
        </a>
      </div>
    </header>
  )
}
