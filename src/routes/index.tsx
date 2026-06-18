import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TopBar } from "@/components/site/TopBar";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Kicker } from "@/components/site/Kicker";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Women in Mining UK — Advocating for women in mining" },
      { name: "description", content: "WIM UK is a volunteer non-profit founded in 2006 advocating for women across mining and metals. 4,000+ followers. Free membership." },
      { property: "og:title", content: "Women in Mining UK — Advocating for women in the industry" },
      { property: "og:description", content: "Advocating for women in mining and metals since 2006." },
      { property: "og:url", content: "https://wim-uk.lovable.app/" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              name: "Women in Mining UK",
              alternateName: "WIM UK",
              url: "https://wim-uk.lovable.app/",
              foundingDate: "2006",
              email: "info@womeninmining.org.uk",
              address: {
                "@type": "PostalAddress",
                streetAddress: "55 Baker Street",
                addressLocality: "London",
                postalCode: "W1U 7EU",
                addressCountry: "GB",
              },
              sameAs: [
                "https://twitter.com/wim_uk",
                "https://www.linkedin.com/company/11065163",
                "https://www.instagram.com/women_in_mining_uk/",
                "https://www.facebook.com/WomenInMiningUK",
              ],
            },
            {
              "@type": "WebSite",
              name: "Women in Mining UK",
              url: "https://wim-uk.lovable.app/",
            },
          ],
        }),
      },
    ],
  }),
  component: HomePage,
});

const EASE = [0.16, 1, 0.3, 1] as const;

const CALLOUTS = [
  {
    kicker: "8 July 2026",
    title: "WIM UK Summer Drinks Reception",
    body: "Bird & Bird LLP, 12 New Fetter Lane, London EC4A 1JP — 6:00–8:00 PM.",
    cta: "RSVP on Eventbrite",
    url: "https://www.eventbrite.com/e/1980174314680",
    external: true,
  },
  {
    kicker: "10–11 June 2026",
    title: "UK Mining Conference, Cornwall",
    body: "Two-day conference created by Cornish Lithium in 2019. WIM UK is a conference partner.",
    cta: "Apply to participate",
    url: "https://ukminingconference.co.uk/",
    external: true,
  },
  {
    kicker: "Closes 16 June 2026",
    title: "St Andrews Scholarship",
    body: "MSc Applied Environmental Sciences, University of St Andrews. Apply now.",
    cta: "View all scholarships",
    url: "/students",
    external: false,
  },
];

const INTERNSHIP_BLOGS = [
  { company: "Circulor", intern: "Iris Aïcha MacMillan Baker", year: "2025" },
  { company: "International Tin Association", intern: "Defne Abali", year: "2025" },
  { company: "The Copper Mark", intern: "Emily Falconer", year: "2024" },
];

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Nav />
      <main>
        <Hero />
        <StudentOpportunities />
        <Callouts />
        <Wim100Status />
        <Internships />
        <LatestNews />
        <PillarsTeaser />
      </main>
      <Footer />
    </div>
  );
}

