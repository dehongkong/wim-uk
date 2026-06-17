import { Twitter, Linkedin, Instagram } from "lucide-react";

export function TopBar() {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1200px] px-6 py-2 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase font-display">
        <span>Founded 2006 · London</span>
        <div className="hidden sm:flex items-center gap-4">
          <a href="https://twitter.com/wim_uk" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="hover:opacity-70">
            <Twitter className="w-3.5 h-3.5" />
          </a>
          <a href="https://www.linkedin.com/company/11065163" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:opacity-70">
            <Linkedin className="w-3.5 h-3.5" />
          </a>
          <a href="https://www.instagram.com/women_in_mining_uk/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:opacity-70">
            <Instagram className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
