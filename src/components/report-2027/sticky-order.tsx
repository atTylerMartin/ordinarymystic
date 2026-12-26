"use client";

import { useEffect, useState } from "react";
import { OrderButton, WhileOpen } from "@/components/report-2027/order-button";
import { cn } from "@/lib/utils";

/** Phones only: an order button bar between the hero and the final call,
 * hidden wherever another order button is already on screen. */
export function StickyOrder() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const spots = [...document.querySelectorAll("[data-order-spot]")];
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target);
        else seen.delete(e.target);
      }
      setShow(seen.size === 0 && window.scrollY > 200);
    });
    spots.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <WhileOpen>
      <div
        inert={!show}
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#151326] px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform motion-reduce:transition-none sm:hidden",
          show ? "translate-y-0" : "translate-y-full",
        )}
      >
        <OrderButton onDark className="h-12 w-full" />
      </div>
    </WhileOpen>
  );
}
