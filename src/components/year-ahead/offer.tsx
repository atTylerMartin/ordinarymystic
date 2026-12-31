import { buttonVariants } from "@/components/button";
import { WhileOpen } from "@/components/report-2027/while-open";
import { TrackedLink } from "@/components/tracked-link";
import { YEAR_AHEAD } from "@/lib/content/year-ahead-2027";
import { cn } from "@/lib/utils";

const O = YEAR_AHEAD.offers;
const look = cn(
  buttonVariants({ size: "lg" }),
  "h-12 w-full shrink-0 px-6 font-semibold sm:w-auto",
);

/** One mention of the $27 report. All of them take themselves down when the sale ends. */
export function ReportOffer({ spot }: { spot: "wheel" | "story" | "rising" }) {
  const copy = O[spot];
  return (
    <WhileOpen>
      <aside
        aria-label="The 2027 report"
        className="my-12 flex flex-col gap-5 rounded-2xl border-2 border-[#d8b26e] bg-white p-6 sm:p-8 md:flex-row md:items-center md:gap-10"
      >
        <div className="md:flex-1">
          <p className="font-heading text-2xl font-black tracking-tight text-slate-900">
            {copy.title}
          </p>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-700">{copy.body}</p>
        </div>
        <div className="md:text-center">
          <TrackedLink
            href="/2027"
            event={{ type: "link_tap", label: `year-ahead-${spot}` }}
            className={look}
          >
            {O.cta}
          </TrackedLink>
          <p className="mt-2 text-sm text-slate-600 md:mx-auto md:max-w-[15rem]">{O.note}</p>
        </div>
      </aside>
    </WhileOpen>
  );
}

function Closing({
  title,
  body,
  cta,
  href,
  note,
  label,
}: {
  title: string;
  body: string;
  cta: string;
  href: string;
  note?: string;
  label: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="font-heading text-3xl font-black tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-slate-200">{body}</p>
      <TrackedLink
        href={href}
        event={{ type: "link_tap", label }}
        className={cn(
          look,
          "mt-8 h-14 bg-white text-[#151326] hover:bg-slate-100 focus-visible:ring-white focus-visible:ring-offset-[#151326] sm:px-8",
        )}
      >
        {cta}
      </TrackedLink>
      {note ? <p className="mt-4 text-sm text-slate-300">{note}</p> : null}
    </div>
  );
}

/** The last band: the report while it's on sale, and recorded readings the rest of the year. */
export function ClosingOffer() {
  return (
    <WhileOpen fallback={<Closing {...O.after} label="year-ahead-after" />}>
      <Closing {...O.final} cta={O.cta} note={O.note} href="/2027" label="year-ahead-final" />
    </WhileOpen>
  );
}
