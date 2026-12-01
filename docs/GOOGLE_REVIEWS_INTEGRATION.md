# Google reviews integration

## What's built

| Piece | Behaviour | Where |
| --- | --- | --- |
| One setting | `googleReviewUrl` in `site/config.js`. Every Google review button reads it; nothing else needs editing. | `site/config.js` |
| "Leave us a Google Review" button, home page reviews band | Hidden until `googleReviewUrl` is set. Then opens the official link in a new tab with `rel="noopener noreferrer"`. | `site/index.html` |
| `/review/` page | Shows "Review us on Google" next to Trustpilot when set; hides the WhatsApp fallback. | `site/review/index.html` |
| Footer | "Leave a review" link to `/review/` on every page. | home page + generated pages |
| QR codes | `site/brand/qr/review-qr.{svg,png}` → `https://smoothvaultmoves.co.uk/review/`. A Google-only QR is generated with one command once the real link exists (below). | `scripts/site/make-qr.mjs` |
| Click tracking | `review_google_click` (GA4, only with consent). | `site/svm.js` |

## Getting the official review link (client)

1. Sign in to the Google Business Profile for Smooth Vault Moves (it must be verified).
2. Choose **Ask for reviews** (or "Get more reviews"), then copy the link. It looks like `https://g.page/r/…/review`.
3. Paste it into `googleReviewUrl` in `site/config.js` and redeploy.

Don't build the link from a guessed Place ID or a Maps search URL: only use the one Google gives you.

## QR codes

Two codes, both branded, error-correction level H, tested by decoding the rendered PNG at full size and at
400px (roughly what a phone camera sees):

| File | Opens | Use |
| --- | --- | --- |
| `site/brand/qr/review-qr.svg` / `.png` | `https://smoothvaultmoves.co.uk/review/` | **Print this one** (review card, van, invoices). It offers Google and Trustpilot, and never needs reprinting if links change. Downloadable at `https://smoothvaultmoves.co.uk/brand/qr/review-qr.png` after deployment. |
| `site/brand/qr/google-review-qr.svg` / `.png` | The Google review link | Created once the link exists: `npm run site:qr -- --google "https://g.page/r/…/review"`. The script refuses anything that isn't a Google review link and fails if the code doesn't decode back to the exact URL. |

Use the SVG for print. Keep at least 2 cm square on paper, with the white margin around it.
Before printing, scan the printed proof with two different phones.

## Review requests: what's allowed

Google's policy (https://support.google.com/business/answer/3474122) and the UK's fake-review rules (Digital
Markets, Competition and Consumers Act 2024, in force since April 2025) both apply. The workflow in
[TRUSTPILOT_INTEGRATION.md](TRUSTPILOT_INTEGRATION.md#recommended-workflow-administrator-triggered) sends one
link (`/review/`) that offers Google and Trustpilot equally, to **every** customer after **every** job.

Never:

* offer discounts, gifts, prize draws or anything else for a review,
* ask only customers expected to be happy, or steer unhappy customers away from Google,
* ask a customer to change or remove a review,
* suggest wording or a star rating,
* post reviews for customers, or have staff, friends or family write them,
* set staff review targets or ask for reviews naming a staff member.

The existing `/review/` page already says "We ask every customer for a review, whatever their experience, and we
never offer rewards for reviews."

## Showing Google reviews on the website

**Decision: link to the Google profile; don't embed or copy reviews yet.**

| Option | Verdict |
| --- | --- |
| Copy reviews onto the site by hand | No: selective copying breaches the playbook's own guidance and risks misleading visitors; it also goes stale. |
| Scrape Google Maps | Not allowed (Google's terms). Not done. |
| Google Places API (Place Details returns up to 5 reviews) | Possible later: needs a Google Cloud project, billing, an API key restricted to a server, a backend to call it (the site is static), and Google's attribution and caching rules. Not justified for a new profile with few reviews. |
| Approved third-party review platform with legitimate access | Possible later; costs money and adds a script. |
| Link to the profile (and Trustpilot's TrustBox for on-site rating) | **Chosen.** Zero cost, compliant, no keys. |

Once the profile is verified, also add its public URL to `business.sameAs` in `scripts/site/data/business.mjs`
(so the JSON-LD links the website and the profile) and rebuild.

## Testing done

* Unset: Google buttons hidden (a CSS bug that would have shown a dead "#" button was found and fixed).
* Set to a test URL: home page and `/review/` buttons appear, use the exact URL, open in a new tab with
  `noopener noreferrer`; `review_google_click` fires once.
* QR: `/review/` QR decodes correctly; the Google QR path was tested with a dummy `g.page` URL (file deleted
  afterwards) and rejects non-Google URLs.
