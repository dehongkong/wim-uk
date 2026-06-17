import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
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
          "Founded in 2006, Women in Mining UK advocates for women across the mining and metals sector — advancing leadership, research, scholarships and an inclusive community.",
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
  { no: "01", word: "Advocate", sub: "for women",
    body: "We speak for women in the mining sector, informing industry participants and decision-makers of the challenges and opportunities women find in pursuing careers in mining companies and mining-related businesses." },
  { no: "02", word: "Lead", sub: "with research",
    body: "Through partnerships with leading mining companies, WIM UK provides thought leadership, analysis and research on the business case for diversity, inclusion and the economic advancement of women across the sector." },
  { no: "03", word: "Connect", sub: "the network",
    body: "Our strong network is used to progress professional goals and career aspirations. Membership is complimentary — open to both women and men working in or alongside the industry." },
  { no: "04", word: "Promote", sub: "the next generation",
    body: "Through scholarships, school visits and university partnerships, WIM UK raises awareness of mining as a career choice for women — from age 14 upwards — and funds the way in." },
  { no: "05", word: "Celebrate", sub: "achievement",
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
      <LatestNews />
      <ImageCredits />
      <Footer />
    </div>
  );
}

function LatestNews() {
  return (
    <section className="py-20 px-6 border-t border-rule bg-secondary">
      <div className="mx-auto max-w-[1200px] grid lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-4 space-y-4">
          <Kicker label="Latest News" />
          <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
            From the newsroom.
          </h2>
        </div>
        <motion.a
          href="https://www.womeninmining.org.uk/women-in-mining-uk-announces-strategic-partnership-with-minerals-matter-2/"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.0, delay: 0.2, ease: EASE }}
          whileHover={{ y: -4 }}
          className="group lg:col-span-8 rounded-2xl border border-rule bg-card p-8 lg:p-10 flex flex-col gap-4 hover:border-foreground/40 hover:shadow-xl transition-all"
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] font-display">
            <span className="text-primary">News · Partnership</span>
            <span className="text-muted-foreground">25 Mar 2026</span>
          </div>
          <h3 className="font-display text-2xl lg:text-3xl font-semibold tracking-tight">
            Women in Mining UK announces Strategic Partnership with Minerals Matter.
          </h3>
          <span className="mt-2 inline-flex items-center gap-1.5 text-[12px] tracking-[0.18em] uppercase font-display text-foreground group-hover:gap-2.5 transition-all">
            Read more <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </motion.a>
      </div>
    </section>
  );
}

const IMAGE_CREDITS = [
  "De Beers",
  "Implats",
  "Glencore",
  "OZ Minerals",
  "Anglo American",
  "Kenmare Resources",
];

function ImageCredits() {
  return (
    <section className="py-12 px-6 border-t border-rule">
      <div className="mx-auto max-w-[1200px] flex flex-wrap items-center gap-x-8 gap-y-3">
        <span className="kicker text-muted-foreground">Imagery courtesy of</span>
        {IMAGE_CREDITS.map((name) => (
          <span key={name} className="font-display text-sm tracking-tight text-foreground/80">
            {name}
          </span>
        ))}
      </div>
    </section>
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
              amplifying women across mining &amp; metals.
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

        <motion.div style={{ width: lineWidth }} className="h-px bg-foreground/30 mt-16" />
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
            A platform for the women shaping a critical industry.
          </h2>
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
            Through partnerships with leading mining companies and industry
            participants, WIM UK provides thought leadership, analysis and research on
            the business case for diversity, inclusion and the economic advancement of
            women in the sector. We work with universities and schools to open mining
            as a career choice — and to fund the way in through scholarships, paid
            internships and mentoring.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href="/careers" className="btn-pill">
              Explore careers <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a href="/education" className="btn-pill-outline">
              Scholarships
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

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-rule">
          {PILLARS.map((p, i) => (
            <motion.article
              key={p.no}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: EASE }}
              className="relative bg-background p-10 border-r border-b border-rule"
            >
              <div className="kicker text-muted-foreground mb-6">{p.no}</div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                {p.word}{" "}
                <span className="text-muted-foreground font-normal">{p.sub}.</span>
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground max-w-md">
                {p.body}
              </p>
            </motion.article>
          ))}

          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1.1, delay: 0.75, ease: EASE }}
            className="relative bg-foreground text-background p-10 border-r border-b border-rule flex flex-col justify-between min-h-[260px]"
          >
            <div className="kicker opacity-80">06 — Membership</div>
            <div>
              <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
                Join the network.
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed opacity-85 max-w-sm">
                Complimentary for women and men working in or alongside mining and metals.
              </p>
              <a href="#join" className="inline-flex items-center gap-2 mt-6 font-display text-[11px] tracking-[0.22em] uppercase border border-background px-5 py-3 hover:bg-background hover:text-foreground transition-colors">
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
      <div className="mx-auto max-w-[1200px] grid grid-cols-12 gap-8 lg:gap-14 items-start">
        <div className="col-span-12 lg:col-span-5">
          <Kicker label="Since 2006" />
          <div className="mt-8 font-display text-[7rem] lg:text-[10rem] leading-[0.85] font-semibold tracking-[-0.04em]">
            06
          </div>
          <div className="mt-2 kicker text-muted-foreground">Twenty years on</div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
          className="col-span-12 lg:col-span-7 lg:pl-8 space-y-7 lg:border-l border-rule"
        >
          <blockquote className="font-display font-medium text-2xl lg:text-[2.4rem] leading-[1.18] tracking-tight">
            &ldquo;The mining industry powers the modern world. The women within
            it should be visible, heard, and in the rooms where decisions are
            made.&rdquo;
          </blockquote>
          <div className="flex items-center gap-4 font-display text-sm uppercase tracking-[0.2em]">
            <div className="h-px w-12 bg-foreground" />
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
