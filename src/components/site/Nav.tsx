import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import wimLogo from "@/assets/wim-logo.png.asset.json";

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


export function Nav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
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
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  return (
    <>
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur border-b border-rule">
      <div ref={ref} className="mx-auto max-w-[1280px] px-6 py-5 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="Our Proposed Women in Mining UK">
          <span className="font-display text-[11px] font-semibold tracking-[0.2em] uppercase bg-primary text-primary-foreground rounded px-2.5 py-1.5 leading-none shadow-sm">
            Our Proposed
          </span>
          <img
            src={wimLogo.url}
            alt="Women in Mining UK"
            className="h-9 w-auto"
            width={200}
            height={36}
          />
        </Link>
        <nav className="hidden md:flex items-center gap-0.5 font-display text-[11px] tracking-wide">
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
        <div className="flex items-center gap-2 shrink-0">
          <Link to="/join" className="btn-pill text-[11px] hidden sm:inline-flex">
            Join Us
          </Link>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-rule text-foreground hover:text-primary"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

    </header>

    {/* mobile drawer — portaled to body to escape header's backdrop-filter containing block */}
    {drawerOpen && typeof document !== "undefined" && createPortal(
      <div className="md:hidden fixed inset-0 z-[100]">
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setDrawerOpen(false)}
          className="absolute inset-0 bg-foreground/40"
        />
        <div className="absolute right-0 top-0 h-full w-[85%] max-w-sm bg-background border-l border-rule shadow-2xl flex flex-col">
          <div className="flex items-center justify-between px-5 py-4 border-b border-rule">
            <span className="font-display text-[12px] tracking-wide uppercase text-muted-foreground">
              Menu
            </span>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex items-center justify-center w-9 h-9 rounded-md text-foreground hover:text-primary"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-3">
            {GROUPS.map((g) => {
              if (!g.items) {
                return (
                  <Link
                    key={g.label}
                    to={g.to as never}
                    className="block py-3 font-display text-sm tracking-wide border-b border-rule"
                  >
                    {g.label}
                  </Link>
                );
              }
              const open = mobileOpen === g.label;
              return (
                <div key={g.label} className="border-b border-rule">
                  <button
                    type="button"
                    onClick={() => setMobileOpen(open ? null : g.label)}
                    className="w-full flex items-center justify-between py-3 font-display text-sm tracking-wide"
                    aria-expanded={open}
                  >
                    {g.label}
                    <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
                  </button>
                  {open && (
                    <ul className="pb-3 pl-3 space-y-1">
                      {g.items.map((i) => (
                        <li key={i.to}>
                          <Link
                            to={i.to as never}
                            className="block py-2 text-[13px] text-muted-foreground hover:text-primary"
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
            <Link
              to="/join"
              className="btn-pill text-[12px] mt-5 w-full justify-center"
            >
              Join Us
            </Link>
          </div>
        </div>
      </div>,
      document.body
    )}
    </>
  );
}
