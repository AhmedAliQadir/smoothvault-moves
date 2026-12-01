# Implementation plan: reviews, SEO, local SEO and AI visibility

Status as of 1 December 2026. Baseline: [SEO_BASELINE.md](SEO_BASELINE.md). Client inputs:
[CLIENT_ACTION_REQUIRED.md](CLIENT_ACTION_REQUIRED.md). **Nothing has been deployed.**

## Architecture decision

The live site is the static `gh-pages` branch (GitHub Pages). The React site on `master` isn't live. Rebuilding
or switching stacks is out of scope, so:

* **`site/` on the development branch is now the source of the live site**, an exact copy of `gh-pages` as of
  13 October 2026 plus the changes below. Hand-written pages stay hand-written.
* **`scripts/site/`** generates the repetitive parts from data: service pages, location pages, shared CSS,
  JSON-LD, sitemap, robots.txt, llms.txt, redirect pages. One data file (`data/business.mjs`) holds the business
  facts, so name/phone/hours/coverage can't drift between pages.
* **`drafts/`** holds unapproved location pages and articles. It's never deployed.
* **Deploying** = `scripts/site/publish.sh` mirrors `site/` onto `gh-pages`. It only pushes with `--push`.
* No backend, database or admin dashboard: none exists, and nothing in scope needs one yet (see the review
  workflow in [TRUSTPILOT_INTEGRATION.md](TRUSTPILOT_INTEGRATION.md)).

## Phases

| # | Phase | Status | Files | Depends on |
| --- | --- | --- | --- | --- |
| 0 | Discovery, baseline | **Done** | `docs/SEO_BASELINE.md` | – |
| 1 | Trustpilot: buttons, TrustBox (config-driven, lazy, fallback), invitation workflow (AFS BCC) | **Built; awaiting IDs** | `site/svm.js`, `site/config.js`, `site/index.html`, `docs/TRUSTPILOT_INTEGRATION.md`, `.env.example` | Trustpilot profile claimed; widget IDs; workflow approval |
| 2 | Google reviews: one `googleReviewUrl` setting, buttons (home, `/review/`, footer), QR generator + tested `/review/` QR | **Built; awaiting link** | `site/index.html`, `site/review/`, `scripts/site/make-qr.mjs`, `site/brand/qr/` | Verified Google Business Profile + review link |
| 3 | Review management workflow | **Designed** (admin-triggered email + BCC + review log); no code needed | `docs/TRUSTPILOT_INTEGRATION.md` | Client approval of the email and process |
| 4 | Technical SEO: titles, descriptions, canonicals, OG tags, robots meta, heading order, sitemap automation, robots.txt, redirects that work on GitHub Pages, image optimisation (WebP, responsive sizes, correct dimensions, LCP preload), self-hosted fonts, colour contrast | **Done** | `site/index.html`, `scripts/site/build.mjs`, `site/img/`, `site/fonts/` | – |
| 5 | Structured data: `MovingCompany` with `@id`, `WebSite`, `WebPage`, `BreadcrumbList`, `Service`, `FAQPage` (visible FAQs only), no ratings | **Done** | `scripts/site/schema.mjs` | Address/`sameAs` once confirmed |
| 6 | Location pages | **Drafted, not published** | `scripts/site/data/locations.mjs`, `drafts/locations/` | City-by-city confirmation |
| 7 | Service pages (8 + hub) | **Done** (copy from existing claims only) | `scripts/site/data/services.mjs`, `site/services/` | Client read-through before deploy |
| 8 | Articles | **3 full drafts, 7 briefs** | `drafts/articles/` | Approval, fact-check, named author |
| 9 | GEO: crawler access audit, entity consistency, llms.txt, monitoring | **Done** | `docs/AI_VISIBILITY_MONITORING.md`, `site/robots.txt`, `site/llms.txt` | Training opt-out decision (optional) |
| 10 | Google Business Profile / Bing Places checklists | **Done** | `docs/LOCAL_SEO_STRATEGY.md` | Client does the setup |
| 11 | GA4 + conversion events with consent banner; privacy notice updated | **Built; off until ID set** | `site/svm.js`, `site/privacy/`, `docs/MONTHLY_SEO_REPORT_TEMPLATE.md` | GA4 property + decision to use cookies |
| 12 | QA | **Done** (see below) | `scripts/site/check.mjs` | – |
| 13 | Documentation | **Done** | `docs/*.md` | – |

