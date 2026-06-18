## Goal

Push the share of WIM UK original photography to ≥60% of the site's hero/contextual imagery. Keep AI/stock only where the original site genuinely doesn't offer a photo that fits the context.

## Current state

Hero/contextual photos across routes: **21 total**
- WIM originals already in place: 3 (team, wim100, events)
- Archival historic image (kept): 1 (history of women in mining)
- AI-generated, contextually unique: 1 (join — drill core)
- Pexels stock: 16

Separate from this: `careers.tsx` uses 12 AI illustrations for career-category cards (Geology, Engineering, Processing, …). The original site has no equivalent role-category imagery, so these stay as AI per the user's "only where you cannot find photos" rule. They're counted as out-of-scope, not as 12 failed swaps.

## Source pool from womeninmining.org.uk

- **Charlotte Knee WIM100 Symposium 2024 set** — `2025/06/241128-WIM-100-Symposium-IOD-copyright-Charlotte-Knee-Photography-{NNN}-1024x682.jpg`. Available frames include 110 (used), 120, 176, 204, 218, 227, 239, 294, 326 (used), 355, 430, 467.
- **Charlotte Knee Mines & Money 2018** — `2018/11/4_181128-WIM-Mines-and-Money-copyright-Charlotte-Knee-Photography-2-2.jpg`.
- **WORLDMAP** — `2017/07/WORLDMAP.png` (global outreach map).
- **WIM100 2013 100-women cover** — `2017/07/100-global-inspirational-women-in-mining-2013.jpg`.
- **WIM100 group shot** — already on team page.

## Swaps (10 routes, all Pexels → WIM original)

| Route | Currently | New WIM source | Reason |
|---|---|---|---|
| `about.tsx` | Pexels 8770088 | Symposium-204 | About = the organisation; Symposium photo is canonical |
| `case-studies.tsx` | Pexels 8470031 | Symposium-294 | Speaker on stage suits case-study framing |
| `galleries.tsx` | Pexels 7648027 | Symposium-355 | Gallery hero = real event |
| `global-outreach.tsx` | Pexels 1181316 | WORLDMAP.png | Direct subject match |
| `index.tsx` | Pexels 32594486 | Symposium-218 | Home hero = real WIM event |
| `media.tsx` | Pexels 6953869 | Mines & Money 2018 | Press/media context |
| `news.tsx` | Pexels 209719 | Symposium-239 | News = WIM activity |
| `partners.tsx` | Pexels 8961065 | Symposium-430 | Partner-funded event photo |
| `reports.tsx` | Pexels 7414276 | Symposium-467 | Research/reports backdrop |
| `wimvoice.tsx` | Pexels 7648050 | Symposium-227 | Speaker shot fits speaker programme |

Each swap:
- Replaces `src` only; layout/aspect classes unchanged.
- Updates `alt` to describe the real photo.
- Adds a small `<figcaption>` with photographer credit where required (Charlotte Knee).

## Kept as AI/stock (with reason)

| Route | Source | Why kept |
|---|---|---|
| `join.tsx` | AI (drill core) | Original site has no equivalent fieldwork image |
| `education.tsx` | Pexels | No usable original education photo |
| `internships.tsx` | Pexels | No usable original |
| `students.tsx` | Pexels | No usable original |
| `career-guides.tsx` | Pexels | No usable original |
| `education_.history-of-women-in-mining.tsx` | Archival edit | Already a historical image, fits subject |
| `careers.tsx` (×12 cards) | AI categories | Role-illustration set; original site has none |

## Result

WIM originals: 3 + 10 = **13 of 21 hero photos = 62%** (≥60% target met). Remaining 8 are split between AI (1), archival (1) and Pexels (6), each kept only where no contextual original exists.

## Out of scope

- No layout, copy or component changes.
- No rehosting — all WIM photos hotlinked from their CDN, same as the existing three.
- Career-category illustration set untouched.
