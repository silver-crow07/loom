/**
 * Shared presentation helpers (pure — safe on server and client).
 *
 * Migrated from `window.LOOM` in `assets/js/app.js`.
 */

/** "$2,600" — matches the original `toLocaleString("en-US")` output. */
export function formatPrice(n) {
  return "$" + Number(n).toLocaleString("en-US");
}

/**
 * Toast messages are rendered by <ToastHost /> in the site chrome.
 * A DOM event keeps this module dependency-free so any client component
 * (or a future server action) can raise a toast without prop drilling.
 */
export function toast(message) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("loom:toast", { detail: message }));
}

/** Inquiry type deep links accepted by /inquiry?type=… */
export const INQUIRY_TYPES = [
  "Collection",
  "Bespoke Commission",
  "Trade / Interior Designer",
  "Portfolio Request",
];

/** Map ?type=bespoke | portfolio | trade → the chip label used in the UI. */
export function inquiryTypeFromParam(raw) {
  switch ((raw || "").toLowerCase()) {
    case "bespoke":
      return "Bespoke Commission";
    case "portfolio":
      return "Portfolio Request";
    case "trade":
      return "Trade / Interior Designer";
    default:
      return null;
  }
}
