# Steady Growth Marketing — website

Static marketing site. No build step, no dependencies, no framework.

**Hosted on GitHub Pages.** Every push to the default branch publishes automatically via
`.github/workflows/deploy.yml` — there is no dashboard to visit and no deploy button to press.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The homepage, targeting "Google Ads agency" |
| `guides/index.html` | Guides and resources hub — where new long-form content gets listed |
| `growth-marketing-consultant/index.html` | Targets "growth marketing consultant" |
| `ecommerce-ppc-agency/index.html` | Targets "e-commerce PPC agency", "Google Shopping agency" |
| `google-ads-for-aba-therapy/index.html` | Targets "Google Ads for ABA therapy" — the narrowest and most winnable |
| `bcba-rbt-recruiting-ads/index.html` | Targets "BCBA jobs"/"RBT recruiting" advertising — the hiring side of the ABA angle |
| `amazon-ads-management/index.html` | Targets "Amazon Ads management" — ACoS vs TACoS, the three ad types, the rank flywheel |
| `rv-boat-vehicle-storage-marketing/index.html` | Targets "RV storage marketing" — inverse seasonality, length bands, a thinner auction |
| `google-ads-for-law-firms/index.html` | Targets "Google Ads for law firms" — the cost reality, practice-area fundability, signed cases |
| `google-ad-grant-suspended/index.html` | Targets "Google Ad Grant suspended" — causes, why not to appeal first, reinstatement order |
| `google-ads-consultant/index.html` | Targets "Google Ads consultant" — consultant vs agency, diagnosis-first |
| `home-care-marketing/index.html` | Targets "home care marketing" — territory search volume, Meta for the adult child, start of care |
| `google-ads-for-self-storage/index.html` | Targets "Google Ads for self storage" — unit mix, vacancy and move-ins |
| `google-ads-agency-new-jersey/index.html` | Targets "Google Ads agency New Jersey" |
| `google-ads-management-cost/index.html` | Targets "how much does Google Ads management cost" |
| `clients/` | **Not part of this site.** Another client's files, sharing this repo's hosting only — see the rule below |
| `styles.css` | Design system + all styling |
| `main.js` | Nav, scroll reveal, counters, FAQ, form guard, analytics events |
| `thank-you.html` | Post-form-submission page (fires the `generate_lead` GA event) |
| `404.html` | Not-found page (GitHub Pages serves this automatically) |
| `.github/workflows/deploy.yml` | Publishes the site on every push |
| `.nojekyll` | Stops GitHub Pages running the files through Jekyll |
| `favicon.svg` | Browser tab icon |
| `images/logo-mark.svg` | Standalone logo mark |
| `robots.txt`, `sitemap.xml` | SEO |

The logo is inlined as SVG inside the HTML so it stays crisp at any size and costs zero extra
requests. To swap in a raster version instead, drop it at `images/steady-logo.png` and replace the
`<svg class="logo-mark">` blocks in `index.html` with
`<img src="images/steady-logo.png" class="logo-mark" alt="Steady Growth Marketing">`.

## `clients/` is a different project — leave it alone

Steady Growth Marketing's own site is everything **except** `clients/`. That folder holds a
separate client's files that happen to be hosted out of this repo. Right now it's two noindex
redirects pointing at `go.bashsoftserve.com`; the real pages live in `yosef-a11y/bash-landing`.

**The two projects stay completely separate.** Work on this site never touches `clients/`:

- No edits to anything under `clients/`, including site-wide sweeps. Asset version bumps, nav
  and footer updates, and copy passes all stop at the boundary.
- Nothing in `clients/` goes in `sitemap.xml`, `llms.txt`, the Guides hub, the nav or the footer.
- No page on this site links into `clients/`, and nothing in `clients/` should link back.
- Verification skips it. `verify.mjs` excludes the folder by name, won't follow a link into it,
  and fails the run if a Steady page ever starts pointing at one of those URLs.

If the redirects ever need changing, that's a job for whoever owns the other project — it isn't
part of this site's work.

## Local preview

Any static server works:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Publishing changes

Commit and push to the default branch. The Actions workflow builds and deploys in about a minute;
watch it under the repo's **Actions** tab. That's the whole process.

### If a deploy fails, do NOT use "Re-run failed jobs"

