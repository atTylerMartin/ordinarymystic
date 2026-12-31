import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ElementGrid } from "@/components/astrology/element-grid";
import { publishedSigns, signMeta } from "@/lib/astrology/content";
import { getSeason, planetName, seasonRange } from "@/lib/astrology/signs";
import { pageMetadata } from "@/lib/metadata";
import { hasRoute } from "@/lib/routes";

export const metadata = pageMetadata("/astrology/signs");

const YEAR = 2027;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

export default function SignsPage() {
  return (
    <div className="space-y-10">
      <header>
        <Breadcrumbs path="/astrology/signs" />
        <h1 className="font-heading text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">The twelve zodiac signs</h1>
        <div className="mt-3 max-w-3xl space-y-3 text-base leading-relaxed text-slate-700">
          <p>
            Most of us met astrology through one sign, the one the Sun was in when we were born. You&apos;ve got all twelve
            in your chart, though, and each one covers some part of your life, so it&apos;s worth getting to know the ones
            you didn&apos;t think were yours.
          </p>
          <p>
            Every sign mixes one of four elements with one of three modes, and no two signs share the same mix. That&apos;s
            most of what you need to start understanding them. Pick one from the table, or scroll down for the dates.
          </p>
        </div>
      </header>

      <section className="max-w-3xl space-y-3">
        <h2 className="font-heading text-2xl font-black tracking-tight text-slate-900">Elements and modes</h2>
        <ElementGrid />
      </section>

      <section className="space-y-4">
        <h2 className="font-heading text-2xl font-black tracking-tight text-slate-900">Zodiac season dates for {YEAR}</h2>
        <p className="max-w-3xl text-base leading-relaxed text-slate-700">
          A zodiac season is the month or so the Sun spends in one sign. The dates move by a day here and there from year to
          year, so if you were born right at the edge, go by your birth time and not by a chart on a mug. These are in
          Central time.
        </p>
        <ul className="grid gap-4 md:grid-cols-2">
          {publishedSigns().map((s) => (
            <li key={s.slug}>
              <Link href={`/astrology/signs/${s.slug}`} className="group flex h-full gap-4 rounded-2xl border border-slate-200 bg-white p-5 hover:border-slate-400">
                <span aria-hidden className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#151326] to-[#213752] text-2xl text-[#f3c469]">
                  {s.glyph}
                </span>
                <span>
                  <span className="block font-heading text-lg font-bold text-slate-900 group-hover:underline underline-offset-4">{s.name}</span>
                  <span className="block text-sm text-slate-600">{seasonRange(getSeason(s.slug, YEAR))}</span>
                  <span className="mt-0.5 block text-sm text-slate-600">
                    {cap(s.modality)} {s.element}, ruled by {planetName(s.ruler)}
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-slate-700">{signMeta(s.slug).inShort}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="max-w-3xl text-base leading-relaxed text-slate-700">
        {hasRoute("/astrology/2027") && (
          <>
            For the whole year at once, with every planet, see{" "}
            <Link href="/astrology/2027" className="font-medium underline underline-offset-4">the 2027 page</Link>.{" "}
          </>
        )}
        If you&apos;d like to know which sign is rising in your chart, here&apos;s{" "}
        <Link href="/guides/why-birth-time#find-your-rising-sign" className="font-medium underline underline-offset-4">how to find it</Link>.
      </p>
    </div>
  );
}
