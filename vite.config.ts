/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

// Under Vitest, the tanstackStart/nitro plugins start a full Nitro dev
// instance that never gets torn down within Vitest's close timeout
// (harmless, but adds a ~10s hang + a stray teardown error to every test
// run). They're not needed to run unit tests, so skip them when VITEST is set.
const isVitest = !!process.env.VITEST

// The month the site was built, as 'YYYY-MM'. The network map starts from it
// and switches to the visitor's real month after hydration (see useToday).
const now = new Date()
const BUILD_MONTH = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`

export default defineConfig({
  define: {
    __BUILD_MONTH__: JSON.stringify(BUILD_MONTH),
  },
  plugins: [
    tailwindcss(),
    !isVitest &&
      tanstackStart({
        prerender: {
          enabled: true,
          crawlLinks: true,
          failOnError: true,
          // Crawling follows every <a href>, including the hero's
          // `/resume.pdf` download. The prerenderer writes responses back
          // as text, which corrupts the binary PDF (already copied from
          // public/ untouched), so only crawl real pages.
          filter: ({ path }) => !/\.[a-z0-9]+$/i.test(path),
        },
        // Both pages are listed explicitly (crawlLinks would find /resume
        // from the footer anyway) so the generated sitemap is predictable.
        // /resume is `noindex` (see its head()), so it stays out of the
        // sitemap: listing a noindex URL sends search engines mixed signals.
        pages: [
          { path: '/' },
          { path: '/resume', sitemap: { exclude: true } },
          // The crawler also discovers the hero's PDF link; keep it out of the
          // sitemap for the same reason, and don't try to prerender it.
          { path: '/resume.pdf', prerender: { enabled: false }, sitemap: { exclude: true } },
        ],
        // Written at build time with that day's lastmod; replaces the old
        // hand-maintained public/sitemap.xml.
        sitemap: { enabled: true, host: 'https://itsme.dfanso.dev' },
      }),
    viteReact(),
    !isVitest && nitro(),
  ],
  test: {
    environment: 'node',
    include: ['src/**/__tests__/**/*.test.{ts,tsx}'],
    passWithNoTests: true,
  },
})
