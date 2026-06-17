import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TopBar } from "@/components/site/TopBar";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Kicker } from "@/components/site/Kicker";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/education")({
  head: () => ({
    meta: [
      { title: "Education & Scholarships — Women in Mining UK" },
      { name: "description", content: "Schools talks, university scholarships and paid bursaries opening mining careers to young women across the UK." },
      { property: "og:title", content: "Education & Scholarships — Women in Mining UK" },
      { property: "og:description", content: "Scholarships, school visits and university partnerships for the next generation." },
    ],
  }),
  component: Page,
});

const EASE = [0.16, 1, 0.3, 1] as const;

const PROGRAMMES = [
  {
    no: "01",
    title: "In your school",
    for: "Age 14–18",
    body: "WIM UK members visit secondary schools and sixth forms to talk about what mining actually is in 2026 — climate tech, robotics, fieldwork, finance — and to answer your questions. Free for any UK school.",
    cta: "Request a school visit",
  },
  {
    no: "02",
    title: "At university",
    for: "Undergrad & Masters",
    body: "Bursaries, paid summer placements and mentorship at Imperial, Camborne, Leeds, Exeter and partner universities. You meet your mentor in year one, not at graduation.",
    cta: "See partner universities",
  },
  {
    no: "03",
    title: "Bursaries",
    for: "Means-tested",
    body: "Three £8,000 bursaries each year for women studying earth-science or mining-engineering degrees in the UK who would otherwise be locked out by cost. No essay competitions, no hoops.",
    cta: "Apply for 2026",
  },
];

const SCHOLARSHIPS: { name: string; amount: string; who: string; deadline: string; url?: string }[] = [
  {
    name: "MSc Applied Environmental Sciences — University of St Andrews",
    amount: "Tuition support",
    who: "Postgraduates entering the WIM UK award at St Andrews",
    deadline: "16 Jun",
    url: "https://www.st-andrews.ac.uk/study/scholarships/scholarships-catalogue/postgraduate-scholarships/environmental-science-msc-awards---women-in-mining-wim-uk/",
  },
  { name: "WIM UK Undergraduate Bursary", amount: "£8,000", who: "UK undergraduates · 3 awarded annually", deadline: "Apr 2026" },
  { name: "Critical Minerals MSc Scholarship", amount: "£12,000", who: "Postgraduates in critical-mineral fields", deadline: "Jun 2026" },
  { name: "Paid Summer Internship Programme", amount: "10 weeks · paid", who: "First & second-year undergraduates", deadline: "Feb 2026" },
  { name: "Schools Mentor Match", amount: "Free", who: "Year 12 & 13 students considering STEM", deadline: "Rolling" },
];

const INTERNSHIP_BLOGS = [
  {
    year: "2025",
    host: "Circulor",
    name: "Iris Aïcha MacMillan Baker",
    excerpt:
      "Two months at Circulor, a startup tracing raw materials through the EV battery supply chain — fieldwork, data and a first look at responsible sourcing in practice.",
    url: "https://www.womeninmining.org.uk/2025-summer-internship-at-circulor-iris-aicha-macmillan-baker/",
  },
  {
    year: "2025",
    host: "International Tin Association",
    name: "Defne Abali",
    excerpt:
      "Eight weeks mapping global tin resources at the ITA — building a public-facing dataset and learning the policy side of a critical mineral.",
    url: "https://www.womeninmining.org.uk/2025-summer-internship-at-international-tin-association-defne-abali-2/",
  },
  {
    year: "2024",
    host: "The Copper Mark",
    name: "Emily Falconer",
    excerpt:
      "Outreach and research at The Copper Mark, the assurance framework for responsible copper production — reflections on standards, audits and trust.",
    url: "https://www.womeninmining.org.uk/women-in-mining-uk-2024-summer-internship-at-the-copper-mark-emily-falconer/",
  },
];

