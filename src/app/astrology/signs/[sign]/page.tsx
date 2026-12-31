import type { Metadata } from "next";
import Link from "next/link";
import { AuthorBox } from "@/components/author-box";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { buttonVariants } from "@/components/button";
import { ElementGrid } from "@/components/astrology/element-grid";
import { AstrologyOffer, KeyDates, Placements, RisingList, SignPager, SubHeading } from "@/components/astrology/parts";
import { OpenOnHash } from "@/components/astrology/open-on-hash";
import { SeasonWheel } from "@/components/astrology/season-wheel";
import { SignBars } from "@/components/astrology/sign-bars";
import { YearSections } from "@/components/astrology/year-sections";
import { AstrologyArticleSchema } from "@/components/structured-data";
import { getSignContent, publishedSigns, type SignYear } from "@/lib/astrology/content";
import { getSeason, getSign, planetName, seasonRange, signIndex, SIGNS, withArticle, type Planet, type SkyDays } from "@/lib/astrology/signs";
import { renderMarkdownToHtml } from "@/lib/content";
import { OG_DEFAULT, pageMetadata } from "@/lib/metadata";
import { hasRoute } from "@/lib/routes";

type Params = { sign: string };

export const dynamicParams = false;
export const generateStaticParams = (): Params[] => publishedSigns().map((s) => ({ sign: s.slug }));

const image = (slug: string, name: string): typeof OG_DEFAULT => ({
  url: `/images/astrology/signs/${slug}.png`,
  width: 1200,
  height: 630,
  alt: `${name}, one of the twelve signs of the zodiac`,
});

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { sign } = await params;
  const { fm } = getSignContent(sign);
  return pageMetadata(`/astrology/signs/${sign}`, {
    image: image(sign, getSign(sign).name),
    article: { publishedTime: fm.date, modifiedTime: fm.updated },
  });
}

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

/** A planet's name, linked once its own page exists. */
function PlanetLink({ planet }: { planet: Planet }) {
  const href = `/astrology/planets/${planet.toLowerCase()}`;
  const name = cap(planetName(planet));
  if (!hasRoute(href)) return <>{name}</>;
  return (
    <Link href={href} className="underline underline-offset-4 hover:text-slate-900">
      {name}
    </Link>
  );
}

async function Html({ md }: { md: string }) {
  const html = await renderMarkdownToHtml(md);
  return <div className="prose-content astro-prose max-w-3xl" dangerouslySetInnerHTML={{ __html: html }} />;
}

