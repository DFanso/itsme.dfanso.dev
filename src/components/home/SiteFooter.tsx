import { profile } from '../../data/portfolio'

export function SiteFooter() {
  return (
    <footer className="end">
      <a className="mail" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <nav aria-label="Elsewhere">
        <a href={profile.github}>GitHub</a>
        <a href={profile.linkedin}>LinkedIn</a>
        <a href="/resume">Résumé</a>
      </nav>
      <small>Colombo, Sri Lanka.</small>
    </footer>
  )
}
