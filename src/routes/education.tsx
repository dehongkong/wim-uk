import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import { Kicker } from "@/components/site/Kicker";

export const Route = createFileRoute("/education")({
  head: () => ({
    meta: [
      { title: "Education — Women in Mining UK" },
      { name: "description", content: "WIM UK's education programmes: scholarships at three UK universities, paid internships with industry partners, career guides and student chapters." },
      { property: "og:title", content: "Education — Women in Mining UK" },
      { property: "og:description", content: "Scholarships, internships, career guides and student chapters." },
      { property: "og:url", content: "https://wim-uk.lovable.app/education" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/education" }],
  }),
  component: EducationPage,
});

const FEATURED = [
  { to: "/internships" as const, kicker: "Internships 2026", title: "Paid summer placements", body: "Five 6–8 week paid internships with Britannia Refined Metals, Mkango Resources, ITA, The Copper Mark and World Gold Council." },
  { to: "/students" as const, kicker: "Scholarships", title: "Students & Graduates", body: "Postgraduate scholarships at St Andrews, Imperial College and Camborne School of Mines, plus UK university student chapters and the internship blog archive." },
];

const HUB = [
  { to: "/careers" as const, kicker: "Career Opportunities", title: "Careers in mining", body: "Why the sector needs women, plus the industries, roles, employers and entry routes that exist today." },
  { to: "/wimvoice" as const, kicker: "#WIMvoice", title: "Speaker programme", body: "Increase female speaker representation on the global mining conference circuit and access presentation coaching." },
  { to: "/global-outreach" as const, kicker: "Global Outreach", title: "30+ sister organisations", body: "WIM UK works with peer Women in Mining bodies worldwide." },
  { to: "/education/history-of-women-in-mining" as const, kicker: "History", title: "Women in mining: a history", body: "From pre-1842 coal pits and pit brow lasses to the modern era of women in geology, engineering and leadership." },
];

function EducationPage() {
  return (
    <PageShell
      kicker="Education / Programmes"
      title="From school"
      accent="to first role."
      intro="WIM UK runs scholarships, paid internships, career guides and university chapters to bring more women into the mining and metals industry."
    >
      <Section>
        <div className="grid lg:grid-cols-12 gap-10 items-center mb-12">
          <figure className="lg:col-span-5 overflow-hidden rounded-2xl border border-rule">
            <img
              src="https://images.pexels.com/photos/9242841/pexels-photo-9242841.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Young female engineering students collaborating on a technical project at university"
              loading="lazy"
              className="w-full h-[280px] lg:h-[360px] object-cover object-center"
            />
          </figure>
          <div className="lg:col-span-7 space-y-3">
            <Kicker label="Made for the next generation" />
            <h2 className="font-display font-semibold text-2xl lg:text-3xl tracking-tight">
              Funded places. Paid placements. Real mentors.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Scholarships, internships, student chapters and career guides — built end-to-end for women entering mining and metals.
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {FEATURED.map((h) => (
            <Link key={h.to} to={h.to} className="group border-2 border-primary/30 rounded-2xl p-8 bg-card hover:border-primary transition-all block">
              <div className="kicker text-primary mb-3">{h.kicker} →</div>
              <h2 className="font-display font-semibold text-2xl lg:text-3xl tracking-tight">{h.title}</h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">{h.body}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid md:grid-cols-2 gap-6">
          {HUB.map((h) => (
            <Link key={h.to} to={h.to} className="group border border-rule rounded-2xl p-8 bg-card hover:border-foreground/40 transition-all block">
              <div className="kicker text-primary mb-3">{h.kicker} →</div>
              <h2 className="font-display font-semibold text-2xl lg:text-3xl tracking-tight">{h.title}</h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">{h.body}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <Kicker label="Contact" />
            <h2 className="font-display font-semibold text-2xl tracking-tight">Education team.</h2>
          </div>
          <div className="lg:col-span-8 text-muted-foreground leading-relaxed">
            Olivia Hogg and Alice O'Neill co-head Education &amp; Development —{" "}
            <a href="mailto:education@womeninmining.org.uk" className="text-primary underline underline-offset-4">
              education@womeninmining.org.uk
            </a>
            <br />
            Student-specific enquiries —{" "}
            <a href="mailto:students@womeninmining.org.uk" className="text-primary underline underline-offset-4">
              students@womeninmining.org.uk
            </a>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