### What changed on existing pages

* **Home:** new title and description (shorter, descriptive); `og:locale`, image size/alt; `max-image-preview`;
  Google Fonts replaced by self-hosted Barlow (no third-party request; the privacy notice was missing it);
  hero served as responsive WebP with preload; card images WebP with `srcset`; correct `width`/`height`;
  nav, cards and footer link to the new service pages; footer headings fixed (`h4` → `h2`) and email added;
  reviews band rebuilt (Google + Trustpilot buttons, TrustBox slot); `[hidden]` CSS fix; quote form pre-selects a
  service from `?service=`, and fires `quote_form_submission` (only with consent, no personal data);
  contrast fixes (orange "Get a quote" links, reviews eyebrow, WhatsApp button now `#137A41`).
  Copy and layout are otherwise unchanged.
* **Privacy notice:** hosting provider corrected (GitHub, not Cloudflare); fonts and Trustpilot widget
  explained; a "Cookies and website analytics" section that switches to GA4 wording only when GA4 is on.
* **`/quote` and `/reviews`** short links now work on GitHub Pages (they were 404).
* **`svm.js`:** consent banner, GA4 loader, one delegated click tracker, TrustBox loader, `data-cfg-hide`.

Things **not** changed, deliberately: the "teams in seven cities" / "7 city teams" claims (client must confirm or
we change them, see client actions), terms of business, the React source on `master`.

## Before and after

Lighthouse 12, local server, same machine, simulated throttling. Lab data only; field data comes from Search
Console once it's set up. (Google Fonts were unreachable from the test machine, which flatters the "before" run.)

| Page | Run | Performance | Accessibility | Best practices | SEO | LCP | Page weight |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home | Before, phone | 78 | 94 | 100 | 100 | 4.9 s | 923 KiB |
| Home | After, phone | **96** | 96→100* | 100 | 100 | **2.6 s** | **605 KiB** |
| Home | Before, desktop | 96 | 94 | 100 | 100 | 1.3 s | 1,588 KiB |
| Home | After, desktop | **100** | 96→100* | 100 | 100 | **0.6 s** | **653 KiB** |
| Home removals (new) | After, phone / desktop | 95 / 100 | 100 / 96→100* | 100 | 100 | 2.6 s / 0.6 s | 294 KiB |

\* The remaining accessibility failures were colour contrast, fixed after the run (new ratios 5.4, 5.3, 5.4:1).

## QA performed

| Check | Result |
| --- | --- |
| `npm run site:check`: one H1, heading order, unique titles/descriptions, canonicals, OG tags, JSON-LD parses with no ratings, every internal link and `#fragment`, image alt/dimensions, sitemap = indexable pages, robots, no Google Fonts, no secrets in `config.js` | Pass (16 HTML files, 12 sitemap URLs) |
| Browser (Playwright/Chromium): 11 URLs × phone 390px, tablet 820px, desktop 1366px: loads, no JS errors, no horizontal scroll | Pass (33/33) |
| Quote form: validation, WhatsApp message, service pre-select | Pass |
| Phone and WhatsApp links (single correct number everywhere), mobile menu | Pass |
| Default config: Google button hidden, TrustBox hidden, no banner, no third-party requests | Pass (found and fixed a bug: `.btn` overrode `hidden`) |
| Configured (test values): Google/Trustpilot buttons, TrustBox lazy-loads official script with fallback, consent banner, GA4 only after Accept, events fire once each, no personal data in events, choice remembered, Reject never loads GA4, cookie settings reopens, privacy wording switches, `/review/` buttons | Pass |
| QR codes decode at 2000px and 400px | Pass |
| `/quote/` → `/#quote`, `/reviews/` → `/review/` | Pass |
| Schema.org Validator / Rich Results Test | **Not run**: those sites aren't reachable from this environment. Run after deploy (checklist below). |
| Real TrustBox / real GA4 data | Not possible without the client's IDs |

