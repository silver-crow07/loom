import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { DEFAULT_METADATA } from "@/lib/constants";
import { getCategories, getProducts } from "@/lib/queries";
import ResourceHints from "@/components/layout/ResourceHints";
import SiteChrome from "@/components/layout/SiteChrome";

/* Self-hosted via next/font — same families, weights and italic styles
   the original loaded from Google Fonts:
   Playfair Display 400/500/700 (+ italics) · Inter 400/500/600 */
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata = DEFAULT_METADATA;

export default async function RootLayout({ children }) {
  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts(),
  ]);

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} scroll-smooth`}
      /* The pre-paint script below appends the `js` class React didn't
         render — expected, and not to be patched up during hydration. */
      suppressHydrationWarning
    >
      <body className="bg-background text-on-surface font-body-md overflow-x-hidden">
        {/* Pre-paint gate: reveal animations only hide content when JS is
            available (mirrors `document.documentElement.classList.add("js")`
            at the top of assets/js/app.js). Must run before first paint. */}
        <script
          id="loom-js-gate"
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js");`,
          }}
        />
        <ResourceHints />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteChrome categories={categories} products={products}>
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
