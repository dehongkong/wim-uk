import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";

export const Route = createFileRoute("/code-of-conduct")({
  head: () => ({
    meta: [
      { title: "Code of Conduct — Women in Mining UK" },
      { name: "description", content: "Members' Directory rules and the Chatham House Rule that governs all WIM UK events and communications." },
      { property: "og:title", content: "Code of Conduct — Women in Mining UK" },
      { property: "og:description", content: "Members' Directory and Chatham House Rule." },
      { property: "og:url", content: "https://wim-uk.lovable.app/code-of-conduct" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/code-of-conduct" }],
  }),
  component: CocPage,
});

function CocPage() {
  return (
    <PageShell
      kicker="Code of Conduct"
      title="How we operate,"
      accent="together."
      intro="Our Code of Conduct covers the Members' Directory and the Chatham House Rule that applies at every WIM UK event."
    >
      <Section>
        <div className="max-w-3xl space-y-10">
          <div>
            <h2 className="font-display font-semibold text-2xl lg:text-3xl tracking-tight">Members' Directory</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Personal data in the Members' Directory is visible only to logged-in members
              and is intended for professional networking. Misuse of the directory —
              including marketing solicitation, harassment or sharing of contact details
              outside the platform — may result in suspension of your account.
            </p>
          </div>

          <div>
            <h2 className="font-display font-semibold text-2xl lg:text-3xl tracking-tight">Events &amp; Chatham House Rule</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              The Chatham House Rule applies to all WIM UK events. Quotes may not be
              directly attributed to a speaker without their consent. Information
              gathered may be used, but not in a way that would be detrimental to those
              who shared it.
            </p>
            <blockquote className="mt-6 border-l-4 border-primary pl-6 italic text-foreground">
              "When a meeting, or part thereof, is held under the Chatham House Rule,
              participants are free to use the information received, but neither the
              identity nor the affiliation of the speaker(s), nor that of any other
              participant, may be revealed."
              <footer className="mt-2 not-italic text-sm text-muted-foreground">
                — The Chatham House Rule (revised 2002)
              </footer>
            </blockquote>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              WIM UK validates content with speakers before and after publication on our
              channels.
            </p>
          </div>

          <p className="text-sm">
            Read our{" "}
            <Link to="/terms" className="text-primary underline underline-offset-4">Terms &amp; Conditions</Link>{" "}
            and{" "}
            <Link to="/privacy" className="text-primary underline underline-offset-4">Privacy Policy</Link>.
          </p>
        </div>
      </Section>
    </PageShell>
  );
}
