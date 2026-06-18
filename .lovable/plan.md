
# Investor presentation — marketing-focused rewrite (with concrete examples)

No code changes. Talking-points doc for the law-firm pitch. Each bullet now names the exact page, image, or component so the speaker can point to it live.

---

## Problems we fixed (Problem → Why → Fix → Show this)

**1. Dated visual identity**
- *Problem:* The old wim-uk.com home page is a 2014 WordPress theme — sidebar widgets, dated typography, sponsor-logo wall above the fold.
- *Why:* A serious career body for women shouldn't look less modern than Rio Tinto, Anglo American or BHP — the companies it sends them to.
- *Fix:* Rebuilt as an editorial, magazine-style site with a custom serif/sans pairing, full-bleed hero photography and an institutional palette.
- *Show:* Open the new `/` (home) next to the live wim-uk.com home in another tab.

**2. Information organised around WIM UK, not the visitor**
- *Problem:* On the old site a 17-year-old, a graduate, and a corporate sponsor all land on the same WordPress blog feed and have to guess where to click.
- *Why:* Marketing 101 — different audiences need different doors and different copy.
- *Fix:* Eight purpose-built routes, each with its own hero, headline and call to action:
  - `/students` — sixth-formers and undergraduates
  - `/internships` — first work experience
  - `/careers` — the twelve career families (see point 3)
  - `/career-guides` — long-form "how do I actually get in" articles
  - `/education` — scholarships and bursaries
  - `/join` — membership conversion page
  - `/wim100` — the flagship Global Inspirational Women in Mining list
  - `/wimvoice` — the editorial / opinion arm
- *Show:* Click through `/students` → `/careers` → `/join` to demonstrate three distinct journeys.

**3. Career discovery was invisible**
- *Problem:* The old site describes "mining" as one word — the mental image is trucks and helmets, which is exactly the image we're trying to break.
- *Why:* You can't recruit a woman into a category she can't picture herself in.
- *Fix:* `/careers` is a 12-card grid of career families, each opening a detail dialog with roles, real industry numbers (cited) and a named woman already doing the job:
  - Geology — Dr Kathryn Goodenough, British Geological Survey
  - Engineering — Hilary Mercer, Anglo American (Quellaveco project director)
  - Processing — Sinead Kaufman, former CEO Minerals at Rio Tinto
  - Technology & Digital Mining — Kellie Parker, CEO Australia, Rio Tinto
  - Leadership — Deshnee Naidoo, former CEO Vedanta Zinc International
  - …plus Production, Health & Risk, Environmental, Construction, Supply Chain, Business, Corporate.
- *Show:* On `/careers`, click the **Geology** card — point to the "4× lithium demand by 2030 (IEA)" stat and the BGS quote.

**4. Imagery felt borrowed**
- *Problem:* Old site leans on generic stock and a wall of sponsor logos; the people on screen are rarely WIM's own.
- *Why:* Representation is the single biggest driver of "someone like me belongs here." A girl from Sheffield needs to see actual WIM events, not Getty Images.
- *Fix:* ~62% of hero imagery is now authentic WIM UK photography, credited in `<figcaption>`s:
  - `/about` — WIM UK Symposium 2023 at the Institute of Directors (Symposium-204)
  - `/wim100` — official WIM100 launch photography
  - `/media` — Mines & Money London 2018 panel
  - `/galleries`, `/news`, `/reports`, `/partners`, `/case-studies`, `/wimvoice` — all swapped from Pexels stock to Symposium photography.
- *Show:* `/about` hero — point to the credit "WIM UK Symposium, Institute of Directors" under the image.

**5. Wrong signal on the highest-intent page**
- *Problem:* On the old site the "Join Us" hero was a man doing electronic circuitry — the single most important conversion image on the site contradicted the audience.
- *Why:* This is the page where a woman decides whether to give us her email and £50.
- *Fix:* `/join` hero is now a female field geologist with rock hammer and hi-vis on outcrop.
- *Show:* `/join` — and (if you have it pulled up) the archived old version for contrast.

**6. Generic share previews**
- *Problem:* On the old site, every link shared to LinkedIn or WhatsApp pulls the same title ("Women in Mining UK") and the same thumbnail.
- *Why:* In 2026 the share card *is* the ad. Most first impressions of WIM UK now happen inside someone else's feed, not on the site itself.
- *Fix:* Every route sets its own `<title>`, meta description and Open Graph image. Example — `/careers`:
  - Title: *"Career Opportunities — Women in Mining UK"*
  - Description: *"Twelve career families in mining — from geology and engineering to leadership. Real roles, real numbers, real stories of women in the industry."*
  - OG image: the careers hero, not the generic logo.
- *Show:* Paste `https://wim-uk.lovable.app/careers` into LinkedIn's Post Inspector or a WhatsApp draft to demo the unfurl.

---

## Example speech (~90 seconds, with cue lines)

> "Thank you. Women in Mining UK already does the substantive work — the WIM100 Global Inspirational Women list, the annual Symposium at the Institute of Directors, scholarships, internships, mentoring. None of that is new tonight. What was missing was a shop window that matched it.
>
> *[Cue: switch to the old wim-uk.com home page.]* The old site is a 2014 WordPress blog. A sixth-form girl deciding her A-levels and a final-year geology student weighing her first graduate scheme both land here — on a newsletter feed — and are asked to find themselves.
>
> *[Cue: switch to the new `/` then click into `/careers`.]* We rebuilt it as an editorial site, closer to a modern policy institute than a blog. We gave each audience its own front door — `/students`, `/internships`, `/careers`, `/join` — instead of one generic page. And we turned 'mining' into twelve recognisable career families. Click Geology and you see Dr Kathryn Goodenough at the British Geological Survey, the IEA's lithium demand numbers, and a named entry route. Click Engineering and you see Hilary Mercer, who delivered Anglo American's $5.5 billion Quellaveco copper project.
>
> *[Cue: scroll the `/about` hero.]* And we replaced borrowed stock photography with WIM UK's own people — this image is from the Symposium at the IoD. Because representation, not slogans, is what changes who applies.
>
> The pitch tonight is simple: the substance was always there. What we've built is the marketing surface a serious institution deserves — and one a younger, female audience will actually recognise as theirs."

---

Want a 60-second cut and/or a 6-slide bullet deck off the back of this?
