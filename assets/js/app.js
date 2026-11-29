/**
 * LOOM RUGS — shared behaviour
 * Header, footer, drawer, search, reveal, back-to-top, render helpers.
 * All behaviour is data-driven from data.js (single source of truth).
 */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var DATA = window.LOOM_DATA || { categories: [], products: [] };

  /* ================= helpers ================= */
  function activePage() {
    var path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    return path === "" || path === "/" ? "index.html" : path;
  }

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  var toastTimer;
  function toast(msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-visible"); }, 2800);
  }

  /* ================= header ================= */
  var NAV = [
    { href: "index.html", label: "Home", icon: "home" },
    { href: "collections.html", label: "Collections", icon: "grid_view" },
    { href: "craft.html", label: "Our Craft", icon: "auto_awesome" },
    { href: "inquiry.html", label: "Inquire", icon: "mail" }
  ];

  function isCurrent(href) {
    var page = activePage();
    if (href === "index.html") return page === "index.html";
    return page === href;
  }

  function buildHeader() {
    var nav = NAV.map(function (l) {
      return '<a href="' + l.href + '" class="' + (isCurrent(l.href) ? "is-active" : "") + '">' + l.label + "</a>";
    }).join("");

    var header = el("header");
    header.id = "site-header";
    header.innerHTML =
      '<div class="header-inner">' +
        '<div class="header-actions">' +
          '<button class="icon-btn menu-btn" data-menu-open aria-label="Open menu" aria-haspopup="true">' +
            '<span class="material-symbols-outlined">menu</span></button>' +
        "</div>" +
        '<a class="header-brand" href="index.html" aria-label="Loom Rugs — home">LOOM RUGS</a>' +
        '<div class="header-actions">' +
          '<nav class="header-nav" aria-label="Primary">' + nav + "</nav>" +
          '<button class="icon-btn" data-search-open aria-label="Search">' +
            '<span class="material-symbols-outlined">search</span></button>' +
          '<a class="icon-btn menu-btn" href="inquiry.html" aria-label="Inquire">' +
            '<span class="material-symbols-outlined">mail</span></a>' +
        "</div>" +
      "</div>";
    document.body.insertBefore(header, document.body.firstChild);

    // scroll state + progress
    var progress = el("div");
    progress.id = "scroll-progress";
    document.body.appendChild(progress);

    function onScroll() {
      var y = window.scrollY || document.documentElement.scrollTop;
      header.classList.toggle("is-scrolled", y > 24);
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
      var top = document.getElementById("back-top");
      if (top) top.classList.toggle("is-visible", y > 700);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ================= footer ================= */
  function buildFooter() {
    var year = new Date().getFullYear();
    var explore = [
      { href: "collections.html", label: "All Collections" },
      { href: "collections.html#categories", label: "See All Categories" },
      { href: "craft.html", label: "The Craft Journey" },
      { href: "craft.html#journey", label: "Heritage & Process" }
    ];
    var inquiry = [
      { href: "inquiry.html", label: "Contact Us" },
      { href: "inquiry.html?type=bespoke", label: "Bespoke Orders" },
      { href: "inquiry.html#showrooms", label: "Showrooms" },
      { href: "inquiry.html?type=portfolio", label: "Request Portfolio" }
    ];
    var shop = DATA.categories.slice(0, 4).map(function (c) {
      return { href: "collections.html?cat=" + c.id, label: c.name };
    });

    function col(title, links) {
      return '<div class="md:col-span-1">' +
        '<h5 class="font-label-md text-label-md text-on-primary uppercase tracking-widest mb-6">' + title + "</h5>" +
        '<ul class="space-y-4">' + links.map(function (l) {
          return '<li><a class="font-body-md text-body-md text-primary-fixed-dim/80 hover:text-on-primary transition-colors" href="' + l.href + '">' + l.label + "</a></li>";
        }).join("") + "</ul></div>";
    }

    var footer = el("footer");
    footer.className = "bg-primary text-on-primary w-full mt-auto";
    footer.innerHTML =
      '<div class="flex flex-col gap-8 px-margin-mobile md:px-margin-desktop py-20 w-full max-w-container-max mx-auto">' +
        '<div class="grid grid-cols-1 md:grid-cols-4 gap-12">' +
          '<div class="md:col-span-1">' +
            '<a href="index.html" class="font-headline-sm text-headline-sm text-on-primary inline-block mb-6 tracking-widest">LOOM RUGS</a>' +
            '<p class="font-body-md text-body-md text-primary-fixed-dim/80 leading-relaxed">Artisanal heritage, hand-knotted excellence for the modern connoisseur.</p>' +
            '<div class="flex gap-5 mt-8">' +
              '<a href="https://www.instagram.com" target="_blank" rel="noopener" aria-label="Instagram" class="text-primary-fixed-dim/70 hover:text-on-primary transition-colors"><span class="material-symbols-outlined">photo_camera</span></a>' +
              '<a href="https://www.pinterest.com" target="_blank" rel="noopener" aria-label="Pinterest" class="text-primary-fixed-dim/70 hover:text-on-primary transition-colors"><span class="material-symbols-outlined">image</span></a>' +
              '<a href="https://www.linkedin.com" target="_blank" rel="noopener" aria-label="LinkedIn" class="text-primary-fixed-dim/70 hover:text-on-primary transition-colors"><span class="material-symbols-outlined">work</span></a>' +
            "</div>" +
          "</div>" +
          col("Explore", explore) +
          col("Shop by Craft", shop) +
          col("Inquiry", inquiry) +
        "</div>" +
        '<form class="flex flex-col sm:flex-row gap-4 border-t border-on-primary/10 pt-10 mt-4" data-newsletter novalidate>' +
          '<div class="flex-1">' +
            '<label class="block font-label-sm text-label-sm text-primary-fixed-dim/70 uppercase tracking-widest mb-3" for="nl-email">Newsletter — archival release updates</label>' +
            '<input id="nl-email" class="bg-transparent border-0 border-b border-on-primary/30 text-on-primary placeholder:text-on-primary/40 w-full font-body-md py-2 focus:ring-0 focus:border-on-primary transition-colors" placeholder="Email address" type="email" required />' +
          "</div>" +
          '<button class="btn btn--light self-end" type="submit">Join the Ledger<span class="material-symbols-outlined">arrow_forward</span></button>' +
          '<p class="form-note sm:self-end text-primary-fixed-dim/70" data-nl-status role="status" aria-live="polite"></p>' +
        "</form>" +
        '<div class="pt-8 border-t border-on-primary/10 flex flex-col md:flex-row justify-between items-center gap-6">' +
          '<p class="font-body-md text-body-md text-primary-fixed-dim/70 text-center md:text-left">© ' + year + " Loom Rugs. Artisanal Heritage, Hand-Knotted Excellence.</p>" +
          '<div class="flex gap-8 font-label-sm text-label-sm uppercase tracking-widest text-primary-fixed-dim/60">' +
            '<a class="hover:text-on-primary transition-colors" href="inquiry.html#showrooms">Showrooms</a>' +
            '<a class="hover:text-on-primary transition-colors" href="craft.html">Craft</a>' +
            '<a class="hover:text-on-primary transition-colors" href="collections.html">Collections</a>' +
          "</div>" +
        "</div>" +
      "</div>";
    document.body.appendChild(footer);

    // back to top
    var top = el("button");
    top.id = "back-top";
    top.setAttribute("aria-label", "Back to top");
    top.innerHTML = '<span class="material-symbols-outlined">arrow_upward</span>';
    top.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    document.body.appendChild(top);

    // toast host
    var toastEl = el("div");
    toastEl.id = "toast";
    toastEl.setAttribute("role", "status");
    toastEl.setAttribute("aria-live", "polite");
    document.body.appendChild(toastEl);
  }

  /* ================= drawer ================= */
  function buildDrawer() {
    var links = NAV.map(function (i) {
      var cls = isCurrent(i.href) ? "is-active" : "";
      return '<a class="' + cls + '" href="' + i.href + '">' +
        '<span class="material-symbols-outlined">' + i.icon + "</span>" +
        '<span class="label">' + i.label + "</span></a>";
    }).join("");

    var wrap = el("div");
    wrap.id = "drawer";
    wrap.setAttribute("aria-hidden", "true");
    wrap.style.opacity = "0";
    wrap.style.pointerEvents = "none";
    wrap.innerHTML =
      '<div id="drawer-backdrop" data-menu-close></div>' +
      "<aside>" +
        '<div class="flex justify-between items-center">' +
          '<a href="index.html" class="font-headline-md text-headline-md tracking-widest text-primary" style="font-size:20px">LOOM RUGS</a>' +
          '<button class="icon-btn" data-menu-close aria-label="Close menu"><span class="material-symbols-outlined">close</span></button>' +
        "</div>" +
        '<nav class="drawer-nav">' + links + "</nav>" +
        '<div class="drawer-foot">Since 1984 · Bhaktapur · Varanasi · Panipat</div>' +
      "</aside>";
    document.body.appendChild(wrap);

    var openBtns = document.querySelectorAll("[data-menu-open]");
    var closeEls = wrap.querySelectorAll("[data-menu-close]");
    var drawerLinks = wrap.querySelectorAll("a[href]");

    function open() {
      wrap.classList.add("is-open");
      wrap.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
    function close() {
      wrap.classList.remove("is-open");
      wrap.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    openBtns.forEach(function (b) { b.addEventListener("click", open); });
    closeEls.forEach(function (b) { b.addEventListener("click", close); });
    // Close drawer after any navigation (including same-page anchors)
    drawerLinks.forEach(function (a) {
      a.addEventListener("click", function () { close(); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { close(); if (window.__closeSearch) window.__closeSearch(); }
    });

    window.__closeDrawer = close;
  }

  /* ================= search ================= */
  function buildSearch() {
    var wrap = el("div");
    wrap.id = "search-overlay";
    wrap.setAttribute("aria-hidden", "true");
    wrap.innerHTML =
      '<div class="search-shell">' +
        '<div class="search-bar">' +
          '<span class="material-symbols-outlined">search</span>' +
          '<input type="search" id="search-input" placeholder="Search pieces, crafts, collections…" autocomplete="off" aria-label="Search" />' +
          '<button class="icon-btn" data-search-close aria-label="Close search"><span class="material-symbols-outlined">close</span></button>' +
        "</div>" +
        '<div class="search-results" id="search-results" role="listbox"></div>' +
        '<p class="search-hint">Try “silk”, “handloom”, “indigo” — press Esc to close</p>' +
      "</div>";
    document.body.appendChild(wrap);

    var input = wrap.querySelector("#search-input");
    var results = wrap.querySelector("#search-results");

    function defaultView() {
      results.innerHTML =
        '<p class="search-hint" style="margin-bottom:16px">Collections</p>' +
        '<div style="display:flex;flex-wrap:wrap">' +
          DATA.categories.map(function (c) {
            return '<a class="search-cat" href="collections.html?cat=' + c.id + '">' + esc(c.name) +
              '<span class="material-symbols-outlined" style="font-size:15px">arrow_forward</span></a>';
          }).join("") +
        "</div>" +
        '<p class="search-hint" style="margin:28px 0 8px">Featured pieces</p>' +
        DATA.products.slice(0, 3).map(resultRow).join("");
    }

    function resultRow(p) {
      var cat = categoryById(p.category);
      return '<a class="search-result" href="product.html?id=' + encodeURIComponent(p.id) + '">' +
        '<img src="' + p.image + '" alt="" loading="lazy" />' +
        '<span><span class="sr-name">' + esc(p.name) + "</span>" +
        '<span class="sr-meta" style="display:block">' + esc(cat.name) + "</span></span>" +
        '<span class="sr-price">From ' + window.LOOM.formatPrice(p.price) + "</span></a>";
    }

    function runSearch(q) {
      q = q.trim().toLowerCase();
      if (!q) { defaultView(); return; }
      var prods = DATA.products.filter(function (p) {
        var cat = categoryById(p.category);
        return (p.name + " " + cat.name + " " + (p.tagline || "") + " " + (p.badge || "")).toLowerCase().indexOf(q) > -1;
      });
      var cats = DATA.categories.filter(function (c) {
        return (c.name + " " + (c.blurb || "")).toLowerCase().indexOf(q) > -1;
      });
      var html = "";
      if (cats.length) {
        html += '<p class="search-hint" style="margin-bottom:12px">Collections</p>' +
          cats.map(function (c) {
            return '<a class="search-cat" href="collections.html?cat=' + c.id + '">' + esc(c.name) + "</a>";
          }).join("");
      }
      if (prods.length) {
        html += '<p class="search-hint" style="margin:24px 0 8px">' + prods.length + " piece" + (prods.length > 1 ? "s" : "") + "</p>" +
          prods.map(resultRow).join("");
      }
      if (!html) html = '<p class="search-empty">No pieces match “' + esc(q) + '”.</p>';
      results.innerHTML = html;
    }

    function open() {
      wrap.classList.add("is-open");
      wrap.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      defaultView();
      setTimeout(function () { input.focus(); }, 120);
    }
    function close() {
      wrap.classList.remove("is-open");
      wrap.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      input.value = "";
    }
    function closeSearch() { close(); }

    document.querySelectorAll("[data-search-open]").forEach(function (b) {
      b.addEventListener("click", open);
    });
    wrap.querySelectorAll("[data-search-close]").forEach(function (b) {
      b.addEventListener("click", close);
    });
    input.addEventListener("input", function () { runSearch(input.value); });
    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) close();
      var a = e.target.closest("a[href]");
      if (a) close();
    });

    window.__closeSearch = closeSearch;
  }

  /* ================= reveal ================= */
  var revealObserver;
  function wireReveal(root) {
    if (!("IntersectionObserver" in window)) {
      (root || document).querySelectorAll("[data-reveal]").forEach(function (n) {
        n.classList.add("is-visible");
      });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    }
    (root || document).querySelectorAll("[data-reveal]").forEach(function (n) {
      if (!n.classList.contains("is-visible")) revealObserver.observe(n);
    });
  }

  /* ================= render helpers ================= */
  function categoryById(id) {
    return DATA.categories.filter(function (c) { return c.id === id; })[0] ||
      { id: id, name: id, image: "", blurb: "" };
  }

  window.LOOM = {
    data: DATA,
    esc: esc,
    toast: toast,
    categoryById: categoryById,
    formatPrice: function (n) { return "$" + Number(n).toLocaleString("en-US"); },

    /** Premium product card — primary + secondary image on hover */
    productCard: function (p, opts) {
      opts = opts || {};
      var cat = categoryById(p.category);
      var gallery = p.gallery || [];
      var second = gallery.filter(function (src) { return src !== p.image; })[0];
      var delay = opts.delay ? ' style="--d:' + opts.delay + 'ms"' : "";
      return '<a class="product-card" href="product.html?id=' + encodeURIComponent(p.id) + '"' + delay + ' data-reveal>' +
        '<div class="product-media">' +
          '<img class="pm-primary" src="' + p.image + '" alt="' + esc(p.name) + '" loading="lazy" />' +
          (second ? '<img class="pm-secondary" src="' + second + '" alt="" loading="lazy" />' : "") +
          '<span class="product-cta">View Piece<span class="material-symbols-outlined">arrow_forward</span></span>' +
        "</div>" +
        '<div class="product-info">' +
          '<span class="product-cat">' + esc(cat.name) + "</span>" +
          '<h3 class="product-name">' + esc(p.name) + "</h3>" +
          '<span class="product-price">From ' + window.LOOM.formatPrice(p.price) + "</span>" +
        "</div></a>";
    },

    /** Editorial category tile */
    categoryTile: function (c, index, cls) {
      var num = String(index + 1).padStart(2, "0");
      return '<a class="cat-tile ' + (cls || "") + '" href="collections.html?cat=' + c.id + '" data-reveal>' +
        '<img src="' + c.image + '" alt="' + esc(c.name) + '" loading="lazy" />' +
        '<span class="tile-veil"></span>' +
        '<span class="tile-index">' + num + " — Collection</span>" +
        '<span class="tile-body">' +
          '<span class="tile-title" style="display:block">' + esc(c.name) + "</span>" +
          '<span class="tile-blurb" style="display:block">' + esc(c.blurb) + "</span>" +
          '<span class="tile-cta">Explore<span class="material-symbols-outlined">arrow_forward</span></span>' +
        "</span></a>";
    },

    reveal: wireReveal,
    closeDrawer: function () { if (window.__closeDrawer) window.__closeDrawer(); },
    closeSearch: function () { if (window.__closeSearch) window.__closeSearch(); }
  };

  /* ================= newsletter ================= */
  function wireNewsletter() {
    document.querySelectorAll("form[data-newsletter]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var input = form.querySelector("input[type=email]");
        var status = form.querySelector("[data-nl-status]");
        var val = (input.value || "").trim();
        var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
        if (!ok) {
          if (status) status.textContent = "Please enter a valid email address.";
          input.focus();
          return;
        }
        try {
          var list = JSON.parse(localStorage.getItem("loom_newsletter") || "[]");
          if (list.indexOf(val) === -1) list.push(val);
          localStorage.setItem("loom_newsletter", JSON.stringify(list));
        } catch (err) { /* storage unavailable */ }
        input.value = "";
        if (status) status.textContent = "Thank you — you're on the ledger.";
        toast("Subscribed — welcome to the ledger");
      });
    });
  }

  /* ================= boot ================= */
  function boot() {
    buildHeader();
    buildFooter();
    buildDrawer();
    buildSearch();
    wireNewsletter();

    if (typeof window.initPage === "function") {
      try { window.initPage(); } catch (err) { console.error("initPage failed:", err); }
    }
    wireReveal(document);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
