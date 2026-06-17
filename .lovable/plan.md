# Media page — cleanup + link validity

## 1. Remove top-right intro text
In `src/routes/media.tsx`, clear the `intro` prop on `<PageHero>` so only the kicker, title and accent remain (matches the Careers page treatment).

## 2. Fix broken / wrong case-study links

I checked all six URLs. Three resolve, three don't:

| Card | Current URL | Status | Action |
|---|---|---|---|
| Everyday Respect — Rio Tinto | riotinto.com/…/everyday-respect | 200 OK | Keep |
| "Enough is Enough" — WA | direct PDF on parliament.wa.gov.au | 403 / unreliable | Swap to the committee landing page: `https://www.parliament.wa.gov.au/Parliament/commit.nsf/($All)/EF1DF1A3F5DF74A848258869000E6B32?opendocument=` |
| BHP Workplace Behaviour Report | bhp.com/…/reporting-suite | Broken / redirects away | Swap to BHP's official sexual-harassment page: `https://www.bhp.com/sustainability/safety-health/sexual-harassment`, retitle card to "Sexual Harassment — BHP" with summary about BHP publishing substantiated cases and prevention program |
| McKinsey — Why women are leaving mining | mckinsey.com/…/why-women-are-leaving… | Valid (bot-blocked from curl, opens in browser) | Keep |
| PwC — Mine 2023 | pwc.com/…/mine.html | 200 OK | Keep |
| EY — "a chance to grow" | ey.com/…/women-in-mining-can-a-chance-to-grow | 404 — that EY page no longer exists | Replace card with the EY × WIM UK study **"Has mining discovered its next great resource?"** (2016), hosted on IWiM: `https://internationalwim.org/iwim-reports/has-mining-discovered-its-next-great-resource/`. Update title, year (2016), kicker ("Industry Study"), summary, and source ("EY × WIM UK · hosted by IWiM"). |

## Out of scope
No changes to other pages, layout, styles, or the Careers work.

## Files touched
- `src/routes/media.tsx` (PageHero `intro` removed; two entries in the `STUDIES` array updated)
