## Goal

Make the site feel hand-crafted and editorial, not "vibecoded". Remove decorative gradients and add the missing career-emphasis content from your note.

## 1. Kill all gradients (site-wide)

- `src/styles.css`: replace `.gradient-text` with a plain solid color rule (uses `currentColor` / `--foreground`) so existing markup keeps working but renders flat. Remove any leftover gradient utility tokens.
- `src/routes/wim100.tsx`: replace `bg-gradient-to-br from-primary/10 to-foreground/5` portrait placeholder with a flat `bg-muted` block + thin border.
- Audit every route and shared component for `bg-gradient`, `from-`, `to-`, decorative blurs and oversized accent blobs — remove them. Headlines stay one weight, one color.

## 2. Minimalist pass

- Reduce visual noise: drop oversized rounded "pill" CTA backgrounds in favor of underlined link-style CTAs with a thin hairline; keep one solid dark button only where a primary action is essential (hero CTA, form submit).
- Tighten the palette to: paper background, near-black foreground, one muted gray, one single accent used sparingly (no fills, only thin rules and small marks).
- Remove background tints on bento tiles — use 1px hairline dividers instead of cards-with-fill.
- Reduce icon usage; let typography and whitespace do the work.
- Keep existing Urbanist/Epilogue type and the slower fade-in timing already in place.

## 3. Careers page rebuild (per your note)

Restructure `src/routes/careers.tsx` to actually emphasize what you wrote down:

1. **Hero** — short statement: "A career in mining is a career shaping the future."
2. **Career opportunities** — clean editorial grid of role families (Geology, Engineering, Sustainability, Operations, Commercial, Tech & Data) with one-line descriptions; each links to a featured open role.
3. **Real-life stories / "A day in the life"** — 3 long-form member profile cards (portrait + name + role + pull-quote + "Read her day" link). Static placeholder copy for now; structured so real interviews drop in later.
4. **Flexible career paths** — a simple non-linear path diagram (ASCII-style hairline graphic): site → corporate → consultancy → founder, showing lateral moves. Plain SVG, no gradient.
5. **Impact & purpose — environmental + future potential** — two-column statement: left = "The materials of the energy transition come from mining." right = stats (lithium, copper, cobalt demand by 2040) in large numerals, no chart chrome.
6. **Featured jobs** — keep the existing job list but strip card backgrounds; render as a typographic list with hairline separators and a single "View role" link per row.
7. **Footer CTA** — single text link "Join the WIM UK careers network →".

## 4. Light cleanup on other pages

- Replace every `<span className="gradient-text">…</span>` usage in `index.tsx`, `partners.tsx`, `wim100.tsx`, `global-outreach.tsx`, `events.tsx`, `education.tsx`, `media.tsx`, `components/site/Footer.tsx`, `components/site/PageHero.tsx` so the markup renders flat (handled centrally by the CSS change in step 1, no per-file text edits needed).
- Remove decorative background blobs / large accent shapes from `PageHero` and any section that has them; keep the animated hairline divider.

## Out of scope

- No new backend, CMS, or real job/profile data — placeholders only.
- No font or route changes.
- No changes to fade-in timing (already adjusted previously).
