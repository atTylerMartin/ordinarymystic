import { ReportPage } from "@/components/report-2027/report-page";
import { BreadcrumbSchema } from "@/components/structured-data";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/2027", {
  image: {
    url: "/images/2027/og.png",
    width: 1200,
    height: 630,
    alt: "The 2027 report from Ordinary Mystic",
  },
});

export default function Report2027Page() {
  return (
    <>
      <BreadcrumbSchema path="/2027" />
      <ReportPage />
    </>
  );
}
