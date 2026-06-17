import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { TopBar } from "@/components/site/TopBar";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Kicker } from "@/components/site/Kicker";
import { PageHero } from "@/components/site/PageHero";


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
  {
    date: "JUN 10",
    title: "UK Mining Conference in Cornwall",
    place: "Cornwall",
    note: "Two-day conference (10–11 June) on sustainable mining, critical minerals and the energy transition. WIM UK is a conference partner.",
    url: "https://ukminingconference.co.uk/apply-to-participate/",
  },
  {
    date: "JUL 08",
    title: "WIM UK Summer Drinks Reception",
    place: "Bird & Bird LLP, London",
    note: "Annual summer drinks with the WIM UK Board, EXCO, volunteers and partners. 6:00–8:00 PM. Registration essential.",
    url: "https://www.eventbrite.com/e/1980174314680?aff=oddtdtcreator",
  },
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
      />


      <section className="py-20 px-6 border-t border-rule">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
            <div className="lg:col-span-6 space-y-4">
              <Kicker label="Featured / Next Up" />
              <h2 className="font-display font-semibold text-3xl lg:text-5xl tracking-tight">
                Summer Drinks <span className="gradient-text">Reception.</span>
              </h2>
            </div>
            <p className="lg:col-span-6 text-muted-foreground text-base lg:text-lg leading-relaxed">
              Please join us for our annual summer drinks event, kindly hosted this year by Bird &amp; Bird LLP. Meet the WIM UK Board, EXCO, volunteers and partners. Tickets are limited and allocated first come, first served.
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
              <div className="font-display text-5xl lg:text-6xl font-bold tracking-tight">08<span className="gradient-text">.07</span></div>
              <div className="kicker opacity-70">July 2026 · 6–8 PM</div>
            </div>
            <div className="lg:col-span-6 space-y-3">
              <h3 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight">Bird &amp; Bird LLP, London.</h3>
              <p className="opacity-80 max-w-md">12 New Fetter Lane, London EC4A 1JP. Event may be recorded and photographed.</p>
            </div>
            <div className="lg:col-span-3 flex lg:items-end lg:justify-end">
              <a
                href="https://www.eventbrite.com/e/1980174314680?aff=oddtdtcreator"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-display text-[11px] tracking-[0.22em] uppercase border border-background/80 rounded-full px-5 py-3 hover:bg-background hover:text-foreground transition-colors"
              >
                RSVP on Eventbrite <ArrowRight className="w-3.5 h-3.5" />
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
                  <a href={e.url} target="_blank" rel="noopener noreferrer" aria-label={`Register for ${e.title}`} className="inline-flex w-10 h-10 rounded-full border border-rule items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
          <p className="mt-10 text-sm text-muted-foreground">
            Event enquiries — <a href="mailto:help@womeninmining.org.uk" className="underline underline-offset-4 hover:text-primary">help@womeninmining.org.uk</a>
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
