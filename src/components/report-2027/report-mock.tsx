import Image from "next/image";
import { YearWheel } from "@/components/report-2027/year-wheel";

function Lines({ widths }: { widths: string[] }) {
  return (
    <div className="mt-2 space-y-1.5">
      {widths.map((w, i) => (
        <span key={i} className="block h-1.5 rounded-full bg-slate-200" style={{ width: w }} />
      ))}
    </div>
  );
}

// Drawn at random by script from the site's own Rider-Waite-Smith scans. The
// 1909 art is in the public domain. They're examples and say so on the page.
const EXAMPLE_CARDS = [
  { src: "/images/2027/card-king-of-cups.webp" },
  { src: "/images/2027/card-eight-of-wands.webp" },
  { src: "/images/2027/card-eight-of-swords.webp" },
];

/** A picture of the report's layout. It shows the parts, with lines where the
 * writing goes, so it never passes for a real client's report. */
export function ReportMock() {
  return (
    <div
      role="img"
      aria-label="The layout of the report: your rising sign's 2027, three example tarot cards (the King of Cups, the Eight of Wands, and the Eight of Swords), and your two themes on a wheel of twelve houses"
      className="mx-auto w-full max-w-sm rounded-lg bg-white p-6 text-slate-900 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.6)] sm:p-7"
    >
      <p className="font-heading text-2xl font-black tracking-tight">Your 2027</p>
      <p className="text-xs text-slate-500">Written by Tyler Martin, Ordinary Mystic</p>

      <p className="mt-5 text-sm font-semibold">Your rising sign&apos;s year</p>
      <Lines widths={["100%", "94%", "98%", "62%"]} />

      <p className="mt-5 text-sm font-semibold">Your three cards</p>
      <div className="mt-2 grid grid-cols-3 gap-2.5">
        {EXAMPLE_CARDS.map((c) => (
          <Image
            key={c.src}
            src={c.src}
            alt=""
            width={330}
            height={570}
            className="w-full rounded-md shadow-md ring-1 ring-slate-300"
            priority
          />
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-600">Example cards. I pull yours when you order.</p>

      <div className="mt-5 grid grid-cols-[1fr_6.5rem] items-center gap-4">
        <div>
          <p className="text-sm font-semibold">Your two themes</p>
          <Lines widths={["100%", "88%", "96%", "54%"]} />
        </div>
        <YearWheel tone="light" lit={[9, 10]} />
      </div>
    </div>
  );
}
