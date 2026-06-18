import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import { Kicker } from "@/components/site/Kicker";

export const Route = createFileRoute("/global-outreach")({
  head: () => ({
    meta: [
      { title: "Global Outreach — Women in Mining UK" },
      { name: "description", content: "The Global Outreach Committee connects WIM UK with sister organisations, industry associations and government bodies worldwide — and supports the formation of new grassroots WIM groups." },
      { property: "og:title", content: "Global Outreach — Women in Mining UK" },
      { property: "og:description", content: "Connecting WIM UK with the global mining network." },
      { property: "og:url", content: "https://wim-uk.lovable.app/global-outreach" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/global-outreach" }],
  }),
  component: GlobalPage,
});

const NETWORK = [
  { name: "WIM Canada", url: "https://wimcanada.org" },
  { name: "WIM Chile", url: "https://womeninminingchile.cl" },
  { name: "WIM Guinée", url: "https://wimowa.org/guinee" },
  { name: "WIM Nigeria", url: "https://wimng.org" },
  { name: "WIM South Africa", url: "https://wimsa.org.za" },
  { name: "AusIMM", url: "https://ausimm.com" },
  { name: "WIM Mongolia", url: "https://wimmongolia.org" },
  { name: "WIM Mexico", url: "https://www.womeninmining.org.uk/global-outreach/" },
  { name: "WIM & Resources Singapore", url: "https://wimarsg.com" },
  { name: "WIMWA / Australia", url: "https://womeninmining.com" },
  { name: "WIMARQ / Queensland", url: "https://womeninminingqueensland.com" },
  { name: "Women's Mining Coalition / USA", url: "https://wmc-usa.org" },
  { name: "WIM Senegal", url: "https://wimsenegal.org" },
  { name: "WIM Spain", url: "https://www.facebook.com/" },
  { name: "WIM USA", url: "https://womeninmining.us" },
  { name: "Straterra WENNZ / NZ", url: "https://straterra.co.nz" },
  { name: "WIM Peru", url: "https://wimperu.org" },
  { name: "WIM Colombia", url: "https://www.linkedin.com" },
  { name: "WIM Ghana", url: "https://wimghana.org" },
  { name: "Guyana Women Miners Org.", url: "https://www.womeninmining.org.uk/global-outreach/" },
  { name: "WIM Brasil", url: "https://www.womeninmining.org.uk/global-outreach/" },
  { name: "Global Mining Association of China", url: "https://www.womeninmining.org.uk/global-outreach/" },
  { name: "WIM West Africa", url: "https://wimowa.org" },
  { name: "Niger AFSIEN", url: "https://www.womeninmining.org.uk/global-outreach/" },
  { name: "Euromines", url: "https://www.euromines.org" },
  { name: "WIM Benin", url: "https://www.womeninmining.org.uk/global-outreach/" },
  { name: "WIM Russia", url: "https://www.womeninmining.org.uk/global-outreach/" },
  { name: "WIM Togo", url: "https://www.womeninmining.org.uk/global-outreach/" },
  { name: "WIM Burkina Faso", url: "https://www.womeninmining.org.uk/global-outreach/" },
  { name: "WIM Mali", url: "https://www.womeninmining.org.uk/global-outreach/" },
  { name: "WIM Côte d'Ivoire", url: "https://www.womeninmining.org.uk/global-outreach/" },
  { name: "WIM Sierra Leone", url: "https://www.womeninmining.org.uk/global-outreach/" },
  { name: "WIM Guinea Bissau", url: "https://www.womeninmining.org.uk/global-outreach/" },
  { name: "WIM Kazakhstan", url: "https://www.womeninmining.org.uk/global-outreach/" },
];

function GlobalPage() {
  return (
    <PageShell
      kicker="Global Outreach"
      title="A worldwide"
      accent="network."
      intro="The Global Outreach Committee forges relationships with WIM groups, industry associations and government bodies worldwide — and supports the establishment of new grassroots national and regional WIM groups."
    >
      <Section>
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <figure className="lg:col-span-5 overflow-hidden rounded-2xl border border-rule">
            <img
              src="https://www.womeninmining.org.uk/wp-content/uploads/2017/07/WORLDMAP.png"
              alt="Map showing Women in Mining chapters and partner organisations across the world"
              loading="lazy"
              className="w-full h-[300px] lg:h-[420px] object-contain bg-card p-6"
            />
            <figcaption className="px-4 py-2 text-[11px] text-muted-foreground border-t border-rule">
              The global Women in Mining network · womeninmining.org.uk
            </figcaption>
          </figure>
          <div className="lg:col-span-7 space-y-4">
            <Kicker label="What we do" />
            <h2 className="font-display font-semibold text-3xl tracking-tight">More than 30 partner organisations.</h2>
            <div className="text-muted-foreground leading-relaxed space-y-4">
              <p>The Global Outreach Committee is also responsible for the WIM100 publications, maintains the global mining events calendar and curates the #WIMvoice speakers list.</p>
              <p>
                Connect with us —{" "}
                <a href="mailto:globaloutreach@womeninmining.org.uk" className="text-primary underline underline-offset-4">
                  globaloutreach@womeninmining.org.uk
                </a>
              </p>
              <p>
                Explore <Link to="/wimvoice" className="text-primary underline underline-offset-4">#WIMvoice</Link> and the{" "}
                <Link to="/wim100" className="text-primary underline underline-offset-4">WIM100 publication</Link>.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="space-y-3 mb-10">
          <Kicker label="Network" />
          <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">Sister organisations.</h2>
        </div>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {NETWORK.map((o) => (
            <li key={o.name}>
              <a href={o.url} target="_blank" rel="noopener noreferrer" className="block border border-rule rounded-lg px-5 py-4 font-display text-sm bg-card hover:border-foreground/40 transition-colors">
                {o.name} →
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </PageShell>
  );
}
