import type { PlanetContent } from "@/lib/content/planets";
import { SIGNS, type SignName } from "@/lib/zodiac";

export type Standing = "home" | "exaltation" | "detriment" | "fall";

export const STANDING: Record<Standing, { label: string; fill: string; ink: string }> = {
  home: { label: "Home", fill: "#d8b26e", ink: "#151326" },
  exaltation: { label: "Exalted", fill: "#8fd3d1", ink: "#151326" },
  detriment: { label: "Detriment", fill: "#5d5a8c", ink: "#ffffff" },
  fall: { label: "Fall", fill: "#ef9b86", ink: "#151326" },
};

/** How a planet stands in a sign, best standing first. Mercury in Virgo has two. */
export function standings(planet: PlanetContent, sign: SignName): Standing[] {
  const d = planet.dignity;
  const all: Standing[] = [];
  if (d.home.includes(sign)) all.push("home");
  if (d.exaltation === sign) all.push("exaltation");
  if (d.detriment.includes(sign)) all.push("detriment");
  if (d.fall === sign) all.push("fall");
  return all;
}

const at = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return `${(100 + r * Math.cos(a)).toFixed(2)} ${(100 - r * Math.sin(a)).toFixed(2)}`;
};
const wedge = (a: number, b: number, r1: number, r2: number) =>
  `M${at(r2, a)}A${r2} ${r2} 0 0 0 ${at(r2, b)}L${at(r1, b)}A${r1} ${r1} 0 0 1 ${at(r1, a)}Z`;

/** The twelve signs, with the planet's strong and hard ones filled in. The text beside it
 * says the same thing in words. */
export function DignityWheel({ planet, className }: { planet: PlanetContent; className?: string }) {
  const { home, exaltation, detriment, fall } = planet.dignity;
  const label = `${planet.name}: home in ${home.join(" and ")}, exalted in ${exaltation}, in detriment in ${detriment.join(" and ")}, and in fall in ${fall}.`;
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={label}>
      {SIGNS.map((sign, i) => {
        const a = 180 + i * 30;
        const s = standings(planet, sign);
        const [x, y] = at(76, a + 15).split(" ");
        return (
          <g key={sign}>
            <path
              d={wedge(a, a + 30, 54, 97)}
              fill={s.length ? STANDING[s[0]].fill : "#ffffff"}
              stroke="#f5f4f2"
              strokeWidth="2"
            />
            {s.length > 1 ? (
              <path d={wedge(a + 1.5, a + 28.5, 91, 96)} fill={STANDING[s[1]].fill} />
            ) : null}
            <text
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="11"
              fontWeight={s.length ? 700 : 500}
              fill={s.length ? STANDING[s[0]].ink : "#475569"}
            >
              {sign.slice(0, 3)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
