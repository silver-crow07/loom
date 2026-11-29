import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/product/ProductGallery";
import ProductDetails from "@/components/product/ProductDetails";
import RelatedProducts from "@/components/product/RelatedProducts";
import PageHydrated from "@/components/layout/PageHydrated";
import {
  getProduct,
  getProducts,
  getCategory,
  getCategories,
  getRelatedProducts,
  getNextProduct,
} from "@/lib/queries";
import { SITE_URL, SITE_NAME } from "@/lib/constants";

const CRAFT_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCpz3Ls3bkM4a8zZl9Ow6vqVJphsoNXquZTtgT4R311Z4YjLz5Qk1KWRbB1JJtPQmdK7w5SNGYMVxxZgYTAGLSRMraPMdlklmtrNg3phQ_oBqGKRZazC4fkTWAUElqAXwxqQ02zI0mhuCM0aMRddc8H3YX7BkjwnpTLq1o0I_YIMNKs-Obe4vw-H6IkBfOTdcUmDd2SSjtCvCOsij-culTZTcUF-Sc7Q9EdoNwixOehnHh2YRnjIKmOAVgtssf2Nvjej2DISTk0jRTV";

/** All nine pieces are pre-rendered; unknown ids hit `notFound()` below
 *  (route segment `dynamicParams` is unavailable with Cache Components).
 *
 *  `instant = false`: the page reads `params` at its top and throws
 *  `notFound()` for unknown ids, so instant-navigation validation can't
 *  prove an instant shell — the documented opt-out. Prerendering and
 *  streaming are unaffected. */
export const instant = false;

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) return {};

  const tagline = (product.tagline || "").replace(/^"|"$/g, "");
  const description = tagline
    ? `${product.name} — ${tagline}`
    : `${product.name} from the Loom Rugs archive.`;
  const url = `${SITE_URL}/product/${product.id}`;

  return {
    // Matches the original `document.title = name + " | Loom Rugs"`.
    title: { absolute: `${product.name} | ${SITE_NAME}` },
    description,
    openGraph: {
      title: `${product.name} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      images: [
        { url: product.image, width: 512, height: 512, alt: product.name },
      ],
      locale: "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      images: [product.image],
    },
  };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  const [cat, related, next, categories] = await Promise.all([
    getCategory(product.category),
    getRelatedProducts(product.id, 4),
    getNextProduct(product.id),
    getCategories(),
  ]);
  const category = cat || { id: product.category, name: product.category };
  const craft = product.craft || { title: "The Craft", text: [] };

  return (
    <div className="text-on-background selection:bg-primary-fixed-dim selection:text-primary">
      <PageHydrated />
      <main id="main" className="pt-32 pb-section-gap">
        {/* ═══════════ Breadcrumb + hero (gallery | details) ═══════════ */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <nav aria-label="Breadcrumb" className="mb-10" data-reveal="fade">
            <ol className="flex flex-wrap items-center gap-2 kicker">
              <li>
                <Link className="hover:text-primary transition-colors" href="/">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link className="hover:text-primary transition-colors" href="/collections">
                  Collections
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  className="hover:text-primary transition-colors"
                  href={`/collections?cat=${product.category}`}
                >
                  {category.name}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li style={{ color: "#041525" }}>{product.name}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Gallery */}
            <div className="lg:col-span-7 xl:col-span-8">
              <ProductGallery product={product} />
            </div>

            {/* Details */}
            <div
              className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-32"
              data-reveal
              style={{ "--d": "120ms" }}
            >
              <ProductDetails product={product} category={category} />
            </div>
          </div>
        </section>

        {/* ═══════════ Craftsmanship features ═══════════ */}
        <section className="mt-section-gap bg-surface-container-low py-24">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="mb-16 max-w-2xl" data-reveal>
              <span className="kicker block mb-5">Craftsmanship</span>
              <h2 className="display-md">The making of {product.name}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
              {(product.features || []).map((f, i) => (
                <article key={f.title} data-reveal style={{ "--d": `${i * 130}ms` }}>
                  <span className="material-symbols-outlined text-secondary text-3xl mb-5 block">
                    {f.icon}
                  </span>
                  <h3 className="display-sm mb-4">{f.title}</h3>
                  <p className="body-copy">{f.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ Craft story ═══════════ */}
        <section className="mt-section-gap max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-gutter items-center">
          <div className="md:order-2 md:col-span-6" data-reveal="clip">
            <div className="media media--zoom aspect-video">
              <Image
                src={CRAFT_IMG}
                alt="Artisan working at the vertical loom"
                width={512}
                height={512}
                loading="lazy"
              />
            </div>
          </div>
          <div
            className="md:order-1 md:col-span-5 md:col-start-1"
            data-reveal
            style={{ "--d": "150ms" }}
          >
            <span className="kicker block mb-5">The Story</span>
            <h2 className="display-md mb-8">{craft.title}</h2>
            <div className="body-copy">
              {craft.text.map((t) => (
                <p key={t.slice(0, 32)}>{t}</p>
              ))}
            </div>
            <div className="mt-10">
              <Link className="link-sweep" href="/craft">
                Explore Our Provenance
                <span className="material-symbols-outlined">north_east</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ═══════════ Related + next ═══════════ */}
        <RelatedProducts
          related={related}
          next={next}
          categories={categories}
          categoryName={category.name}
          categoryId={category.id}
        />
      </main>
    </div>
  );
}
