import { describe, expect, it } from 'vitest'
import { Route } from '../__root'

type Tag = Record<string, string>
const head = (Route.options.head as (ctx: unknown) => { meta: Tag[]; links: Tag[]; scripts: { children: string }[] })({
  matches: [{ pathname: '/' }],
})
const meta = (key: string) => head.meta.find((m) => m.name === key || m.property === key)?.content

describe('root head', () => {
  it('uses a PNG social image (social networks do not render SVG previews)', () => {
    expect(meta('og:image')).toBe('https://itsme.dfanso.dev/og-image.png')
    expect(meta('twitter:image')).toBe('https://itsme.dfanso.dev/og-image.png')
    expect(meta('og:image:alt')).toBeTruthy()
  })

  it('declares Twitter tags with name=, which is what X reads', () => {
    const twitter = head.meta.filter((m) => (m.name ?? m.property ?? '').startsWith('twitter:'))
    expect(twitter.length).toBeGreaterThan(0)
    expect(twitter.every((m) => m.name && !m.property)).toBe(true)
  })

  it('has valid structured data without a search box the site does not have', () => {
    const ld = head.scripts.map((s) => JSON.parse(s.children))
    const person = ld.find((j) => j['@type'] === 'Person')
    expect(person.worksFor.map((o: { name: string }) => o.name)).toEqual(['CD Extreme OPC', 'Empite', 'CodeXeed', 'KlexD', 'GameXeed'])
    expect(JSON.stringify(ld)).not.toContain('SearchAction')
  })

  it('links the stop favicon as SVG with PNG and touch-icon fallbacks', () => {
    const hrefs = head.links.filter((l) => l.rel === 'icon' || l.rel === 'apple-touch-icon').map((l) => l.href)
    expect(hrefs).toEqual(['/favicon.svg', '/favicon-32x32.png', '/favicon-16x16.png', '/apple-touch-icon.png'])
  })
})