function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Nav />
      <PageHero
        kicker="Education / Next Generation"
        title={<>Scholarships, mentors and a way in —</>}
        accent="from age 14 upwards."
        intro="You don't need to know a single rock to start. WIM UK runs school talks, paid summer placements, university scholarships and one-to-one mentoring so that any young woman curious about the sector has a route in."
      />

      {/* PROGRAMMES */}
      <section className="px-6 border-t border-rule">
        <div className="mx-auto max-w-[1200px] py-24">
          <div className="grid lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-5 space-y-4">
              <Kicker label="01 — Programmes" />
              <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
                Three ways in, at three stages of life.
              </h2>
            </div>
            <p className="lg:col-span-6 lg:col-start-7 text-muted-foreground text-lg leading-relaxed">
              Every programme is free for the student. Most of our members
              joined through one of these three doors.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-l border-rule">
            {PROGRAMMES.map((p, i) => (
              <motion.article
                key={p.no}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1.1, delay: 0.15 + i * 0.1, ease: EASE }}
                className="border-r border-b border-rule p-10 flex flex-col"
              >
                <div className="flex items-baseline justify-between">
                  <div className="kicker text-muted-foreground">{p.no}</div>
                  <div className="kicker text-foreground">{p.for}</div>
                </div>
                <h3 className="font-display text-2xl lg:text-3xl font-semibold tracking-tight mt-8">
                  {p.title}.
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
                <a href="#" className="mt-8 font-display text-sm underline underline-offset-4 decoration-1">
                  {p.cta} →
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* SCHOLARSHIPS BOARD */}
      <section className="px-6 border-t border-rule bg-secondary">
        <div className="mx-auto max-w-[1200px] py-24">
          <div className="grid lg:grid-cols-12 gap-10 mb-12">
            <div className="lg:col-span-5 space-y-4">
              <Kicker label="02 — Open scholarships" />
              <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
                Funded places open right now.
              </h2>
            </div>
            <p className="lg:col-span-6 lg:col-start-7 text-muted-foreground text-lg leading-relaxed">
              Most of these are decided by panel review. No tuition fees,
              no industry network required — that is the point.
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
                <a
                  href={s.url ?? "#"}
                  target={s.url ? "_blank" : undefined}
                  rel={s.url ? "noopener noreferrer" : undefined}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline py-6 group"
                >
                  <div className="sm:col-span-5 font-display text-xl sm:text-2xl font-semibold tracking-tight group-hover:underline underline-offset-4 decoration-1">
                    {s.name}
                  </div>
                  <div className="sm:col-span-2 font-display text-lg">{s.amount}</div>
                  <div className="sm:col-span-3 text-sm text-muted-foreground">{s.who}</div>
                  <div className="sm:col-span-1 kicker text-foreground">{s.deadline}</div>
                  <div className="sm:col-span-1 sm:text-right kicker text-muted-foreground">Apply →</div>
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* INTERNSHIP BLOGS */}
      <section className="px-6 border-t border-rule">
        <div className="mx-auto max-w-[1200px] py-24">
          <div className="grid lg:grid-cols-12 gap-10 mb-12">
            <div className="lg:col-span-5 space-y-4">
              <Kicker label="03 — Internship blogs" />
              <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
                In their own words.
              </h2>
            </div>
            <p className="lg:col-span-6 lg:col-start-7 text-muted-foreground text-lg leading-relaxed">
              Recent WIM UK summer interns write about the work they did, the
              companies that hosted them and what they took away.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {INTERNSHIP_BLOGS.map((b, i) => (
              <motion.a
                key={b.url}
                href={b.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.1, ease: EASE }}
                whileHover={{ y: -4 }}
                className="group flex flex-col rounded-2xl border border-rule bg-card p-7 min-h-[320px] hover:border-foreground/40 hover:shadow-xl transition-all"
              >
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] font-display">
                  <span className="text-primary">{b.host}</span>
                  <span className="text-muted-foreground">{b.year}</span>
                </div>
                <h3 className="font-display text-xl lg:text-2xl font-semibold leading-[1.2] tracking-tight mt-6">
                  {b.name}
                </h3>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed flex-1">
                  {b.excerpt}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[12px] tracking-[0.18em] uppercase font-display text-foreground group-hover:gap-2.5 transition-all">
                  Read the blog <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* TEEN-TARGETED CTA */}
      <section className="px-6 border-t border-rule bg-foreground text-background">
        <div className="mx-auto max-w-[1200px] py-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-5">
            <div className="kicker opacity-70">For students &amp; teachers</div>
            <h3 className="font-display font-semibold text-3xl lg:text-5xl tracking-tight leading-[1.05] max-w-[22ch]">
              If you're 14 and curious, this is for you.
            </h3>
            <p className="opacity-80 max-w-xl leading-relaxed">
              Tell us your school, year group and what you're interested in.
              We'll pair you with a current student or early-career engineer
              for a free 30-minute chat. No pressure to apply for anything.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right space-y-3">
            <a href="#" className="btn-pill block lg:inline-flex">
              Get matched <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <div>
              <a href="#" className="font-display text-sm underline underline-offset-4 decoration-1 opacity-80">
                Teachers: book a free school talk →
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
