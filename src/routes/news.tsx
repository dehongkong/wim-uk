import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import { Kicker } from "@/components/site/Kicker";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News — Women in Mining UK" },
      { name: "description", content: "WIM UK news, press releases and announcements — partnerships, board appointments, scholarships and WIM100 milestones." },
      { property: "og:title", content: "News — Women in Mining UK" },
      { property: "og:description", content: "Press releases and announcements from WIM UK." },
      { property: "og:url", content: "https://wim-uk.lovable.app/news" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/news" }],
  }),
  component: NewsPage,
});

export const NEWS = [
  { slug: "strategic-partnership-with-minerals-matter", date: "25/03/2026", title: "Women in Mining UK announces Strategic Partnership with Minerals Matter", body: "WIM UK and Minerals Matter have entered a strategic partnership to widen awareness of careers in mining and minerals across UK secondary education and to amplify joint advocacy for early-career pathways into the sector." },
  { slug: "wim100-2026-nominations-launch", date: "30/01/2026", title: "WIM UK launches nominations for WIM100 2026", body: "Nominations have opened for the seventh edition of 100 Global Inspirational Women in Mining. The publication will spotlight women across the industry worldwide." },
  { slug: "policy-research-committee-next-phase", date: "21/11/2025", title: "WIM UK Advances Next Phase of Policy & Research Committee", body: "The Policy & Research Committee enters its next phase under Head of Policy and Research Allison George, with an expanded remit covering diversity research and policy submissions." },
  { slug: "board-appointment-carly-leonida", date: "01/10/2025", title: "WIM UK Announces New Board Appointment", body: "Carly Leonida, freelance technical writer and editor, has been appointed as a Non-Executive Director on the WIM UK Board." },
  { slug: "executive-appointment-liv-carroll", date: "30/07/2025", title: "WIM UK Announces New Executive Appointment", body: "Liv Carroll, Managing Director at Accenture and EMEA Mining Lead, joins WIM UK in an executive role. Liv has been recognised twice in WIM100." },
  { slug: "fasken-pro-bono-partnership", date: "09/07/2025", title: "WIM UK Announces Partnership with Fasken (pro-bono)", body: "International law firm Fasken becomes WIM UK's first Pro-Bono Partner, providing legal support across our programmes." },
  { slug: "executive-appointment-lucy-crane-md", date: "07/05/2025", title: "WIM UK Announces New Executive Appointment", body: "Lucy Crane, geologist and former ESG Manager at Cornish Lithium, has been appointed Managing Director of Women in Mining UK." },
  { slug: "teck-foundation-partner", date: "21/01/2025", title: "Teck sponsors Women in Mining UK as a Foundation Partner", body: "Teck Resources joins as a Foundation Partner on a two-year sponsorship, supporting WIM UK's flagship programmes." },
  { slug: "wim100-2024-launch", date: "25/11/2024", title: "WIM UK launches the 2024 Edition of WIM100", body: "The 6th edition of 100 Global Inspirational Women in Mining is published, with finalists drawn from 41 countries." },
  { slug: "imerys-industry-partner", date: "11/11/2024", title: "WIM UK welcomes Imerys as an Industry Partner", body: "Industrial minerals leader Imerys joins WIM UK as an Industry Partner." },
];

function NewsPage() {
  return (
    <PageShell
      kicker="News / Newsroom"
      title="Announcements &"
      accent="press releases."
      intro="Partnerships, board appointments, scholarship launches and WIM100 milestones."
    >
      <Section>
        <div className="grid lg:grid-cols-12 gap-10 items-center mb-12">
          <figure className="lg:col-span-5 overflow-hidden rounded-2xl border border-rule">
            <img
              src="https://www.womeninmining.org.uk/wp-content/uploads/2025/06/241128-WIM-100-Symposium-IOD-copyright-Charlotte-Knee-Photography-239-1024x682.jpg"
              alt="WIM UK members at the WIM100 Symposium, Institute of Directors, London"
              loading="lazy"
              className="w-full h-[280px] lg:h-[360px] object-cover object-center"
            />
            <figcaption className="px-4 py-2 text-[11px] text-muted-foreground border-t border-rule">
              WIM100 Symposium · IOD London · © Charlotte Knee Photography
            </figcaption>
          </figure>
          <div className="lg:col-span-7 space-y-3">
            <Kicker label="Newsroom" />
            <h2 className="font-display font-semibold text-2xl lg:text-3xl tracking-tight">
              What's new at WIM UK.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Partnerships, scholarship launches, board appointments and WIM100 milestones — straight from the source.
            </p>
          </div>
        </div>
        <ul className="divide-y divide-rule border-y border-rule">
          {NEWS.map((n) => (
            <li key={n.slug}>
              <Link
                to="/news/$slug"
                params={{ slug: n.slug }}
                className="group block py-8 grid lg:grid-cols-12 gap-6 items-baseline hover:bg-secondary px-2 -mx-2 rounded-lg transition-colors"
              >
                <p className="lg:col-span-2 text-xs text-primary font-display uppercase tracking-wider">
                  {n.date}
                </p>
                <h2 className="lg:col-span-7 font-display font-semibold text-xl lg:text-2xl tracking-tight">
                  {n.title}
                </h2>
                <p className="lg:col-span-3 text-sm text-primary group-hover:underline">
                  Read article →
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </PageShell>
  );
}
