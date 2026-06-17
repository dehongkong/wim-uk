import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, School, GraduationCap, Award } from "lucide-react";
import { TopBar } from "@/components/site/TopBar";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Kicker } from "@/components/site/Kicker";
import { PageHero } from "@/components/site/PageHero";
import heroImg from "@/assets/hero-education.jpg";

export const Route = createFileRoute("/education")({
  head: () => ({
    meta: [
      { title: "Education — Women in Mining UK" },
      { name: "description", content: "Schools outreach, university partnerships and bursaries that open mining careers to the next generation of women." },
      { property: "og:title", content: "Education — Women in Mining UK" },
      { property: "og:description", content: "Programmes opening mining careers to the next generation." },
    ],
  }),
  component: Page,
});

const EASE = [0.16, 1, 0.3, 1] as const;

const PROGRAMMES = [
  { icon: School, no: "01", title: "Schools", body: "Industry ambassadors visit secondary schools across the UK to introduce mining and earth sciences as a career — and to challenge what students think a geologist or mining engineer looks like." },
  { icon: GraduationCap, no: "02", title: "Universities", body: "Bursaries, mentorship and chapter partnerships at Imperial, Camborne, Leeds, Exeter and beyond — connecting undergraduates with the WIM UK network long before graduation." },
  { icon: Award, no: "03", title: "Bursaries", body: "Annual bursaries supporting women in earth-science and mining-engineering degrees who would otherwise be locked out by cost." },
];

function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Nav />
      <PageHero
        kicker="Education / Next Generation"
        title={<>Opening the door to</>}
        accent="the next generation."
        intro="WIM UK works with schools, universities and industry partners to make sure the pipeline of talent into mining looks like the world the industry serves."
        image={heroImg}
        imageAlt="Students examining rock samples in a geology classroom"
      />

      <section className="py-24 px-6 bg-secondary border-y border-rule">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {PROGRAMMES.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.article
                  key={p.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: EASE }}
                  whileHover={{ y: -6 }}
                  className="group relative rounded-2xl border border-rule bg-card p-10 overflow-hidden"
                >
                  <span className="absolute top-4 right-6 text-[88px] font-display font-bold leading-none text-foreground/[0.045]">
                    {p.no}
                  </span>
                  <div className="relative z-10">
                    <div className="mb-6 w-12 h-12 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-display text-2xl lg:text-3xl font-semibold tracking-tight">{p.title}.</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{p.body}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="mx-auto max-w-[1200px] grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <Kicker label="Apply / 2026" />
            <h3 className="font-display font-semibold text-3xl lg:text-5xl tracking-tight">
              Applications for the <span className="gradient-text">2026 bursary</span> are open.
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
              Three £8,000 bursaries are awarded annually to undergraduate women studying earth-science or mining-engineering degrees in the UK.
            </p>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <a href="#" className="btn-pill">Apply now <ArrowRight className="w-3.5 h-3.5" /></a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
