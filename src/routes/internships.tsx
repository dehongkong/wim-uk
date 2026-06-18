import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import { Kicker } from "@/components/site/Kicker";

export const Route = createFileRoute("/internships")({
  head: () => ({
    meta: [
      { title: "Internships 2026 — Women in Mining UK" },
      { name: "description", content: "WIM UK 2026 paid internship programme — five roles with Britannia Refined Metals, Mkango Resources, International Tin Association, The Copper Mark and World Gold Council." },
      { property: "og:title", content: "Internships 2026 — Women in Mining UK" },
      { property: "og:description", content: "Five paid summer placements with industry partners." },
      { property: "og:url", content: "https://wim-uk.lovable.app/internships" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/internships" }],
  }),
  component: InternshipsPage,
});

const ROLES = [
  { role: "Graduate Engineer", company: "Britannia Refined Metals", location: "Northfleet, Kent", url: "https://www.womeninmining.org.uk/internship2026-brm/" },
  { role: "Mineral Processing / Flotation Engineer", company: "Mkango Resources Ltd", location: "Northwest London (4 days office / 1 remote)", url: "https://www.womeninmining.org.uk/internships2026-mkango/" },
  { role: "Low-Carbon Tin Technology Scoping", company: "International Tin Association", location: "St Albans (hybrid/remote)", url: "https://www.womeninmining.org.uk/internship2026-ita/" },
  { role: "Standards Intern", company: "The Copper Mark", location: "Remote (European TZ)", url: "https://www.womeninmining.org.uk/internship-2026-copper-mark/" },
  { role: "ESG / Sustainability Internship", company: "World Gold Council", location: "London / hybrid", url: "https://www.womeninmining.org.uk/internship-2026-the-world-gold-council/" },
];

function InternshipsPage() {
  return (
    <PageShell
      kicker="Internships / 2026 Programme"
      title="Five paid roles."
      accent="Industry-leading hosts."
      intro="Six to eight week paid internships at minimum UK national living wage with five industry partners. Applications for 2026 are now closed; shortlisted candidates were notified end of May 2026."
    >
      <Section>
        <div className="grid lg:grid-cols-12 gap-10 items-center mb-12">
          <figure className="lg:col-span-5 overflow-hidden rounded-2xl border border-rule">
            <img
              src="https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Young woman apprentice in PPE working hands-on with machinery in an industrial workshop"
              loading="lazy"
              className="w-full h-[300px] lg:h-[400px] object-cover object-center"
            />
          </figure>
          <div className="lg:col-span-7 border border-rule rounded-2xl bg-secondary p-8">
            <div className="kicker text-primary mb-2">Status</div>
            <p className="font-display text-xl">
              Applications closed — deadline was 30 April 2026, 11:59 PM BST.
              Shortlisted candidates notified end of May 2026.
            </p>
          </div>
        </div>

        <div className="space-y-3 mb-10">
          <Kicker label="2026 Roles" />
          <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
            This year's placements.
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {ROLES.map((r) => (
            <a
              key={r.role}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-rule rounded-2xl p-6 bg-card hover:border-foreground/40 transition-colors block"
            >
              <p className="text-xs text-primary font-display uppercase tracking-wider">
                {r.company}
              </p>
              <h3 className="font-display font-semibold text-xl tracking-tight mt-2">{r.role}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{r.location}</p>
              <p className="mt-4 text-sm text-primary">View role details →</p>
            </a>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <Kicker label="Eligibility" />
            <h2 className="font-display font-semibold text-3xl tracking-tight">Who can apply.</h2>
          </div>
          <div className="lg:col-span-8 space-y-4 text-muted-foreground leading-relaxed">
            <p>Female BSc or Masters students in 2nd or final year, or recent graduates (less than 3 months' experience).</p>
            <p>Right to work in the UK is required. All roles are paid at the minimum UK national living wage or above.</p>
            <p>
              Questions about the programme —{" "}
              <a href="mailto:education@womeninmining.org.uk" className="text-primary underline underline-offset-4">
                education@womeninmining.org.uk
              </a>
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid md:grid-cols-2 gap-6">
          <Link to="/students" className="border border-rule rounded-2xl p-8 bg-card hover:border-foreground/40">
            <div className="kicker text-primary mb-2">Past Interns →</div>
            <h3 className="font-display font-semibold text-2xl tracking-tight">Internship blog archive</h3>
            <p className="mt-3 text-sm text-muted-foreground">Read about previous interns and their host companies.</p>
          </Link>
          <Link to="/career-guides" className="border border-rule rounded-2xl p-8 bg-card hover:border-foreground/40">
            <div className="kicker text-primary mb-2">Career Guides →</div>
            <h3 className="font-display font-semibold text-2xl tracking-tight">CV, networking, more</h3>
            <p className="mt-3 text-sm text-muted-foreground">Prepare your application with our resources.</p>
          </Link>
        </div>
      </Section>
    </PageShell>
  );
}
