import Link from "next/link";
import { ARCHIVE_KICKER, listGuides, type Guide } from "@/lib/content";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CATEGORY_LABELS, GuideMeta } from "@/components/guide-meta";
import { YearAheadCard } from "@/components/year-ahead/year-ahead-card";
import { SIGNS } from "@/lib/astrology/signs";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/guides");

function groupGuides(guides: Guide[]) {
  const archive = guides.filter((g) => g.frontmatter.kicker === ARCHIVE_KICKER);
  const current = guides.filter((g) => g.frontmatter.kicker !== ARCHIVE_KICKER);
  return [
    ...(["tarot", "astrology", "general-spirituality"] as const).map((category) => ({
      heading: CATEGORY_LABELS[category],
      guides: current.filter((g) => g.frontmatter.category === category),
    })),
    { heading: ARCHIVE_KICKER, guides: archive },
  ].filter((group) => group.guides.length > 0);
}

export default function GuidesIndexPage() {
  const groups = groupGuides(listGuides("guides"));

  return (
    <div className="space-y-8">
      <Breadcrumbs path="/guides" />
      <header className="space-y-3">
        <h1 className="font-heading text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
          Guides to Tarot and Astrology
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-700">
          Plain-English guides to reading tarot and astrology well: how the
          cards and the chart actually work, how to practice on your own, and
          what the year&apos;s major transits describe.
        </p>
      </header>

      <YearAheadCard
        title="Your 2027 year ahead"
        body="Every retrograde and eclipse, all twelve rising signs, a short video, and a wheel that shows where the planets are on any day of the year."
      />

      <section className="space-y-4">
        <h2 className="font-heading text-xl font-bold tracking-tight text-slate-900">
          <Link href="/astrology/signs" className="underline-offset-4 hover:underline">
            The twelve signs
          </Link>
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-700">
          What each sign means as a Sun, Moon, or rising sign, some people you might know who have
          it, and what its season brings.
        </p>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
          {SIGNS.map((sign) => (
            <li key={sign.slug}>
              <Link
                href={`/astrology/signs/${sign.slug}`}
                className="flex min-h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2 font-medium text-slate-900 hover:border-slate-400"
              >
                <span aria-hidden className="text-xl text-[#2d2a4a]">{sign.glyph}</span>
                {sign.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {groups.map((group) => (
        <section key={group.heading} className="space-y-4">
          <h2 className="font-heading text-xl font-bold tracking-tight text-slate-900">
            {group.heading}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {group.guides.map((guide) => {
              const fm = guide.frontmatter;
              return (
                <Link
                  key={guide.slug}
                  href={`/guides/${guide.slug}`}
                  className="group block"
                >
                  <Card className="flex h-full flex-col transition-shadow group-hover:shadow-lg">
                    <CardHeader className="mb-3">
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                        {fm.kicker ?? CATEGORY_LABELS[fm.category]}
                      </p>
                      <CardTitle className="group-hover:underline underline-offset-4">
                        {fm.title}
                      </CardTitle>
                      <CardDescription>{fm.description}</CardDescription>
                    </CardHeader>
                    <div className="mt-auto">
                      <GuideMeta guide={guide} />
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
