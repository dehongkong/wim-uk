import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { TopBar } from "@/components/site/TopBar";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Kicker } from "@/components/site/Kicker";
import { PageHero } from "@/components/site/PageHero";
import heroImg from "@/assets/hero-wim100.jpg";

export const Route = createFileRoute("/wim100")({
  head: () => ({
    meta: [
      { title: "WIM100 — 100 Global Inspirational Women in Mining" },
      { name: "description", content: "Every two years we publish the 100 Global Inspirational Women in Mining — celebrating leaders across the industry." },
      { property: "og:title", content: "WIM100 — Women in Mining UK" },
      { property: "og:description", content: "Celebrating 100 inspirational women shaping the global mining industry." },
    ],
  }),
  component: Page,
});

const EASE = [0.16, 1, 0.3, 1] as const;

const PROFILES = [
  { name: "Dr. Amara Okafor", role: "Chief Geologist", country: "Nigeria" },
  { name: "Ines Larrañaga", role: "VP Sustainability", country: "Chile" },
  { name: "Mei Lin Zhao", role: "Mine Manager", country: "Australia" },
  { name: "Sofia Ricci", role: "Head of Exploration", country: "Italy" },
  { name: "Priya Raman", role: "Chief Operating Officer", country: "India" },
  { name: "Naledi Mokoena", role: "Director of Innovation", country: "South Africa" },
];

function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Nav />
      <PageHero
        kicker="WIM100 / Since 2013"
        title={<>100 inspirational women</>}
        accent="shaping global mining."
        intro="Every two years WIM UK publishes a global edition celebrating the women redefining leadership, science and stewardship across the mining and metals sector."
        image={heroImg}
        imageAlt="Portraits of women in mining"
      />

      <section className="py-20 px-6 border-t border-rule bg-secondary">
        <div className="mx-auto max-w-[1200px]">
          <div className="text-center space-y-5 mb-14">
            <div className="flex justify-center"><Kicker label="2024 Edition · Featured" /></div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
              className="font-display font-semibold text-3xl lg:text-5xl tracking-tight max-w-[22ch] mx-auto"
            >
              Six leaders from this year's <span className="gradient-text">global hundred.</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {PROFILES.map((p, i) => (
              <motion.article
                key={p.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1.1, delay: 0.15 + i * 0.1, ease: EASE }}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-rule bg-card overflow-hidden"
              >
                <div className="aspect-[4/5] bg-gradient-to-br from-primary/10 to-foreground/5 flex items-end p-6 relative overflow-hidden">
                  <span className="absolute top-4 right-6 text-[64px] font-display font-bold leading-none text-foreground/[0.06]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="text-foreground/30 font-display text-7xl font-bold tracking-tighter">
                    {p.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                </div>
                <div className="p-6 space-y-1">
                  <h3 className="font-display text-xl font-semibold tracking-tight">{p.name}</h3>
                  <p className="text-sm text-muted-foreground">{p.role}</p>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-primary font-display pt-2">{p.country}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="mx-auto max-w-[1200px] grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <Kicker label="Past Editions" />
            <h3 className="font-display font-semibold text-3xl lg:text-5xl tracking-tight">
              Six editions. <span className="gradient-text">600 women.</span> One decade of recognition.
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
              The full archive — 2013, 2016, 2018, 2020, 2022 and 2024 — is available to download as a PDF.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href="#" className="btn-pill"><Download className="w-3.5 h-3.5" /> Download 2024</a>
              <a href="#" className="btn-pill-outline">All editions <ArrowRight className="w-3.5 h-3.5" /></a>
            </div>
          </div>
          <div className="lg:col-span-5 grid grid-cols-3 gap-3">
            {["2013", "2016", "2018", "2020", "2022", "2024"].map((y, i) => (
              <motion.div
                key={y}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.1, ease: EASE }}
                className="aspect-[3/4] rounded-xl border border-rule bg-secondary flex items-center justify-center font-display font-bold text-2xl tracking-tight"
              >
                {y}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
