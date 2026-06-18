import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import joinImage from "@/assets/join-woman-geologist.jpg";
import { Kicker } from "@/components/site/Kicker";

export const Route = createFileRoute("/join")({
  head: () => ({
    meta: [
      { title: "Join Us — Women in Mining UK" },
      { name: "description", content: "Become a member, volunteer, partner or student affiliate of Women in Mining UK. Find the right pathway to get involved." },
      { property: "og:title", content: "Join Us — Women in Mining UK" },
      { property: "og:description", content: "Member, volunteer, partner and student pathways into WIM UK." },
      { property: "og:url", content: "https://wim-uk.lovable.app/join" },
      { property: "og:image", content: "https://images.pexels.com/photos/9242269/pexels-photo-9242269.jpeg?auto=compress&cs=tinysrgb&w=1400" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/join" }],
  }),
  component: JoinPage,
});

const PATHWAYS = [
  {
    kicker: "Members & volunteers",
    title: "Become a member.",
    body: "Join a UK-wide community of women working across mining, metals, exploration, finance, policy and academia. Members get event priority, mentoring opportunities and the volunteer call-outs that keep WIM UK running.",
    cta: "Email the team",
    href: "mailto:info@womeninmining.org.uk?subject=Membership%20enquiry",
    external: true,
  },
  {
    kicker: "Partners & sponsors",
    title: "Partner with WIM UK.",
    body: "Operators, service providers, investors and law firms back our scholarships, WIM100 and Symposium. Partnership tiers run from project-specific support to annual programmes.",
    cta: "See partnership options",
    href: "/partners",
    external: false,
  },
  {
    kicker: "Students & early career",
    title: "Apply for scholarships.",
    body: "Undergraduate and postgraduate students studying mining-related subjects in the UK can apply for WIM UK scholarships, mentoring and the student affiliate network.",
    cta: "Student pathways",
    href: "/students",
    external: false,
  },
];

function JoinPage() {
  return (
    <PageShell
      kicker="Join us / Get involved"
      title="Three ways to join"
      accent="the WIM UK community."
      intro="Whether you work in industry, want to sponsor our programmes, or you're a student starting out — pick the pathway that fits and we'll take it from there."
    >
      <Section>
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <figure className="lg:col-span-5 overflow-hidden rounded-2xl border border-rule">
            <img
              src={joinImage}
              alt="Woman mining engineer in hard hat and hi-vis vest examining drill core samples on an exploration site"
              loading="lazy"
              width={1024}
              height={1024}
              className="w-full h-[360px] lg:h-[520px] object-cover object-center"
            />
          </figure>
          <div className="lg:col-span-7 space-y-6">
            <Kicker label="Why join" />
            <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
              A network built for the industry as it actually is.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              WIM UK was founded in 2006 as a small London chapter and has grown into one of the most active women-in-mining communities globally. We run scholarships, mentoring, an annual Symposium, the biennial WIM100 publication and a year-round events calendar — almost entirely on volunteer time.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Joining means access to the network, but it also means picking up the work: organising an event, judging a scholarship, sponsoring a cohort, or simply showing up.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="space-y-3 mb-10">
          <Kicker label="Pathways" />
          <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">Pick your route in.</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {PATHWAYS.map((p) => (
            <article key={p.title} className="border border-rule rounded-2xl p-6 bg-card flex flex-col">
              <p className="text-xs text-primary font-display uppercase tracking-wider">{p.kicker}</p>
              <h3 className="font-display font-semibold text-2xl tracking-tight mt-2">{p.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{p.body}</p>
              {p.external ? (
                <a href={p.href} className="mt-5 text-sm text-primary underline underline-offset-4">{p.cta} →</a>
              ) : (
                <Link to={p.href as never} className="mt-5 text-sm text-primary underline underline-offset-4">{p.cta} →</Link>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-12 gap-10 border-t border-rule pt-12">
          <div className="lg:col-span-6 space-y-4">
            <Kicker label="Stay in touch" />
            <h2 className="font-display font-semibold text-3xl tracking-tight">Not ready to commit? Stay close.</h2>
            <p className="text-muted-foreground leading-relaxed">
              Subscribe to the WIM UK newsletter for events, scholarship deadlines, WIM100 updates and the occasional industry note. Ask to be added by emailing the team.
            </p>
            <a href="mailto:info@womeninmining.org.uk?subject=Newsletter%20signup" className="btn-pill text-[11px] inline-flex">
              Subscribe by email
            </a>
          </div>
          <div className="lg:col-span-6 space-y-4">
            <Kicker label="Need a specific team?" />
            <h2 className="font-display font-semibold text-3xl tracking-tight">Department contacts.</h2>
            <p className="text-muted-foreground leading-relaxed">
              For press, partnerships, events, policy, education, global outreach or student enquiries, our contact page lists every department with a direct email.
            </p>
            <Link to="/contact" className="btn-pill text-[11px] bg-secondary text-foreground inline-flex">
              Open contact directory
            </Link>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
