import { useState } from "react";

type Props = {
  name: string;
  domain: string;
  size?: number;
  className?: string;
};

/**
 * Renders the real brand icon via Google's favicon service (high-res 256px PNG).
 * Falls back to a typographic wordmark if the request ever fails.
 */
export function BrandLogo({ name, domain, size = 56, className = "" }: Props) {
  const [failed, setFailed] = useState(false);
  const src = `https://t1.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://${domain}&size=256`;

  return (
    <div className={`flex flex-col items-center justify-center gap-3 ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={`${name} logo`}
          width={size}
          height={size}
          loading="lazy"
          onError={() => setFailed(true)}
          className="object-contain"
          style={{ height: size, width: size }}
        />
      ) : (
        <span
          className="font-display font-semibold text-foreground leading-none"
          style={{ fontSize: size * 0.45 }}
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
