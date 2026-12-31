import type { Metadata } from "next";
import { PlanetPage } from "@/components/planets/planet-page";
import { AstrologyArticleSchema } from "@/components/structured-data";
import { getPlanet, PLANETS, type PlanetSlug } from "@/lib/content/planets";
import { pageMetadata } from "@/lib/metadata";
import { getRoute } from "@/lib/routes";

type Params = { planet: PlanetSlug };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return PLANETS.map((p) => ({ planet: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { planet } = await params;
  return pageMetadata(`/astrology/planets/${planet}`);
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { planet } = await params;
  const route = getRoute(`/astrology/planets/${planet}`);
  return (
    <>
      <AstrologyArticleSchema
        path={route.path}
        headline={route.title}
        description={route.description}
        published="2026-12-30"
        updated={route.updated}
        keywords={[route.label.replace(/^The /, ""), "Hellenistic astrology", "Time Lord"]}
      />
      <PlanetPage planet={getPlanet(planet)} />
    </>
  );
}
