import type { PlanetSlug } from "@/lib/content/planets";

const COLORS: Record<PlanetSlug, [light: string, base: string, dark: string]> = {
  sun: ["#fff3d2", "#f3c469", "#e0a243"],
  moon: ["#ffffff", "#e6ebf3", "#b3bdd0"],
  mercury: ["#c3eceb", "#7fd0cf", "#3f8f92"],
  venus: ["#fde3da", "#f2b8a6", "#c97f6b"],
  mars: ["#f8b09f", "#ef7257", "#a83f2a"],
  jupiter: ["#e2dbfb", "#b3a5ee", "#7566bd"],
  saturn: ["#f4ecd0", "#dccf9f", "#a99c74"],
};

/** A small drawing of one planet. Decorative: the name is always beside it. */
export function PlanetArt({ slug, className }: { slug: PlanetSlug; className?: string }) {
  const [light, base, dark] = COLORS[slug];
  const id = `planet-${slug}`;
  const r = slug === "saturn" ? 30 : 38;
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden focusable="false">
      <defs>
        <radialGradient id={`${id}-fill`} cx="38%" cy="34%" r="75%">
          <stop offset="0" stopColor={light} />
          <stop offset="0.5" stopColor={base} />
          <stop offset="1" stopColor={dark} />
        </radialGradient>
        <clipPath id={`${id}-clip`}>
          <circle cx="60" cy="60" r={r} />
        </clipPath>
      </defs>
      {slug === "sun" ? (
        <g stroke={base} strokeWidth="3" strokeLinecap="round">
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1="60" y1="13" x2="60" y2="6" transform={`rotate(${i * 30} 60 60)`} />
          ))}
        </g>
      ) : null}
      {slug === "saturn" ? (
        <path d="M14 72 A48 13 -14 0 1 106 48" fill="none" stroke={dark} strokeWidth="6" />
      ) : null}
      <circle cx="60" cy="60" r={r} fill={`url(#${id}-fill)`} />
      <g clipPath={`url(#${id}-clip)`}>
        {slug === "jupiter" ? (
          <>
            <rect x="20" y="38" width="80" height="6" fill={dark} opacity="0.55" />
            <rect x="20" y="51" width="80" height="10" fill="#8577c9" opacity="0.6" />
            <rect x="20" y="70" width="80" height="5" fill={dark} opacity="0.5" />
            <ellipse cx="76" cy="66" rx="9" ry="5" fill="#ef9b86" />
          </>
        ) : null}
        {slug === "mars" ? (
          <>
            <ellipse cx="62" cy="25" rx="15" ry="5" fill="#fff" opacity="0.75" />
            <path d="M24 66 q16 -10 32 0 t38 -4 v12 q-20 8 -38 0 t-32 2z" fill={dark} opacity="0.4" />
          </>
        ) : null}
        {slug === "moon" ? (
          <g fill={dark} opacity="0.45">
            <circle cx="48" cy="48" r="8" />
            <circle cx="72" cy="58" r="5" />
            <circle cx="56" cy="76" r="6" />
            <circle cx="78" cy="78" r="4" />
          </g>
        ) : null}
        {slug === "mercury" ? (
          <g fill={dark} opacity="0.35">
            <circle cx="46" cy="70" r="6" />
            <circle cx="72" cy="46" r="5" />
            <circle cx="66" cy="78" r="4" />
          </g>
        ) : null}
        {slug === "venus" ? (
          <g fill="none" stroke="#fff" strokeWidth="5" opacity="0.4" strokeLinecap="round">
            <path d="M26 50 q18 8 34 0 t36 0" />
            <path d="M24 68 q18 8 36 0 t38 0" />
          </g>
        ) : null}
      </g>
      {slug === "saturn" ? (
        <path d="M106 48 A48 13 -14 0 1 14 72" fill="none" stroke={light} strokeWidth="6" />
      ) : null}
    </svg>
  );
}
