## Goal
Re-check every photo currently used on the site to confirm it (a) matches the page's topic and (b) renders without awkward cropping or load failures, then replace any that fail either test.

## Step 1 — Audit
Inventory of `<img>` usage by page (all Pexels-hosted, lazy-loaded, `object-cover`):

| Page | Current photo subject | Topic fit |
|---|---|---|
| `/` (index) | Woman geologist underground in PPE | ✅ fine |
| `/about` | Members collaborating | ✅ fine |
| `/wimvoice` | **Woman at desk with sticky notes** | ❌ unrelated to "boardroom → keynote / speakers" + crops badly (subject's mouth cut off in the cropped frame the user attached) |
| `/education/history-of-women-in-mining` | Modern hi-vis engineer | ❌ page is historical (1842 Act, pit brow lasses, wartime) — modern PPE photo is jarring |
| `/partners`, `/join`, `/global-outreach`, `/galleries`, `/wim100`, `/career-guides`, `/events`, `/case-studies`, `/education`, `/team`, `/media`, `/reports`, `/internships`, `/students`, `/news` | Various site / lab / PPE photos | Need a live browser pass to confirm each loads and isn't awkwardly cropped on desktop + mobile |

I'll open each route in the in-tool browser at desktop (1366) and mobile (390) widths, screenshot the hero photo, and flag any that 404, look stretched, mis-crop the subject (face cut off, important content out of frame), or are off-topic.

## Step 2 — Fix the known offenders

**`/wimvoice`** — swap the sticky-notes image for a photo of a woman speaking on stage / at a podium / on a panel (matches "From boardroom to keynote"). Update `alt` to describe a speaker presenting.

**`/education/history-of-women-in-mining`** — replace the modern hi-vis photo with an archival / heritage-style image (historical coal pit, pit brow women, or a black-and-white industrial heritage scene). If no suitable Pexels match exists, fall back to a neutral textural image (coal seam, lamp, headframe silhouette) rather than a modern PPE shot. Update `alt` accordingly.

## Step 3 — Fix anything else the audit surfaces
For each additional photo the browser pass flags:
- If the image is broken/404 → swap to a working Pexels URL on the same theme.
- If it's cropped badly (e.g. `object-top` chopping a face) → change `object-position` (usually `object-center` or `object-[50%_30%]`) or pick a portrait-oriented source.
- If it's off-topic → replace with a Pexels photo that matches the page's actual subject; keep alt text descriptive and specific.

## Out of scope
- No copy, layout, routing, or SEO changes.
- No new image assets committed to the repo — continue using remote Pexels URLs to stay consistent with the existing pattern.
- Logos, OG images, and career-card thumbnails (`src/assets/careers/*`) aren't part of this pass unless the audit shows one is broken.

## Technical notes
- All hero images live in route files as a single `<img>` inside a `<figure class="rounded-2xl border border-rule overflow-hidden">`; edits are localised to the `src=`, `alt=`, and (where needed) the `object-position` / height classes on that one element.
- Verification after each fix: re-open the route in the browser tool at desktop + mobile widths and screenshot to confirm the new photo is on-topic and well-framed.
