# Plan and calendar

No publishing capacity was given. This plan assumes 2 new posts a month, and puts links, citations and indexing ahead of new content because that is what the data says is limiting (see `GSC-BASELINE-2026-11-24.md`).

## Done on 24 Nov 2026

| Change | Why |
| --- | --- |
| `/blog/basement-floor-drain-clogged-whats-wrong`: new step-by-step "How to unclog a basement drain" section, 2 new FAQs, 3 new internal links, fixed a mislabelled related link (sump pump) | Largest striking-distance cluster: about 800 impressions at position 13-24, 3 clicks. Queries like "unclog basement drain winnipeg" were answered only by one FAQ line |
| Quick-answer block and meta description added: sewer-line-repair-vs-replacement (289 impressions), bathtub-shower-draining-slowly, drain-smells-like-sewage, sewer-backup-what-to-do, kitchen-sink-keeps-clogging, backwater-valve-winnipeg, landlord-drain-maintenance-guide. Quick-answer added to toilet-wont-flush-troubleshooting | These had impressions but no direct-answer block (featured snippets, AI answers) and relied on the excerpt as the meta description |
| toilet-wont-flush-troubleshooting: dead related link (to a service page, silently dropped) replaced with the clogged-toilet post | Related link was not rendering |
| Gurgling and toilet-backs-up posts now link to the basement-drain owner page; frozen-drain post now links to the insurance post | Cluster internal linking |
| Sump pump page links to the spring-thaw readiness post | Cluster internal linking; page otherwise left alone because it is already strong |
| Footer: links to the local vs national chain comparison and to the `/areas` hub | Both pages had no sitewide or navigation link (the comparison page had no inbound links at all; the hub had one) |
| `public/sitemap.xml`: `lastmod` updated for changed pages | Freshness signal |
| Added `docs/seo/` and `scripts/seo-audit.py` | The system |

Backlog from `python3 scripts/seo-audit.py` (about 15 older posts still have no quick answer or meta description; most have under 30 impressions, so they are not urgent): do them as one batch with Prompt 6 after the 22 Dec review. One orphan to decide on: `/blog/how-pro-drain-cleaning-ranks-on-google-winnipeg` has no inbound links and is not in the sitemap.

Deliberately not touched: homepage, all service pages, area pages, the emergency guide post, and every niche post already ranking in the top 10 for its queries. Titles, meta, canonical and schema were already in good shape (verified by script).

## Next 8 weeks

| When | Task | Who |
| --- | --- | --- |
| Week 1 (24 Nov) | In Search Console, open "Crawled - currently not indexed" and send me the 11 URLs. Request indexing on the upgraded URLs | Owner |
| Week 1 | Confirm the Google Business Profile is verified, and that name, address, phone and website match the site exactly | Owner |
| Week 1 | Confirm whether these are real services: grease trap installation, vertical stack cleaning, water heater work, backflow valve work | Owner |
| Weeks 1-2 | Citations: Bing Places, Apple Business Connect, Yelp, YellowPages.ca and other Canadian directories, same name, address and phone everywhere | Owner or assistant |
| Weeks 2-4 | Reviews: ask real customers for Google reviews after each job. No incentives that break Google policy; never fabricate | Owner |
| Weeks 2-4 | Local links: home inspectors, realtors and property managers (they match the rental, buying and condo posts) | Owner |
| Week 3 | Validate the five gap topics in Keyword Planner (Winnipeg), then run Prompts 1-4 on the best two | Claude |
| Week 4 (22 Dec) | Re-pull Search Console, compare to the baseline, run Prompt 10, re-apply the strength gate | Claude |
| Jan | Run Prompts 3-6 and 8 for the two validated new posts, publish one per fortnight | Claude |
| Late Jan | Frozen drain and pipe posts: check position and clicks (winter peak) and refresh if needed | Claude |
| Feb 2027 (data for 22 Feb) | Decide whether the older spring-thaw post folds into the newer one; resubmit sump pump and spring posts ahead of melt | Claude |

## What would change this plan

