import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero-women-mining.jpg";
import oreImg from "@/assets/feature-ore.jpg";
import leaderImg from "@/assets/feature-leader.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "About — Women in Mining UK" },
      {
        name: "description",
        content:
          "Founded in 2006, Women in Mining UK advocates for women across the mining and metals sector — advancing leadership, research, and an inclusive community.",
      },
      { property: "og:title", content: "About — Women in Mining UK" },
      {
        property: "og:description",
        content: "An inclusive community amplifying women's voices across mining and metals.",
      },
    ],
  }),
  component: AboutPage,
});

const NAV = [
  "About WIM UK",
  "Partners",
  "WIM100",
  "Global Outreach",
  "Events",
  "Education",
  "Careers",
  "Media",
];

const PILLARS = [
  {
    no: "01",
    word: "Advocate",
    body:
      "We speak for women in the mining sector, informing industry participants and decision-makers of the challenges and opportunities women find in pursuing careers in mining companies and mining-related businesses.",
  },
  {
    no: "02",
    word: "Lead",
    body:
      "Through partnerships with leading mining companies, WIM UK provides thought leadership, analysis and research on the business case for diversity, inclusion and the economic advancement of women across the sector.",
  },
  {
    no: "03",
    word: "Connect",
    body:
      "Our strong network is used to progress professional goals and career aspirations. Membership is complimentary — open to both women and men working in or alongside the industry.",
  },
  {
    no: "04",
    word: "Promote",
    body:
      "Through our work with universities and other organisations, WIM UK raises awareness of mining as a career choice for women and supports the next generation of industry talent.",
  },
  {
    no: "05",
    word: "Celebrate",
    body:
      "We share female success stories with the 100 Global Inspirational Women in Mining publications and through our channels, making achievement visible across the industry.",
  },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Nav />
      <Hero />
      <Mission />
      <Pillars />
      <Founded />
      <Footer />
    </div>
  );
}

function TopBar() {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1400px] px-6 py-2 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase font-display">
        <span>Founded 2006 · London</span>
        <div className="hidden sm:flex items-center gap-5">
          <a href="#" className="hover:opacity-70">Twitter</a>
          <a href="#" className="hover:opacity-70">LinkedIn</a>
          <a href="#" className="hover:opacity-70">Instagram</a>
        </div>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <header className="rule-bottom sticky top-0 z-40 bg-background/90 backdrop-blur">
      <div className="mx-auto max-w-[1400px] px-6 py-5 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3" aria-label="Women in Mining UK">
          <Mark />
          <span className="font-display font-bold leading-[0.95] text-[15px] tracking-tight">
            Women
            <br />
            in Mining
          </span>
        </a>
        <nav className="hidden lg:flex items-center gap-7 font-display text-[13px] tracking-wide">
          {NAV.map((item, i) => (
            <a
              key={item}
              href="#"
              className={`hover:text-primary transition-colors ${
                i === 0 ? "text-primary" : "text-foreground"
              }`}
            >
              {item}
            </a>
          ))}
        </nav>
        <a
          href="#join"
          className="font-display text-[12px] tracking-[0.22em] uppercase border border-foreground px-4 py-2.5 hover:bg-foreground hover:text-background transition-colors"
        >
          Join Us
        </a>
      </div>
    </header>
  );
}

function Mark() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
      <path d="M4 6 L12 34 L20 14 L28 34 L36 6" stroke="currentColor" strokeWidth="2.4" fill="none" className="text-primary" />
    </svg>
  );
}

