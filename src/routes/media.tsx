import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import { Kicker } from "@/components/site/Kicker";
import { Mail } from "lucide-react";

export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [
      { title: "Media Hub — Women in Mining UK" },
      { name: "description", content: "WIM UK media hub — case studies, editorial, news, downloadable reports, event galleries and press contacts." },
      { property: "og:title", content: "Media Hub — Women in Mining UK" },
      { property: "og:description", content: "Case studies, news, reports, galleries and press contacts." },
      { property: "og:url", content: "https://wim-uk.lovable.app/media" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/media" }],
  }),
  component: MediaPage,
});

const TILES = [
  { to: "/news" as const, kicker: "News", title: "Latest announcements", body: "Partnerships, board appointments, scholarship launches and WIM100 milestones." },
  { to: "/case-studies" as const, kicker: "Case Studies", title: "Verified research", body: "Rio Tinto Everyday Respect, BHP, McKinsey, PwC, EY × WIM UK — every entry linked to its publisher." },
  { to: "/reports" as const, kicker: "Reports", title: "Downloadable research", body: "Every WIM100 edition (2013–2024) plus the EY Mentoring Guide and Mining for Talent series." },
  { to: "/galleries" as const, kicker: "Galleries", title: "Event photography", body: "Symposiums, drinks receptions, conferences and partnership events." },
];

function MediaPage() {
  return (
    <PageShell
      kicker="Media / Press Hub"
      title="Everything for"
      accent="press and partners."
      intro="A single hub for WIM UK news, case studies, research, event photography and press contacts."
    >
      {/* Hub tiles */}
      <Section>
        <div className="grid lg:grid-cols-12 gap-10 items-center mb-12">
          <figure className="lg:col-span-5 overflow-hidden rounded-2xl border border-rule">
            <img
              src="https://www.womeninmining.org.uk/wp-content/uploads/2018/11/4_181128-WIM-Mines-and-Money-copyright-Charlotte-Knee-Photography-2-2.jpg"
              alt="WIM UK panel at Mines and Money London, November 2018"
              loading="lazy"
              className="w-full h-[280px] lg:h-[360px] object-cover object-center"
            />
            <figcaption className="px-4 py-2 text-[11px] text-muted-foreground border-t border-rule">
              WIM UK at Mines and Money London · 2018 · © Charlotte Knee Photography
            </figcaption>
          </figure>
          <div className="lg:col-span-7 space-y-3">
            <Kicker label="For press &amp; partners" />
            <h2 className="font-display font-semibold text-2xl lg:text-3xl tracking-tight">
              Everything in one place.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              News, case studies, research, event photography and contacts for the WIM UK communications team.
            </p>
          </div>
        </div>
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

      {/* Press contact */}
      <Section>
        <div className="rounded-2xl bg-foreground text-background p-10 lg:p-14 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="kicker opacity-70">Press</div>
            <h3 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight">For media enquiries, get in touch.</h3>
            <p className="opacity-80 max-w-xl">
              Emily Hall and Kristina Gaysina co-lead Communications. Spokesperson requests, research data and high-resolution imagery available on request.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <a href="mailto:communications@womeninmining.org.uk" className="inline-flex items-center gap-2 font-display text-[11px] tracking-[0.22em] uppercase border border-background/80 rounded-full px-5 py-3 hover:bg-background hover:text-foreground transition-colors">
              <Mail className="w-4 h-4" /> communications@womeninmining.org.uk
            </a>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
