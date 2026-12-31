import type { ReactNode } from "react";
import Link from "next/link";
import { FAMOUS, type Famous } from "@/data/astrology/famous";
import type { KeyDate } from "@/lib/astrology/content";
import { clockTime, houseOf, ordinal, shortDate, SIGNS } from "@/lib/astrology/signs";
import { buttonVariants } from "@/components/button";
import { TrackedLink } from "@/components/tracked-link";
import { WhileOpen } from "@/components/report-2027/while-open";
import { REPORT_2027 } from "@/lib/offerings";
import { cn } from "@/lib/utils";

export function SubHeading({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h3 id={id} className="scroll-mt-24 font-heading text-xl font-bold tracking-tight text-slate-900">
      {children}
    </h3>
  );
}

/** Sun, Moon, and rising in a sign, each with a few people who have it. */
export function Placements({ slug, name, text }: { slug: string; name: string; text: Record<keyof Famous, string> }) {
  const f = FAMOUS[slug];
  const rows = [
    { key: "sun" as const, title: `${name} Sun` },
    { key: "moon" as const, title: `${name} Moon` },
    { key: "rising" as const, title: `${name} rising` },
  ];
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {rows.map((r) => (
        <div key={r.key} id={`${slug}-${r.key}`} className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="font-heading text-lg font-bold text-slate-900">{r.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">{text[r.key]}</p>
          <p className="mt-4 text-xs font-medium uppercase tracking-wide text-slate-500">People you might know</p>
          <ul className="mt-2 space-y-1 text-sm">
            {f[r.key].map((p) => (
              <li key={p.name}>
                <span className="font-medium text-slate-900">{p.name}</span>
                <span className="text-slate-600">, {p.as}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

const DOT: Record<KeyDate["kind"], string> = {
  moon: "bg-slate-400",
  eclipse: "bg-slate-900",
  turn: "bg-[#7f5ab8]",
  meeting: "bg-[#c78a1e]",
  move: "bg-[#2f8f8d]",
};

export function KeyDates({ dates }: { dates: KeyDate[] }) {
  return (
    <ol className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {dates.map((d) => (
        <li key={d.at + d.name} className="grid grid-cols-[4.25rem_1fr] gap-3 p-4 text-sm sm:grid-cols-[5rem_1fr] sm:px-6">
          <div>
            <time dateTime={d.at} className="font-heading font-bold text-slate-900">{shortDate(d.at)}</time>
            <span className={cn("mt-2 block h-2.5 w-2.5 rounded-full", DOT[d.kind])} aria-hidden />
          </div>
          <div>
            <p className="font-semibold text-slate-900">{d.name}</p>
            <p className="text-xs text-slate-500">
              {d.where ? `${d.where}, ` : ""}
              {clockTime(d.at)} Central
            </p>
            <p className="mt-1 leading-relaxed text-slate-700">{d.note}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** One entry per rising sign, with the whole sign house the season lights up. */
export function RisingList({ signIndex, text, idPrefix }: { signIndex: number; text: Record<string, string>; idPrefix: string }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {SIGNS.map((r, i) => {
        const house = houseOf(signIndex, i);
        // Every entry opens with the part of life that house covers.
        const [, topic, rest] = text[r.slug].match(/^(.+?\.) (.+)$/)!;
        return (
          <div key={r.slug} id={`${idPrefix}-${r.slug}-rising`} className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-4">
            <h4 className="flex flex-wrap items-baseline gap-x-2 font-heading text-base font-bold text-slate-900">
              {r.name} rising
              <span className="font-sans text-xs font-medium text-slate-500">{ordinal(house)} house</span>
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              <strong className="font-semibold text-slate-900">{topic}</strong> {rest}
            </p>
          </div>
        );
      })}
    </div>
  );
}

/** The $27 report while it's on sale, and an astrology reading after that. */
export function AstrologyOffer({ slug }: { slug: string }) {
  const box = "rounded-2xl bg-gradient-to-br from-[var(--color-brand-deep)] to-[var(--color-brand-mid)] p-6 text-white shadow-md sm:p-8";
  const btn = cn(buttonVariants(), "mt-4 bg-white text-slate-900 hover:bg-slate-200 focus-visible:ring-white");
  return (
    <WhileOpen
      fallback={
        <section className={box}>
          <h2 className="font-heading text-xl font-bold tracking-tight sm:text-2xl">Want to see where this lands in your chart?</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-200">
            A page like this one covers the weather everybody shares. In a reading we look at your own chart, and what
            you&apos;d like to do with it.
          </p>
          <TrackedLink href="/readings/astrology" event={{ type: "guide_cta", slug, href: "/readings/astrology" }} className={btn}>
            See astrology readings
          </TrackedLink>
        </section>
      }
    >
      <section className={box}>
        <h2 className="font-heading text-xl font-bold tracking-tight sm:text-2xl">Want your own 2027 written out?</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-200">
          I&apos;m writing 2027 reports through {REPORT_2027.closesLabel}. You get the astrology of your year, three tarot
          cards pulled for you, and plain words about what to do with it, by email, for ${REPORT_2027.price}.
        </p>
        <TrackedLink href="/2027" event={{ type: "guide_cta", slug, href: "/2027" }} className={btn}>
          See the 2027 report
        </TrackedLink>
      </section>
    </WhileOpen>
  );
}

export function SignPager({ index }: { index: number }) {
  const prev = SIGNS[(index + 11) % 12];
  const next = SIGNS[(index + 1) % 12];
  const box = "rounded-xl border border-slate-200 bg-white p-4 text-sm hover:border-slate-400";
  return (
    <nav aria-label="Other signs" className="grid grid-cols-2 gap-3">
      <Link href={`/astrology/signs/${prev.slug}`} className={box}>
        <span className="block text-xs text-slate-500">The season before</span>
        <span className="font-semibold text-slate-900">{prev.name}</span>
      </Link>
      <Link href={`/astrology/signs/${next.slug}`} className={cn(box, "text-right")}>
        <span className="block text-xs text-slate-500">The season after</span>
        <span className="font-semibold text-slate-900">{next.name}</span>
      </Link>
    </nav>
  );
}
