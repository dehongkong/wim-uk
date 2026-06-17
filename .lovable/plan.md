# Slim down the top nav and resurface Internships + Scholarships

## Problem
The header currently lists 11 flat links (About, Team, WIM100, Partners, Events, Education, Global Outreach, News, Media, Careers, Contact) — it overflows on tablet and feels noisy. Careers and Media are real pages with content, but they shouldn't each occupy a top-level slot. Internships and Scholarships are buried two clicks deep under Education/Students.

## New top nav (6 items + Join Us button)
Group related pages into hover/tap dropdown menus. Each top-level label is also a clickable link to its landing page.

1. **About** ▾ — About, Team, Code of Conduct, Contact
2. **WIM100** ▾ — WIM100 overview, FAQs, Timeline, Partners
3. **Programmes** ▾ — Education (overview), **Internships**, **Scholarships & Students**, Career Guides, #WIMvoice, Careers in Mining, Global Outreach
4. **Events**  (single link)
5. **News & Media** ▾ — News archive, Media Hub, Galleries, Reports
6. **Join Us** (pill button → Contact)

Result: 5 menu labels + 1 CTA instead of 11 flat links. Every existing page stays reachable; nothing is deleted.

## Make Internships & Scholarships more visible
- **Top nav**: both appear inside the "Programmes" dropdown with a "Featured" badge/highlight at the top of the panel.
- **Homepage (`/`)**: promote the existing internship/scholarship callouts into a dedicated "Get involved as a student" band directly under the hero — two large side-by-side cards with imagery, deadline text and "Apply" CTAs, above the WIM100/Summer Drinks features.
- **Education page (`/education`)**: move the Internships and Scholarships cards to the top of the page (before Career Guides and #WIMvoice) and give them a coloured accent border so they read as primary.
- **Footer**: add an "Internships" and "Scholarships" link to the first footer column so they're one click from any page.

## Restore previous Careers and Media content
The current `/careers` and `/media` routes already exist with the full previous content (career routes-in, employer list, media hub sections). Nothing to rewrite — confirm both pages render unchanged and link to them from:
- "Programmes" dropdown → Careers in Mining
- "News & Media" dropdown → Media Hub
- Footer columns (already present)

## Files to change
- `src/components/site/Nav.tsx` — replace flat list with grouped dropdown menu (desktop hover + mobile accordion). Use a small headless implementation; no new deps.
- `src/routes/index.tsx` — add the student-opportunities band under the hero.
- `src/routes/education.tsx` — reorder cards so Internships + Scholarships come first with visual emphasis.
- `src/components/site/Footer.tsx` — add Internships + Scholarships shortcuts to the Education column.

## Out of scope
- No content rewrites on `/careers` or `/media` (they already hold the previous material).
- No route renames or deletions — all 26 routes remain.
- No new design system tokens; reuse existing `btn-pill`, `text-primary`, `border-rule`.
