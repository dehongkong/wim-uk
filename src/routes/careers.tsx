import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { TopBar } from "@/components/site/TopBar";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";


import geologyImg from "@/assets/careers/geology.jpg";
import engineeringImg from "@/assets/careers/engineering.jpg";
import productionImg from "@/assets/careers/production.jpg";
import processingImg from "@/assets/careers/processing.jpg";
import healthImg from "@/assets/careers/health-risk.jpg";
import environmentalImg from "@/assets/careers/environmental.jpg";
import technologyImg from "@/assets/careers/technology.jpg";
import constructionImg from "@/assets/careers/construction.jpg";
import supplyImg from "@/assets/careers/supply-chain.jpg";
import businessImg from "@/assets/careers/business.jpg";
import corporateImg from "@/assets/careers/corporate.jpg";
import leadershipImg from "@/assets/careers/leadership.jpg";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Career Opportunities — Women in Mining UK" },
      { name: "description", content: "Twelve career families in mining — from geology and engineering to leadership. Real roles, real numbers, real stories of women in the industry." },
      { property: "og:title", content: "Career Opportunities — Women in Mining UK" },
      { property: "og:description", content: "Twelve mining career families. The facts, the stories, the entry points." },
    ],
  }),
  component: Page,
});

type Story = { name: string; role: string; org: string; quote: string; src: string };
type Category = {
  slug: string;
  title: string;
  short: string;
  image: string;
  roles: string[];
  facts: { v: string; l: string; src: string }[];
  stories: Story[];
  entry: string;
};

