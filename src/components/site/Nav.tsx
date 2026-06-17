import { Link, useRouterState } from "@tanstack/react-router";

const NAV = [
  { label: "About", to: "/about" },
  { label: "Team", to: "/team" },
  { label: "WIM100", to: "/wim100" },
  { label: "Partners", to: "/partners" },
  { label: "Events", to: "/events" },
  { label: "Education", to: "/education" },
  { label: "Global Outreach", to: "/global-outreach" },
  { label: "News", to: "/news" },
  { label: "Media", to: "/media" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
] as const;

function Mark() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
      <path
        d="M4 6 L12 34 L20 14 L28 34 L36 6"
        stroke="currentColor"
        strokeWidth="2.4"
        fill="none"
        className="text-primary"
      />
    </svg>
  );
}

export function Nav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur border-b border-rule">
      <div className="mx-auto max-w-[1280px] px-6 py-5 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="Women in Mining UK">
          <Mark />
          <span className="font-display font-bold leading-[0.95] text-[15px] tracking-tight">
            Women
            <br />
            in Mining
          </span>
        </Link>
        <nav className="hidden xl:flex items-center gap-5 font-display text-[12px] tracking-wide">
          {NAV.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`transition-colors hover:text-primary ${
                  active ? "text-primary" : "text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <Link to="/contact" className="btn-pill text-[11px] shrink-0">
          Join Us
        </Link>
      </div>
      {/* mobile / tablet inline scroll nav */}
      <div className="xl:hidden border-t border-rule overflow-x-auto">
        <nav className="flex items-center gap-5 px-6 py-3 font-display text-[12px] tracking-wide whitespace-nowrap">
          {NAV.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`transition-colors hover:text-primary ${
                  active ? "text-primary" : "text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