## Deployment

**Not done. Needs explicit approval.** Checklist:

1. [ ] Client has read the 8 service pages (`site/services/`) and is happy with every claim.
2. [ ] Client has answered the "seven city teams" question (or approved new wording).
3. [ ] Fill `site/config.js` with whatever is available (company details are a legal requirement).
4. [ ] `npm ci && npm run site:build && npm run site:check` passes.
5. [ ] `scripts/site/publish.sh` (prepares the commit on a local `gh-pages` worktree and shows the diff).
6. [ ] With approval: `scripts/site/publish.sh --push`.
7. [ ] In GitHub → Settings → Pages: custom domain still `smoothvaultmoves.co.uk`, **Enforce HTTPS** ticked.
8. [x] After 5 minutes, check on a phone: home, a service page, `/review/`, `/quote`, call and WhatsApp buttons, quote form.
9. [x] Schema.org validator on `/`, `/services/`, `/services/home-removals/`: 0 errors, 0 warnings. [ ] Rich Results Test: still to do in a signed-in browser (Google refused the unsigned automated run).
10. [x] Lighthouse 12 (the PageSpeed Insights engine) on the live site; the PSI website/API itself was over its free daily quota.
11. [ ] Search Console: submit `https://smoothvaultmoves.co.uk/sitemap.xml`; request indexing for `/services/`.
12. [ ] Bing Webmaster Tools: import from Search Console.

**Rollback:** `git -C .gh-pages-worktree revert HEAD && git -C .gh-pages-worktree push origin gh-pages`
(or revert the deploy commit on `gh-pages` in GitHub).

## Later (not started)

* Publish location pages city by city as they're confirmed.
* Turn approved articles into `/guides/` pages (add a template to `build.mjs`, add to the sitemap, link from services).
* Consider moving DNS to Cloudflare (free) in front of GitHub Pages: real security headers (`_headers` is
  ignored by GitHub Pages), server-side redirects, and cookieless analytics.
* Bring the React source on `master` in line or retire it, and correct `master`'s README, which still describes
  a Cloudflare Pages deploy that never happened.

## Post-launch checks (1 December 2026)

Run from the cloud session against the live site after deploying `gh-pages` commit `7ed447d`.

| Check | Result |
| --- | --- |
| Live URLs (15 key pages/assets) | All 200; `/quote` and `/reviews` redirect correctly; live files identical to `site/` |
| Browser tests on the live domain (62 checks, phone/tablet/desktop) | All passed |
| Schema.org validator: `/` | 0 errors, 0 warnings. Types: MovingCompany, WebSite, WebPage, FAQPage, OfferCatalog/Offer/Service, OpeningHoursSpecification, ContactPoint, City, Country |
| Schema.org validator: `/services/` | 0 errors, 0 warnings. Adds BreadcrumbList |
| Schema.org validator: `/services/home-removals/` | 0 errors, 0 warnings. Service, BreadcrumbList, FAQPage, MovingCompany, WebPage, WebSite |
| Google Rich Results Test | **Not completed**: Google answered "Something went wrong. Log in and try again" to the automated browser. Run it in a signed-in Chrome (docs/CLAUDE_DESKTOP_HANDOFF.md) |
| PageSpeed Insights website/API | Not run: Google's free (keyless) daily quota was exhausted |
| Lighthouse 12 on the live site (same engine as PSI) | `/` phone 100/100/100/100 (LCP 1.4 s, CLS 0); `/` desktop 100/100/100/100 (LCP 0.4 s); `/services/home-removals/` phone 100/100/100/100 (LCP 1.1 s); desktop 100/100/100/100. Order: performance/accessibility/best practices/SEO. Lab data; no field data yet |
| GitHub Pages "Enforce HTTPS" | Not verifiable from this session (API path blocked). HTTPS works and www redirects to the apex; check the tick box in repo Settings → Pages |
| Search Console, Bing Webmaster Tools | Not started: need the owner's Google/Microsoft sign-in (handoff doc, tasks 6–7) |
