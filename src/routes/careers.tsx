import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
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
      { name: "description", content: "Career opportunities, real-life stories and flexible paths for women in the mining and metals sector." },
      { property: "og:title", content: "Careers — Women in Mining UK" },
      { property: "og:description", content: "Roles, day-in-the-life stories and career paths in mining." },
    ],
  }),
  component: Page,
});

const EASE = [0.16, 1, 0.3, 1] as const;

const FAMILIES = [
  { k: "01", h: "Geoscience", b: "Exploration geologists, mineralogists, hydrogeologists. The people who find what powers everything else." },
  { k: "02", h: "Engineering", b: "Mining, metallurgical, mechanical and process engineers — designing how resources are recovered safely." },
  { k: "03", h: "Sustainability & ESG", b: "Environmental scientists, community relations leads, climate and tailings specialists." },
  { k: "04", h: "Operations", b: "Mine managers, shift supervisors, planners — leading teams that run sites 24/7." },
  { k: "05", h: "Commercial & Finance", b: "Trading, marketing, project finance, M&A — the deal side of the supply chain." },
  { k: "06", h: "Technology & Data", b: "Automation, remote operations, geospatial AI, digital twins. A discipline being rewritten right now." },
];

const STORIES = [
  {
    name: "Aisha O.",
    role: "Senior Process Engineer · Copper",
    quote:
      "I started on a graduate scheme in Zambia. Ten years on I run circuit design for one of the largest copper projects in the world.",
  },
  {
    name: "Sara M.",
    role: "ESG Lead · Lithium",
    quote:
      "My job is making sure the energy transition isn't paid for by the wrong communities. There's no other industry where the stakes are clearer.",
  },
  {
    name: "Hannah K.",
    role: "Mine Geologist → Founder",
    quote:
      "Six years underground, two years in consulting, now building a software company for exploration teams. Mining gave me every step.",
  },
];

const STATS = [
  { v: "4×", l: "global lithium demand by 2040 (IEA)" },
  { v: "2×", l: "copper demand by 2035" },
  { v: "70%", l: "of cobalt used in clean-energy tech" },
  { v: "3 bn t", l: "of minerals needed for net-zero infrastructure" },
];

const JOBS = [
  { role: "Head of Sustainability", company: "Anglo American", place: "London, UK" },
  { role: "Senior Mine Geologist", company: "Newmont", place: "Perth, Australia" },
  { role: "ESG Programme Lead", company: "Rio Tinto", place: "Montreal, Canada" },
  { role: "Director, Critical Minerals", company: "Wood Mackenzie", place: "London, UK" },
  { role: "Process Engineer, Lithium", company: "Vulcan Energy", place: "Karlsruhe, Germany" },
];

