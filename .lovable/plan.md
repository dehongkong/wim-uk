# Why the cards show initials

The last revision swapped the broken Clearbit `<img>` for a typographic monogram — so every card now reliably shows letters like `NE`, `VA`, `AN` instead of an actual brand mark. You want the real logos, like the live `womeninmining.org.uk` reference.

The hard constraint: there is no free, reliable, no-key logo CDN any more. Clearbit's Logo API was deprecated, Brandfetch's CDN requires a client ID, logo.dev requires a token, and Google's favicon service only returns 16–128px favicons (not wordmarks). So to match the reference, the logos have to live in the repo as real assets.

# Plan — bundle real logos as local assets

1. **Add an `src/assets/logos/` directory** with one SVG (preferred) or PNG per partner, sourced from each company's official press/brand page or Wikimedia Commons. Filenames match a slug: `rio-tinto.svg`, `bhp.svg`, `anglo-american.svg`, `glencore.svg`, `newmont.svg`, `vale.svg`, `antofagasta.svg`, `teck.svg`, `first-quantum.svg`, `barrick.svg`, `srk.svg`, `wood-mackenzie.svg`, `kpmg.svg`, `ey.svg`, `imperial.svg`, `cru.svg`, `hatch.svg`, `fasken.svg`.
2. **Rewrite `src/components/site/BrandLogo.tsx**` to take a `logo` import (`string` URL from Vite) plus `name` for the alt text, and render a single centred `<img>` with `max-h` constraint, `object-contain`, grayscale-off (logos display in full colour, as on the reference site). Remove all monogram/wordmark/initials code.
3. **Update `src/routes/partners.tsx**` to import each logo and pass it to `BrandLogo`. Brand list becomes `{ name, logo }` instead of `{ name, domain }`. Card layout stays the same (typographic grid with hairline rules), just with a real logo inside.
4. **Update `src/routes/careers.tsx**` and any other consumer (`education.tsx` if it uses `BrandLogo`) to the same new `{ name, logo }` shape, or fall back to text-only if a particular employer doesn't have a bundled logo.

# What I need from you before building

I can source logos two ways — please pick one:

- **A) I download them now** from each company's official brand/press page and Wikimedia Commons and commit them. Fast, but a few may be lower quality if the company doesn't publish a clean SVG. (No copyright issue — these are publicly distributed corporate marks used here to identify the partner, same usage as the reference site.)

# Out of scope

- No logo CDN with API keys (Brandfetch, logo.dev) — adds a secret and an external dependency for something that should be static.
- No change to the card layout, tier structure, or surrounding copy.