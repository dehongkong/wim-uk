import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";

export const Route = createFileRoute("/wim100/faqs")({
  head: () => ({
    meta: [
      { title: "WIM100 2026 FAQs — Women in Mining UK" },
      { name: "description", content: "Frequently asked questions about the WIM100 2026 nomination, judging and publication process." },
      { property: "og:title", content: "WIM100 2026 FAQs — Women in Mining UK" },
      { property: "og:description", content: "Nomination, judging and publication FAQs." },
      { property: "og:url", content: "https://wim-uk.lovable.app/wim100/faqs" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/wim100/faqs" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: FaqsPage,
});

const FAQ = [
  { q: "What is WIM100?", a: "100 Global Inspirational Women in Mining is a biennial publication celebrating female talent across the global mining and metals industry." },
  { q: "Who can be nominated?", a: "Any woman working in or with the mining and metals industry, globally. Nominations are open to colleagues, partners and self-nominations." },
  { q: "When did nominations for 2026 close?", a: "Nominations for the 7th edition (2026) are now closed. The programme received over 1,200 nominations from 60+ countries." },
  { q: "What is the judging process?", a: "An independent panel reviews nominations against the WIM100 criteria. Shortlisted candidates are then assessed in a second round." },
  { q: "When is the publication launched?", a: "The 2026 edition will launch later in the year alongside the WIM100 Symposium." },
  { q: "Who are the 2026 sponsors?", a: "BMO Capital Markets, BCG and Stratum International." },
  { q: "Where can I read past editions?", a: "Past editions from 2013 to 2024 are available to download from the WIM100 page." },
];

function FaqsPage() {
  return (
    <PageShell
      kicker="WIM100 / FAQs 2026"
      title="Your questions,"
      accent="answered."
      intro="Everything you need to know about the WIM100 2026 process. For anything not covered here, contact globaloutreach@womeninmining.org.uk."
    >
      <Section>
        <dl className="divide-y divide-rule border-y border-rule">
          {FAQ.map((f) => (
            <div key={f.q} className="py-6 grid lg:grid-cols-12 gap-6">
              <dt className="lg:col-span-5 font-display font-semibold text-lg tracking-tight">{f.q}</dt>
              <dd className="lg:col-span-7 text-muted-foreground leading-relaxed">{f.a}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-sm">
          <Link to="/wim100" className="text-primary underline underline-offset-4">← Back to WIM100</Link>
          <span className="mx-3 text-muted-foreground">·</span>
          <Link to="/wim100/timeline" className="text-primary underline underline-offset-4">View the WIM100 timeline →</Link>
        </p>
      </Section>
    </PageShell>
  );
}
