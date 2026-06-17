import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { TopBar } from "@/components/site/TopBar";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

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
      { name: "description", content: "Twelve career families in mining — from geology and engineering to leadership. Real roles, real numbers, real opportunities." },
      { property: "og:title", content: "Career Opportunities — Women in Mining UK" },
      { property: "og:description", content: "Twelve mining career families, with the facts and the entry points." },
    ],
  }),
  component: Page,
});

type Category = {
  slug: string;
  title: string;
  short: string;
  image: string;
  roles: string[];
  facts: { v: string; l: string; src: string }[];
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
    entry: "Geology or earth-sciences degree · summer mapping placements via WIM UK partners.",
  },
  {
    slug: "engineering",
    title: "Engineering",
    short: "Design how minerals are recovered safely and cleanly.",
    image: engineeringImg,
    roles: ["Mining Engineer", "Mechanical Engineer", "Mineral Process Engineer", "Geotechnical Engineer"],
    facts: [
      { v: "26%", l: "of Anglo American's workforce are women — engineering is the fastest-growing share", src: "Anglo American Sustainability Report" },
      { v: "12–24%", l: "women across Teck Resources' workforce — upward trend 2011–2025", src: "Teck Resources ESG disclosures" },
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
      { v: "100s", l: "team members reporting to production leads in their late twenties", src: "WIM UK member interviews, 2024" },
      { v: "33%", l: "women on Glencore's Cerrejón executive committee", src: "Glencore · Cerrejón" },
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
      { v: "90%", l: "of women in mining report no sexual harassment — vs 45% in finance", src: "EY · Women in Mining" },
      { v: "2×", l: "copper refining capacity needed by 2035 to meet grid demand", src: "Wood Mackenzie, 2024" },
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
      { v: "Zero-harm", l: "is now the published target of every major mining partner", src: "ICMM member commitments" },
      { v: "6", l: "Glencore women recognised in the WIM100 Global Inspirational Women edition", src: "WIM100 · Glencore" },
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
      { v: "34%", l: "of Anglo American management roles held by women — ESG is leading the change", src: "Anglo American Sustainability Report" },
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
      { v: "+30%", l: "productivity uplift on autonomous-truck fleets vs manned", src: "McKinsey · Mining Automation, 2024" },
      { v: "62%", l: "of Gen Z reject a brand whose digital experience feels outdated", src: "mso.net" },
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
      { v: "5–10 yr", l: "typical build of a new Tier-1 mine — your project, end to end", src: "S&P Global, 2024" },
      { v: "£multi-bn", l: "capital budgets routinely managed by women under 35 on these projects", src: "WIM UK member interviews" },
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
      { v: "70%", l: "of global cobalt passes through fewer than five logistics corridors", src: "USGS, 2024" },
      { v: "Global", l: "roles based out of London, Singapore, Geneva, Perth", src: "WIM UK careers network" },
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
      { v: "$700bn", l: "global mining industry market cap as of 2024", src: "S&P Global Market Intelligence" },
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
      { v: "34%", l: "of Anglo American management positions held by women", src: "Anglo American Sustainability Report" },
      { v: "Hybrid", l: "London, Toronto, Melbourne head offices — corporate roles are office-based", src: "Partner careers pages" },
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
      { v: "100", l: "women profiled in the WIM100 Global Inspirational Women in Mining edition", src: "WIM100" },
      { v: "8 sec", l: "Gen Z attention span — leadership now means clear, fast, honest communication", src: "UCAS.com" },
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
        intro="Pick a field. See the roles, the real numbers, and the entry route. Every figure below is sourced from a WIM UK partner or a named industry report — no fluff."
      />

      <section className="px-6 border-t border-rule">
        <div className="mx-auto max-w-[1280px] py-16 lg:py-20">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-rule border border-rule">
            {CATEGORIES.map((c, i) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => setOpen(c)}
                className="group bg-background text-left flex flex-col focus:outline-none focus:ring-2 focus:ring-foreground/20"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={c.image}
                    alt={c.title}
                    width={768}
                    height={576}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 lg:p-6 flex flex-col gap-2 flex-1">
                  <div className="kicker text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="font-display text-lg lg:text-xl font-semibold tracking-tight">
                    {c.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-snug flex-1">
                    {c.short}
                  </p>
                  <div className="kicker mt-2 underline underline-offset-4 decoration-1">
                    Explore →
                  </div>
                </div>
              </button>
            ))}
          </div>

          <p className="mt-10 text-sm text-muted-foreground max-w-2xl">
            Click any tile to see typical roles, real industry numbers and how
            to get in. Sources are cited beside every figure.
          </p>
        </div>
      </section>

      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-w-2xl p-0 overflow-hidden gap-0">
          {open && (
            <>
              <div className="relative aspect-[16/9] bg-secondary">
                <img
                  src={open.image}
                  alt={open.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 lg:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
                <div>
                  <div className="kicker text-muted-foreground mb-2">Career family</div>
                  <DialogTitle className="font-display text-3xl font-semibold tracking-tight">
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
                        className="border border-rule px-3 py-1.5 text-sm"
                      >
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="kicker text-muted-foreground mb-3">The facts</div>
                  <div className="grid sm:grid-cols-2 gap-px bg-rule border border-rule">
                    {open.facts.map((f) => (
                      <div key={f.v} className="bg-background p-5 flex flex-col">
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
