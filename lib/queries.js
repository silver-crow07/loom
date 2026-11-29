/**
 * Data access layer — the ONLY module components read data through.
 *
 * Every accessor is async and returns plain serialisable objects, so the
 * future Firebase integration swaps the local `import` for a Firestore
 * query (e.g. `getDocs(collection(db, "products"))`) without touching a
 * single UI component — the public pages keep consuming the same shapes.
 *
 *   current:   local modules in /data  (static site, this phase)
 *   next:      Firestore reads          (admin panel + Firebase phase)
 *
 * Keep this module free of React so both Server and Client Components can
 * import it.
 */

import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { craftStages } from "@/data/craft";

/* ------------------------------ categories ------------------------------ */

/** All categories, in display order. */
export async function getCategories() {
  return categories;
}

/** One category by id, or null. */
export async function getCategory(id) {
  return categories.find((c) => c.id === id) ?? null;
}

/* ------------------------------ products -------------------------------- */

/** All products, in "featured" (data) order. */
export async function getProducts() {
  return products;
}

/** One product by id, or null — the product page turns null into a 404. */
export async function getProduct(id) {
  return products.find((p) => p.id === id) ?? null;
}

/**
 * Products of a category, optionally sorted.
 * @param {"all"|"featured"|"price-asc"|"price-desc"|"name"} [category]
 * @param {"featured"|"price-asc"|"price-desc"|"name"} [sort]
 */
export async function getFilteredProducts(category = "all", sort = "featured") {
  const filtered =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);

  const list = [...filtered];
  if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  return list; // "featured" = data order
}

/** Number of products in a category ("all" → total). Used by filter chips. */
export async function getCategoryCount(category) {
  return category === "all"
    ? products.length
    : products.filter((p) => p.category === category).length;
}

/**
 * Related pieces for a product page: same category first, then filled from
 * the rest of the archive (identical to the original `related` logic).
 */
export async function getRelatedProducts(id, limit = 4) {
  const current = await getProduct(id);
  if (!current) return [];
  const same = products.filter(
    (p) => p.id !== current.id && p.category === current.category,
  );
  const others = products.filter(
    (p) => p.id !== current.id && p.category !== current.category,
  );
  return [...same, ...others].slice(0, limit);
}

/** Next piece in the archive (wraps around) — "Next in the archive" link. */
export async function getNextProduct(id) {
  const pos = products.findIndex((p) => p.id === id);
  if (pos === -1) return null;
  return products[(pos + 1) % products.length];
}

/**
 * Live search over products + categories (search overlay).
 * Matches the original: product name / category name / tagline / badge,
 * and category name / blurb.
 */
export async function search(query) {
  const q = (query || "").trim().toLowerCase();
  if (!q) return { products: [], categories: [] };

  const matchedProducts = products.filter((p) => {
    const cat = categories.find((c) => c.id === p.category);
    return `${p.name} ${cat?.name ?? ""} ${p.tagline ?? ""} ${p.badge ?? ""}`
      .toLowerCase()
      .includes(q);
  });

  const matchedCategories = categories.filter((c) =>
    `${c.name} ${c.blurb ?? ""}`.toLowerCase().includes(q),
  );

  return { products: matchedProducts, categories: matchedCategories };
}

/* -------------------------------- craft --------------------------------- */

/** The five Craft Journey stages, in order. */
export async function getCraftStages() {
  return craftStages;
}
