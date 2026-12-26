import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronDown } from "lucide-react";
import { Container } from "@/components/container";
import { ArrowLink } from "@/components/page-parts";
import { OfferNote, Price } from "@/components/report-2027/offer";
import { OrderButton, WhileOpen } from "@/components/report-2027/order-button";
import { ReportMock } from "@/components/report-2027/report-mock";
import { StickyOrder } from "@/components/report-2027/sticky-order";
import { ThemeFinder } from "@/components/report-2027/theme-finder";
import { YearWheel } from "@/components/report-2027/year-wheel";
import { Stars } from "@/components/stars";
import { REPORT_PAGE as C } from "@/lib/content/report-2027";
import { cn } from "@/lib/utils";

function Band({
  children,
  className,
  bg,
}: {
  children: ReactNode;
  className?: string;
  bg?: string;
}) {
  return (
    <section
      className={cn(
        "relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen py-14 sm:py-20",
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

const gradient = "bg-gradient-to-br from-[#151326] via-[#1a2742] to-[#213752]";

/** The body of /2027 and /2027/friends. `thanks` is the friends page's callout,
 * and wrapping the page in `OfferProvider` changes its price and checkout. */
export function ReportPage({ thanks }: { thanks?: { title: string; body: string } }) {
  return (
    <div className="-mt-10 -mb-16">
      {/* HERO */}
      <Band className={cn(gradient, "pt-10 sm:pt-16")}>
        {thanks ? (
          <WhileOpen>
            <aside className="mb-10 rounded-2xl border border-[#d8b26e]/60 bg-white/5 p-5 sm:p-6">
              <p className="font-heading text-xl font-bold tracking-tight text-[#d8b26e] sm:text-2xl">
                {thanks.title}
              </p>
              <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-100 sm:text-lg">
                {thanks.body}
              </p>
            </aside>
          </WhileOpen>
        ) : null}
        <div className="grid items-center gap-12 lg:grid-cols-[6fr_5fr]">
          <div data-order-spot>
            <p className="text-base font-medium text-slate-300">{C.name}</p>
            <h1 className="mt-3 font-heading text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl">
              {C.h1}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-200">{C.lede}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <OrderButton onDark className="w-full sm:w-auto" />
              <WhileOpen>
                <p className="font-heading text-3xl font-black text-white">
                  <Price wasClassName="mr-1 text-2xl font-semibold text-slate-300" />
                </p>
              </WhileOpen>
            </div>
            <p className="mt-4 text-sm text-slate-300">
              <WhileOpen fallback={C.offer.closed}><OfferNote /></WhileOpen>
            </p>
          </div>
          <ReportMock />
        </div>
      </Band>

      {/* WHO IS TALKING */}
      <Band bg="#ffffff" className="py-8 sm:py-10">
        <div className="mx-auto flex max-w-3xl items-start gap-4 sm:items-center sm:gap-6">
          <Image
            src="/images/2027/tyler.jpg"
            alt="Tyler Martin smiling in downtown Tulsa"
            width={640}
            height={640}
            className="h-24 w-24 shrink-0 rounded-full object-cover sm:h-32 sm:w-32"
          />
          <p className="text-base leading-relaxed text-slate-700 sm:text-lg">
            {thanks ? C.intro : `${C.intro} ${C.introDigitalTarot}`}
          </p>
        </div>
      </Band>

      {/* TRY IT */}
      <Band bg="#eef1f5">
        <ThemeFinder />
      </Band>

      {/* WHAT YOU GET */}
      <Band bg="#faf8f6">
        <H2>{C.gets.title}</H2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-700">{C.gets.body}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-[2fr_3fr]">
          <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <p className="text-sm font-medium text-slate-600">{C.gets.one.label}</p>
            <h3 className="mt-1 font-heading text-2xl font-bold tracking-tight text-slate-900">
              {C.gets.one.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-slate-700">{C.gets.one.body}</p>
            <p className="mt-auto pt-6 text-sm leading-relaxed text-slate-600">{C.gets.one.note}</p>
          </div>
          <div className={cn("flex flex-col rounded-2xl p-6 text-white sm:p-8", gradient)}>
            <p className="text-sm font-medium text-slate-300">{C.gets.two.label}</p>
            <h3 className="mt-1 font-heading text-2xl font-bold tracking-tight">{C.gets.two.title}</h3>
            <ul className="mt-4 space-y-3">
              {C.gets.two.items.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed text-slate-100">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#d8b26e]" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-6 text-sm text-slate-300">{C.gets.two.note}</p>
          </div>
        </div>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h3 className="font-heading text-xl font-bold tracking-tight text-slate-900">
            {C.gets.noTime.title}
          </h3>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-700">{C.gets.noTime.body}</p>
          <p className="mt-3">
            <ArrowLink href={C.gets.noTime.link.href}>{C.gets.noTime.link.label}</ArrowLink>
          </p>
        </div>
      </Band>

      {/* WHO IT IS FOR */}
      <Band bg="#ffffff">
        <div className="grid gap-8 md:grid-cols-[5fr_6fr] md:gap-14">
          <div>
            <H2>{C.fit.title}</H2>
            <ul className="mt-6 space-y-4">
              {C.fit.yes.map((line) => (
                <li key={line} className="flex gap-3 text-lg leading-relaxed text-slate-800">
                  <Check className="mt-1.5 h-5 w-5 shrink-0 text-[#213752]" aria-hidden />
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Image
              src="/images/2027/reading.jpg"
              alt="Tyler holding up a tarot card at an in-person reading, with two guests across the table"
              width={1136}
              height={852}
              className="w-full rounded-2xl object-cover"
            />
            <p className="mt-2 text-sm text-slate-600">{C.fit.caption}</p>
            <p className="mt-5 text-base leading-relaxed text-slate-700">{C.fit.no}</p>
            <p className="mt-3">
              <ArrowLink href={C.fit.link.href}>{C.fit.link.label}</ArrowLink>
            </p>
          </div>
        </div>
      </Band>

      {/* THE METHOD */}
      <Band className={gradient}>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <H2 className="text-white">{C.method.title}</H2>
            {C.method.body.map((p) => (
              <p key={p} className="mt-5 text-lg leading-relaxed text-slate-200">{p}</p>
            ))}
            <YearWheel lit={[9, 10]} className="mt-10 hidden max-w-[17rem] lg:block" />
          </div>
          <div>
            <ol className="relative space-y-8 border-l border-[#d8b26e]/60 pl-7">
              {C.method.steps.map((s) => (
                <li key={s.when} className="relative">
                  <span
                    aria-hidden
                    className="absolute top-2 -left-[2.06rem] h-3 w-3 rounded-full bg-[#d8b26e]"
                  />
                  <h3 className="font-heading text-xl font-bold text-white">{s.when}</h3>
                  <p className="mt-1.5 text-base leading-relaxed text-slate-200">{s.what}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-lg font-medium leading-relaxed text-white">{C.method.close}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {C.method.note} History:{" "}
              <a
                href={C.method.source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-white"
              >
                {C.method.source.label}
              </a>
              .
            </p>
          </div>
        </div>
      </Band>

      {/* REVIEWS */}
      <Band bg="#f3eee9">
        <H2>{C.reviews.title}</H2>
        <p className="mt-4 max-w-2xl text-base text-slate-700">{C.reviews.note}</p>
        <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
          {C.reviews.items.map((r) => (
            <figure key={r.name} className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
              <Stars rating={5} />
              <blockquote className="mt-4 text-lg leading-relaxed text-slate-800">“{r.body}”</blockquote>
              <figcaption className="mt-5 text-base font-semibold text-slate-900">
                {r.name}
                <span className="block text-sm font-normal text-slate-600">{r.about}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-6">
          <ArrowLink href="/testimonials">{C.reviews.more}</ArrowLink>
        </p>
      </Band>

      {/* HOW IT WORKS + THE OFFER */}
      <Band bg="#faf8f6">
        <div className="grid items-start gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div>
            <H2>{C.how.title}</H2>
            <ol className="mt-6 space-y-6">
              {C.how.steps.map((s, i) => (
                <li key={s.title} className="flex gap-5">
                  <span
                    aria-hidden
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#2d2a4a] font-bold text-white"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="pt-1.5 text-lg font-semibold text-slate-900">{s.title}</h3>
                    <p className="mt-1 text-base leading-relaxed text-slate-700">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div
            data-order-spot
            className="rounded-2xl border-2 border-[#213752] bg-white p-6 shadow-lg sm:p-8"
          >
            <p className="text-lg font-semibold text-slate-900">{C.name}</p>
            <WhileOpen fallback={<p className="mt-3 text-base text-slate-700">{C.offer.closed}</p>}>
              <p className="mt-1 font-heading text-5xl font-black tracking-tight text-slate-900">
                <Price wasClassName="mr-1 text-3xl font-semibold text-slate-500" />
              </p>
              <ul className="mt-5 space-y-2.5">
                {C.offer.items.map((item) => (
                  <li key={item} className="flex gap-3 text-base text-slate-700">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#213752]" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </WhileOpen>
            <WhileOpen>
              <p className="mt-5 rounded-xl bg-[#eef1f5] p-4 text-sm leading-relaxed text-slate-700">
                {C.offer.noTime}
              </p>
            </WhileOpen>
            <OrderButton className="mt-5 w-full" />
            <WhileOpen>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {C.offer.refund} {C.offer.pay}{" "}
                <Link href="/terms" className="underline underline-offset-4 hover:text-slate-900">Terms</Link>{" "}
                and{" "}
                <Link href="/privacy" className="underline underline-offset-4 hover:text-slate-900">privacy</Link>.
              </p>
            </WhileOpen>
          </div>
        </div>
      </Band>

      {/* QUESTIONS */}
      <Band bg="#ffffff">
        <div className="mx-auto max-w-3xl">
          <H2>{C.faqTitle}</H2>
          <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
            {C.faq.map((f, i) => (
              <details key={f.id} className="group" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                    aria-hidden
                  />
                </summary>
                <p className="pb-5 text-base leading-relaxed text-slate-700">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Band>

      {/* LAST CALL */}
      <Band className={cn(gradient, "py-16 sm:py-24")}>
        <div data-order-spot className="mx-auto max-w-2xl text-center">
          <H2 className="text-white">{C.final.title}</H2>
          <p className="mt-4 text-lg leading-relaxed text-slate-200">{C.final.body}</p>
          <OrderButton onDark className="mt-8 w-full sm:w-auto" />
          <p className="mt-4 text-sm text-slate-300">
            <WhileOpen fallback={C.offer.closed}>
              <Price />. <OfferNote />
            </WhileOpen>
          </p>
        </div>
      </Band>

      <StickyOrder />
    </div>
  );
}
