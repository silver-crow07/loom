"use client";

import { useEffect } from "react";

/**
 * Rendered by every page *inside the page segment*.
 *
 * The site chrome (layout) owns the scroll-reveal observer, but it must
 * not write `data-revealed` into page nodes until those nodes have
 * hydrated — otherwise React reports a hydration mismatch (the observer
 * can fire between layout hydration and page-segment hydration).
 *
 * This component's effect runs only after its page segment has finished
 * hydrating, so it is the "safe to observe" signal:
 *
 *   - `window.__loomPageHydrated` covers the single-commit case, where
 *     child effects run before the layout's effect registers its listener.
 *   - the `loom:page-hydrated` event covers the split case, where the
 *     layout hydrates (and registers) first.
 */
export default function PageHydrated() {
  useEffect(() => {
    window.__loomPageHydrated = true;
    window.dispatchEvent(new Event("loom:page-hydrated"));
  }, []);
  return null;
}