function Hero() {
  return (
    <section className="rule-bottom">
      <div className="mx-auto max-w-[1400px] px-6 pt-14 pb-20 lg:pt-24 lg:pb-28">
        <div className="kicker text-primary mb-8">About / Women in Mining UK</div>
        <h1 className="font-display font-medium text-[2.6rem] sm:text-[3.8rem] lg:text-[5.4rem] leading-[1.02] tracking-[-0.035em] max-w-[18ch]">
          We foster an inclusive community that amplifies women's voices across{" "}
          <em className="font-serif italic font-normal text-primary" style={{ fontFamily: "'Instrument Serif', serif" }}>
            mining &amp; metals
          </em>
          .
        </h1>
        <div className="mt-12 grid grid-cols-12 gap-6 items-end">
          <p className="col-span-12 lg:col-span-5 text-base lg:text-lg leading-relaxed text-muted-foreground">
            Advancing collaboration, insight and leadership to shape the industry today —
            and for the generations that will define its future.
          </p>
          <div className="col-span-12 lg:col-span-7 flex lg:justify-end gap-6 font-display text-[12px] uppercase tracking-[0.22em]">
            <Stat n="2006" label="Founded" />
            <Stat n="100+" label="Inspirational Women" />
            <Stat n="Global" label="Network" />
          </div>
        </div>
      </div>
      <div className="border-y border-rule">
        <img
          src={heroImg}
          alt="Women geologists examining core samples in a mining laboratory"
          width={1600}
          height={1200}
          className="w-full h-[42vh] lg:h-[68vh] object-cover grayscale"
        />
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex flex-col">
      <span className="font-display text-2xl lg:text-3xl tracking-tight normal-case">{n}</span>
      <span className="text-muted-foreground mt-1">{label}</span>
    </div>
  );
}

