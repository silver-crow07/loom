# Loom Rugs — Artisanal Heritage Website

Premium multi-page website for **Loom Rugs**, built from the reference HTML designs.
Theme is kept exactly as provided: navy primary (`#041525`), warm background (`#faf9f7`),
Playfair Display headlines + Inter body, grain texture, Material Symbols icons.

## Pages

| File | Description |
|------|-------------|
| `index.html` | Home — immersive hero, heritage + stats, Handloom Excellence, category bento, featured masterpieces, Behind the Loom, quote CTA |
| `collections.html` | Asymmetric category grid (6 collections) + filter chips with counts, dynamic result count, sorting, empty state |
| `product.html` | Dynamic product detail — `product.html?id=azure-handloom` (gallery + zoom, lightbox with keyboard nav, thumbnails, specs, dimensions, share, related carousel, breadcrumb) |
| `craft.html` | The Craft Journey — 5-stage alternating editorial timeline with stage index anchors |
| `inquiry.html` | Inquire form — validation, product prefill (`?product=`), inquiry-type deep links (`?type=bespoke\|portfolio\|trade`), success/error alerts, showrooms, portfolio CTA |

## Structure

```
assets/
  css/styles.css          — premium design system (tokens, typography, buttons, cards,
                            header/drawer/search/lightbox, reveal animations, reduced-motion)
  js/tailwind-config.js   — theme config (colors, fonts, spacing) shared by all pages
  js/data.js              — ⭐ categories + products data (single source of truth)
  js/app.js               — header (scroll state + progress), footer, mobile drawer,
                             search overlay (live search over data.js), back-to-top, toast,
                             scroll reveal, productCard/categoryTile render helpers, newsletter
```

## Key interactions

- **Search overlay** (header) — live-filters products + categories from `data.js`, Esc/backdrop to close
- **Collections** — chips + URL sync (`?cat=`, `#products`), category tiles filter in place, sort (featured / price asc / price desc / name), empty state with Show All
- **Product** — thumbnail gallery, hover zoom, lightbox (Esc / ← / →), dimension chips, Web Share with clipboard fallback, related carousel
- **Inquiry** — field-level validation, localStorage persistence, prefill from product page, type chips deep-linked
- **Newsletter** — validated, stored in `localStorage` key `loom_newsletter`
- Mobile drawer closes after navigation; back-to-top appears on scroll

## Admin section (next step)

All content comes from **`assets/js/data.js`** — pages render from it, so the future
admin panel only needs to edit this data (localStorage/DB/API), no page changes needed:

- `categories[]` — id, name, tagline, blurb, image
- `products[]` — id, name, category, price, badge, tagline, story, specs, dimensions, gallery, craft, features

Inquiry form submissions are saved to `localStorage` key `loom_inquiries` for now.

## Run locally

```powershell
node C:\Users\user\AppData\Local\Temp\opencode\loom-serve.js C:\vercel\loom_rugs 8642
```
Then open http://localhost:8642
