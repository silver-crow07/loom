"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  NAV,
  FOOTER_EXPLORE,
  FOOTER_INQUIRY,
  FOOTER_LEGAL,
  SOCIAL_LINKS,
} from "@/data/site";
import { formatPrice } from "@/lib/utils";
import NewsletterForm from "./NewsletterForm";

/**
 * Site chrome — header, scroll progress, mobile drawer, search overlay,
 * footer, back-to-top and toast host. Migrated 1:1 from the
 * buildHeader / buildDrawer / buildSearch / buildFooter + reveal logic
 * in assets/js/app.js, re-expressed as React state instead of DOM
 * mutation. Lives in the root layout so it survives route changes.
 */
export default function SiteChrome({ categories, products, children }) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const headerRef = useRef(null);
  const progressRef = useRef(null);
  const backTopRef = useRef(null);
  const toastRef = useRef(null);
  const searchInputRef = useRef(null);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname === href;

  /* ---------------- header scroll state + progress + back-to-top ---------------- */
  useEffect(() => {
    const header = headerRef.current;
    const progress = progressRef.current;
    const backTop = backTopRef.current;

    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      header?.classList.toggle("is-scrolled", y > 24);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
      backTop?.classList.toggle("is-visible", y > 700);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---------------- body scroll lock while an overlay is open ---------------- */
  useEffect(() => {
    document.body.style.overflow = drawerOpen || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen, searchOpen]);

  /* ---------------- Escape closes drawer + search (as in the original) -------- */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setSearchOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  /* ---------------- focus the search field after the overlay opens ----------- */
  useEffect(() => {
    if (!searchOpen) return undefined;
    const t = setTimeout(() => searchInputRef.current?.focus(), 120);
    return () => clearTimeout(t);
  }, [searchOpen]);

  /* ---------------- toast host (listens for the loom:toast event) ------------ */
  useEffect(() => {
    const el = toastRef.current;
    if (!el) return undefined;
    let timer;
    const onToast = (e) => {
      el.textContent = e.detail;
      el.classList.add("is-visible");
      clearTimeout(timer);
      timer = setTimeout(() => el.classList.remove("is-visible"), 2800);
    };
    window.addEventListener("loom:toast", onToast);
    return () => {
      window.removeEventListener("loom:toast", onToast);
      clearTimeout(timer);
    };
  }, []);

  /* ---------------- scroll reveal (IntersectionObserver + MutationObserver) ----
     Revealed state is written as an *unmanaged* `data-revealed` attribute
     (not the original `.is-visible` class): React never diffs attributes it
     doesn't render — but only *after* hydration. The layout hydrates before
     the page segment, so nothing may be observed (and therefore written)
     until <PageHydrated /> announces that its page finished hydrating. */
  useEffect(() => {
    const collect = (root) => root.querySelectorAll("[data-reveal]");
    const reveal = (n) => n.setAttribute("data-revealed", "");

    if (!("IntersectionObserver" in window)) {
      collect(document).forEach(reveal);
      return undefined;
    }

    let io = null;
    let mo = null;
    let started = false;

    const start = () => {
      if (started) return;
      started = true;

      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              reveal(entry.target);
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );

      const observe = (root) => {
        collect(root).forEach((n) => {
          if (!n.hasAttribute("data-revealed")) io.observe(n);
        });
      };

      observe(document);

      // Catch anything React mounts later (filtered grids, route changes…)
      mo = new MutationObserver((mutations) => {
        mutations.forEach((m) => {
          m.addedNodes.forEach((node) => {
            if (node.nodeType !== 1) return;
            if (
              node.matches?.("[data-reveal]") &&
              !node.hasAttribute("data-revealed")
            ) {
              io.observe(node);
            }
            observe(node);
          });
        });
      });
      mo.observe(document.body, { childList: true, subtree: true });
    };

    /* Wait for the page segment to finish hydrating (see PageHydrated):
       flag first — child effects run before the layout's effect in a
       single-commit hydrate — then the event for the split case. */
    if (window.__loomPageHydrated) start();
    else window.addEventListener("loom:page-hydrated", start, { once: true });
    // Safety net: never leave content invisible if the signal is missing.
    const fallback = window.setTimeout(start, 8000);

    return () => {
      window.removeEventListener("loom:page-hydrated", start);
      clearTimeout(fallback);
      io?.disconnect();
      mo?.disconnect();
    };
  }, []);

  /* ---------------- search ---------------- */
  const openSearch = () => {
    setQuery("");
    setSearchOpen(true);
  };
  const closeSearch = () => {
    setSearchOpen(false);
    setQuery("");
  };

  const categoryById = (id) =>
    categories.find((c) => c.id === id) || { id, name: id, image: "", blurb: "" };

  const q = query.trim().toLowerCase();

  const resultRow = (p) => {
    const cat = categoryById(p.category);
    return (
      <Link key={p.id} className="search-result" href={`/product/${p.id}`}>
        <img src={p.image} alt="" loading="lazy" />
        <span>
          <span className="sr-name">{p.name}</span>
          <span className="sr-meta" style={{ display: "block" }}>
            {cat.name}
          </span>
        </span>
        <span className="sr-price">From {formatPrice(p.price)}</span>
      </Link>
    );
  };

  const searchBody = useMemo(() => {
    if (!q) {
      return (
        <>
          <p className="search-hint" style={{ marginBottom: 16 }}>
            Collections
          </p>
          <div style={{ display: "flex", flexWrap: "wrap" }}>
            {categories.map((c) => (
              <Link key={c.id} className="search-cat" href={`/collections?cat=${c.id}`}>
                {c.name}
                <span className="material-symbols-outlined" style={{ fontSize: 15 }}>
                  arrow_forward
                </span>
              </Link>
            ))}
          </div>
          <p className="search-hint" style={{ margin: "28px 0 8px" }}>
            Featured pieces
          </p>
          {products.slice(0, 3).map(resultRow)}
        </>
      );
    }

    const prods = products.filter((p) =>
      `${p.name} ${categoryById(p.category).name} ${p.tagline || ""} ${p.badge || ""}`
        .toLowerCase()
        .includes(q),
    );
    const cats = categories.filter((c) =>
      `${c.name} ${c.blurb || ""}`.toLowerCase().includes(q),
    );

    let html = null;
    if (cats.length) {
      html = (
        <>
          <p className="search-hint" style={{ marginBottom: 12 }}>
            Collections
          </p>
          {cats.map((c) => (
            <Link key={c.id} className="search-cat" href={`/collections?cat=${c.id}`}>
              {c.name}
            </Link>
          ))}
        </>
      );
    }
    if (prods.length) {
      html = (
        <>
          {html}
          <p className="search-hint" style={{ margin: "24px 0 8px" }}>
            {prods.length} piece{prods.length > 1 ? "s" : ""}
          </p>
          {prods.map(resultRow)}
        </>
      );
    }
    if (!html) {
      html = <p className="search-empty">No pieces match “{q}”.</p>;
    }
    return html;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, categories, products]);

  /* ---------------- footer column helper ---------------- */
  const col = (title, links) => (
    <div className="md:col-span-1">
      <h5 className="font-label-md text-label-md text-on-primary uppercase tracking-widest mb-6">
        {title}
      </h5>
      <ul className="space-y-4">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              className="font-body-md text-body-md text-primary-fixed-dim/80 hover:text-on-primary transition-colors"
              href={l.href}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  const shopByCraft = categories.slice(0, 4).map((c) => ({
    href: `/collections?cat=${c.id}`,
    label: c.name,
  }));

  /* The copyright year is read in the browser (exactly like the
     original buildFooter), keeping `new Date()` out of the prerender. */
  const [year, setYear] = useState("");
  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);

  return (
    <>
      {/* ---------------- header ---------------- */}
      <header id="site-header" ref={headerRef}>
        <div className="header-inner">
          <div className="header-actions">
            <button
              className="icon-btn menu-btn"
              aria-label="Open menu"
              aria-haspopup="true"
              onClick={() => setDrawerOpen(true)}
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
          <Link className="header-brand" href="/" aria-label="Loom Rugs — home">
            LOOM RUGS
          </Link>
          <div className="header-actions">
            <nav className="header-nav" aria-label="Primary">
              {NAV.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={isActive(l.href) ? "is-active" : undefined}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <button className="icon-btn" aria-label="Search" onClick={openSearch}>
              <span className="material-symbols-outlined">search</span>
            </button>
            <Link className="icon-btn menu-btn" href="/inquiry" aria-label="Inquire">
              <span className="material-symbols-outlined">mail</span>
            </Link>
          </div>
        </div>
      </header>
      <div id="scroll-progress" ref={progressRef} aria-hidden="true" />

      {children}

      {/* ---------------- footer ---------------- */}
      <footer className="bg-primary text-on-primary w-full mt-auto">
        <div className="flex flex-col gap-8 px-margin-mobile md:px-margin-desktop py-20 w-full max-w-container-max mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-1">
              <Link
                href="/"
                className="font-headline-sm text-headline-sm text-on-primary inline-block mb-6 tracking-widest"
              >
                LOOM RUGS
              </Link>
              <p className="font-body-md text-body-md text-primary-fixed-dim/80 leading-relaxed">
                Artisanal heritage, hand-knotted excellence for the modern connoisseur.
              </p>
              <div className="flex gap-5 mt-8">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener"
                    aria-label={s.label}
                    className="text-primary-fixed-dim/70 hover:text-on-primary transition-colors"
                  >
                    <span className="material-symbols-outlined">{s.icon}</span>
                  </a>
                ))}
              </div>
            </div>
            {col("Explore", FOOTER_EXPLORE)}
            {col("Shop by Craft", shopByCraft)}
            {col("Inquiry", FOOTER_INQUIRY)}
          </div>

          <NewsletterForm variant="footer" />

          <div className="pt-8 border-t border-on-primary/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p
              className="font-body-md text-body-md text-primary-fixed-dim/70 text-center md:text-left"
              suppressHydrationWarning
            >
              © {year} Loom Rugs. Artisanal Heritage, Hand-Knotted Excellence.
            </p>
            <div className="flex gap-8 font-label-sm text-label-sm uppercase tracking-widest text-primary-fixed-dim/60">
              {FOOTER_LEGAL.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="hover:text-on-primary transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* ---------------- back to top ---------------- */}
      <button
        id="back-top"
        ref={backTopRef}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <span className="material-symbols-outlined">arrow_upward</span>
      </button>

      {/* ---------------- toast ---------------- */}
      <div id="toast" ref={toastRef} role="status" aria-live="polite" />

      {/* ---------------- mobile drawer ---------------- */}
      <div
        id="drawer"
        aria-hidden={drawerOpen ? "false" : "true"}
        className={drawerOpen ? "is-open" : undefined}
        style={{ opacity: 0, pointerEvents: "none" }}
      >
        <div id="drawer-backdrop" onClick={() => setDrawerOpen(false)} />
        <aside>
          <div className="flex justify-between items-center">
            <Link
              href="/"
              className="font-headline-md text-headline-md tracking-widest text-primary"
              style={{ fontSize: "20px" }}
              onClick={() => setDrawerOpen(false)}
            >
              LOOM RUGS
            </Link>
            <button
              className="icon-btn"
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          <nav className="drawer-nav">
            {NAV.map((i) => (
              <Link
                key={i.href}
                href={i.href}
                className={isActive(i.href) ? "is-active" : undefined}
                onClick={() => setDrawerOpen(false)}
              >
                <span className="material-symbols-outlined">{i.icon}</span>
                <span className="label">{i.label}</span>
              </Link>
            ))}
          </nav>
          <div className="drawer-foot">Since 1984 · Bhaktapur · Varanasi · Panipat</div>
        </aside>
      </div>

      {/* ---------------- search overlay ---------------- */}
      <div
        id="search-overlay"
        aria-hidden={searchOpen ? "false" : "true"}
        className={searchOpen ? "is-open" : undefined}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeSearch();
          if (e.target.closest?.("a[href]")) closeSearch();
        }}
      >
        <div className="search-shell">
          <div className="search-bar">
            <span className="material-symbols-outlined">search</span>
            <input
              type="search"
              id="search-input"
              placeholder="Search pieces, crafts, collections…"
              autoComplete="off"
              aria-label="Search"
              ref={searchInputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="icon-btn" aria-label="Close search" onClick={closeSearch}>
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          <div className="search-results" id="search-results" role="listbox">
            {searchBody}
          </div>
          <p className="search-hint">
            Try “silk”, “handloom”, “indigo” — press Esc to close
          </p>
        </div>
      </div>
    </>
  );
}
