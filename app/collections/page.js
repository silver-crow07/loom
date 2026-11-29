import CollectionsExplorer from "@/components/collections/CollectionsExplorer";
import NewsletterForm from "@/components/layout/NewsletterForm";
import PageHydrated from "@/components/layout/PageHydrated";
import Link from "next/link";
import { getCategories, getProducts } from "@/lib/queries";
import { SITE_URL, SITE_NAME } from "@/lib/constants";

export const metadata = {
  title: "Our Collections",
  description:
    "Explore Loom Rugs collections — handloom, hand knotted, hand tufted, silk, jute and flatweave masterpieces, filterable and sortable.",
  openGraph: {
    title: `${SITE_NAME} | Our Collections`,
    description:
      "Explore Loom Rugs collections — handloom, hand knotted, hand tufted, silk, jute and flatweave masterpieces, filterable and sortable.",
    url: `${SITE_URL}/collections`,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
};

export default async function CollectionsPage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);

  return (
    <div className="text-body-md selection:bg-secondary-container selection:text-on-secondary-container">
      <PageHydrated />
      <main id="main" className="pt-32 pb-section-gap">
        {/* ═══════════ HERO TITLE ═══════════ */}
        <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-16 md:mb-24">
          <div className="grid md:grid-cols-12 gap-gutter">
            <div className="md:col-start-2 md:col-span-9">
              <span className="kicker block mb-6" data-reveal>
                Discovery
              </span>
              <h1 className="display-xl mb-8" data-reveal style={{ "--d": "100ms" }}>
                Our <em>Collections</em>
              </h1>
              <div className="rule mb-8" data-reveal style={{ "--d": "180ms" }} />
              <p className="lede" data-reveal style={{ "--d": "240ms" }}>
                Six weaving traditions, one standard of excellence — from centuries-old
                knotting techniques to contemporary flatweaves, all crafted with sustainable
                artisanal integrity.
              </p>
            </div>
          </div>
        </section>

        <CollectionsExplorer categories={categories} products={products} />

        {/* ═══════════ NEWSLETTER CTA ═══════════ */}
        <section className="mt-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          {/* `text-white` intentionally omitted: `.on-dark` wins in the
              original cascade and renders cream. */}
          <div
            className="bg-primary p-12 md:p-24 grid md:grid-cols-12 gap-10 items-center on-dark"
            data-reveal
          >
            <div className="md:col-span-6">
              <span className="kicker kicker--light block mb-6">The Ledger</span>
              <h2 className="display-lg mb-6">
                Refined <em>Selection</em>
              </h2>
              <p className="lede lede--light">
                Our curators can help you find or commission the perfect piece for your space.
              </p>
            </div>
            <div className="md:col-span-5 md:col-start-8">
              <NewsletterForm variant="ledger" />
              <div className="flex flex-wrap gap-4 mt-10">
                <Link className="link-sweep link-sweep--light" href="/inquiry">
                  Speak to a Curator
                  <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
