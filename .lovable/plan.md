Pull the real content from womeninmining.org.uk into the site so the pages stop relying on invented copy. No new top-level routes — everything slots into existing pages so the nav stays the same. All external links go to the real WIM UK URLs.

## 1. Events page — replace invented events with the real calendar

`src/routes/events.tsx`

- Replace the "Featured / Next Up — Annual Dinner 2026" hero with the real next-up event: **WIM UK Summer Drinks Reception** — 8 July 2026, 6:00–8:00 PM, Bird & Bird LLP, 12 New Fetter Lane, London EC4A 1JP. RSVP link → `https://www.eventbrite.com/e/1980174314680?aff=oddtdtcreator`. Detail page link → `https://www.womeninmining.org.uk/event/women-in-mining-uk-summer-drinks-reception-2026/`.
- Replace the `EVENTS` array with the real items currently published:
  - **Summer Drinks Reception** — 8 Jul 2026 · Bird & Bird LLP, London.
  - **UK Mining Conference in Cornwall** — 10–11 Jun 2026 · Cornwall (link `https://ukminingconference.co.uk/apply-to-participate/`, partner of WIM UK).
  - Keep Annual Dinner / IWD Breakfast / Mentorship Launch as "Save the date" placeholders only if we keep them — otherwise drop them. Default: drop, since they are not on the real site.
- Add a small "Event enquiries → help@womeninmining.org.uk" line at the bottom of the events list, matching the source site.

## 2. Education page — add the real St Andrews scholarship and an internships block

`src/routes/education.tsx`

- Update the `SCHOLARSHIPS` table so one entry reflects the real, currently-open call: **MSc in Applied Environmental Sciences, University of St Andrews — WIM UK Award**, applications close **16 June**, link `https://www.st-andrews.ac.uk/study/scholarships/scholarships-catalogue/postgraduate-scholarships/environmental-science-msc-awards---women-in-mining-wim-uk/`. Keep the other scholarship rows as program-level descriptions.
- Add a new **"Internship Blogs"** section under the scholarships block (3-card grid) with the three real recent posts:
  - *WIM UK 2025 Summer Internship at Circulor — Iris Aïcha MacMillan Baker* → `https://www.womeninmining.org.uk/2025-summer-internship-at-circulor-iris-aicha-macmillan-baker/`
  - *WIM UK 2025 Summer Internship at the International Tin Association — Defne Abali* → `https://www.womeninmining.org.uk/2025-summer-internship-at-international-tin-association-defne-abali-2/`
  - *WIM UK 2024 Summer Internship at The Copper Mark — Emily Falconer* → `https://www.womeninmining.org.uk/women-in-mining-uk-2024-summer-internship-at-the-copper-mark-emily-falconer/`
  Each card: host org, intern name, year, 1-line excerpt from the source, "Read more" → original URL.

## 3. Home page — add Latest News + image-credit partner strip

`src/routes/index.tsx`

- Add a small **Latest News** section near the bottom with the real headline: *"Women in Mining UK announces Strategic Partnership with Minerals Matter"* (25/03/2026) → `https://www.womeninmining.org.uk/women-in-mining-uk-announces-strategic-partnership-with-minerals-matter-2/`.
- Add a thin "Image courtesy of" credit strip listing the partner names shown on the original homepage hero: **De Beers, Implats, Glencore, OZ Minerals, Anglo American, Kenmare Resources** — text-only chips (no logos, to avoid trademark images we don't have rights to).

## 4. Footer — real socials + real contact email

`src/components/site/Footer.tsx`

- Wire the social list to real URLs:
  - Twitter → `https://twitter.com/wim_uk`
  - LinkedIn → `https://www.linkedin.com/company/11065163`
  - Facebook → `https://www.facebook.com/WomenInMiningUK`
  - Instagram → `https://www.instagram.com/women_in_mining_uk/`
  - Add **YouTube** → `https://www.youtube.com/channel/UC0b99rijUmuvr7W7SMgyKlw/`
- Replace the "Join Women in Mining" CTA link `href="#"` with the real registration page `https://www.womeninmining.org.uk/register/`, and add a small "Already a member? Log in" link → `https://www.womeninmining.org.uk/login/`.
- Add a `mailto:help@womeninmining.org.uk` general-enquiries line.

## Out of scope

- No new routes / nav changes.
- No new images uploaded (the original site's partner hero photos are third-party; we list credits as text only).
- No changes to Careers, Media, WIM100, Partners, Global Outreach beyond what's listed above.
- No backend / Cloud changes.

## Technical notes

- All new links use `target="_blank" rel="noopener noreferrer"`.
- New sections re-use existing components (`Kicker`, `PageHero`, motion patterns) so styling stays consistent — no new design tokens.
