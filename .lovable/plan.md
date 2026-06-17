# Career Opportunities — polish pass

## 1. Remove the top-right description

In `src/routes/careers.tsx`, the intro section above the 12 tiles currently has a two-column layout (heading on the left, supporting description paragraph on the right). Remove the right-hand description block entirely and let the heading/kicker sit on its own, full-width.

## 2. Make category images look less "AI"

Regenerate the 12 images in `src/assets/careers/` using the `standard` quality tier (instead of `fast`) with prompts tuned for documentary realism:

- "Candid documentary photograph, natural lighting, real workplace, shot on 35mm, subtle grain, no stylization"
- Keep the requirement that at least one woman is clearly visible.
- Drop AI-tell phrasing ("hyper-detailed", "cinematic", "8k") and any over-stylized descriptors.
- Same filenames so imports don't change.

Categories: geology, engineering, production, processing, health-risk, environmental, technology, construction, supply-chain, business, corporate, leadership.

## 3. Dialog — make the X button stand out

In the category popup (`Dialog` in `careers.tsx`):

- Override the default close button with a custom one: solid white circular background (`bg-white text-foreground rounded-full h-9 w-9 shadow-lg ring-1 ring-black/10`), positioned `top-4 right-4`, always on top (`z-20`).
- Keep it fixed to the dialog (not inside the scroll area) so it stays visible at all times.
- Hide the default Radix close (`[&>button:last-child]:hidden` on `DialogContent`) and add our own `DialogClose` button.

## 4. Image scrolls with the text

Currently the dialog uses `grid-rows-[auto_1fr]` with the image in a fixed top row and a separate scrolling body — the image stays pinned while text scrolls.

Change to a single scroll container:

- `DialogContent`: `max-h-[90vh] overflow-y-auto p-0`
- Inside, the image (21:9 hero) is the first child of the same scroll container, followed by the body content (`Voices from the field`, `The facts`, entry paths). The whole thing scrolls together naturally.
- Custom close button stays `sticky`/`fixed` relative to the dialog viewport (positioned absolutely on `DialogContent`, outside the scroll flow) so it remains clickable as the user scrolls.

## Files touched

- `src/routes/careers.tsx` — remove right-column description; restructure Dialog (single scroll, custom close button).
- `src/assets/careers/*.jpg` — regenerate 12 images at `standard` quality with realism-tuned prompts.

## Out of scope

- Any changes to other pages, navigation, footer, or design tokens.
- Changing the underlying `Dialog` primitive in `src/components/ui/dialog.tsx` (we override locally via props/className).
