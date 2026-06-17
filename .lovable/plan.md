## Problem

The current `BrandLogo` chain (Clearbit → Google favicon → wordmark) still produces blurry marks for many partners because:
- Clearbit (post-HubSpot) returns nothing for smaller UK orgs (Minerals Matter, British Gypsum, UK Mining Conference, etc.), so they fall through to a 16-32px favicon upscaled to 56px.
- Even when Clearbit has the brand, the PNG is rasterised at a fixed size and looks soft at retina.
- All logos render directly on the card background — transparent marks lose contrast and dark wordmarks disappear on dark surfaces.

## Plan

Keep `BrandLogo` as the single component and keep every existing partner. Only sharpen rendering. No content changes.

### 1. Per-brand high-res override map

Add `src/lib/brand-logos.ts` exporting a `domain → logoUrl` map of Wikimedia Commons SVG / official press-kit SVG URLs for the brands that currently look worst. Initial coverage (all stable Wikimedia URLs):

- angloamerican.com, glencore.com, ey.com, teck.com
- bcg.com, bmo.com
- gold.org (World Gold Council), imerys.com
- iod.com, fasken.com
- mining-journal.com / aspermont.com, live.ft.com (FT), lme.com
- mkango.ca, coppermark.org, internationaltin.org

SVGs scale losslessly at any size — this fixes the "blurry at 56-96px" issue for the brands users notice most.

### 2. New fallback chain in `BrandLogo`

Stages, in order, each with `onError` advancing to the next:

1. Override SVG from the map (if present for `domain`).
2. Logo.dev public CDN: `https://img.logo.dev/{domain}?token=pk_X-1ZO13GSgeOoUrIuJ6GMQ&size=256&format=png` — Logo.dev exposes a free public token in their docs; it returns sharp 256px PNGs and covers far more brands than Clearbit today.
3. Clearbit (`logo.clearbit.com/{domain}`) — kept as a third source since it still works for the majors.
4. Google `faviconV2` at `size=256`.
5. Typographic wordmark (current final fallback).

### 3. Display polish

Wrap the `<img>` in a white rounded tile (`bg-white rounded-xl p-3 shadow-sm`) sized to the requested `size`, with `object-contain` so:
- Transparent or dark logos remain legible on the dark partner cards.
- Different aspect ratios (wide wordmarks vs square marks) sit consistently.
- Padding prevents edge-clipping that currently makes some marks look cropped.

The `<span>` brand-name caption below stays unchanged.

### Out of scope

- No edits to `partners.tsx` data, ordering, copy, or section layout.
- No removal of any partner.
- No new dependencies, no secrets, no backend.

## Files

- new: `src/lib/brand-logos.ts`
- edit: `src/components/site/BrandLogo.tsx`
