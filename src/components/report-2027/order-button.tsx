"use client";

import { useSyncExternalStore } from "react";
import { TrackedLink } from "@/components/tracked-link";
import { buttonVariants } from "@/components/button";
import { CONTACT_EMAIL } from "@/lib/config";
import { REPORT_PAGE as C } from "@/lib/content/report-2027";
import { REPORT_2027 as R } from "@/lib/offerings";
import { cn } from "@/lib/utils";

const noop = () => () => {};

/** True once the sale has ended. The page is static, so the browser decides. */
export function useReportClosed(): boolean {
  return useSyncExternalStore(
    noop,
    () => Date.now() >= Date.parse(R.closesAt),
    () => false,
  );
}

export function OrderButton({
  className,
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  const closed = useReportClosed();
  const look = cn(
    buttonVariants({ size: "lg" }),
    "h-14 px-8 text-base font-semibold",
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
    R.url || `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(C.name)}`;
  return (
    <TrackedLink
      href={href}
      event={{ type: "book_click", tier: "report-2027", mode: "report" }}
      className={look}
    >
      {C.cta}
    </TrackedLink>
  );
}

/** Shows its children only while the report is on sale. */
export function WhileOpen({
  children,
  fallback = null,
}: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  return <>{useReportClosed() ? fallback : children}</>;
}
