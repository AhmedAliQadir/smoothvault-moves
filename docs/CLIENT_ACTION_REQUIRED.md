# Client actions required

Everything below needs the business owner. Work that didn't depend on these is already done (see
[IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md)). **Never send passwords or API secrets by email or chat**;
where access is needed, add the developer as a user/manager on the platform instead.

## Needed before deployment

| # | What | Why | How to give it |
| --- | --- | --- | --- |
| 1 | **Approval to deploy** | Nothing goes live without it | Reply "approved to deploy" after reviewing |
| 2 | Read the 8 new service pages | They're new public pages; every claim must be true | Preview locally or ask for screenshots |
| 3 | **"Teams in seven cities" / "7 city teams"**: is there a crew based in each of London, Birmingham, Manchester, Sheffield, Nottingham, Glasgow and Edinburgh? | Claims on the site must be true; also decides how location pages are written | Yes/no per city. If not, we change the wording to "covering" |
| 4 | **Company number, where registered, registered office**, and the exact Companies House name | UK law requires these on a limited company's website; still blank | Put in `site/config.js` or send them |
| 5 | Confirm `hello@smoothvaultmoves.co.uk` receives email | It's now in the home page footer and schema | Send a test email to it |

## Reviews

| # | What | Why | How |
| --- | --- | --- | --- |
| 6 | Google Business Profile: create/verify; give the developer **Manager** access | Needed for the review link, and the biggest local SEO factor | business.google.com → Business Profile settings → People and access |
| 7 | **Google review link** (`https://g.page/r/…/review`) | Switches on all Google review buttons; generates the Google QR | GBP → Ask for reviews → copy link |
| 8 | Trustpilot: claim the business at business.trustpilot.com; add the developer as a user | Needed for the widget, review link and invitations | Trustpilot Business → Settings → Users |
| 9 | **Trustpilot review link** and **TrustBox embed code** (template ID, business unit ID, token if any) | Switches on the widget and the Trustpilot buttons. These IDs are public, fine to send | Trustpilot Business → Integrations / Get reviews |
| 10 | Trustpilot plan in use, and its invitation limit | Decides whether AFS BCC is enough or the API is worth it | Trustpilot Business → Subscription |
| 11 | **Approve the review request workflow** and the email/WhatsApp wording | Customer communications must be approved; every customer must be asked, no incentives | See TRUSTPILOT_INTEGRATION.md |
| 12 | Booking/CRM software in use, if any | An automated integration is only worth building against real software | Name of the system |

## Search, analytics, local listings

| # | What | Why | How |
| --- | --- | --- | --- |
| 13 | Google Search Console: verify the domain (DNS TXT record at the DNS provider) and add the developer as a user | Index coverage, queries, sitemap submission | search.google.com/search-console |
| 14 | Where is DNS managed? (Squarespace, from the original purchase?) | Needed for Search Console verification, email records, and any future move to Cloudflare | Tell us the provider |
| 15 | **Decide on Google Analytics 4.** If yes: create a GA4 property, add the developer, send the Measurement ID (`G-…`) | GA4 uses cookies, so visitors are asked for consent; the privacy notice switches automatically | analytics.google.com |
| 16 | Bing Places: create (or import from Google) | Bing and Microsoft Copilot | bingplaces.com |
| 17 | Official social profiles (Facebook, Instagram, LinkedIn…) | Added to the schema's `sameAs` so search engines link them to the website | List of URLs |
| 18 | AI training opt-out: yes or no? | Currently all crawlers are allowed. Search visibility is unaffected either way | See AI_VISIBILITY_MONITORING.md |

## Locations and content

| # | What | Why |
| --- | --- | --- |
| 19 | For each city you want a page for: towns/areas actually covered, and whether a crew is based there | Location pages stay drafts until then |
| 20 | Fact-check the local notes in each draft (marked [FACT-CHECK]) | Parking, LEZ, tenement and Scottish date-of-entry notes |
| 21 | Approve the 3 article drafts; name the person who reviews them (author/reviewer) | Articles are published only with approval and a named reviewer |
| 22 | Business address you're willing to publish (if any) | Only then can an address or map pin go in the schema; until then it's a service-area business |
| 23 | Do you hold a waste carrier registration? | Needed to offer house clearance legally in England (and equivalents in Scotland/Wales). The site makes no claim about it either way |
| 24 | Booking terms: confirm deposit size, when the balance is due, cancellations inside 7 days; have a solicitor check `/terms/` | Outstanding from the October launch |
| 25 | Real photos of vans, crew and storage | Stock images are fine to launch with; real photos help Google Business Profile and trust |