- If the 11 not-indexed URLs are thin or duplicate posts, tighten or merge them before writing anything new.
- If head terms move into the top 20 after links and citations land, shift effort to the core service pages.
- If calls or WhatsApp taps are not rising as impressions grow, run Prompt 9 on the pages that get traffic.

## Done on 7 Dec 2026 (GSC last 28 days vs previous: clicks 18 → 44, avg position 46.2 → 38.8)

| Change | Why |
| --- | --- |
| `/blog/frozen-drain-winnipeg-how-to-thaw` merged into `/blog/frozen-pipes-winnipeg-how-to-thaw-safely` (301, content and 4 FAQs moved, title now pipes and drains) | Cannibalization: the pipes post ranked ~20 for "thaw frozen drain pipes"; after the drain post launched Google swapped to it at ~50 and the pipes post fell from 675 to 6 impressions in peak season |
| Sump pump page: installation/replacement section, pedestal vs submersible, visit steps, 2 FAQs, areaServed all towns, title includes installation | Sump pump impressions up ~5x (1,805 in 28 days); installation and replacement queries at 25-29 |
| Sump pump maintenance post: meta, quick answer, service link to the sump page | "sump pump maintenance winnipeg" at 23-28 |
| Emergency page: title "Emergency Plumber & Drain Cleaning Winnipeg", H1 adds emergency plumber, two new sections (what counts as an emergency, 24 hour/after-hours), 3 FAQs, areaServed, hours in schema | For "emergency drain cleaning" the guide post ranked 21 and the service page 74; for "emergency plumber winnipeg" the service page sat at 36 |
| Emergency guide post now links to the service page in its first answer | Hand the guide's strength to the money page |
| Sitewide anchors: header/footer/related cards no longer send "Drain Cleaning Winnipeg" to `/drain-cleaning-winnipeg` (now "Clogged Drain Cleaning"); footer links "Drain Cleaning Winnipeg" to `/`; emergency links say "Emergency Plumber"; sewer links say "Sewer Line Cleaning"; blog service list adds basement floor drain and sump pump | The head term was split between `/` (44) and `/drain-cleaning-winnipeg` (62) while blog posts outranked both |
| `/drain-cleaning-winnipeg` title now clogged/unclog intent; sewer page H1 leads with "Sewer Line Cleaning"; commercial title adds grease line cleaning | One owner per intent |
| All 9 area page titles now "Plumber & Drain Cleaning <Town>"; "Need a Plumber in <Town>?" section added to the 7 that lacked it; removed an unverifiable "hundreds of lines" claim on Selkirk | "plumber selkirk/stonewall/headingley" at 17-23 with no "plumber" in the titles |
| Gurgling and toilet-to-tub posts: new titles and meta | Position 6-8 with CTR under 1% |

Still limited by authority, not on-page: verified Google Business Profile, citations and reviews are the next lever. Re-pull GSC on 21 Dec.

## Done on 10 Dec 2026

| Change | Why |
| --- | --- |
| Netlify-to-Cloudflare check: Cloudflare settings clean (bot fight mode off, no blocking rules), all sitemap URLs 200 with matching canonicals. Same 19-day windows: Netlify (10-28 Sep) 18 clicks / 3.78k impressions / position 45.4 vs Cloudflare (19 Nov-7 Dec) 33 / 12.3k / 40.6. The October dip (position 52-58, 13-25 Oct) followed the 2 Oct trailing-slash switch that changed every URL, not the host | Owner thought the move to Cloudflare caused a ranking drop |
| 301s for the 2 URLs Search Console lists as 404 and the 4 never-built `/compare/*` URLs from the Netlify-era sitemap; removed `netlify.toml` | Clean up 404s; Cloudflare Pages is the only host |
| Removed invented dollar figures from sewer-camera-inspection-before-buying-house and restaurant-grease-trap-line-cleaning; sewer camera post now links to `/sewer-camera-inspection-winnipeg` | Site rule: no invented prices; hand the post's strength to the new service page |
| Meta description + quick answer on laundry-drain-overflowing, chemical-drain-cleaners-damage-pipes, how-often-clean-drains | Positions 6-8 with CTR near zero |