function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Nav />

      <PageHero
        kicker="Careers / In the industry"
        title={<>A career in mining is a career</>}
        accent="shaping the future."
        intro="Mining supplies the materials behind every wind turbine, EV battery and grid upgrade. Below: the roles, the people doing them, and the paths in."
        image={heroImg}
        imageAlt="Woman engineer at a mine site"
      />

      {/* CAREER OPPORTUNITIES */}
      <section className="px-6 border-t border-rule">
        <div className="mx-auto max-w-[1200px] py-24">
          <div className="grid lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-4 space-y-4">
              <Kicker label="01 — Career opportunities" />
              <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
                Six disciplines. One industry.
              </h2>
            </div>
            <p className="lg:col-span-7 lg:col-start-6 text-muted-foreground text-lg leading-relaxed">
              Mining is not one job. It is a supply chain spanning fieldwork,
              heavy industry, capital markets and software. Most of our
              members move between two or three of these families across a
              career.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-rule">
            {FAMILIES.map((f, i) => (
              <motion.a
                href="#"
                key={f.k}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 1.0, delay: 0.1 + i * 0.08, ease: EASE }}
                className="group border-b border-rule sm:border-r last:border-r-0 py-10 pr-6 [&:nth-child(2n)]:sm:border-r-0 lg:[&:nth-child(2n)]:sm:border-r lg:[&:nth-child(3n)]:border-r-0"
              >
                <div className="kicker text-muted-foreground mb-5">{f.k}</div>
                <h3 className="font-display text-2xl font-semibold tracking-tight group-hover:underline underline-offset-4 decoration-1">
                  {f.h}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground max-w-md">
                  {f.b}
                </p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* REAL-LIFE STORIES */}
      <section className="px-6 border-t border-rule bg-secondary">
        <div className="mx-auto max-w-[1200px] py-24">
          <div className="grid lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-5 space-y-4">
              <Kicker label="02 — A day in the life" />
              <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
                Real careers, told first-hand.
              </h2>
            </div>
            <p className="lg:col-span-6 lg:col-start-7 text-muted-foreground text-lg leading-relaxed">
              Each month a WIM UK member writes about an ordinary working day —
              what they do, who they work with, what surprised them.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-rule border border-rule">
            {STORIES.map((s, i) => (
              <motion.article
                key={s.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: EASE }}
                className="bg-background p-8 flex flex-col"
              >
                <div className="aspect-[4/5] bg-muted mb-6" aria-hidden />
                <blockquote className="font-display text-xl leading-snug tracking-tight">
                  &ldquo;{s.quote}&rdquo;
                </blockquote>
                <div className="mt-6 pt-6 border-t border-rule">
                  <div className="font-display font-semibold">{s.name}</div>
                  <div className="text-sm text-muted-foreground">{s.role}</div>
                  <a href="#" className="kicker mt-4 inline-block underline underline-offset-4 decoration-1">
                    Read her day →
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* FLEXIBLE PATHS */}
      <section className="px-6 border-t border-rule">
        <div className="mx-auto max-w-[1200px] py-24">
          <div className="grid lg:grid-cols-12 gap-10 mb-12">
            <div className="lg:col-span-5 space-y-4">
              <Kicker label="03 — Flexible career paths" />
              <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
                Careers in mining are rarely a straight line.
              </h2>
            </div>
            <p className="lg:col-span-6 lg:col-start-7 text-muted-foreground text-lg leading-relaxed">
              A typical decade might cross sites, head office, consultancy and
              founding a company. Most of our members have done at least three.
            </p>
          </div>

          <div className="border border-rule p-8 lg:p-12 overflow-x-auto">
            <svg viewBox="0 0 1100 220" className="w-full h-auto" aria-hidden>
              <g fill="none" stroke="currentColor" strokeWidth="1">
                <line x1="60" y1="110" x2="1040" y2="110" />
                <line x1="280" y1="110" x2="280" y2="50" />
                <line x1="540" y1="110" x2="540" y2="170" />
                <line x1="800" y1="110" x2="800" y2="50" />
                <line x1="800" y1="110" x2="800" y2="170" />
              </g>
              <g fill="currentColor">
                {[60, 280, 540, 800, 1040].map((x) => (
                  <circle key={x} cx={x} cy={110} r={3.5} />
                ))}
              </g>
              <g
                fontFamily="Urbanist, sans-serif"
                fontSize="13"
                fontWeight={600}
                fill="currentColor"
              >
                <text x="60" y="140" textAnchor="start">Graduate scheme</text>
                <text x="280" y="40" textAnchor="middle">Site role</text>
                <text x="280" y="140" textAnchor="middle">Operations</text>
                <text x="540" y="200" textAnchor="middle">Corporate / HQ</text>
                <text x="540" y="140" textAnchor="middle">Strategy</text>
                <text x="800" y="40" textAnchor="middle">Consultancy</text>
                <text x="800" y="200" textAnchor="middle">Investor / Bank</text>
                <text x="800" y="140" textAnchor="middle">Specialist</text>
                <text x="1040" y="140" textAnchor="end">Founder / Board</text>
              </g>
            </svg>
          </div>
          <p className="mt-6 text-sm text-muted-foreground max-w-2xl">
            Lateral moves are normal. Returning to industry after consulting,
            policy or a startup is normal. Career breaks are normal.
          </p>
        </div>
      </section>

      {/* IMPACT & PURPOSE */}
      <section className="px-6 border-t border-rule bg-foreground text-background">
        <div className="mx-auto max-w-[1200px] py-24">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="kicker opacity-70">04 — Impact &amp; purpose</div>
              <h2 className="font-display font-semibold text-3xl lg:text-5xl leading-[1.05] tracking-tight">
                The materials of the energy transition come from mining.
              </h2>
              <p className="opacity-75 text-lg leading-relaxed max-w-lg">
                Net-zero is a materials problem before it is anything else.
                Lithium, copper, cobalt, nickel, rare earths — every one of
                them comes out of the ground. The question is who decides how.
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 grid grid-cols-2 gap-px bg-background/15 border border-background/15">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.v}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.0, delay: 0.15 + i * 0.1, ease: EASE }}
                  className="bg-foreground p-8"
                >
                  <div className="font-display text-5xl lg:text-6xl font-semibold tracking-tight">
                    {s.v}
                  </div>
                  <div className="mt-3 text-sm opacity-75 leading-snug">
                    {s.l}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED JOBS */}
      <section className="px-6 border-t border-rule">
        <div className="mx-auto max-w-[1200px] py-24">
          <div className="grid lg:grid-cols-12 gap-10 mb-10">
            <div className="lg:col-span-5 space-y-4">
              <Kicker label="05 — Jobs board / Featured" />
              <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
                Open roles, this month.
              </h2>
            </div>
            <p className="lg:col-span-6 lg:col-start-7 text-muted-foreground text-lg leading-relaxed">
              A small, hand-picked selection. The full board sits behind member
              login.
            </p>
          </div>

          <ul className="border-t border-rule">
            {JOBS.map((j, i) => (
              <motion.li
                key={j.role}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.06, ease: EASE }}
                className="border-b border-rule"
              >
                <a
                  href="#"
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline py-6 group"
                >
                  <div className="sm:col-span-6 font-display text-xl sm:text-2xl font-semibold tracking-tight group-hover:underline underline-offset-4 decoration-1">
                    {j.role}
                  </div>
                  <div className="sm:col-span-3 text-sm text-muted-foreground">
                    {j.company}
                  </div>
                  <div className="sm:col-span-2 text-sm text-muted-foreground">
                    {j.place}
                  </div>
                  <div className="sm:col-span-1 sm:text-right kicker text-muted-foreground">
                    View →
                  </div>
                </a>
              </motion.li>
            ))}
          </ul>

          <div className="mt-12">
            <a href="#" className="font-display text-lg underline underline-offset-4 decoration-1">
              Join the WIM UK careers network →
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
