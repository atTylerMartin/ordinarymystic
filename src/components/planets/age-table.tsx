import { inSentence, type PlanetContent } from "@/lib/content/planets";
import { LiveLink } from "@/components/planets/rich";
import { SIGNS } from "@/lib/zodiac";

const ORDINALS = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th", "11th", "12th"];

/** Ages when a planet is the Time Lord, by rising sign. Annual profections in whole signs:
 * age 0 is the rising sign, and each birthday moves one sign on. */
export function AgeTable({ planet }: { planet: PlanetContent }) {
  const cell = "border-b border-slate-200 py-2.5 pr-3 align-top";
  return (
    <table className="w-full border-collapse text-left text-base text-slate-700">
      <caption className="sr-only">{`Ages when ${inSentence(planet)} is your Time Lord, by rising sign`}</caption>
      <thead>
        <tr className="text-sm text-slate-600">
          <th scope="col" className={`${cell} border-slate-300 font-medium`}>Rising sign</th>
          <th scope="col" className={`${cell} border-slate-300 font-medium`}>
            {`Ages with ${inSentence(planet)}`}
          </th>
        </tr>
      </thead>
      <tbody>
        {SIGNS.map((rising, i) => (
          <tr key={rising}>
            <th scope="row" className={`${cell} font-semibold text-slate-900`}>
              <LiveLink href={`/astrology/signs/${rising.toLowerCase()}`}>{rising}</LiveLink>
            </th>
            <td className={cell}>
              {planet.dignity.home
                .map((sign) => (SIGNS.indexOf(sign) - i + 12) % 12)
                .sort((a, b) => a - b)
                .map((first) => (
                  <span key={first} className="block [&+&]:mt-1.5 sm:[&+&]:mt-0">
                    {Array.from({ length: 7 }, (_, k) => first + 12 * k).join(", ")}
                    <span className="block text-sm text-slate-600 sm:inline">{` (${ORDINALS[first]} house)`}</span>
                  </span>
                ))}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
