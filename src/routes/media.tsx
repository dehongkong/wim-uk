import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import { Kicker } from "@/components/site/Kicker";

export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [
      { title: "Media Hub — Women in Mining UK" },
      { name: "description", content: "WIM UK media hub — news, downloadable reports, event galleries and press contacts." },
      { property: "og:title", content: "Media Hub — Women in Mining UK" },
      { property: "og:description", content: "News, reports, galleries and press contacts." },
      { property: "og:url", content: "https://wim-uk.lovable.app/media" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/media" }],
  }),
  component: MediaPage,
});

const TILES = [
  { to: "/news" as const, kicker: "News", title: "Latest announcements", body: "Partnerships, board appointments, scholarship launches and WIM100 milestones." },
  { to: "/reports" as const, kicker: "Reports", title: "Downloadable research", body: "Every WIM100 edition (2013–2024) plus the EY Mentoring Guide and Mining for Talent series." },
  { to: "/galleries" as const, kicker: "Galleries", title: "Event photography", body: "Symposiums, drinks receptions, conferences and partnership events." },
  { to: "/events" as const, kicker: "Events", title: "Calendar", body: "Upcoming and past WIM UK events, with subscribe links for Google / iCal / Outlook." },
];

function MediaPage() {
  return (
    <PageShell
      kicker="Media / Press Hub"
      title="Everything for"
      accent="press and partners."
      intro="A single hub for WIM UK news, reports, event photography and press contacts."
    >
      <Section>
        <div className="grid md:grid-cols-2 gap-6">
          {TILES.map((t) => (
            <Link key={t.to} to={t.to} className="border border-rule rounded-2xl p-8 bg-card hover:border-foreground/40 transition-all block">
              <div className="kicker text-primary mb-3">{t.kicker} →</div>
              <h2 className="font-display font-semibold text-2xl lg:text-3xl tracking-tight">{t.title}</h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">{t.body}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <Kicker label="Press contact" />
            <h2 className="font-display font-semibold text-2xl tracking-tight">Communications team.</h2>
          </div>
          <div className="lg:col-span-8 text-muted-foreground leading-relaxed">
            Emily Hall and Kristina Gaysina co-lead Communications —{" "}
            <a href="mailto:communications@womeninmining.org.uk" className="text-primary underline underline-offset-4">
              communications@womeninmining.org.uk
            </a>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
