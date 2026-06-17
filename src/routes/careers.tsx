import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { TopBar } from "@/components/site/TopBar";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Kicker } from "@/components/site/Kicker";
import { PageHero } from "@/components/site/PageHero";
import { BrandLogo } from "@/components/site/BrandLogo";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Women in Mining UK" },
      { name: "description", content: "Career opportunities, scholarships, real-life stories and flexible paths for women in the mining and metals sector — from age 14 upwards." },
      { property: "og:title", content: "Careers — Women in Mining UK" },
      { property: "og:description", content: "Roles, scholarships and day-in-the-life stories from women in mining." },
    ],
  }),
  component: Page,
});

const EASE = [0.16, 1, 0.3, 1] as const;

const FAMILIES = [
  { k: "01", h: "Geoscience", b: "Find lithium for batteries, copper for grids, water under deserts. Fieldwork, lab work, satellite imagery." },
  { k: "02", h: "Engineering", b: "Design how minerals are recovered safely and cleanly. Mechanical, chemical, civil — all relevant." },
  { k: "03", h: "Sustainability & ESG", b: "Climate strategy, community relations, biodiversity, water. The fastest-growing area in the whole industry." },
  { k: "04", h: "Operations", b: "Run sites. Lead teams of hundreds in your twenties. The most direct route to a leadership role anywhere." },
  { k: "05", h: "Commercial & Finance", b: "Trade metals, finance mines, run M&A. The deal side of the supply chain — London, Singapore, New York." },
  { k: "06", h: "Technology & Data", b: "Automation, drones, geospatial AI, digital twins. Software roles inside the largest physical systems on Earth." },
];

const STORIES = [
  {
    initials: "A.O.",
    name: "Aisha O.",
    role: "Senior Process Engineer · Copper",
    age: "29",
    quote: "I started on a graduate scheme in Zambia at 22. Ten years on I run circuit design for one of the largest copper projects in the world.",
  },
  {
    initials: "S.M.",
    name: "Sara M.",
    role: "ESG Lead · Lithium",
    age: "31",
    quote: "My job is making sure the energy transition isn't paid for by the wrong communities. There's no other industry where the stakes are clearer.",
  },
  {
    initials: "H.K.",
    name: "Hannah K.",
    role: "Mine Geologist → Founder",
    age: "34",
    quote: "Six years underground, two years in consulting, now building a software company for exploration teams. Mining gave me every step.",
  },
];

const SCHOLARSHIPS = [
  { name: "WIM UK Undergraduate Bursary", amount: "£8,000", who: "UK undergraduates · 3 awarded annually" },
  { name: "Paid Summer Internship Programme", amount: "10 weeks · paid", who: "First & second-year undergraduates" },
  { name: "Schools Mentor Match", amount: "Free", who: "Year 12 & 13 students" },
];

const STATS = [
  { v: "26%", l: "of Anglo American's total workforce are women", src: "Anglo American · Sustainability Report" },
  { v: "34%", l: "of management positions at Anglo American held by women", src: "Anglo American · Sustainability Report" },
  { v: "12–24%", l: "women across Teck Resources' workforce — upward trend (2011–2025)", src: "Teck Resources · ESG disclosures" },
  { v: "33%", l: "women on the executive committee at Glencore's Cerrejón mine, Colombia", src: "Glencore · Cerrejón" },
  { v: "90%", l: "of women in mining report no sexual harassment — vs 45% in finance", src: "EY · Women in Mining report" },
  { v: "6", l: "Glencore women recognised in the WIM100 Global Inspirational Women edition", src: "WIM100 · Glencore" },
];

const AUDIENCE_STATS = [
  { v: "62%", l: "of Gen Z will reject a website with bad branding", src: "mso.net" },
  { v: "51%", l: "of Gen Alpha discover brands through YouTube & creator-led content", src: "mso.net" },
  { v: "8 sec", l: "average Gen Z attention span — 1.3 seconds to decide whether to skip", src: "UCAS.com" },
];

