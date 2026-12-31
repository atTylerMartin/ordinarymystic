import { YearAheadSchema } from "@/components/structured-data";
import { YearAheadPage } from "@/components/year-ahead/year-ahead-page";
import { YEAR_AHEAD_PATH } from "@/lib/content/year-ahead-2027";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(YEAR_AHEAD_PATH, {
  image: {
    url: "/images/2027/year-ahead-og.png",
    width: 1200,
    height: 630,
    alt: "Zodiac wheel showing where the planets are in 2027",
  },
});

export default function YearAhead2027() {
  return (
    <>
      <YearAheadSchema />
      <YearAheadPage />
    </>
  );
}
