## Soften the video frame

In `src/routes/case-studies.tsx` `SevenoaksRotator`:

- Drop the `border border-rule` and `bg-black` on the video container; use a transparent wrapper so the video sits directly against the card.
- Remove `rounded-xl` hard frame; keep a subtle `rounded-lg` and add a soft mask/shadow (`shadow-[0_20px_60px_-30px_rgba(0,0,0,0.4)]`) so it feels lifted rather than boxed.
- Set `object-contain` instead of `object-cover` so the portrait video isn't cropped against a black bar, and let the container background be `bg-transparent`.

In the featured `<article>`:

- Remove the `bg-card` and heavy `border-primary/40` card; replace with a borderless block (just padding + a thin top accent rule `border-t border-primary/30` above the kicker, or no border at all) so the whole section reads as part of the page background.
- Increase the right column's breathing room; let the video float without a containing frame.

Result: video appears to sit on the page itself, no double-frame, no harsh black letterbox.
