# Trustpilot integration

## What exists now

| Piece | State | Where |
| --- | --- | --- |
| "Review us on Trustpilot" button (home page reviews band) | Live already; links to `uk.trustpilot.com/evaluate/smoothvaultmoves.co.uk`. Switches to the business's own review link when `trustpilotUrl` is set in `config.js`. | `site/index.html` |
| `/review/` page Trustpilot button | Appears when `trustpilotUrl` is set. | `site/review/index.html` |
| TrustBox widget | **Built, switched off until configured.** Shown on the home page reviews band when `trustpilotWidget.templateId` and `businessunitId` are set. | `site/svm.js` (`trustbox()`), `site/config.js` |
| Automatic review invitations | **Not built in code, on purpose** (no job system or backend exists). Workflow below uses Trustpilot's own Automatic Feedback Service (BCC). | This document |
| Click tracking | `review_trustpilot_click` event (GA4, only with consent). | `site/svm.js` |

## TrustBox widget

**How it works**

* The home page carries an empty `[data-trustbox]` container with a plain link to the Trustpilot profile as its
  fallback. It stays hidden until the IDs are configured, so nothing broken is ever shown.
* When configured, `svm.js` builds the official TrustBox markup (`div.trustpilot-widget` with
  `data-template-id`, `data-businessunit-id`, `data-locale="en-GB"`, height, theme and optional token) and loads
  Trustpilot's official bootstrap script, `https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js`,
  **only when the reviews band is about to scroll into view** (IntersectionObserver, 400px margin). The first
  screen never waits for it, so it doesn't affect LCP.
* The widget sits inside the page flow (not fixed), so it can't cover the phone call/WhatsApp bar.
* If the script is blocked or fails, the fallback link "See our reviews on Trustpilot" stays visible.
* No review content, star rating or score is ever written by us: all of it comes from Trustpilot.
* No `AggregateRating` schema is added. Ratings shown through a third-party widget don't qualify for Google's
  review rich results for the business itself, and marking them up risks a manual action.

**To switch it on (client or developer, 5 minutes)**

1. Claim the business at [business.trustpilot.com](https://business.trustpilot.com/) with the
   `@smoothvaultmoves.co.uk` email (launch playbook, Step 4).
2. In Trustpilot Business: **Integrations → TrustBoxes** (wording may vary). Pick a widget available on the
   plan (the free plan includes at least one, for example the Review Collector). Copy its embed code.
3. From the embed code, copy `data-template-id`, `data-businessunit-id`, `data-style-height` and, if present,
   `data-token` into `trustpilotWidget` in `site/config.js`.
4. Copy the review link (Get reviews → share link) into `trustpilotUrl`.
5. Redeploy (see [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md#deployment)), then check the home page on a
   phone.

These IDs are public by design (they appear in every embed); they are not secrets.

**Privacy:** the widget loads from Trustpilot's servers, which see the visitor's IP address. The privacy notice
now says so. **Before switching it on, check Trustpilot's current documentation on whether the chosen TrustBox
sets cookies.** If it does, it must be loaded only after consent (move the `trustbox()` call behind the same
consent check GA4 uses in `svm.js`).

## Automatic review invitations

### Options compared

| Option | What it needs | Fits this business? |
| --- | --- | --- |
| **Automatic Feedback Service (AFS), BCC** | A unique Trustpilot BCC address. The business BCCs it on the job-completion email; Trustpilot sends the verified invitation. | **Recommended.** No code, no API key, no customer database on our side. Available on Trustpilot's free plan (with a monthly invitation limit: check the current limit in the account). |
| Trustpilot Invitations API | A plan with API access, API key and secret, a server to keep them on, and a job system to trigger from. | Not yet: there's no backend or job system, and the site is static hosting. |
| CRM/booking-software integration (e.g. a removals CRM with a Trustpilot connector) | The client's software and a supported connector. | Revisit if the business adopts booking software. |
| Uploading a CSV of customers in Trustpilot Business | Manual upload. | Fallback if BCC doesn't suit. |

### Recommended workflow (administrator-triggered)

```
Booking ──> Job completed ──> Office confirms completion (same day)
                                        │
                                        ▼
               "Thanks for moving with us" email from hello@ (template below)
               ── BCC: <Trustpilot AFS address>  ──> Trustpilot sends a verified invitation
               ── body: link to smoothvaultmoves.co.uk/review/ (Google + Trustpilot)
                                        │
                                        ▼
                          Log the job in the review log (sheet)
```

Why this shape:

* **A person confirms completion.** The website has no way to know a job is finished, so nothing pretends to
  detect it.
* **Duplicates:** the review log (a simple sheet with job reference, completion date, invitation sent date, and
  reminder sent date) is checked before sending. Trustpilot also applies its own rules on repeat invitations to
  the same address.
* **Failures/retries:** if the email bounces, fix the address and resend once; don't resend to the Trustpilot BCC
  for the same job twice.
* **Data minimisation:** Trustpilot receives only name, email and a reference (as the privacy notice already
  states). The log holds job reference, dates and status, not the customer's email; it can be matched to
  the booking system when needed. Delete log rows after 12 months.
* **Opt-out:** if a customer asks not to be contacted, record it on the booking and don't send. The privacy
  notice already offers this.

**Trustpilot's rules (summary, check the current guidelines):** invite every customer, not just happy ones; no
incentives; invite only genuine customers after they've experienced the service; don't ask for a particular
rating or wording.

### Job-completion email (template for the client to approve)

```text
Subject: Thanks for moving with Smooth Vault Moves

Hi [first name],

Thank you for choosing Smooth Vault Moves for your move on [date]. We hope you're settling in well.

If you have a minute, we'd really value an honest review. It helps other families choose a mover:
https://smoothvaultmoves.co.uk/review/

If anything wasn't right, just reply to this email and we'll sort it.

Thanks,
Smooth Vault Moves
07824 101373 · smoothvaultmoves.co.uk
```

(BCC the Trustpilot AFS address on this email. Trustpilot sends its own invitation separately.)

### Configuration

No secrets are needed for anything in this document. `.env.example` lists the variables a future
**server-side** Invitations API integration would need, commented out. They must never go into `site/config.js`
or any file under `site/`.

## Testing done

* Default config: TrustBox container hidden; no request to Trustpilot; Trustpilot button links to the evaluate URL.
* With test IDs: widget markup built with the right attributes; bootstrap script requested only after
  scrolling near the reviews band; fallback link visible while the (blocked) script fails; button uses the
  configured link; `review_trustpilot_click` fires once per click.
* Not tested: a real TrustBox render (needs the client's real business unit ID).