const JOBS: { role: string; company: string; domain: string; place: string }[] = [
  { role: "Head of Sustainability", company: "Anglo American", domain: "angloamerican.com", place: "London, UK" },
  { role: "Senior Mine Geologist", company: "Newmont", domain: "newmont.com", place: "Perth, Australia" },
  { role: "ESG Programme Lead", company: "Rio Tinto", domain: "riotinto.com", place: "Montreal, Canada" },
  { role: "Director, Critical Minerals", company: "Wood Mackenzie", domain: "woodmac.com", place: "London, UK" },
  { role: "Process Engineer, Lithium", company: "Vulcan Energy", domain: "v-er.eu", place: "Karlsruhe, Germany" },
  { role: "Graduate Geologist", company: "BHP", domain: "bhp.com", place: "Multiple locations" },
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
        intro="Mining supplies the materials behind every wind turbine, EV battery and grid upgrade. Below: the roles, the people doing them, scholarships to get there, and the paths in — whether you are 15 or 35."
      />

      {/* OPPORTUNITIES */}
      <section className="px-6 border-t border-rule">
        <div className="mx-auto max-w-[1200px] py-24">
          <div className="grid lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-5 space-y-4">
              <Kicker label="01 — Opportunities" />
              <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
                Six disciplines. One industry.
              </h2>
            </div>
            <p className="lg:col-span-6 lg:col-start-7 text-muted-foreground text-lg leading-relaxed">
              Mining is not one job. It is a supply chain spanning fieldwork,
              heavy industry, capital markets and software. Most of our members
              move between two or three of these families across a career.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-rule">
            {FAMILIES.map((f, i) => (
              <motion.a
                href="#"
                key={f.k}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 1.0, delay: 0.1 + i * 0.08, ease: EASE }}
                className="group border-r border-b border-rule p-10"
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

      {/* SCHOLARSHIPS */}
      <section className="px-6 border-t border-rule bg-secondary">
        <div className="mx-auto max-w-[1200px] py-24">
          <div className="grid lg:grid-cols-12 gap-10 mb-12">
            <div className="lg:col-span-5 space-y-4">
              <Kicker label="02 — Scholarships &amp; paid internships" />
              <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
                We pay for the way in.
              </h2>
            </div>
            <p className="lg:col-span-6 lg:col-start-7 text-muted-foreground text-lg leading-relaxed">
              No essay competitions. No industry connections required. If you
              are a young woman in the UK who is curious about the sector, one
              of these is for you.
            </p>
          </div>

          <ul className="border-t border-rule">
            {SCHOLARSHIPS.map((s, i) => (
              <motion.li
                key={s.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.07, ease: EASE }}
                className="border-b border-rule"
              >
                <a href="/education" className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline py-6 group">
                  <div className="sm:col-span-6 font-display text-xl sm:text-2xl font-semibold tracking-tight group-hover:underline underline-offset-4 decoration-1">
                    {s.name}
                  </div>
                  <div className="sm:col-span-2 font-display text-lg">{s.amount}</div>
                  <div className="sm:col-span-3 text-sm text-muted-foreground">{s.who}</div>
                  <div className="sm:col-span-1 sm:text-right kicker text-muted-foreground">Apply →</div>
                </a>
              </motion.li>
            ))}
          </ul>

          <div className="mt-10">
            <a href="/education" className="font-display text-lg underline underline-offset-4 decoration-1">
              See all scholarships &amp; programmes →
            </a>
          </div>
        </div>
      </section>

      {/* REAL-LIFE STORIES */}
      <section className="px-6 border-t border-rule">
        <div className="mx-auto max-w-[1200px] py-24">
          <div className="grid lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-5 space-y-4">
              <Kicker label="03 — A day in the life" />
              <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
                Real careers, told first-hand.
              </h2>
            </div>
            <p className="lg:col-span-6 lg:col-start-7 text-muted-foreground text-lg leading-relaxed">
              Each month a WIM UK member writes about an ordinary working day —
              what she does, who she works with, what surprised her.
              Member portraits are forthcoming as we publish each interview.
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
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 border border-rule flex items-center justify-center font-display font-semibold tracking-tight text-foreground">
                    {s.initials}
                  </div>
                  <span className="kicker text-muted-foreground">Age {s.age}</span>
                </div>
                <blockquote className="font-display text-xl leading-snug tracking-tight mt-8">
                  &ldquo;{s.quote}&rdquo;
                </blockquote>
                <div className="mt-8 pt-8 border-t border-rule">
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
      <section className="px-6 border-t border-rule bg-secondary">
        <div className="mx-auto max-w-[1200px] py-24">
          <div className="grid lg:grid-cols-12 gap-10 mb-12">
            <div className="lg:col-span-5 space-y-4">
              <Kicker label="04 — Flexible career paths" />
              <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
                Careers in mining are rarely a straight line.
              </h2>
            </div>
            <p className="lg:col-span-6 lg:col-start-7 text-muted-foreground text-lg leading-relaxed">
              A typical decade might cross sites, head office, consultancy and
              founding a company. Returning after a break is normal too.
            </p>
          </div>

          <div className="border border-rule bg-background p-8 lg:p-12 overflow-x-auto">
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
              <g fontFamily="Urbanist, sans-serif" fontSize="13" fontWeight={600} fill="currentColor">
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
        </div>
      </section>

      {/* IMPACT */}
      <section className="px-6 border-t border-rule bg-foreground text-background">
        <div className="mx-auto max-w-[1200px] py-24 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="kicker opacity-70">05 — Why it matters · Sourced from partners</div>
            <h2 className="font-display font-semibold text-3xl lg:text-5xl leading-[1.05] tracking-tight">
              Real numbers from inside the industry.
            </h2>
            <p className="opacity-75 text-lg leading-relaxed max-w-lg">
              Every figure below is drawn directly from a WIM UK partner's own
              public disclosures — not estimates, not industry averages. This is
              where the sector is today, and where it still has to go.
            </p>
            <p className="text-xs uppercase tracking-[0.18em] opacity-60">
              Sources cited per figure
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
                className="bg-foreground p-8 flex flex-col"
              >
                <div className="font-display text-4xl lg:text-5xl font-semibold tracking-tight">{s.v}</div>
                <div className="mt-3 text-sm opacity-80 leading-snug flex-1">{s.l}</div>
                <div className="mt-4 pt-3 border-t border-background/20 text-[10px] uppercase tracking-[0.16em] opacity-60">
                  {s.src}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AUDIENCE / WHY WE BUILT IT THIS WAY */}
      <section className="px-6 border-t border-rule">
        <div className="mx-auto max-w-[1200px] py-24">
          <div className="grid lg:grid-cols-12 gap-10 mb-12">
            <div className="lg:col-span-5 space-y-4">
              <Kicker label="06 — Why this page looks like this" />
              <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
                Built for the people we need to reach.
              </h2>
            </div>
            <p className="lg:col-span-6 lg:col-start-7 text-muted-foreground text-lg leading-relaxed">
              The next generation of mining engineers, geoscientists and ESG
              leads is 14 today. They scroll fast, judge fast, and trust brands
              that respect their time. Three numbers we designed around.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-rule border border-rule">
            {AUDIENCE_STATS.map((s, i) => (
              <motion.div
                key={s.v}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.0, delay: 0.1 + i * 0.1, ease: EASE }}
                className="bg-background p-8 flex flex-col"
              >
                <div className="font-display text-5xl lg:text-6xl font-semibold tracking-tight">{s.v}</div>
                <div className="mt-4 text-base leading-snug text-muted-foreground flex-1">{s.l}</div>
                <div className="mt-6 pt-3 border-t border-rule text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Source · {s.src}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* JOBS */}
      <section className="px-6 border-t border-rule">

        <div className="mx-auto max-w-[1200px] py-24">
          <div className="grid lg:grid-cols-12 gap-10 mb-10">
            <div className="lg:col-span-5 space-y-4">
              <Kicker label="06 — Jobs board / Featured" />
              <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
                Open roles, this month.
              </h2>
            </div>
            <p className="lg:col-span-6 lg:col-start-7 text-muted-foreground text-lg leading-relaxed">
              A small, hand-picked selection. The full board sits behind member login.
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
                <a href="#" className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-center py-6 group">
                  <div className="sm:col-span-1 flex items-center">
                    <BrandLogo name={j.company} domain={j.domain} size={36} className="grayscale" />
                  </div>
                  <div className="sm:col-span-5 font-display text-xl sm:text-2xl font-semibold tracking-tight group-hover:underline underline-offset-4 decoration-1">
                    {j.role}
                  </div>
                  <div className="sm:col-span-3 text-sm text-muted-foreground">{j.company}</div>
                  <div className="sm:col-span-2 text-sm text-muted-foreground">{j.place}</div>
                  <div className="sm:col-span-1 sm:text-right kicker text-muted-foreground">View →</div>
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
