import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import { Kicker } from "@/components/site/Kicker";
import { ArrowRight, Mail } from "lucide-react";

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
  { to: "/reports" as const, kicker: "Reports", title: "Downloadable research", body: "Every WIM100 edition (2013–2024) plus the EY Mentoring Guide and Mining for Talent series." },
  { to: "/galleries" as const, kicker: "Galleries", title: "Event photography", body: "Symposiums, drinks receptions, conferences and partnership events." },
  { to: "/events" as const, kicker: "Events", title: "Calendar", body: "Upcoming and past WIM UK events, with subscribe links for Google / iCal / Outlook." },
];

const CASE_STUDIES = [
  { kicker: "Research", date: "May 2026", title: "The gender pay gap in UK mining: 2026 update", body: "A decade after our first audit, the gap has narrowed — but the gap at the top has barely moved." },
  { kicker: "Op-ed", date: "Apr 2026", title: "Why critical minerals need a critical mass of women", body: "Lithium, copper and rare earths can't be decarbonised by the same teams that built the old supply chain." },
  { kicker: "Interview", date: "Mar 2026", title: "In conversation with the 2024 WIM100 honourees", body: "Five honourees on what changed in their careers after recognition — and what still hasn't." },
  { kicker: "Report", date: "Feb 2026", title: "Boardroom diversity in the FTSE mining cohort", body: "Annual benchmark of female representation on the boards of UK-listed miners and royalty companies." },
  { kicker: "Feature", date: "Jan 2026", title: "From core sample to C-suite: five career arcs", body: "Five WIM UK members trace their route from graduate geologist to executive leadership." },
  { kicker: "Briefing", date: "Dec 2025", title: "WIM UK 2025 annual review", body: "Membership, programmes, scholarships awarded and the year ahead — at a glance." },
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

      {/* Featured case study */}
      <Section>
        <Kicker label="Featured case study" />
        <a
          href="#"
          className="mt-6 block rounded-2xl border border-rule bg-card p-10 lg:p-14 grid lg:grid-cols-12 gap-10 items-end hover:border-primary/40 transition-colors group"
        >
          <div className="lg:col-span-8 space-y-5">
            <div className="kicker text-primary">{CASE_STUDIES[0].kicker} · {CASE_STUDIES[0].date}</div>
            <h3 className="font-display text-3xl lg:text-5xl font-semibold leading-[1.05] tracking-tight">
              {CASE_STUDIES[0].title}.
            </h3>
            <p className="text-muted-foreground text-base lg:text-lg leading-relaxed max-w-2xl">
              {CASE_STUDIES[0].body}
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <span className="inline-flex items-center gap-2 font-display text-[12px] tracking-[0.22em] uppercase text-primary group-hover:gap-3 transition-all">
              Read the report <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </a>
      </Section>

      {/* Case studies / editorial */}
      <Section>
        <div className="space-y-3 mb-10">
          <Kicker label="Case studies / Editorial" />
          <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">Research, op-eds and interviews.</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CASE_STUDIES.slice(1).map((a) => (
            <a key={a.title} href="#" className="block rounded-2xl border border-rule bg-card p-7 hover:border-primary/40 transition-colors group">
              <div className="kicker text-primary">{a.kicker} · {a.date}</div>
              <h3 className="font-display text-xl font-semibold leading-[1.15] tracking-tight mt-5">{a.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed text-[15px]">{a.body}</p>
              <div className="mt-6 inline-flex items-center gap-2 text-[12px] tracking-[0.18em] uppercase text-muted-foreground group-hover:text-primary transition-colors font-display">
                Read <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </a>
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
