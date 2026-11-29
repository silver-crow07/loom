"use client";

import { toast } from "@/lib/utils";

/**
 * "Request Portfolio" button — announces the type through the
 * `loom:inquiry-type` event so <InquiryForm /> (a sibling island)
 * selects the chip, focuses the message and scrolls the form into view,
 * then raises the toast — the exact sequence of the original handler.
 */
export default function PortfolioCta() {
  return (
    <button
      className="btn btn--solid"
      id="portfolio-cta"
      type="button"
      onClick={() => {
        window.dispatchEvent(
          new CustomEvent("loom:inquiry-type", { detail: "Portfolio Request" }),
        );
        toast("Portfolio request selected — tell us where to send it");
      }}
    >
      Request Portfolio
      <span className="material-symbols-outlined">arrow_forward</span>
    </button>
  );
}
