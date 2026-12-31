import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/container";
import { BreadcrumbSchema } from "@/components/structured-data";
import { ArrowLink } from "@/components/page-parts";
import { ClosingOffer, ReportOffer } from "@/components/year-ahead/offer";
import { YourYear, type YourYearLinks } from "@/components/year-ahead/your-year";
import { Wheel } from "@/components/year-ahead/wheel";
import { YearAheadRuntime } from "@/components/year-ahead/runtime";
import { allSeasons } from "@/lib/astrology/signs";
import { YEAR_AHEAD as C, YEAR_AHEAD_PATH } from "@/lib/content/year-ahead-2027";
import DATA from "@/lib/planets-2027/events.json";
import { landing, RULERS, SIGN_NAMES, type Planet } from "@/lib/planets-2027/houses";
import { SCENES } from "@/lib/planets-2027/scenes";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

const gradient = "bg-gradient-to-br from-[#151326] via-[#1a2742] to-[#213752]";
const startOf = (id: string) => {
  const s = Number(DATA.cuts.find((c) => c[0] === id)?.[1] ?? 0);
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

const SEASONS_2027 = allSeasons().filter((s) => s.year === 2027);

/** The picker links to a sign's or planet's own page once it's in routes.ts, and to its
 * section here until then. */
function yourYearLinks(): YourYearLinks {
  const has = (path: string) => routes.some((r) => r.path === path);
  const signPath = (s: string) => `/astrology/signs/${s.toLowerCase()}`;
  const planetPath = (p: string) => `/astrology/planets/${p.toLowerCase()}`;
  const hasSignPages = SIGN_NAMES.every((s) => has(signPath(s)));
  const planets = Object.fromEntries(
    RULERS.map((p) => [p, has(planetPath(p)) ? `${planetPath(p)}#2027` : `#${p.toLowerCase()}`]),
  ) as Record<Planet, string>;
  return {
    hasSignPages,
    planets,
    signs: SIGN_NAMES.map((s) => (hasSignPages ? `${signPath(s)}#2027` : `#${s.toLowerCase()}-rising`)),
  };
}

function Band({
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
        "relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen scroll-mt-16 py-14 sm:py-20",
        className,
      )}
      style={bg ? { backgroundColor: bg } : undefined}
    >
      <Container className="px-5 sm:px-6">{children}</Container>
    </section>
  );
}

