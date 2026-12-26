import type { Metadata } from "next";
import { OfferProvider } from "@/components/report-2027/offer";
import { ReportPage } from "@/components/report-2027/report-page";
import { REPORT_FRIENDS as C } from "@/lib/content/report-2027";
import { NOINDEX } from "@/lib/metadata";
import { REPORT_2027, REPORT_2027_FRIENDS } from "@/lib/offerings";

// Linked from Tyler's emails only. Out of search, the sitemap, llms.txt, and
// the nav, so don't register it in routes.ts or link to it from another page.
export const metadata: Metadata = {
  title: C.title,
  description: C.description,
  ...NOINDEX,
};

export default function Report2027FriendsPage() {
  return (
    <OfferProvider
      offer={{
        price: REPORT_2027_FRIENDS.price,
        was: REPORT_2027.price,
        url: REPORT_2027_FRIENDS.url,
        note: C.heroNote,
        tier: "report-2027-friends",
      }}
    >
      <ReportPage thanks={{ title: C.thanksTitle, body: C.thanksBody }} />
    </OfferProvider>
  );
}
