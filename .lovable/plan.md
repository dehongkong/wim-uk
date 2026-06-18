## 1. Logo + favicon

- Upload the attached `top-logo-retina.png` to Lovable Assets and reference it from the site header (`src/components/site/Nav.tsx`) — replace the current `<Mark />` SVG monogram + stacked "Women / in Mining" wordmark with a single `<img>` of the new logo (height ~36px, alt "Women in Mining UK"). Keep link to `/` and the sticky header layout untouched.
- Generate a square favicon containing **only** the W/M monogram (no words), upload via `lovable-assets`, and wire it in `src/routes/__root.tsx`:
  - `<link rel="icon" type="image/png" sizes="32x32" …>`
  - `<link rel="icon" type="image/png" sizes="192x192" …>`
  - `<link rel="apple-touch-icon" sizes="180x180" …>`
- Footer wordmark text stays as-is (it's plain type, not the logo). No change to copy or routes.

## 2. Photos must show an action, not just a portrait

Audit every hero/section photo on the site and, where the subject is static (posed portrait, headshot, "standing wearing PPE"), swap for a Pexels photo of the same kind of person **performing a recognisable mining-relevant action** — sorting/picking ore, swinging a hammer, operating equipment, surveying with a Brunton/total station, inspecting core, etc. Update `alt` text to describe the action.

Known offenders (from the attached screenshots) to fix first:

| Page | Current | Replace with |
|---|---|---|
| `/global-outreach` (or wherever the artisanal-mining woman in headscarf appears) | Woman crouched on rocks, no visible task | Artisanal/small-scale miner actively **breaking, sorting or washing ore** with hand tools |
| `/partners` (ARUP-style yellow-vest portrait) | Engineer smiling at camera, hands not visible | Female engineer **on site doing something** — reading drawings, using a tablet/total station, inspecting steelwork, supervising a crew |
| Any other route hero that is a pure portrait | — | Action shot in same theme |

Pages to re-audit in this pass: `index.tsx`, `about.tsx`, `partners.tsx`, `global-outreach.tsx`, `team.tsx`, `careers.tsx`, `internships.tsx`, `students.tsx`, `career-guides.tsx`, `wim100.index.tsx`, `wimvoice.tsx`, `media.tsx`, `events.tsx`, `galleries.tsx`, `case-studies.tsx`, `reports.tsx`, `news.tsx`, `education_.history-of-women-in-mining.tsx`. The history page's archival pit-brow photo stays (historical context = the action).

For each replacement: keep the existing `<figure>`/`<img>` structure, swap `src` to a working Pexels URL whose thumbnail clearly shows the action, set `object-position` so hands/tools aren't cropped, and rewrite `alt` to name the action ("Field geologist logging drill core", "Surveyor using a total station on a quarry bench", etc.).

## Out of scope

No layout, copy, routing, SEO, or component-API changes. Footer wordmark text unchanged. No new pages.

## Verification

After edits, open each changed route in the in-app browser at desktop + mobile widths and screenshot to confirm (a) the new logo renders crisply in the header, (b) the favicon appears in the tab, (c) every replaced photo shows a clear action and isn't awkwardly cropped.
