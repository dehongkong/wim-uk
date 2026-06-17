import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import { Kicker } from "@/components/site/Kicker";
import { ArrowRight, Briefcase, MapPin } from "lucide-react";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers in Mining — Women in Mining UK" },
      { name: "description", content: "Why mining needs more women — industries explained, open roles and routes in via internships, scholarships and student chapters." },
      { property: "og:title", content: "Careers in Mining — Women in Mining UK" },
      { property: "og:description", content: "Industries, open roles and routes into mining and metals." },
      { property: "og:url", content: "https://wim-uk.lovable.app/careers" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/careers" }],
  }),
  component: CareersPage,
});

const REASONS = [
  { no: "01", h: "Purpose at scale", b: "Mining underpins the energy transition. The decisions made now define the next century." },
  { no: "02", h: "Real responsibility, early", b: "Operations move fast and reward people who can lead a team, a site or a programme — not just a slide." },
  { no: "03", h: "A global career", b: "Every continent, every commodity. Build a career that travels with you." },
  { no: "04", h: "A growing community", b: "WIM UK members open doors, share mentors, and back each other across roles and countries." },
];

const INDUSTRIES = [
  { name: "Exploration & Geoscience", body: "Field geologists, geophysicists and geochemists who find the next generation of deposits. Roles span junior explorers, majors and consultancies." },
  { name: "Mining Engineering & Operations", body: "Open pit and underground engineers, planners, surveyors and production managers running active sites worldwide." },
  { name: "Processing & Metallurgy", body: "Mineral processing, hydrometallurgy and refining — turning ore into the metals that build grids, batteries and infrastructure." },
  { name: "Critical Minerals & Battery Metals", body: "Lithium, cobalt, nickel, copper, rare earths and graphite — the supply chain behind decarbonisation, EVs and defence." },
  { name: "ESG, Sustainability & Community", body: "Environmental scientists, social-performance leads, human-rights specialists and Indigenous-relations advisors." },
  { name: "Mining Finance & Investment", body: "Equity research, project finance, royalty and streaming, M&A and commodity trading across the City and global centres." },
  { name: "Legal, Policy & Government Relations", body: "Mining law, permitting, critical-minerals policy and trade — increasingly central as governments re-shore supply chains." },
  { name: "Technology, Data & Automation", body: "Remote operations, autonomous haulage, AI for exploration, digital twins and data science across the value chain." },
];

const JOBS = [
  { role: "Head of Sustainability", company: "Anglo American", place: "London, UK" },
  { role: "Senior Mine Geologist", company: "Newmont", place: "Perth, Australia" },
  { role: "ESG Programme Lead", company: "Rio Tinto", place: "Montreal, Canada" },
  { role: "Director, Critical Minerals", company: "Wood Mackenzie", place: "London, UK" },
];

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
      {/* Why mining */}
      <Section>
        <div className="space-y-3 mb-10">
          <Kicker label="Why mining" />
          <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">Four reasons to choose this industry.</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {REASONS.map((r, i) => {
            const isLarge = i === 0 || i === 3;
            return (
              <article
                key={r.no}
                className={`relative rounded-2xl border border-rule overflow-hidden ${
                  isLarge ? "bg-primary/[0.04] p-10" : "bg-card p-8"
                }`}
              >
                <span className="absolute top-4 right-6 text-[88px] font-display font-bold leading-none text-foreground/[0.045]">{r.no}</span>
                <div className="relative z-10">
                  <h3 className="font-display text-2xl font-semibold tracking-tight">{r.h}.</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground max-w-md">{r.b}</p>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      {/* Industries explained */}
      <Section>
        <div className="space-y-3 mb-10">
          <Kicker label="Industries / Where women in mining work" />
          <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">Eight career paths across the value chain.</h2>
          <p className="text-muted-foreground max-w-2xl leading-relaxed">
            "Mining" is shorthand for a much wider set of disciplines. These are the main industries WIM UK members work in — every one of them is hiring.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {INDUSTRIES.map((ind, i) => (
            <article key={ind.name} className="border border-rule rounded-2xl p-7 bg-card">
              <div className="font-display text-primary text-sm">0{i + 1}</div>
              <h3 className="font-display font-semibold text-xl tracking-tight mt-2">{ind.name}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed text-[15px]">{ind.body}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Open roles */}
      <Section>
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div className="space-y-3">
            <Kicker label="Jobs Board / Featured" />
            <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">Open roles.</h2>
          </div>
          <Link to="/contact" className="btn-pill-outline">Submit a role <ArrowRight className="w-3.5 h-3.5" /></Link>
        </div>
        <div className="space-y-3">
          {JOBS.map((j) => (
            <a key={j.role} href="#" className="block rounded-2xl border border-rule bg-card p-6 hover:border-primary/40 transition-colors group">
              <div className="grid lg:grid-cols-12 gap-4 items-center">
                <div className="lg:col-span-1 w-10 h-10 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center">
                  <Briefcase className="w-4 h-4 text-primary" />
                </div>
                <div className="lg:col-span-6">
                  <h3 className="font-display text-xl font-semibold tracking-tight">{j.role}</h3>
                  <p className="text-sm text-muted-foreground">{j.company}</p>
                </div>
                <div className="lg:col-span-4 text-sm text-muted-foreground flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" /> {j.place}
                </div>
                <div className="lg:col-span-1 lg:text-right">
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors inline" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </Section>

      {/* Routes in */}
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
