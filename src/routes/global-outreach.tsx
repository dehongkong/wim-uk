import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { TopBar } from "@/components/site/TopBar";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Kicker } from "@/components/site/Kicker";
import { PageHero } from "@/components/site/PageHero";
import heroImg from "@/assets/hero-global.jpg";

export const Route = createFileRoute("/global-outreach")({
  head: () => ({
    meta: [
      { title: "Global Outreach — Women in Mining UK" },
      { name: "description", content: "WIM UK partners with sister chapters and networks across four continents to advance women in mining globally." },
      { property: "og:title", content: "Global Outreach — Women in Mining UK" },
      { property: "og:description", content: "A worldwide network of women in mining chapters and partners." },
    ],
  }),
  component: Page,
});

const EASE = [0.16, 1, 0.3, 1] as const;

const REGIONS = [
  { name: "Africa", chapters: ["South Africa", "Ghana", "Tanzania", "DRC", "Zambia"], n: "01" },
  { name: "Americas", chapters: ["Canada", "USA", "Brazil", "Chile", "Peru"], n: "02" },
  { name: "Asia-Pacific", chapters: ["Australia", "Indonesia", "Mongolia", "Philippines"], n: "03" },
  { name: "Europe", chapters: ["United Kingdom", "Sweden", "Finland", "Spain", "Portugal"], n: "04" },
];

function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Nav />
      <PageHero
        kicker="Global Outreach / Worldwide"
        title={<>One network,</>}
        accent="four continents."
        intro="WIM UK works alongside sister chapters and partner organisations to make sure progress for women in mining is a global standard, not a regional exception."
        image={heroImg}
        imageAlt="Earth from space with city lights showing global network"
      />

      <section className="py-24 px-6 bg-secondary border-y border-rule">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {REGIONS.map((r, i) => {
              const isLarge = i === 0 || i === 3;
              return (
                <motion.article
                  key={r.name}
                  initial={{ opacity: 0, y: 40, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: EASE }}
                  whileHover={{ y: -6 }}
                  className={`group relative rounded-2xl border border-rule overflow-hidden ${
                    isLarge ? "bg-primary/[0.04] p-10 sm:p-12" : "bg-card p-8 sm:p-10"
                  }`}
                >
                  <span className="absolute top-4 right-6 text-[88px] font-display font-bold leading-none text-foreground/[0.045]">
                    {r.n}
                  </span>
                  <div className="relative z-10">
                    <div className="mb-6 w-12 h-12 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                      {r.name}
                    </h3>
                    <ul className="mt-5 space-y-1.5 text-[15px] text-muted-foreground">
                      {r.chapters.map((c) => (
                        <li key={c} className="flex items-center gap-3">
                          <span className="h-px w-4 bg-primary" /> {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="mx-auto max-w-[1200px] text-center space-y-6">
          <div className="flex justify-center"><Kicker label="Sister Chapters" /></div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
            className="font-display font-semibold text-3xl lg:text-5xl tracking-tight max-w-[22ch] mx-auto"
          >
            Local networks, <span className="gradient-text">global momentum.</span>
          </motion.h2>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
            WIM UK collaborates with more than 30 affiliated chapters worldwide, sharing research, programming and policy work to accelerate change in every jurisdiction.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
