"use client";

import { useRef } from "react";
import Link from "next/link";
import ProductCard from "@/components/ui/ProductCard";

/**
 * Related-pieces carousel + "next in the archive" — migrated from
 * product.html lines 176–196 and the related-carousel block
 * (scrollBy 420px per arrow click).
 */
export default function RelatedProducts({ related, next, categories, categoryName, categoryId }) {
  const scrollerRef = useRef(null);
  const byId = Object.fromEntries(categories.map((c) => [c.id, c]));

  const scrollBy = (dir) => {
    scrollerRef.current?.scrollBy({ left: 420 * dir, behavior: "smooth" });
  };

  return (
    <section className="mt-section-gap pt-16 border-t border-outline-variant/40 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
      <div
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
        data-reveal
      >
        <div>
          <span className="kicker block mb-4">You may also admire</span>
          <h2 className="display-md">
            Similar <em>Creations</em>
          </h2>
        </div>
        <div className="flex items-center gap-6">
          <Link className="link-sweep" href={`/collections?cat=${categoryId}`}>
            All {categoryName}
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
          <div className="hidden sm:flex gap-3">
            <button
              className="icon-btn border border-outline-variant"
              data-scroll="-1"
              aria-label="Scroll related left"
              onClick={() => scrollBy(-1)}
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <button
              className="icon-btn border border-outline-variant"
              data-scroll="1"
              aria-label="Scroll related right"
              onClick={() => scrollBy(1)}
            >
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="overflow-x-auto hide-scrollbar -mx-margin-mobile px-margin-mobile md:-mx-margin-desktop md:px-margin-desktop pb-4"
        id="related-scroll"
      >
        <div className="flex gap-8 w-max pr-4">
          {related.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              category={byId[p.category] || { name: p.category }}
            />
          ))}
        </div>
      </div>

      <div className="mt-16 flex items-center justify-between border-t border-outline-variant/40 pt-8">
        <span className="kicker">Next in the archive</span>
        <Link className="link-sweep" href={`/product/${next.id}`}>
          {next.name}
          <span className="material-symbols-outlined">arrow_forward</span>
        </Link>
      </div>
    </section>
  );
}
