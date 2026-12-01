# AI search visibility: setup and monthly monitoring

No method guarantees an AI assistant will mention or recommend a business. What we can control: crawlers can
reach the site, the business is described clearly and consistently, the content answers real questions, and
other trustworthy sites (Google, Bing, Trustpilot, directories) say the same things.

## 1. Crawler access (checked 1 December 2026)

| Crawler | Used for | robots.txt | Hosting/CDN | Status |
| --- | --- | --- | --- | --- |
| Googlebot | Google Search, AI Overviews, AI Mode | Allowed | GitHub Pages: no bot blocking | ✓ |
| Google-Extended | Gemini training/grounding opt-out token (not a crawler) | Not mentioned = not opted out | n/a | Business decision |
| Bingbot | Bing, Microsoft Copilot; also used by others | Allowed | ✓ | ✓ |
| OAI-SearchBot | ChatGPT search results | Allowed | ✓ | ✓ |
| ChatGPT-User | Fetches pages when a ChatGPT user asks | Allowed | ✓ | ✓ |
| GPTBot | OpenAI model **training** | Allowed | ✓ | Business decision |
| PerplexityBot | Perplexity search | Allowed | ✓ | ✓ |
| ClaudeBot / Claude-SearchBot | Anthropic training / search | Allowed | ✓ | Business decision |
| CCBot | Common Crawl (used to train many models) | Allowed | ✓ | Business decision |

`robots.txt` is `User-agent: * / Allow: /` with the sitemap, and that's unchanged. **Search access and training
access are separate decisions.** Blocking GPTBot does not remove the site from ChatGPT search (that's
OAI-SearchBot), and blocking Google-Extended does not affect Google Search. If the client wants to opt out of AI
**training** while staying visible in AI **search**, add, with their explicit approval:

```
User-agent: GPTBot
Disallow: /

User-agent: Google-Extended
Disallow: /

User-agent: CCBot
Disallow: /
```

Reference: https://developers.openai.com/api/docs/bots

If the site later moves behind Cloudflare, check **Security → Bots** settings: Cloudflare can block "AI bots",
including search crawlers like OAI-SearchBot, by default on new zones.

## 2. What was done for AI visibility

* **Server-rendered content.** Every page's text is in the HTML; nothing important needs JavaScript.
* **Consistent business identity.** One `MovingCompany` entity with a stable `@id`
  (`https://smoothvaultmoves.co.uk/#business`) on every page, with name, phone, email, hours, service area
  and services, all matching the visible text. Single source: `scripts/site/data/business.mjs`.
* **One page per service**, each answering direct questions ("Can you move a piano?", "Can you move me at
  short notice?") in plain sentences, with FAQPage markup that mirrors the visible FAQs.
* **`/llms.txt`**: a plain-text summary of the business and its pages, generated from the same data. It's an
  informal convention that some tools read; it does no harm and isn't relied on.
* **Location page drafts** include direct-answer FAQs ("Do Smooth Vault Moves do house removals in
  Birmingham?"), to be published only once the answers are confirmed true.

The biggest remaining levers are off-site and need the client: a verified Google Business Profile, Bing Places,
a claimed Trustpilot profile with genuine reviews, and consistent directory listings (see
[LOCAL_SEO_STRATEGY.md](LOCAL_SEO_STRATEGY.md)). AI assistants lean heavily on those sources for local businesses.

## 3. Monthly test

Run on the same day each month (e.g. the first Monday), logged out or in a private window where possible,
location set to the UK. Use the same wording every time.

**Queries**

1. Best removal companies in Birmingham
2. Reliable house removals in London
3. UK long-distance removal companies
4. Office removals in Manchester
5. Removal companies offering packing and storage
6. Man and van in Glasgow
7. Who are Smooth Vault Moves? *(brand check: is the information correct?)*
8. Does Smooth Vault Moves cover Edinburgh? *(accuracy check)*

Only add city queries for cities the client has confirmed.

**Platforms:** ChatGPT (search on), Google AI Overviews / AI Mode, Gemini, Perplexity, Microsoft Copilot.

**Log (one row per platform × query)**

| Date | Platform | Query | Company mentioned? (Y/N) | Website cited/linked? (Y/N) | Position in answer (1st, 2nd… / –) | Information correct? (Y/N, what's wrong) | Competitors mentioned | Sources the AI cited | Screenshot file |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | | | |

**How to read it**

* Answers vary between runs, users and days. One appearance or one absence means little; look at the trend
  over three or more months.
* "Information correct?" matters most early on. If an assistant gets facts wrong (wrong phone number, says
  there's an office in a city), find which source it cited and fix that source.
* Note which **sources** competitors' mentions come from (directories, comparison sites, review sites). Those
  are the places to get listed legitimately.
* Never describe this as a ranking. Report it as "mentioned in X of Y answers this month".
