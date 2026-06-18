import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { PageShell, Section } from "@/components/site/PageShell";
import { Kicker } from "@/components/site/Kicker";
import { ArrowRight, ExternalLink } from "lucide-react";
import sevenoaks1 from "@/assets/sevenoaks-1.mp4.asset.json";
import sevenoaks2 from "@/assets/sevenoaks-2.mp4.asset.json";
import sevenoaks3 from "@/assets/sevenoaks-3.mp4.asset.json";

const SEVENOAKS_VIDEOS = [
  { src: sevenoaks1.url, label: "Clip 1" },
  { src: sevenoaks2.url, label: "Clip 2" },
  { src: sevenoaks3.url, label: "Clip 3" },
];

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title: "Case Studies — Women in Mining UK" },
      { name: "description", content: "Verified research and case studies on women in mining — Rio Tinto Everyday Respect, BHP, McKinsey, PwC, EY × WIM UK and more." },
      { property: "og:title", content: "Case Studies — Women in Mining UK" },
      { property: "og:description", content: "Verified research and case studies documenting the record of women in mining." },
      { property: "og:url", content: "https://wim-uk.lovable.app/case-studies" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/case-studies" }],
  }),
  component: CaseStudiesPage,
});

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

function CaseStudiesPage() {
  return (
    <PageShell
      kicker="Research / Case Studies"
      title="The record of"
      accent="women in mining."
      intro="Verified research, parliamentary inquiries and industry disclosures. Every entry links to the original publisher — nothing here is paraphrased without a citation."
    >
      <Section>
        <div className="grid lg:grid-cols-12 gap-10 items-center mb-12">
          <figure className="lg:col-span-5 overflow-hidden rounded-2xl border border-rule">
            <img
              src="https://www.womeninmining.org.uk/wp-content/uploads/2025/06/241128-WIM-100-Symposium-IOD-copyright-Charlotte-Knee-Photography-294-1024x682.jpg"
              alt="Speaker on stage at the WIM100 Symposium, Institute of Directors, London"
              loading="lazy"
              className="w-full h-[280px] lg:h-[360px] object-cover object-center"
            />
            <figcaption className="px-4 py-2 text-[11px] text-muted-foreground border-t border-rule">
              WIM100 Symposium · IOD London · © Charlotte Knee Photography
            </figcaption>
          </figure>
          <div className="lg:col-span-7 space-y-3">
            <Kicker label="The evidence" />
            <h2 className="font-display font-semibold text-2xl lg:text-3xl tracking-tight">
              Why representation matters — sourced.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Inquiries, peer-reviewed research and industry disclosures. Each entry links back to the original publisher.
            </p>
          </div>
        </div>

        {/* Featured: Sevenoaks Classroom to Boardroom */}
        <article className="mb-16 border-t border-primary/30 pt-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="kicker text-primary">Featured partnership · 2025</span>
                <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-display">Sevenoaks School</span>
              </div>
              <h3 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight leading-[1.1]">
                Classroom to Boardroom — Sevenoaks School.
              </h3>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                WIM UK supports Sevenoaks School's <em>Classroom to Boardroom</em> programme, which brings senior industry leaders into the sixth form to give girls a direct line of sight into careers they rarely see modelled. Mining sits alongside finance, law and engineering — pupils hear first-hand what the work involves, what the route in looks like, and what the sector is doing about representation.
              </p>
              <a
                href="https://www.sevenoaksschool.org/classroom-to-boardroom/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-6 text-[12px] tracking-[0.18em] uppercase font-display text-foreground hover:text-primary transition-colors"
              >
                Visit the programme <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <div className="mt-8 text-[11px] text-muted-foreground">
                Sevenoaks School · Classroom to Boardroom · WIM UK
              </div>
            </div>
            <div className="lg:col-span-5 order-1 lg:order-2">
              <SevenoaksRotator />
            </div>
          </div>
        </article>


        <div className="space-y-3 mb-10">
          <Kicker label="Further research" />
          <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">Research, reviews and inquiries.</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CASE_STUDIES.map((a) => (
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
    </PageShell>
  );
}

function SevenoaksRotator() {
  const [index, setIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const goTo = (i: number) => setIndex(((i % SEVENOAKS_VIDEOS.length) + SEVENOAKS_VIDEOS.length) % SEVENOAKS_VIDEOS.length);

  // Auto-advance every 6s; also advance when a clip ends.
  useEffect(() => {
    const t = setTimeout(() => goTo(index + 1), 6000);
    return () => clearTimeout(t);
  }, [index]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
  }, [index]);

  return (
    <div className="w-full max-w-[340px] mx-auto">
      <div className="relative mx-auto rounded-[2.75rem] bg-neutral-900 p-[6px] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)] ring-1 ring-black/30">
        {/* Side buttons */}
        <div className="absolute -left-[2px] top-28 h-12 w-[2px] rounded-l bg-neutral-800" />
        <div className="absolute -left-[2px] top-44 h-16 w-[2px] rounded-l bg-neutral-800" />
        <div className="absolute -right-[2px] top-36 h-20 w-[2px] rounded-r bg-neutral-800" />
        <div className="relative w-full aspect-[9/16] overflow-hidden rounded-[2.4rem] bg-black">
          {/* Dynamic Island */}
          <div className="absolute left-1/2 top-2.5 z-10 h-[22px] w-[90px] -translate-x-1/2 rounded-full bg-black" />
          <video
            ref={videoRef}
            key={SEVENOAKS_VIDEOS[index].src}
            src={SEVENOAKS_VIDEOS[index].src}
            autoPlay
            muted
            playsInline
            controls
            preload="auto"
            onEnded={() => goTo(index + 1)}
            className="w-full h-full object-contain"
            style={{ imageRendering: "auto" }}
          />
        </div>
      </div>
      <div className="flex items-center justify-center gap-2 mt-4">
        {SEVENOAKS_VIDEOS.map((v, i) => (
          <button
            key={v.src}
            type="button"
            aria-label={`Show ${v.label}`}
            onClick={() => goTo(i)}
            className={`h-2 rounded-full transition-all ${i === index ? "w-8 bg-primary" : "w-2 bg-muted-foreground/40 hover:bg-muted-foreground/70"}`}
          />
        ))}
      </div>
    </div>
  );
}


