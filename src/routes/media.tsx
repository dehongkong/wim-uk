import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { TopBar } from "@/components/site/TopBar";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Kicker } from "@/components/site/Kicker";
import { PageHero } from "@/components/site/PageHero";
import heroImg from "@/assets/hero-media.jpg";

export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [
      { title: "Media — Women in Mining UK" },
      { name: "description", content: "Press releases, research and editorial coverage from Women in Mining UK." },
      { property: "og:title", content: "Media — Women in Mining UK" },
      { property: "og:description", content: "Press releases, research and editorial from WIM UK." },
    ],
  }),
  component: Page,
});

const EASE = [0.16, 1, 0.3, 1] as const;

const ARTICLES = [
  { kicker: "Research", date: "May 2026", title: "The gender pay gap in UK mining: 2026 update" },
  { kicker: "Op-ed", date: "Apr 2026", title: "Why critical minerals need a critical mass of women" },
  { kicker: "Interview", date: "Mar 2026", title: "In conversation with the 2024 WIM100 honourees" },
  { kicker: "Report", date: "Feb 2026", title: "Boardroom diversity in the FTSE mining cohort" },
  { kicker: "Feature", date: "Jan 2026", title: "From core sample to C-suite: five career arcs" },
  { kicker: "Briefing", date: "Dec 2025", title: "WIM UK 2025 annual review" },
];

function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Nav />
      <PageHero
        kicker="Media / Editorial"
        title={<>Writing the record of</>}
        accent="women in mining."
        intro="Research, op-eds and long-form interviews — WIM UK's editorial work shapes the public narrative on diversity, leadership and the future of the sector."
        image={heroImg}
        imageAlt="Stack of newspapers and magazines on a desk"
      />

      <section className="py-20 px-6 border-t border-rule">
        <div className="mx-auto max-w-[1200px]">
          <Kicker label="Featured" />
          <motion.a
            href="#"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
            className="mt-8 block rounded-2xl border border-rule bg-card p-10 lg:p-14 grid lg:grid-cols-12 gap-10 items-end hover:border-primary/40 transition-colors group"
          >
            <div className="lg:col-span-8 space-y-5">
              <div className="kicker text-primary">Research · May 2026</div>
              <h3 className="font-display text-3xl lg:text-5xl font-semibold leading-[1.05] tracking-tight">
                The gender pay gap in <span className="gradient-text">UK mining:</span> 2026 update.
              </h3>
              <p className="text-muted-foreground text-base lg:text-lg leading-relaxed max-w-2xl">
                A decade after our first audit, WIM UK's annual research finds the gap has narrowed — but the gap at the top has barely moved.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <span className="inline-flex items-center gap-2 font-display text-[12px] tracking-[0.22em] uppercase text-primary group-hover:gap-3 transition-all">
                Read the report <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </motion.a>
        </div>
      </section>

      <section className="py-24 px-6 bg-secondary border-y border-rule">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
            <div className="space-y-4">
              <Kicker label="Latest" />
              <h2 className="font-display font-semibold text-3xl lg:text-5xl tracking-tight">From the desk.</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ARTICLES.map((a, i) => (
              <motion.a
                href="#"
                key={a.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1.1, delay: 0.15 + i * 0.1, ease: EASE }}
                whileHover={{ y: -6 }}
                className="block rounded-2xl border border-rule bg-card p-8 hover:border-primary/40 transition-colors group min-h-[260px] flex flex-col justify-between"
              >
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] font-display">
                  <span className="text-primary">{a.kicker}</span>
                  <span className="text-muted-foreground">{a.date}</span>
                </div>
                <h3 className="font-display text-xl lg:text-2xl font-semibold leading-[1.15] tracking-tight mt-8">
                  {a.title}
                </h3>
                <div className="mt-6 inline-flex items-center gap-2 text-[12px] tracking-[0.18em] uppercase text-muted-foreground group-hover:text-primary transition-colors font-display">
                  Read <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="mx-auto max-w-[1200px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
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
