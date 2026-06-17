Replace text social labels with lucide icons in two places:

1. **TopBar** (`src/components/site/TopBar.tsx`) — swap "Twitter / LinkedIn / Instagram" text for `Twitter`, `Linkedin`, `Instagram` icons from `lucide-react` (size ~14, `aria-label` per link for accessibility).

2. **Footer** (`src/components/site/Footer.tsx`) — in the "Follow" column, render each social as an icon button (Twitter, Linkedin, Facebook, Youtube, Instagram) in a horizontal row, with `aria-label` set to the platform name. Keep the existing URLs.

No other changes.