function Year({ slug, year }: { slug: string; year: SignYear }) {
  const i = signIndex(slug);
  const { name } = SIGNS[i];
  const { fm } = year;
  const season = getSeason(slug, fm.year);
  const sky = season.pos ? (season as SkyDays) : null;
  const dates = fm.dates ?? [];
  // The 2027 page's picker, when that page is up.
  const picker = fm.year === 2027 && hasRoute("/astrology/2027");
  const people = (
    <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-700">
      Find your rising sign first, because that&apos;s what sets the part of life {name} covers for you. Then read the one
      for your Moon, for how it feels, and the one for your Sun, for where you&apos;re trying to shine.
    </p>
  );

  return (
    <>
      {fm.note && <p className="max-w-3xl border-l-2 border-slate-300 pl-4 text-sm leading-relaxed text-slate-600">{fm.note}</p>}
      <Html md={year.body} />
      {sky && (
        <section className="space-y-3">
          <SubHeading>Watch the season move</SubHeading>
          <SeasonWheel
            sky={{ t0: sky.t0, pos: sky.pos }}
            end={season.end}
            signIndex={i}
            label={`${name} season ${fm.year}`}
            marks={dates.filter((d) => Date.parse(d.at) <= Date.parse(season.end)).map((d) => ({ at: d.at, name: d.name }))}
          />
        </section>
      )}
      {dates.length > 0 && (
        <section className="space-y-3">
          <SubHeading>{`Key dates in ${name} season ${fm.year}`}</SubHeading>
          {sky && <SignBars sky={sky} start={season.start} end={season.end} dates={dates} />}
          <KeyDates dates={dates} />
        </section>
      )}
      {fm.rising && (
        <section className="space-y-3">
          <SubHeading id={`${fm.year}-rising`}>{`${name} season ${fm.year} for your rising sign, Moon, and Sun`}</SubHeading>
          {people}
          <RisingList signIndex={i} text={fm.rising} idPrefix={String(fm.year)} />
          {picker && (
            <Link href={`/astrology/2027?rising=${slug}#your-2027`} className={buttonVariants()}>
              {name} rising? Find your part in 2027
            </Link>
          )}
        </section>
      )}
      {fm.questions && (
        <section className="space-y-3">
          <SubHeading>Questions to sit with</SubHeading>
          <ul className="max-w-3xl list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
            {fm.questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

export default async function SignPage({ params }: { params: Promise<Params> }) {
  const { sign: slug } = await params;
  const i = signIndex(slug);
  const s = SIGNS[i];
  const { fm, intro, body, years } = getSignContent(slug);
  const season = getSeason(slug, years[0].fm.year);
  const opposite = SIGNS[(i + 6) % 12];
  const facts: [string, React.ReactNode][] = [
    ["Symbol", s.symbol],
    ["Element", cap(s.element)],
    ["Mode", cap(s.modality)],
    ["Ruler", <PlanetLink key="r" planet={s.ruler} />],
    ...(s.exalted ? ([["Exalted here", <PlanetLink key="e" planet={s.exalted} />]] as [string, React.ReactNode][]) : []),
    ["Across the wheel", <Link key="o" href={`/astrology/signs/${opposite.slug}`} className="underline underline-offset-4 hover:text-slate-900">{opposite.name}</Link>],
    ["Part of the body", s.body],
    [`${years[0].fm.year} season`, seasonRange(season)],
  ];

  return (
    <article className="space-y-10">
      <OpenOnHash />
      <AstrologyArticleSchema
        path={`/astrology/signs/${slug}`}
        headline={fm.title}
        description={fm.description}
        published={fm.date}
        updated={fm.updated}
        image={image(slug, s.name).url}
        keywords={fm.keywords}
      />
      <div>
        <Breadcrumbs path={`/astrology/signs/${slug}`} />
        <header className="flex items-start gap-4">
          <span aria-hidden className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#151326] to-[#213752] text-3xl text-[#f3c469] sm:h-20 sm:w-20 sm:text-4xl">
            {s.glyph}
          </span>
          <div>
            <h1 className="font-heading text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">{fm.h1}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-700">{fm.inShort}</p>
          </div>
        </header>
        <div className="mt-6">
          <Html md={intro} />
        </div>
        <nav aria-label="On this page" className="mt-5 flex flex-wrap gap-2 text-sm">
          {[
            ["#what-it-means", `What ${s.modality} ${s.element} means`],
            ["#placements", "Sun, Moon, and rising"],
            ...years.map((y) => [`#${y.fm.year}`, `${s.name} season ${y.fm.year}`]),
          ].map(([href, label]) => (
            <a key={href} href={href} className="rounded-full border border-slate-300 bg-white px-4 py-2 font-medium text-slate-800 hover:border-slate-500">
              {label}
            </a>
          ))}
        </nav>
      </div>

      <section className="grid gap-6 md:grid-cols-2" aria-label={`${s.name} at a glance`}>
        <dl className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5 text-sm">
          {facts.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[8rem_1fr] gap-3 py-2.5">
              <dt className="text-slate-500">{k}</dt>
              <dd className="font-medium text-slate-900">{v}</dd>
            </div>
          ))}
        </dl>
        <ElementGrid current={slug} />
      </section>

      <div id="what-it-means" className="scroll-mt-24">
        <Html md={body} />
        <div className="mt-6 grid max-w-3xl gap-4 sm:grid-cols-2">
          {[
            [`What ${s.name} is good at`, fm.goodAt],
            ["What to watch for", fm.watchFor],
          ].map(([title, list]) => (
            <div key={title as string} className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="font-heading text-base font-bold text-slate-900">{title}</h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
                {(list as string[]).map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <section id="placements" className="scroll-mt-24 space-y-4">
        <h2 className="font-heading text-2xl font-black tracking-tight text-slate-900">
          What it means to have {s.name} as your Sun, Moon, or rising sign
        </h2>
        <Placements slug={slug} name={s.name} text={{ sun: fm.sun, moon: fm.moon, rising: fm.rising }} />
        <p className="max-w-3xl text-xs leading-relaxed text-slate-500">
          Everybody here has a birth time from a birth certificate or birth record, which astrologers rate AA. One
          placement is never a whole person, so take these as a way to picture the sign.
        </p>
      </section>

      {fm.cards && <Html md={fm.cards} />}

      <YearSections
        items={years.map((y) => ({
          year: y.fm.year,
          heading: y.fm.heading,
          summary: y.fm.summary,
          children: <Year slug={slug} year={y} />,
        }))}
      />

      <AstrologyOffer slug={`sign-${slug}`} />
      <p className="max-w-3xl text-sm leading-relaxed text-slate-700">
        This is Hellenistic astrology with whole sign houses, and only the seven planets you can see without a telescope
        rule signs here. If that&apos;s new to you, start with{" "}
        <Link href="/guides/how-to-read-a-birth-chart" className="font-medium underline underline-offset-4">how to read a birth chart</Link>{" "}
        or <Link href="/guides/what-modalities-mean" className="font-medium underline underline-offset-4">what the modalities mean</Link>,
        and then look up {withArticle(s.name)} placement in your own chart. Every date is in Central time.
      </p>
      <SignPager index={i} />
      <AuthorBox />
    </article>
  );
}
