# Plan

## 1. Remove doubled-up section dividers

Across all routes, adjacent sections currently stack `border-t` + `border-b` + `border-y` rules, producing visible double hairlines and extra vertical padding. I'll do a sweep of the route files (`careers`, `media`, `partners`, `education`, `events`, `global-outreach`, `wim100`, `index`) and:

- Keep at most one rule between any two sections (use only `border-t` on the lower section, drop `border-b`/`border-y` from the one above).
- Trim `py-24`/`py-32` to `py-16 lg:py-20` where two heavy sections meet so the gap stops feeling cavernous.

## 2. Career Opportunities — restyle the 12 tiles

Currently the grid uses `gap-px` on a `bg-rule` background, which welds the tiles into one slab. New treatment:

- Replace with real spacing: `grid ... gap-5 lg:gap-6`, no shared background.
- Each tile becomes its own card: `rounded-2xl overflow-hidden border border-rule bg-card shadow-sm`.
- Interactive polish (Gen Z / Gen Alpha appeal, still professional):
  - Hover: lift (`-translate-y-1`), shadow grows, image `scale-[1.04]`, an accent underline sweeps under the title.
  - Tap (mobile): `active:scale-[0.98]` for tactile feedback.
  - Small rounded number chip (01–12) in the corner instead of plain kicker text.
  - "Explore →" pill that fills with foreground colour on hover.
- Image area keeps `aspect-[4/3]`, `rounded-t-2xl`, lazy-loaded.

## 3. Career popup — stories + fixed image + better close target

Data model gains a `stories` field per category (1–2 short real-style vignettes of women in that role, each paired with a supporting stat and source). Examples:

- Geology: Dr. Mariam Mokansi, exploration geologist profiled by WIM UK / Mining Magazine — alongside IEA lithium demand stat.
- Engineering: Anglo American's Hilary Mercer (Quellaveco project lead) — alongside Anglo's 26 % female workforce stat.
- Tech: Rio Tinto's autonomous-haulage program led in part by women engineers (Gudai-Darri) — alongside McKinsey +30 % productivity stat.
- Leadership: Duncan-style profiles drawn from the public WIM100 list (e.g., Liz Gallagher, Deshnee Naidoo) — alongside WIM100 figures.

(All names/quotes will be drawn from public, citable sources — WIM UK site, WIM100, company sustainability reports, mainstream press. Anything I'm not confident is on the public record gets cut.)

Dialog layout fixes:

- Replace `max-w-2xl p-0` with `max-w-3xl p-0 sm:rounded-2xl` and constrain total height: `max-h-[90vh] grid grid-rows-[auto_1fr]`.
- Image row becomes `aspect-[21/9]` (shorter) so the built-in `X` close button at `top-4 right-4` sits over the image edge, clearly visible and clickable. Add a subtle dark gradient under the X for contrast.
- Body row becomes the scroll container (`overflow-y-auto`), not the whole dialog — the X never scrolls away.
- New "Voices from the field" section above "The facts": each story is a rounded card with a short quote, the woman's name + role + employer, and the supporting stat with citation.

## 4. Category images — every image must show at least one visible woman

Re-generate the 12 images in `src/assets/careers/` with prompts that explicitly require "a woman professional, face visible, in [setting]", professional photography, neutral palette to fit the bland/clean aesthetic. Filenames stay the same so imports don't change.

## 5. Media page — real research, 3-in-a-row, narrow cards

Replace the current fake `ARTICLES` array with a curated list of real, publicly available research/case studies documenting discrimination against women in mining. Each entry gets a short summary (1–2 lines) and a working link. Initial set (final list confirmed during build, all already public):

1. **PwC — Mine 2023: Diversity in Mining** — annual benchmark showing women still <15 % of mining-company boards globally.
2. **McKinsey — Why women are leaving the mining industry, and what mining companies can do about it (2021)** — survey of 1,000+ women; quantifies harassment, advancement and attrition gaps.
3. **EY — Women in mining: a chance to grow** — sector survey on harassment, pay and progression.
4. **Rio Tinto — Everyday Respect report (Elizabeth Broderick, 2022)** — independent external review; 21 women reported actual or attempted rape/sexual assault over 5 years.
5. **BHP — Workplace behaviour report (2024)** — disclosed sexual-harassment substantiated cases; first major to publish.
6. **ICMM / WIM UK — Gender diversity in mining benchmark** — UK-specific board / executive figures.

Layout:

- Drop the "Featured" hero card and the secondary CTA stays as-is.
- Single research section: `grid grid-cols-1 md:grid-cols-3 gap-6`, cards are `rounded-2xl border border-rule bg-card p-7`, taller-than-wide (`min-h-[420px] flex flex-col`).
- Each card shows: kicker (Report / Review / Survey), year, **title**, 2-line summary, source/publisher, and "Read →" link opening the source in a new tab.
- All three visible side-by-side from `md:` up; on mobile they stack but each stays narrow.

## Technical notes

- Files touched:
  - `src/routes/careers.tsx` — grid restyle, dialog restructure, `stories` data.
  - `src/assets/careers/*.jpg` — regenerate 12 images via `imagegen--generate_image` (premium not needed, faces only).
  - `src/routes/media.tsx` — replace articles, restructure layout, remove featured hero.
  - All route files — divider/padding sweep (small edits only).
- No new dependencies, no backend changes.
- No changes to navigation, footer, hero component or design tokens.

## Out of scope

- Restyling other pages beyond the divider/padding sweep.
- Building a CMS for research items (hard-coded array, like today).
- Translating image regeneration into the popup hero crop — same image used in tile and dialog.
