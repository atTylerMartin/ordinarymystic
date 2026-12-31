import "@/components/year-ahead/year-ahead.css";

/** The interactive wheel with its slider, date controls, the card for the current moment, and
 * where everybody is. It needs a `ya` ancestor with `data-ya-root`, a `dk` section around it
 * for the dark buttons, and YearAheadRuntime with the same dates. `from` and `to` are the
 * first and last day on the slider, YYYY-MM-DD. */
export function Wheel({ from, to }: { from: string; to: string }) {
  const days = Math.round((Date.parse(to) - Date.parse(from)) / 864e5) + 1;
  const wholeYear = from.endsWith("-01-01") && to.endsWith("-12-31");
  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-10">
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p data-ya="date" className="font-heading text-3xl font-black text-white sm:text-4xl">
            January 1
          </p>
          <p data-ya="clock" className="text-[15px]" />
        </div>
        <canvas
          data-ya="wheel"
          className="wheel"
          role="img"
          aria-label="Zodiac wheel with Earth in the center and every planet in its sign for the chosen day"
        />
        <div className="scrub">
          <div data-ya="dots" className="dots" />
          <input
            data-ya="day"
            type="range"
            min={0}
            max={days - 1}
            step={1}
            defaultValue={0}
            aria-label="Day"
          />
        </div>
        {wholeYear ? (
          <div aria-hidden className="-mt-1.5 grid grid-cols-12 px-3.5 text-center text-[13px]">
            {[..."JFMAMJJASOND"].map((m, i) => (
              <span key={i}>{m}</span>
            ))}
          </div>
        ) : null}
        <div className="mt-3 grid grid-cols-[1fr_96px_1fr] gap-2 [&_button]:px-2">
          <button type="button" data-ya="prev">
            Previous
          </button>
          <button type="button" data-ya="play" className="play">
            Play
          </button>
          <button type="button" data-ya="next">
            Next
          </button>
        </div>
      </div>
      <div className="grid min-w-0 content-start gap-5">
        <article className="grid content-start gap-2.5 border-b border-[rgba(159,179,214,.24)] pb-5">
          <p data-ya="card-act" className="text-[15px] font-semibold text-[#d8b26e]" />
          <h3
            data-ya="card-head"
            className="font-heading text-xl font-black leading-tight text-white"
          />
          <p data-ya="card-facts" className="text-[15px] text-white" />
          <p data-ya="card-text" className="text-base leading-relaxed" />
        </article>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" data-ya="back" aria-label="One day back">
            − 1 day
          </button>
          <button type="button" data-ya="forward" aria-label="One day forward">
            + 1 day
          </button>
          <input data-ya="pick" type="date" min={from} max={to} aria-label="Pick a date" />
          <button type="button" data-ya="today" hidden>
            Today
          </button>
          <select data-ya="speed" defaultValue="5" aria-label="Playing speed">
            <option value="1.5">Slow play</option>
            <option value="5">Medium play</option>
            <option value="14">Fast play</option>
          </select>
          <button type="button" data-ya="paths" aria-pressed="false">
            Show every path
          </button>
        </div>
        <div>
          <h3 className="font-heading text-xl font-black text-white">Where everybody is</h3>
          <p data-ya="now" className="now mt-1.5 min-h-[3.1em] text-[15px]" />
          <ul data-ya="positions" className="positions grid grid-cols-2 gap-x-4" />
        </div>
      </div>
    </div>
  );
}
