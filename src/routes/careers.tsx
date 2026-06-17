import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import { Kicker } from "@/components/site/Kicker";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers in Mining — Women in Mining UK" },
      { name: "description", content: "Why mining needs more women — and how to get in. Routes via internships, scholarships, student chapters and direct industry employers." },
      { property: "og:title", content: "Careers in Mining — Women in Mining UK" },
      { property: "og:description", content: "Routes into the mining and metals industry." },
      { property: "og:url", content: "https://wim-uk.lovable.app/careers" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/careers" }],
  }),
  component: CareersPage,
});

const ROUTES_IN = [
  { to: "/internships" as const, title: "Internships", body: "Paid 6–8 week placements with WIM UK partner companies. Open to female undergraduates and recent graduates." },
  { to: "/students" as const, title: "Scholarships & student chapters", body: "Funded postgraduate study at three UK universities plus chapters at eight institutions." },
  { to: "/career-guides" as const, title: "Career guides", body: "How to write a mining-sector CV, network, research the market and present well." },
  { to: "/wimvoice" as const, title: "#WIMvoice", body: "Get on the conference circuit — register as a speaker or access presentation coaching." },
];

function CareersPage() {
  return (
    <PageShell
      kicker="Careers / In Mining"
      title="Build a career"
      accent="in mining and metals."
      intro="Mining touches every part of the energy transition — from copper for grids to lithium for batteries. WIM UK exists to make sure women are part of that story."
    >
      <Section>
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <Kicker label="Why mining" />
            <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">A sector being rebuilt.</h2>
          </div>
          <div className="lg:col-span-7 text-muted-foreground leading-relaxed space-y-4">
            <p>Critical minerals, decarbonisation and digitalisation are reshaping the industry. The roles available now — in geology, processing, finance, ESG, legal, data, supply chain and policy — look very different to a decade ago.</p>
            <p>Membership is complimentary and open to women and men, students and professionals, in the UK and globally.</p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="space-y-3 mb-10">
          <Kicker label="Routes in" />
          <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">Four ways WIM UK can help.</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {ROUTES_IN.map((r) => (
            <Link key={r.to} to={r.to} className="border border-rule rounded-2xl p-8 bg-card hover:border-foreground/40 transition-all block">
              <h3 className="font-display font-semibold text-2xl tracking-tight">{r.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{r.body}</p>
              <p className="mt-4 text-sm text-primary">Learn more →</p>
            </Link>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
