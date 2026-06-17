import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Megaphone, Compass, Network, GraduationCap, Sparkles, ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-women-mining.jpg";
import oreImg from "@/assets/feature-ore.jpg";
import leaderImg from "@/assets/feature-leader.jpg";
import { TopBar } from "@/components/site/TopBar";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Kicker } from "@/components/site/Kicker";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "About — Women in Mining UK" },
      {
        name: "description",
        content:
          "Founded in 2006, Women in Mining UK advocates for women across the mining and metals sector — advancing leadership, research, and an inclusive community.",
      },
      { property: "og:title", content: "About — Women in Mining UK" },
      {
        property: "og:description",
        content: "An inclusive community amplifying women's voices across mining and metals.",
      },
    ],
  }),
  component: AboutPage,
});

const PILLARS = [
  { no: "01", word: "Advocate", sub: "for women", icon: Megaphone,
    body: "We speak for women in the mining sector, informing industry participants and decision-makers of the challenges and opportunities women find in pursuing careers in mining companies and mining-related businesses." },
  { no: "02", word: "Lead", sub: "with research", icon: Compass,
    body: "Through partnerships with leading mining companies, WIM UK provides thought leadership, analysis and research on the business case for diversity, inclusion and the economic advancement of women across the sector." },
  { no: "03", word: "Connect", sub: "the network", icon: Network,
    body: "Our strong network is used to progress professional goals and career aspirations. Membership is complimentary — open to both women and men working in or alongside the industry." },
  { no: "04", word: "Promote", sub: "the next generation", icon: GraduationCap,
    body: "Through our work with universities and other organisations, WIM UK raises awareness of mining as a career choice for women and supports the next generation of industry talent." },
  { no: "05", word: "Celebrate", sub: "achievement", icon: Sparkles,
    body: "We share female success stories with the 100 Global Inspirational Women in Mining publications and through our channels, making achievement visible across the industry." },
];

const EASE = [0.16, 1, 0.3, 1] as const;

function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Nav />
      <Hero />
      <Mission />
      <Pillars />
      <Founded />
      <Footer />
    </div>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineWidth = useTransform(scrollYProgress, [0, 0.5], ["0%", "100%"]);

  return (
    <section ref={ref} className="py-24 lg:py-32 px-6">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8 space-y-7">
            <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.2 }}>
              <Kicker label="About / Women in Mining UK" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.2, delay: 0.35, ease: EASE }}
              className="font-display font-semibold text-[2.6rem] sm:text-[3.6rem] lg:text-[5rem] leading-[0.98] tracking-[-0.035em]"
            >
              An inclusive community
              <br />
              amplifying women across{" "}
              <span className="gradient-text">mining &amp; metals.</span>
            </motion.h1>
          </div>
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.1, delay: 0.6, ease: EASE }}
          >
            <p className="text-muted-foreground text-base lg:text-lg leading-relaxed">
              Advancing collaboration, insight and leadership to shape the industry
              today — and for the generations that will define its future.
            </p>
            <div className="mt-8 flex gap-8 font-display text-[12px] uppercase tracking-[0.22em]">
              <Stat n="2006" label="Founded" />
              <Stat n="100+" label="Inspirational" />
              <Stat n="Global" label="Network" />
            </div>
          </motion.div>
        </div>

        <motion.div style={{ width: lineWidth }} className="h-px bg-primary/40 mt-16" />

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.3, delay: 0.75, ease: EASE }}
          className="mt-16 overflow-hidden rounded-2xl border border-rule"
        >
          <img
            src={heroImg}
            alt="Women geologists examining core samples in a mining laboratory"
            width={1600}
            height={1200}
            className="w-full h-[42vh] lg:h-[64vh] object-cover grayscale"
          />
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex flex-col">
      <span className="font-display text-2xl tracking-tight normal-case text-foreground">{n}</span>
      <span className="text-muted-foreground mt-1">{label}</span>
    </div>
  );
}