function Mission() {
  return (
    <section className="rule-bottom">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:py-28 grid grid-cols-12 gap-8 lg:gap-16">
        <aside className="col-span-12 lg:col-span-4">
          <div className="kicker text-primary mb-4">The Mission</div>
          <h2 className="font-display font-semibold text-3xl lg:text-4xl leading-[1.05] tracking-tight">
            A platform for the women shaping a critical industry.
          </h2>
          <div className="mt-8 hidden lg:block">
            <img
              src={oreImg}
              alt="Hands holding a raw ore specimen"
              width={1200}
              height={1500}
              loading="lazy"
              className="w-full aspect-[4/5] object-cover grayscale"
            />
          </div>
        </aside>

        <div className="col-span-12 lg:col-span-8 lg:pl-12 lg:border-l border-rule">
          <p className="drop-cap text-[1.15rem] lg:text-[1.25rem] leading-[1.65] text-foreground">
            Founded in 2006, Women in Mining UK advocates and speaks for women in the
            mining sector — informing industry participants and decision-makers of the
            challenges and opportunities women are finding in pursuing careers in mining
            companies and other mining-related businesses.
          </p>
          <p className="mt-6 text-[1.05rem] leading-[1.7] text-muted-foreground">
            Through our partnerships with leading mining companies and industry
            participants, WIM UK provides thought leadership, analysis and research on
            the business case for diversity, inclusion and the economic advancement of
            women in the sector. We work with universities and other organisations to
            raise awareness of mining as a career choice, and we celebrate female success
            stories through the 100 Global Inspirational Women in Mining publications.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#"
              className="font-display text-[12px] tracking-[0.22em] uppercase bg-foreground text-background px-5 py-3 hover:bg-primary transition-colors"
            >
              Read the Research
            </a>
            <a
              href="#"
              className="font-display text-[12px] tracking-[0.22em] uppercase border border-foreground px-5 py-3 hover:bg-foreground hover:text-background transition-colors"
            >
              Our Partners
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pillars() {
  return (
    <section className="rule-bottom bg-secondary">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:py-28">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
          <div>
            <div className="kicker text-primary mb-3">What We Do</div>
            <h2 className="font-display font-semibold text-3xl lg:text-5xl tracking-tight max-w-[18ch]">
              Five commitments that guide our work.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            From boardrooms to lecture halls and pit-faces, our work spans every place
            where the industry's future is being decided.
          </p>
        </div>

        <div className="grid grid-cols-12 border-t border-rule">
          {PILLARS.map((p, i) => (
            <article
              key={p.no}
              className={`col-span-12 md:col-span-6 lg:col-span-4 p-7 lg:p-9 border-b border-rule lg:border-r ${
                (i + 1) % 3 === 0 ? "lg:border-r-0" : ""
              }`}
            >
              <div className="flex items-baseline justify-between font-display">
                <span className="text-primary text-sm tracking-[0.2em]">{p.no}</span>
                <span className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  Commitment
                </span>
              </div>
              <h3 className="font-display font-semibold text-3xl lg:text-4xl mt-6 tracking-tight">
                {p.word}.
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                {p.body}
              </p>
            </article>
          ))}
          <article className="col-span-12 md:col-span-6 lg:col-span-4 p-7 lg:p-9 border-b border-rule bg-primary text-primary-foreground flex flex-col justify-between min-h-[260px]">
            <div className="kicker">Membership</div>
            <div>
              <h3 className="font-display font-semibold text-3xl lg:text-4xl tracking-tight">
                Join the network.
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed opacity-90">
                Complimentary for women and men working in or alongside mining and metals.
              </p>
              <a
                href="#join"
                className="inline-block mt-6 font-display text-[12px] tracking-[0.22em] uppercase border border-primary-foreground px-4 py-2.5 hover:bg-primary-foreground hover:text-primary transition-colors"
              >
                Become a Member →
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Founded() {
  return (
    <section className="rule-bottom">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:py-28 grid grid-cols-12 gap-8 lg:gap-14 items-center">
        <div className="col-span-12 lg:col-span-5">
          <img
            src={leaderImg}
            alt="Mining industry leader portrait"
            width={1200}
            height={1500}
            loading="lazy"
            className="w-full aspect-[4/5] object-cover"
          />
        </div>
        <div className="col-span-12 lg:col-span-7 lg:pl-8">
          <div className="kicker text-primary mb-5">Since 2006</div>
          <blockquote className="font-display font-medium text-2xl lg:text-[2.4rem] leading-[1.18] tracking-tight">
            <span className="text-primary">"</span>The mining industry powers the modern
            world. The women within it should be visible, heard, and in the rooms where
            decisions are made.<span className="text-primary">"</span>
          </blockquote>
          <div className="mt-8 flex items-center gap-4 font-display text-sm uppercase tracking-[0.2em]">
            <div className="h-px w-12 bg-primary" />
            <span>WIM UK Board</span>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-rule pt-8">
            <Fact k="Established" v="2006" />
            <Fact k="Headquarters" v="London" />
            <Fact k="Reach" v="Worldwide" />
          </dl>
        </div>
      </div>
    </section>
  );
}

function Fact({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground font-display">
        {k}
      </dt>
      <dd className="font-display text-2xl lg:text-3xl mt-2 tracking-tight">{v}</dd>
    </div>
  );
}

function Footer() {
  return (
    <footer id="join" className="bg-foreground text-background">
      <div className="mx-auto max-w-[1400px] px-6 py-16 lg:py-24">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-6">
            <h3 className="font-display font-semibold text-4xl lg:text-6xl leading-[1.02] tracking-tight max-w-[14ch]">
              Be part of what's next.
            </h3>
            <p className="mt-6 max-w-md opacity-75">
              Membership is complimentary. Add your voice to a network shaping the future
              of mining and metals.
            </p>
            <a
              href="#"
              className="inline-block mt-8 font-display text-[12px] tracking-[0.22em] uppercase bg-primary text-primary-foreground px-6 py-3.5 hover:opacity-90 transition-opacity"
            >
              Join Women in Mining
            </a>
          </div>
          <div className="col-span-6 lg:col-span-2">
            <div className="kicker opacity-60 mb-4">Explore</div>
            <ul className="space-y-2 font-display text-[14px]">
              {["About", "Partners", "WIM100", "Events"].map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-primary">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-6 lg:col-span-2">
            <div className="kicker opacity-60 mb-4">Resources</div>
            <ul className="space-y-2 font-display text-[14px]">
              {["Careers", "Education", "Media", "Global Outreach"].map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-primary">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-2">
            <div className="kicker opacity-60 mb-4">Follow</div>
            <ul className="space-y-2 font-display text-[14px]">
              {["Twitter", "LinkedIn", "Facebook", "Instagram"].map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-primary">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-background/15 flex flex-wrap items-center justify-between gap-4 text-[12px] opacity-65 font-display tracking-wide">
          <p>© 2026 Women in Mining UK. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary">Terms &amp; Conditions</a>
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Code of Conduct</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
