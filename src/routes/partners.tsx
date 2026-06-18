import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TopBar } from "@/components/site/TopBar";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Kicker } from "@/components/site/Kicker";
import { PageHero } from "@/components/site/PageHero";
import { BrandLogo } from "@/components/site/BrandLogo";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "Partners — Women in Mining UK" },
      { name: "description", content: "Foundation, Industry, Pro-Bono, Strategic, WIM100 and Internship partners that fund WIM UK's research, scholarships, events and global outreach." },
      { property: "og:title", content: "Partners — Women in Mining UK" },
      { property: "og:description", content: "Every partner powering the WIM UK mission, by tier." },
      { property: "og:url", content: "https://wim-uk.lovable.app/partners" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/partners" }],
  }),
  component: Page,
});

const EASE = [0.16, 1, 0.3, 1] as const;

type Brand = { name: string; domain: string; url?: string };

const TIERS: { name: string; note: string; brands: Brand[] }[] = [
  {
    name: "Foundation Partners",
    note: "Multi-year lead sponsors that underwrite WIM UK's flagship programmes.",
    brands: [
      { name: "Anglo American", domain: "angloamerican.com", url: "https://www.angloamerican.com/" },
      { name: "Glencore", domain: "glencore.com", url: "https://www.glencore.com/" },
      { name: "EY", domain: "ey.com", url: "https://www.ey.com/en_uk" },
      { name: "Teck Resources", domain: "teck.com", url: "https://www.teck.com/" },
    ],
  },
  {
    name: "Industry Partners",
    note: "Sector partners supporting research, events and education.",
    brands: [
      { name: "Deswik", domain: "deswik.com" },
      { name: "World Gold Council", domain: "gold.org" },
      { name: "British Gypsum", domain: "british-gypsum.com" },
      { name: "Emperor", domain: "emperor.works" },
      { name: "Imerys", domain: "imerys.com" },
    ],
  },
  {
    name: "Pro-Bono Partners",
    note: "Professional services partners providing in-kind support.",
    brands: [
      { name: "Fasken", domain: "fasken.com", url: "https://www.fasken.com/en" },
    ],
  },
  {
    name: "Strategic Partners",
    note: "Aligned organisations advancing diversity and early-career pathways.",
    brands: [
      { name: "Women on Boards", domain: "womenonboards.net" },
      { name: "Institute of Directors", domain: "iod.com", url: "https://www.iod.com/" },
      { name: "Young Mining Professionals", domain: "youngminingprofessionals.com" },
      { name: "Geologize", domain: "geologize.org" },
      { name: "Minerals Matter", domain: "minerals-matter.co.uk", url: "https://minerals-matter.co.uk/" },
    ],
  },
  {
    name: "WIM100 2026 Partners",
    note: "Sponsors of the seventh edition of 100 Global Inspirational Women in Mining.",
    brands: [
      { name: "BMO Capital Markets", domain: "bmo.com", url: "https://capitalmarkets.bmo.com/en/" },
      { name: "BCG", domain: "bcg.com", url: "https://www.bcg.com/" },
      { name: "Stratum International", domain: "stratum-international.com", url: "https://stratum-international.com/" },
    ],
  },
  {
    name: "Internships 2026 Partners",
    note: "Host companies for our 2026 paid internship programme.",
    brands: [
      { name: "Britannia Refined Metals", domain: "britanniarefinedmetals.com" },
      { name: "Mkango Resources", domain: "mkango.ca", url: "https://mkango.ca/" },
      { name: "International Tin Association", domain: "internationaltin.org", url: "https://www.internationaltin.org/" },
      { name: "The Copper Mark", domain: "coppermark.org", url: "https://coppermark.org/" },
      { name: "World Gold Council", domain: "gold.org" },
    ],
  },
  {
    name: "Media & Conference Partners",
    note: "Media, conferences and creative partners that amplify the WIM UK voice.",
    brands: [
      { name: "Mining Journal", domain: "mining-journal.com" },
      { name: "FT Live", domain: "live.ft.com" },
      { name: "Mining Indaba", domain: "miningindaba.com", url: "https://miningindaba.com/" },
      { name: "UK Mining Conference", domain: "ukminingconference.co.uk" },
      { name: "Responsible Raw Materials", domain: "responsiblerawmaterials.com" },
      { name: "LME Week", domain: "lme.com", url: "https://www.lme.com/en/events/lme-week" },
      { name: "Natural Resources Forum", domain: "naturalresourcesforum.com", url: "https://naturalresourcesforum.com/" },
      { name: "Aspermont", domain: "aspermont.com" },
      { name: "Egg Design Group", domain: "egg-design.com" },
      { name: "Charlotte Knee Photography", domain: "charlotteknee.com" },
      { name: "Resourcing Tomorrow", domain: "resourcingtomorrow.com" },
      { name: "London Indaba", domain: "londonindaba.com" },
    ],
  },
];

