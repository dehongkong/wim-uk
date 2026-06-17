import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import { Kicker } from "@/components/site/Kicker";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Women in Mining UK" },
      { name: "description", content: "Get in touch with the WIM UK team — department contacts for press, partnerships, events, education, policy, global outreach and general enquiries." },
      { property: "og:title", content: "Contact — Women in Mining UK" },
      { property: "og:description", content: "Department contacts for WIM UK." },
      { property: "og:url", content: "https://wim-uk.lovable.app/contact" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Women in Mining UK",
          url: "https://wim-uk.lovable.app/contact",
          email: "info@womeninmining.org.uk",
          address: {
            "@type": "PostalAddress",
            streetAddress: "55 Baker Street",
            addressLocality: "London",
            postalCode: "W1U 7EU",
            addressCountry: "GB",
          },
        }),
      },
    ],
  }),
  component: ContactPage,
});

const CONTACTS = [
  { fn: "Press / Communications", who: "Emily Hall & Kristina Gaysina", email: "communications@womeninmining.org.uk" },
  { fn: "Events", who: "Aymone Schendel", email: "aymone.schendel@womeninmining.org.uk", alt: "help@womeninmining.org.uk" },
  { fn: "Partnerships", who: "Jo Birch & Grace Howe", email: "partnerships@womeninmining.org.uk" },
  { fn: "Global Outreach & WIM100", who: "Augenija Di Bucci", email: "globaloutreach@womeninmining.org.uk" },
  { fn: "Policy & Research", who: "Allison George", email: "policyresearch@womeninmining.org.uk" },
  { fn: "Education & Careers", who: "Alice O'Neill & Olivia Hogg", email: "education@womeninmining.org.uk" },
  { fn: "General Enquiries", who: "Directors", email: "info@womeninmining.org.uk" },
  { fn: "Students", who: "Education team", email: "students@womeninmining.org.uk" },
  { fn: "Volunteers", who: "Directors", email: "info@womeninmining.org.uk" },
  { fn: "Speakers / #WIMvoice", who: "Conferences team", email: "conferences@womeninmining.org.uk" },
];

function ContactPage() {
  return (
    <PageShell
      kicker="Contact / Departments"
      title="Get in touch"
      accent="with the right team."
      intro="Email the relevant department directly. For anything not listed, info@womeninmining.org.uk reaches the directors."
    >
      <Section>
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <Kicker label="Registered office" />
            <p className="font-display text-xl leading-relaxed">
              Women in Mining Limited<br />
              55 Baker Street<br />
              London, W1U 7EU<br />
              United Kingdom
            </p>
            <p className="text-sm text-muted-foreground">
              Company No. 6123099, registered in England &amp; Wales.
            </p>
          </div>
          <div className="lg:col-span-8 border border-rule rounded-2xl overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-secondary text-xs uppercase tracking-wide">
                <tr>
                  <th className="px-5 py-3 font-display">Function</th>
                  <th className="px-5 py-3 font-display">Contact</th>
                  <th className="px-5 py-3 font-display">Email</th>
                </tr>
              </thead>
              <tbody>
                {CONTACTS.map((c) => (
                  <tr key={c.fn} className="border-t border-rule">
                    <td className="px-5 py-4 font-display text-sm">{c.fn}</td>
                    <td className="px-5 py-4 text-sm text-muted-foreground">{c.who}</td>
                    <td className="px-5 py-4 text-sm">
                      <a className="text-primary underline underline-offset-4 break-all" href={`mailto:${c.email}`}>
                        {c.email}
                      </a>
                      {c.alt && (
                        <>
                          <br />
                          <a className="text-primary underline underline-offset-4 break-all text-xs" href={`mailto:${c.alt}`}>
                            {c.alt}
                          </a>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
