import Link from "next/link";
import { SIGNS, type Element, type Modality } from "@/lib/astrology/signs";
import { cn } from "@/lib/utils";

const MODES: Modality[] = ["cardinal", "fixed", "mutable"];
const ELEMENTS: Element[] = ["fire", "earth", "air", "water"];
const TINT: Record<Element, string> = { fire: "bg-[#fbe9e4]", earth: "bg-[#eef0df]", air: "bg-[#e3f2f1]", water: "bg-[#e4eaf8]" };
const JOB: Record<Modality, string> = { cardinal: "starts it", fixed: "keeps it going", mutable: "changes it" };
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

/** Where a sign sits: its element across, its mode down. All twelve link. */
export function ElementGrid({ current }: { current?: string }) {
  const me = SIGNS.find((s) => s.slug === current);
  return (
    <figure>
      <table className="w-full table-fixed border-separate border-spacing-1 text-center text-xs sm:text-sm">
        <caption className="sr-only">The twelve signs by element and modality</caption>
        <thead>
          <tr>
            <td className="w-[4.2rem] sm:w-24" />
            {MODES.map((m) => (
              <th key={m} scope="col" className={cn("pb-1 align-bottom font-semibold", me?.modality === m ? "text-slate-900" : "text-slate-500")}>
                {cap(m)}
                <span className="block font-normal">{JOB[m]}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ELEMENTS.map((e) => (
            <tr key={e}>
              <th scope="row" className={cn("pr-2 text-right font-semibold", me?.element === e ? "text-slate-900" : "text-slate-500")}>{cap(e)}</th>
              {MODES.map((m) => {
                const s = SIGNS.find((x) => x.element === e && x.modality === m)!;
                const on = s.slug === current;
                const near = !on && (me?.element === e || me?.modality === m);
                return (
                  <td key={m} className="p-0">
                    <Link
                      href={`/astrology/signs/${s.slug}`}
                      aria-current={on ? "page" : undefined}
                      className={cn(
                        "flex min-h-14 flex-col items-center justify-center rounded-lg px-1 py-2 font-medium transition-colors",
                        on ? "bg-[var(--color-brand-accent)] text-white" : cn(TINT[e], "text-slate-900 hover:underline", me && !near && "opacity-55"),
                      )}
                    >
                      <span aria-hidden className="text-lg leading-none">{s.glyph}</span>
                      <span className="mt-1">{s.name}</span>
                    </Link>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
