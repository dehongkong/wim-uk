import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import { Kicker } from "@/components/site/Kicker";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "The Team — Women in Mining UK" },
      { name: "description", content: "Meet the WIM UK Board of Directors, Executive Committee and the volunteer committees driving our advocacy, partnerships, education and global outreach." },
      { property: "og:title", content: "The Team — Women in Mining UK" },
      { property: "og:description", content: "Board of Directors, Executive Committee and volunteers behind WIM UK." },
      { property: "og:url", content: "https://wim-uk.lovable.app/team" },
    ],
    links: [{ rel: "canonical", href: "https://wim-uk.lovable.app/team" }],
  }),
  component: TeamPage,
});

const WIM_UPLOADS = "https://www.womeninmining.org.uk/wp-content/uploads";

const BOARD = [
  { name: "Gina Jardine", role: "Chair of the Board, NED", bio: "Ex-Rio Tinto and Kinross; NED at Forterra Plc.", img: `${WIM_UPLOADS}/2024/07/GinaJardine_headshot-350x350.png` },
  { name: "Lucy Crane", role: "Managing Director", bio: "Geologist and sustainability consultant; former ESG Manager at Cornish Lithium.", img: `${WIM_UPLOADS}/2025/07/Lucy-Crane-2-350x350.png` },
  { name: "Liv Carroll", role: "Non-Executive Director", bio: "Managing Director, Accenture — EMEA Mining Lead; two-time WIM100.", img: `${WIM_UPLOADS}/2025/07/Liv-Carroll-350x350.png` },
  { name: "Rachel Speight", role: "Non-Executive Director", bio: "Partner, Mayer Brown; WIM100 recipient.", img: `${WIM_UPLOADS}/2022/10/rspeight-cropped.png` },
  { name: "Dr. Sarah Gordon", role: "Non-Executive Director", bio: "CEO & co-founder, Satarla; WIM100 recipient.", img: `${WIM_UPLOADS}/2022/10/Sarah-Gordon-cropped.png` },
  { name: "Pierre Georget", role: "Non-Executive Director", bio: "20+ years in mining and metals finance advisory.", img: `${WIM_UPLOADS}/2024/07/PierreGeorget_headshot-350x350.png` },
  { name: "Carly Leonida", role: "Non-Executive Director", bio: "Appointed October 2025; freelance technical writer and editor.", img: `${WIM_UPLOADS}/2025/10/Carly-Leonarda-1-350x350.png` },
];

const EXEC = [
  { name: "Jo Birch", role: "Deputy MD, Co-Head of Partnerships", img: `${WIM_UPLOADS}/2020/11/JoBirch2018-140x140.png` },
  { name: "Grace Howe", role: "Co-Head of Partnerships", img: `${WIM_UPLOADS}/2020/11/Grace-Howe-140x140.png` },
  { name: "Emma LeSter", role: "Treasurer", img: `${WIM_UPLOADS}/2025/06/Emme-Lester-150x150.png` },
  { name: "Augenija Di Bucci", role: "Head of Global Outreach", img: `${WIM_UPLOADS}/2020/11/Augenijia-di-Bucci-Headshot-140x140.png` },
  { name: "Fiona Hutmacher", role: "Global Outreach Deputy (Kumi Consulting)", img: `${WIM_UPLOADS}/2025/03/Fiona-Hutmacher-1-350x350.png` },
  { name: "Aymone Schendel", role: "Head of Events & Conference Partnerships", img: `${WIM_UPLOADS}/2020/07/Aymone-Schendel-edited-140x140.png` },
  { name: "Emily Allhusen (née Hall)", role: "Co-Head of Communications", img: `${WIM_UPLOADS}/2020/11/Emily-Hall-140x140.png` },
  { name: "Kristina Gaysina", role: "Co-Head of Communications", img: `${WIM_UPLOADS}/2024/05/Kristina-Gaysina.png` },
  { name: "Dr Olivia Hogg", role: "Co-Head of Education & Development", img: `${WIM_UPLOADS}/2021/02/Olivia-Hogg-edited-140x140.png` },
  { name: "Alice O'Neill", role: "Co-Head of Education & Development", img: `${WIM_UPLOADS}/2023/10/Alice-ONeill.png` },
  { name: "Allison George", role: "Head of Policy and Research", img: `${WIM_UPLOADS}/2024/07/Allison-George.png` },
];

