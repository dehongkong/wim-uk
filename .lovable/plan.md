## Problems

1. **WIM100 sub-pages render the parent page.** `/wim100/faqs` and `/wim100/timeline` route files exist, but the URL `/wim100/timeline` still shows the WIM100 overview content. Cause: `wim100.tsx` is being treated as a layout (it has children: `wim100.faqs.tsx`, `wim100.timeline.tsx`) but its component doesn't render `<Outlet />`. So the parent leaf component swallows the child output.
2. **Join Us button** in the nav links to `/contact`, which is a long contact-directory page. The user expects a real "Join Us" landing experience, not a list of departments.

## Fix

### 1. Split WIM100 into layout + index

- Rename `src/routes/wim100.tsx` → `src/routes/wim100.index.tsx` (keeps `createFileRoute("/wim100")` and the existing overview UI untouched).
- Create a new minimal layout `src/routes/wim100.tsx` that exports a route at `/wim100` whose component is just `<Outlet />`.

After this, `/wim100` renders the overview (from `wim100.index.tsx`), `/wim100/faqs` renders the FAQ page, and `/wim100/timeline` renders the timeline page — all three sub-routes work independently.

No content changes to the existing overview, FAQ, or timeline pages.

### 2. Add a dedicated Join Us page

- Create `src/routes/join.tsx` at path `/join` with `head()` metadata (title, description, og tags) and a focused membership/get-involved page:
  - Intro: who WIM UK is and why to join (volunteers, members, partners, students).
  - Three pathways as cards with CTAs to existing routes: **Become a member / volunteer** → mailto info@, **Partner with us** → `/partners`, **Students & scholarships** → `/students`.
  - "Stay in touch" section: newsletter signup placeholder (mailto link to info@) + social links.
  - Final "Department contacts" CTA linking to `/contact` for users who want a specific team.
- Update `src/components/site/Nav.tsx`: change the `Join Us` button's `to` from `/contact` to `/join`. Mobile/tablet behaviour unchanged.

Page uses the existing `PageShell` + `Section` + `Kicker` components so it matches site styling. Single mining-context woman photo from the existing unused-image pool (no duplicates with current 17 photos) to keep the photo-coverage rule.

## Out of scope

- No copy or layout changes to `/wim100`, `/wim100/faqs`, `/wim100/timeline`, `/partners`, or `/contact`.
- No new backend / forms — newsletter signup is a mailto link for now.
