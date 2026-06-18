## Goal

Add a new, **featured** case study — **"Sevenoaks: Classroom to Boardroom"** — to `/case-studies`, displayed above the existing research grid as the hero/priority item, with the three uploaded videos embedded.

## Changes

### 1. Upload the three videos as CDN assets
Run `lovable-assets create` for each uploaded file under `/mnt/user-uploads/`:
- `WhatsApp_Video_2026-06-18_at_22.29.02.mp4`
- `WhatsApp_Video_2026-06-18_at_22.24.56.mp4`
- `3FC50E23-98DE-4EFC-AC4B-0F4239A8C005.MOV`

Write the pointer JSONs to `src/assets/sevenoaks-1.mp4.asset.json`, `sevenoaks-2.mp4.asset.json`, `sevenoaks-3.mov.asset.json`.

### 2. Edit `src/routes/case-studies.tsx`

Insert a new **Featured** section between the existing intro figure block and the "All studies" grid. It will:

- Show a `Kicker` labelled "Featured partnership"
- Headline: "Sevenoaks School — Classroom to Boardroom"
- Short body explaining WIM UK's involvement in the Sevenoaks Classroom to Boardroom programme (introducing sixth-form girls to industry leadership, with mining as one of the represented sectors). Link out to `https://www.sevenoaksschool.org/classroom-to-boardroom/`.
- A 3-up responsive grid of `<video>` elements (controls, `playsInline`, `preload="metadata"`, `muted` poster-less) using the three uploaded clips as sources.
- Source credit line: "Sevenoaks School · Classroom to Boardroom"

Visually it sits in a bordered/rounded card with `border-primary/40` to mark its priority above the standard grid.

### 3. Keep the existing 6-item research grid unchanged below the featured block.

No other routes or components are touched.

## Open question

The Sevenoaks page itself doesn't surface a WIM UK partnership in obvious copy — I'll write the body as a short, factual framing ("WIM UK supports the Sevenoaks Classroom to Boardroom programme, which brings senior industry leaders into the sixth form…"). If you'd rather I pull verbatim wording from the Sevenoaks site, say the word and I'll fetch and quote it.
