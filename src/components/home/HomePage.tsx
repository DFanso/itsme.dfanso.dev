import { NetworkMap } from '../map/NetworkMap'
import { Built } from './Built'
import { Companies } from './Companies'
import { Credentials } from './Credentials'
import { Hero } from './Hero'
import { SiteFooter } from './SiteFooter'

export function HomePage() {
  return (
    <div className="sheet">
      <Hero />
      <NetworkMap />
      <Built />
      <Companies />
      <Credentials />
      <SiteFooter />
    </div>
  )
}
