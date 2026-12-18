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

## What Search Console actually says (pulled 10 Nov 2026)

Decisions and findings from the first real traffic data, so nobody re-derives them.

**We do not sell SEO.** Yosef, 10 Nov 2026. The Google Business Profile pulls a large local
SEO cluster — "seo ocean county" alone was 1,259 impressions at position 4.9, plus Lakewood,
Manahawkin and Monmouth County variants. **Do not build pages for any of it.** It looks like
free money in the query report and it is not a service this business offers.

**The Business Profile link is settled — don't raise it again.** Yosef updated it on 10 Nov
2026 to `https://steadygrowthmarketing.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp`.
Correcting the brief and an earlier note here: it was **already on the apex domain**, so there
was never a redirect hop to remove. The only change was the UTMs. From 10 Nov 2026, GBP traffic
lands in GA4 as `google / organic` with campaign `gbp` instead of its own `business+profile`
bucket — so expect a discontinuity in channel reporting at that date rather than a traffic
change.

**The homepage states no review count, deliberately.** Yosef removed the wording on 30 Nov
2026 — the hero had said "& thirteen more reviews" and the line above the wall had said "23
reviews ... No fours, no threes." The hero figure had gone stale once before, which is why a
verification check existed for it at all. If a number ever goes back, it has to be one
someone actually counted against the Google Business Profile, and an undercount is the safe
direction; claiming more than the profile shows is the kind of thing that got the old
fabricated stats removed. Verification now asserts the absence instead: it fails if either
line states a figure again.

**Three reviews on the site aren't in the Business Profile export.** Steven Loeb (Quality
Bath), Jack Richter (Bodno) and Kennard Hugo (Rosewood Recovery) don't appear in the 12 Nov
2026 GBP pull. Most likely they came from email or another platform, or the export was
partial. Left in place: they're real client reviews either way, and the cards carry company
names rather than claiming Google as the source. Only the four newest cards say "Google
review", and all four are in the export. **Updated 18 Dec 2026:** Yosef supplied company
names for three of those four — Akiva Silverstein is The Chimney Shop, Tzvi Fischer is
KindCare ABA, Yeshaya Fink is Mayflowers Supported Living — so their homepage cards now
show the company like every other card, and their pull-quotes show company and Google
provenance together, matching the house pattern. Only Meyer G still reads "Google review"
alone, because no company name was given for him. Capitalisation was not verifiable by
search but Yosef confirmed all three on 18 Dec 2026, so KindCare ABA is correct as written
and Meyer G is deliberately left without a company. Settled — do not re-raise either. If it turns out those three aren't on Google, the
section strapline is the line to revisit.

**The impression count is mostly not the website.** ~16,700 of the impressions come from the
Business Profile listing against queries like "google ads" and "meta ads" at position 1.0 with
no clicks — people looking for ads.google.com who got the map pack. Ignore it as a KPI. Real
organic traffic to the site is the ~41 clicks across the pages below.

**The problem is snippets, not rankings.** Several pages rank and collect nothing. The worst
is `/growth-marketing-consultant/`: position 4.7 on "growth marketing consultant" across 1,944
impressions, converting 0.2%. Titles and descriptions were rewritten in Phase 1 for that
reason. Keep titles at 60 rendered characters or fewer — count the decoded length, since
`&amp;` is one character on screen and five in the file.

**The biggest winnable gap is pricing.** `/google-ads-management-cost/` sat at position 66
against ~400 impressions of pricing queries and was the thinnest page on the site. It cannot
win those queries without a published fee or range, and we do not invent numbers. Open
question for Yosef.

> **Partly addressed since, and this note is otherwise stale — don't re-derive from it.**
> As of 13 Dec 2026 the page is 2,693 words, not the thinnest on the site, and it does carry
> figures: industry-typical ranges for the three fee models, plus a stated floor of roughly
> $3,000 a month in ad spend below which we say so. What it still doesn't publish is our own
> fee, per the standing "no pricing on the site, build it around the models" rule, and the
> "How we price it" section says we quote after the audit. Whether position 66 moved is
> unknown — there has been no Search Console pull since 10 Nov 2026, and there is no
> first-party Search Console connector available to this session to get one.

**Keep `sitemap.xml` lastmod honest.** It had drifted up to a month stale on 15 of 16 URLs
because content work never touched it. Derive it from the file's real git commit date.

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
