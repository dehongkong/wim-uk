# Investor presentation — marketing-focused rewrite

No code changes. Talking-points doc for the law-firm pitch.
Comparison is between the **live original** at `https://www.womeninmining.org.uk/` and the **revamp** at `https://wim-uk.lovable.app/`.

Each problem follows the same structure: **address → explain → solution**.

---

## Problems we fixed

### 1. Dated, WordPress-template visual identity

- **Address.** The current womeninmining.org.uk runs on an ageing WordPress theme (assets served from `/wp-content/`, a Revolution Slider hero), with a cookie banner and 2014-era layout conventions.
- **Explain.** A serious career body for women shouldn't look less modern than the Rio Tintos, Anglo Americans and BHPs it sends them to. Visual credibility is recruitment credibility.
- **Solution.** Rebuilt as an editorial, magazine-style site with a custom serif/sans pairing, full-bleed hero photography and an institutional palette. **Show:** open `https://www.womeninmining.org.uk/` and `https://wim-uk.lovable.app/` side by side.

### 2. The home page is a news feed, not a front door

- **Address.** The live home page is a vertical stack of posts — Summer Drinks Reception, UK Mining Conference in Cornwall, scholarship deadline, WIM100 news, internship blogs, latest news. A 17-year-old, a graduate and a corporate sponsor all land in the same feed.
- **Explain.** Different audiences need different doors. A feed forces every visitor to self-diagnose what WIM UK is and where they fit.
- **Solution.** Eight purpose-built routes, each with its own hero, headline and CTA:
  `/students`, `/internships`, `/careers`, `/career-guides`, `/education`, `/join`, `/wim100`, `/wimvoice`. **Show:** click `/students` → `/careers` → `/join` for three distinct journeys.

### 3. "Careers" link in the nav is broken

- **Address.** The original site's top navigation includes a **Careers** item. Clicking it returns a **404 Page Not Found**.
- **Explain.** The single most important word in the recruitment funnel — "Careers" — is a dead link on the original site. For a body whose mission is employment, retention and advancement of women in mining, this is the biggest single conversion failure on the site.
- **Solution.** `/careers` is now a 12-card grid of career families — Geology, Engineering, Processing, Technology & Digital Mining, Leadership, Production, Health & Risk, Environmental, Construction, Supply Chain, Business, Corporate. Each card opens a detail dialog with roles, cited industry numbers (e.g. "4× lithium demand by 2030, IEA") and a named woman already doing the job (Dr Kathryn Goodenough at BGS for Geology; Hilary Mercer at Anglo American for Engineering; Sinead Kaufman, ex-Rio Tinto, for Processing). **Show:** click "Careers" on the old site → 404; then click `/careers` on the new site → Geology card.

### 4. Hero imagery is sponsor logos and stock, not women

- **Address.** The original home page hero is a Revolution Slider that cycles "Image courtesy of De Beers / Anglo American / Glencore / OZ Minerals / Implats / Kenmare" — sponsor credits over generic shots.
- **Explain.** Representation, not slogans, drives "someone like me belongs here." A girl from Sheffield needs to see actual women at WIM events, not a sponsor wall.
- **Solution.** ~62% of hero imagery on the new site is authentic WIM UK photography, credited in `<figcaption>`s — `/about` uses the WIM UK Symposium at the Institute of Directors; `/wim100` uses the official WIM100 launch shoot; `/media`, `/galleries`, `/news`, `/reports`, `/partners`, `/case-studies`, `/wimvoice` all swap stock for Symposium photography. **Show:** the `/about` hero credit line.

### 5. Generic share previews (Open Graph)

- **Address.** On the original WordPress site, links shared into LinkedIn or WhatsApp default to the same site title and the same thumbnail across every page.
- **Explain.** In 2026 the share card *is* the ad. Most first impressions of WIM UK now happen in someone else's LinkedIn feed, not on the site itself.
- **Solution.** Every route on the new site sets its own `<title>`, meta description and Open Graph image. Example — `/careers`:
  - Title: *Career Opportunities — Women in Mining UK*
  - Description: *Twelve career families in mining — from geology and engineering to leadership. Real roles, real numbers, real stories of women in the industry.*
  - OG image: the `/careers` hero, not the generic logo.
  **Show:** paste `https://wim-uk.lovable.app/careers` into LinkedIn's Post Inspector or a WhatsApp draft.

---

## Example speech (~90 seconds, with cue lines)

> "Thank you. Women in Mining UK already does the substantive work — the WIM100 Global Inspirational Women list, the annual Symposium at the Institute of Directors, scholarships, the summer internship programme with partners like Circulor and the International Tin Association, mentoring. None of that is new tonight. What was missing was a shop window that matched it.
>
> *[Cue: open womeninmining.org.uk.]* The current site is a WordPress template from the early 2010s. Its home page is a news feed — Summer Drinks, a Cornwall conference, scholarship deadlines, blog posts. A sixth-form girl deciding her A-levels and a final-year geology student weighing her first graduate scheme both land here and are asked to find themselves. And the hero is a slideshow of sponsor credits — De Beers, Anglo American, Glencore — not the women WIM exists to serve.
>
> *[Cue: click 'Careers' in the top nav.]* And here is the most telling problem. The word 'Careers' sits in the top navigation of an organisation whose mission is the employment and advancement of women in mining. Click it — 404. Page Not Found.
>
> *[Cue: switch to wim-uk.lovable.app and click `/careers`.]* On the new site, Careers is a grid of twelve recognisable career families. Click Geology and you see Dr Kathryn Goodenough at the British Geological Survey, the IEA's lithium-demand numbers, and a named entry route. Click Engineering and you see Hilary Mercer, who delivered Anglo American's $5.5 billion Quellaveco copper project.
>
> *[Cue: scroll the `/about` hero.]* And we replaced sponsor logos and stock with WIM UK's own people — this image is from the Symposium at the IoD.
>
> The pitch tonight is simple: the substance was always there. What we've built is the marketing surface a serious institution deserves — and one a younger, female audience will actually recognise as theirs."
