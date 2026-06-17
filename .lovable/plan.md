## Goal
Bring design patterns from the **Circe AI Launch** project ([open](/projects/7e6439ce-4f61-4de4-a9c3-bb91b5a3585d)) into the existing WIM UK About page — keep WIM's content, royal-blue palette and Urbanist/Epilogue typography; adopt Circe's composition, motion and component styling.

## Patterns to port from Circe

1. **Editorial asymmetric hero** — 8/4 grid: kicker (small horizontal line + uppercase tracked label) + oversized headline on the left, short supporting paragraph on the right, animated divider line that grows on scroll. Replaces the current single-column hero block.
2. **Gradient text accent** — `gradient-text` utility on the key headline phrase (e.g. "mining & metals") using a primary→accent linear gradient, instead of the current italic serif treatment.
3. **Bento "What We Do" grid** — varied tile sizes (large tiles for items 1 & 4, standard for 2 & 3), each with a huge faded step-number watermark in the corner, icon chip, title with muted subtitle. Replaces the current 5-column pillars grid.
4. **Premium card + hover lift** — `border-border/60`, `rounded-2xl`, subtle shadow, `-translate-y-1.5` on hover with shadow bump. Applied to bento tiles and the Founded/quote card.
5. **Pill primary button with glow** — `rounded-full`, soft primary-tinted shadow that intensifies on hover, lift on hover. Replaces the current square uppercase buttons for primary CTAs (Join, Read the Research). Secondary CTAs keep the bordered style.
6. **Framer Motion entrances** — fade + slide-up on hero headline, staggered fade-in-up on bento tiles with `whileInView` + `viewport={{ once: true }}`, animated divider line driven by `useScroll`.
7. **Section rhythm** — adopt Circe's `section-padding` (py-24 px-6) and `max-w-[1200px]` container for tighter editorial feel.
8. **Kicker pattern** — small horizontal rule + uppercase tracked label in primary color, used above every section heading.

## What stays the same
- WIM royal-blue palette, cream background, Urbanist + Epilogue typography, all existing copy and section content (Mission, 5 commitments, Founded quote, Footer).
- Top bar, sticky nav, footer structure.

## Files to change

- `src/styles.css` — add `gradient-text`, `section-padding`, `premium-card`, `btn-primary` (pill + glow), `feature-card` hover, and a `--gradient-primary` token. Keep existing palette/tokens.
- `src/routes/index.tsx` — restructure `Hero` (8/4 asymmetric + animated line + gradient accent word), `Pillars` (bento grid with watermark numbers + icons from `lucide-react`), `Founded` (premium card treatment), and swap primary CTAs to pill buttons. Wrap key elements with `motion.div` / `motion.h1` entrances.
- `package.json` — add `framer-motion` and (already-installed) `lucide-react` if missing.

## Technical notes
- Use `motion/react` import path (already available via framer-motion in this stack) inside client components only; route component is a client component so this is fine.
- Animated divider uses `useScroll` + `useTransform` on a ref scoped to the hero section.
- Bento grid: `grid-cols-1 md:grid-cols-2 gap-4`; items 1 & 4 get `bg-primary/[0.03] p-12`, others `bg-card p-10`. Membership tile becomes the closing 6th bento tile in full primary.
- Icons for the 5 commitments: Megaphone (Advocate), Compass (Lead), Network (Connect), GraduationCap (Promote), Sparkles (Celebrate) from `lucide-react`.
- No content, route, or backend changes.
