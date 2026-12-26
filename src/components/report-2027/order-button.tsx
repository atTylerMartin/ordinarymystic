"use client";

import { useOffer } from "@/components/report-2027/offer";
import { useReportClosed } from "@/components/report-2027/while-open";
import { TrackedLink } from "@/components/tracked-link";
import { buttonVariants } from "@/components/button";
import { CONTACT_EMAIL } from "@/lib/config";
import { REPORT_PAGE as C } from "@/lib/content/report-2027";
import { cn } from "@/lib/utils";

export { WhileOpen, useReportClosed } from "@/components/report-2027/while-open";

export function OrderButton({
  className,
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  const closed = useReportClosed();
  const offer = useOffer();
  const look = cn(
    buttonVariants({ size: "lg" }),
    "h-14 px-3 text-[15px] font-semibold whitespace-nowrap min-[360px]:text-base sm:px-8",
    onDark &&
      "bg-white text-[#151326] hover:bg-slate-100 focus-visible:ring-white focus-visible:ring-offset-[#151326]",
    className,
  );

  if (closed) {
    return (
      <TrackedLink
        href="/readings/recorded"
        event={{ type: "link_tap", label: "2027-closed" }}
        className={look}
      >
        {C.offer.closedCta}
      </TrackedLink>
    );
  }

  const href =
    offer.url || `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(C.name)}`;
  return (
    <TrackedLink
      href={href}
      event={{ type: "book_click", tier: offer.tier, mode: "report" }}
      className={look}
    >
      {`${C.cta} for $${offer.price}`}
    </TrackedLink>
  );
}
