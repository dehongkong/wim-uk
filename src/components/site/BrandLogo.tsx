import { useState } from "react";

type Props = {
  name: string;
  domain: string;
  size?: number;
  className?: string;
};

/**
 * Renders the real company logo via Clearbit's free logo API,
 * falling back to a typographic wordmark if the image fails to load.
 */
export function BrandLogo({ name, domain, size = 40, className = "" }: Props) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className={`font-display font-semibold tracking-tight ${className}`}>
        {name}
      </span>
    );
  }

  return (
    <img
      src={`https://logo.clearbit.com/${domain}?size=${size * 2}`}
      alt={`${name} logo`}
      width={size * 2}
      height={size * 2}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-contain ${className}`}
      style={{ maxHeight: size, width: "auto" }}
    />
  );
}
