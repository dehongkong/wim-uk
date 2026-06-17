## Plan

1. **Stop using favicon-style logo fetching for partner cards**
   - Update the partner-logo component so it can render curated SVG/asset logos first, instead of blurry external favicon images.
   - Keep a text fallback only when a proper logo is unavailable.

2. **Add sharp logo overrides for the visible partner list**
   - Start with the logo called out in the screenshot: **British Gypsum**.
   - Add curated SVG-style logo data/markup for other partner logos that currently render blurry from the generic fetcher.
   - Keep each logo centered, fully visible, and sized consistently within the grid.

3. **Fix partner links while touching the data**
   - Ensure each partner logo links to the real partner website where known, including British Gypsum.
   - Avoid linking logo cards to irrelevant/profile/mugshot-style sources.

4. **Verify the partners page visually**
   - Check the `/partners` page after implementation and confirm the logos are no longer soft/pixelated at the displayed size.

## Technical notes

- Files expected to change: `src/components/site/BrandLogo.tsx` and `src/routes/partners.tsx`.
- No backend, database, or new form logic needed.
- I will not embed the uploaded screenshot as a site asset; it is only a reference for the blurriness issue.