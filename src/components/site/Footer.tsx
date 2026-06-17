import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

const SOCIALS: { label: string; url: string }[] = [
  { label: "Twitter", url: "https://twitter.com/wim_uk" },
  { label: "LinkedIn", url: "https://www.linkedin.com/company/11065163" },
  { label: "Facebook", url: "https://www.facebook.com/WomenInMiningUK" },
  { label: "YouTube", url: "https://www.youtube.com/channel/UC0b99rijUmuvr7W7SMgyKlw/" },
  { label: "Instagram", url: "https://www.instagram.com/women_in_mining_uk/" },
];

export function Footer() {
  return (
    <footer id="join" className="bg-foreground text-background">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-6">
            <h3 className="font-display font-semibold text-4xl lg:text-6xl leading-[1.02] tracking-tight max-w-[14ch]">
              Be part of <span className="gradient-text">what's next.</span>
            </h3>
            <p className="mt-6 max-w-md opacity-75">
              Membership is complimentary. Add your voice to a network shaping the future
              of mining and metals.
            </p>
            <a
              href="https://www.womeninmining.org.uk/register/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill mt-8"
            >
              Join Women in Mining <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <p className="mt-4 text-sm opacity-70">
              Already a member?{" "}
              <a
                href="https://www.womeninmining.org.uk/login/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-primary"
              >
                Log in
              </a>
              .
            </p>
            <p className="mt-2 text-sm opacity-70">
              General enquiries —{" "}
              <a
                href="mailto:help@womeninmining.org.uk"
                className="underline underline-offset-4 hover:text-primary"
              >
                help@womeninmining.org.uk
              </a>
            </p>
          </div>
          <FooterCol title="Explore" links={[
            { label: "About", to: "/" },
            { label: "Partners", to: "/partners" },
            { label: "WIM100", to: "/wim100" },
            { label: "Events", to: "/events" },
          ]} />
          <FooterCol title="Resources" links={[
            { label: "Career Opportunities", to: "/careers" },
            { label: "Education", to: "/education" },
            { label: "Media", to: "/media" },
            { label: "Global Outreach", to: "/global-outreach" },
          ]} />
          <div className="col-span-12 lg:col-span-2">
            <div className="kicker opacity-60 mb-4">Follow</div>
            <ul className="space-y-2 font-display text-[14px]">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-background/15 flex flex-wrap items-center justify-between gap-4 text-[12px] opacity-65 font-display tracking-wide">
          <p>© 2026 Women in Mining UK. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="https://www.womeninmining.org.uk/terms-and-conditions/" target="_blank" rel="noopener noreferrer" className="hover:text-primary">Terms &amp; Conditions</a>
            <a href="https://www.womeninmining.org.uk/privacy-policy/" target="_blank" rel="noopener noreferrer" className="hover:text-primary">Privacy Policy</a>
            <a href="https://www.womeninmining.org.uk/code-of-conduct/" target="_blank" rel="noopener noreferrer" className="hover:text-primary">Code of Conduct</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

type FooterLink = { label: string; to: "/" | "/partners" | "/wim100" | "/global-outreach" | "/events" | "/education" | "/careers" | "/media" };

function FooterCol({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div className="col-span-6 lg:col-span-2">
      <div className="kicker opacity-60 mb-4">{title}</div>
      <ul className="space-y-2 font-display text-[14px]">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="hover:text-primary">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