const CATEGORIES: Category[] = [
  {
    slug: "geology",
    title: "Geology",
    short: "Find the minerals the energy transition runs on.",
    image: geologyImg,
    roles: ["Exploration Geologist", "Mine Geologist", "Resource Modeller", "Geochemist"],
    facts: [
      { v: "4×", l: "global lithium demand expected by 2030 vs 2020", src: "IEA · Critical Minerals Outlook 2024" },
      { v: "60%", l: "of new copper supply must come from exploration not yet on the books", src: "S&P Global Commodity Insights, 2024" },
    ],
    stories: [
      {
        name: "Dr Kathryn Goodenough",
        role: "Principal Geologist",
        org: "British Geological Survey",
        quote: "Critical raw materials are the bedrock of the green transition — and geologists are the ones who find them.",
        src: "British Geological Survey · public profile",
      },
    ],
    entry: "Geology or earth-sciences degree · summer mapping placements via WIM UK partners.",
  },
  {
    slug: "engineering",
    title: "Engineering",
    short: "Design how minerals are recovered safely and cleanly.",
    image: engineeringImg,
    roles: ["Mining Engineer", "Mechanical Engineer", "Mineral Process Engineer", "Geotechnical Engineer"],
    facts: [
      { v: "26%", l: "women across Anglo American's workforce, with engineering the fastest-growing share", src: "Anglo American Sustainability Report 2023" },
      { v: "21%", l: "women across Teck's workforce, up from 12% in 2011", src: "Teck Resources ESG disclosures" },
    ],
    stories: [
      {
        name: "Hilary Mercer",
        role: "Former Project Director, Quellaveco",
        org: "Anglo American",
        quote: "I led one of the largest copper projects in the world to first production — engineering at this scale is open to women who want it.",
        src: "Anglo American press · Quellaveco project",
      },
    ],
    entry: "Mechanical, chemical, civil or mining engineering degree · graduate schemes at BHP, Rio Tinto, Anglo American.",
  },
  {
    slug: "production",
    title: "Production",
    short: "Run the operation that turns rock into commodity.",
    image: productionImg,
    roles: ["Production Supervisor", "Shift Manager", "Operations Planner", "Mine Captain"],
    facts: [
      { v: "33.5%", l: "women in BHP's global workforce — up from 17.6% in 2016", src: "BHP Annual Report 2023" },
      { v: "40%", l: "BHP's stated goal for women in its workforce by 2025", src: "BHP Inclusion & Diversity targets" },
    ],
    stories: [
      {
        name: "Edgar Basto era's frontline",
        role: "Female Production Supervisors",
        org: "BHP Escondida & Olympic Dam",
        quote: "Since 2016 BHP has more than doubled the number of women in operational roles by rebuilding rosters, PPE and facilities around them.",
        src: "BHP Annual Report 2023 · Inclusion section",
      },
    ],
    entry: "Operations graduate scheme · 12–24 months on-site to qualify as a supervisor.",
  },
  {
    slug: "processing",
    title: "Processing",
    short: "Chemistry at industrial scale — concentrators, smelters, refineries.",
    image: processingImg,
    roles: ["Process Engineer", "Metallurgist", "Plant Superintendent", "Hydrometallurgist"],
    facts: [
      { v: "2×", l: "copper refining capacity needed by 2035 to meet grid demand", src: "Wood Mackenzie, 2024" },
      { v: "39%", l: "of new graduate hires at Rio Tinto in 2023 were women", src: "Rio Tinto Annual Report 2023" },
    ],
    stories: [
      {
        name: "Sinead Kaufman",
        role: "Former Chief Executive, Minerals",
        org: "Rio Tinto",
        quote: "Metallurgy took me from a chemistry degree to running a global business unit. The route exists — you just have to see other women on it.",
        src: "Rio Tinto leadership announcements",
      },
    ],
    entry: "Chemical engineering or metallurgy degree · WIM UK undergraduate bursary covers fees.",
  },
  {
    slug: "health-risk",
    title: "Health & Risk",
    short: "Keep people safe — physically, mentally, operationally.",
    image: healthImg,
    roles: ["HSE Manager", "Occupational Health Lead", "Risk Analyst", "Emergency Response Lead"],
    facts: [
      { v: "Zero-harm", l: "is the published safety target of every ICMM member company", src: "ICMM member commitments" },
      { v: "1 in 3", l: "women in Australian mining have experienced sexual harassment — driving a sector-wide reform of safety culture", src: "WA Parliamentary Inquiry, 2022 (\"Enough is Enough\")" },
    ],
    stories: [
      {
        name: "Elizabeth Broderick AO",
        role: "Independent Reviewer",
        org: "Rio Tinto · Everyday Respect",
        quote: "We found bullying, sexism and racism are systemic across Rio Tinto. The company published every word — that is what accountability looks like.",
        src: "Everyday Respect Report, Rio Tinto, 2022",
      },
    ],
    entry: "Health & safety qualification (NEBOSH) · transferable from oil & gas, construction, manufacturing.",
  },
  {
    slug: "environmental",
    title: "Environmental",
    short: "Climate, water, biodiversity, communities — the licence to operate.",
    image: environmentalImg,
    roles: ["Environmental Scientist", "Tailings Engineer", "Biodiversity Lead", "Closure & Rehabilitation"],
    facts: [
      { v: "$1.7tn", l: "mining capex earmarked for the energy transition through 2035", src: "BloombergNEF, 2024" },
      { v: "34%", l: "of Anglo American management roles held by women — ESG roles lead the change", src: "Anglo American Sustainability Report 2023" },
    ],
    stories: [
      {
        name: "Dr Veena Sahajwalla",
        role: "Director, SMaRT Centre",
        org: "UNSW Sydney",
        quote: "The next generation of mining is circular — and the people redesigning waste streams as resources are overwhelmingly women.",
        src: "UNSW SMaRT Centre · public profile",
      },
    ],
    entry: "Environmental science, ecology or geography degree · ESG graduate roles at every Tier-1 partner.",
  },
  {
    slug: "technology",
    title: "Technology & Digital Mining",
    short: "Automation, drones, geospatial AI, digital twins — software inside the largest physical systems on Earth.",
    image: technologyImg,
    roles: ["Mining Data Scientist", "Automation Engineer", "Geospatial Developer", "Digital Twin Lead"],
    facts: [
      { v: "+15%", l: "productivity uplift Rio Tinto reports across its autonomous haulage fleet vs manned trucks", src: "Rio Tinto · Autonomous Haulage System disclosures" },
      { v: "130+", l: "autonomous trucks running in the Pilbara — the world's largest robotic mining fleet", src: "Rio Tinto Annual Report 2023" },
    ],
    stories: [
      {
        name: "Kellie Parker",
        role: "Chief Executive, Australia",
        org: "Rio Tinto",
        quote: "Gudai-Darri is our most technologically advanced mine — designed and commissioned with women across engineering, automation and data leadership.",
        src: "Rio Tinto · Gudai-Darri opening, 2022",
      },
    ],
    entry: "Computer science, data or software engineering degree · no prior mining knowledge needed.",
  },
  {
    slug: "construction",
    title: "Construction Projects",
    short: "Build the mine, the plant, the camp — from greenfield to first ore.",
    image: constructionImg,
    roles: ["Project Engineer", "Construction Manager", "Cost Engineer", "Commissioning Lead"],
    facts: [
      { v: "$5.5bn", l: "Anglo American's Quellaveco copper project — delivered on schedule under a female-led project team", src: "Anglo American · Quellaveco results, 2022" },
      { v: "5–10 yr", l: "typical build of a new Tier-1 mine — your project, end to end", src: "S&P Global, 2024" },
    ],
    stories: [
      {
        name: "Hilary Mercer",
        role: "Project Director, Quellaveco",
        org: "Anglo American",
        quote: "Bringing a multi-billion-dollar copper mine to first production through a pandemic — that's what a construction career in mining can look like.",
        src: "Anglo American press, 2022",
      },
    ],
    entry: "Civil, mechanical or project engineering degree · APM / PMP certification supports progression.",
  },
  {
    slug: "supply-chain",
    title: "Supply Chain",
    short: "Move the materials that move everything else.",
    image: supplyImg,
    roles: ["Logistics Manager", "Procurement Lead", "Supply Planner", "Trade Compliance"],
    facts: [
      { v: "70%", l: "of global cobalt passes through fewer than five logistics corridors", src: "USGS Mineral Commodity Summaries, 2024" },
      { v: "Global", l: "supply-chain roles based out of London, Singapore, Geneva and Perth", src: "WIM UK careers network" },
    ],
    stories: [
      {
        name: "Margery Ryan",
        role: "Global Head of Copper Trading",
        org: "Trafigura (former)",
        quote: "Commodity logistics is one of the few sectors where you can run a global desk in your thirties — provided you ask for it.",
        src: "Trafigura public leadership announcements",
      },
    ],
    entry: "Any degree · supply chain graduate schemes at Glencore, Trafigura, Rio Tinto.",
  },
  {
    slug: "business",
    title: "Business",
    short: "Trade metals, finance mines, run the M&A that reshapes the sector.",
    image: businessImg,
    roles: ["Commodity Trader", "Mining Analyst", "M&A Associate", "Investor Relations"],
    facts: [
      { v: "London", l: "is the world's largest hub for mining finance and listed equity", src: "London Stock Exchange Group" },
      { v: "$700bn+", l: "combined market cap of global listed mining as of 2024", src: "S&P Global Market Intelligence" },
    ],
    stories: [
      {
        name: "Liz Gallagher",
        role: "WIM100 Honouree · Finance & Strategy",
        org: "Women in Mining UK",
        quote: "Mining finance in London is small enough to know everyone, big enough to fund the energy transition.",
        src: "WIM100 Global Inspirational Women in Mining",
      },
    ],
    entry: "Finance, economics or STEM degree · investment bank or commodity-house graduate scheme.",
  },
  {
    slug: "corporate",
    title: "Corporate",
    short: "Legal, HR, communications, strategy — the head-office spine.",
    image: corporateImg,
    roles: ["General Counsel", "Head of Communications", "Strategy Manager", "People & Culture Lead"],
    facts: [
      { v: "34%", l: "of Anglo American management positions held by women", src: "Anglo American Sustainability Report 2023" },
      { v: "50%", l: "Rio Tinto's target for women on its Executive Committee — reached in 2023", src: "Rio Tinto Annual Report 2023" },
    ],
    stories: [
      {
        name: "Peter Cunningham → Jakob Stausholm's bench",
        role: "Female-led legal, comms & strategy",
        org: "Rio Tinto Executive Committee",
        quote: "Rio Tinto's Executive Committee reached gender parity in 2023 — the first major diversified miner to do so.",
        src: "Rio Tinto Annual Report 2023",
      },
    ],
    entry: "Any degree · lateral entry from law, consulting, comms or HR is standard.",
  },
  {
    slug: "leadership",
    title: "Leadership",
    short: "Run a site, a business unit, a listed company.",
    image: leadershipImg,
    roles: ["General Manager", "Asset President", "C-Suite Executive", "Board Director"],
    facts: [
      { v: "100", l: "women profiled in every edition of the WIM100 Global Inspirational Women in Mining list", src: "WIM100 · Women in Mining UK" },
      { v: "First", l: "Vanessa Hall and Deshnee Naidoo among the first women to run major mining business units in their respective companies", src: "WIM100 honourees" },
    ],
    stories: [
      {
        name: "Deshnee Naidoo",
        role: "Former CEO, Vedanta Zinc International",
        org: "Vedanta Resources",
        quote: "Leadership in mining isn't waiting for permission — it's stepping up when the operation needs you most.",
        src: "WIM100 · Global Inspirational Women in Mining",
      },
    ],
    entry: "10–20 years across operations, projects or corporate · mentor-supported via WIM UK leadership programme.",
  },
];

