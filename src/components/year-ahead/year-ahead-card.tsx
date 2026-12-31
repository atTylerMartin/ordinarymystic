import Link from "next/link";

/** The dark card that points to the free 2027 guide, on the home page and /guides. */
export function YearAheadCard({ title, body }: { title: string; body: string }) {
  return (
    <Link href="/astrology/2027" className="group block">
      <div className="rounded-2xl bg-gradient-to-br from-[#151326] to-[#213752] p-6 text-white sm:p-8">
        <h2 className="font-heading text-2xl font-black tracking-tight underline-offset-4 group-hover:underline">
          {title}
        </h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-200">{body}</p>
      </div>
    </Link>
  );
}
