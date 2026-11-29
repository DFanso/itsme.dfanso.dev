import type { ReactNode } from 'react'
import { Outlet, createRootRoute, HeadContent, Scripts } from '@tanstack/react-router'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import '@fontsource/overpass/400.css'
import '@fontsource/overpass/600.css'
import '@fontsource/overpass/800.css'
import '@fontsource/overpass/900.css'
import appCss from '../styles/app.css?url'
import profileImage from '../assets/profile.webp'
import { NotFound } from '../components/NotFound'

// Ported from src-astro/layouts/Layout.astro:27-148. Layout.astro computed
// canonical/OG URLs from `Astro.url` per-page.
//
// The canonical `<link>` below is derived from the current match's
// `pathname` (root's own head() runs on every route, and TanStack Router's
// `<link>` de-duplication only drops *exact* duplicate tags, not
// same-`rel` ones — see headContentUtils.js's `appendUniqueUserTags`, which
// is keyed on `JSON.stringify(tag)` for links but on `name`/`property` for
// `meta`). A child route re-declaring `rel: 'canonical'` with a different
// href (e.g. Task 13's `/resume`) would therefore render two conflicting
// canonical tags instead of overriding this one, so canonical/og:url/
// twitter:url are computed per-path here instead of hardcoded to the site
// root — child routes only need to override the `meta`-based tags (title,
// description, og/twitter title+description), which dedupe cleanly by
// `name`/`property` (first match wins, and matches are walked leaf-first).
const SITE_URL = 'https://itsme.dfanso.dev/'
const TITLE = 'Leo Felcianas | Co-founder & Solution Architect'
const DESCRIPTION =
  'Solution architect and co-founder in Colombo. I design, build and run cloud platforms. Senior Software Engineer at CD Extreme OPC, DevOps Engineer at Empite, co-founder of CodeXeed, KlexD and GameXeed.'
// 1200×630 PNG: LinkedIn, X, Facebook and WhatsApp don't render SVG previews.
const OG_IMAGE_URL = 'https://itsme.dfanso.dev/og-image.png'
const OG_IMAGE_ALT = 'Leo Felcianas: a transit-style map of his career, one coloured line per company.'
const PROFILE_IMAGE_URL = new URL(profileImage, SITE_URL).toString()

export const Route = createRootRoute({
  head: ({ matches }) => {
    const pathname = matches.at(-1)?.pathname ?? '/'
    const canonicalUrl = new URL(pathname, SITE_URL).toString()

    return {
      meta: [
        { charSet: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },

        // Google Site Verification
        { name: 'google-site-verification', content: 'google34f30110b42c1453' },

        // Primary Meta Tags
        { title: TITLE },
        { name: 'title', content: TITLE },
        { name: 'description', content: DESCRIPTION },
        { name: 'author', content: 'Leo Felcianas' },
        {
          name: 'keywords',
          content:
            'Solution Architect, DevOps Engineer, Software Engineer, Cloud Architecture, AWS, Azure, Kubernetes, Docker, NestJS, TypeScript, CodeXeed, KlexD, GameXeed',
        },
        { name: 'msapplication-TileColor', content: '#ffffff' },
        { name: 'theme-color', content: '#ffffff' },
        { name: 'robots', content: 'index, follow' },
        { name: 'googlebot', content: 'index, follow' },
        { name: 'revisit-after', content: '7 days' },
        { name: 'rating', content: 'general' },

        // Web App Manifest
        { name: 'mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'default' },
        { name: 'apple-mobile-web-app-title', content: 'Leo Felcianas' },

        // Open Graph / Facebook
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: canonicalUrl },
        { property: 'og:title', content: TITLE },
        { property: 'og:description', content: DESCRIPTION },
        { property: 'og:image', content: OG_IMAGE_URL },
        { property: 'og:image:type', content: 'image/png' },
        { property: 'og:image:alt', content: OG_IMAGE_ALT },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:locale', content: 'en_US' },
        { property: 'og:site_name', content: 'Leo Felcianas' },

        // Twitter / X reads `name=`, not `property=`
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:url', content: canonicalUrl },
        { name: 'twitter:title', content: TITLE },
        { name: 'twitter:description', content: DESCRIPTION },
        { name: 'twitter:image', content: OG_IMAGE_URL },
        { name: 'twitter:image:alt', content: OG_IMAGE_ALT },

        { name: 'view-transition', content: 'same-origin' },
      ],
      links: [
        { rel: 'stylesheet', href: appCss },

        { rel: 'canonical', href: canonicalUrl },

        // Favicons: an interchange stop on a red line (the map's own symbol).
        // SVG for modern browsers; PNG/ICO fallbacks and the touch icon for the rest.
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },

        // Web App Manifest
        { rel: 'manifest', href: '/manifest.json' },
      ],
      scripts: [
        // Structured Data / JSON-LD — Person schema (Layout.astro:89-108)
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Leo Felcianas',
            jobTitle: 'Co-founder & Solution Architect',
            description: DESCRIPTION,
            url: SITE_URL,
            image: PROFILE_IMAGE_URL,
            email: 'mailto:leogavin123@outlook.com',
            sameAs: ['https://github.com/DFanso', 'https://www.linkedin.com/in/leogavin/'],
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Colombo',
              addressCountry: 'LK',
            },
            worksFor: [
              { '@type': 'Organization', name: 'CD Extreme OPC' },
              { '@type': 'Organization', name: 'Empite' },
              { '@type': 'Organization', name: 'CodeXeed', url: 'https://codexeed.com' },
              { '@type': 'Organization', name: 'KlexD', url: 'https://klexd.com' },
              { '@type': 'Organization', name: 'GameXeed', url: 'https://gamexeed.com' },
            ],
            subjectOf: {
              '@type': 'DigitalDocument',
              name: 'Résumé (PDF)',
              url: `${SITE_URL}resume.pdf`,
              encodingFormat: 'application/pdf',
            },
            alumniOf: {
              '@type': 'CollegeOrUniversity',
              name: 'University of Plymouth',
              sameAs: 'https://www.plymouth.ac.uk/',
            },
            knowsAbout: [
              'Solution Architecture',
              'DevOps',
              'Cloud Architecture',
              'AWS',
              'Azure',
              'Backend Development',
              'Kubernetes',
              'Docker',
              'NestJS',
              'TypeScript',
            ],
          }),
        },
        // Structured Data / JSON-LD — WebSite schema (Layout.astro:135-147)
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Leo Felcianas',
            url: SITE_URL,
          }),
        },
      ],
    }
  },
  notFoundComponent: () => <NotFound />,
  component: RootComponent,
})

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  )
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen">
        <main>{children}</main>

        <Analytics />
        <SpeedInsights />
        <Scripts />
      </body>
    </html>
  )
}
