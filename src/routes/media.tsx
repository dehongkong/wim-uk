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
  { to: "/case-studies" as const, kicker: "Case Studies", title: "Verified research", body: "Rio Tinto Everyday Respect, BHP, McKinsey, PwC, EY × WIM UK — every entry linked to its publisher." },
  { to: "/reports" as const, kicker: "Reports", title: "Downloadable research", body: "Every WIM100 edition (2013–2024) plus the EY Mentoring Guide and Mining for Talent series." },
  { to: "/galleries" as const, kicker: "Galleries", title: "Event photography", body: "Symposiums, drinks receptions, conferences and partnership events." },
];

const CASE_STUDIES = [
  {
    kicker: "Independent Review",
    date: "2022",
    title: "Everyday Respect — Rio Tinto",
    body: "Elizabeth Broderick's external review of Rio Tinto's workplace culture documented bullying, sexual harassment, racism and 21 cases of actual or attempted rape over five years. Published in full by the company.",
    source: "Rio Tinto · Elizabeth Broderick & Co.",
    url: "https://www.riotinto.com/en/sustainability/respect-inclusion-diversity/everyday-respect",
  },
  {
    kicker: "Parliamentary Inquiry",
    date: "2022",
    title: "\u201CEnough is Enough\u201D — Sexual harassment in WA mining",
    body: "Western Australian parliamentary inquiry found sexual harassment was generally accepted and overlooked across FIFO mining operations, with women routinely facing assault, intimidation and unsafe accommodation.",
    source: "Parliament of Western Australia",
    url: "https://www.parliament.wa.gov.au/Parliament/commit.nsf/($All)/EF1DF1A3F5DF74A848258869000E6B32?opendocument=",
  },
  {
    kicker: "Industry Disclosure",
    date: "2024",
    title: "Sexual Harassment — BHP",
    body: "BHP publicly discloses substantiated cases of sexual harassment and assault across its operations and outlines its prevention, response and support program — a first-of-its-kind transparency move from a major miner.",
    source: "BHP Sustainability",
    url: "https://www.bhp.com/sustainability/safety-health/sexual-harassment",
  },
  {
    kicker: "Global Survey",
    date: "2021",
    title: "Why women are leaving the mining industry — McKinsey",
    body: "Survey of over 1,000 women in mining across 12 countries: women are far more likely than men to report harassment, slower advancement and unequal pay — and are leaving the sector at materially higher rates.",
    source: "McKinsey & Company",
    url: "https://www.mckinsey.com/industries/metals-and-mining/our-insights/why-women-are-leaving-the-mining-industry-and-what-mining-companies-can-do-about-it",
  },
  {
    kicker: "Sector Benchmark",
    date: "2023",
    title: "Mine 2023: Diversity in the boardroom — PwC",
    body: "PwC's annual review of the world's 40 largest miners found women still hold under a third of board seats and a small minority of executive roles, with progress slowing year-on-year.",
    source: "PwC Global",
    url: "https://www.pwc.com/gx/en/industries/energy-utilities-resources/publications/mine.html",
  },
  {
    kicker: "Industry Study",
    date: "2016",
    title: "Has mining discovered its next great resource? — EY × WIM UK",
    body: "Landmark EY and Women in Mining UK study of the top 30 listed miners: women held just 9% of board seats and a fraction of executive roles, with a clear business case for closing the gap.",
    source: "EY × WIM UK · hosted by IWiM",
    url: "https://internationalwim.org/iwim-reports/has-mining-discovered-its-next-great-resource/",
  },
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
          href={CASE_STUDIES[0].url}
          target="_blank"
          rel="noopener noreferrer"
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
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground font-display">
              Source: {CASE_STUDIES[0].source}
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <span className="inline-flex items-center gap-2 font-display text-[12px] tracking-[0.22em] uppercase text-primary group-hover:gap-3 transition-all">
              Read the report <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </a>
      </Section>

      {/* Case studies / research */}
      <Section>
        <div className="space-y-3 mb-10">
          <Kicker label="Case studies / Research" />
          <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">The record of women in mining.</h2>
          <p className="text-sm text-muted-foreground max-w-xl">Every entry links to the original publisher — nothing here is paraphrased without a citation.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CASE_STUDIES.slice(1).map((a) => (
            <a
              key={a.title}
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl border border-rule bg-card p-7 hover:border-primary/40 transition-colors group"
            >
              <div className="kicker text-primary">{a.kicker} · {a.date}</div>
              <h3 className="font-display text-xl font-semibold leading-[1.15] tracking-tight mt-5">{a.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed text-[15px]">{a.body}</p>
              <div className="mt-6 pt-4 border-t border-rule flex items-center justify-between gap-3">
                <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground font-display">{a.source}</span>
                <span className="inline-flex items-center gap-1.5 text-[12px] tracking-[0.18em] uppercase text-foreground group-hover:text-primary transition-colors font-display">
                  Read <ArrowRight className="w-3.5 h-3.5" />
                </span>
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