function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Nav />
      <PageHero
        kicker="Partners / The Network"
        title={<>The companies powering</>}
        accent="the WIM UK mission."
        intro="Our partners fund the scholarships, research, events and internships that turn advocacy into change."
      />

      <section className="py-16 px-6 border-t border-rule">
        <div className="mx-auto max-w-[1200px] grid lg:grid-cols-12 gap-10 items-center">
          <figure className="lg:col-span-5 overflow-hidden rounded-2xl border border-rule">
            <img
              src="https://www.womeninmining.org.uk/wp-content/uploads/2025/06/241128-WIM-100-Symposium-IOD-copyright-Charlotte-Knee-Photography-430-1024x682.jpg"
              alt="WIM UK members and partners at the WIM100 Symposium, Institute of Directors, London"
              loading="lazy"
              className="w-full h-[280px] lg:h-[360px] object-cover object-center"
            />
            <figcaption className="px-4 py-2 text-[11px] text-muted-foreground border-t border-rule">
              WIM100 Symposium · IOD London · © Charlotte Knee Photography
            </figcaption>
          </figure>
          <div className="lg:col-span-7 space-y-3">
            <Kicker label="Together" />
            <h2 className="font-display font-semibold text-2xl lg:text-3xl tracking-tight">
              Powered by partnership.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Foundation, Industry, Pro-Bono, Strategic, WIM100, Internship, Media and Conference partners — the companies that make the WIM UK mission possible.
            </p>
          </div>
        </div>
      </section>

      {TIERS.map((tier, ti) => (
        <section key={tier.name} className="py-16 lg:py-20 px-6 border-t border-rule">
          <div className="mx-auto max-w-[1200px]">
            <div className="grid lg:grid-cols-12 gap-10 items-end mb-10">
              <div className="lg:col-span-5 space-y-4">
                <Kicker label={`0${ti + 1} / ${tier.name}`} />
                <h2 className="font-display font-semibold text-2xl lg:text-4xl tracking-tight">
                  {tier.name}.
                </h2>
              </div>
              <p className="lg:col-span-7 text-muted-foreground text-base lg:text-lg leading-relaxed lg:pl-12">
                {tier.note}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 border-t border-l border-rule">
              {tier.brands.map((b, i) => {
                const inner = (
                  <BrandLogo name={b.name} domain={b.domain} size={56} />
                );
                return (
                  <motion.div
                    key={b.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.9, delay: 0.05 + i * 0.04, ease: EASE }}
                    className="aspect-[5/3] border-r border-b border-rule flex flex-col items-center justify-center px-6 bg-card"
                  >
                    {b.url ? (
                      <a href={b.url} target="_blank" rel="noopener noreferrer" className="block">
                        {inner}
                      </a>
                    ) : (
                      inner
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <section className="py-24 px-6 border-t border-rule bg-foreground text-background">
        <div className="mx-auto max-w-[1200px] grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-5">
            <div className="kicker opacity-70">Become a partner</div>
            <h3 className="font-display font-semibold text-3xl lg:text-5xl tracking-tight max-w-[20ch]">
              Power the next decade of women in mining.
            </h3>
            <p className="opacity-80 max-w-xl leading-relaxed">
              Partnership underwrites our scholarships, schools outreach, mentoring and the research that holds the industry accountable.
              Enquiries — jo.birch@womeninmining.org.uk.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link to="/contact" className="inline-flex items-center gap-2 font-display text-[12px] tracking-[0.22em] uppercase border border-background px-6 py-3.5 hover:bg-background hover:text-foreground transition-colors">
              Talk to the team <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
