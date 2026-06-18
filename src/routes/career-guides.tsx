import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import { Kicker } from "@/components/site/Kicker";

export const Route = createFileRoute("/career-guides")({
  head: () => ({
    meta: [
      { title: "Career Guides — Women in Mining UK" },
      { name: "description", content: "Practical career guides for students and graduates entering the mining industry — CV writing, networking, researching the job market and presentation skills." },
      { property: "og:title", content: "Career Guides — Women in Mining UK" },
      { property: "og:description", content: "Guides for students and graduates." },
      { property: "og:url", content: "https://wim-uk.lovable.app/career-guides" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/career-guides" }],
  }),
  component: GuidesPage,
});

const GUIDES = [
  {
    title: "Crafting a CV worth reading",
    body: "A strong mining-sector CV is concise, evidence-led and tailored. Lead with measurable outcomes from project work, field experience, lab placements or society roles. Keep it to two pages; lead each role with what you did, the scale, and the result. Recruiters in mining look hard for technical depth (geology, metallurgy, processing, finance, ESG) and for people who can write clearly — both matter.",
  },
  {
    title: "Networking — building a circle of contacts",
    body: "Industry careers are built on relationships. Start with student chapters, university events, society talks and WIM UK gatherings (Sundowner, Summer Drinks). Reach out to alumni and to speakers whose work you admire — a clear, specific message beats a generic note. Follow up. The strongest networks form through repeated, low-pressure contact over years.",
  },
  {
    title: "Researching the job market",
    body: "Map the sector before applying. Track majors, mid-tiers, juniors, royalty companies, consultancies, OEMs, advisors and downstream metals. Use Mining Journal, Mining Indaba programmes and partner sites to understand who's hiring and where. Know the difference between site-based, corporate, technical-services and advisory roles before you decide what to apply for.",
  },
  {
    title: "Presentation skills",
    body: "Whether at interview, in a panel or at a conference, structure beats polish. Open with the question or outcome, then evidence, then implication. Practise out loud, time yourself, and rehearse the first 30 seconds until they are automatic. WIM UK offers presentation coaching through our PR network — see #WIMvoice.",
  },
];

function GuidesPage() {
  return (
    <PageShell
      kicker="Career Guides / Students"
      title="Practical guides"
      accent="for the next generation."
      intro="Four short guides covering the basics for students and recent graduates moving into mining and metals careers."
    >
      <Section>
        <div className="grid lg:grid-cols-12 gap-10 items-center mb-12">
          <figure className="lg:col-span-5 overflow-hidden rounded-2xl border border-rule">
            <img
              src="https://images.pexels.com/photos/7491155/pexels-photo-7491155.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Two women collaborating over technical drawings and site plans at a desk"
              loading="lazy"
              className="w-full h-[280px] lg:h-[360px] object-cover object-center"
            />
          </figure>
          <div className="lg:col-span-7 space-y-3">
            <Kicker label="Practical" />
            <h2 className="font-display font-semibold text-2xl lg:text-3xl tracking-tight">
              Built by women who got in.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Four short guides written from inside the sector — CV, networking, interviews and presentations. Skim them, then go.
            </p>
          </div>
        </div>
        <div className="space-y-12">
          {GUIDES.map((g, i) => (
            <article key={g.title} className="grid lg:grid-cols-12 gap-8 border-t border-rule pt-10">
              <div className="lg:col-span-1 font-display text-primary text-sm">0{i + 1}</div>
              <div className="lg:col-span-11 space-y-4">
                <h3 className="font-display font-semibold text-2xl lg:text-3xl tracking-tight">{g.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{g.body}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-12 text-sm">
          More resources: <Link to="/students" className="text-primary underline underline-offset-4">Scholarships & student chapters</Link>{" "}
          ·{" "}
          <Link to="/internships" className="text-primary underline underline-offset-4">Internships 2026</Link>{" "}
          ·{" "}
          <Link to="/wimvoice" className="text-primary underline underline-offset-4">#WIMvoice speaker coaching</Link>
        </p>
      </Section>
    </PageShell>
  );
}
