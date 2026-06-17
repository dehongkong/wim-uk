import { Link } from "@tanstack/react-router";
import { ArrowRight, Twitter, Linkedin, Facebook, Youtube, Instagram } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const SOCIALS: { label: string; url: string; Icon: LucideIcon }[] = [
  { label: "Twitter", url: "https://twitter.com/wim_uk", Icon: Twitter },
  { label: "LinkedIn", url: "https://www.linkedin.com/company/11065163", Icon: Linkedin },
  { label: "Facebook", url: "https://www.facebook.com/WomenInMiningUK", Icon: Facebook },
  { label: "YouTube", url: "https://www.youtube.com/channel/UC0b99rijUmuvr7W7SMgyKlw/", Icon: Youtube },
  { label: "Instagram", url: "https://www.instagram.com/women_in_mining_uk/", Icon: Instagram },
];

type AnyTo = string;
type FooterLink = { label: string; to: AnyTo };

const ORG: FooterLink[] = [
  { label: "About", to: "/about" },
  { label: "The Team", to: "/team" },
  { label: "Partners", to: "/partners" },
  { label: "Contact", to: "/contact" },
  { label: "Code of Conduct", to: "/code-of-conduct" },
];
const PROGRAMMES: FooterLink[] = [
  { label: "WIM100", to: "/wim100" },
  { label: "WIM100 FAQs", to: "/wim100/faqs" },
  { label: "WIM100 Timeline", to: "/wim100/timeline" },
  { label: "Students & Scholarships", to: "/students" },
  { label: "Internships", to: "/internships" },
  { label: "Career Guides", to: "/career-guides" },
  { label: "Careers", to: "/careers" },
  { label: "#WIMvoice", to: "/wimvoice" },
  { label: "Global Outreach", to: "/global-outreach" },
];
const MEDIA: FooterLink[] = [
  { label: "News", to: "/news" },
  { label: "Reports", to: "/reports" },
  { label: "Galleries", to: "/galleries" },
  { label: "Events", to: "/events" },
  { label: "Media Hub", to: "/media" },
];
const LEGAL: FooterLink[] = [
  { label: "Terms & Conditions", to: "/terms" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Code of Conduct", to: "/code-of-conduct" },
];

export function Footer() {
  return (
    <footer id="join" className="bg-foreground text-background">
      <div className="mx-auto max-w-[1280px] px-6 py-20">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-4">
            <h3 className="font-display font-semibold text-3xl lg:text-5xl leading-[1.02] tracking-tight max-w-[14ch]">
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
                href="mailto:info@womeninmining.org.uk"
                className="underline underline-offset-4 hover:text-primary"
              >
                info@womeninmining.org.uk
              </a>
            </p>
            <p className="mt-6 text-xs opacity-60 leading-relaxed">
              Women in Mining Limited<br />
              55 Baker Street, London, W1U 7EU<br />
              Company No. 6123099 (England &amp; Wales)
            </p>
          </div>
          <FooterCol title="Organisation" links={ORG} />
          <FooterCol title="Programmes" links={PROGRAMMES} />
          <FooterCol title="News & Media" links={MEDIA} />
          <div className="col-span-6 lg:col-span-2">
            <div className="kicker opacity-60 mb-4">Follow</div>
            <ul className="flex flex-wrap items-center gap-3">
              {SOCIALS.map(({ label, url, Icon }) => (
                <li key={label}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-background/20 hover:border-primary hover:text-primary transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-background/15 flex flex-wrap items-center justify-between gap-4 text-[12px] opacity-65 font-display tracking-wide">
          <p>© 2026 Women in Mining UK. All rights reserved.</p>
          <div className="flex flex-wrap gap-6">
            {LEGAL.map((l) => (
              <Link key={l.to} to={l.to as never} className="hover:text-primary">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div className="col-span-6 lg:col-span-2">
      <div className="kicker opacity-60 mb-4">{title}</div>
      <ul className="space-y-2 font-display text-[14px]">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to as never} className="hover:text-primary">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
