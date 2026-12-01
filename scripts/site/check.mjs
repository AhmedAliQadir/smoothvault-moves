#!/usr/bin/env node
/**
 * Static checks for the live site in site/. Exits non-zero on any failure.
 *  - one <h1> per page, no skipped heading levels after it
 *  - unique <title> and meta description on indexable pages; canonical matches the page's URL
 *  - JSON-LD parses, uses schema.org, and contains no AggregateRating/Review
 *  - every internal link and #fragment resolves; every <img> has alt, width and height
 *  - sitemap lists exactly the indexable pages; robots.txt points at it
 *  - no third-party font requests; nothing secret-looking in public config
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const SITE = path.join(ROOT, 'site')
const ORIGIN = 'https://smoothvaultmoves.co.uk'
const errors = []
const warn = []
const fail = (f, m) => errors.push(`${path.relative(SITE, f)}: ${m}`)

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]))
const htmlFiles = walk(SITE).filter((f) => f.endsWith('.html'))
const pages = new Map(htmlFiles.map((f) => [f, fs.readFileSync(f, 'utf8')]))
const strip = (s) => s.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '')
const isRedirect = (s) => /http-equiv="refresh"/.test(s)
const isNoindex = (s) => /<meta name="robots" content="noindex/.test(s)
const urlFor = (f) => {
  const r = path.relative(SITE, f).split(path.sep).join('/')
  return `${ORIGIN}/${r.replace(/index\.html$/, '')}`
}
const idsOf = (s) => new Set([...strip(s).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))

const titles = new Map()
const descs = new Map()
for (const [f, s] of pages) {
  if (isRedirect(s)) continue
  const body = strip(s)
  const hs = [...body.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1])
  if (hs.filter((h) => h === 1).length !== 1) fail(f, `expected one <h1>, found ${hs.filter((h) => h === 1).length}`)
  for (let i = 1; i < hs.length; i++) if (hs[i] > hs[i - 1] + 1) { fail(f, `heading jumps from h${hs[i - 1]} to h${hs[i]}`); break }

  const title = ((s.match(/<title>(.*?)<\/title>/) || [])[1] || '').replace(/&amp;/g, '&') || undefined
  const desc = (s.match(/<meta name="description" content="(.*?)">/) || [])[1]
  const canon = (s.match(/<link rel="canonical" href="(.*?)">/) || [])[1]
  if (!title) fail(f, 'missing <title>')
  if (!isNoindex(s)) {
    if (!desc) fail(f, 'missing meta description')
    if (title && titles.has(title)) fail(f, `duplicate title with ${titles.get(title)}`)
    if (desc && descs.has(desc)) fail(f, `duplicate description with ${descs.get(desc)}`)
    titles.set(title, path.relative(SITE, f))
    descs.set(desc, path.relative(SITE, f))
    if (canon !== urlFor(f)) fail(f, `canonical ${canon} != ${urlFor(f)}`)
    if (!/property="og:title"/.test(s) || !/property="og:image"/.test(s)) fail(f, 'missing Open Graph tags')
    if (title && title.length > 70) warn.push(`${path.relative(SITE, f)}: title is ${title.length} chars`)
    if (desc && (desc.length < 70 || desc.length > 165)) warn.push(`${path.relative(SITE, f)}: description is ${desc.length} chars`)
  }

  for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const j = JSON.parse(m[1])
      if (j['@context'] !== 'https://schema.org') fail(f, 'JSON-LD @context is not https://schema.org')
      if (/AggregateRating|"@type":"Review"/.test(m[1])) fail(f, 'JSON-LD contains rating/review markup')
    } catch (e) {
      fail(f, `JSON-LD does not parse: ${e.message}`)
    }
  }

  for (const m of body.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(m[0])) fail(f, `img without alt: ${m[0].slice(0, 80)}`)
    if (!/\swidth="/.test(m[0]) || !/\sheight="/.test(m[0])) fail(f, `img without width/height: ${m[0].slice(0, 80)}`)
  }
  if (/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(s)) fail(f, 'loads Google Fonts (self-host instead)')

  for (const m of body.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    let h = m[1].replace(/&amp;/g, '&')
    if (/^(https?:|tel:|mailto:|data:)/.test(h) || h === '#') continue
    const [pathPart, frag] = h.split('#')
    let target = f
    if (pathPart) {
      const clean = pathPart.split('?')[0]
      let p = clean.startsWith('/') ? path.join(SITE, clean) : path.resolve(path.dirname(f), clean)
      if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html')
      if (!fs.existsSync(p)) { fail(f, `broken link ${h}`); continue }
      target = p
    }
    if (frag && target.endsWith('.html') && !idsOf(pages.get(target) || fs.readFileSync(target, 'utf8')).has(frag)) fail(f, `missing #${frag} for link ${h}`)
  }
}

// sitemap
const sm = fs.readFileSync(path.join(SITE, 'sitemap.xml'), 'utf8')
const smUrls = new Set([...sm.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]))
const indexable = [...pages].filter(([f, s]) => f.endsWith('index.html') && !isNoindex(s) && !isRedirect(s)).map(([f]) => urlFor(f))
for (const u of indexable) if (!smUrls.has(u)) errors.push(`sitemap.xml: missing ${u}`)
for (const u of smUrls) if (!indexable.includes(u)) errors.push(`sitemap.xml: lists ${u}, which isn't an indexable page`)
for (const u of smUrls) if (!u.startsWith('https://')) errors.push(`sitemap.xml: non-HTTPS ${u}`)
const robots = fs.readFileSync(path.join(SITE, 'robots.txt'), 'utf8')
if (!robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) errors.push('robots.txt: no Sitemap line')
if (/^Disallow:\s*\/\s*$/m.test(robots)) errors.push('robots.txt: blocks the whole site')

// public config must not contain secrets
const cfg = fs.readFileSync(path.join(SITE, 'config.js'), 'utf8')
if (/(api[_-]?key|secret|password)\s*:\s*"[^"]+"/i.test(cfg)) errors.push('config.js: looks like it contains a secret')

for (const w of warn) console.log('warn ', w)
for (const e of errors) console.log('FAIL ', e)
console.log(`${pages.size} HTML files, ${smUrls.size} sitemap URLs: ${errors.length ? `${errors.length} failures` : 'all checks passed'}`)
process.exit(errors.length ? 1 : 0)
