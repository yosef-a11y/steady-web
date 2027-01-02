# Daily rank watch

A daily task, created 28 Dec 2026 at Yosef's request: do something every day to rank higher in
Google and in answer engines.

## Why this is shaped the way it is

Five weekly content triggers were paused on 22 Dec because the evidence said more pages were not
the constraint: 2,267 impressions and zero clicks from the industry pages, 1,097 and zero from
e-commerce, everything sitting at positions 45 to 65. Running a *content* task seven times a week
would be that mistake at seven times the speed.

So this task is **measurement first, action only on evidence**. Each day it takes one target,
checks what is actually true about it today, and writes the finding down. It changes the site only
when the check turns up something specific. The compounding value is the record: after a month
there are thirty SERPs examined, which is competitive intelligence the site has never had, and
after a quarter the log shows movement.

## The bar for changing the site

Make a change **only** when the day's check produces all three:

1. A specific page that is the right home for it,
2. A specific gap in that page — a question it does not answer, a claim it leaves vague, a
   competitor covering something it does not — found by actually looking at the SERP,
3. A change that could plausibly move that page for that query.

If any one of those is missing, **write the finding and change nothing.** "No action today" is a
good outcome and should be the common one. Three or four changes a month is a healthy rate for
this task; twenty is a sign it has drifted back into producing content for its own sake.

Never make a change to have made one. Never add a page. Never pad word counts. The hard rules in
`README.md` and the no-invented-facts rule apply exactly as they do everywhere else.

## How a day runs

1. `git pull --rebase`, then `node tools/verify.mjs`. **A verification failure outranks the day's
   target** — fix it, ship it, and that is the day's work.
2. Pick the target: the one in the bank below with the oldest "last checked" date.
3. Check it. Search the query. Record who owns page one, whether this site appears and roughly
   where, and what the top results give the searcher that we do not. Where the query is a
   question, note whether page one is dominated by a platform's own documentation — if it is, the
   ceiling is fixed and the target should be marked `capped` and skipped in future.
4. Decide against the bar above. Act or don't.
5. Append one line to the log. Commit either way, so the record is continuous.

## What this task cannot do

It cannot build authority, which is the actual constraint. Backlinks and third-party citations
come from the Clutch listing and client reviews in `seo-to-clients.md`, and that is Yosef's to do.
It also cannot query ChatGPT, Claude or Perplexity directly to see whether they cite the site —
only ordinary web search is available here, so "does an answer engine cite us" is approximated by
whether the site surfaces for question-shaped queries, and that approximation should be stated
rather than glossed.

## Target bank

Grouped by priority. The pricing cluster is first because it is the only proven commercial asset
on the site: `/google-ads-management-cost/` earns 7.41% click-through from average position 43.6,
which is page-one behaviour from page five.

### Tier 1 — the pricing cluster (proven: 21 of ~160 real clicks)

**Content-saturated as of 30 Dec, after three consecutive checks.** All three SERPs checked so far
are made up almost entirely of small unknown domains, and on all three the page already covers what
page one offers — ranges, onboarding fees, account ownership, the freelancer/agency/in-house
comparison, the small-budget floor, price-the-work reasoning. Three near-identical queries produced
one small accuracy fix between them. **Check the remaining rows here rarely.** What is left to learn
about this cluster is not on the page, it is that the competition is weak and we still sit at 43 to
51, which isolates authority as the binding constraint and points at the Clutch listing and client
reviews in `seo-to-clients.md` — Yosef's to do, not this task's. Prefer Tier 2 and Tier 3 from here,
where the site ranks 3 to 9 rather than 43 to 60 and a content change has somewhere to move to.
| Query | Impr | Pos | Last checked | Note |
| --- | --- | --- | --- | --- |
| google ads management fee | 189 | 43.6 | 29 Dec 2026 | 7.41% CTR, the outlier. SERP is thin — nine of ten results are small unknown domains |
| google ads management pricing | 871 | 51.2 | 28 Dec 2026 | biggest untapped. Vendasta, OuterBox, WebFX, RankTracker split page one |
| google ads management cost | 374 | 46.6 | 30 Dec 2026 | page already covers everything the SERP offers |
| google ads agency pricing | 72 | 62.7 | — | |
| how much does google ads management cost | 44 | 43.1 | — | question shape |
| flat fee google ads management | 12 | 70.7 | — | |
| how much to charge for google ads management | 58 | 47.0 | — | agency-side searcher |

