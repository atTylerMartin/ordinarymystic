import { AuthorBox } from "@/components/author-box";
import { ArrowLink } from "@/components/page-parts";
import { PlanetArt } from "@/components/planets/planet-art";
import { Band, DarkCrumbs, H2 } from "@/components/planets/planet-page";
import { isLive, LiveLink } from "@/components/planets/rich";
import { PLANETS } from "@/lib/content/planets";
import { PLANETS_INDEX as C } from "@/lib/content/planets-index";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/astrology/planets");

export default function PlanetsIndexPage() {
  const latest = Math.max(...PLANETS.map((p) => p.years[0].year));
  return (
    <div className="-mt-10 -mb-16">
      <Band className="bg-gradient-to-br from-[#151326] via-[#1a2742] to-[#213752] pt-6 sm:pt-8">
        <DarkCrumbs path="/astrology/planets" />
        <h1 className="font-heading text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl">
          {C.h1}
        </h1>
        <div className="mt-5 max-w-2xl space-y-4 text-lg leading-relaxed text-slate-200">
          {C.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-2 sm:gap-4" aria-hidden>
          {PLANETS.map((p) => (
            <PlanetArt key={p.slug} slug={p.slug} className="h-10 w-10 sm:h-20 sm:w-20" />
          ))}
        </div>
      </Band>

      <Band bg="#ffffff">
        <H2>{C.listTitle}</H2>
        <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
          {PLANETS.map((p) => (
            <li key={p.slug} className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4 py-6 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-6">
              <PlanetArt slug={p.slug} className="h-14 w-14 sm:h-20 sm:w-20" />
              <div className="grid gap-3 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-10">
                <div>
                  <h3 className="font-heading text-2xl font-black tracking-tight">
                    <LiveLink href={`/astrology/planets/${p.slug}`}>{p.name}</LiveLink>
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-700 sm:text-lg">{p.lede}</p>
                </div>
                <dl className="text-base leading-relaxed text-slate-700">
                  <div>
                    <dt className="inline font-semibold text-slate-900">Your planet if you&apos;re: </dt>
                    <dd className="inline">{`${p.dignity.home.join(" or ")} rising`}</dd>
                  </div>
                  <div className="mt-1">
                    <dt className="inline font-semibold text-slate-900">
                      <LiveLink href={`/astrology/planets/${p.slug}#${p.years[0].year}`}>
                        {`The ${p.years[0].year} lesson`}
                      </LiveLink>
                      {": "}
                    </dt>
                    <dd className="inline">{p.years[0].lesson}</dd>
                  </div>
                </dl>
              </div>
            </li>
          ))}
        </ul>
      </Band>

      <Band bg="#eef1f5">
        <H2>{C.startTitle}</H2>
        <dl className="mt-6 grid gap-8 md:grid-cols-3">
          {C.start.map((s) => (
            <div key={s.label}>
              <dt className="text-lg font-semibold text-slate-900">{s.label}</dt>
              <dd className="mt-1 text-base leading-relaxed text-slate-700">{s.text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          <ArrowLink href="/guides/why-birth-time">Why your birth time matters</ArrowLink>
          <ArrowLink href="/guides/how-to-read-a-birth-chart">How to read a birth chart</ArrowLink>
          {isLive(`/astrology/${latest}`) ? (
            <ArrowLink href={`/astrology/${latest}`}>{`All seven planets in ${latest}`}</ArrowLink>
          ) : null}
        </p>
      </Band>

      <Band bg="#ffffff">
        <h2 className="font-heading text-2xl font-black tracking-tight text-slate-900">
          {C.outerTitle}
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-700 sm:text-lg sm:leading-relaxed">
          {C.outer}
        </p>
        <div className="mt-12">
          <AuthorBox />
        </div>
      </Band>
    </div>
  );
}
