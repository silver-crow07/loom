"use client";

import { useState } from "react";
import Link from "next/link";
import { formatPrice, toast } from "@/lib/utils";

/**
 * Product details column — migrated 1:1 from product.html's initPage
 * markup (tagline, price, specs, dimension chips, actions, trust row).
 * `specs[].value` may contain `<br>` and is rendered as trusted markup,
 * exactly like the original string concatenation.
 */
export default function ProductDetails({ product, category }) {
  const [dim, setDim] = useState(0);

  const onShare = async () => {
    const shareData = {
      title: `${product.name} | Loom Rugs`,
      text: product.tagline,
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        /* user cancelled */
      }
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(window.location.href);
        toast("Link copied to clipboard");
      } catch {
        toast("Copy this page URL to share");
      }
    } else {
      toast("Copy this page URL to share");
    }
  };

  return (
    <>
      <span className="kicker block mb-4">{category.name} Collection</span>
      <h1 className="display-lg mb-6">{product.name}</h1>
      {/* Inline font-family must reference the next/font variable — the
          mangled family name never matches a literal "Playfair Display". */}
      <p
        className="body-copy italic border-l-2 border-secondary pl-5 py-1 mb-8"
        style={{
          fontFamily: "var(--font-playfair, 'Playfair Display'), serif",
          fontSize: "18px",
          lineHeight: 1.7,
        }}
      >
        {product.tagline}
      </p>
      <p className="text-lg mb-8" style={{ color: "#041525" }}>
        From {formatPrice(product.price)}
      </p>

      <div className="mb-10">
        {(product.specs || []).map((s) => (
          <div
            key={s.label}
            className="flex justify-between items-baseline gap-6 py-4 border-b border-outline-variant/30"
          >
            <span className="kicker shrink-0">{s.label}</span>
            <span
              className="text-right text-[15px] text-on-surface"
              dangerouslySetInnerHTML={{ __html: s.value }}
            />
          </div>
        ))}
      </div>

      {product.dimensions && product.dimensions.length ? (
        <div className="mb-10">
          <span className="kicker block mb-4">Select Dimensions</span>
          <div className="flex flex-wrap gap-3" id="dims">
            {product.dimensions.map((d, i) => (
              <button
                key={d}
                className={"chip" + (i === dim ? " is-active" : "")}
                data-dim={i}
                aria-pressed={i === dim}
                onClick={() => setDim(i)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-4">
        <Link
          className="btn btn--solid btn--block"
          href={`/inquiry?product=${encodeURIComponent(product.id)}`}
        >
          Inquire for Details
          <span className="material-symbols-outlined">arrow_forward</span>
        </Link>
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="btn btn--ghost flex-1" data-share onClick={onShare}>
            Share
            <span className="material-symbols-outlined">share</span>
          </button>
          <Link
            className="btn btn--ghost flex-1"
            href={`/collections?cat=${product.category}`}
          >
            View Collection
          </Link>
        </div>
      </div>
      <p className="form-note mt-5">
        Bespoke sizing available · Lead time 12–16 weeks · Each rug is made to order.
      </p>

      <div className="flex items-center gap-6 mt-8 pt-8 border-t border-outline-variant/30">
        <span className="flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary text-xl">
            auto_awesome
          </span>
          <span className="kicker">Sustainably Sourced</span>
        </span>
        <span className="flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary text-xl">
            local_shipping
          </span>
          <span className="kicker">Global Shipping</span>
        </span>
      </div>
    </>
  );
}
