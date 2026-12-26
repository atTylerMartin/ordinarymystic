import { cn } from "@/lib/utils";

// Twelve houses, counted counterclockwise from the left, the way a chart is
// drawn. `lit` houses are filled: the first is where the year starts, the
// second is where it goes after the birthday.
const C = 100;
const pt = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return `${(C + r * Math.cos(a)).toFixed(2)} ${(C - r * Math.sin(a)).toFixed(2)}`;
};
const wedge = (house: number, r1: number, r2: number) => {
  const a = 180 + (house - 1) * 30;
  const b = a + 30;
  return `M${pt(r2, a)}A${r2} ${r2} 0 0 0 ${pt(r2, b)}L${pt(r1, b)}A${r1} ${r1} 0 0 1 ${pt(r1, a)}Z`;
};

export function YearWheel({
  lit = [],
  className,
  tone = "dark",
}: {
  lit?: number[];
  className?: string;
  tone?: "dark" | "light";
}) {
  const dark = tone === "dark";
  const line = dark ? "rgba(226,232,240,0.35)" : "rgba(33,55,82,0.28)";
  const text = dark ? "#e2e8f0" : "#334155";
  const fills = ["#d8b26e", "#5fb3b3"];
  return (
    <svg
      viewBox="0 0 200 200"
      className={cn("h-auto w-full", className)}
      role="img"
      aria-label={
        lit.length
          ? `A wheel of twelve houses with ${lit.length === 1 ? "house" : "houses"} ${lit.join(" and ")} marked`
          : "A wheel of twelve houses"
      }
    >
      {Array.from({ length: 12 }, (_, i) => i + 1).map((h) => {
        const n = lit.indexOf(h);
        const [x, y] = pt(76, 180 + (h - 1) * 30 + 15).split(" ");
        return (
          <g key={h}>
            <path
              d={wedge(h, 56, 96)}
              fill={n >= 0 ? fills[n] : "transparent"}
              stroke={line}
              strokeWidth="0.8"
            />
            <text
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={n >= 0 ? 15 : 11}
              fontWeight={n >= 0 ? 700 : 500}
              fill={n >= 0 ? "#151326" : text}
            >
              {h}
            </text>
          </g>
        );
      })}
      <circle cx={C} cy={C} r="56" fill="none" stroke={line} strokeWidth="0.8" />
      <text
        x={C}
        y={C}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="24"
        fontWeight="900"
        fill={dark ? "#ffffff" : "#0f172a"}
        style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
      >
        2027
      </text>
    </svg>
  );
}
