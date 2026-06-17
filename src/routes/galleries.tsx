import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";

export const Route = createFileRoute("/galleries")({
  head: () => ({
    meta: [
      { title: "Galleries — Women in Mining UK" },
      { name: "description", content: "Event photography from WIM UK gatherings — symposiums, conferences and community drinks." },
      { property: "og:title", content: "Galleries — Women in Mining UK" },
      { property: "og:description", content: "Event photography from WIM UK." },
      { property: "og:url", content: "https://wim-uk.lovable.app/galleries" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/galleries" }],
  }),
  component: GalleriesPage,
});

const ALBUMS = [
  { title: "WIM100 Symposium 2024", url: "https://youtu.be/WlPrDf0GiZU" },
  { title: "WIM100 Symposium 2024 — Panel", url: "https://youtu.be/EsAl_RW7I84" },
  { title: "Summer Drinks (recent years)", url: "https://www.womeninmining.org.uk/galleries/" },
  { title: "Winter Drinks (recent years)", url: "https://www.womeninmining.org.uk/galleries/" },
  { title: "Mining Indaba — WIM UK presence", url: "https://www.womeninmining.org.uk/galleries/" },
  { title: "BMO Drinks", url: "https://www.womeninmining.org.uk/galleries/" },
  { title: "PDAC 2023 — WIM Networking", url: "https://www.womeninmining.org.uk/galleries/" },
  { title: "NRF 2024 — WIM Networking", url: "https://www.womeninmining.org.uk/galleries/" },
];

function GalleriesPage() {
  return (
    <PageShell
      kicker="Galleries / Photography"
      title="The WIM UK"
      accent="community, in pictures."
      intro="Imagery from past WIM UK events and partnerships."
    >
      <Section>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALBUMS.map((a) => (
            <a key={a.title} href={a.url} target="_blank" rel="noopener noreferrer" className="group border border-rule rounded-2xl overflow-hidden bg-card hover:border-foreground/40 transition-colors">
              <div className="aspect-[4/3] bg-gradient-to-br from-secondary to-muted flex items-center justify-center">
                <span className="font-display text-primary text-sm">View album →</span>
              </div>
              <div className="p-5">
                <h3 className="font-display font-semibold tracking-tight">{a.title}</h3>
              </div>
            </a>
          ))}
        </div>
        <p className="mt-10 text-sm text-muted-foreground">
          Imagery credits include Anglo American, BHP, Cornish Lithium, Centamin and
          Charlotte Knee Photography. Full archive on the{" "}
          <a href="https://www.womeninmining.org.uk/galleries/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">
            original WIM UK galleries page
          </a>
          .
        </p>
        <p className="mt-4 text-sm">
          <Link to="/events" className="text-primary underline underline-offset-4">See upcoming events →</Link>
        </p>
      </Section>
    </PageShell>
  );
}
