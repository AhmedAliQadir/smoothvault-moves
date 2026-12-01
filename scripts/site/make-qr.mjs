#!/usr/bin/env node
/**
 * Branded, print-ready review QR codes (SVG + 2000px PNG), decoded back and checked before saving.
 *
 *   npm run site:qr                          -> review page QR (https://smoothvaultmoves.co.uk/review/)
 *   npm run site:qr -- --google "<url>"      -> also a Google-review QR from the verified GBP review link
 *
 * Output: site/brand/qr/ (downloadable from the website) — the file name says what each code opens.
 * The /review/ QR is the one to print: it never needs reprinting if review links change.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import QRCode from 'qrcode'
import sharp from 'sharp'
import jsQR from 'jsqr'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const OUT = path.join(ROOT, 'site/brand/qr')
const NAVY = '#0A1C2E'
const ORANGE = '#F26B21'

const args = process.argv.slice(2)
const targets = [{ name: 'review-qr', url: 'https://smoothvaultmoves.co.uk/review/', label: 'Scan to leave a review' }]
const gi = args.indexOf('--google')
if (gi !== -1) {
  const url = args[gi + 1]
  if (!/^https:\/\/(g\.page\/r\/|search\.google\.com\/local\/writereview|www\.google\.com\/|maps\.app\.goo\.gl\/)/.test(url || ''))
    throw new Error('Pass the review link copied from Google Business Profile -> "Ask for reviews" (https://g.page/r/...).')
  targets.push({ name: 'google-review-qr', url, label: 'Scan to review us on Google' })
}

const markSrc = fs.readFileSync(path.join(ROOT, 'site/brand/mark.svg'), 'utf8')
const markViewBox = markSrc.match(/viewBox="([^"]+)"/)[1]
const markInner = markSrc.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<title>.*?<\/title>/, '')

fs.mkdirSync(OUT, { recursive: true })
for (const t of targets) {
  const qr = QRCode.create(t.url, { errorCorrectionLevel: 'H' })
  const n = qr.modules.size
  const quiet = 4
  const cell = 20
  const qrPx = (n + quiet * 2) * cell
  const labelH = 230
  const W = qrPx
  const H = qrPx + labelH
  let rects = ''
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++)
      if (qr.modules.get(x, y)) rects += `M${(x + quiet) * cell} ${(y + quiet) * cell}h${cell}v${cell}h-${cell}z`
  // Centre badge: white pad + brand mark, about 18% of the code (well inside level-H error correction).
  const badge = Math.round(n * cell * 0.18)
  const bx = (W - badge) / 2
  const by = (qrPx - badge) / 2
  const pad = cell
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<title>${t.label}: ${t.url}</title>
<rect width="${W}" height="${H}" fill="#FFFFFF"/>
<path d="${rects}" fill="${NAVY}"/>
<rect x="${bx - pad}" y="${by - pad}" width="${badge + pad * 2}" height="${badge + pad * 2}" rx="${pad}" fill="#FFFFFF"/>
<svg x="${bx}" y="${by}" width="${badge}" height="${badge}" viewBox="${markViewBox}">${markInner}</svg>
<rect x="${quiet * cell}" y="${qrPx - cell}" width="${n * cell}" height="8" fill="${ORANGE}"/>
<text x="${W / 2}" y="${qrPx + 78}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="64" fill="${NAVY}">${t.label}</text>
<text x="${W / 2}" y="${qrPx + 160}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="400" font-size="48" fill="${NAVY}">Smooth Vault Moves</text>
</svg>
`
  const png = await sharp(Buffer.from(svg)).resize({ width: 2000 }).png().toBuffer()

  // Test: decode the rendered PNG (full size and a small phone-camera-sized copy) and compare.
  for (const width of [2000, 400]) {
    const { data, info } = await sharp(png).resize({ width }).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
    const got = jsQR(new Uint8ClampedArray(data), info.width, info.height)
    if (!got || got.data !== t.url) throw new Error(`${t.name}: decoded "${got && got.data}" at ${width}px, expected ${t.url}`)
  }
  fs.writeFileSync(path.join(OUT, `${t.name}.svg`), svg)
  fs.writeFileSync(path.join(OUT, `${t.name}.png`), png)
  console.log(`${t.name}: ${t.url} -> site/brand/qr/${t.name}.{svg,png} (decoded OK at 2000px and 400px)`)
}
