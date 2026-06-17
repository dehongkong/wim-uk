import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { TopBar } from "@/components/site/TopBar";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Kicker } from "@/components/site/Kicker";
import { PageHero } from "@/components/site/PageHero";
import heroImg from "@/assets/hero-events.jpg";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events — Women in Mining UK" },
      { name: "description", content: "Conferences, dinners and roundtables that convene the women shaping mining and metals." },
      { property: "og:title", content: "Events — Women in Mining UK" },
      { property: "og:description", content: "Upcoming WIM UK events, dinners and roundtables." },
    ],
  }),
  component: Page,
});

const EASE = [0.16, 1, 0.3, 1] as const;

const EVENTS = [
  { date: "OCT 14", title: "Annual Dinner 2026", place: "The Savoy, London", note: "An evening with industry leaders, partners and the WIM UK community." },
  { date: "NOV 02", title: "Critical Minerals Forum", place: "Imperial College, London", note: "Roundtable on supply-chain resilience and the role of women leaders." },
  { date: "JAN 22", title: "Mentorship Launch", place: "Online", note: "Kick-off for the 2026 mentorship cohort, pairing 120 women across the industry." },
  { date: "MAR 09", title: "International Women's Day Breakfast", place: "Mansion House, London", note: "Cross-industry breakfast hosted with partner chapters." },
];

function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Nav />
      <PageHero
        kicker="Events / Where it happens"
        title={<>Convenings that move the</>}
        accent="industry forward."
        intro="From the annual dinner to closed-door roundtables, WIM UK events bring the women shaping mining into the same rooms as the people making decisions."
        image={heroImg}
        imageAlt="Woman speaker addressing audience at a conference"
      />

      <section className="py-20 px-6 border-t border-rule">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
            <div className="lg:col-span-6 space-y-4">
              <Kicker label="Featured / Next Up" />
              <h2 className="font-display font-semibold text-3xl lg:text-5xl tracking-tight">
                Annual Dinner <span className="gradient-text">2026.</span>
              </h2>
            </div>
            <p className="lg:col-span-6 text-muted-foreground text-base lg:text-lg leading-relaxed">
              The centrepiece of the WIM UK calendar — 600 leaders, partners and rising voices across mining and metals, in one room for one night.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
            className="rounded-2xl bg-foreground text-background p-10 lg:p-16 grid lg:grid-cols-12 gap-10"
          >
            <div className="lg:col-span-3 space-y-3">
              <div className="font-display text-5xl lg:text-6xl font-bold tracking-tight">14<span className="gradient-text">.10</span></div>
              <div className="kicker opacity-70">October 2026</div>
            </div>
            <div className="lg:col-span-6 space-y-3">
              <h3 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight">A night for the network.</h3>
              <p className="opacity-80 max-w-md">Black tie. Keynote by the WIM100 honoree of the year. Hosted at The Savoy.</p>
            </div>
            <div className="lg:col-span-3 flex lg:items-end lg:justify-end">
              <a href="#" className="inline-flex items-center gap-2 font-display text-[11px] tracking-[0.22em] uppercase border border-background/80 rounded-full px-5 py-3 hover:bg-background hover:text-foreground transition-colors">
                Reserve a table <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-6 bg-secondary border-y border-rule">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
            <div className="space-y-4">
              <Kicker label="Calendar" />
              <h2 className="font-display font-semibold text-3xl lg:text-5xl tracking-tight">Upcoming events.</h2>
            </div>
          </div>
          <div className="space-y-4">
            {EVENTS.map((e, i) => (
              <motion.article
                key={e.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1.1, delay: 0.15 + i * 0.1, ease: EASE }}
                className="rounded-2xl border border-rule bg-card p-6 lg:p-8 grid lg:grid-cols-12 gap-6 items-center hover:border-primary/40 transition-colors"
              >
                <div className="lg:col-span-2 font-display font-bold text-2xl tracking-tight text-primary flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> {e.date}
                </div>
                <div className="lg:col-span-6 space-y-1">
                  <h3 className="font-display text-xl lg:text-2xl font-semibold tracking-tight">{e.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{e.note}</p>
                </div>
                <div className="lg:col-span-3 text-sm text-muted-foreground flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" /> {e.place}
                </div>
                <div className="lg:col-span-1 lg:text-right">
                  <a href="#" aria-label={`Register for ${e.title}`} className="inline-flex w-10 h-10 rounded-full border border-rule items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
