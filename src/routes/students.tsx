import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import { Kicker } from "@/components/site/Kicker";

export const Route = createFileRoute("/students")({
  head: () => ({
    meta: [
      { title: "Students & Graduates — Women in Mining UK" },
      { name: "description", content: "WIM UK scholarships at St Andrews, Imperial College and Camborne School of Mines, plus paid internship blogs and university student chapters." },
      { property: "og:title", content: "Students & Graduates — Women in Mining UK" },
      { property: "og:description", content: "Scholarships, internships and student chapters." },
      { property: "og:url", content: "https://wim-uk.lovable.app/students" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/students" }],
  }),
  component: StudentsPage,
});

const SCHOLARSHIPS = [
  {
    uni: "University of St Andrews",
    course: "MSc Applied Environmental Sciences",
    deadline: "16 June 2026",
    url: "https://www.st-andrews.ac.uk/study/scholarships/scholarships-catalogue/postgraduate-scholarships/environmental-science-msc-awards---women-in-mining-wim-uk/",
  },
  {
    uni: "Imperial College London",
    course: "MSc Responsible Mining & Metals Finance",
    deadline: "18 June 2026",
    url: "https://www.imperial.ac.uk/study/courses/postgraduate-taught/responsible-mining-metals-finance/",
  },
  {
    uni: "Camborne School of Mines, University of Exeter",
    course: "Mining-related courses (2 scholarships)",
    deadline: "2 August 2026",
    url: "https://www.exeter.ac.uk/study/funding/award/?id=345",
  },
];

const INTERNSHIPS = [
  { company: "Circulor", entries: ["Iris Aïcha MacMillan Baker (2025)", "Tiffany Sarfo (2024)"] },
  { company: "International Tin Association", entries: ["Defne Abali (2025)"] },
  { company: "The Copper Mark", entries: ["Emily Falconer (2024)"] },
  { company: "Centamin", entries: ["Tesni Morgan (2024)", "Eva Cumming (2024)", "Fatma Moner (2023)", "Rubli Carran (2023)"] },
  { company: "Cornish Lithium", entries: ["Waad Ebrahim (2023)", "Imogen Sparks (2023)"] },
  { company: "Green Lithium", entries: ["Helen Underwood (2023)", "Isabelle Goddard (2023)"] },
  { company: "Altus Strategies", entries: ["Grace Nielson (2022)"] },
  { company: "World Gold Council", entries: ["Eliana Katherine Molina Ramirez (2022)"] },
  { company: "Anglo American", entries: ["Multiple (earlier years)"] },
  { company: "Golden Star Resources", entries: ["Multiple (2020–2021)"] },
];

const CHAPTERS = [
  "University of Edinburgh",
  "University of St Andrews",
  "University of Leeds",
  "University of Oxford",
  "Imperial College London",
  "UCL",
  "University of Bristol",
  "Camborne School of Mines (University of Exeter)",
];

function StudentsPage() {
  return (
    <PageShell
      kicker="Students & Graduates"
      title="Scholarships, internships,"
      accent="and student chapters."
      intro="WIM UK funds postgraduate scholarships, runs paid summer internships with industry partners and supports student chapters across UK universities."
    >
      <Section>
        <div className="grid lg:grid-cols-12 gap-10 items-center mb-12">
          <div className="lg:col-span-7 space-y-3">
            <Kicker label="Scholarships 2026" />
            <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
              Four scholarships, three universities.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              From St Andrews to Camborne, WIM UK funds postgraduate places for women entering the mining and metals sector — covering tuition, research and living costs.
            </p>
          </div>
          <figure className="lg:col-span-5 overflow-hidden rounded-2xl border border-rule order-first lg:order-last">
            <img
              src="https://images.pexels.com/photos/5940709/pexels-photo-5940709.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Female postgraduate student studying on a laptop in a modern university library"
              loading="lazy"
              className="w-full h-[280px] lg:h-[360px] object-cover object-center"
            />
          </figure>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {SCHOLARSHIPS.map((s) => (
            <a
              key={s.uni}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-rule rounded-2xl p-6 bg-card hover:border-foreground/40 transition-colors block"
            >
              <p className="text-xs text-primary font-display uppercase tracking-wider">
                Apply by {s.deadline}
              </p>
              <h3 className="font-display font-semibold text-xl tracking-tight mt-2">{s.uni}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.course}</p>
              <p className="mt-4 text-sm text-primary">Find out more →</p>
            </a>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-12 gap-10 mb-10">
          <div className="lg:col-span-6 space-y-3">
            <Kicker label="Internships" />
            <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
              Paid summer placements.
            </h2>
          </div>
          <p className="lg:col-span-6 text-muted-foreground">
            6–8 week paid internships for women in BSc or Masters programmes (2nd or
            final year, or recent graduates).{" "}
            <Link to="/internships" className="text-primary underline underline-offset-4">
              See 2026 roles →
            </Link>
          </p>
        </div>
        <h3 className="font-display font-semibold text-xl tracking-tight mb-6">
          Internship blog archive
        </h3>
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
          {INTERNSHIPS.map((i) => (
            <div key={i.company} className="border-t border-rule pt-4">
              <h4 className="font-display font-semibold">{i.company}</h4>
              <ul className="mt-2 text-sm text-muted-foreground space-y-1">
                {i.entries.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <Kicker label="Student Chapters" />
            <h2 className="font-display font-semibold text-3xl tracking-tight">UK universities.</h2>
          </div>
          <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-3">
            {CHAPTERS.map((u) => (
              <li key={u} className="border border-rule rounded-lg px-5 py-4 font-display text-sm">
                {u}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10 text-sm">
          Get in touch with the student team —{" "}
          <a href="mailto:students@womeninmining.org.uk" className="text-primary underline underline-offset-4">
            students@womeninmining.org.uk
          </a>
        </p>
      </Section>

      <Section>
        <div className="grid md:grid-cols-2 gap-6">
          <Link to="/career-guides" className="border border-rule rounded-2xl p-8 bg-card hover:border-foreground/40">
            <div className="kicker text-primary mb-2">Career Guides →</div>
            <h3 className="font-display font-semibold text-2xl tracking-tight">CV, networking, presentations</h3>
            <p className="mt-3 text-sm text-muted-foreground">Practical guides for students entering the mining sector.</p>
          </Link>
          <Link to="/internships" className="border border-rule rounded-2xl p-8 bg-card hover:border-foreground/40">
            <div className="kicker text-primary mb-2">Internships 2026 →</div>
            <h3 className="font-display font-semibold text-2xl tracking-tight">Five roles, five companies</h3>
            <p className="mt-3 text-sm text-muted-foreground">BRM, Mkango, ITA, Copper Mark and World Gold Council.</p>
          </Link>
        </div>
      </Section>
    </PageShell>
  );
}
