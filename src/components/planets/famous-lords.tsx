import { LiveLink } from "@/components/planets/rich";
import { shortDate } from "@/components/planets/year-sky";
import { inSentence, PLANETS, type PlanetContent } from "@/lib/content/planets";
import { PEOPLE, type Person, type PersonId } from "@/lib/content/planets/people";
import { SIGNS } from "@/lib/zodiac";

/** Whole sign annual profections: age 0 is the rising sign, and each birthday moves one sign on. */
function lordAt(person: Person, age: number) {
  const sign = SIGNS[(SIGNS.indexOf(person.rising) + age) % 12];
  return PLANETS.find((p) => p.dignity.home.includes(sign))!;
}

const short = (planet: PlanetContent) => planet.name.replace(/^The /, "");

function when(person: Person, planet: PlanetContent, year: number) {
  const turning = year - Number(person.born.slice(0, 4));
  const before = lordAt(person, turning - 1);
  const after = lordAt(person, turning);
  const birthday = `turning ${turning} on ${shortDate(person.born, true)}`;
  const name = inSentence(planet).replace(/^t/, "T");
  if (before === planet && after === planet) return `${name} all year, before and after ${birthday}.`;
  if (before === planet) return `${name} until ${birthday}, and then ${inSentence(after)}.`;
  if (after === planet) return `${name} after ${birthday}, and ${inSentence(before)} until then.`;
  throw new Error(`${person.name} doesn't have ${planet.name} as a Time Lord in ${year}.`);
}

/** A few famous people who have this planet as their Time Lord in this year. The Time Lords
 * are counted here, and the build fails if somebody is listed under the wrong planet. */
export function FamousLords({
  planet,
  year,
  people,
}: {
  planet: PlanetContent;
  year: number;
  people: PersonId[];
}) {
  return (
    <div className="mt-10 rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      <h3 className="font-heading text-xl font-bold text-slate-900">
        {`Famous people with a ${short(planet)} year in ${year}`}
      </h3>
      <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-700">
        {`If ${inSentence(planet)} has you for any part of ${year}, you've got some company. Your Time Lord changes on your birthday, so most people have one planet before it and another one after.`}
      </p>
      <ul className="mt-5 grid gap-5 md:grid-cols-3 md:gap-8">
        {people.map((id) => {
          const person: Person = PEOPLE[id];
          return (
            <li key={id} className="border-l-4 border-[#d8b26e] pl-4 text-base leading-snug text-slate-700">
              <span className="block text-lg font-semibold text-slate-900">{person.name}</span>
              <span className="block text-slate-600">
                {`${person.as}, `}
                <LiveLink href={`/astrology/signs/${person.rising.toLowerCase()}`}>
                  {`${person.rising} rising`}
                </LiveLink>
              </span>
              <span className="mt-2 block">{when(person, planet, year)}</span>
            </li>
          );
        })}
      </ul>
      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-600">
        {`I'm only counting birthdays here, so this isn't a reading of anybody's year. The rising signs come from birth certificates or birth records, which astrologers rate AA. `}
        <a href="#time-lord" className="font-medium text-slate-900 underline underline-offset-4 hover:text-[#3d3a6b]">
          {`Here's what a ${short(planet)} year tends to be about`}
        </a>
        .
      </p>
    </div>
  );
}
