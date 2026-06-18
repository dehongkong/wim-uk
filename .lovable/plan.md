## Goal

Replace a few generic / AI-generated hero images with real WIM UK photography from the original site — sparingly, only where the original photo genuinely fits better. Other AI imagery stays as-is.

## Photo swaps

All sourced from `womeninmining.org.uk/wp-content/uploads/` (hotlinked, no rehosting):

1. **Team page hero** (`src/routes/team.tsx`) — replace current Pexels "two engineers" shot with the WIM100 launch group photo the user attached:
   `2024/12/241128-WIM100-group-shot-1024x681.jpg`
   This is the canonical WIM UK group shot and matches the "Built by the network it serves" intro.

2. **WIM100 page hero** (`src/routes/wim100.tsx` / `wim100.index.tsx`) — use the Charlotte Knee Symposium audience photo:
   `2025/06/241128-WIM-100-Symposium-IOD-copyright-Charlotte-Knee-Photography-110-1024x682.jpg`
   Adds an authentic Symposium shot to the WIM100 landing area.

3. **Events page hero** (`src/routes/events.tsx`) — use a second Charlotte Knee Symposium shot (different angle, e.g. `-176-` or `-326-1024x682.jpg`) so events visibly maps to a real WIM UK gathering.

4. **Join page** (`src/routes/join.tsx`) — keep the new drill-core image we just generated. It's topical and the originals don't have a clean equivalent.

5. **Career guides, education, history** — leave alone. The originals don't include strong matches and the existing imagery already works.

Each swap will:
- Add `alt` text crediting the context ("WIM100 launch, November 2024" / "WIM100 Symposium, IOD London — © Charlotte Knee Photography").
- Add a small caption under the figure where credit is required (Charlotte Knee shots).
- Keep existing layout/aspect ratio classes — only the `src` and `alt` change.

## Out of scope

- No new design directions, no layout changes.
- No downloading or rehosting; images stay hotlinked from the WIM UK CDN.
- No changes to the board/exec headshots (already done in the previous turn).
