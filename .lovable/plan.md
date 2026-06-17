## Goal

Add a long-form educational page on the history of women in mining, surfaced from the Education page and the main navigation. This targets the "history of women in mining" / "women coal miners" queries flagged in the SEO review.

## New page

Create `src/routes/education.history-of-women-in-mining.tsx` at URL `/education/history-of-women-in-mining`, using the existing `PageShell` + `Section` layout so it matches the rest of the site.

Content sections (long-form, ~1,200–1,500 words):

1. **Early roles (pre-1842)** — women and girls as hauliers and bearers in British coal pits; conditions documented by the 1842 Children's Employment Commission.
2. **The 1842 Mines and Collieries Act** — legislative ban on women working underground in Britain and its long aftermath.
3. **Pit brow lasses** — women who continued working at the surface in Lancashire, Wigan and South Wales into the 20th century.
4. **Wartime labour (1914–18, 1939–45)** — women returning to mining-adjacent work during both World Wars.
5. **Global parallels** — bal maidens in Cornwall, women in US/Canadian/Australian mining, and the gradual repeal of underground bans worldwide (UK ban lifted 1989).
6. **Modern era** — entry of women into geology, engineering, metallurgy and leadership; rise of advocacy bodies including Women in Mining UK (2006) and the global WIM network.
7. **Further reading** — links to `/wim100`, `/about`, `/career-guides`, plus external references (MSHA, UK Parliament archives, Coal Mining History Resource Centre).

Includes:
- Per-route `head()` with title, description, og:title/description/url, canonical (self-referencing per project rules).
- `Article` JSON-LD via the `scripts` field.
- One hero image (Pexels, mining-historical or contemporary woman geologist) with descriptive alt text.

## Wiring it in

- **Education page** (`src/routes/education.tsx`) — add a fourth card to the `HUB` array pointing to `/education/history-of-women-in-mining`, kicker "History", title "Women in mining: a history", body one-line summary.
- **Nav** (`src/components/site/Nav.tsx`) — add a `{ label: "History of Women in Mining", to: "/education/history-of-women-in-mining" }` entry under the Education group's `items` list, after `#WIMvoice`.
- **Sitemap check** — there is no `src/routes/sitemap.xml.ts` in the project, so nothing to update there. Robots.txt is unchanged.

## Out of scope

- No new images generated; using one existing Pexels photo with proper alt text.
- No design system changes.
- The Semrush "history of women in mining" finding will be marked fixed once this ships.