### Tier 2 — question shapes (where this site ranks 3 to 9, not 40 to 60)
| Query | Last checked | Note |
| --- | --- | --- |
| what is a good ROAS | 31 Dec 2026 | glossary FAQ answers it honestly; break-even ROAS term added |
| what is the difference between ACoS and TACoS | 1 Jan 2027 | glossary; our "why it matters" was already stronger than page one |
| do google ads work for aba therapy practices | 2 Jan 2027 | already pos 6.9; LSA gap found and filled |
| what is economic occupancy self storage | — | glossary |
| why are my merchant center products disapproved | — | likely `capped`, Google owns it |
| can google ad grant be used for everything | — | |
| what is the difference between ROAS and blended ROAS | — | glossary |
| should i hire a google ads agency or consultant | — | |

### Tier 3 — consultant-shaped commercial (open where agency-shaped is not)
| Query | Last checked | Note |
| --- | --- | --- |
| ecommerce ppc consultant | — | 15 Dec: no agency domains on page one |
| google ads consultant | 110 impr, pos 13.1 | — |
| growth marketing consultant | 3,372 impr, pos 8.9 | — |
| google shopping consultant | — | |

### Tier 4 — local (mostly map-pack; low expected value, check rarely)
| Query | Last checked | Note |
| --- | --- | --- |
| google ads agency new jersey | — | directories own it |
| google ads expert near me | — | pos 3.0, 2 clicks |

---

## Log

Append one line per day. Keep it to a line unless the finding needs more.

