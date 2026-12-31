// Checks the planet pages' dates: every sign change or retrograde named in a `dates` list in
// src/lib/content/planets/*.ts has to match src/lib/content/planets/sky.ts, and no year may
// be missing from either. Run it with `npm run check:planets` after changing a date.
import fs from "node:fs";

const dir = "src/lib/content/planets";
const sky = fs.readFileSync(`${dir}/sky.ts`, "utf8");
const block = (text, start, indent) => {
  const from = text.indexOf(start);
  return from < 0 ? "" : text.slice(from, text.indexOf(`\n${indent}}`, from) + 1);
};

let checked = 0;
let bad = 0;
const fail = (message) => {
  bad++;
  console.error(message);
};

for (const planet of ["sun", "mercury", "venus", "mars", "jupiter", "saturn", "moon"]) {
  const copy = fs.readFileSync(`${dir}/${planet}.ts`, "utf8");
  const years = [...copy.matchAll(/^ {6}year: (\d{4}),/gm)].map((m) => m[1]);
  if (years.join() !== [...years].sort().reverse().join()) fail(`${planet}: years aren't newest first`);
  for (const year of years) {
    const yearSky = block(sky, `  ${year}: {`, "  ");
    if (!yearSky) fail(`${planet}: no ${year} in sky.ts`);
    if (planet === "moon") continue;
    const track = block(yearSky, `    ${planet}: {`, "    ");
    const enters = new Map([...track.matchAll(/sign: "(\w+)", from: "([\d-]+)"/g)].map((m) => [m[2], m[1]]));
    const retro = new Set([...track.matchAll(/from: "([\d-]+)", to: "([\d-]+)"/g)].map((m) => `${m[1]} ${m[2]}`));
    const rows = copy.matchAll(new RegExp(`date: "(${year}-[\\d-]+)"(?:, end: "([\\d-]+)")?, text: "([^"]+)"`, "g"));
    for (const [, date, end, text] of rows) {
      checked++;
      if (/retrograde/i.test(text) && end) {
        if (!retro.has(`${date} ${end}`)) fail(`${planet}: ${date} to ${end} isn't a retrograde (${text})`);
      } else if (end || /enter/i.test(text)) {
        const sign = text.match(/\b(?:in|In|Enters|Entered) (\w+)/)?.[1];
        if (enters.get(date) !== sign) fail(`${planet}: doesn't enter ${sign} on ${date} (${text})`);
        if (end && !enters.has(end)) fail(`${planet}: doesn't change signs on ${end} (${text})`);
      }
    }
  }
}
console.log(`${checked} dates read, ${bad} problems.`);
process.exit(bad ? 1 : 0);
