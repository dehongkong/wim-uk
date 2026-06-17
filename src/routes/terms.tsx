import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Women in Mining UK" },
      { name: "description", content: "Terms and conditions for the Women in Mining UK website and members' area." },
      { property: "og:title", content: "Terms & Conditions — Women in Mining UK" },
      { property: "og:description", content: "Terms and conditions for the WIM UK website." },
      { property: "og:url", content: "https://wim-uk.lovable.app/terms" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/terms" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <PageShell
      kicker="Legal / Terms"
      title="Terms &"
      accent="Conditions."
    >
      <Section>
        <div className="max-w-3xl space-y-8 text-muted-foreground leading-relaxed">
          <p>
            This website is operated by Women in Mining Limited (Company No. 6123099,
            registered in England &amp; Wales). Registered office: 55 Baker Street,
            London, W1U 7EU. Contact: info@womeninmining.org.uk.
          </p>
          <div>
            <h2 className="font-display font-semibold text-2xl text-foreground mb-3">Registration &amp; passwords</h2>
            <p>You are responsible for keeping your login credentials confidential and for activity carried out under your account.</p>
          </div>
          <div>
            <h2 className="font-display font-semibold text-2xl text-foreground mb-3">Acceptable use</h2>
            <p>You must not use this website to post or transmit any material that is offensive, infringing, unlawful or otherwise harmful, nor to attempt to gain unauthorised access to any part of the service.</p>
          </div>
          <div>
            <h2 className="font-display font-semibold text-2xl text-foreground mb-3">Content licence</h2>
            <p>By submitting non-personal content to the site you grant Women in Mining Limited a broad, royalty-free licence to use, reproduce and publish that content in connection with our activities.</p>
          </div>
          <div>
            <h2 className="font-display font-semibold text-2xl text-foreground mb-3">Liability</h2>
            <p>To the maximum extent permitted by law, Women in Mining Limited excludes liability for any loss or damage arising out of use of the website.</p>
          </div>
          <div>
            <h2 className="font-display font-semibold text-2xl text-foreground mb-3">Intellectual property</h2>
            <p>All intellectual property in the website and its contents is owned by Women in Mining Limited unless otherwise stated.</p>
          </div>
          <div>
            <h2 className="font-display font-semibold text-2xl text-foreground mb-3">Governing law</h2>
            <p>These terms are governed by the laws of England &amp; Wales.</p>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
