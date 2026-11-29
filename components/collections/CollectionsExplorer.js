"use client";

import { useEffect, useRef, useState } from "react";
import CategoryTile from "@/components/ui/CategoryTile";
import ProductCard from "@/components/ui/ProductCard";

const SPANS = [
  "md:col-span-7 h-[400px] md:h-[560px]",
  "md:col-span-5 h-[400px] md:h-[560px]",
  "md:col-span-4 h-[380px] md:h-[440px]",
  "md:col-span-4 h-[380px] md:h-[440px]",
  "md:col-span-4 h-[380px] md:h-[440px]",
  "md:col-span-12 h-[320px] md:h-[420px]",
];

const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price — Low to High" },
  { value: "price-desc", label: "Price — High to Low" },
  { value: "name", label: "Name — A to Z" },
];

function sortList(list, sort) {
  const l = [...list];
  if (sort === "price-asc") l.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") l.sort((a, b) => b.price - a.price);
  else if (sort === "name") l.sort((a, b) => a.name.localeCompare(b.name));
  return l; // featured = data order
}

/**
 * Collections filter/sort explorer — migrated 1:1 from the
 * `initPage` block of collections.html (chips, asymmetric category grid,
 * sort select, URL sync, empty state).
 *
 * The `?cat=` prefill is read from `window.location.search` inside an
 * effect, exactly like the original read it at script-eval time, so the
 * server render shows the default ("all") state and hydration never
 * mismatches.
 */
export default function CollectionsExplorer({ categories, products }) {
  const [cat, setCat] = useState("all");
  const [sort, setSort] = useState("featured");
  const productsRef = useRef(null);
  const didInit = useRef(false);

  /* ---------- initial ?cat= prefill (post-hydration, like the original) ------- */
  useEffect(() => {
    if (didInit.current) return;
    didInit.current = true;
    const raw = new URLSearchParams(window.location.search).get("cat") || "all";
    const valid = raw === "all" || categories.some((c) => c.id === raw);
    if (valid && raw !== "all") setCat(raw);
  }, [categories]);

  const applyFilter = (id, scroll) => {
    setCat(id);
    // keep the URL shareable without a reload (preserve Next's history state)
    const path = window.location.pathname;
    const url = id === "all" ? path : `${path}?cat=${id}`;
    window.history.replaceState(window.history.state, "", `${url}#products`);
    if (scroll) {
      const el = document.getElementById("products");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const onTileClick = (e, id) => {
    e.preventDefault();
    applyFilter(id, true);
  };

  /* ---------- chips (with counts) ---------- */
  const chipList = [{ id: "all", name: "All" }, ...categories];
  const countOf = (id) =>
    id === "all"
      ? products.length
      : products.filter((p) => p.category === id).length;

  /* ---------- filtered + sorted products ---------- */
  const filtered = products.filter((p) => cat === "all" || p.category === cat);
  const list = sortList(filtered, sort);
  const byId = Object.fromEntries(categories.map((c) => [c.id, c]));
  const catName = cat === "all" ? "all collections" : (byId[cat]?.name ?? cat);
  const hasProducts = list.length > 0;

  return (
    <>
      {/* ═══════════ CATEGORY GRID ═══════════ */}
      <section
        className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto"
        id="categories"
      >
        <div className="flex items-end justify-between mb-10" data-reveal>
          <span className="kicker">01 — By Craft</span>
          <span className="count-note" id="cat-count">
            {categories.length} collections
          </span>
        </div>
        <div
          id="category-grid"
          className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6"
        >
          {categories.map((c, i) => (
            <CategoryTile
              key={c.id}
              category={c}
              index={i}
              className={SPANS[i] || "md:col-span-4 h-[400px]"}
              onIntercept={(e) => onTileClick(e, c.id)}
            />
          ))}
        </div>
      </section>

      {/* ═══════════ PRODUCTS ═══════════ */}
      <section
        className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mt-section-gap"
        id="products"
      >
        <div
          className="border-t border-outline-variant/40 pt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14"
          data-reveal
        >
          <div>
            <span className="kicker block mb-5">02 — The Archive</span>
            <h2 className="display-lg">
              All <em>Masterpieces</em>
            </h2>
            <p className="count-note mt-4" id="result-count" role="status" aria-live="polite">
              Showing {list.length} of {products.length} pieces · {catName}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6 lg:gap-10">
            <div
              id="filter-chips"
              className="flex flex-wrap gap-3"
              role="group"
              aria-label="Filter by collection"
            >
              {chipList.map((c) => {
                const active = c.id === cat;
                return (
                  <button
                    key={c.id}
                    className={"chip" + (active ? " is-active" : "")}
                    data-filter={c.id}
                    aria-pressed={active}
                    onClick={() => applyFilter(c.id, false)}
                  >
                    {c.name} <sup>{countOf(c.id)}</sup>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <label className="count-note" htmlFor="sort-select">
                Sort
              </label>
              <select
                id="sort-select"
                className="sort-select"
                aria-label="Sort products"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div
          key={`${cat}-${sort}`}
          id="product-grid"
          ref={productsRef}
          className={
            "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-14" +
            (hasProducts ? "" : " hidden")
          }
        >
          {list.map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              category={byId[p.category] || { name: p.category }}
              delay={Math.min(i, 7) * 70}
            />
          ))}
        </div>

        <div
          id="empty-state"
          className={
            "text-center py-24 border border-outline-variant/40" +
            (hasProducts ? " hidden" : "")
          }
        >
          <span className="material-symbols-outlined text-5xl text-outline-variant mb-6">
            inventory_2
          </span>
          <h3 className="display-md mb-4">No pieces in this collection</h3>
          <p className="body-copy mb-10 mx-auto max-w-md">
            The archive is being curated. Explore every masterpiece instead, or commission a
            bespoke piece.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="btn btn--solid" data-show-all onClick={() => applyFilter("all", true)}>
              Show All Pieces
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
            <a className="btn btn--ghost" href="/inquiry?type=bespoke">
              Commission a Piece
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
