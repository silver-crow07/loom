/** Site-wide constants shared by metadata, structured data and links. */

export const SITE_NAME = "Loom Rugs";
export const SITE_TAGLINE = "Artisanal Heritage — Hand-Knotted Excellence";

/**
 * Public origin used for canonical URLs and Open Graph metadata.
 * Overridable per-environment without editing code; no `.env` file is
 * required for local development or `next build`.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const DEFAULT_METADATA = {
  metadataBase: new URL(SITE_URL),
  title: {
    // Original site always rendered "Loom Rugs | <Page>" (e.g.
    // "Loom Rugs | Our Collections").
    default: `${SITE_NAME} | ${SITE_TAGLINE}`,
    template: `${SITE_NAME} | %s`,
  },
  description:
    "Loom Rugs — artisanal heritage, hand-knotted excellence for the modern connoisseur. Bespoke handloom, silk and wool masterpieces since 1984.",
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
};
