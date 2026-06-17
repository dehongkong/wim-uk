# Plan — Mirror full womeninmining.org.uk into the app

Goal: every distinct page on the source site is reproduced verbatim in our app, added to nav/footer where appropriate, and **every internal link points at a real route** (no dead "See the team" / "View partners" buttons).

## 1. New routes to add (file → URL)

```text
src/routes/about.tsx                  -> /about            (mission + four pillars verbatim)
src/routes/team.tsx                   -> /team             (Board + Exec Committee + volunteer committees)
src/routes/contact.tsx                -> /contact          (full contacts table + address)
src/routes/students.tsx               -> /students         (scholarships + internship blog archive + student chapters)
src/routes/internships.tsx            -> /internships      (2026 roles + 5 role detail sections)
src/routes/wimvoice.tsx               -> /wimvoice         (#WIMvoice initiative, speaker register, conferences)
src/routes/news.tsx                   -> /news             (full 10-item news archive table with links)
src/routes/news.$slug.tsx             -> /news/:slug       (individual press release pages, verbatim)
src/routes/wim100.faqs.tsx            -> /wim100/faqs      (FAQs page placeholder w/ link back to source)
src/routes/wim100.timeline.tsx        -> /wim100/timeline  (timeline 2013→2026)
src/routes/code-of-conduct.tsx        -> /code-of-conduct  (Members' directory + Chatham House Rule full quote)
src/routes/terms.tsx                  -> /terms            (Terms & Conditions verbatim)
src/routes/privacy.tsx                -> /privacy          (Privacy Policy verbatim)
src/routes/reports.tsx                -> /reports          (downloads: WIM100 PDFs 2013-2024, Mining for Talent, EY guide)
src/routes/galleries.tsx              -> /galleries        (event photo galleries)
src/routes/career-guides.tsx          -> /career-guides    (CV, networking, job market, presentation skills — 4 sub-sections inline)
```

## 2. Existing routes — content updates (verbatim from crawl)

- `index.tsx` (/) — homepage hero + 3 callouts (Summer Drinks 8 Jul 2026, UK Mining Conference Cornwall 10-11 Jun, St Andrews scholarship 16 Jun) + WIM100 status (1,200+ nominations, 60+ countries) + 3 featured internship blogs + Strategic Partnership w/ Minerals Matter latest news. Move pillar/about content out → `/about`.
- `partners.tsx` — replace with full 7-tier list verbatim (Foundation, Industry, Pro-Bono, Strategic, WIM100 2026, Internships 2026, Media/Conference) with outbound links.
- `wim100.tsx` — 7 editions list w/ PDF download links, 2026 sponsors (BMO/BCG/Stratum), growth stats, YouTube highlight links, cross-links to `/wim100/faqs` and `/wim100/timeline`.
- `education.tsx` — becomes parent of education content: keep, link to `/students`, `/internships`, `/career-guides`.
- `events.tsx` — full upcoming events table (UK Mining Conf, Oxford Mining Club lunch, Mining Sundowner, Summer Drinks) + past-events section + calendar subscribe links (Google/iCal/Outlook).
- `global-outreach.tsx` — full Global WIM Network list (~30 orgs) with outbound links, committee description, cross-link to `/wimvoice`.
- `media.tsx` — point to `/news` + `/reports` + `/galleries`; keep as media hub.
- `careers.tsx` — link to `/internships`, `/students`, `/career-guides`.

## 3. Navigation / Footer wiring (the "connected" requirement)

**Top Nav** (`src/components/site/Nav.tsx`):
```
Home | About | WIM100 | Partners | Events | Education ▾ | Global Outreach | News | Contact
                                            ├─ Students
                                            ├─ Internships
                                            ├─ Career Guides
                                            └─ Careers
```
About link gets a dropdown: About | The Team | Code of Conduct.
WIM100 link gets dropdown: Overview | FAQs | Timeline.

**Footer** (`src/components/site/Footer.tsx`): full sitemap columns — Organisation (About, Team, Partners, Contact, Code of Conduct), Programmes (WIM100, Students, Internships, Career Guides, #WIMvoice, Global Outreach), News & Media (News, Reports, Galleries, Events), Legal (Terms, Privacy). Plus social links (Twitter/Facebook/LinkedIn/YouTube/Instagram) + registered address (55 Baker St, London W1U 7EU, Co. No. 6123099).

## 4. Cross-link audit (every CTA points somewhere real)

I will sweep every route and rewrite buttons/links so:
- "See the team" / "Meet our board" → `/team`
- "View all partners" → `/partners`
- "Read the FAQs" → `/wim100/faqs`
- "View past editions" → `/wim100` download list
- "Apply for an internship" → `/internships`
- "Browse scholarships" → `/students`
- "Read full news" → `/news/:slug`
- "Contact us" / mailto buttons → `/contact` (with mailto fallbacks for each dept)
- "Subscribe to calendar" → real Google/iCal URLs on `/events`
- External logo tiles on `/partners` → real partner URLs from the crawl

No `<a href="#">` or dead `<Button>` will remain.

## 5. SEO

Each new route gets its own `head()` with unique title + description + og:title + og:description matching the source page. No og:image on root. Single H1 per page. Footer + nav links use `<Link to="...">`, never `<a href>`.

## 6. Out of scope

- Member login / registration / shop / WooCommerce (functional backend pages).
- Individual blog post bodies older than 2023 (skipped per earlier brief — listed only).
- Live data sync — content is hard-coded snapshot from June 2026 crawl.

## Technical notes

- All content embedded as TS constants in each route file; no CMS / DB.
- New nav uses existing shadcn `navigation-menu` for dropdowns.
- PDF/external links open in new tab (`target="_blank" rel="noopener"`).
- `/news/$slug.tsx` is a single dynamic route with a `NEWS` lookup map keyed by slug; the 10 items render the same template.
