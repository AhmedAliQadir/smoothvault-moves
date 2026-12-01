# Local SEO strategy

## Principle

Rank for genuine searches in places the business genuinely serves, with pages that are useful on their own.
No thin postcode pages, no doorway pages, no fake branches, no addresses we don't have.

## Site structure (after this work)

```
/                               home: brand, all services, coverage, quote form
/services/                      hub
/services/home-removals/        ┐
/services/office-removals/      │
/services/packing-service/      │  one page per service the business already offers
/services/secure-storage/       │  (copy built only from claims already on the site
/services/man-and-van/          │   and in the approved launch playbook)
/services/long-distance-removals/│
/services/house-clearance/      │
/services/specialist-items/     ┘
/locations/<city>/              DRAFTS ONLY until each city is confirmed (drafts/locations/)
/guides/<topic>/                DRAFTS ONLY until approved (drafts/articles/)
```

There were no existing service or location URLs, so no rankings or backlinks are at risk and no redirects are
needed. Home page `#anchors` (e.g. `/#svc-home`) still work.

**Internal links:** home nav, service cards and footer → service pages; service pages → 3 related services
each, the quote form (with the service pre-selected) and, once published, location pages; location pages → all
service pages. Articles, when published, link to the 1–3 most relevant services.

## Service pages: keyword intent

| Page | Primary intent | Secondary |
| --- | --- | --- |
| Home removals | house removals, removal company | home removals + city |
| Office removals | office removals, office relocation | business removals |
| Packing service | packing service for moving | professional packers |
| Secure storage | storage between moves | removals and storage |
| Man and van | man and van | small removals, single item delivery |
| Long-distance removals | long distance removals | removals England to Scotland |
| House clearance | house clearance | probate/house clearance (only if the client confirms the scope) |
| Specialist items | piano removals | antique furniture removals |

Each page: unique title and description, one H1, who it's for, what's included, the 4-step process, FAQs (with
matching FAQPage markup), coverage, related services, quote CTA, `Service` + `BreadcrumbList` JSON-LD.

## Location pages: the gate

The site says "teams in seven cities". Before any `/locations/<city>/` page goes live, the client confirms per city:

| City | Serves it? | Crew based there? | Towns/areas actually covered | Local notes fact-checked | Publish |
| --- | --- | --- | --- | --- | --- |
| London | ? | ? | ? | ? | ☐ |
| Birmingham | ? | ? | ? | ? | ☐ |
| Manchester | ? | ? | ? | ? | ☐ |
| Sheffield | ? | ? | ? | ? | ☐ |
| Nottingham | ? | ? | ? | ? | ☐ |
| Glasgow | ? | ? | ? | ? | ☐ |
| Edinburgh | ? | ? | ? | ? | ☐ |

Then in `scripts/site/data/locations.mjs`: fill `areas`, remove `[FACT-CHECK]` once checked, set
`published: true`, run `npm run site:build`. The page moves from `drafts/` into `site/`, joins the sitemap, and
the city names on service pages become links to it.

**If a city has no crew based there**, the page must still read as a service area ("we cover…"), and the
home page's "teams in seven cities" / "7 city teams" claims must be changed to match. Claims on the site have
to be true (Consumer Protection from Unfair Trading rules now in the DMCC Act 2024) and Google only allows a
Business Profile per location where there's a staffed base.

Drafts are previewable: open `drafts/locations/<city>/index.html` through the local server
(`npm run site:serve` serves `site/` only, so copy a draft in temporarily, or open it directly).

## Google Business Profile (checklist)

- [ ] One profile, name exactly "Smooth Vault Moves" (no keywords or towns in the name).
- [ ] Primary category: Moving company. Add "Storage facility" only if customers' goods are stored at a site the business controls (it says "our own secure on-site storage").
- [ ] Service-area business: hide the address; add service areas (towns/regions, up to Google's limit).
- [ ] Phone 07824 101373, website `https://smoothvaultmoves.co.uk/`, real opening hours (add weekends if moves happen then: the site says Mon–Fri).
- [ ] Services: the 8 services with the one-line descriptions (playbook Step 3).
- [ ] Description: the approved 646-character text (playbook Step 3).
- [ ] Logo `docs/brand/profile-photo-1024.png`; cover `og-image.png`; then real photos of vans, crew and storage.
- [ ] Verify (video verification is common: show vehicle, equipment, proof of business).
- [ ] Copy the review link into `googleReviewUrl`; add the public profile URL to `business.sameAs`.
- [ ] Reply to every review within two working days.
- [ ] A second profile only for a city with a staffed base, its own phone line, and real staff. Never for service areas.

Official help: https://support.google.com/business/

## Bing Places (checklist)

- [ ] Sign in at https://www.bingplaces.com/ with a business Microsoft account.
- [ ] Easiest: **import from Google Business Profile** once that's verified (keeps details identical).
- [ ] Otherwise add manually with the same name, phone, website, hours, categories and service areas as Google; hide the address if the option is offered for service-area businesses.
- [ ] Verify (phone, email or postcard, depending on what Bing offers).
- [ ] Also: add and verify the site in **Bing Webmaster Tools** (can import from Search Console) and submit the sitemap. This also feeds Microsoft Copilot.

## Name, phone, website consistency (citations)

Use exactly the same details everywhere:

```
Smooth Vault Moves
07824 101373
https://smoothvaultmoves.co.uk/
hello@smoothvaultmoves.co.uk
```

Legitimate places to list the business (free listings first; never buy links or reviews):

| Directory | Why |
| --- | --- |
| Google Business Profile, Bing Places, Apple Business Connect | Maps and assistants (Apple Maps/Siri) |
| Trustpilot | Reviews; Trustpilot pages rank for brand searches |
| Yell, Thomson Local, Scoot, FreeIndex | Long-standing UK directories |
| Checkatrade, TrustATrader, MyBuilder | Trade directories that check businesses (vetting, some paid) |
| Comparemymove, ReallyMoving, Movecheck | Removal-specific comparison sites (lead fees, check terms) |
| British Association of Removers (BAR) | Industry association: membership has requirements; only list membership if achieved |
| Facebook page, Instagram, LinkedIn company page | Social profiles to add to `sameAs` |
| Local chambers of commerce, estate agents, letting agents, storage partners | Genuine local partnerships and referrals |

Record each listing (URL, login owner, date) in a sheet so details can be updated in one pass if anything changes.
