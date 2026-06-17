import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

type Item = { label: string; to: string; featured?: boolean };
type Group = { label: string; to: string; items?: Item[] };

const GROUPS: Group[] = [
  {
    label: "About",
    to: "/about",
    items: [
      { label: "About WIM UK", to: "/about" },
      { label: "The Team", to: "/team" },
      { label: "Global Outreach", to: "/global-outreach" },
      { label: "Code of Conduct", to: "/code-of-conduct" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    label: "WIM100",
    to: "/wim100",
    items: [
      { label: "WIM100 Overview", to: "/wim100" },
      { label: "FAQs", to: "/wim100/faqs" },
      { label: "Timeline", to: "/wim100/timeline" },
      { label: "Partners & Sponsors", to: "/partners" },
    ],
  },
  {
    label: "Education",
    to: "/education",
    items: [
      { label: "Education overview", to: "/education", featured: true },
      { label: "Scholarships & Students", to: "/students", featured: true },
      { label: "#WIMvoice", to: "/wimvoice" },
      { label: "History of Women in Mining", to: "/education/history-of-women-in-mining" },
    ],
  },
  {
    label: "Careers",
    to: "/careers",
    items: [
      { label: "Career Opportunities", to: "/careers", featured: true },
      { label: "Internships", to: "/internships", featured: true },
      { label: "Career Guides", to: "/career-guides" },
    ],
  },
  { label: "Events", to: "/events" },
  {
    label: "News & Media",
    to: "/news",
    items: [
      { label: "News archive", to: "/news" },
      { label: "Case Studies", to: "/case-studies", featured: true },
      { label: "Media Hub", to: "/media" },
      { label: "Galleries", to: "/galleries" },
      { label: "Reports", to: "/reports" },
    ],
  },
];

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
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpenMenu(null);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(null);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur border-b border-rule">
      <div ref={ref} className="mx-auto max-w-[1280px] px-6 py-5 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="Women in Mining UK">
          <Mark />
          <span className="font-display font-bold leading-[0.95] text-[15px] tracking-tight">
            Women
            <br />
            in Mining
          </span>
        </Link>
        <nav className="hidden lg:flex items-center gap-1 font-display text-[12px] tracking-wide">
          {GROUPS.map((g) => {
            const active =
              pathname === g.to ||
              (g.items?.some((i) => pathname === i.to || pathname.startsWith(i.to + "/")) ?? false);
            if (!g.items) {
              return (
                <Link
                  key={g.label}
                  to={g.to as never}
                  className={`px-3 py-2 rounded-md transition-colors hover:text-primary ${
                    active ? "text-primary" : "text-foreground"
                  }`}
                >
                  {g.label}
                </Link>
              );
            }
            const open = openMenu === g.label;
            return (
              <div
                key={g.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(g.label)}
                onMouseLeave={() => setOpenMenu((cur) => (cur === g.label ? null : cur))}
              >
                <button
                  type="button"
                  onClick={() => setOpenMenu(open ? null : g.label)}
                  className={`px-3 py-2 rounded-md inline-flex items-center gap-1 transition-colors hover:text-primary ${
                    active ? "text-primary" : "text-foreground"
                  }`}
                  aria-expanded={open}
                  aria-haspopup="menu"
                >
                  {g.label}
                  <ChevronDown className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`} />
                </button>
                {open && (
                  <div
                    role="menu"
                    className="absolute left-0 top-full pt-2 min-w-[240px] z-50"
                  >
                    <div className="rounded-xl border border-rule bg-background shadow-xl p-2">
                      {g.items.map((i) => {
                        const iActive = pathname === i.to;
                        return (
                          <Link
                            key={i.to}
                            to={i.to as never}
                            className={`flex items-center justify-between gap-3 px-3 py-2 rounded-md text-[13px] transition-colors hover:bg-secondary ${
                              iActive ? "text-primary" : "text-foreground"
                            }`}
                          >
                            <span>{i.label}</span>
                            {i.featured && (
                              <span className="text-[9px] font-display tracking-wider uppercase text-primary border border-primary/40 rounded px-1.5 py-0.5">
                                Featured
                              </span>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        <Link to="/join" className="btn-pill text-[11px] shrink-0 hidden sm:inline-flex">
          Join Us
        </Link>
      </div>
      {/* mobile / tablet accordion */}
      <div className="lg:hidden border-t border-rule">
        <div className="px-6 py-2 max-h-[60vh] overflow-y-auto">
          {GROUPS.map((g) => {
            if (!g.items) {
              return (
                <Link
                  key={g.label}
                  to={g.to as never}
                  className="block py-2.5 font-display text-[13px] tracking-wide border-b border-rule last:border-0"
                >
                  {g.label}
                </Link>
              );
            }
            const open = mobileOpen === g.label;
            return (
              <div key={g.label} className="border-b border-rule last:border-0">
                <button
                  type="button"
                  onClick={() => setMobileOpen(open ? null : g.label)}
                  className="w-full flex items-center justify-between py-2.5 font-display text-[13px] tracking-wide"
                  aria-expanded={open}
                  aria-label={`Toggle ${g.label} submenu`}
                >
                  {g.label}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
                </button>
                {open && (
                  <ul className="pb-2 pl-3 space-y-1.5">
                    {g.items.map((i) => (
                      <li key={i.to}>
                        <Link
                          to={i.to as never}
                          className="block py-1.5 text-[13px] text-muted-foreground hover:text-primary"
                        >
                          {i.label}
                          {i.featured && (
                            <span className="ml-2 text-[9px] font-display tracking-wider uppercase text-primary">
                              · Featured
                            </span>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </header>
  );
}
