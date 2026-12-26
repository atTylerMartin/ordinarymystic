"use client";

import { createContext, useContext, type ReactNode } from "react";
import { REPORT_PAGE } from "@/lib/content/report-2027";
import { REPORT_2027 } from "@/lib/offerings";

/** What a report page sells: price, checkout, and the line under the button. */
export type ReportOffer = {
  price: number;
  /** The regular price, shown crossed out, when `price` is lower. */
  was?: number;
  url: string;
  note: string;
  tier: "report-2027" | "report-2027-friends";
};

const OfferContext = createContext<ReportOffer>({
  price: REPORT_2027.price,
  url: REPORT_2027.url,
  note: REPORT_PAGE.heroNote,
  tier: "report-2027",
});

export const useOffer = () => useContext(OfferContext);

export function OfferProvider({ offer, children }: { offer: ReportOffer; children: ReactNode }) {
  return <OfferContext.Provider value={offer}>{children}</OfferContext.Provider>;
}

/** The price, with the regular one crossed out before it when there is one. */
export function Price({ wasClassName }: { wasClassName?: string }) {
  const { price, was } = useOffer();
  if (!was) return <>${price}</>;
  return (
    <>
      <span className="sr-only">Regular price </span>
      <s className={wasClassName}>${was}</s>
      <span className="sr-only">, your price</span> <span>${price}</span>
    </>
  );
}

/** The line under an order button. The button states the price, so this only
 * repeats it when there is a regular price to cross out. */
export function OfferNote() {
  const { was, note } = useOffer();
  return (
    <>
      {was ? <><Price />. </> : null}
      {note}
    </>
  );
}