The one trap in this pipeline. GitHub's artifact API is eventually consistent, so `deploy-pages`
occasionally asks for the artifact a fraction of a second after it was uploaded and is told it
doesn't exist — *"No artifacts named github-pages were found for this workflow run"*, right below
a line saying the upload succeeded. It's a GitHub-side race, not a problem with the site. The
workflow now retries the deploy step once, twenty seconds later, which should absorb it.

Re-running the job makes it permanently worse. A re-run repeats the upload step, and
`upload-pages-artifact` doesn't overwrite, so the run then holds **two** artifacts named
`github-pages` and every further attempt fails with *"Multiple artifacts ... Artifact count
is 2."* Once a run is in that state it can never go green, no matter how many times it's re-run.

To recover a failed deploy, start a **fresh run**: push again (an empty commit is fine), or
dispatch the workflow from the Actions tab.

## One-time setup

### 1. Enable GitHub Pages

Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**. Do this once; after that
the workflow handles everything.

### 2. Connect the contact form

The form posts to [Web3Forms](https://web3forms.com) — free, no account required, 250 submissions
per month.

1. Go to web3forms.com, enter `yosef@steadygrowthmarketing.com`, and they email you an access key.
2. In `index.html`, find `YOUR_WEB3FORMS_ACCESS_KEY` and replace it with that key.
3. Push. Submit a test message and confirm it arrives.

Until the key is set, the form shows a visible warning and logs an error in the browser console —
so a misconfigured form is impossible to miss.

Note the form's `redirect` field points at `https://steadygrowthmarketing.com/thank-you.html`. If
you test a submission before the domain has moved, you'll land on the old Netlify site. The
submission still arrives in your inbox — only the landing page is wrong, and it corrects itself
once DNS moves.

Spam protection is the hidden `botcheck` field. Web3Forms rejects any submission that fills it in.

**Required fields:** name, email, phone, message. Company, website, service, and budget are optional.

**Google Ads click ID.** Every submission includes a `gclid` field. `main.js` reads `?gclid=` on
arrival and stores it in `localStorage` for 90 days (the default Google Ads conversion window),
because visitors usually land from an ad, browse, and submit later from a URL with no gclid left on
it. Reading it only at submit time would miss nearly all of them.

Use it to import offline conversions into Google Ads (Tools → Conversions → Imports), so closed
deals get attributed back to the clicks that produced them. Submissions with an empty `gclid` came
from somewhere other than a Google ad — or from a visitor whose first click was over 90 days ago.

To also capture `wbraid`/`gbraid` (which replace `gclid` on some iOS traffic) or UTM parameters,
the same block in `main.js` extends to them.

### 3. Domain

Done. `steadygrowthmarketing.com` resolves to GitHub Pages via Squarespace DNS, with the Google
Workspace mail records intact. The records, for reference:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `yosef-a11y.github.io` |

Verify those IPs against the current list in
[GitHub's docs](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
before you change anything — GitHub has changed them before.

Then repo **Settings → Pages → Custom domain** → enter the domain → tick **Enforce HTTPS** once the
certificate finishes provisioning (usually minutes, occasionally up to 24 hours).

Delete the old Netlify site only after the domain resolves to GitHub Pages, so there's no gap.

## Analytics

Google Analytics (`G-7BZ01Y3KFS`) is loaded on every page. Custom events fired:

| Event | When |
| --- | --- |
| `form_submit` | Contact form submitted |
| `generate_lead` | Thank-you page loads (the real conversion) |
| `click_to_call` | Any phone number clicked |
| `click_to_email` | Any email address clicked |

Mark `generate_lead` as a key event in GA4 (Admin → Events) so it shows up as a conversion.

## How the pages are meant to work together

The homepage targets the broadest, most contested phrase. The subpages target narrower phrases
with far less competition, where a small site can realistically rank. Every page links to every
other page, so link equity and crawl paths flow between them.

Expect the narrow pages to produce traffic first. "Google Ads for ABA therapy" has a fraction of
the search volume of "Google Ads agency" and a tiny fraction of the competition, so it is the one
most likely to rank and the one most likely to convert, since anyone searching it is already
qualified.

Each page's contact form carries a hidden `page` field and a tailored `subject`, so form
notifications say which page produced the inquiry.

## Adding a landing page

One page ranks for one search intent. To target a new phrase, add a folder with an `index.html`
(so the URL is clean, e.g. `/local-search-marketing/`), and:

1. Copy `growth-marketing-consultant/index.html` as the starting point. Its header, footer, and
   contact form are the homepage's, with links made root-relative (`/#services`).
2. Give it its own `<title>`, meta description, `canonical`, H1, and at least 700 words that
   genuinely answer that searcher, plus a FAQ with matching `FAQPage` JSON-LD.
3. Add it to `sitemap.xml` and to the Pages list in `llms.txt`, and add it to the nav and footer
   on `index.html` only — then run `python3 tools/sync-nav.py` to copy them everywhere. Do not
   hand-edit the nav on 20-odd pages.
4. Use `/styles.css`, `/main.js`, and `/favicon.svg` with leading slashes on subpages.
5. Run `python3 tools/sitemap-lastmod.py` after committing, so the new page and anything you
   changed carry honest dates.

## Scripts in `tools/`

The two Python scripts have no dependencies. All three are safe to re-run.

- **`sync-nav.py`** — rewrites the header nav and footer link columns on every page from
  `index.html`, turning its `href="#x"` anchors into `href="/#x"`. `--check` reports drift and
  exits non-zero without changing anything; the deploy workflow runs it that way and a drifted
  nav **blocks the deploy**.

  This exists because pages were built by slicing the header and footer out of an existing page.
  A slice is a snapshot, so a page built from a stale one shipped without the links added since,
  and the next page built from *that* one inherited the gap and added its own. By 23 Nov 2026
  four pages were each missing one to three nav entries. Nothing caught it: the verification
  script checks that links resolve, not that they are all present.

- **`sitemap-lastmod.py`** — sets each `<lastmod>` from the last commit that changed that page's
  *content*, ignoring site-wide mechanical edits (the `styles.css?v=` bump, nav and footer
  entries, the GA4 snippet, a webfont swap). Without that filter a one-line CSS change marks all
  22 pages as freshly written, which teaches crawlers to ignore the dates. `--check` reports
  without writing.

- **`verify.mjs`** — loads every page in a headless browser and fails on anything broken. Run it
  before every push:

  ```
  python3 -m http.server 8099 &
  node tools/verify.mjs
  ```

  It checks each page returns 200, has exactly one `<h1>` in `main`, has a meta description of
  120–160 characters, has a canonical matching its own URL, has valid JSON-LD with no HTML tags
  inside it, logs no console errors, does not overflow horizontally at 320/375/768/1024/1440px,
  and links only to pages that exist. It also checks the homepage states no review count, that
  the header sticks, and that the hero button reaches the contact form.

  Two of those checks exist because of specific past breakage. A regex meant to add internal
  links twice matched text inside a JSON-LD block and injected an `<a href>` into a JSON string,
  which silently broke the structured data; and the homepage twice carried a counted number of
  reviews that went stale. Anything matching `/clients/` is skipped: that directory is a separate
  project that only shares this repo's hosting.

## Editing content

Everything is plain HTML — search for the text you want to change in `index.html` and edit it.

Common edits:

- **Reviews** — the `#reviews` section holds real Google reviews, newest first. To add one, copy a
  `.testimonial-card` block and fill in the quote, initials, name, and month. The layout is a CSS
  masonry wall, so any number of reviews of any length arranges itself.
- **FAQ** — questions live in `#faq`. If you add or change one, mirror it in the `FAQPage` JSON-LD
  block in `<head>` so the structured data stays accurate.

## What Search Console actually says (pulled 18 Dec 2026, 16 months)

Replaces the 10 Nov 2026 pull, which was partial and whose pricing-page note had already gone
stale and cost a session's time. Keep this section current; do not reason from older numbers.

**Totals:** 213 clicks, 55.1K impressions, 0.4% CTR, average position 8.6, over 16 months.
That is roughly 13 clicks a month. 29 pages indexed, 2 not indexed ("Page with redirect").

### Most of the impressions are the Business Profile, not the website

39.8K of the 55.1K impressions belong to the GBP homepage URL at position ~2, against "google
ads" (13.6K), "meta ads" (9.6K), "ads" (4.3K) and "google ads agency" (2.8K) — all with zero
clicks. Those are map-pack impressions from people looking for Google's own product. **Ignore
them as a KPI.** The real website figure is the ~160 clicks across the pages below.

### The pricing page is the single best thing on this site

`/google-ads-management-cost/` has 21 clicks from 2,403 impressions at average position **49.6**.
The detail is what matters:

| Query | Impr | Pos | CTR |
| --- | --- | --- | --- |
| google ads management fee | 189 | 43.6 | **7.41%** |
| google ads management cost | 374 | 46.6 | 1.60% |
| google ads management pricing | 871 | 51.2 | 0% |

A **7.4% click-through rate from position 43** is the most interesting number in the whole
dataset. That is page-one CTR earned from page five. Add the long tail — adwords management
fee/fees/cost/price, google ads agency pricing, fixed-price and flat-fee variants, "how much to
charge for google ads management" — and the pricing cluster is roughly 2,000 impressions of
buyer-intent search, nearly all stranded at positions 40 to 70.

**This is an authority problem, not a content or snippet problem.** The page is already 2,693
words, covers all three fee models, and is the most internally-linked page on the site at 15
inbound links. The snippet demonstrably works. What it lacks is external authority, which is
exactly what `.claude/seo-to-clients.md` is about. If this page reaches page one it changes the
site's output more than any new page could.

### Three places the supplied analysis is wrong

Worth recording so nobody re-derives them.

1. **The "near page 1, worth targeting" NJ queries are mostly map-pack, not organic.** "google
   ads agency nj" (507 impr, pos 5.2), "google ads agency monmouth county" (94, pos 1.01),
   "adwords consultant new jersey" (207, pos 5.5), "google ads management services nj" (192,
   pos 6.8) and similar total roughly 1,600 impressions at positions 1 to 7 with **zero clicks
   between them**. Organic results at position 5 do not return zero clicks across 500
   impressions. They sit in the same position band as "google ads" at 1.04, they behave like the
   GBP rows, and map impressions end in calls and directions rather than site visits. Do not
   treat these as organic rankings waiting for an on-page tweak.
2. **The Amazon page's position 10.6 is an artifact.** 290 of its 382 impressions come from two
   machine-shaped queries, "evaluate the ecommerce company amazon ads on catalog management" and
   the "channel management" variant. Those are not human searches. The page's real impression
   base is under 100, so its zero clicks are not a snippet failure and there is nothing to fix.
3. **The "growth marketing consultant" numbers do not reconcile.** The query shows 3,372
   impressions at position 8.9; the page shows 2,193 at position 24.1. A query cannot have more
   impressions than the page it supposedly ranks with, so those impressions are split across
   URLs — the consultant page is probably at ~24 and the homepage or GBP carries the rest.
   Rewriting that page's title may not touch the query at all. Get query-by-page data before
   acting on it.

### The country data supports the geo-block instinct

| Country | Clicks | Impr | CTR |
| --- | --- | --- | --- |
| United States | 112 | 50,696 | 0.22% |
| India | 52 | 239 | **21.76%** |
| Pakistan | 12 | 141 | 8.51% |
| South Africa | 8 | 62 | 12.90% |
| Philippines | 4 | 131 | 3.05% |

Those four countries are **76 of 213 clicks, over a third of everything**, on 573 impressions.
A 21.8% CTR on 239 impressions is not buyer behaviour; it is people searching for the site
specifically — job seekers, competitors, or outreach lists. Yosef asked on 9 Dec to block
exactly these four countries and was talked through why the DNS move was heavy; he then dropped
it. The data says the instinct was right. `README.md` keeps that decision recorded as declined,
and this is the evidence if it is ever revisited.

### The e-commerce cluster has earned nothing, and part of it never will

Seven pages, roughly 14,000 words, **1,097 impressions and zero clicks in 16 months**:

| Page | Impr | Pos | Clicks |
| --- | --- | --- | --- |
| `/amazon-ads-management/` | 382 | 10.6 | 0 |
| `/google-merchant-center-disapproved-products/` | 366 | 40.0 | 0 |
| `/performance-max-for-ecommerce/` | 132 | 52.7 | 0 |
| `/google-ads-for-shopify-stores/` | 119 | 35.8 | 0 |
| `/ecommerce-ppc-agency/` | 91 | 39.8 | 0 |
| `/subscription-ecommerce-ppc/` | 7 | 25.0 | 0 |
| `/high-aov-ecommerce-ppc/` | — | — | no impressions yet |

Two of those rows are already explained above: the Amazon figure is 290 impressions of
machine-shaped queries, and the whole cluster serves practitioner intent rather than buyer
intent.

**The Merchant Center page is structurally capped and should not be worked on again.** Its head
query, "google merchant center disapproved products" (138 impressions, position 53), was checked
directly on 21 Dec 2026: **17 of the 18 results on page one are `support.google.com/merchants/`
pages**, and the eighteenth is Shopify's own help documentation. It is Google's own product
documentation for a problem inside Google's own product. A 2,460-word agency page does not
displace that, which is also why it takes zero clicks at position 40 while the pricing page takes
7.4% at position 43 — people click Google's docs. Note this before anyone proposes "stronger
content" for it.

The practical rule this implies: **before investing in a page, look at who owns page one for its
head query.** Where that is the platform's own documentation, the ceiling is set regardless of
how good the page is.

### Everything else

- **Industry pages sit at positions 45 to 65** — home care (755 impr, pos 48.9), multifamily
  (686, pos 53.1), self-storage (332, pos 48.4), law firms (296, pos 62.3), addiction treatment
  (198, pos 61.4). They earn impressions and no clicks, consistent with the practitioner-intent
  finding in `.claude/seo-to-clients.md`.
- **The average position jump to 25-33 in Nov-Dec is new pages entering at deep positions**, not
  a ranking drop. Clicks are at their highest in the same months.
- **www and non-www both receive impressions** (33 clicks on www, 63 on the apex). Canonicals all
  point at the apex and verification enforces it, and the 2 "Page with redirect" URLs are
  probably the www versions behaving correctly. **Not verified from inside this session** — the
  sandbox blocks requests to the live domain, so a `curl` of either host returns nothing. Check
  it from a browser before treating it as a problem.
- **Fragment URLs** (`/#services`, `/#about`) appear as separate rows from homepage sitelinks.
  Harmless.
- **The GBP website field is messy** — three homepage UTM variants exist, one malformed with a
  second URL pasted inside `utm_campaign`, and `utm_medium=business profile` contains a space.
  Worth fixing in the Business Profile to one clean URL. That is Yosef's to do.
- **We do not sell SEO.** The local SEO cluster ("seo ocean county" 1,267 impr at pos 4.9, "seo
  company in lakewood" 520 at pos 1, "seo manahawkin nj", "seo toms river") still ranks and is
  still not a service. Do not build pages for it.
- **Keep titles at 60 rendered characters or fewer**, counting decoded length, since `&amp;` is
  one character on screen and five in the file. All 31 pages currently comply.

## The daily rank watch (28 Dec 2026)

Trigger `trig_012LBbpZ2DhgUg95ngVC861v`, "Daily rank watch", 7:12am ET every day. It replaces the five
paused content triggers: those published pages on a schedule, this one measures a SERP first and
changes the site only when the measurement says to. The procedure, the bar a change has to clear, the
target bank and the append-only log all live in `.claude/daily-rank-watch.md` — read that before
touching this task.

Like the five weekly triggers before it, it fires into the ongoing session
(`session_0165RLkbwCaTRB8DD84d1iHV`) rather than spawning a fresh one, so the run already has the repo
checked out at `/home/user/steady-web`. **Do not recreate this as a fresh-session trigger.** A
fresh-session trigger starts with no repositories attached, so the first `git` command fails and the
run does nothing — that mistake was made and reverted on 28 Dec. If the session is ever gone and the
task has to be rebuilt, either bind it to the new session the same way or attach the repository to the
routine at claude.ai first.

A run that finds nothing worth changing appends a log line saying so and stops. That is the task
working, not the task failing.

## The five weekly content triggers are PAUSED (22 Dec 2026)

Yosef paused them on 22 Dec after seeing the 16-month Search Console data. **Do not re-enable
them without asking him.** They are paused, not deleted, so each keeps its prompt and history.

| Trigger | Day | ID |
| --- | --- | --- |
| Weekly industry page | Tue | `trig_013QzJeEVWRb39brjuKb1aGX` |
| Weekly SEO/GEO — e-commerce | Mon | `trig_01RkQYL1R2CXfBzbC7S8wXv7` |
| Weekly SEO/GEO — self-storage | Wed | `trig_01PKtJv8WEe4pRuRjmMZrsag` |
| Weekly SEO/GEO — nonprofits | Thu | `trig_01RSDR3kABmpU7835wM5fhSE` |
| Weekly SEO/GEO — ABA | Fri | `trig_01JoUJ7CfRCissF6mjDiLToQ` |

**Why.** Of 213 clicks in 16 months, 193 came from three places: the homepage (96), the Google
Business Profile (76) and `/google-ads-management-cost/` (21). The other 25 pages produced about
five clicks between them. The industry pages hold 2,267 impressions and zero clicks; the
e-commerce cluster 1,097 and zero. They sit at positions 45 to 65, where expected click-through
is around 0.1%, so the zeros are what those positions predict rather than a content defect.
Another page lands in the same place.

**What this is not.** It is not a judgement that the pages are badly written, and it does not
mean content is worthless — it means the binding constraint is domain authority, not pages, and
writing more cannot reach it. The pricing page proves the other half: a 7.4% click-through rate
from position 43 shows intent beats depth when the query is commercial and nothing stronger owns
the page. It needs authority to climb, not more words.

**What replaces them.** Nothing automated. The work that would move things is in
`.claude/seo-to-clients.md` — the Clutch listing and client reviews for authority — plus the
Business Profile, which already ranks first locally and whose calls and messages Search Console
cannot see.

**When to revisit.** If the pricing page moves inside the top 20, or the Business Profile
performance report shows the local rankings are producing calls, the picture changes and this is
worth reopening with him.

Nothing else was touched. The client-work and personal triggers — Attain lead alerts, Eagle Care
leads sync, the Merchant Center feeds, the weekly Google promo, the morning brief and heartbeat —
are all still running.

## Why the site isn't producing clients, and what the SERPs actually look like

Checked 13 Dec 2026. Head commercial queries are not winnable with content, because the pages
that rank for them are not agency pages. "google ads agency new jersey" returns directories —
Clutch across seven paginated URLs, Upwork, TechBehemoths, Semrush Agency Partners.
"ecommerce ppc agency" returns fifteen-year-old agency domains: WebFX, Logical Position,
Thrive, HawkSEM. Steady Growth appears on neither.

Roughly 16 of the 29 pages serve informational, practitioner intent and about 8 serve
commercial intent, and every page the weekly triggers have added recently is in the
informational column. The full argument, the evidence, what to do instead, and ready-to-paste
directory listing copy are in . Read that before planning more
content work.

## SEO and AI discoverability

What's in place, and what each piece is for:

| Piece | Purpose |
| --- | --- |
| `<title>` / meta description | Primary keywords up front: Google Ads, Meta Ads, e-commerce, lead gen |
| `meta name="robots"` with `max-snippet:-1` | Lets Google and AI Overviews quote the page at length |
| JSON-LD `@graph` in `<head>` | Organization + ProfessionalService with services, `knowsAbout`, phone, email; plus WebSite and WebPage |
| JSON-LD `FAQPage` | The six FAQ answers, eligible for FAQ rich results and directly quotable by AI |
| `.about-lead` paragraph | A single self-contained sentence describing the business, written for AI engines to lift verbatim |
| `llms.txt` | Plain-text summary of the business for AI crawlers, mirroring the page |
| `robots.txt` | Explicitly allows GPTBot, ClaudeBot, PerplexityBot, Google-Extended and others |
| `images/og-image.png` | 1200×630 share image for social and AI previews; regenerate from `images/og-source.html` if the tagline changes |
| `sitemap.xml` | Includes the image entry and a current `lastmod` |

The Google Business Profile link is in `sameAs`, and the address is Lakewood, NJ. Both appear in the
structured data, the About paragraph, and `llms.txt`.

Not done on purpose: `Review` and `AggregateRating` markup. Google doesn't award rich results for
reviews a business publishes about itself, and marking them up risks a manual action.

## Known limitation of GitHub Pages

GitHub Pages doesn't support custom response headers, so the security and cache-control headers that
`netlify.toml` used to set are gone. `Referrer-Policy` is preserved via a `<meta>` tag; the rest
(`X-Frame-Options`, `Content-Security-Policy`, `Strict-Transport-Security`, immutable asset caching)
can't be replicated. For a brochure site with no login and no user data this is low-risk, but if you
ever need those headers back, Cloudflare Pages supports them via a `_headers` file and deploys from
this same repo.

**Nor can GitHub Pages block visitors by country.** There is no server to configure, no firewall,
and no request-time logic of any kind — it serves every file to everyone who asks. Nothing that can
be committed to this repo will change that. Geo-blocking requires something sitting in front of the
site; see below.

## Blocking countries (asked about 9 Dec 2026, decided against)

Yosef asked about blocking India, Pakistan, South Africa and the Philippines, then decided the
DNS move wasn't worth it. **Not a pending task — don't raise it again unless he brings it up.**
The steps are kept below because the question will probably recur, and because the warning in
step 3 is the part worth not rediscovering.

It cannot be done from this repo. It needs Cloudflare in front of GitHub Pages, on the free plan.

**Do not attempt a client-side version.** Detecting country in JavaScript means calling a
third-party geo-IP service on every page load, it is bypassed by turning off JavaScript, and it
slows down every visitor including the ones you want. It gives the appearance of a block without
being one.

### Steps

1. **Record the current DNS first.** At Squarespace, screenshot or copy every record on the domain
   before touching anything — especially the Google Workspace **MX records**, and any `TXT` records
   for SPF, DKIM and domain verification.
2. Create a free Cloudflare account, add `steadygrowthmarketing.com`. Cloudflare scans the existing
   records and imports what it finds.
3. **Check the imported records against the list from step 1, line by line, before changing
   nameservers.** Cloudflare's import is good but not perfect, and a missing MX record means email
   to `@steadygrowthmarketing.com` silently stops arriving. This is the one step in this process
   that can do real damage — losing inbound mail is far worse than the spam being blocked.
4. Change the nameservers at Squarespace to the two Cloudflare gives you. Propagation is usually
   under an hour.
5. Set the A records for `@` to the GitHub Pages IPs (listed under "Domain" above) and `www` as a
   `CNAME` to `yosef-a11y.github.io`, both **proxied** (orange cloud). Proxied is what puts
   Cloudflare in the request path; grey-cloud records are DNS-only and no rule will apply to them.
6. SSL/TLS → set encryption mode to **Full**. Not Flexible, which causes redirect loops with
   GitHub Pages.
7. Security → WAF → **Custom rules** → Create rule. Name it `Block countries`, action **Block**,
   expression:

   ```
   (ip.src.country in {"IN" "PK" "ZA" "PH"})
   ```

   The free plan allows a handful of custom rules and one rule can list as many countries as you
   like, so keep them all in this single rule rather than one rule per country.

### Two things to know afterwards

- **Turn Bot Fight Mode OFF** (Security → Bots). It is on by default on the free plan and it is
  known to challenge legitimate crawlers. Given that only 5 of 28 pages are currently in the Bing
  index, throttling crawlers is the last thing this site can afford. Country blocking itself is
  safe for SEO — Googlebot and Bingbot crawl from US ranges, not from the blocked countries.
- **A VPN defeats it.** Country rules cut automated and casual traffic sharply; they do not stop
  anyone who decides to get around them.

### If the real goal is spam inquiries rather than traffic

Worth knowing before moving DNS: blocking the whole site is the heaviest available tool. If the
problem is junk submissions through the contact form rather than the traffic itself, the form is a
narrower place to fix it — Web3Forms supports a captcha in addition to the `botcheck` honeypot
already in place, and a Gmail filter costs nothing and risks nothing. The trade-off is that a
captcha adds friction to a lead form, which has its own cost on an agency site. Not changed
without a decision either way.

## Before going live

- [x] Enable Pages with the GitHub Actions source
- [x] Set the Web3Forms access key
- [x] Move DNS to Squarespace and point the domain at GitHub Pages
- [ ] Tick Enforce HTTPS on the Pages settings page once the certificate has issued
- [ ] Delete the Netlify site. Nameservers no longer point at Netlify, so the whole account can go
- [ ] Mark `generate_lead` as a key event in GA4
- [ ] Add the site in Google Search Console and submit `sitemap.xml`
- [ ] Send yourself a test through the live contact form
