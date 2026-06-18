import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import { Kicker } from "@/components/site/Kicker";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Women in Mining UK" },
      { name: "description", content: "Founded in 2006, WIM UK advocates for women across mining and metals through five pillars: Advocate, Lead, Network, Promote, Celebrate." },
      { property: "og:title", content: "About — Women in Mining UK" },
      { property: "og:description", content: "An inclusive community amplifying women's voices across mining and metals." },
      { property: "og:url", content: "https://wim-uk.lovable.app/about" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/about" }],
  }),
  component: AboutPage,
});

const PILLARS = [
  { no: "01", word: "Advocate", body: "We speak for women in the mining sector, informing industry participants and decision-makers of the challenges and opportunities women find in pursuing careers in mining companies and mining-related businesses." },
  { no: "02", word: "Thought Leadership", body: "Through partnerships with leading mining companies, WIM UK provides thought leadership, analysis and research on the business case for diversity, inclusion and the economic advancement of women across the sector." },
  { no: "03", word: "Network", body: "Our strong network is used to progress professional goals and career aspirations. Membership is complimentary and open to all genders and all locations — both women and men working in or alongside the industry." },
  { no: "04", word: "Promote", body: "Through scholarships, school visits and university partnerships, WIM UK raises awareness of mining as a career choice for women — from age 14 upwards — and funds the way in." },
  { no: "05", word: "Celebrate", body: "We share female success stories with the 100 Global Inspirational Women in Mining publications and through our channels, making achievement visible across the industry." },
];

function AboutPage() {
  return (
    <PageShell
      kicker="About / Since 2006"
      title="Foster an inclusive community"
      accent="that amplifies women's voices."
      intro="Women in Mining UK is a volunteer non-profit founded in 2006 that advocates for women across the mining and metals industry, with a network of over 4,000 community followers."
    >
      <Section>
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <Kicker label="Our mission" />
            <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
              Inclusive, by design.
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-6 text-muted-foreground leading-relaxed text-base lg:text-lg">
            <p>
              Founded in 2006, Women in Mining UK (WIM UK) promotes the employment,
              retention and advancement of women in the mining and metals industry. We
              foster an inclusive community that amplifies women's voices across mining
              and metals.
            </p>
            <p>
              Membership is complimentary and open to all — women and men, in the UK and
              globally — connecting individuals across companies, universities and
              advisory firms in the resources sector.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <figure className="lg:col-span-6 overflow-hidden rounded-2xl border border-rule">
            <img
              src="https://www.womeninmining.org.uk/wp-content/uploads/2025/06/241128-WIM-100-Symposium-IOD-copyright-Charlotte-Knee-Photography-204-1024x682.jpg"
              alt="WIM UK members at the WIM100 Symposium, Institute of Directors, London"
              loading="lazy"
              className="w-full h-[320px] lg:h-[460px] object-cover object-center"
            />
            <figcaption className="px-4 py-2 text-[11px] text-muted-foreground border-t border-rule">
              WIM100 Symposium · IOD London · © Charlotte Knee Photography
            </figcaption>
          </figure>
          <div className="lg:col-span-6 space-y-4">
            <Kicker label="Community" />
            <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
              A 4,000-strong network, growing every year.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              From graduate geologists to board chairs, our membership spans every level of the industry — connecting people across companies, universities and advisory firms in the resources sector.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="space-y-3 mb-12">
          <Kicker label="Five Pillars" />
          <h2 className="font-display font-semibold text-3xl lg:text-5xl tracking-tight max-w-3xl">
            How we deliver change.
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {PILLARS.map((p) => (
            <div key={p.no} className="border-t border-rule pt-6">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-primary text-sm">{p.no}</span>
                <h3 className="font-display font-semibold text-2xl tracking-tight">{p.word}</h3>
              </div>
              <p className="mt-4 text-muted-foreground leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-3 gap-6">
          <Link to="/team" className="group border border-rule rounded-2xl p-8 hover:border-foreground/40 transition-all bg-card">
            <div className="kicker text-primary mb-3">The Team →</div>
            <h3 className="font-display font-semibold text-2xl tracking-tight">Board &amp; volunteers</h3>
            <p className="mt-3 text-muted-foreground text-sm leading-relaxed">Meet the Board of Directors, Executive Committee and committee volunteers behind WIM UK.</p>
          </Link>
          <Link to="/partners" className="group border border-rule rounded-2xl p-8 hover:border-foreground/40 transition-all bg-card">
            <div className="kicker text-primary mb-3">Partners →</div>
            <h3 className="font-display font-semibold text-2xl tracking-tight">Who funds the work</h3>
            <p className="mt-3 text-muted-foreground text-sm leading-relaxed">Foundation, Industry, Strategic and Pro-Bono partners enabling our programmes.</p>
          </Link>
          <Link to="/contact" className="group border border-rule rounded-2xl p-8 hover:border-foreground/40 transition-all bg-card">
            <div className="kicker text-primary mb-3">Contact →</div>
            <h3 className="font-display font-semibold text-2xl tracking-tight">Get in touch</h3>
            <p className="mt-3 text-muted-foreground text-sm leading-relaxed">Department contacts for press, partnerships, events, education, policy and more.</p>
          </Link>
        </div>
      </Section>
    </PageShell>
  );
}
