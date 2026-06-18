## Fix the Sevenoaks featured block layout

Currently the text sits in a full-width band on top and the 9:16 portrait video is centered alone below it, leaving large empty side margins — that's what's making it look awkward.

### Change

Restructure the featured `<article>` in `src/routes/case-studies.tsx` into a single two-column grid on desktop:

- **Left column (≈7/12)**: kicker row, headline, body paragraph, "Visit the programme" link, and a thin source credit line ("Sevenoaks School · Classroom to Boardroom · WIM UK"). Vertically centered against the video.
- **Right column (≈5/12)**: the rotating portrait video (`SevenoaksRotator`), capped at ~380px wide so the 9:16 frame stays tasteful, with the dot indicators directly underneath.
- On mobile (<lg), stack: text first, video second.
- Drop the internal horizontal dividers between text / video / footer — replace with generous padding inside the single bordered card so it reads as one composition.
- Keep the existing `border-primary/40` card treatment and rounded corners.

### Rotator tweaks (presentation only)

- Remove the inner `border-t` strip under the video; render the dots floating below the frame with `mt-4`.
- Constrain the video container with `max-w-[380px] mx-auto lg:mx-0 lg:ml-auto` so it hugs the right edge on desktop.

No changes to data, rotation timing, asset files, or the rest of the page.
