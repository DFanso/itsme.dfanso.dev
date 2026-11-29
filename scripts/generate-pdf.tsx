/**
 * generate-pdf.tsx
 * Generates public/resume.pdf using @react-pdf/renderer (no browser needed).
 * Usage: yarn generate:cv
 *
 * Same identity as the site: Overpass, black on white, thick black rules,
 * each company marked by its map-line colour. Content comes from
 * src/data/portfolio.ts via src/lib/resume.ts, shared with /resume.
 */

import React from 'react'
import { Document, Font, Link, Page, StyleSheet, Text, View, renderToFile } from '@react-pdf/renderer'

import { certifications, education, profile, skillGroups } from '../src/data/portfolio.js'
import { formatRange } from '../src/lib/dates.js'
import { resumeExperience, resumeYear } from '../src/lib/resume.js'

// ── Font ──────────────────────────────────────────────────────────────────────
// Resolved like OUTPUT below (no @types/node in this repo, so no createRequire).
const localPath = (rel: string) => new URL(rel, import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')
const overpass = (weight: number) => localPath(`../node_modules/@fontsource/overpass/files/overpass-latin-${weight}-normal.woff`)
Font.register({
  family: 'Overpass',
  fonts: [
    { src: overpass(400), fontWeight: 400 },
    { src: overpass(600), fontWeight: 600 },
    { src: overpass(800), fontWeight: 800 },
    { src: overpass(900), fontWeight: 900 },
  ],
})
// Keep words whole; react-pdf hyphenates aggressively by default.
Font.registerHyphenationCallback((word) => [word])

// ── Tokens ────────────────────────────────────────────────────────────────────
const INK = '#000000'
const MUTED = '#5b6066'

// Unitless lineHeight multiplies the element's OWN fontSize (react-pdf
// defaults it to 18, not the inherited size), so text styles set both.
const s = StyleSheet.create({
  page: { fontFamily: 'Overpass', fontSize: 8.5, color: INK, padding: '34 36 30' },

  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', paddingBottom: 12, borderBottom: `2.5 solid ${INK}` },
  name: { fontSize: 30, fontWeight: 900, letterSpacing: -0.9, lineHeight: 1 },
  title: { fontSize: 11, fontWeight: 600, marginTop: 6 },
  contact: { alignItems: 'flex-end' },
  contactRow: { flexDirection: 'row', marginTop: 2 },
  contactLabel: { fontSize: 7.5, color: MUTED, marginRight: 5 },
  contactValue: { fontSize: 8, color: INK, textDecoration: 'none' },

  body: { flexDirection: 'row', marginTop: 16 },
  main: { flex: 1, paddingRight: 22 },
  side: { width: 170 },

  // Spacing goes between items, never after the last one: a trailing margin
  // that crosses the page edge makes react-pdf emit a blank extra page.
  section: { marginBottom: 14 },
  last: { marginBottom: 0 },
  sectionTitle: { fontSize: 11, fontWeight: 800, letterSpacing: -0.2, paddingBottom: 4, marginBottom: 8, borderBottom: `1 solid ${INK}` },

  company: { marginBottom: 10 },
  companyHead: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  companyBar: { width: 24, height: 3, marginRight: 7 },
  companyName: { fontSize: 10.5, fontWeight: 800 },

  role: { marginBottom: 7, paddingLeft: 31 },
  roleHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 2 },
  roleTitle: { fontSize: 9.5, fontWeight: 600, flex: 1, paddingRight: 8 },
  rolePeriod: { fontSize: 8, color: MUTED },
  bullet: { flexDirection: 'row', marginBottom: 1.5 },
  bulletMark: { width: 8, fontSize: 8.5, lineHeight: 1.45 },
  bulletText: { flex: 1, fontSize: 8.5, lineHeight: 1.45 },
  tech: { fontSize: 7.5, color: MUTED, marginTop: 3, lineHeight: 1.4 },

  summary: { fontSize: 8.5, lineHeight: 1.5 },
  item: { marginBottom: 7 },
  itemName: { fontSize: 8.5, fontWeight: 600, lineHeight: 1.3 },
  itemMeta: { fontSize: 8, color: MUTED, marginTop: 1, lineHeight: 1.35 },
  skillName: { fontSize: 8, fontWeight: 600 },
  skillLine: { fontSize: 8, color: MUTED, lineHeight: 1.4, marginBottom: 5 },
})

