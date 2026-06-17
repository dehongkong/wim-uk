import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Megaphone, Compass, Network, GraduationCap, Sparkles, ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-women-mining.jpg";
import oreImg from "@/assets/feature-ore.jpg";
import leaderImg from "@/assets/feature-leader.jpg";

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

const NAV = [
  "About WIM UK",
  "Partners",
  "WIM100",
  "Global Outreach",
  "Events",
  "Education",
  "Careers",
  "Media",
];

const PILLARS = [
  {
    no: "01",
    word: "Advocate",
    sub: "for women",
    icon: Megaphone,
    body:
      "We speak for women in the mining sector, informing industry participants and decision-makers of the challenges and opportunities women find in pursuing careers in mining companies and mining-related businesses.",
  },
  {
    no: "02",
    word: "Lead",
    sub: "with research",
    icon: Compass,
    body:
      "Through partnerships with leading mining companies, WIM UK provides thought leadership, analysis and research on the business case for diversity, inclusion and the economic advancement of women across the sector.",
  },
  {
    no: "03",
    word: "Connect",
    sub: "the network",
    icon: Network,
    body:
      "Our strong network is used to progress professional goals and career aspirations. Membership is complimentary — open to both women and men working in or alongside the industry.",
  },
  {
    no: "04",
    word: "Promote",
    sub: "the next generation",
    icon: GraduationCap,
    body:
      "Through our work with universities and other organisations, WIM UK raises awareness of mining as a career choice for women and supports the next generation of industry talent.",
  },
  {
    no: "05",
    word: "Celebrate",
    sub: "achievement",
    icon: Sparkles,
    body:
      "We share female success stories with the 100 Global Inspirational Women in Mining publications and through our channels, making achievement visible across the industry.",
  },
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

function TopBar() {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1200px] px-6 py-2 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase font-display">
        <span>Founded 2006 · London</span>
        <div className="hidden sm:flex items-center gap-5">
          <a href="#" className="hover:opacity-70">Twitter</a>
          <a href="#" className="hover:opacity-70">LinkedIn</a>
          <a href="#" className="hover:opacity-70">Instagram</a>
        </div>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur border-b border-rule">
      <div className="mx-auto max-w-[1200px] px-6 py-5 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3" aria-label="Women in Mining UK">
          <Mark />
          <span className="font-display font-bold leading-[0.95] text-[15px] tracking-tight">
            Women
            <br />
            in Mining
          </span>
        </a>
        <nav className="hidden lg:flex items-center gap-7 font-display text-[13px] tracking-wide">
          {NAV.map((item, i) => (
            <a
              key={item}
              href="#"
              className={`hover:text-primary transition-colors ${
                i === 0 ? "text-primary" : "text-foreground"
              }`}
            >
              {item}
            </a>
          ))}
        </nav>
        <a href="#join" className="btn-pill text-[11px]">
          Join Us
        </a>
      </div>
    </header>
  );
}

function Mark() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
      <path d="M4 6 L12 34 L20 14 L28 34 L36 6" stroke="currentColor" strokeWidth="2.4" fill="none" className="text-primary" />
    </svg>
  );
}

function Kicker({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-12 bg-primary" />
      <span className="kicker text-primary">{label}</span>
    </div>
  );
}

function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const inView = useInView(heroRef, { once: true });
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });
  const lineWidth = useTransform(scrollYProgress, [0, 0.5], ["0%", "100%"]);

  return (
    <section ref={heroRef} className="py-24 lg:py-32 px-6">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8 space-y-7">
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
            >
              <Kicker label="About / Women in Mining UK" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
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
            transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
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
          transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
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
            transition={{ duration: 0.8, ease: EASE }}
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
            transition={{ duration: 0.7, ease: EASE }}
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
                transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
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
            transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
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
          transition={{ duration: 0.9, ease: EASE }}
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
          transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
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
      <dt className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground font-display">
        {k}
      </dt>
      <dd className="font-display text-2xl lg:text-3xl mt-2 tracking-tight">{v}</dd>
    </div>
  );
}

function Footer() {
  return (
    <footer id="join" className="bg-foreground text-background">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-6">
            <h3 className="font-display font-semibold text-4xl lg:text-6xl leading-[1.02] tracking-tight max-w-[14ch]">
              Be part of <span className="gradient-text">what's next.</span>
            </h3>
            <p className="mt-6 max-w-md opacity-75">
              Membership is complimentary. Add your voice to a network shaping the future
              of mining and metals.
            </p>
            <a href="#" className="btn-pill mt-8">
              Join Women in Mining <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="col-span-6 lg:col-span-2">
            <div className="kicker opacity-60 mb-4">Explore</div>
            <ul className="space-y-2 font-display text-[14px]">
              {["About", "Partners", "WIM100", "Events"].map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-primary">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-6 lg:col-span-2">
            <div className="kicker opacity-60 mb-4">Resources</div>
            <ul className="space-y-2 font-display text-[14px]">
              {["Careers", "Education", "Media", "Global Outreach"].map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-primary">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-2">
            <div className="kicker opacity-60 mb-4">Follow</div>
            <ul className="space-y-2 font-display text-[14px]">
              {["Twitter", "LinkedIn", "Facebook", "Instagram"].map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-primary">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-background/15 flex flex-wrap items-center justify-between gap-4 text-[12px] opacity-65 font-display tracking-wide">
          <p>© 2026 Women in Mining UK. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary">Terms &amp; Conditions</a>
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Code of Conduct</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
