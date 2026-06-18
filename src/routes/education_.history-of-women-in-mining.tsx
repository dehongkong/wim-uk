import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import { Kicker } from "@/components/site/Kicker";

const URL = "https://wim-uk.lovable.app/education/history-of-women-in-mining";

export const Route = createFileRoute("/education_/history-of-women-in-mining")({
  head: () => ({
    meta: [
      { title: "History of Women in Mining — Women in Mining UK" },
      {
        name: "description",
        content:
          "From pre-1842 coal pits to modern boardrooms — a long-form history of women in mining, from British pit brow lasses and Cornish bal maidens to today's geologists, engineers and executives.",
      },
      { property: "og:title", content: "History of Women in Mining" },
      {
        property: "og:description",
        content:
          "A history of women in mining: from pre-1842 coal pits and pit brow lasses to wartime labour, the lifting of underground bans, and the modern era of women in geology, engineering and leadership.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "History of Women in Mining",
          description:
            "A long-form history of women in the mining industry, from early underground labour in British coal pits through pit brow lasses, wartime labour, the lifting of underground bans, and the modern era of women in geology, engineering and leadership.",
          url: URL,
          author: { "@type": "Organization", name: "Women in Mining UK" },
          publisher: {
            "@type": "Organization",
            name: "Women in Mining UK",
            url: "https://wim-uk.lovable.app/",
          },
        }),
      },
    ],
  }),
  component: HistoryPage,
});

const SECTIONS = [
  {
    no: "01",
    title: "Early roles — women in the pits before 1842",
    body: [
      "Women and girls have worked in and around mines for as long as mines have existed in Britain. By the early 19th century, female labour was a structural feature of the coal industry across Lancashire, Yorkshire, Cumberland, Shropshire, the East and West Midlands, South Wales and Scotland. Many worked underground as 'hurriers', 'bearers' and 'drawers' — hauling loaded corves of coal along narrow seams by chain and belt, often on hands and knees in tunnels too low to stand in.",
      "Working alongside their husbands, fathers and brothers, women and children formed the bulk of the underground transport workforce in the cheapest pits. Hours were long, ventilation poor and accidents common. Pay was paid to the male head of household, not to the woman or child doing the work.",
      "The conditions only became national news in 1842, when the Children's Employment Commission published its report on mines. Its illustrated evidence — half-naked women working in flooded passages, children as young as five trapping ventilation doors in darkness — caused a public outcry and forced Parliament to act within weeks.",
    ],
  },
  {
    no: "02",
    title: "The 1842 Mines and Collieries Act",
    body: [
      "The Mines and Collieries Act 1842 banned all women and girls, and boys under ten, from working underground in Britain. It was the first piece of legislation in any country to limit the use of female labour in heavy industry on grounds of gender alone.",
      "The Act displaced thousands of women overnight. Many families lost a second income with no replacement; some women continued underground illegally for years, in clothes borrowed from their husbands. Others moved to surface work at the pithead, into textiles, into domestic service, or out of the coalfields altogether.",
      "The 1842 ban remained in force in the United Kingdom until 1989, when the Employment Act of that year repealed the residual underground restrictions in line with European equal-treatment law. For 147 years, British women had a legal ceiling on where in the industry they could work.",
    ],
  },
  {
    no: "03",
    title: "Pit brow lasses and the surface workforce",
    body: [
      "Above ground, women continued to work in coal long after 1842. In the Lancashire coalfield around Wigan, in South Wales and at scattered collieries in Cumberland and the Black Country, 'pit brow lasses' sorted coal from stone on the picking belts, loaded wagons, greased rails and handled pit ponies at the surface. They wore distinctive trousers, clogs and headscarves at a time when trousers on women were otherwise scandalous.",
      "Pit brow women were photographed extensively in the late 19th and early 20th centuries, often as objects of moral debate in Parliament: campaigns to ban surface labour for women were defeated several times between the 1880s and 1911, partly on the back of the women's own lobbying. The last pit brow workers retired in Lancashire in the 1960s.",
      "Beyond coal, Cornwall's tin and copper mines employed thousands of 'bal maidens' — women and girls dressing ore at the surface, breaking rock into hand-sized pieces with long-handled hammers known as bucking irons. The trade peaked in the mid-19th century and faded with the collapse of Cornish hard-rock mining at the end of it.",
    ],
  },
  {
    no: "04",
    title: "Wartime labour, 1914–1918 and 1939–1945",
    body: [
      "Both World Wars pulled women back into mining-adjacent work as male labour was drafted to the front. During the First World War, women returned to surface jobs at British collieries in significant numbers, and worked in coke ovens, brickworks and ore-processing plants. Many were dismissed at the Armistice as returning soldiers took their jobs back.",
      "The Second World War repeated the pattern at greater scale. Women in Britain, the United States, Canada and Australia took on roles in steelworks, smelters, metal fabrication, and the surface infrastructure of coal mines. In the US, women worked iron and copper mines in Michigan, Minnesota and Arizona; in Canada, they ran ore-dressing plants in northern Ontario.",
      "As after 1918, the post-1945 settlement pushed most of these women out of the industry. But the wars had demonstrated, on the public record, that women could do the work — a piece of evidence the next generation of campaigners would draw on.",
    ],
  },
  {
    no: "05",
    title: "Global parallels and the lifting of underground bans",
    body: [
      "Britain was not alone in legislating women out of underground work. The International Labour Organization's 1935 Convention concerning the Employment of Women on Underground Work in Mines of all Kinds (ILO C45) recommended a global ban, and most signatory states followed it. Across the 20th century, the rule held in most of Europe, the Commonwealth and parts of Asia.",
      "Repeal came piecemeal. The United States dropped its federal restrictions in 1973. Australia opened underground work to women through the 1970s and 1980s state by state. South Africa lifted its ban in 1996. The European Union pushed remaining member states to drop the rule in line with equal-treatment directives. Several signatories — including the United Kingdom in 2008 — formally denounced ILO C45.",
      "Today, women work underground at every level in most mining jurisdictions. A handful of countries still maintain partial restrictions, usually framed around health or pregnancy rather than blanket exclusion.",
    ],
  },
  {
    no: "06",
    title: "The modern era — geology, engineering, leadership",
    body: [
      "The post-1970s opening of underground work coincided with the entry of women into the technical professions that supply the industry: geology, mining engineering, metallurgy, extractive finance, environmental science and exploration. By the 2000s, women were a visible — if still small — minority in graduate intakes at the major mining schools, and were beginning to reach senior corporate and operational roles.",
      "Industry associations followed. Women in Mining UK was founded in London in 2006 to advocate for women across mining and metals, joining a wider network of more than thirty sister organisations worldwide. WIM UK's flagship 100 Global Inspirational Women in Mining (WIM100) publication, first released in 2013, has profiled hundreds of women across geology, engineering, processing, capital markets, law, government and the boardroom.",
      "The sector is not done. Women remain under-represented in operational mining roles and in mining boardrooms, and pay and progression gaps persist. But the legal ceiling is gone, the talent pipeline is real, and the historical record — once the property of the few — is now being written by the many.",
    ],
  },
];

