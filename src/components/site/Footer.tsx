import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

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
            <a href="#" className="btn-pill mt-8">
              Join Women in Mining <ArrowRight className="w-3.5 h-3.5" />
            </a>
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
