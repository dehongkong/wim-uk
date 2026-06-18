## Slimmer iPhone-style frame, full-size video

In `src/routes/case-studies.tsx` `SevenoaksRotator`:

- Restore container `max-w-[360px]` (was shrunk to 300px).
- Replace the chunky bezel with an iPhone 16-style thin frame:
  - Outer wrapper: `rounded-[2.75rem] bg-neutral-900 p-[6px]` (≈6px titanium band) + soft shadow.
  - Inner screen: `rounded-[2.4rem] overflow-hidden aspect-[9/16] bg-black`, video `object-cover`.
  - Replace the top notch with a **Dynamic Island**: small pill `h-[22px] w-[90px] bg-black rounded-full` absolutely positioned ~10px from top, centered, above the video (z-10).
  - Keep subtle side buttons but thinner (`w-[2px]`) and shorter, flush to bezel.

Result: video returns to original size, surrounded by a slim modern iPhone frame with a Dynamic Island instead of a notch.
