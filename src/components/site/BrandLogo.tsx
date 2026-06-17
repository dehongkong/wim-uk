import { useState } from "react";
import { BRAND_LOGO_OVERRIDES } from "@/lib/brand-logos";

type Props = {
  name: string;
  domain: string;
  size?: number;
  className?: string;
};

/**
 * Renders the real brand mark with a multi-source fallback chain so logos
 * stay sharp at 56-96px display sizes.
 *
 * Chain:
 *  0. Curated SVG override (Wikimedia) — lossless.
 *  1. Logo.dev CDN — broad coverage, sharp PNGs.
 *  2. Clearbit Logo API — covers most majors.
 *  3. Google faviconV2 at size=256 — last raster fallback.
 *  4. Typographic wordmark.
 */
export function BrandLogo({ name, domain, size = 56, className = "" }: Props) {
  const override = BRAND_LOGO_OVERRIDES[domain];
  const [stage, setStage] = useState<number>(override ? 0 : 1);

  const px = Math.max(256, size * 4);
  const sources: string[] = [
    override ?? "",
    `https://img.logo.dev/${domain}?token=pk_X-1ZO13GSgeOoUrIuJ6GMQ&size=${px}&format=png&retina=true`,
    `https://logo.clearbit.com/${domain}?size=${px}&format=png`,
    `https://t1.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://${domain}&size=256`,
  ];

  const tilePadding = Math.round(size * 0.18);

  return (
    <div className={`flex flex-col items-center justify-center gap-3 ${className}`}>
      {stage < sources.length ? (
        <div
          className="flex items-center justify-center rounded-xl bg-white shadow-sm"
          style={{ width: size, height: size, padding: tilePadding }}
        >
          <img
            src={sources[stage]}
            alt={`${name} logo`}
            loading="lazy"
            decoding="async"
            onError={() => setStage((s) => s + 1)}
            className="h-full w-full object-contain"
          />
        </div>
      ) : (
        <div
          className="flex items-center justify-center rounded-xl bg-white shadow-sm"
          style={{ width: size, height: size, padding: tilePadding }}
        >
          <span
            className="font-display font-semibold text-foreground leading-none text-center"
            style={{ fontSize: size * 0.22 }}
          >
            {name}
          </span>
        </div>
      )}
      <span className="font-display text-[11px] tracking-[0.22em] uppercase text-muted-foreground text-center">
        {name}
      </span>
    </div>
  );
}
