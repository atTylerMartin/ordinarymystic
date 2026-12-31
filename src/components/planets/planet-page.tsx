import type { ReactNode } from "react";
import { AuthorBox } from "@/components/author-box";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { buttonVariants } from "@/components/button";
import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { NewsletterForm } from "@/components/newsletter-form";
import { ArrowLink } from "@/components/page-parts";
import { AgeTable } from "@/components/planets/age-table";
import { DignityWheel, STANDING } from "@/components/planets/dignity-wheel";
import { FamousLords } from "@/components/planets/famous-lords";
import { PlanetArt } from "@/components/planets/planet-art";
import { isLive, LiveLink, Rich } from "@/components/planets/rich";
import { MoonList, shortDate, SignList, YearBar } from "@/components/planets/year-sky";
import { WhileOpen } from "@/components/report-2027/while-open";
import { TrackedLink } from "@/components/tracked-link";
import { YEAR_AHEAD } from "@/lib/content/year-ahead-2027";
import { inSentence, PLANETS, type PlanetContent, type PlanetYear } from "@/lib/content/planets";
import { cn } from "@/lib/utils";

const gradient = "bg-gradient-to-br from-[#151326] via-[#1a2742] to-[#213752]";
const body = "text-base leading-relaxed text-slate-700 sm:text-lg sm:leading-relaxed";

export function Band({
  id,
  children,
  className,
  bg,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  bg?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen scroll-mt-16 py-12 sm:py-16",
        className,
      )}
      style={bg ? { backgroundColor: bg } : undefined}
    >
      <Container className="px-5 sm:px-6">{children}</Container>
    </section>
  );
}

export function H2({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "font-heading text-3xl font-black tracking-tight text-slate-900 sm:text-4xl",
        className,
      )}
    >
      {children}
    </h2>
  );
}

/** The breadcrumbs on a dark band. */
export function DarkCrumbs({ path }: { path: string }) {
  return (
    <div className="[&_a:hover]:text-white [&_a]:inline-block [&_a]:py-1 [&_a]:text-slate-300 [&_ol]:text-sm [&_span]:text-white">
      <Breadcrumbs path={path} />
    </div>
  );
}