| Date | Target | Finding | Action |
| --- | --- | --- | --- |
| 28 Dec 2026 | google ads management pricing (871 impr, pos 51.2, 0 clicks) | Not a capped SERP — Vendasta, OuterBox, WebFX, RankTracker and several smaller shops split page one, no platform owns it. Every ranking page gives a decision rule tied to the reader's own situation. Our page had the three models compared in a table (including a "Suits" column) but no prose decision rule and no question-shaped FAQ. First grep missed the table because it was case-sensitive — **run content greps with `-i`.** | Added a "Which model fits you" prose section to `/google-ads-management-cost/` framed as two questions about the reader's account (stable spend vs swinging; labour vs results), plus the honest note about budgets below a workable fee, plus one FAQ: "Which pricing model should I choose?" No table — the page already has one. |
| 29 Dec 2026 | google ads management fee (189 impr, pos 43.6, 7.41% CTR — the outlier) | **The SERP is thin.** Nine of ten page-one results are small unknown domains (skillmammoth, lotiva, webiclouds, gclidtracker, get-ryze.ai, whatshouldicharge.io, goodatmarketing, builtrightdigital, repairmarketingsolutions); only OuterBox is a known name. Materially weaker than yesterday's "pricing" SERP for the same topic, which had Vendasta, WebFX and RankTracker. So the 7.41% CTR is partly a thin-SERP effect, not only good content, and the reason we sit at 43.6 on the *weaker* field is authority, not content. Ranges, setup fees and price-the-work reasoning are all already on the page — not gaps. One real omission: every source lists **hourly** as a billing model; we asserted three. | Added one paragraph, "And one you'll see occasionally: hourly" — where it fits (audits, one-off builds, a few hours on someone else's account), why it's a poor fit for ongoing management (bills attention, not results, and discourages the short frequent check), and the question to ask. Reworded the intro to "prices ongoing management one of three ways" so the claim is accurate. No FAQ, no table, no padding. Justified on AEO grounds rather than ranking: asserting three where the corroborated answer is four is a liability for answer engines. |
| 30 Dec 2026 | google ads management cost (374 impr, pos 46.6) | Same thin SERP shape as yesterday: bootstrapcreative, reliablesoft, skillmammoth, elevarus, hikit.studio, omnicraftservices, webiclouds, get-ryze.ai, repairmarketingsolutions, ingenioushitech — only Reliablesoft is a known name. Checked every angle page one offers against the page, case-insensitively: fee ranges, freelancer vs agency vs in-house, account ownership and conversion-history portability, the small-budget warning, large-account scaling. **All already covered**, several in both prose and FAQ. Nothing clears the bar. | **No change to the site.** Marked Tier 1 content-saturated after three straight checks and re-pointed the task at Tiers 2 and 3, where the site ranks 3 to 9 and a content change has room to move something. The cluster's real lesson is that page one is weak and we are still at 43 to 51, which is an authority problem this task cannot fix. |
| 31 Dec 2026 | what is a good ROAS (Tier 2, first check outside the pricing cluster) | Page one is Tracify, Pecan, Landingi, WhatConverts, Hawky, Nvecta, Liftoff, plaidtesting, sliceofthepie, solidlabs — vendor blogs, and most lead with industry benchmark tables. Every one of them gives the break-even arithmetic: **break-even ROAS = 1 ÷ contribution margin**. Our glossary said the right thing conceptually ("worked backwards from your own contribution margin") but never gave the arithmetic, and **the phrase "break-even" appeared nowhere on the site** — so we could not match that query shape at all. | Added a **Break-even ROAS** DefinedTerm to `/glossary/` (36 → 37 terms) with the formula and the worked ratios (50% margin → 2, 25% → 4, 20% → 5), and extended the "What's a good ROAS?" FAQ answer with the same arithmetic. Deliberately published **no benchmark figures** — the vendor medians on page one are unverifiable third-party numbers and the rule forbids them; the term says so explicitly, which is also the honest differentiator against every page that ranks. |
| 1 Jan 2027 | what is the difference between ACoS and TACoS | Page one is bqool, novadata, AdBadger, riithink, mybrandgenius, vikasdisale, capconvert, epinium, amzbase — all vendor blogs again. On the substance we were **ahead of them**: the denominators, the organic-lift mechanism and the failure mode (judging an account on ACoS and cutting the campaigns doing the most useful work) were all already in the glossary. Two operational facts they carry and we did not: **Amazon reports ACoS but not TACoS**, so TACoS is calculated rather than looked up; and TACoS is always the lower figure unless a product has no organic sales, which is the confusion sellers actually hit. Neither appeared anywhere on the site. | Extended the existing **TACoS** term and the matching FAQ with both facts, in prose and JSON-LD. No new term, no new page — TACoS was already defined, and the gap was two sentences of operational detail rather than a missing concept. |
| 2 Jan 2027 | do google ads work for aba therapy practices (pos 6.9) | Page one is all ABA-marketing agencies. Most of what they cover we cover better: job-seeker contamination, negative keywords, cost per signed client rather than per click, Google's sensitive-category policy. One thing we did not mention **anywhere on the site**: Local Services Ads. A vendor blog claimed ABA has no LSA category, so I checked Google's own US category page rather than take it on trust (`support.google.com/localservices/answer/6224841`, allowlisted). **Confirmed:** no category for applied behavior analysis, behavioral health, autism services, psychology, counseling, speech therapy or pediatrics — while occupational therapist, physical therapist, audiologist, chiropractor and many physicians *are* listed. Booking leads and pre-badge ads are also unavailable for the eligible healthcare verticals. | Added a "Local Services Ads don't cover ABA" section to `/google-ads-for-aba-therapy/` plus FAQ 15, "Can ABA clinics use Google Local Services Ads?" — a question that is itself a page-one title, so it is a proven shape. Led with the OT/speech contrast, which is the part that actually confuses multidisciplinary clinics. Followed the page's convention of naming Google's page rather than linking out, and dated nothing, since categories get added. **Primary-source check is the lesson: do not publish a platform fact on a vendor blog's say-so.** | 
