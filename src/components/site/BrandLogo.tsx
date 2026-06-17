type Props = {
  name: string;
  domain?: string;
  size?: number;
  className?: string;
};

function monogram(name: string) {
  // Special cases — keep recognisable acronyms intact
  const upper = name.toUpperCase();
  if (/^[A-Z]{2,4}$/.test(name.replace(/\s/g, ""))) return name.replace(/\s/g, "");
  const words = name.split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

/**
 * Self-contained typographic brand mark — no external image dependency.
 * Renders a monogram, hairline rule, and full wordmark.
 */
export function BrandLogo({ name, size = 44, className = "" }: Props) {
  const mono = monogram(name);
  return (
    <div className={`flex flex-col items-center justify-center gap-2 ${className}`}>
      <span
        className="font-display font-semibold tracking-tight text-foreground leading-none"
        style={{ fontSize: size }}
      >
        {mono}
      </span>
      <span className="block h-px w-8 bg-foreground/30" />
      <span className="font-display text-[10px] tracking-[0.22em] uppercase text-muted-foreground text-center">
        {name}
      </span>
    </div>
  );
}