Pages changed 4-8 Dec were deliberately left alone: too soon to judge. Re-pull GSC on 21 Dec as planned.

## Done on 14 Dec 2026 (GSC last 28 days, 15 Nov-12 Dec: 46 clicks, 18.8k impressions, CTR 0.2%, avg position 38.8)

Keyword Planner: not used. The Pro Drain Ads account is no longer reachable from the agency login (manager shows 0 linked accounts), so Search Console impressions were the demand data. Pages changed 7-8 Dec kept their titles (too soon to re-test); this round went after owner pages not touched since then and the audit backlog.

| Change | Why (28-day GSC) |
| --- | --- |
| Homepage: H2s now carry the head term ("Blocked Drain in Winnipeg?", "Drain Cleaning Services in Winnipeg...", "Drain Cleaning in Winnipeg: Your Questions..."); service hub now links all 12 service pages (added basement floor drain, toilet unclogging, sump pump installation, backwater valve, sewer camera, frozen pipe thawing) | "drain cleaning winnipeg" 439 impressions at 27.5, "drain cleaning services winnipeg" 76 at 41; 6 newer service pages had no homepage link |
| Sewer page title "Sewer Line Cleaning Winnipeg \| Sewer & Drain Cleaning 24/7" + new meta + breadcrumb name; dropped "Jetting" from title (not offered per owner) | sewer cleaning winnipeg 205 at 36, sewer drain cleaning winnipeg 101 at 34, sewer line cleaning 191 at 41, sewer and drain cleaning winnipeg 52 at 37 |
| Plumbing page title "Plumber Winnipeg \| Plumbing Repair & Services 24/7" + meta | plumbing repair 258 at 50, plumbing companies winnipeg |
| Cost guide: new title/meta/quick answer, 2 new sections (sewer line cleaning cost, cost to unclog a drain incl. kitchen sink), 3 new FAQs, links to sewer, sewer camera, toilet and basement floor drain service pages. No dollar figures | Page 2,073 impressions at 53; drain cleaning cost 171 at 79, sewer line cleaning cost 115 at 78, cost to unclog kitchen sink 70, how much to unclog a drain 68 |
| Meta description and/or quick answer + 1 FAQ on 9 backlog posts: signs-main-sewer-line-clogged, tree-roots, restaurant-grease-trap-line, spring-thaw-basement-flooding, what-not-to-flush, septic-vs-city-sewer, landlord guide, hard-water, drain-cleaning-mistakes | seo-audit.py backlog; all posts now have 4+ FAQs |
| Headingley meta: "septic lines" wording and "septic service Headingley" keyword replaced | Septic tank service not offered; it pulls noise queries |
| sitemap lastmod 2026-12-14 on the 14 changed URLs | Freshness |

Left alone on purpose: hydro-jetting page/post (owner does not offer jetting; no new push), emergency, sump pump, commercial, clogged-drain and area titles (changed 7 Dec). Biggest remaining lever is still authority: verified Google Business Profile, citations, reviews. Re-pull GSC on 21-22 Dec.

### 14 Dec 2026 (later): real Google reviews on site

| Change | Why |
| --- | --- |
| New `src/lib/googleReviews.ts` + `GoogleReviews` component: 12 real 5-star reviews copied word for word from the Business Profile (/g/11xlz_bkh1), first name + last initial, true rating shown (4.2 from 33), "Read all reviews on Google" link. On home (6) and drain, emergency, sewer, sump pump pages (3 each, matched to the service) | Trust/E-E-A-T and conversion; reviews are the client's real proof |
| Trust strip: "4+ stars" with 5 star icons replaced by "4.2 on Google · 33 reviews", linked to the profile | 5 stars overstated a 4.2 rating |
| Schema: Google Maps cid URL added to `sameAs`, now the `hasMap` | Stronger entity link between site and profile |
| No Review/AggregateRating schema added | Google ignores self-serving review markup on LocalBusiness; site rule |

