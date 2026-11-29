"use client";

import ReactDOM from "react-dom";

/**
 * Resource hints for origins the design system reaches out to:
 *
 *  - fonts.gstatic.com  — the Material Symbols icon woff2 declared in
 *    globals.css (the original page linked Google's stylesheet, which
 *    implied this connection).
 *  - lh3.googleusercontent.com — every photograph on the site.
 *  - www.transparenttextures.com — the paper grain overlay (home page).
 *
 * Rendered as a client component per the Next.js metadata docs, which
 * recommend the ReactDOM.preconnect / prefetchDNS methods over raw
 * <link> tags.
 */
export default function ResourceHints() {
  ReactDOM.preconnect("https://fonts.gstatic.com", { crossOrigin: "anonymous" });
  ReactDOM.preconnect("https://lh3.googleusercontent.com");
  ReactDOM.prefetchDNS("https://www.transparenttextures.com");

  return null;
}
