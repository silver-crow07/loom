"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

/**
 * Product gallery — migrated 1:1 from the gallery/zoom/lightbox block
 * of product.html's initPage (fade swap, hover zoom, thumbnail strip,
 * keyboard-driven lightbox).
 */
export default function ProductGallery({ product }) {
  // Same assembly rule as the original:
  // gallery = product.gallery || [image], with the primary image first.
  const gallery = (() => {
    const g =
      product.gallery && product.gallery.length ? product.gallery.slice() : [product.image];
    if (g.indexOf(product.image) === -1) g.unshift(product.image);
    return g;
  })();

  const [idx, setIdx] = useState(0);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  /* The original reached the main image via getElementById — same here,
     so the fade swap keeps working whatever element renders it. */
  const mainEl = () => document.getElementById("main-image");

  const setImage = (i) => {
    const n = ((i % gallery.length) + gallery.length) % gallery.length;
    setIdx(n);
    const el = mainEl();
    if (el) {
      el.style.opacity = "0";
      window.setTimeout(() => {
        el.style.opacity = "1";
      }, 180);
    }
  };

  /* ---------- body scroll lock while the lightbox is open ---------- */
  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /* ---------- keyboard: Escape closes, arrows navigate ---------- */
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowLeft") setImage(idx - 1);
      if (e.key === "ArrowRight") setImage(idx + 1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, idx, gallery.length]);

  /* ---------- hover zoom (imperative, as in the original) ---------- */
  const onMouseMove = (e) => {
    const el = mainEl();
    if (!el) return;
    const r = e.currentTarget.getBoundingClientRect();
    el.style.transformOrigin =
      (((e.clientX - r.left) / r.width) * 100) +
      "% " +
      (((e.clientY - r.top) / r.height) * 100) +
      "%";
    el.style.transform = "scale(1.7)";
  };
  const onMouseLeave = () => {
    const el = mainEl();
    if (!el) return;
    el.style.transform = "scale(1)";
    el.style.transformOrigin = "center center";
  };

  const badge = product.badge || "Archive Piece";

  return (
    <>
      <div
        className="media media--zoom relative cursor-zoom-in aspect-[4/5] md:aspect-[5/4]"
        id="main-zoom"
        data-reveal="clip"
        role="button"
        tabIndex={0}
        aria-label="Open larger image"
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen(true);
          }
        }}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
      >
        <Image
          id="main-image"
          src={gallery[idx]}
          alt={product.name}
          width={512}
          height={512}
          loading="eager"
          style={{ transition: "opacity .35s ease" }}
        />
        <span className="absolute bottom-5 left-5 bg-surface/70 backdrop-blur-sm px-4 py-3 border border-outline-variant/30">
          <span className="kicker kicker--ink">{badge}</span>
        </span>
        <span
          className="absolute top-5 right-5 px-3 py-2 kicker"
          style={{ background: "rgba(4,21,37,.75)", color: "#faf9f7" }}
        >
          Hover to zoom · Click to enlarge
        </span>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 mt-4" id="thumbs">
        {gallery.map((src, i) => (
          <button
            key={src}
            className={"thumb group" + (i === idx ? " is-active" : "")}
            data-thumb={i}
            aria-label={`View image ${i + 1}`}
            onClick={() => setImage(i)}
          >
            <Image src={src} alt="" width={512} height={512} loading="lazy" />
          </button>
        ))}
      </div>

      {mounted
        ? createPortal(
            <div
              id="light-box"
              aria-hidden={open ? "false" : "true"}
              role="dialog"
              aria-label="Image viewer"
              className={open ? "is-open" : undefined}
              onClick={(e) => {
                if (e.target === e.currentTarget) setOpen(false);
              }}
            >
              <img
                id="lb-image"
                src={gallery[idx]}
                alt={`${product.name} — image ${idx + 1}`}
              />
              <button
                className="lb-btn lb-close"
                data-lb-close
                aria-label="Close viewer"
                onClick={() => setOpen(false)}
              >
                <span className="material-symbols-outlined">close</span>
              </button>
              <button
                className="lb-btn lb-prev"
                data-lb-prev
                aria-label="Previous image"
                onClick={() => setImage(idx - 1)}
              >
                <span className="material-symbols-outlined">arrow_back</span>
              </button>
              <button
                className="lb-btn lb-next"
                data-lb-next
                aria-label="Next image"
                onClick={() => setImage(idx + 1)}
              >
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              <span className="lb-counter" id="lb-counter">
                {idx + 1} / {gallery.length}
              </span>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
