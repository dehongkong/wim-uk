import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Handshake } from "lucide-react";
import { TopBar } from "@/components/site/TopBar";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Kicker } from "@/components/site/Kicker";
import { PageHero } from "@/components/site/PageHero";
import heroImg from "@/assets/hero-partners.jpg";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "Partners — Women in Mining UK" },
      { name: "description", content: "Our partners power WIM UK's research, events, and global outreach across the mining and metals sector." },
      { property: "og:title", content: "Partners — Women in Mining UK" },
      { property: "og:description", content: "The companies and institutions powering WIM UK's mission." },
    ],
  }),
  component: Page,
});

const EASE = [0.16, 1, 0.3, 1] as const;

const TIERS = [
  { name: "Principal", note: "Lead sponsors driving the WIM UK programme.", brands: ["Rio Tinto", "BHP", "Anglo American", "Glencore"] },
  { name: "Strategic", note: "Long-term partners across research and events.", brands: ["Newmont", "Vale", "Antofagasta", "Teck", "First Quantum", "Barrick"] },
  { name: "Supporting", note: "Industry, advisory and academic supporters.", brands: ["SRK Consulting", "Wood Mackenzie", "KPMG", "EY", "Imperial College", "CRU", "Hatch", "Fasken"] },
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
        intro="Our partners fund the research, convene the events and open the doors that turn advocacy into industry change."
        image={heroImg}
        imageAlt="Industry partners around a meeting table"
      />

      {TIERS.map((tier, ti) => (
        <section key={tier.name} className="py-20 px-6 border-t border-rule">
          <div className="mx-auto max-w-[1200px]">
            <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
              <div className="lg:col-span-5 space-y-4">
                <Kicker label={`0${ti + 1} / ${tier.name}`} />
                <h2 className="font-display font-semibold text-3xl lg:text-5xl tracking-tight">
                  {tier.name} <span className="gradient-text">partners.</span>
                </h2>
              </div>
              <p className="lg:col-span-7 text-muted-foreground text-base lg:text-lg leading-relaxed lg:pl-12">
                {tier.note}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {tier.brands.map((b, i) => (
                <motion.div
                  key={b}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 1.0, delay: 0.15 + i * 0.08, ease: EASE }}
                  whileHover={{ y: -4 }}
                  className="aspect-[5/3] rounded-2xl border border-rule bg-card flex items-center justify-center px-6 transition-colors hover:border-primary/40"
                >
                  <span className="font-display font-semibold text-lg tracking-tight text-center">{b}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="py-24 px-6">
        <div className="mx-auto max-w-[1200px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
            className="rounded-2xl bg-primary text-primary-foreground p-10 lg:p-16 grid lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-8 space-y-4">
              <div className="kicker opacity-80">Become a partner</div>
              <h3 className="font-display font-semibold text-3xl lg:text-5xl tracking-tight max-w-[20ch]">
                Power the next decade of women in mining.
              </h3>
              <p className="opacity-85 max-w-xl">
                Partnership underwrites the research, scholarships and global convenings that move the industry forward.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <a href="#" className="inline-flex items-center gap-2 font-display text-[11px] tracking-[0.22em] uppercase border border-primary-foreground/80 rounded-full px-6 py-3.5 hover:bg-primary-foreground hover:text-primary transition-colors">
                <Handshake className="w-4 h-4" /> Talk to the team <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
