import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";

/**
 * Premium product card — primary + secondary image on hover.
 * Migrated 1:1 from `LOOM.productCard` in assets/js/app.js.
 *
 * @param {{ product: object, category: {name: string}, delay?: number }} props
 *   `delay` (ms) feeds the original `--d` reveal stagger (0 is treated as
 *   "no delay", exactly like the original truthy check).
 */
export default function ProductCard({ product, category, delay }) {
  const gallery = product.gallery || [];
  const second = gallery.find((src) => src !== product.image);

  return (
    <Link
      className="product-card"
      href={`/product/${product.id}`}
      data-reveal
      style={delay ? { "--d": `${delay}ms` } : undefined}
    >
      <div className="product-media">
        <Image
          className="pm-primary"
          src={product.image}
          alt={product.name}
          width={512}
          height={512}
          loading="lazy"
        />
        {second ? (
          <Image
            className="pm-secondary"
            src={second}
            alt=""
            width={512}
            height={512}
            loading="lazy"
          />
        ) : null}
        <span className="product-cta">
          View Piece
          <span className="material-symbols-outlined">arrow_forward</span>
        </span>
      </div>
      <div className="product-info">
        <span className="product-cat">{category.name}</span>
        <h3 className="product-name">{product.name}</h3>
        <span className="product-price">From {formatPrice(product.price)}</span>
      </div>
    </Link>
  );
}
