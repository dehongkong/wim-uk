## Goal
Slow down the motion entrances so they feel more deliberate, and build out the remaining nav sections so the whole site (not just About) is redesigned in the Circe-inspired editorial style.

## 1. Slower fade-ins (global motion pass)

Adjust the existing motion in `src/routes/index.tsx`:
- Bump base `duration` from 0.8–0.9s → **1.1–1.3s**.
- Bump entrance `delay` baseline by **+0.15s** (hero kicker 0.2s, headline 0.35s, side paragraph 0.6s, hero image 0.7s).
- Bento tile stagger: `delay: 0.15 + i * 0.12` (was `i * 0.08`).
- Keep `ease: [0.16, 1, 0.3, 1]`.

Apply the same timing scale to every new page below so the site feels consistent.

## 2. New routes (one file per section)

Add these route files under `src/routes/`, each with its own `head()` metadata (title + description + og:title + og:description), reusing the shared `TopBar`, `Nav`, `Footer`, `Kicker` patterns from the About page. To avoid duplication I'll extract those into `src/components/site/`:

- `src/components/site/TopBar.tsx`
- `src/components/site/Nav.tsx` (active-link state via `useRouterState`)
- `src/components/site/Footer.tsx`
- `src/components/site/Kicker.tsx`
- `src/components/site/PageHero.tsx` (asymmetric 8/4 hero + animated divider, takes `kicker`, `title`, `accent`, `intro`)

New route files:

| Route | File | Content blocks |
|---|---|---|
| `/partners` | `partners.tsx` | PageHero + tiered partner logo bento ("Principal", "Strategic", "Supporting") + "Become a partner" CTA card |
| `/wim100` | `wim100.tsx` | PageHero + intro on the 100 Global Inspirational Women publication + bento grid of 6 sample profiles (portrait + name + role + country) + download/past-editions CTA |
| `/global-outreach` | `global-outreach.tsx` | PageHero + world-regions bento (Africa, Americas, Asia-Pacific, Europe) + sister-chapter list |
| `/events` | `events.tsx` | PageHero + featured upcoming event card + alternating zig-zag list of upcoming events (date chip, title, location, CTA) + past events strip |
| `/education` | `education.tsx` | PageHero + 3 programme cards (Schools, Universities, Bursaries) + scholarship CTA |
| `/careers` | `careers.tsx` | PageHero + "Why mining" bento + featured jobs list (mock) + employer CTA |
| `/media` | `media.tsx` | PageHero + featured article (large) + magazine-style article grid + press contact card |

All pages end with the shared `Footer` and the existing pill CTA style.

## 3. Refactor `index.tsx`
- Replace inline `TopBar`, `Nav`, `Footer`, `Kicker` with imports from `@/components/site/*`.
- Keep all current About content; just rewire imports and bump the motion timing.

## 4. Nav active state
`Nav` reads `useRouterState({ select: s => s.location.pathname })` and maps each nav label to a route. Active link gets `text-primary`.

| Label | Route |
|---|---|
| About WIM UK | `/` |
| Partners | `/partners` |
| WIM100 | `/wim100` |
| Global Outreach | `/global-outreach` |
| Events | `/events` |
| Education | `/education` |
| Careers | `/careers` |
| Media | `/media` |

## 5. Per-page imagery
Generate one editorial hero/feature image per new page (7 images, ~1400×900, grayscale-friendly photography of mining sites, conferences, classrooms, etc.) under `src/assets/`. Partner/WIM100 logos and portraits use neutral SVG placeholders to keep the build fast — content can be swapped later.

## Out of scope
- No backend, auth, or CMS — content is static placeholder copy in the style of the original WIM UK site.
- No new design tokens; existing palette + Urbanist/Epilogue typography stays as-is.
