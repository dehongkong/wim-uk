import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import { Kicker } from "@/components/site/Kicker";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events — Women in Mining UK" },
      { name: "description", content: "Upcoming WIM UK events: UK Mining Conference Cornwall, Oxford Mining Club lunch, Mining Sundowner and the WIM UK Summer Drinks Reception. Plus calendar subscribe links." },
      { property: "og:title", content: "Events — Women in Mining UK" },
      { property: "og:description", content: "Upcoming and past WIM UK events." },
      { property: "og:url", content: "https://wim-uk.lovable.app/events" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/events" }],
  }),
  component: EventsPage,
});

const UPCOMING = [
  { date: "10–11 Jun 2026", title: "UK Mining Conference in Cornwall", place: "Cornwall, UK", note: "Two-day conference on critical minerals, sustainability and the energy transition. WIM UK is a conference partner.", url: "https://ukminingconference.co.uk/apply-to-participate/" },
  { date: "19 Jun 2026", title: "Oxford Mining Club — Summer Lunch 2026", place: "Oxford, 12:30–15:00", note: "Invitation request required.", url: "https://www.womeninmining.org.uk/events/" },
  { date: "25 Jun 2026", title: "Mining Sundowner", place: "London, 17:30–18:00", note: "Free, no registration required.", url: "https://www.womeninmining.org.uk/events/" },
  { date: "8 Jul 2026", title: "WIM UK Summer Drinks Reception", place: "Bird & Bird LLP, 12 New Fetter Lane, London EC4A 1JP, 18:00–20:00", note: "Annual summer drinks with the WIM UK Board, EXCO, volunteers and partners.", url: "https://www.eventbrite.com/e/1980174314680" },
];

const PAST = [
  "Mining Indaba 2024",
  "Mining Indaba 2023",
  "Mining Indaba 2020",
  "WIM100 Symposium Lunch",
  "BMO Drinks",
  "Summer Drinks (multiple years)",
  "Winter Drinks (multiple years)",
  "PDAC 2023",
  "NRF 2024",
  "WIM Panel at Mines & Money London",
];

const SUBSCRIBE = [
  { label: "Google Calendar", url: "https://www.womeninmining.org.uk/events/?ical=1" },
  { label: "iCal", url: "https://www.womeninmining.org.uk/events/?ical=1" },
  { label: "Outlook 365", url: "https://www.womeninmining.org.uk/events/?ical=1" },
  { label: "Outlook Live", url: "https://www.womeninmining.org.uk/events/?ical=1" },
];

function EventsPage() {
  return (
    <PageShell
      kicker="Events / Calendar"
      title="Where WIM UK"
      accent="gathers."
      intro="Conferences, dinners and networking events across the year. Membership is complimentary; many events are open to non-members."
    >
      <Section>
        <div className="grid lg:grid-cols-12 gap-10 items-center mb-4">
          <div className="lg:col-span-6 space-y-3">
            <Kicker label="Upcoming" />
            <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">Coming up.</h2>
            <p className="text-muted-foreground leading-relaxed">
              Conferences, dinners and networking moments across the calendar — from Cornwall to London — open to members and friends of the network.
            </p>
          </div>
          <figure className="lg:col-span-6 overflow-hidden rounded-2xl border border-rule order-first lg:order-last">
            <img
              src="https://www.womeninmining.org.uk/wp-content/uploads/2025/06/241128-WIM-100-Symposium-IOD-copyright-Charlotte-Knee-Photography-326-1024x682.jpg"
              alt="WIM UK members networking at the WIM100 Symposium, Institute of Directors, London"
              loading="lazy"
              className="w-full h-[280px] lg:h-[380px] object-cover object-center"
            />
            <figcaption className="px-4 py-2 text-[11px] text-muted-foreground border-t border-rule">
              WIM100 Symposium · IOD London · © Charlotte Knee Photography
            </figcaption>
          </figure>
        </div>
        <ul className="space-y-4">
          {UPCOMING.map((e) => (
            <li key={e.title} className="border border-rule rounded-2xl p-6 bg-card grid lg:grid-cols-12 gap-6">
              <p className="lg:col-span-2 text-xs text-primary font-display uppercase tracking-wider">{e.date}</p>
              <div className="lg:col-span-7">
                <h3 className="font-display font-semibold text-xl tracking-tight">{e.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{e.place}</p>
                <p className="text-sm mt-3">{e.note}</p>
              </div>
              <div className="lg:col-span-3 lg:text-right">
                <a href={e.url} target="_blank" rel="noopener noreferrer" className="btn-pill text-[11px]">
                  Register / details
                </a>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <Kicker label="Subscribe" />
            <h2 className="font-display font-semibold text-2xl tracking-tight">Add to your calendar.</h2>
          </div>
          <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-3">
            {SUBSCRIBE.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="block border border-rule rounded-lg px-5 py-4 font-display text-sm bg-card hover:border-foreground/40 transition-colors">
                  {s.label} →
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <div className="space-y-3 mb-8">
          <Kicker label="Past events" />
          <h2 className="font-display font-semibold text-3xl tracking-tight">Recent gatherings.</h2>
        </div>
        <ul className="grid md:grid-cols-2 gap-3">
          {PAST.map((p) => (
            <li key={p} className="border-t border-rule pt-3 font-display text-sm">{p}</li>
          ))}
        </ul>
      </Section>
    </PageShell>
  );
}
