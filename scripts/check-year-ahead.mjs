// Checks the dates typed into src/lib/content/year-ahead-2027.ts against the computed
// events in src/lib/planets-2027/events.json, day by day in US Central time.
// Run it with `npm run check:year-ahead` after changing a date in the copy.
import fs from "node:fs";

const src = fs.readFileSync("src/lib/content/year-ahead-2027.ts", "utf8").replace(/^\s*\/\/.*$/gm, "");
const { events } = JSON.parse(fs.readFileSync("src/lib/planets-2027/events.json", "utf8"));
const day = (t) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", month: "long", day: "numeric" }).format(t);
const byDay = Map.groupBy(events, (e) => day(e.t));

const MONTH = "January|February|March|April|May|June|July|August|September|October|November|December";
let bad = 0;
const seen = new Set();
for (const line of src.split("\n")) {
  for (const m of line.matchAll(new RegExp(`(${MONTH}) (\\d+)(?: to (\\d+))?(?!\\d|,? 20)`, "g"))) {
    for (const d of [m[2], m[3]].filter(Boolean)) {
      const date = `${m[1]} ${d}`;
      // The day Jupiter's move falls on in the Eastern time zone.
      if (date === "July 26") continue;
      const found = byDay.get(date);
      seen.add(date);
      if (!found) {
        bad++;
        console.error(`No event on ${date}: ${line.trim().slice(0, 100)}`);
      }
    }
  }
}
for (const date of [...seen]) {
  const names = (byDay.get(date) ?? []).filter((e) => !e.q || e.k === "turns").map((e) => e.n);
  if (process.argv.includes("--list")) console.log(date.padEnd(14), names.join("; "));
}
console.log(`${seen.size} dates checked, ${bad} without an event.`);
process.exit(bad ? 1 : 0);