// ── Pieces ────────────────────────────────────────────────────────────────────
const Section = ({ title, last, children }: { title: string; last?: boolean; children: React.ReactNode }) => (
  <View style={last ? [s.section, s.last] : s.section}>
    <Text style={s.sectionTitle} minPresenceAhead={40}>
      {title}
    </Text>
    {children}
  </View>
)

const Contact = ({ label, value, href }: { label: string; value: string; href?: string }) => (
  <View style={s.contactRow}>
    <Text style={s.contactLabel}>{label}</Text>
    {href ? (
      <Link src={href} style={s.contactValue}>
        {value}
      </Link>
    ) : (
      <Text style={s.contactValue}>{value}</Text>
    )}
  </View>
)

// ── Document ──────────────────────────────────────────────────────────────────
const experience = resumeExperience()

const ResumePDF = () => (
  <Document title={`${profile.name}, résumé`} author={profile.name} subject={profile.title}>
    <Page size="A4" style={s.page}>
      <View style={s.header}>
        <View>
          <Text style={s.name}>{profile.name}</Text>
          <Text style={s.title}>{profile.title}</Text>
        </View>
        <View style={s.contact}>
          <Contact label="Based in" value="Colombo, Sri Lanka" />
          <Contact label="Email" value={profile.email} href={`mailto:${profile.email}`} />
          <Contact label="LinkedIn" value={profile.linkedinHandle} href={profile.linkedin} />
          <Contact label="Portfolio" value={profile.portfolioHandle} href={profile.portfolio} />
          <Contact label="GitHub" value={profile.githubHandle} href={profile.github} />
        </View>
      </View>

      <View style={s.body}>
        <View style={s.main}>
          <Section title="Experience" last>
            {experience.map((c, i) => (
              <View key={c.company} style={i === experience.length - 1 ? [s.company, s.last] : s.company}>
                <View style={s.companyHead} minPresenceAhead={60}>
                  <View style={[s.companyBar, { backgroundColor: c.color }]} />
                  <Text style={s.companyName}>{c.company}</Text>
                </View>
                {c.roles.map((r) => (
                  <View key={r.id} style={s.role} wrap={false}>
                    <View style={s.roleHead}>
                      <Text style={s.roleTitle}>{r.title}</Text>
                      <Text style={s.rolePeriod}>{r.period}</Text>
                    </View>
                    {r.responsibilities.map((line) => (
                      <View key={line} style={s.bullet}>
                        <Text style={s.bulletMark}>–</Text>
                        <Text style={s.bulletText}>{line}</Text>
                      </View>
                    ))}
                    {r.tech.length > 0 && <Text style={s.tech}>{r.tech.join(', ')}</Text>}
                  </View>
                ))}
              </View>
            ))}
          </Section>
        </View>

        <View style={s.side}>
          <Section title="About">
            <Text style={s.summary}>{profile.summary}</Text>
          </Section>

          <Section title="Skills">
            {skillGroups.map((g) => (
              <View key={g.name} wrap={false}>
                <Text style={s.skillName}>{g.name}</Text>
                <Text style={s.skillLine}>{g.skills.join(', ')}</Text>
              </View>
            ))}
          </Section>

          <Section title="Certifications">
            {certifications.map((c) => (
              <View key={c.name} style={s.item} wrap={false}>
                <Text style={s.itemName}>{c.name}</Text>
                <Text style={s.itemMeta}>
                  {c.issuer}, {resumeYear(c.date)}
                  {c.expiry ? `. Valid to ${resumeYear(c.expiry)}` : ''}
                </Text>
                {c.id ? <Text style={s.itemMeta}>{c.id}</Text> : null}
              </View>
            ))}
          </Section>

          <Section title="Education" last>
            {[...education].reverse().map((e) => (
              <View key={e.id} style={s.item} wrap={false}>
                <Text style={s.itemName}>{e.degree}</Text>
                <Text style={s.itemMeta}>{e.institution}</Text>
                <Text style={s.itemMeta}>{formatRange(e.start, e.end, 'resume')}</Text>
                {e.grade ? <Text style={s.itemMeta}>{e.grade}</Text> : null}
              </View>
            ))}
          </Section>
        </View>
      </View>
    </Page>
  </Document>
)

// ── Generate ──────────────────────────────────────────────────────────────────
const OUTPUT = localPath('../public/resume.pdf')

console.log('Generating resume.pdf...')
renderToFile(<ResumePDF />, OUTPUT)
  .then(() => console.log(`Done -> ${OUTPUT}`))
  .catch((err: Error) => {
    console.error('Error:', err.message)
    process.exit(1)
  })
