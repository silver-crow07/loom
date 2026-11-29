import Link from "next/link";
import Image from "next/image";

/**
 * Editorial category tile — Migrated 1:1 from `LOOM.categoryTile`.
 *
 * `onIntercept` lets the collections page swap navigation for its
 * in-page filter (the original intercepted the tile click there), while
 * the home page simply follows the link.
 */
export default function CategoryTile({ category, index, className, onIntercept }) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <Link
      className={"cat-tile " + (className || "")}
      href={`/collections?cat=${category.id}`}
      data-reveal
      onClick={onIntercept}
    >
      <Image
        src={category.image}
        alt={category.name}
        width={512}
        height={512}
        loading="lazy"
      />
      <span className="tile-veil" />
      <span className="tile-index">{num} — Collection</span>
      <span className="tile-body">
        <span className="tile-title" style={{ display: "block" }}>
          {category.name}
        </span>
        <span className="tile-blurb" style={{ display: "block" }}>
          {category.blurb}
        </span>
        <span className="tile-cta">
          Explore
          <span className="material-symbols-outlined">arrow_forward</span>
        </span>
      </span>
    </Link>
  );
}
