import type { ReactNode } from "react";
import { TopBar } from "./TopBar";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { PageHero } from "./PageHero";

type Props = {
  kicker: string;
  title: ReactNode;
  accent?: string;
  intro?: string;
  children: ReactNode;
};

export function PageShell({ kicker, title, accent, intro, children }: Props) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Nav />
      <main>
        <PageHero kicker={kicker} title={title} accent={accent} intro={intro} />
        {children}
      </main>
      <Footer />
    </div>
  );
}

export function Section({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`py-16 lg:py-20 px-6 border-t border-rule ${className}`}>
      <div className="mx-auto max-w-[1200px]">{children}</div>
    </section>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="prose prose-neutral max-w-none dark:prose-invert prose-headings:font-display prose-headings:tracking-tight prose-h2:text-3xl prose-h2:lg:text-4xl prose-h3:text-xl prose-a:text-primary prose-a:no-underline hover:prose-a:underline">
      {children}
    </div>
  );
}
