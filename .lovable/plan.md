## Goals

1. Every site photo features women (mining/industry/professional contexts).
2. Homepage image stops feeling like a random banner — integrated into a meaningful section instead.
3. ~75% of user-facing pages carry at least one photo.
4. No image URL repeats anywhere on the site.

## Page coverage audit

User-facing content pages (excluding legal/utility: privacy, terms, code-of-conduct, contact, news.$slug template): ~22 pages.
Target: 75% → ~17 pages with a photo.

Currently with photos (8): index, about, events, students, internships, global-outreach, wim100, wimvoice.
Need to add photos to ~9 more pages.

## Changes

### 1. Audit & swap existing photos for women-focused ones
Review each current image and replace any that aren't clearly women-led with a unique Unsplash photo of women in mining / lab / fieldwork / boardroom / classroom contexts. Keep `about` (women collaborating) and `wim100` (woman portrait) as-is — they already qualify.

Replace where the subject isn't clearly a woman:
- `events.tsx` — woman speaking on stage at a conference
- `students.tsx` — female student in lab/field gear
- `internships.tsx` — young woman professional in workplace
- `global-outreach.tsx` — woman engineer on-site (hard hat)
- `wimvoice.tsx` — woman speaking at a podium/keynote

### 2. Homepage redesign (remove isolated banner)
Drop the standalone hero image. Instead, integrate a portrait-style photo of a woman engineer/geologist into the **"Five pillars / What we do"** section as a side-by-side layout (image left, text right), so it reads as editorial content rather than decoration. Uses a distinct image not used elsewhere.

### 3. Add photos to additional pages (one unique image each)
Each placed as a side-by-side `grid lg:grid-cols-12` block matching existing pattern (`overflow-hidden rounded-2xl border border-rule`):

- `team.tsx` — women in a team meeting
- `partners.tsx` — woman shaking hands / partnership moment
- `education.tsx` — woman lecturer / student in classroom
- `careers.tsx` — woman professional in mining workwear
- `career-guides.tsx` — woman reading/working at desk
- `case-studies.tsx` — woman leader portrait
- `media.tsx` — woman being interviewed / on camera
- `news.tsx` — woman journalist / newsroom
- `reports.tsx` — woman analyst reviewing documents
- `galleries.tsx` — already photo-heavy by nature; verify and add a hero woman photo if missing

After this: 17–18 of ~22 pages have photos (~77%).

### 4. No-duplicates guarantee
Maintain a single source-of-truth list of Unsplash photo IDs used. Each ID appears in exactly one route file. I'll verify with `rg "images.unsplash" src/routes/` after edits — every match must be unique.

## Technical notes

- All images: Unsplash, `?w=1200&q=80&auto=format&fit=crop`, `loading="lazy"` (except homepage which stays `eager`).
- Alt text describes the woman/subject for accessibility.
- New side-by-side blocks follow the existing pattern already used in `about`, `events`, `wim100`, etc., so styling stays consistent.
- No layout/business-logic changes — purely presentational additions.
