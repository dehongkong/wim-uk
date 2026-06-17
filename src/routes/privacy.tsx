import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Women in Mining UK" },
      { name: "description", content: "How Women in Mining UK collects, uses and protects personal data, in line with UK GDPR." },
      { property: "og:title", content: "Privacy Policy — Women in Mining UK" },
      { property: "og:description", content: "How WIM UK handles personal data." },
      { property: "og:url", content: "https://wim-uk.lovable.app/privacy" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <PageShell kicker="Legal / Privacy" title="Privacy" accent="Policy.">
      <Section>
        <div className="max-w-3xl space-y-8 text-muted-foreground leading-relaxed">
          <p>
            This policy explains how Women in Mining Limited (Company No. 6123099,
            registered office 55 Baker Street, London, W1U 7EU) collects, uses and
            protects personal data, in line with UK GDPR.
          </p>
          <div>
            <h2 className="font-display font-semibold text-2xl text-foreground mb-3">Data we collect</h2>
            <p>We collect data you provide when registering for membership, signing up to events, or contacting us. This typically includes name, email address, organisation and role.</p>
          </div>
          <div>
            <h2 className="font-display font-semibold text-2xl text-foreground mb-3">How we use data</h2>
            <p>We use your data to administer your membership, deliver events, communicate updates and run our programmes. We do not sell your data.</p>
          </div>
          <div>
            <h2 className="font-display font-semibold text-2xl text-foreground mb-3">Your rights</h2>
            <p>You have the right to access, correct, delete or object to the processing of your personal data. Contact info@womeninmining.org.uk to exercise any of these rights.</p>
          </div>
          <div>
            <h2 className="font-display font-semibold text-2xl text-foreground mb-3">Cookies</h2>
            <p>The site uses cookies for essential functionality and to understand site usage. You can manage cookies in your browser settings.</p>
          </div>
          <div>
            <h2 className="font-display font-semibold text-2xl text-foreground mb-3">Contact</h2>
            <p>Questions about this policy — info@womeninmining.org.uk.</p>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
