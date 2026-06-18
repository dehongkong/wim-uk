import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import { Kicker } from "@/components/site/Kicker";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Reports & Publications — Women in Mining UK" },
      { name: "description", content: "Download every edition of WIM100 (2013–2024) plus WIM UK research including the EY Mentoring Guide and Mining for Talent series." },
      { property: "og:title", content: "Reports & Publications — Women in Mining UK" },
      { property: "og:description", content: "Downloads from WIM UK." },
      { property: "og:url", content: "https://wim-uk.lovable.app/reports" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/reports" }],
  }),
  component: ReportsPage,
});

const WIM100_PDFS = [
  { ed: "6th Edition (2024)", url: "https://www.womeninmining.org.uk/wp-content/uploads/2024/11/WIM100-2024-Book_Sixth-Edition.pdf" },
  { ed: "5th Edition (2022)", url: "https://www.womeninmining.org.uk/wim100/" },
  { ed: "4th Edition (2020)", url: "https://www.womeninmining.org.uk/wim100/" },
  { ed: "3rd Edition (2018)", url: "https://www.womeninmining.org.uk/wim100/" },
  { ed: "2nd Edition (2016)", url: "https://www.womeninmining.org.uk/wim100/" },
  { ed: "1st Edition (2013)", url: "https://www.womeninmining.org.uk/wim100/" },
];

const RESEARCH = [
  { name: "EY / WIM UK Mentoring Guide (2016)", url: "https://www.womeninmining.org.uk/news-interviews/reports-documents/" },
  { name: "Mining for Talent — 2015", url: "https://www.womeninmining.org.uk/news-interviews/reports-documents/" },
  { name: "Mining for Talent — 2014", url: "https://www.womeninmining.org.uk/news-interviews/reports-documents/" },
  { name: "Mining for Talent — 2013", url: "https://www.womeninmining.org.uk/news-interviews/reports-documents/" },
];

function ReportsPage() {
  return (
    <PageShell
      kicker="Reports / Publications"
      title="Download our"
      accent="research."
      intro="Past editions of WIM100, plus WIM UK research and mentoring resources."
    >
      <Section>
        <div className="grid lg:grid-cols-12 gap-10 items-center mb-12">
          <figure className="lg:col-span-5 overflow-hidden rounded-2xl border border-rule">
            <img
              src="https://www.womeninmining.org.uk/wp-content/uploads/2025/06/241128-WIM-100-Symposium-IOD-copyright-Charlotte-Knee-Photography-467-1024x682.jpg"
              alt="WIM UK members at the WIM100 Symposium, Institute of Directors, London"
              loading="lazy"
              className="w-full h-[280px] lg:h-[360px] object-cover object-center"
            />
            <figcaption className="px-4 py-2 text-[11px] text-muted-foreground border-t border-rule">
              WIM100 Symposium · IOD London · © Charlotte Knee Photography
            </figcaption>
          </figure>
          <div className="lg:col-span-7 space-y-3">
            <Kicker label="Library" />
            <h2 className="font-display font-semibold text-2xl lg:text-3xl tracking-tight">
              Decades of research, in one place.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Every WIM100 edition plus WIM UK's research and mentoring resources — free to download.
            </p>
          </div>
        </div>
        <div className="space-y-3 mb-8">
          <Kicker label="WIM100 archive" />
          <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">100 Global Inspirational Women in Mining.</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WIM100_PDFS.map((p) => (
            <a key={p.ed} href={p.url} target="_blank" rel="noopener noreferrer" className="border border-rule rounded-xl p-5 bg-card hover:border-foreground/40 transition-colors">
              <p className="font-display font-semibold">{p.ed}</p>
              <p className="text-sm text-primary mt-2">Download PDF →</p>
            </a>
          ))}
        </div>
      </Section>

      <Section>
        <div className="space-y-3 mb-8">
          <Kicker label="Research" />
          <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">Research &amp; guides.</h2>
        </div>
        <ul className="divide-y divide-rule border-y border-rule">
          {RESEARCH.map((r) => (
            <li key={r.name}>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="block py-5 flex items-center justify-between hover:text-primary transition-colors">
                <span className="font-display">{r.name}</span>
                <span className="text-sm text-primary">View →</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </PageShell>
  );
}
