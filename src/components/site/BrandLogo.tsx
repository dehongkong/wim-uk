import { useState } from "react";

type Props = {
  name: string;
  domain: string;
  size?: number;
  className?: string;
};

/**
 * Renders the real brand mark.
 * Primary: Clearbit Logo API — sharp, transparent PNGs sourced from the
 * brand's actual logo (not a favicon scrape), so they don't pixelate when
 * displayed at 56-96px.
 * Fallback 1: Google's high-res favicon service.
 * Fallback 2: typographic wordmark.
 */
export function BrandLogo({ name, domain, size = 56, className = "" }: Props) {
  const [stage, setStage] = useState<0 | 1 | 2>(0);

  // 3x for retina sharpness.
  const px = Math.max(128, size * 3);
  const clearbit = `https://logo.clearbit.com/${domain}?size=${px}&format=png`;
  const gfavicon = `https://t1.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://${domain}&size=256`;

  return (
    <div className={`flex flex-col items-center justify-center gap-3 ${className}`}>
      {stage < 2 ? (
        <img
          src={stage === 0 ? clearbit : gfavicon}
          alt={`${name} logo`}
          width={size}
          height={size}
          loading="lazy"
          onError={() => setStage((s) => (s === 0 ? 1 : 2))}
          className="object-contain"
          style={{ height: size, width: size }}
        />
      ) : (
        <span
          className="font-display font-semibold text-foreground leading-none text-center"
          style={{ fontSize: size * 0.32 }}
        >
          {name}
        </span>
      )}
      <span className="font-display text-[11px] tracking-[0.22em] uppercase text-muted-foreground text-center">
        {name}
      </span>
    </div>
  );
}