function Mission() {
  return (
    <section className="py-24 px-6 border-t border-rule">
      <div className="mx-auto max-w-[1200px] grid grid-cols-12 gap-8 lg:gap-16">
        <aside className="col-span-12 lg:col-span-4 space-y-6">
          <Kicker label="The Mission" />
          <h2 className="font-display font-semibold text-3xl lg:text-[2.5rem] leading-[1.05] tracking-tight">
            A platform for the women shaping a <span className="gradient-text">critical industry.</span>
          </h2>
          <div className="hidden lg:block pt-2">
            <img
              src={oreImg}
              alt="Hands holding a raw ore specimen"
              width={1200}
              height={1500}
              loading="lazy"
              className="w-full aspect-[4/5] object-cover rounded-2xl grayscale"
            />
          </div>
        </aside>

        <div className="col-span-12 lg:col-span-8 lg:pl-12 lg:border-l border-rule">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
            className="drop-cap text-[1.15rem] lg:text-[1.25rem] leading-[1.65]"
          >
            Founded in 2006, Women in Mining UK advocates and speaks for women in the
            mining sector — informing industry participants and decision-makers of the
            challenges and opportunities women are finding in pursuing careers in mining
            companies and other mining-related businesses.
          </motion.p>
          <p className="mt-6 text-[1.05rem] leading-[1.7] text-muted-foreground">
            Through our partnerships with leading mining companies and industry
            participants, WIM UK provides thought leadership, analysis and research on
            the business case for diversity, inclusion and the economic advancement of
            women in the sector. We work with universities and other organisations to
            raise awareness of mining as a career choice, and we celebrate female success
            stories through the 100 Global Inspirational Women in Mining publications.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#" className="btn-pill">
              Read the Research <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a href="#" className="btn-pill-outline">
              Our Partners
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pillars() {
  return (
    <section className="py-24 px-6 bg-secondary border-y border-rule">
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center mb-16 space-y-5">
          <div className="flex justify-center">
            <Kicker label="What We Do" />
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.15, ease: EASE }}
            className="font-display font-semibold text-3xl sm:text-4xl lg:text-5xl tracking-tight max-w-[20ch] mx-auto"
          >
            Five commitments that guide our work.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;
            const isLarge = i === 0 || i === 3;
            return (
              <motion.article
                key={p.no}
                initial={{ opacity: 0, y: 40, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: EASE }}
                whileHover={{ y: -6 }}
                className={`group relative rounded-2xl border border-rule overflow-hidden transition-colors ${
                  isLarge ? "bg-primary/[0.04] p-10 sm:p-12" : "bg-card p-8 sm:p-10"
                }`}
              >
                <span className="absolute top-4 right-6 text-[88px] font-display font-bold leading-none text-foreground/[0.045] select-none">
                  {p.no}
                </span>
                <div className="relative z-10">
                  <div className="mb-6 w-12 h-12 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                    {p.word}{" "}
                    <span className="text-muted-foreground font-normal">{p.sub}.</span>
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground max-w-md">
                    {p.body}
                  </p>
                </div>
              </motion.article>
            );
          })}

          <motion.article
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1.1, delay: 0.75, ease: EASE }}
            whileHover={{ y: -6 }}
            className="group relative rounded-2xl overflow-hidden bg-primary text-primary-foreground p-10 sm:p-12 flex flex-col justify-between min-h-[260px]"
          >
            <span className="absolute top-4 right-6 text-[88px] font-display font-bold leading-none text-primary-foreground/10 select-none">
              06
            </span>
            <div className="relative z-10 kicker opacity-90">Membership</div>
            <div className="relative z-10">
              <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
                Join the network.
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed opacity-90 max-w-sm">
                Complimentary for women and men working in or alongside mining and metals.
              </p>
              <a
                href="#join"
                className="inline-flex items-center gap-2 mt-6 font-display text-[11px] tracking-[0.22em] uppercase border border-primary-foreground/80 rounded-full px-5 py-3 hover:bg-primary-foreground hover:text-primary transition-colors"
              >
                Become a Member <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

function Founded() {
  return (
    <section className="py-24 px-6">
      <div className="mx-auto max-w-[1200px] grid grid-cols-12 gap-8 lg:gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.15, ease: EASE }}
          className="col-span-12 lg:col-span-5"
        >
          <div className="rounded-2xl overflow-hidden border border-rule">
            <img
              src={leaderImg}
              alt="Mining industry leader portrait"
              width={1200}
              height={1500}
              loading="lazy"
              className="w-full aspect-[4/5] object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
          className="col-span-12 lg:col-span-7 lg:pl-8 space-y-7"
        >
          <Kicker label="Since 2006" />
          <blockquote className="font-display font-medium text-2xl lg:text-[2.4rem] leading-[1.18] tracking-tight">
            <span className="text-primary">"</span>The mining industry powers the modern
            world. The women within it should be visible, heard, and in the rooms where
            <span className="gradient-text"> decisions are made.</span>
            <span className="text-primary">"</span>
          </blockquote>
          <div className="flex items-center gap-4 font-display text-sm uppercase tracking-[0.2em]">
            <div className="h-px w-12 bg-primary" />
            <span>WIM UK Board</span>
          </div>

          <dl className="grid grid-cols-3 gap-6 border-t border-rule pt-8">
            <Fact k="Established" v="2006" />
            <Fact k="Headquarters" v="London" />
            <Fact k="Reach" v="Worldwide" />
          </dl>
        </motion.div>
      </div>
    </section>
  );
}

function Fact({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground font-display">{k}</dt>
      <dd className="font-display text-2xl lg:text-3xl mt-2 tracking-tight">{v}</dd>
    </div>
  );
}
