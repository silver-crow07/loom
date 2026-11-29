import Link from "next/link";
import ProductCard from "@/components/ui/ProductCard";

/**
 * Featured masterpieces — first 4 products (index.html lines 158–171 +
 * the `home-featured` initPage block, delay = i * 120).
 */
export default function FeaturedProducts({ products, categories }) {
  const byId = Object.fromEntries(categories.map((c) => [c.id, c]));

  return (
    <section className="py-section-gap bg-surface-container-low" id="featured">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8"
          data-reveal
        >
          <div>
            <span className="kicker block mb-6">04 — The Archive</span>
            <h2 className="display-lg">
              Featured <em>Masterpieces</em>
            </h2>
          </div>
          <Link className="link-sweep" href="/collections#products">
            View All Products
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
        <div
          id="home-featured"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-gutter"
        >
          {products.slice(0, 4).map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              category={byId[p.category] || { name: p.category }}
              delay={i * 120}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