Profile issues found (owner must fix, they block local ranking more than anything on-site): verification shows "not successful"; profile phone is +1 204-214-0755 and website is winnipegprodraincleaning.services, while the site uses +1 (204) 399-4413 and prodraincleaning.ca. Six 1-star reviews (May-Aug 2026) have no owner reply. When the count or rating changes, update GOOGLE_RATING / GOOGLE_REVIEW_COUNT in `src/lib/googleReviews.ts`.

## Done on 15 Dec 2026: 20 striking-distance queries pushed on the page Google already ranks

Method: GSC last 28 days, top-impression queries at position ~20-67, each filtered to see which URL ranks (Pages tab). Terms worked into that page's title/H1/H2/meta/copy. No new pages.

| Query (impr, pos) | Ranking page (pos) | Change |
| --- | --- | --- |
| drain cleaning (621, 57); drain cleaning services (188, 67); sewer line cleaning (194, 40) | /drain-cleaning-winnipeg (60 / 67 / 45) | Title "Drain Cleaning Services Winnipeg \| Clogged Drains 24/7", meta, H2 "Drain Cleaning Services for Every Drain...", "drain and pipe cleaning" + exact-anchor link to sewer line cleaning page |
| drain cleaning winnipeg (439, 28); sewer cleaning winnipeg (204, 36); sewer drain cleaning winnipeg (101, 34); pipe cleaning winnipeg (97, 36); basement floor drain cleaning winnipeg (190, 23) | / (32-40), cost guide (20-25), emergency guide (17-20) | Homepage hub sentence with exact anchors "basement floor drain cleaning", "sewer cleaning in Winnipeg", "drain and pipe cleaning" |
| sewer cleaning winnipeg; sewer drain cleaning winnipeg | /main-sewer-line-unclogging-winnipeg (61) | H2s "Sewer Cleaning in Winnipeg: ...", "How Our Sewer Drain Cleaning Works" |
| emergency drain cleaning (338, 39); emergency plumber winnipeg (125, 28); 24 hour plumber winnipeg (109, 27) | emergency guide post (26 / 17) and /emergency-drain-plumbing-winnipeg (28-74) | Service page H2s "Emergency Drain Cleaning in Winnipeg, 24/7", "24 Hour Plumber in Winnipeg: ..."; guide H2 adds "24 Hour Plumber in Winnipeg" |
| plumbing repair (266, 49) | /plumbing-services-winnipeg (49) | H1 + H2 lead with "Plumbing Repair"; meta |
| sump pump repair (657, 47); sump pump repair/replacement/maintenance/installation/winnipeg, emergency sump pump repair winnipeg | /sump-pump-repair-winnipeg (12-45) but /plumbing-services-winnipeg outranked it on repair (19.5 vs 29) and maintenance (26 vs 31) | Cannibalization fix: plumbing page H1, hero and meta no longer target sump pumps; hero links "sump pump repair in Winnipeg" to the sump page. Sump page meta adds replacement + maintenance |
| commercial drain cleaning (234, 39) | /restaurant-commercial-drain-cleaning-winnipeg (39) | Title restores exact phrase "Commercial Drain Cleaning Winnipeg \| Grease Lines 24/7"; H2 "Commercial Drain Cleaning Services..." |

Skipped: hydro jetting (139, 41) - owner does not offer it. Re-check these 20 queries on ~5 Jan 2027.

## Done on 16 Dec 2026: "People also ask" answers + reviews on every top page

- Pulled Google's "People also ask" questions (google.ca, 16 Dec) for the 20 striking-distance queries and answered 29 of them as FAQs on the page that ranks for each query, in the visible FAQ list and the FAQPage schema: sump pump repair (5), sump pump installation (2), drain cleaning (4), emergency (4), plumbing (3), commercial (3), sewer (3), basement floor drain (3), emergency guide (1), cost guide (2), homepage (2). Answers lead with the direct answer; no dollar figures; no jetting claims. Skipped off-topic PAA (duct cleaning, City sewer charge, "135 rule").
- Real Google reviews (2 per page) added to plumbing, commercial, basement floor drain, sump pump installation, the emergency guide and the cost guide (compact variant inside posts). Home and the 4 main service pages already had them (14 Dec). Still no Review/AggregateRating schema.
