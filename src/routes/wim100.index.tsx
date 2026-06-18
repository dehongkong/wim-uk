import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import { Kicker } from "@/components/site/Kicker";

export const Route = createFileRoute("/wim100/")({
  head: () => ({
    meta: [
      { title: "WIM100 — 100 Global Inspirational Women in Mining" },
      { name: "description", content: "WIM100 is WIM UK's biennial publication celebrating 100 inspirational women in mining globally. The 2026 edition received 1,200+ nominations from 60+ countries." },
      { property: "og:title", content: "WIM100 — Women in Mining UK" },
      { property: "og:description", content: "Seven editions since 2013. 60+ countries represented in 2026." },
      { property: "og:url", content: "https://wim-uk.lovable.app/wim100" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/wim100" }],
  }),
  component: Wim100Page,
});

const EDITIONS = [
  { ed: "6th Edition", year: "2024", url: "https://www.womeninmining.org.uk/wp-content/uploads/2024/11/WIM100-2024-Book_Sixth-Edition.pdf", note: "Finalists from 41 countries." },
  { ed: "5th Edition", year: "2022", url: "https://www.womeninmining.org.uk/wim100/", note: "Finalists from 40 countries." },
  { ed: "4th Edition", year: "2020", url: "https://www.womeninmining.org.uk/wim100/", note: "Finalists from 32 countries." },
  { ed: "3rd Edition", year: "2018", url: "https://www.womeninmining.org.uk/wim100/", note: "Continued global expansion." },
  { ed: "2nd Edition", year: "2016", url: "https://www.womeninmining.org.uk/wim100/", note: "Established as biennial." },
  { ed: "1st Edition", year: "2013", url: "https://www.womeninmining.org.uk/wim100/", note: "Inaugural — 15 countries." },
];

const SPONSORS_2026 = [
  { name: "BMO Capital Markets", url: "https://capitalmarkets.bmo.com/en/" },
  { name: "BCG", url: "https://www.bcg.com/" },
  { name: "Stratum International", url: "https://stratum-international.com/" },
];

function Wim100Page() {
  return (
    <PageShell
      kicker="WIM100 / Since 2013"
      title="100 Global Inspirational"
      accent="Women in Mining."
      intro="WIM100 is our biennial publication celebrating female talent in mining and metals worldwide. The 2026 edition (7th) received over 1,200 nominations from more than 60 countries and is now in judgement stage."
    >
      <Section>
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <figure className="lg:col-span-5 overflow-hidden rounded-2xl border border-rule">
            <img
              src="https://www.womeninmining.org.uk/wp-content/uploads/2025/06/241128-WIM-100-Symposium-IOD-copyright-Charlotte-Knee-Photography-110-1024x682.jpg"
              alt="Audience at the WIM100 Symposium at the Institute of Directors, London, November 2024"
              loading="lazy"
              className="w-full h-[360px] lg:h-[520px] object-cover object-center"
            />
            <figcaption className="px-4 py-2 text-[11px] text-muted-foreground border-t border-rule">
              WIM100 Symposium · IOD London · © Charlotte Knee Photography
            </figcaption>
          </figure>
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <Kicker label="2026 status" />
              <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
                Nominations closed. Judging underway.
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Over 1,200 nominations were submitted from 60+ countries across every
                continent. The independent panel is now reviewing entries for the 7th
                edition, with publication later in 2026.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/wim100/faqs" className="btn-pill text-[11px]">Read FAQs</Link>
                <Link to="/wim100/timeline" className="btn-pill text-[11px] bg-secondary text-foreground">View timeline</Link>
              </div>
            </div>
            <div className="space-y-3 pt-4 border-t border-rule">
              <Kicker label="2026 sponsors" />
              <h3 className="font-display font-semibold text-xl tracking-tight">Made possible by</h3>
              <ul className="grid sm:grid-cols-3 gap-3">
                {SPONSORS_2026.map((s) => (
                  <li key={s.name}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="block border border-rule rounded-lg px-4 py-3 bg-card hover:border-foreground/40 transition-colors font-display text-sm">
                      {s.name} →
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="space-y-3 mb-10">
          <Kicker label="Editions" />
          <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">Download past editions.</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {EDITIONS.map((e) => (
            <a key={e.ed} href={e.url} target="_blank" rel="noopener noreferrer" className="border border-rule rounded-xl p-6 bg-card hover:border-foreground/40 transition-colors block">
              <p className="text-xs text-primary font-display uppercase tracking-wider">{e.year}</p>
              <h3 className="font-display font-semibold text-xl mt-1">{e.ed}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{e.note}</p>
              <p className="mt-4 text-sm text-primary">Download PDF →</p>
            </a>
          ))}
        </div>
      </Section>

      <Section>
        <div className="space-y-3 mb-8">
          <Kicker label="Symposium highlights" />
          <h2 className="font-display font-semibold text-3xl tracking-tight">Watch the 2024 Symposium.</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <a href="https://youtu.be/WlPrDf0GiZU" target="_blank" rel="noopener noreferrer" className="border border-rule rounded-xl p-6 bg-card hover:border-foreground/40 transition-colors">
            <p className="font-display font-semibold">2024 Symposium — Highlights</p>
            <p className="mt-2 text-sm text-primary">Watch on YouTube →</p>
          </a>
          <a href="https://youtu.be/EsAl_RW7I84" target="_blank" rel="noopener noreferrer" className="border border-rule rounded-xl p-6 bg-card hover:border-foreground/40 transition-colors">
            <p className="font-display font-semibold">2024 Symposium — Panel discussion</p>
            <p className="mt-2 text-sm text-primary">Watch on YouTube →</p>
          </a>
        </div>
      </Section>
    </PageShell>
  );
}
