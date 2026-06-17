import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Briefcase, MapPin } from "lucide-react";
import { TopBar } from "@/components/site/TopBar";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Kicker } from "@/components/site/Kicker";
import { PageHero } from "@/components/site/PageHero";
import heroImg from "@/assets/hero-careers.jpg";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Women in Mining UK" },
      { name: "description", content: "A curated jobs board and career resources for women working in or moving into the mining and metals sector." },
      { property: "og:title", content: "Careers — Women in Mining UK" },
      { property: "og:description", content: "Roles, mentors and resources for a career in mining." },
    ],
  }),
  component: Page,
});

const EASE = [0.16, 1, 0.3, 1] as const;

const REASONS = [
  { no: "01", h: "Purpose at scale", b: "Mining underpins the energy transition. The decisions made now define the next century." },
  { no: "02", h: "Real responsibility, early", b: "Operations move fast and reward people who can lead a team, a site or a programme — not just a slide." },
  { no: "03", h: "A global career", b: "Every continent, every commodity. Build a career that travels with you." },
  { no: "04", h: "A growing community", b: "WIM UK members open doors, share mentors, and back each other across roles and countries." },
];

const JOBS = [
  { role: "Head of Sustainability", company: "Anglo American", place: "London, UK" },
  { role: "Senior Mine Geologist", company: "Newmont", place: "Perth, Australia" },
  { role: "ESG Programme Lead", company: "Rio Tinto", place: "Montreal, Canada" },
  { role: "Director, Critical Minerals", company: "Wood Mackenzie", place: "London, UK" },
];

function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Nav />
      <PageHero
        kicker="Careers / In the industry"
        title={<>Build a career</>}
        accent="that moves the world."
        intro="Mining is the supply chain behind every modern technology. WIM UK helps women find the roles, mentors and employers that fit their ambition."
        image={heroImg}
        imageAlt="Woman engineer at a mine site"
      />

      <section className="py-24 px-6 bg-secondary border-y border-rule">
        <div className="mx-auto max-w-[1200px]">
          <div className="text-center space-y-5 mb-14">
            <div className="flex justify-center"><Kicker label="Why Mining" /></div>
            <h2 className="font-display font-semibold text-3xl lg:text-5xl tracking-tight max-w-[22ch] mx-auto">
              Four reasons to choose <span className="gradient-text">this industry.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {REASONS.map((r, i) => {
              const isLarge = i === 0 || i === 3;
              return (
                <motion.article
                  key={r.no}
                  initial={{ opacity: 0, y: 40, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: EASE }}
                  whileHover={{ y: -6 }}
                  className={`group relative rounded-2xl border border-rule overflow-hidden ${
                    isLarge ? "bg-primary/[0.04] p-10 sm:p-12" : "bg-card p-8 sm:p-10"
                  }`}
                >
                  <span className="absolute top-4 right-6 text-[88px] font-display font-bold leading-none text-foreground/[0.045]">{r.no}</span>
                  <div className="relative z-10">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">{r.h}.</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground max-w-md">{r.b}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
            <div className="space-y-4">
              <Kicker label="Jobs Board / Featured" />
              <h2 className="font-display font-semibold text-3xl lg:text-5xl tracking-tight">Open roles.</h2>
            </div>
            <a href="#" className="btn-pill-outline">View all <ArrowRight className="w-3.5 h-3.5" /></a>
          </div>
          <div className="space-y-3">
            {JOBS.map((j, i) => (
              <motion.a
                href="#"
                key={j.role}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 1.0, delay: 0.15 + i * 0.1, ease: EASE }}
                className="block rounded-2xl border border-rule bg-card p-6 lg:p-7 hover:border-primary/40 transition-colors group"
              >
                <div className="grid lg:grid-cols-12 gap-4 items-center">
                  <div className="lg:col-span-1 w-10 h-10 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center">
                    <Briefcase className="w-4 h-4 text-primary" />
                  </div>
                  <div className="lg:col-span-6">
                    <h3 className="font-display text-xl font-semibold tracking-tight">{j.role}</h3>
                    <p className="text-sm text-muted-foreground">{j.company}</p>
                  </div>
                  <div className="lg:col-span-4 text-sm text-muted-foreground flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" /> {j.place}
                  </div>
                  <div className="lg:col-span-1 lg:text-right">
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors inline" />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
