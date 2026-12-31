import type { PlanetContent, PlanetSlug } from "./types";
import { sun } from "./sun";
import { moon } from "./moon";
import { mercury } from "./mercury";
import { venus } from "./venus";
import { mars } from "./mars";
import { jupiter } from "./jupiter";
import { saturn } from "./saturn";

export type { LabeledText, PlanetContent, PlanetSlug, PlanetYear } from "./types";
export { SKY } from "./sky";

/** The seven traditional planets, in the order the pages list them. */
export const PLANETS: PlanetContent[] = [sun, moon, mercury, venus, mars, jupiter, saturn];

export function getPlanet(slug: PlanetSlug): PlanetContent {
  const planet = PLANETS.find((p) => p.slug === slug);
  if (!planet) throw new Error(`No planet page for "${slug}".`);
  return planet;
}

/** "Mercury", "the Sun": the name inside a sentence. */
export const inSentence = (planet: PlanetContent) => planet.name.replace(/^The /, "the ");

export const planetTitle = (planet: PlanetContent) =>
  `${planet.name} in Astrology: Meaning, Signs, and ${planet.years[0].year}`;

export const planetDescription = (planet: PlanetContent) =>
  [planet.description, planet.years[0].search].filter(Boolean).join(" ");
