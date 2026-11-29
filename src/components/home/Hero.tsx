import photo from '../../assets/profile.webp'
import { profile } from '../../data/portfolio'
import { PROJECT_MAILTO } from './contact'

export function Hero() {
  return (
    <header className="title">
      {/* Framed like the map's interchange stops: you are here. */}
      <img className="you" src={photo} alt="Leo Felcianas working at a laptop" width={460} height={460} />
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