function StudentOpportunities() {
  const items = [
    {
      to: "/internships" as const,
      kicker: "Summer 2026 · Paid",
      title: "Internships",
      body: "Five 6–8 week paid placements with Britannia Refined Metals, Mkango Resources, International Tin Association, The Copper Mark and World Gold Council.",
      cta: "See 2026 roles",
    },
    {
      to: "/students" as const,
      kicker: "Apply now",
      title: "Scholarships & Students",
      body: "Funded postgraduate study at St Andrews, Imperial College and Camborne School of Mines, plus chapters at eight UK universities.",
      cta: "Open scholarships",
    },
  ];
  return (
    <section className="py-16 px-6 border-t border-rule">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-8 flex items-end justify-between gap-6 flex-wrap">
          <div>
            <Kicker label="For students & graduates" />
            <h2 className="mt-3 font-display font-semibold text-3xl lg:text-4xl tracking-tight">
              Get into mining.
            </h2>
          </div>
          <Link to="/education" className="text-sm text-primary hover:underline inline-flex items-center gap-1.5">
            All programmes <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {items.map((i) => (
            <Link
              key={i.to}
              to={i.to}
              className="group relative rounded-2xl border-2 border-primary/30 bg-card p-8 lg:p-10 hover:border-primary transition-all block overflow-hidden"
            >
              <p className="text-xs text-primary font-display uppercase tracking-wider">{i.kicker}</p>
              <h3 className="mt-3 font-display font-semibold text-2xl lg:text-3xl tracking-tight">{i.title}</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">{i.body}</p>
              <p className="mt-6 text-sm text-primary inline-flex items-center gap-1.5 font-display tracking-wide">
                {i.cta} <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section className="py-24 lg:py-32 px-6">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8 space-y-7">
            <Kicker label="Women in Mining UK / Since 2006" />
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, ease: EASE }}
              className="font-display font-semibold text-[2.6rem] sm:text-[3.6rem] lg:text-[5rem] leading-[0.98] tracking-[-0.035em]"
            >
              Women in Mining UK —{" "}
              <span className="gradient-text">Advocating for women in mining and metals.</span>
            </motion.h1>
          </div>
          <motion.div
            className="lg:col-span-4 space-y-6"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
          >
            <p className="text-muted-foreground text-base lg:text-lg leading-relaxed">
              A volunteer non-profit advocating for women across mining and metals. 4,000+
              community followers. Membership is complimentary — open to all genders and
              locations.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/about" className="btn-pill text-[11px]">About WIM UK</Link>
              <Link to="/team" className="btn-pill text-[11px] bg-secondary text-foreground">Meet the team</Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Callouts() {
  return (
    <section className="py-16 px-6 border-t border-rule bg-secondary">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid md:grid-cols-3 gap-6">
          {CALLOUTS.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: 0.1 + i * 0.1, ease: EASE }}
              className="border border-rule rounded-2xl bg-background p-7 flex flex-col"
            >
              <p className="text-xs text-primary font-display uppercase tracking-wider">{c.kicker}</p>
              <h3 className="mt-2 font-display font-semibold text-xl tracking-tight">{c.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground flex-1">{c.body}</p>
              {c.external ? (
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 text-sm text-primary inline-flex items-center gap-1.5 hover:underline"
                >
                  {c.cta} <ArrowRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <Link to={c.url} className="mt-5 text-sm text-primary inline-flex items-center gap-1.5 hover:underline">
                  {c.cta} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Wim100Status() {
  return (
    <section className="py-20 px-6 border-t border-rule">
      <div className="mx-auto max-w-[1200px] grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 space-y-4">
          <Kicker label="WIM100 2026" />
          <h2 className="font-display font-semibold text-3xl lg:text-5xl tracking-tight">
            1,200+ nominations.<br /> 60+ countries.
          </h2>
        </div>
        <div className="lg:col-span-7 space-y-4">
          <p className="text-muted-foreground text-lg leading-relaxed">
            Nominations for the 7th edition of 100 Global Inspirational Women in Mining
            are now closed. The independent panel is at judgement stage. 2026 sponsors:
            BMO Capital Markets, BCG and Stratum International.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/wim100" className="btn-pill text-[11px]">WIM100 overview</Link>
            <Link to="/wim100/faqs" className="btn-pill text-[11px] bg-secondary text-foreground">Read FAQs</Link>
            <Link to="/wim100/timeline" className="btn-pill text-[11px] bg-secondary text-foreground">Timeline</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Internships() {
  return (
    <section className="py-20 px-6 border-t border-rule bg-secondary">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-10">
          <div className="lg:col-span-6 space-y-3">
            <Kicker label="From the internship programme" />
            <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">Featured intern blogs.</h2>
          </div>
          <p className="lg:col-span-6 text-muted-foreground">
            Six-to-eight week paid placements with WIM UK partner companies.{" "}
            <Link to="/internships" className="text-primary underline underline-offset-4">See 2026 roles →</Link>
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {INTERNSHIP_BLOGS.map((b) => (
            <Link key={b.intern} to="/students" className="border border-rule rounded-2xl p-7 bg-background hover:border-foreground/40 transition-colors block">
              <p className="text-xs text-primary font-display uppercase tracking-wider">{b.company} · {b.year}</p>
              <h3 className="mt-2 font-display font-semibold text-xl tracking-tight">{b.intern}</h3>
              <p className="mt-4 text-sm text-primary">Read blog →</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function LatestNews() {
  return (
    <section className="py-20 px-6 border-t border-rule">
      <div className="mx-auto max-w-[1200px] grid lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-4 space-y-4">
          <Kicker label="Latest News" />
          <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
            From the newsroom.
          </h2>
          <Link to="/news" className="inline-flex items-center gap-1.5 text-primary text-sm hover:underline">
            All news <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.0, delay: 0.1, ease: EASE }}
          className="lg:col-span-8"
        >
          <Link
            to="/news/$slug"
            params={{ slug: "strategic-partnership-with-minerals-matter" }}
            className="group block rounded-2xl border border-rule bg-card overflow-hidden hover:border-foreground/40 hover:shadow-xl transition-all"
          >
            <div className="overflow-hidden">
              <img
                src="https://www.womeninmining.org.uk/wp-content/uploads/2025/06/241128-WIM-100-Symposium-IOD-copyright-Charlotte-Knee-Photography-218-1024x682.jpg"
                alt="WIM UK members at the WIM100 Symposium, Institute of Directors, London — © Charlotte Knee Photography"
                loading="lazy"
                className="w-full h-[220px] lg:h-[280px] object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-8 lg:p-10">
              <p className="text-xs text-primary font-display uppercase tracking-wider">25 March 2026</p>
              <h3 className="mt-3 font-display font-semibold text-2xl lg:text-3xl tracking-tight">
                Women in Mining UK announces Strategic Partnership with Minerals Matter
              </h3>
              <p className="mt-4 text-muted-foreground">
                A new strategic partnership widening awareness of careers in mining across
                UK secondary education.
              </p>
              <p className="mt-5 text-sm text-primary inline-flex items-center gap-1.5">
                Read article <ArrowRight className="w-3.5 h-3.5" />
              </p>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function PillarsTeaser() {
  return (
    <section className="py-20 px-6 border-t border-rule">
      <div className="mx-auto max-w-[1200px] grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-4">
          <Kicker label="What we do" />
          <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">Explore the work.</h2>
          <p className="text-muted-foreground">Partners, global outreach, events and education — the programmes behind our five pillars.</p>
          <Link to="/about" className="btn-pill text-[11px]">Read about WIM UK</Link>
        </div>
        <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
          <Link to="/partners" className="border border-rule rounded-xl p-6 bg-card hover:border-foreground/40 transition-colors">
            <p className="font-display font-semibold">Partners</p>
            <p className="text-sm text-muted-foreground mt-2">Foundation, Industry, Pro-Bono, Strategic and WIM100 sponsors.</p>
          </Link>
          <Link to="/global-outreach" className="border border-rule rounded-xl p-6 bg-card hover:border-foreground/40 transition-colors">
            <p className="font-display font-semibold">Global Outreach</p>
            <p className="text-sm text-muted-foreground mt-2">30+ sister organisations worldwide and the #WIMvoice initiative.</p>
          </Link>
          <Link to="/events" className="border border-rule rounded-xl p-6 bg-card hover:border-foreground/40 transition-colors">
            <p className="font-display font-semibold">Events</p>
            <p className="text-sm text-muted-foreground mt-2">Conferences, dinners and the annual Summer Drinks Reception.</p>
          </Link>
          <Link to="/education" className="border border-rule rounded-xl p-6 bg-card hover:border-foreground/40 transition-colors">
            <p className="font-display font-semibold">Education</p>
            <p className="text-sm text-muted-foreground mt-2">Scholarships, internships, student chapters and career guides.</p>
          </Link>
        </div>
      </div>
    </section>
  );
}
