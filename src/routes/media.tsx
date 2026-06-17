import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { TopBar } from "@/components/site/TopBar";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Kicker } from "@/components/site/Kicker";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [
      { title: "Research & Case Studies — Women in Mining UK" },
      { name: "description", content: "Real research and named case studies documenting discrimination, harassment and the gender gap in mining — and the work being done to close it." },
      { property: "og:title", content: "Research & Case Studies — Women in Mining UK" },
      { property: "og:description", content: "Real research and case studies on women in mining — collected, summarised, sourced." },
    ],
  }),
  component: Page,
});

const EASE = [0.16, 1, 0.3, 1] as const;

type Study = {
  kicker: string;
  year: string;
  title: string;
  summary: string;
  source: string;
  url: string;
};

const STUDIES: Study[] = [
  {
    kicker: "Independent Review",
    year: "2022",
    title: "Everyday Respect — Rio Tinto",
    summary:
      "Elizabeth Broderick's external review of Rio Tinto's workplace culture documented bullying, sexual harassment, racism and 21 cases of actual or attempted rape over five years. Published in full by the company.",
    source: "Rio Tinto · Elizabeth Broderick & Co.",
    url: "https://www.riotinto.com/en/sustainability/respect-inclusion-diversity/everyday-respect",
  },
  {
    kicker: "Parliamentary Inquiry",
    year: "2022",
    title: "“Enough is Enough” — Sexual harassment in WA mining",
    summary:
      "Western Australian parliamentary inquiry found sexual harassment was generally accepted and overlooked across FIFO mining operations, with women routinely facing assault, intimidation and unsafe accommodation.",
    source: "Parliament of Western Australia",
    url: "https://www.parliament.wa.gov.au/Parliament/commit.nsf/($All)/EF1DF1A3F5DF74A848258869000E6B32?opendocument=",
  },
  {
    kicker: "Industry Disclosure",
    year: "2024",
    title: "Sexual Harassment — BHP",
    summary:
      "BHP publicly discloses substantiated cases of sexual harassment and assault across its operations and outlines its prevention, response and support program — a first-of-its-kind transparency move from a major miner.",
    source: "BHP Sustainability",
    url: "https://www.bhp.com/sustainability/safety-health/sexual-harassment",
  },
  {
    kicker: "Global Survey",
    year: "2021",
    title: "Why women are leaving the mining industry — McKinsey",
    summary:
      "Survey of over 1,000 women in mining across 12 countries: women are far more likely than men to report harassment, slower advancement and unequal pay — and are leaving the sector at materially higher rates.",
    source: "McKinsey & Company",
    url: "https://www.mckinsey.com/industries/metals-and-mining/our-insights/why-women-are-leaving-the-mining-industry-and-what-mining-companies-can-do-about-it",
  },
  {
    kicker: "Sector Benchmark",
    year: "2023",
    title: "Mine 2023: Diversity in the boardroom — PwC",
    summary:
      "PwC's annual review of the world's 40 largest miners found women still hold under a third of board seats and a small minority of executive roles, with progress slowing year-on-year.",
    source: "PwC Global",
    url: "https://www.pwc.com/gx/en/industries/energy-utilities-resources/publications/mine.html",
  },
  {
    kicker: "Industry Study",
    year: "2016",
    title: "Has mining discovered its next great resource? — EY × WIM UK",
    summary:
      "Landmark EY and Women in Mining UK study of the top 30 listed miners: women held just 9% of board seats and a fraction of executive roles, with a clear business case for closing the gap.",
    source: "EY × WIM UK · hosted by IWiM",
    url: "https://internationalwim.org/iwim-reports/has-mining-discovered-its-next-great-resource/",
  },

];

function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Nav />
      <PageHero
        kicker="Research & Case Studies"
        title={<>The record of</>}
        accent="women in mining."
      />

      <section className="py-16 lg:py-20 px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div className="space-y-3">
              <Kicker label="The evidence" />
              <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
                Six studies that tell the story.
              </h2>
            </div>
            <p className="text-sm text-muted-foreground max-w-md">
              Every entry below links to the original publisher. Nothing here is paraphrased without a citation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {STUDIES.map((s, i) => (
              <motion.a
                key={s.title}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.9, delay: 0.05 + (i % 3) * 0.1, ease: EASE }}
                whileHover={{ y: -4 }}
                className="group flex flex-col rounded-2xl border border-rule bg-card p-7 min-h-[420px] hover:border-foreground/40 hover:shadow-xl transition-all"
              >
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] font-display">
                  <span className="text-primary">{s.kicker}</span>
                  <span className="text-muted-foreground">{s.year}</span>
                </div>
                <h3 className="font-display text-xl lg:text-2xl font-semibold leading-[1.2] tracking-tight mt-6">
                  {s.title}
                </h3>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed flex-1">
                  {s.summary}
                </p>
                <div className="mt-6 pt-4 border-t border-rule flex items-center justify-between gap-3">
                  <span className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    {s.source}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[12px] tracking-[0.18em] uppercase font-display text-foreground group-hover:gap-2.5 transition-all">
                    Read <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 px-6 border-t border-rule">
        <div className="mx-auto max-w-[1200px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.15, ease: EASE }}
            className="rounded-2xl bg-foreground text-background p-10 lg:p-14 grid lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-8 space-y-3">
              <div className="kicker opacity-70">Press</div>
              <h3 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight">
                For media enquiries, <span className="gradient-text">get in touch.</span>
              </h3>
              <p className="opacity-80 max-w-xl">Spokesperson requests, research data and high-resolution imagery are available on request.</p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <a href="mailto:press@womeninmining.org.uk" className="inline-flex items-center gap-2 font-display text-[11px] tracking-[0.22em] uppercase border border-background/80 rounded-full px-5 py-3 hover:bg-background hover:text-foreground transition-colors">
                <Mail className="w-4 h-4" /> press@wimuk.org
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