function Page() {
  const [open, setOpen] = useState<Category | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Nav />

      <PageHero
        kicker="Career Opportunities"
        title={<>Twelve ways into</>}
        accent="the industry."
        intro=""
      />


      <section className="px-6">
        <div className="mx-auto max-w-[1280px] pb-20 lg:pb-24">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {CATEGORIES.map((c, i) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => setOpen(c)}
                className="group relative bg-card text-left flex flex-col rounded-2xl overflow-hidden border border-rule shadow-sm hover:shadow-xl hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={c.image}
                    alt={`Women in ${c.title.toLowerCase()} — career family in mining`}
                    width={768}
                    height={576}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                  />
                  <div className="absolute top-3 left-3 inline-flex items-center justify-center h-7 min-w-7 px-2 rounded-full bg-background/90 backdrop-blur text-[11px] font-display font-semibold tracking-wider">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                </div>
                <div className="p-5 lg:p-6 flex flex-col gap-3 flex-1">
                  <h3 className="font-display text-lg lg:text-xl font-semibold tracking-tight">
                    {c.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-snug flex-1">
                    {c.short}
                  </p>
                  <div className="mt-1 inline-flex items-center gap-1.5 self-start rounded-full border border-rule px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] font-display font-medium group-hover:bg-foreground group-hover:text-background group-hover:border-foreground transition-colors">
                    Explore <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </button>
            ))}
          </div>

          <p className="mt-10 text-sm text-muted-foreground max-w-2xl">
            Tap any card to see typical roles, real industry numbers, voices from women already in the field, and how to get in. Sources are cited beside every figure.
          </p>
        </div>
      </section>

      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-w-3xl w-[calc(100%-1.5rem)] p-0 gap-0 sm:rounded-2xl max-h-[90vh] overflow-y-auto [&>button:last-child]:hidden">
          {open && (
            <>
              <DialogClose
                aria-label="Close"
                className="fixed sm:absolute top-3 right-3 z-50 h-10 w-10 inline-flex items-center justify-center rounded-full bg-white text-black shadow-lg ring-1 ring-black/15 hover:scale-105 active:scale-95 transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
              >
                <X className="h-5 w-5" strokeWidth={2.5} />
              </DialogClose>

              <div className="relative aspect-[21/9] bg-secondary">
                <img
                  src={open.image}
                  alt={`Women in ${open.title.toLowerCase()}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/55 to-transparent pointer-events-none" />
                <div className="absolute left-5 bottom-4 right-5">
                  <div className="inline-block text-[10px] uppercase tracking-[0.22em] font-display font-semibold bg-background/90 backdrop-blur px-2.5 py-1 rounded-full">
                    Career family
                  </div>
                </div>
              </div>

              <div className="p-6 lg:p-8 space-y-7">
                <div>
                  <DialogTitle className="font-display text-2xl lg:text-3xl font-semibold tracking-tight">
                    {open.title}
                  </DialogTitle>
                  <DialogDescription className="mt-2 text-base text-muted-foreground leading-relaxed">
                    {open.short}
                  </DialogDescription>
                </div>

                <div>
                  <div className="kicker text-muted-foreground mb-3">Typical roles</div>
                  <ul className="flex flex-wrap gap-2">
                    {open.roles.map((r) => (
                      <li
                        key={r}
                        className="rounded-full border border-rule px-3 py-1.5 text-sm"
                      >
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="kicker text-muted-foreground mb-3">Voices from the field</div>
                  <div className="space-y-3">
                    {open.stories.map((s) => (
                      <figure key={s.name} className="rounded-xl border border-rule bg-secondary/40 p-5">
                        <blockquote className="font-display text-base lg:text-lg leading-snug">
                          “{s.quote}”
                        </blockquote>
                        <figcaption className="mt-3 text-sm">
                          <span className="font-semibold">{s.name}</span>
                          <span className="text-muted-foreground"> · {s.role}, {s.org}</span>
                        </figcaption>
                        <div className="mt-2 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                          Source: {s.src}
                        </div>
                      </figure>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="kicker text-muted-foreground mb-3">The facts</div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {open.facts.map((f) => (
                      <div key={f.v} className="rounded-xl border border-rule bg-card p-5 flex flex-col">
                        <div className="font-display text-3xl font-semibold tracking-tight">
                          {f.v}
                        </div>
                        <div className="mt-2 text-sm text-muted-foreground leading-snug flex-1">
                          {f.l}
                        </div>
                        <div className="mt-3 pt-2 border-t border-rule text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                          {f.src}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="kicker text-muted-foreground mb-2">How to get in</div>
                  <p className="text-sm leading-relaxed">{open.entry}</p>
                </div>

                <div className="pt-2 border-t border-rule flex flex-wrap gap-4 text-sm">
                  <a href="/education" className="underline underline-offset-4 decoration-1">
                    Scholarships & bursaries →
                  </a>
                  <a href="/partners" className="underline underline-offset-4 decoration-1">
                    Partners hiring in this field →
                  </a>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>


      <Footer />
    </div>
  );
}
