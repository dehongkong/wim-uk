import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import { Kicker } from "@/components/site/Kicker";

export const Route = createFileRoute("/wimvoice")({
  head: () => ({
    meta: [
      { title: "#WIMvoice — Women in Mining UK" },
      { name: "description", content: "WIM UK's #WIMvoice initiative increases female speaker representation on the global mining conference circuit and offers presentation coaching." },
      { property: "og:title", content: "#WIMvoice — Women in Mining UK" },
      { property: "og:description", content: "Increasing female speaker representation on the global mining conference circuit." },
      { property: "og:url", content: "https://wim-uk.lovable.app/wimvoice" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/wimvoice" }],
  }),
  component: WimVoicePage,
});

const CONFS = [
  "Mining Indaba",
  "FT Commodities",
  "Mines & Money Asia",
  "LME Week",
  "Mines & Money London",
  "IMARC",
  "Arab and African Mining Conference",
  "Mining Investment Latin America",
];

function WimVoicePage() {
  return (
    <PageShell
      kicker="#WIMvoice / Speaker initiative"
      title="More women on"
      accent="the conference stage."
      intro="#WIMvoice works with conference organisers to promote greater visibility for women in mining on the global conference circuit, and supports female executives with presentation coaching."
    >
      <Section>
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-5">
            <Kicker label="What we do" />
            <h2 className="font-display font-semibold text-3xl tracking-tight">
              Speakers list &amp; coaching.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Female executives can join our speakers list to be considered for industry
              conferences. We work directly with conference organisers to surface women
              leaders for keynote and panel slots.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Presentation coaching is offered through our PR network.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="https://www.womeninmining.org.uk/speakers-registration/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill text-[11px]"
              >
                Register as a speaker
              </a>
              <a
                href="mailto:communications@womeninmining.org.uk"
                className="btn-pill text-[11px] bg-secondary text-foreground"
              >
                Request coaching
              </a>
              <a
                href="mailto:conferences@womeninmining.org.uk"
                className="btn-pill text-[11px] bg-secondary text-foreground"
              >
                Event organisers
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 space-y-3">
            <Kicker label="Conference partners" />
            <ul className="grid grid-cols-1 gap-2">
              {CONFS.map((c) => (
                <li key={c} className="border border-rule rounded-lg px-5 py-3 font-display text-sm bg-card">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <p className="text-sm">
          Members can also access negotiated{" "}
          <a
            href="https://www.womeninmining.org.uk/member-discount/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-4"
          >
            conference discounts
          </a>{" "}
          across the WIM UK partner network.
        </p>
      </Section>
    </PageShell>
  );
}
