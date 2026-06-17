# Why the cards are blank

`BrandLogo` fetches `https://logo.clearbit.com/{domain}`. Clearbit's free Logo API was deprecated and now returns errors/CORS failures for most domains, so the `<img>` fails silently and only the small ALL-CAPS fallback wordmark renders under the company name — that's what you see in the screenshot.

Relying on a third-party logo CDN (Clearbit, Brandfetch, Google favicons) is fragile and, frankly, looks vibecoded when half the cards render and half don't. We'll drop the external dependency entirely.

# Fix

Rewrite `src/components/site/BrandLogo.tsx` to render a purely typographic brand mark — no network calls, no broken images, deterministic across every card:

- A large monogram (1–2 letters derived from the brand name, e.g. `RT` for Rio Tinto, `AA` for Anglo American, `BHP` stays `BHP`) set in the display font, heavy weight, tight tracking.
- A thin hairline rule under it.
- The full wordmark in the small uppercase `kicker` style beneath.

Layout inside each card stays the same; the component just guarantees something visible and on-brand for every entry. This keeps the editorial, minimalist direction and removes the "broken image" feel.

# Files touched

- `src/components/site/BrandLogo.tsx` — rewrite (remove `useState`, remove `<img>`, remove Clearbit URL; export same props so partners/careers/education pages keep working unchanged).
- `src/routes/partners.tsx` — remove the duplicate `<span>{b.name}</span>` label under the logo so the wordmark isn't shown twice (BrandLogo now includes it).

No other pages need edits; `careers.tsx` and `education.tsx` consume `BrandLogo` via the same prop shape.

# Out of scope

- No new dependencies, no logo CDN, no SVG asset files. If you later want real brand SVGs we can add them per-brand to `src/assets/logos/` and switch the component to look them up — happy to do that as a follow-up if you want pixel-perfect logos.