/** A definition list for a planet's points: bold name, then the line. */
function Points({ items }: { items: { label: string; text: string }[] }) {
  return (
    <dl className="space-y-5">
      {items.map((item) => (
        <div key={item.label}>
          <dt className="text-lg font-semibold text-slate-900">{item.label}</dt>
          <dd className={cn("mt-1", body)}>
            <Rich>{item.text}</Rich>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** One mention of the $27 report. It takes itself down when the sale ends. */
function ReportNote({ planet }: { planet: PlanetContent }) {
  const O = YEAR_AHEAD.offers;
  return (
    <WhileOpen>
      <aside
        aria-label="The 2027 report"
        className="mt-12 flex flex-col gap-5 rounded-2xl border-2 border-[#d8b26e] bg-white p-6 sm:p-8 md:flex-row md:items-center md:gap-10"
      >
        <div className="md:flex-1">
          <p className="font-heading text-2xl font-black tracking-tight text-slate-900">
            {`Want to see what ${inSentence(planet)} is doing in your chart?`}
          </p>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-700">
            In your 2027 report I find the planet that guides your year, look at where it sits in
            your birth chart, and pull three tarot cards just for you.
          </p>
        </div>
        <div className="md:text-center">
          <TrackedLink
            href="/2027"
            event={{ type: "link_tap", label: `planet-${planet.slug}` }}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 w-full shrink-0 px-6 font-semibold sm:w-auto",
            )}
          >
            {O.cta}
          </TrackedLink>
          <p className="mt-2 text-sm text-slate-600 md:mx-auto md:max-w-[15rem]">{O.note}</p>
        </div>
      </aside>
    </WhileOpen>
  );
}

function YearBody({ planet, entry }: { planet: PlanetContent; entry: PlanetYear }) {
  const { year } = entry;
  const isMoon = planet.slug === "moon";
  return (
    <>
      <p className={cn("mt-4 max-w-3xl", body)}>{entry.landing}</p>
      <blockquote className="mt-8 max-w-3xl border-l-4 border-[#d8b26e] pl-5 text-xl font-medium leading-relaxed text-slate-900 sm:text-2xl sm:leading-relaxed">
        {entry.story}
      </blockquote>
      <div className="mt-8">
        <YearBar planet={planet} year={year} />
      </div>
      <div
        className={cn(
          "mt-10 grid gap-12",
          entry.dates.length
            ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14"
            : "max-w-3xl",
        )}
      >
        <div>
          <Points items={entry.beats} />
          <h3 className="mt-10 font-heading text-2xl font-black tracking-tight text-slate-900">
            {`If ${inSentence(planet)} is your planet in ${year}`}
          </h3>
          <div className={cn("mt-3 space-y-4", body)}>
            {entry.timeLord.map((p) => (
              <p key={p}>
                <Rich>{p}</Rich>
              </p>
            ))}
          </div>
          {entry.credit ? (
            <p className="mt-6 text-base leading-relaxed text-slate-600">
              <Rich>{entry.credit}</Rich>
            </p>
          ) : null}
        </div>
        {entry.dates.length ? (
          <div className="self-start rounded-2xl bg-white p-5 shadow-sm sm:p-6">
            <h3 className="font-heading text-xl font-bold text-slate-900">{`${year} dates`}</h3>
            <ul className="mt-2 divide-y divide-slate-200">
              {entry.dates.map((d) => (
                <li key={d.date + d.text} className="py-2.5 text-base leading-snug text-slate-700">
                  <span className="block font-semibold text-slate-900">
                    <time dateTime={d.date}>{shortDate(d.date, true)}</time>
                    {d.end ? (
                      <>
                        {" to "}
                        <time dateTime={d.end}>{shortDate(d.end, true)}</time>
                      </>
                    ) : null}
                  </span>
                  {d.text}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-slate-600">US Central time.</p>
          </div>
        ) : null}
      </div>
      {entry.people?.length ? (
        <FamousLords planet={planet} year={year} people={entry.people} />
      ) : null}
      <div className="mt-10 rounded-2xl bg-white p-5 shadow-sm sm:p-6">
        <h3 className="font-heading text-xl font-bold text-slate-900">
          {isMoon ? `Every new and full moon in ${year}` : `${planet.name} by sign in ${year}`}
        </h3>
        {isMoon ? <MoonList year={year} /> : <SignList planet={planet} year={year} />}
        <p className="mt-4 text-sm text-slate-600">US Central time.</p>
      </div>
    </>
  );
}

/** Every year of a planet's story, newest first. The newest is open and the others fold up,
 * with their text still in the page. */
function Years({ planet }: { planet: PlanetContent }) {
  const [latest, ...past] = planet.years;
  return (
    <>
      <Band id={String(latest.year)} bg="#eef1f5">
        <H2>{latest.title}</H2>
        <YearBody planet={planet} entry={latest} />
        {latest.year === 2027 ? <ReportNote planet={planet} /> : null}
        {isLive(`/astrology/${latest.year}`) ? (
          <p className="mt-8">
            <ArrowLink href={`/astrology/${latest.year}`}>
              {`See all seven planets in ${latest.year}, with the wheel and the video`}
            </ArrowLink>
          </p>
        ) : null}
      </Band>
      {past.length ? (
        <Band bg="#eef1f5" className="pt-0 sm:pt-0">
          <h2 className="font-heading text-2xl font-black tracking-tight text-slate-900">
            {past.length > 1 ? "Past years" : "The year before"}
          </h2>
          <div className="mt-4 space-y-3">
            {past.map((entry) => (
              <details
                key={entry.year}
                id={String(entry.year)}
                className="group scroll-mt-20 rounded-2xl border border-slate-300 bg-[#f8fafc] px-5 sm:px-6"
              >
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d2a4a] [&::-webkit-details-marker]:hidden">
                  <h3>{entry.title}</h3>
                  <span
                    aria-hidden
                    className="text-2xl leading-none text-slate-600 transition-transform group-open:rotate-45 motion-reduce:transition-none"
                  >
                    +
                  </span>
                </summary>
                <div className="pb-8">
                  <YearBody planet={planet} entry={entry} />
                </div>
              </details>
            ))}
          </div>
        </Band>
      ) : null}
    </>
  );
}

function Legend() {
  return (
    <ul className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-slate-700">
      {Object.values(STANDING).map((s) => (
        <li key={s.label} className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm" style={{ backgroundColor: s.fill }} />
          {s.label}
        </li>
      ))}
    </ul>
  );
}

export function PlanetPage({ planet }: { planet: PlanetContent }) {
  const name = planet.name;
  const the = inSentence(planet);
  const latest = planet.years[0].year;
  const d = planet.dignity;
  const facts = [
    ["Home", d.home.join(" and ")],
    ["Exalted in", d.exaltation],
    ["In detriment in", d.detriment.join(" and ")],
    ["In fall in", d.fall],
    ["Day of the week", planet.facts.day],
    ["Around the zodiac", planet.facts.lap],
    ["Time in each sign", planet.facts.perSign],
    ["Retrograde", planet.facts.retrograde],
    ["Day or night team", planet.facts.sect],
    ["Favorite house", planet.facts.joy],
  ];
  const jumps = [
    ["#meaning", "What it means"],
    ["#signs", "Best and hardest signs"],
    ["#time-lord", "As your Time Lord"],
    ["#chart", "In your chart"],
    [`#${latest}`, String(latest)],
  ];

  return (
    <article className="-mt-10 -mb-16">
      <Band className={cn(gradient, "pt-6 sm:pt-8")}>
        <DarkCrumbs path={`/astrology/planets/${planet.slug}`} />
        <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-12">
          <div>
            <h1 className="font-heading text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl">
              {`${name} in astrology`}
            </h1>
            <p className="mt-4 max-w-2xl text-xl leading-relaxed text-slate-100">{planet.lede}</p>
          </div>
          <PlanetArt slug={planet.slug} className="order-first h-28 w-28 md:order-none md:h-52 md:w-52" />
        </div>
        <nav aria-label="On this page" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {jumps.map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  className="flex min-h-11 items-center rounded-full border border-white/25 px-4 text-base font-medium text-white hover:border-[#d8b26e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8b26e]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Band>

      <Band id="meaning" bg="#ffffff">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-14">
          <div>
            <div className={cn("space-y-4", body)}>
              {planet.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <H2 className="mt-12">{`What ${the} means`}</H2>
            <div className={cn("mt-4 space-y-4", body)}>
              {planet.means.paragraphs.map((p) => (
                <p key={p}>
                  <Rich>{p}</Rich>
                </p>
              ))}
            </div>
            <h3 className="mt-10 font-heading text-2xl font-black tracking-tight text-slate-900">
              {`Where ${the} shows up`}
            </h3>
            <div className="mt-5">
              <Points items={planet.means.shows} />
            </div>
          </div>
          <dl className="self-start rounded-2xl bg-[#eef1f5] p-5 text-base sm:p-6">
            <div className="font-heading text-xl font-bold text-slate-900">{`${name} at a glance`}</div>
            {facts.map(([label, value]) => (
              <div key={label} className="mt-3">
                <dt className="font-semibold text-slate-900">{label}</dt>
                <dd className="leading-snug text-slate-700">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Band>

      <Band id="signs" bg="#f5f4f2">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-14">
          <div>
            <H2>{`The ${d.home.length > 1 ? "signs" : "sign"} ${the} rules, and the harder ones`}</H2>
            <p className={cn("mt-4", body)}>
              {`Every planet has signs where it's at home and signs where it has to work for it. Home is where it runs the place, and exalted means it's the honored guest. Detriment is the sign across from home, and fall is the sign across from the exaltation.`}
            </p>
            <h3 className="mt-8 font-heading text-2xl font-black tracking-tight text-slate-900">
              {`Where ${the} does well`}
            </h3>
            <div className="mt-4">
              <Points
                items={[
                  ...planet.signs.home.map((s) => ({ label: `${s.label} (home)`, text: s.text })),
                ]}
              />
              <p className={cn("mt-5", body)}>{planet.signs.strong}</p>
            </div>
            <h3 className="mt-8 font-heading text-2xl font-black tracking-tight text-slate-900">
              Where it takes more work
            </h3>
            <div className="mt-4">
              <Points items={planet.signs.struggles} />
              <p className={cn("mt-5", body)}>{planet.signs.note}</p>
            </div>
          </div>
          <div className="mx-auto w-full max-w-xs self-start lg:sticky lg:top-24">
            <DignityWheel planet={planet} className="h-auto w-full" />
            <Legend />
          </div>
        </div>
      </Band>

      <Band id="time-lord" bg="#ffffff">
        <H2>{`When ${the} is your Time Lord`}</H2>
        <div className="mt-4 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <div className={cn("space-y-4", body)}>
              <p>
                {`Every birthday hands your year over to one planet, and astrologers call that planet your Time Lord. It's an old technique called annual profections. You start at your rising sign and count one sign for every birthday, and the planet that rules the sign you land on is in charge until your next one.`}
              </p>
              {planet.timeLord.paragraphs.map((p) => (
                <p key={p}>
                  <Rich>{p}</Rich>
                </p>
              ))}
            </div>
            <h3 className="mt-8 font-heading text-2xl font-black tracking-tight text-slate-900">
              Questions for the year
            </h3>
            <ul className={cn("mt-3 list-disc space-y-2 pl-5", body)}>
              {planet.timeLord.questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-heading text-2xl font-black tracking-tight text-slate-900">
              {`Is ${the} yours right now?`}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-700">
              {`Find your rising sign, and look for the age you turned on your last birthday. If it's there, ${the} has you until the next one. If you don't know your rising sign, you'll need `}
              <LiveLink href="/guides/why-birth-time">your birth time</LiveLink>.
            </p>
            {isLive(`/astrology/${latest}`) ? (
              <p className="mt-3">
                <ArrowLink href={`/astrology/${latest}#your-${latest}`}>
                  {`Or let me do the counting for your ${latest}`}
                </ArrowLink>
              </p>
            ) : null}
            <div className="mt-4">
              <AgeTable planet={planet} />
            </div>
          </div>
        </div>
      </Band>

      <Band id="chart" bg="#f5f4f2">
        <H2>{`How to find ${the} in your chart`}</H2>
        <p className={cn("mt-4 max-w-3xl", body)}>
          Pull up your birth chart from any free site, and set the houses to whole signs if it
          asks. Then take these one at a time.
        </p>
        <ol className="mt-8 grid gap-x-14 gap-y-8 md:grid-cols-2">
          {planet.chart.map((step, i) => (
            <li key={step.label} className="flex gap-4">
              <span
                aria-hidden
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#2d2a4a] text-base font-bold text-white"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{step.label}</h3>
                <p className="mt-1 text-base leading-relaxed text-slate-700">
                  <Rich>{step.text}</Rich>
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          {planet.guides.map((g) => (
            <ArrowLink key={g.href} href={g.href}>
              {g.label}
            </ArrowLink>
          ))}
        </p>
      </Band>

      <Years planet={planet} />

      <Band bg="#ffffff">
        <h2 className="font-heading text-2xl font-black tracking-tight text-slate-900">
          The other planets
        </h2>
        <PlanetLinks except={planet.slug} />
        <div className="mt-12 space-y-10">
          <section className={cn(gradient, "rounded-2xl p-6 text-white sm:p-8")}>
            <h2 className="font-heading text-2xl font-black tracking-tight">
              Want to look at your chart together?
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-200">
              {`I can read your whole birth chart, ${the} included, on video or live over Zoom, in plain English.`}
            </p>
            <TrackedLink
              href="/readings/astrology"
              event={{ type: "guide_cta", slug: `planet-${planet.slug}`, href: "/readings/astrology" }}
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-5 bg-white text-slate-900 hover:bg-slate-200 focus-visible:ring-white",
              )}
            >
              See astrology readings
            </TrackedLink>
          </section>
          <Card>
            <NewsletterForm />
          </Card>
          <AuthorBox />
        </div>
      </Band>
    </article>
  );
}

/** Small links to the planet pages. */
function PlanetLinks({ except }: { except?: string }) {
  return (
    <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {PLANETS.filter((p) => p.slug !== except).map((p) => (
        <li key={p.slug}>
          <LiveLink
            href={`/astrology/planets/${p.slug}`}
            className="flex min-h-14 items-center gap-3 rounded-xl border border-slate-300 px-3 py-2 text-base font-medium text-slate-900 hover:border-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d2a4a]"
          >
            <PlanetArt slug={p.slug} className="h-9 w-9 shrink-0" />
            {p.name}
          </LiveLink>
        </li>
      ))}
    </ul>
  );
}