function H2({ children, className }: { children: ReactNode; className?: string }) {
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

const lede = "mt-4 max-w-2xl text-lg leading-relaxed text-slate-700";
const textLink =
  "inline-block py-1.5 text-sm font-medium text-slate-800 underline underline-offset-4 hover:text-slate-950";

/** The body of /astrology/2027. All of the reading is server-rendered; YearAheadRuntime
 * brings the wheel, the sign chart, the date list, and the video links to life. */
export function YearAheadPage() {
  const acts = Object.fromEntries(C.story.acts.map((a, i) => [`data-act${i}`, a.title]));

  return (
    <div data-ya-root="" {...acts} className="ya -mt-10 -mb-16">
      {/* HELLO */}
      <Band className={cn(gradient, "pt-8 sm:pt-10")}>
        <BreadcrumbSchema path={YEAR_AHEAD_PATH} />
        <nav aria-label="Breadcrumb" className="text-sm text-slate-300">
          <Link href="/" className="inline-block py-1 underline-offset-4 hover:underline">
            Home
          </Link>
          {" / "}
          <Link href="/astrology" className="inline-block py-1 underline-offset-4 hover:underline">
            Astrology
          </Link>
          {" / "}
          <span aria-current="page" className="font-medium text-white">2027</span>
        </nav>
        <h1 className="mt-6 max-w-4xl font-heading text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl">
          {C.h1}
        </h1>
        <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-slate-200">
          {C.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <nav aria-label="On this page" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {C.jumps.map((j) => (
              <li key={j.href}>
                <a
                  href={j.href}
                  className="flex min-h-11 items-center rounded-full border border-white/25 px-4 text-base font-medium text-white hover:border-[#d8b26e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8b26e]"
                >
                  {j.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Band>

      {/* YOUR PART */}
      <Band id="your-2027" bg="#ffffff">
        <H2>{C.picker.title}</H2>
        <div className="mb-7 mt-4 max-w-2xl space-y-4 text-lg leading-relaxed text-slate-700">
          {C.picker.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <YourYear links={yourYearLinks()} />
      </Band>

      {/* THE WHEEL */}
      <Band id="sky" bg="#1a2742" className="dk text-[#d5deea]">
        <div data-ya="sky" className="scroll-mt-20">
          <button type="button" data-ya="return" hidden className="mb-5">
            Back to where you were
          </button>
          <H2 className="text-white">{C.wheel.title}</H2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">{C.wheel.body}</p>
        </div>
        <Wheel from="2027-01-01" to="2027-12-31" />
      </Band>

      {/* THE SHORT VERSION AND THE DATES */}
      <Band id="dates" bg="#ffffff">
        <H2>{C.short.title}</H2>
        <div className="mt-4 max-w-2xl space-y-4 text-lg leading-relaxed text-slate-700">
          {C.short.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <h2 className="mt-14 font-heading text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
          {C.dates.title}
        </h2>
        <p className={lede}>{C.dates.body}</p>
        <table className="mt-6 w-full border-collapse text-left text-base">
          <caption className="sr-only">Key 2027 astrology dates, US Central time</caption>
          <thead className="sr-only sm:not-sr-only">
            <tr className="border-b border-slate-300 text-sm text-slate-600">
              <th scope="col" className="py-2 pr-6 font-medium">
                When
              </th>
              <th scope="col" className="py-2 font-medium">
                What
              </th>
            </tr>
          </thead>
          <tbody>
            {C.dates.rows.map((r) => (
              <tr
                key={r.when + r.what}
                className="block border-b border-slate-200 py-3 sm:table-row"
              >
                <td className="block sm:table-cell sm:w-[17rem] sm:py-3 sm:pr-6 sm:align-top">
                  <a
                    href="#sky"
                    data-go={r.go}
                    className="inline-block py-1 font-semibold text-slate-900 underline decoration-[#d8b26e] decoration-2 underline-offset-4"
                  >
                    {r.when}
                  </a>
                </td>
                <td className="block leading-relaxed text-slate-700 sm:table-cell sm:py-4">
                  <strong className="font-semibold text-slate-900">{r.what}.</strong> {r.more}.
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Band>

      {/* THE STORY */}
      <Band id="story" bg="#faf8f6" className="pt-2 sm:pt-6">
        <ReportOffer spot="wheel" />
        <H2>{C.story.title}</H2>
        <p className={lede}>{C.story.body}</p>
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <video
            data-ya="video"
            src="/videos/planets-2027.mp4"
            poster="/images/2027/planets-video.webp"
            width={720}
            height={1280}
            controls
            playsInline
            preload="none"
            aria-label="The planets in 2027: an animated video with music and words on screen. The full script is on this page."
            className="mx-auto aspect-[9/16] w-full max-w-[380px] rounded-2xl bg-[#151326] shadow-xl lg:sticky lg:top-24 lg:max-h-[calc(100vh-8rem)] lg:w-auto"
          />
          <div>
            {C.story.acts.map((act, ch) => (
              <section key={act.title} className={ch ? "mt-12" : undefined}>
                <h3 className="font-heading text-2xl font-black tracking-tight text-slate-900">
                  {act.title}
                </h3>
                {act.note ? (
                  <p className="mt-3 border-l-4 border-[#d8b26e] pl-4 text-lg leading-relaxed text-slate-800">
                    {act.note}
                  </p>
                ) : null}
                {SCENES.filter((s) => s.ch === ch).map((s) => (
                  <div key={s.id} className="mt-6">
                    <h4 className="text-lg font-semibold text-slate-900">{s.head}</h4>
                    <p className="mt-1 text-base leading-relaxed text-slate-700 sm:text-lg sm:leading-relaxed">
                      {s.text}
                    </p>
                    <p className="flex flex-wrap gap-x-5">
                      <a href="#story" data-watch={s.id} className={textLink}>
                        Watch at {startOf(s.id)}
                      </a>
                      {s.at ? (
                        <a href="#sky" data-go={s.id} className={textLink}>
                          See it on the wheel
                        </a>
                      ) : null}
                    </p>
                  </div>
                ))}
              </section>
            ))}
          </div>
        </div>
        <ReportOffer spot="story" />
      </Band>

      {/* RISING SIGNS */}
      <Band id="rising" bg="#ffffff">
        <H2>{C.rising.title}</H2>
        <div className="mt-4 max-w-2xl space-y-4 text-lg leading-relaxed text-slate-700">
          {C.rising.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {C.rising.links.map((l) => (
            <ArrowLink key={l.href} href={l.href}>
              {l.label}
            </ArrowLink>
          ))}
        </p>
        <nav aria-label="Rising signs" className="mt-6">
          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">
            {C.rising.signs.map((s) => (
              <li key={s.sign}>
                <a
                  href={`#${s.sign.toLowerCase()}-rising`}
                  className="flex min-h-11 items-center justify-center rounded-xl border border-slate-300 text-[15px] font-medium text-slate-900 hover:border-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d2a4a]"
                >
                  {s.sign}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-6 divide-y divide-slate-200">
          {C.rising.signs.map((s) => (
            <section
              key={s.sign}
              id={`${s.sign.toLowerCase()}-rising`}
              className="grid scroll-mt-20 gap-5 py-9 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-14"
            >
              <div>
                <h3 className="font-heading text-2xl font-black tracking-tight text-slate-900">
                  {s.sign} rising 2027
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate-700 sm:text-lg sm:leading-relaxed">
                  {s.text}
                </p>
                <p className="mt-3 text-lg font-semibold leading-relaxed text-slate-900">
                  {s.question}
                </p>
              </div>
              <dl className="self-start rounded-xl bg-[#eef1f5] p-5 text-[15px] leading-relaxed">
                <div>
                  <dt className="font-semibold text-slate-900">Your planet</dt>
                  <dd className="text-slate-700">
                    <a
                      href={`#${s.planet.replace("the ", "").toLowerCase()}`}
                      className="underline underline-offset-4"
                    >
                      {s.planet.replace("the", "The")}
                    </a>
                  </dd>
                </div>
                {landing(SIGN_NAMES.indexOf(s.sign)).map((l) => (
                  <div key={l.label} className="mt-2">
                    <dt className="font-semibold text-slate-900">{l.label}</dt>
                    <dd className="text-slate-700">{l.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
        <ReportOffer spot="rising" />
      </Band>

      {/* THE PLANETS */}
      <Band id="planets" bg="#eef1f5">
        <H2>{C.planets.title}</H2>
        <p className={lede}>{C.planets.body}</p>
        <p className="mt-3">
          <ArrowLink href="#your-2027">{C.picker.fromPlanets}</ArrowLink>
        </p>
        <div className="mt-4 divide-y divide-slate-300">
          {C.planets.list.map((p) => (
            <section
              key={p.name}
              id={p.name.toLowerCase()}
              className="grid scroll-mt-20 gap-5 py-9 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-14"
            >
              <div>
                <h3 className="font-heading text-2xl font-black tracking-tight text-slate-900">
                  {p.title}
                </h3>
                {p.text.map((t) => (
                  <p
                    key={t}
                    className="mt-3 text-base leading-relaxed text-slate-700 sm:text-lg sm:leading-relaxed"
                  >
                    {t}
                  </p>
                ))}
              </div>
              <dl className="self-start rounded-xl bg-white p-5 text-[15px] leading-relaxed">
                <div>
                  <dt className="font-semibold text-slate-900">Your planet if you&apos;re</dt>
                  <dd className="text-slate-700">{p.rules}</dd>
                </div>
                <div className="mt-2">
                  <dt className="font-semibold text-slate-900">This year&apos;s lesson</dt>
                  <dd className="text-slate-700">{p.lesson}</dd>
                </div>
                <div className="mt-2">
                  <dt className="font-semibold text-slate-900">Something to think about</dt>
                  <dd className="text-slate-700">{p.question}</dd>
                </div>
              </dl>
            </section>
          ))}
        </div>
        <p className="max-w-3xl text-base leading-relaxed text-slate-700">{C.planets.outer}</p>
      </Band>

      {/* RETROGRADES AND ECLIPSES */}
      <Band id="retrogrades" bg="#ffffff">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
          {[C.retro, C.eclipses].map((t) => (
            <div
              key={t.title}
              id={t === C.eclipses ? "eclipses" : undefined}
              className="scroll-mt-20"
            >
              <H2 className="text-2xl sm:text-3xl">{t.title}</H2>
              <p className="mt-4 text-base leading-relaxed text-slate-700">{t.body}</p>
              <table className="mt-5 w-full border-collapse text-left text-[15px] leading-snug">
                <thead>
                  <tr className="border-b border-slate-300 text-sm text-slate-600">
                    {(t === C.retro ? ["Planet", "When", "Signs"] : ["When", "What", "Where"]).map(
                      (h) => (
                        <th key={h} scope="col" className="py-2 pr-3 font-medium">
                          {h}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {t.rows.map((r) => (
                    <tr key={r.join()} className="border-b border-slate-200 align-top">
                      <th scope="row" className="py-3 pr-3 font-semibold text-slate-900">
                        {r[0]}
                      </th>
                      <td className="py-3 pr-3 text-slate-700">{r[1]}</td>
                      <td className="py-3 text-slate-700">{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-base leading-relaxed text-slate-700">{t.after}</p>
              {"link" in t ? (
                <p className="mt-3">
                  <ArrowLink href={t.link.href}>{t.link.label}</ArrowLink>
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </Band>

      {/* THE WHOLE CALENDAR */}
      <Band id="calendar" bg="#1a2742" className="dk text-[#d5deea]">
        <H2 className="text-white">{C.calendar.title}</H2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">{C.calendar.body}</p>
        <div className="-mx-5 mt-5 overflow-x-auto px-5 pb-2 sm:-mx-6 sm:px-6">
          <div data-ya="bars" className="bars" />
        </div>
        <h3 className="mt-14 font-heading text-2xl font-black text-white">
          {C.calendar.listTitle}
        </h3>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed">{C.calendar.listBody}</p>
        <div data-ya="filters" className="mt-5 flex flex-wrap gap-2" />
        <p data-ya="count" role="status" className="mt-3 text-sm" />
        <div data-ya="list" className="list" />
      </Band>

      {/* THE SEASONS: one link per sign page, in the order they come up in 2027. */}
      <Band bg="#eef1f5">
        <H2>One season at a time</H2>
        <p className={lede}>
          Each zodiac sign has a page of its own, with what the sign means, some people you might know who have it, and
          what its 2027 season is bringing. The next one&apos;s always a good place to start.
        </p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SEASONS_2027.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/astrology/signs/${s.slug}#2027`}
                className="flex min-h-14 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 hover:border-slate-400"
              >
                <span aria-hidden className="text-2xl text-[#2d2a4a]">{s.glyph}</span>
                <span>
                  <span className="block font-semibold text-slate-900">{s.name} season</span>
                  <span className="block text-sm text-slate-600">{s.range}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Band>

      {/* QUESTIONS AND CREDITS */}
      <Band id="questions" bg="#faf8f6">
        <div className="mx-auto max-w-3xl">
          <H2>{C.faqTitle}</H2>
          <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
            {C.faq.map((f) => (
              <div key={f.id} className="py-6">
                <h3 className="text-lg font-semibold text-slate-900">{f.question}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-700">{f.answer}</p>
              </div>
            ))}
          </div>
          <h2 className="mt-14 font-heading text-2xl font-black tracking-tight text-slate-900">
            {C.how.title}
          </h2>
          <div className="mt-3 space-y-4 text-base leading-relaxed text-slate-700">
            {C.how.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p>
              {C.how.credit.before}
              <a
                href={C.how.credit.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-slate-900 underline underline-offset-4"
              >
                {C.how.credit.label}
              </a>
              .
            </p>
          </div>
        </div>
      </Band>

      <Band className={cn(gradient, "py-16 sm:py-24")}>
        <ClosingOffer />
      </Band>
      <YearAheadRuntime from="2027-01-01" to="2027-12-31" />
    </div>
  );
}
