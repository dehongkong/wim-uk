import { createFileRoute } from "@tanstack/react-router";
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
      { name: "description", content: "Our partners power WIM UK's research, events, scholarships and global outreach across the mining and metals sector." },
      { property: "og:title", content: "Partners — Women in Mining UK" },
      { property: "og:description", content: "The companies and institutions powering WIM UK's mission." },
    ],
  }),
  component: Page,
});

const EASE = [0.16, 1, 0.3, 1] as const;

type Brand = { name: string; domain: string };

const TIERS: { name: string; note: string; brands: Brand[] }[] = [
  {
    name: "Principal",
    note: "Lead sponsors driving the WIM UK programme.",
    brands: [
      { name: "Rio Tinto", domain: "riotinto.com" },
      { name: "BHP", domain: "bhp.com" },
      { name: "Anglo American", domain: "angloamerican.com" },
      { name: "Glencore", domain: "glencore.com" },
    ],
  },
  {
    name: "Strategic",
    note: "Long-term partners across research and events.",
    brands: [
      { name: "Newmont", domain: "newmont.com" },
      { name: "Vale", domain: "vale.com" },
      { name: "Antofagasta", domain: "antofagasta.co.uk" },
      { name: "Teck", domain: "teck.com" },
      { name: "First Quantum", domain: "first-quantum.com" },
      { name: "Barrick", domain: "barrick.com" },
    ],
  },
  {
    name: "Supporting",
    note: "Industry, advisory and academic supporters.",
    brands: [
      { name: "SRK Consulting", domain: "srk.com" },
      { name: "Wood Mackenzie", domain: "woodmac.com" },
      { name: "KPMG", domain: "kpmg.com" },
      { name: "EY", domain: "ey.com" },
      { name: "Imperial College", domain: "imperial.ac.uk" },
      { name: "CRU", domain: "crugroup.com" },
      { name: "Hatch", domain: "hatch.com" },
      { name: "Fasken", domain: "fasken.com" },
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
        intro="Our partners fund the scholarships, research and events that turn advocacy into change — and that open careers in mining to women who would never otherwise have heard of the industry."
      />

      {TIERS.map((tier, ti) => (
        <section key={tier.name} className="py-20 px-6 border-t border-rule">
          <div className="mx-auto max-w-[1200px]">
            <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
              <div className="lg:col-span-5 space-y-4">
                <Kicker label={`0${ti + 1} / ${tier.name}`} />
                <h2 className="font-display font-semibold text-3xl lg:text-5xl tracking-tight">
                  {tier.name} partners.
                </h2>
              </div>
              <p className="lg:col-span-7 text-muted-foreground text-base lg:text-lg leading-relaxed lg:pl-12">
                {tier.note}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 border-t border-l border-rule">
              {tier.brands.map((b, i) => (
                <motion.div
                  key={b.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 1.0, delay: 0.1 + i * 0.06, ease: EASE }}
                  className="aspect-[5/3] border-r border-b border-rule flex flex-col items-center justify-center gap-3 px-6 bg-card"
                >
                  <BrandLogo name={b.name} domain={b.domain} size={44} className="grayscale opacity-90" />
                  <span className="kicker text-muted-foreground text-center">{b.name}</span>
                </motion.div>
              ))}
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
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <a href="#" className="inline-flex items-center gap-2 font-display text-[12px] tracking-[0.22em] uppercase border border-background px-6 py-3.5 hover:bg-background hover:text-foreground transition-colors">
              Talk to the team <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
