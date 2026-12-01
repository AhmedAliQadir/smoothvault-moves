# Handoff: finish the post-launch checks in Claude Desktop (local session + Claude in Chrome)

The new site went live on 1 December 2026 (`gh-pages` commit `7ed447d`, built from `site/` on branch
`claude/smoothvaultremoves-deploy-4zzb4p`). Every automated test passed against the live domain. What's left
needs a real browser and the owner's sign-ins, so it has to run in a **local** Claude session where
Claude in Chrome is connected. A cloud session can't drive Chrome.

## Part 1: for you (set up the session)

1. **Get the code on your computer** (skip if you already have it):
   ```bash
   git clone https://github.com/AhmedAliQadir/smoothvault-moves.git
   cd smoothvault-moves
   git checkout claude/smoothvaultremoves-deploy-4zzb4p
   ```
   If you already have a clone: `git fetch origin && git checkout claude/smoothvaultremoves-deploy-4zzb4p && git pull`.
2. **Open Chrome** with the Claude extension installed and signed in to the same Claude account. Sign in, in
   that Chrome, to the Google account that should own Search Console, to GitHub, and to the Microsoft account for Bing.
3. **In Claude Desktop**, start a new **Code** session, choose to run it **locally (on this computer)**, not
   in the cloud, and select the `smoothvault-moves` folder.
4. Check that Claude in Chrome is enabled for the session (the browser/Chrome toggle in the session's tools).
5. Paste the whole of **Part 2** below as your first message.
6. Approve Chrome's site permission prompts when they appear (validator.schema.org, search.google.com,
   pagespeed.web.dev, github.com, bing.com).

## Part 2: paste this into the local session

```text
You are continuing work on the Smooth Vault Moves website (https://smoothvaultmoves.co.uk). The site is
live on GitHub Pages from the gh-pages branch; its source is site/ on the branch
claude/smoothvaultremoves-deploy-4zzb4p. Read docs/IMPLEMENTATION_PLAN.md (section "Deployment") and
docs/CLIENT_ACTION_REQUIRED.md first.

Use Claude in Chrome for every browser step. First call tabs_context_mcp, then work in new tabs and close
them when done. If Claude in Chrome isn't connected, stop and tell me.

Ground rules:
- Report results exactly as the tools show them. Don't claim something is verified unless you saw it.
- Ask me before changing ANY setting, adding a DNS record, submitting a form that creates or verifies an
  account, or pushing code. Reading pages and running tests doesn't need asking.
- Don't put passwords, tokens or API keys anywhere in the repo.
- Never push to gh-pages without my explicit "deploy" in this conversation.

Tasks, in order:

1. Structured data, Schema.org validator. Open https://validator.schema.org/, choose "Fetch URL", and test:
     https://smoothvaultmoves.co.uk/
     https://smoothvaultmoves.co.uk/services/home-removals/
     https://smoothvaultmoves.co.uk/services/
   For each: list the detected types (expect MovingCompany, WebSite, WebPage, FAQPage on the home page;
   WebPage, BreadcrumbList, Service, FAQPage, MovingCompany, WebSite on the service page) and every
   error and warning, word for word.

2. Google Rich Results Test. Open https://search.google.com/test/rich-results and test the same three
   URLs (smartphone crawler). Record the detected rich result items, errors and warnings. Notes:
   - FAQ rich results are limited by Google to government/health sites, so "FAQ" not being eligible is
     expected, not an error.
   - A missing "address" warning on MovingCompany/LocalBusiness is expected: it's a service-area
     business and no address has been confirmed for publishing. Don't invent one.
   - Anything else is a real issue.

3. If tasks 1–2 show real errors: fix them in scripts/site/schema.mjs (or scripts/site/data/*.mjs), run
   `npm ci`, `npm run site:build` and `npm run site:check`, show me the diff, then commit and push to
   claude/smoothvaultremoves-deploy-4zzb4p. Only after I say "deploy", run `scripts/site/publish.sh --push`
   and retest the affected URLs. Never add AggregateRating or Review markup.

4. GitHub Pages HTTPS. Open https://github.com/AhmedAliQadir/smoothvault-moves/settings/pages and report:
   source branch (should be gh-pages), custom domain (should be smoothvaultmoves.co.uk), DNS check
   status, and whether "Enforce HTTPS" is ticked. If it's not ticked, ask me before ticking it.

5. PageSpeed Insights. Open https://pagespeed.web.dev/ and test https://smoothvaultmoves.co.uk/ (Mobile and
   Desktop). Record the Performance, Accessibility, Best Practices and SEO scores, the LCP/CLS/INP values,
   and whether real-user (field) data exists. Add the results under "Before and after" in
   docs/IMPLEMENTATION_PLAN.md as a new "Live, PageSpeed Insights (date)" row.

6. Google Search Console. Open https://search.google.com/search-console.
   - If a property for smoothvaultmoves.co.uk already exists and is verified: submit the sitemap
     https://smoothvaultmoves.co.uk/sitemap.xml, then use URL Inspection on
     https://smoothvaultmoves.co.uk/services/ and click "Request indexing" (ask me first). Report the result.
   - If it doesn't exist or isn't verified: STOP. Tell me which Google account is signed in and what
     verification Google offers. A Domain property needs a DNS TXT record at the domain's DNS provider
     (the domain was bought through Squarespace). Give me the exact record to add; don't add it yourself
     unless I tell you to and I'm signed in to that provider.

7. Bing Webmaster Tools. Open https://www.bing.com/webmasters.
   - If Search Console is verified, offer to "Import from Google Search Console" (ask me first).
   - Otherwise tell me what's needed and stop.

8. Wrap up. Write a short report at the end of docs/IMPLEMENTATION_PLAN.md under a heading
   "Post-launch checks (date)" with what passed, what failed, what was changed, and what still needs me.
   Tick the deployment checklist items that are now done. Commit and push to
   claude/smoothvaultremoves-deploy-4zzb4p (not gh-pages). Then give me the same summary in chat, and list
   anything from docs/CLIENT_ACTION_REQUIRED.md that's still outstanding.
```

## What's already been verified (no need to redo)

* All 15 key URLs return 200 on the live domain; `/quote` and `/reviews` redirect correctly.
* The live home page and `svm.js` are byte-identical to `site/` on the branch.
* 62 automated browser checks passed against the live domain (phone, tablet and desktop layouts, no JS errors,
  quote form → WhatsApp, phone/WhatsApp links, review buttons hidden until configured, consent-gated analytics,
  Trustpilot widget lazy-loading, privacy notice wording).
* `npm run site:check` passes (headings, titles, canonicals, JSON-LD parses with no ratings, links, sitemap).

## If something goes wrong

* **Claude in Chrome tools don't appear:** make sure the session is *local*, not cloud, and that the extension
  is signed in to the same Claude account. Restart Chrome, then start a new local session.
* **The site needs rolling back:** in GitHub, revert the latest commit on the `gh-pages` branch, or run
  `git fetch origin gh-pages && git checkout -B gh-pages origin/gh-pages && git revert --no-edit HEAD && git push origin gh-pages`.
  The previous version is back within a few minutes.
