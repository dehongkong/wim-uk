import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";

export const Route = createFileRoute("/wim100/timeline")({
  head: () => ({
    meta: [
      { title: "WIM100 Timeline — Women in Mining UK" },
      { name: "description", content: "The history of 100 Global Inspirational Women in Mining — from 15 countries represented in 2013 to 60+ countries nominated for the 2026 edition." },
      { property: "og:title", content: "WIM100 Timeline — Women in Mining UK" },
      { property: "og:description", content: "The growth of the WIM100 publication, 2013 to 2026." },
      { property: "og:url", content: "https://wim-uk.lovable.app/wim100/timeline" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/wim100/timeline" }],
  }),
  component: TimelinePage,
});

const STEPS = [
  { year: "2013", title: "1st Edition", note: "Inaugural WIM100 publication — finalists from 15 countries." },
  { year: "2016", title: "2nd Edition", note: "Programme established as a biennial publication." },
  { year: "2018", title: "3rd Edition", note: "Continued expansion of global reach across regions." },
  { year: "2020", title: "4th Edition", note: "Finalists from 32 countries; virtual launch year." },
  { year: "2022", title: "5th Edition", note: "Finalists from 40 countries; in-person Symposium returns." },
  { year: "2024", title: "6th Edition", note: "Finalists from 41 countries; Symposium highlights published on YouTube." },
  { year: "2026", title: "7th Edition (in progress)", note: "1,200+ nominations from 60+ countries — currently at judgement stage. Sponsors: BMO Capital Markets, BCG and Stratum International." },
];

function TimelinePage() {
  return (
    <PageShell
      kicker="WIM100 / Timeline"
      title="Thirteen years of"
      accent="visibility."
      intro="From a UK-focused first edition in 2013 to a global programme attracting nominations from more than 60 countries in 2026."
    >
      <Section>
        <ol className="relative border-l-2 border-primary/40 ml-3">
          {STEPS.map((s) => (
            <li key={s.year} className="ml-8 pb-12 last:pb-0">
              <span className="absolute -left-[11px] w-5 h-5 rounded-full bg-primary border-4 border-background" />
              <p className="font-display text-primary tracking-wider uppercase text-xs">{s.year}</p>
              <h3 className="font-display font-semibold text-2xl lg:text-3xl tracking-tight mt-1">{s.title}</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed max-w-2xl">{s.note}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-sm">
          <Link to="/wim100" className="text-primary underline underline-offset-4">← Back to WIM100</Link>
          <span className="mx-3 text-muted-foreground">·</span>
          <Link to="/wim100/faqs" className="text-primary underline underline-offset-4">Read the FAQs →</Link>
        </p>
      </Section>
    </PageShell>
  );
}
