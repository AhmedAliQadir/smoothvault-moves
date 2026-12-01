# SEO baseline: smoothvaultmoves.co.uk

Audit date: 1 December 2026. Everything below was checked against the repository and the live site
(fetched from this session); anything not verifiable is marked so. This is the "before" picture for the
work in [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md).

## 1. What is actually live

| Item | Finding | How verified |
| --- | --- | --- |
| Hosting | **GitHub Pages**, from the `gh-pages` branch of `AhmedAliQadir/smoothvault-moves` (`server: GitHub.com`, served through Fastly). Custom domain via `CNAME`. | Response headers; `git show origin/gh-pages:CNAME` |
| What's served | Byte-for-byte the `gh-pages` branch. The home page is a hand-written single HTML file ("traditional local-trades layout", 12 October 2026). `privacy/`, `terms/`, `review/`, `404.html` and `assets/` are built output from the React source on `master`. | `diff` of live `/` against `gh-pages:index.html` |
| The React + Three.js site on `master` | **Not deployed.** `master`'s README describes Cloudflare Pages, but that setup was never used. | `gh-pages/README.md`; live headers |
| Framework (live) | Static HTML, CSS and vanilla JS. No backend, no database, no CMS, no build step for the home page. | Repo inspection |
| Framework (`master`) | React 19 + TypeScript + Vite 8, Three.js hero, pre-rendered home page. | `package.json` |
| Forms | Two quote forms on the home page. They validate, then build a WhatsApp message (`wa.me/447824101373`). Optional Web3Forms email copy if `web3formsKey` is set (it isn't). | Code reading + browser test |
| Analytics | None. `cfAnalyticsToken` (Cloudflare Web Analytics) exists in `config.js` but is empty, and Cloudflare isn't in front of the site. | `config.js` |
| Third-party requests | Google Fonts (Barlow) on every home page view: sends visitors' IP addresses to Google, not mentioned in the privacy notice. | Home page `<head>` |

## 2. URLs

Live and returning 200: `/`, `/privacy/`, `/terms/`, `/review/` (noindex), `/404.html` (noindex), `/index.html`
(duplicate of `/`, canonicalised to `/`).

| URL | Result | Problem |
| --- | --- | --- |
| `/quote` | **404** | `_redirects` says 302 to `/#quote`, but GitHub Pages ignores `_redirects` (a Cloudflare/Netlify file) |
| `/reviews` | **404** | Same: should go to `/review/` |
| `/services/…`, `/locations/…`, `/about/`, `/contact/` | 404 | Don't exist. No service or location pages at all; every service is a card on the home page |
| `http://smoothvaultmoves.co.uk/` | Not verified | Plain HTTP couldn't be tested from this environment. GitHub Pages redirects to HTTPS when "Enforce HTTPS" is on: check in the repo's Pages settings |
| `https://www.smoothvaultmoves.co.uk/` | 301 to `https://smoothvaultmoves.co.uk/` | Correct |
| `/privacy` (no slash) | 301 to `/privacy/` | Correct |

**Indexed URLs:** not verifiable from here. There's no Search Console access, and a `site:` search isn't a
reliable count. Search Console isn't set up (see [CLIENT_ACTION_REQUIRED.md](CLIENT_ACTION_REQUIRED.md)).

**Broken internal links:** none, checked by script across all live HTML (every `href`/`src` and `#fragment`).
The only broken journeys are the two short links above.

## 3. On-page SEO

| Page | Title | Description | Canonical | H1 | Notes |
| --- | --- | --- | --- | --- | --- |
| `/` | "Smooth Vault Moves \| Removals, Man and Van & Storage" | 174 chars (truncated in results) | ✓ | 1 | No `og:locale`/image size; footer headings were `h4` straight after `h2` (skipped level) |
| `/privacy/` | ✓ unique | ✓ | ✓ | 1 | Says "Cloudflare hosts our website" (it's GitHub) and doesn't mention Google Fonts |
| `/terms/` | ✓ unique | ✓ | ✓ | 1 | |
| `/review/` | ✓ | ✓ | ✓ | 1 | `noindex`: correct for a utility page |

* Content is in the HTML (no JavaScript needed to read it): good for search engines and AI crawlers.
* Images: alt text is descriptive and accurate. But all are JPEG only, the hero (the LCP image, 310 KB at
  1920px) has no responsive sizes, and declared `width`/`height` (800×600) don't match the files (1040×776).
* No internal links to individual services (only `#anchors`), so there is no page that can rank for
  "man and van", "house clearance" or similar.

## 4. Technical files

| File | Finding |
| --- | --- |
| `robots.txt` | `User-agent: * / Allow: /` + sitemap. Nothing blocked, including Googlebot, Bingbot, OAI-SearchBot and GPTBot. |
| `sitemap.xml` | 3 URLs (`/`, `/privacy/`, `/terms/`), hand-maintained, valid. |
| `_headers` | Security headers (HSTS, nosniff, frame options…) are **not served**: GitHub Pages ignores this file. |
| `_redirects` | Not applied (see above). |
| `site.webmanifest`, icons | Present and valid. |

## 5. Structured data

The home page has one `MovingCompany` JSON-LD block: name, legal name, logo, phone, hours, `areaServed`
(3 nations + 7 cities), 8 services as `makesOffer`. It parses. Missing: `@id`, `WebSite`, `WebPage`,
`email`, `contactPoint`, and FAQ markup for the visible FAQ. No address (correct: none is published).
No fabricated ratings (good).

## 6. Reviews

| Item | State |
| --- | --- |
| Trustpilot | Home page button links to `uk.trustpilot.com/evaluate/smoothvaultmoves.co.uk`. Whether the business has claimed its Trustpilot profile is **unknown**. No TrustBox widget, no business unit ID, no invitation setup. |
| Google | No Google Business Profile link or review link anywhere (`googleReviewUrl` empty). Whether a profile exists or is verified is **unknown**. |
| `/review/` | Built to show Google and Trustpilot buttons once their links are added; until then shows a WhatsApp fallback. |
| Review QR | `docs/brand/review-qr.png` decodes to `https://smoothvaultmoves.co.uk/review/` (tested). |
| On-site reviews | None shown (correct: none should be invented). |

## 7. Location coverage

The site names seven cities (London, Birmingham, Manchester, Sheffield, Nottingham, Glasgow, Edinburgh) and
claims "teams in seven cities" / "7 city teams". The October launch playbook flagged that this claim must be
true and that the client hadn't confirmed it. **Still unconfirmed.** No location pages exist.

## 8. Performance (lab)

Lighthouse 12 on a local copy of the live files: see the "Before/after" table in
[IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md#before-and-after). Field data (Core Web Vitals from real users)
isn't available until Search Console is set up.

## 9. Other risks found

* The `master` branch's README, `docs/launch-playbook.md` Step 1 and `docs/status-and-next-steps.md` describe
  a Cloudflare Pages deployment that doesn't exist. Anyone following them would deploy the old React design.
* Company number and registered office are still blank, so the legal disclosure a UK limited company's website
  must carry is missing.
* The privacy notice's hosting statement is wrong (says Cloudflare).
* `hello@smoothvaultmoves.co.uk` is published on the static pages; whether the mailbox exists is unverified.
* House clearance is offered: in England a business carrying waste needs to be a registered waste carrier
  **[client to confirm registration]**. The site makes no claim about it.

## 10. Outstanding dependencies

All listed with owners in [CLIENT_ACTION_REQUIRED.md](CLIENT_ACTION_REQUIRED.md): Trustpilot access and IDs,
Google Business Profile and review link, Search Console, GA4 decision, confirmed service areas, company details,
approval of the review invitation workflow, approval to deploy.
