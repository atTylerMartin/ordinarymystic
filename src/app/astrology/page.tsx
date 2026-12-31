import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ElementGrid } from "@/components/astrology/element-grid";
import { ArrowLink } from "@/components/page-parts";
import { pageMetadata } from "@/lib/metadata";
import { hasRoute } from "@/lib/routes";

export const metadata = pageMetadata("/astrology");

// Each branch shows up here once its index page is registered in routes.ts.
const BRANCHES = [
  {
    href: "/astrology/2027",
    title: "The year ahead: 2027",
    body: "What the planets are doing all year, told as one story, with a wheel you can move to any day.",
  },
  {
    href: "/astrology/signs",
    title: "The twelve signs",
    body: "What each sign means as a Sun, Moon, or rising sign, who has it, and what its season brings this year.",
  },
  {
    href: "/astrology/planets",
    title: "The planets",
    body: "The seven planets you can see without a telescope, what each one stands for, and what it's up to this year.",
  },
  {
    href: "/astrology/houses",
    title: "The houses",
    body: "The twelve parts of life a chart is divided into.",
  },
];

const START = [
  { href: "/guides/why-birth-time#find-your-rising-sign", label: "How to find your rising sign" },
  { href: "/guides/how-to-get-started", label: "How to get started" },
  { href: "/guides/why-birth-time", label: "Why your birth time matters" },
  { href: "/guides/how-to-read-a-birth-chart", label: "How to read a birth chart" },
  { href: "/guides/what-the-houses-actually-describe", label: "What the houses describe" },
  { href: "/guides/why-sun-signs-arent-useless", label: "Why Sun signs aren't useless" },
];

export default function AstrologyPage() {
  return (
    <div className="space-y-10">
      <header>
        <Breadcrumbs path="/astrology" />
        <h1 className="font-heading text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">Astrology, without the woo</h1>
        <div className="mt-3 max-w-3xl space-y-3 text-base leading-relaxed text-slate-700">
          <p>
            I think of astrology as a really old way of paying attention to time. It won&apos;t tell you what&apos;s going to
            happen to you, and I&apos;d be careful with anybody who says it will. What it can do is give you some words for the
            season you&apos;re in, and a few good questions to ask while you&apos;re in it.
          </p>
          <p>
            I use Hellenistic astrology here, which is the older style, with seven planets and whole sign houses. You
            don&apos;t need to know any of that to start.
          </p>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-2" aria-label="Where to go">
        {BRANCHES.filter((b) => hasRoute(b.href)).map((b) => (
          <Link key={b.href} href={b.href} className="group rounded-2xl border border-slate-200 bg-white p-6 hover:border-slate-400">
            <h2 className="font-heading text-xl font-bold text-slate-900 group-hover:underline underline-offset-4">{b.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{b.body}</p>
          </Link>
        ))}
      </section>

      <section className="max-w-3xl space-y-3">
        <h2 className="font-heading text-2xl font-black tracking-tight text-slate-900">Jump to a sign</h2>
        <ElementGrid />
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-2xl font-black tracking-tight text-slate-900">If you&apos;re new to this</h2>
        <ul className="space-y-2">
          {START.map((s) => (
            <li key={s.href}>
              <ArrowLink href={s.href}>{s.label}</ArrowLink>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
