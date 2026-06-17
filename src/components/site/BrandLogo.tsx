type Props = {
  name: string;
  domain?: string;
  size?: number;
  className?: string;
};

/**
 * Renders a crisp typographic wordmark for a partner brand.
 * We deliberately do NOT fetch favicons or Clearbit raster logos —
 * those render blurry at 56–96px and look unprofessional. A clean
 * wordmark on a card scales perfectly on every screen and reads
 * as a deliberate, editorial brand wall.
 */
export function BrandLogo({ name, size = 56, className = "" }: Props) {
  // Split very long names onto two lines so they don't overflow the card.
  const words = name.split(" ");
  const isLong = name.length > 16 && words.length > 1;
  const mid = Math.ceil(words.length / 2);
  const line1 = isLong ? words.slice(0, mid).join(" ") : name;
  const line2 = isLong ? words.slice(mid).join(" ") : "";

  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 text-center ${className}`}
      style={{ minHeight: size }}
    >
      <span
        className="font-display font-semibold tracking-tight text-foreground leading-[1.05]"
        style={{ fontSize: Math.round(size * 0.42) }}
      >
        {line1}
        {line2 && (
          <>
            <br />
            {line2}
          </>
        )}
      </span>
      <span className="font-display text-[10px] tracking-[0.28em] uppercase text-muted-foreground/70">
        Partner
      </span>
    </div>
  );
}