const COMMITTEES = [
  "Partnership",
  "Education & Development",
  "Global Outreach",
  "Events",
  "Communications",
  "Policy & Research",
];

function TeamPage() {
  return (
    <PageShell
      kicker="The Team / Volunteers"
      title="The people behind"
      accent="Women in Mining UK."
      intro="WIM UK is run entirely by volunteers. Our Board of Directors and Executive Committee work alongside specialist committees drawn from across the industry."
    >
      <Section>
        <div className="grid lg:grid-cols-12 gap-10 items-center mb-12">
          <figure className="lg:col-span-5 overflow-hidden rounded-2xl border border-rule">
            <img
              src="https://www.womeninmining.org.uk/wp-content/uploads/2024/12/241128-WIM100-group-shot-1024x681.jpg"
              alt="WIM UK board, committee and members at the WIM100 6th edition launch, November 2024"
              loading="lazy"
              className="w-full h-[280px] lg:h-[360px] object-cover object-center"
            />
            <figcaption className="px-4 py-2 text-[11px] text-muted-foreground border-t border-rule">
              WIM100 6th edition launch · November 2024
            </figcaption>
          </figure>
          <div className="lg:col-span-7 space-y-3">
            <Kicker label="The volunteers" />
            <h2 className="font-display font-semibold text-2xl lg:text-3xl tracking-tight">
              Built by the network it serves.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Every committee, scholarship and event is shaped by women who give their time on top of full industry careers.
            </p>
          </div>
        </div>
        <blockquote className="max-w-3xl text-2xl lg:text-3xl font-display italic leading-snug">
          "Our success has and will always be predicated on the dedicated volunteers who
          give their time, expertise and passion to WIM UK."
          <footer className="mt-4 not-italic text-sm text-muted-foreground font-sans">
            — Lucy Crane, Managing Director
          </footer>
        </blockquote>
      </Section>

      <Section>
        <div className="space-y-3 mb-10">
          <Kicker label="Board of Directors" />
          <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
            Board of Directors.
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BOARD.map((p) => (
            <div key={p.name} className="border border-rule rounded-2xl p-6 bg-card">
              <img
                src={p.img}
                alt={`Portrait of ${p.name}`}
                loading="lazy"
                className="w-24 h-24 rounded-full object-cover border border-rule mb-4"
              />
              <h3 className="font-display font-semibold text-xl tracking-tight">{p.name}</h3>
              <p className="text-primary text-sm mt-1">{p.role}</p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.bio}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="space-y-3 mb-10">
          <Kicker label="Executive Committee" />
          <h2 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
            Executive Committee.
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
          {EXEC.map((p) => (
            <div key={p.name} className="border-t border-rule pt-4 flex items-center gap-4">
              <img
                src={p.img}
                alt={`Portrait of ${p.name}`}
                loading="lazy"
                className="w-14 h-14 rounded-full object-cover border border-rule flex-shrink-0"
              />
              <div>
                <h3 className="font-display font-semibold text-base">{p.name}</h3>
                <p className="text-sm text-muted-foreground">{p.role}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <Kicker label="Volunteer committees" />
            <h2 className="font-display font-semibold text-3xl tracking-tight">Six committees.</h2>
          </div>
          <div className="lg:col-span-8 space-y-6">
            <ul className="grid sm:grid-cols-2 gap-3">
              {COMMITTEES.map((c) => (
                <li key={c} className="border border-rule rounded-lg px-5 py-4 font-display">
                  {c}
                </li>
              ))}
            </ul>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Members are drawn from Anglo American, ArcelorMittal, McKinsey, Herbert Smith
              Freehills, Baringa, Critical Minerals Association, Levin Sources, Mayer Brown,
              Teck Resources, BHP, Imperial College, University of Derby, Micromine,
              Wardell Armstrong, Addison Mining Services and more.
            </p>
            <p className="text-sm">
              Volunteer with us —{" "}
              <a href="mailto:info@womeninmining.org.uk" className="text-primary underline underline-offset-4">
                info@womeninmining.org.uk
              </a>
            </p>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
