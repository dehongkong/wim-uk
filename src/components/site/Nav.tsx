import { Link, useRouterState } from "@tanstack/react-router";

const NAV = [
  { label: "About WIM UK", to: "/" },
  { label: "Partners", to: "/partners" },
  { label: "WIM100", to: "/wim100" },
  { label: "Global Outreach", to: "/global-outreach" },
  { label: "Events", to: "/events" },
  { label: "Education", to: "/education" },
  { label: "Career Opportunities", to: "/careers" },
  { label: "Media", to: "/media" },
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
      <div className="mx-auto max-w-[1200px] px-6 py-5 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3" aria-label="Women in Mining UK">
          <Mark />
          <span className="font-display font-bold leading-[0.95] text-[15px] tracking-tight">
            Women
            <br />
            in Mining
          </span>
        </Link>
        <nav className="hidden lg:flex items-center gap-7 font-display text-[13px] tracking-wide">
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
        <a href="#join" className="btn-pill text-[11px]">
          Join Us
        </a>
      </div>
    </header>
  );
}
