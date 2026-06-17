## Problem

The current photos are generic studio portraits (often cropped to half-face) and have nothing to do with mining. Need: **women in mining contexts**, **full face visible**, **unique per page**.

## Approach

### 1. Source mining-context photos of women
Search Unsplash specifically for women in: hard hats, hi-vis vests, on mine sites, in core/sample labs, geologists in the field, engineers reviewing site plans, women operating heavy equipment, women in workshop/refinery settings. Studio "businesswoman" headshots are out — those are the "mugshots" the user is rejecting.

For each candidate Unsplash ID I'll:
- Fetch the raw image first with `curl` and inspect with `image_tools--zoom_image` to confirm: (a) it's a woman, (b) face is fully in frame, (c) clear mining/industrial context.
- Only use IDs that pass all three checks. Discard the rest.

### 2. Framing so faces aren't cropped
- Use `object-cover` with `object-[center_top]` or `object-center` based on where the subject sits in each photo.
- Use a less tall container (e.g. `aspect-[4/3]` or `h-[340px]`) instead of forcing very wide crops that chop heads.
- For images where the woman is off-centre, add `object-[position]` Tailwind arbitrary values per image.

### 3. Pages to update (all 17 currently with photos)
Replace every image on: index (news cover), about, wim100, events, students, internships, global-outreach, wimvoice, team, partners, education, career-guides, case-studies, media, news, reports, galleries. Each gets a unique mining-context woman photo.

### 4. Verification step (non-skippable)
After edits, take browser screenshots of each affected page at the current mobile viewport and at desktop, then `image_tools--zoom_image` onto the photo region to confirm full face + mining context. If any photo fails the check, swap it and re-verify before declaring done.

### 5. Update alt text
Alt text describes the actual scene (e.g. "Woman geologist inspecting drill core on site") — not generic "woman professional".

## Out of scope
- No layout changes beyond image src, alt, height/object-position.
- No new pages, no copy changes.