const FURTHER = [
  { label: "WIM100 — 100 Global Inspirational Women in Mining", to: "/wim100" as const },
  { label: "About WIM UK — five pillars and history since 2006", to: "/about" as const },
  { label: "Career Guides for students and graduates", to: "/career-guides" as const },
];

const EXTERNAL = [
  {
    label: "UK Parliament — The 1842 Mines Act (parliamentary archives)",
    href: "https://www.parliament.uk/about/living-heritage/transformingsociety/livinglearning/19thcentury/overview/coalmines/",
  },
  {
    label: "Coal Mining History Resource Centre",
    href: "https://www.cmhrc.co.uk/",
  },
  {
    label: "US Mine Safety and Health Administration (MSHA) — historical records",
    href: "https://www.msha.gov/",
  },
];

function HistoryPage() {
  return (
    <PageShell
      kicker="Education / History"
      title="A history of"
      accent="women in mining."
      intro="From pre-1842 British coal pits and Cornish bal maidens to wartime labour, the lifting of underground bans, and the modern era of women in geology, engineering and leadership."
    >
      <Section>
        <div className="grid lg:grid-cols-12 gap-10 items-center mb-12">
          <figure className="lg:col-span-5 overflow-hidden rounded-2xl border border-rule">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/6/6b/Thomas_Henry_Thomas_%281839-1915%29_-_Sackcloth_and_Ashes%2C_Tip_Girls_Leaving_Work_-_CCM.2977.005_-_Cyfarthfa_Castle_Museum_%5E_Art_Gallery.jpg"
              alt="'Sackcloth and Ashes: Tip Girls Leaving Work' by Thomas Henry Thomas — a Welsh tip girl carrying a basket of coal down a colliery spoil heap at dusk"
              loading="lazy"
              className="w-full h-[280px] lg:h-[420px] object-cover object-center"
            />
          </figure>
          <div className="lg:col-span-7 space-y-3">
            <Kicker label="Long read · ~12 min" />
            <h2 className="font-display font-semibold text-2xl lg:text-3xl tracking-tight">
              Two centuries of women at the rock face.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Women have worked in and around mines for as long as mines have existed.
              This is a short history of how they got pushed out, kept working anyway,
              and came back.
            </p>
          </div>
        </div>
        <div className="space-y-12">
          {SECTIONS.map((s) => (
            <article key={s.no} className="grid lg:grid-cols-12 gap-8 border-t border-rule pt-10">
              <div className="lg:col-span-1 font-display text-primary text-sm">{s.no}</div>
              <div className="lg:col-span-11 space-y-4">
                <h2 className="font-display font-semibold text-2xl lg:text-3xl tracking-tight">
                  {s.title}
                </h2>
                {s.body.map((p, i) => (
                  <p key={i} className="text-muted-foreground leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <Kicker label="Further reading" />
            <h2 className="font-display font-semibold text-2xl tracking-tight">
              Keep going.
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-6 text-muted-foreground leading-relaxed">
            <div>
              <p className="font-display text-sm uppercase tracking-wider text-foreground mb-3">
                On this site
              </p>
              <ul className="space-y-2">
                {FURTHER.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-primary underline underline-offset-4">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-display text-sm uppercase tracking-wider text-foreground mb-3">
                External archives
              </p>
              <ul className="space-y-2">
                {EXTERNAL.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary underline underline-offset-4"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
