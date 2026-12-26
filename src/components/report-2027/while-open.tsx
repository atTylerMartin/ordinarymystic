"use client";

import { useSyncExternalStore } from "react";
import { REPORT_2027 as R } from "@/lib/offerings";

const noop = () => () => {};

/** True once the sale has ended. The page is static, so the browser decides. */
export function useReportClosed(): boolean {
  return useSyncExternalStore(
    noop,
    () => Date.now() >= Date.parse(R.closesAt),
    () => false,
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
