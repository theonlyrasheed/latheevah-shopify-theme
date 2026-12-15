# The Fold London UX Audit & Latheevah Storefront Plan

> Interactive audit of [thefoldlondon.com](https://thefoldlondon.com/) (homepage, `/clothing/`, `/product/lennox-velvet-jacket-navy/`, and `/about-the-fold`) translated into a **100% dynamic Shopify OS 2.0 architecture** for Latheevah.

---

## 1. Key Findings from Exploring `thefoldlondon.com`

### A. Header & Second Navigation (Not Fixed, Instant & Free)
- **Scroll behaviour:** Neither the top utility bar nor the second category bar is `position: sticky` or `fixed`. The entire header scrolls away linearly with the page — keeping the viewport completely open and eliminating sticky-bar layout jank.
- **Structure:**
  1. Thin dark rotating announcement strip.
  2. Utility row: Country/currency left · Centred wordmark · `STORES`, Wishlist, Search, Account, Bag right.
  3. 9-item second navigation bar (`NEW`, `CLOTHING`, `DRESSES`, `OCCASION`, `WORKWEAR FOUNDATIONS`, `SHOES & ACCESSORIES`, `LOOKBOOK`, `OUTLET`, `INTO THE FOLD`).
- **Mega-menus on hover:** Open immediately with a crisp `1px` underline under the active item:
  - `NEW` & `CLOTHING`: 2 text-link columns + 2 tall portrait image cards.
  - `INTO THE FOLD`: 1 text-link column (6 editorial links) + **3 tall portrait image cards** (`The Lookbook`, `Personal Styling`, `The Arrival`).

### B. Homepage Hero & Mixed Photo / Video Category Cadence
- **Single-focus Hero:** One full-bleed `16:9` autoplaying muted looping `<video>` (`autoplay muted loop playsinline`) with centred white serif display copy in the lower-third and a minimal borderless `Shop Now` CTA.
- **Editorial Category Rhythm (Alternating 3-up & 2-up):**
  - **Row 1 (3-column equal grid):** `NEW IN`, `KNITWEAR`, `GIFT EDIT` — 4:5 portrait images with uppercase category labels placed cleanly *above* each frame.
  - **Row 2 (2-column 50/50 split):** Static flatlay (`COATS`) paired with an autoplaying muted looping `<video>` (`BOOK FREE PERSONAL STYLING` — showing the styling room in motion).
  - **Row 3 (3-column equal grid):** `SUITING`, `ACCESSORIES`, `DRESSES`.
  - **Row 4 (Full-width 2.4:1 offer banner):** `MIX & MATCH OFFER — UP TO 25% OFF` + `Shop Offer ▸`.
  - **Row 5 (Dark `DISCOVER MORE` 5-column strip):** Full-bleed `#000` background + 5 portrait cards with bottom-left `▸` links.

### C. Listing Page (`/clothing/`)
- **Ultra-clean top bar:** Centred serif title + 2-line intro, then a minimal single-row bar: `View` density icons (`4-col` / `2-col`) on the left, underlined `Sort/Filter` button on the right (opens a right-hand slide-over drawer with `Sort by` + collapsible facet checkboxes). No bulky count pills or filter bars cluttering the grid.
- **Product card hover:** Hovering swaps `primary` image → `secondary` image (or short muted looping video if present). Zero heavy zoom, zero cluttered size-bar overlays.
- **Per-collection in-grid editorial ads:** Single-column editorial/offer tiles are injected directly into the 4-column product grid (e.g., at slots 8, 15, 20, 26, 32), tailored to the collection being viewed.
- **True seamless infinite scroll:** Auto-loads the next page silently via scroll observer — **no "Load More" button, no page numbers, no "Showing X of Y" bar**.

### D. Single Product Page (`/product/lennox-velvet-jacket-navy/`)
- **Gallery Previewer (Image 2):** Left vertical thumbnail rail (active thumb gets a crisp `1px` black border) + large main portrait stage on the right with `<` `>` arrows, bottom pagination dots, hover zoom, and a bottom-left expand icon (`⤢`) opening a full-screen lightbox.
- **Buy-Box:** Clean breadcrumb, title + wishlist heart, price + tax note, colour swatches, `Select your size` + `Size Guide` link, clean rectangular size grid, `Add to Bag`, horizontal tabs (`Description` | `Fabric & Care`), bulleted specs + SKU, `Shipping & Returns` modal, and a 4-column `You Might Also Like` strip.
- **Sticky Add-to-Bag Bar (Image 3):** We will **keep our sticky bottom Add-to-Bag bar** (which appears once you scroll past the main button on both desktop and mobile) — it's cleaner and converts better.

### E. About Page (`/about-the-fold`)
- **8-band magazine rhythm** separated by crisp `1px` rules and alternating white / soft-stone (`#F5F3EE`) backgrounds:
  1. 50/50 Hero Split (editorial portrait left · `WELCOME TO LATHEEVAH` + bold headline + intro right).
  2. Tinted Asymmetric Band (craft/textiles copy + underlined link left · 3-frame vertical triptych right).
  3. White Asymmetric Band (large portrait left · headline, copy, link + 2 smaller inset portraits right).
  4. Full-width 16:9 brand film / video band.
  5. Centred Philosophy / Community statement band.
  6. 50/50 Studio / Workroom Mosaic Split (3×2 portrait grid left · copy right).
  7. 50/50 Founder Split (story + italic serif pull-quote left · full-bleed portrait right).
  8. 4-column `DISCOVER MORE` strip into the dark footer.

### F. Why The Fold Scrolls So Smoothly (and Why Ours Lagged)
- **The Fold uses 100% native browser scrolling — NO Lenis or scroll-hijacking library.**
- Our lag came from three things:
  1. **Lenis** intercepting every wheel tick + running inside `gsap.ticker`.
  2. A global `scroll` listener querying `getBoundingClientRect()` on parallax/line elements on every scroll frame.
  3. A global `pointermove` listener scanning `document.querySelectorAll('.lth-btn')` on every mouse pixel move.
- **Fix:** Remove Lenis and the heavy `scroll`/`pointermove` DOM scans. Use **pure native browser scrolling** + lightweight bundled **GSAP + ScrollTrigger** only for crisp, GPU-composited (`transform` & `opacity`) entrance reveals. Result: effortless 60/120fps scrolling.

---

## 2. How We Make Everything 100% Dynamic & Editable in Shopify OS 2.0

**Yes — every single page, section, text, photo, video, mega-menu card, and per-collection ad can be edited inside Shopify Admin without touching code:**

| Feature | Shopify OS 2.0 Mechanism | How You Edit It in Shopify Admin |
|---|---|---|
| **Per-Collection Dedicated In-Grid Ads** | **Metaobject** (`Collection Promo Tile`: `style`, `eyebrow`, `heading`, `subtext`, `image`, `video`, `cta_label`, `cta_link`, `grid_slot`) linked via a **Collection Metafield** (`custom.in_grid_promos` — list of metaobjects) | Open *Products → Collections → Abayas* (or *Smart Casuals*), pick which promo tiles to inject and at which slot (`3`, `8`, `14`). Every collection gets its own ads automatically. |
| **Product Hover Image / Video Swap** | Native `product.media[1]` (Shopify supports images AND hosted MP4 videos in product media) | In *Products → [Item]*, place the hover photo or short clip in Media Slot #2. Zero extra config. |
| **Homepage Category Grid & Video Tiles** | Modular OS 2.0 sections (`category-trio.liquid`, `editorial-duo-media.liquid`, `offer-banner.liquid`, `discover-more.liquid`) with `image_picker`, `video`, `text`, and `url` block settings | Drag, reorder, or swap any tile between a photo and an autoplaying muted Shopify video in the Theme Editor. |
| **Header & Mega-Menus (`NEW`, `INSIDE LATHEEVAH`, etc.)** | Shopify **Navigation Menus** (`linklists`) + `mega_card` blocks in `sections/header.liquid` | Edit menu links in *Content → Menus*; edit the 2–3 editorial photo cards per dropdown in the Theme Editor. |
| **Single Product Page** | `sections/main-product.liquid` + Product Metafields (`custom.model_notes`, `custom.fabric_care`, `custom.abaya_lengths`, `custom.opacity_note`) | Edit specs per garment directly on the Product page in Shopify Admin; layout stays consistent. |
| **About Page (`/pages/about`)** | Modular sections in `templates/page.about.json` (each band is its own editable OS 2.0 section) | Edit every headline, quote, portrait, triptych, and video inside *Online Store → Customize → Pages → About*. |

---

## 3. Proposed Redesign Plan for Latheevah

### Phase 1 — Performance & Non-Fixed Navigation
1. **Remove Lenis & heavy `pointermove`/`scroll` DOM queries** → restore pure native silky-smooth scrolling, keeping bundled GSAP + ScrollTrigger for subtle GPU-only reveals.
2. **Non-fixed 2-tier Header** that scrolls away cleanly with the page.
3. **Refined Second Nav:** `NEW IN` · `COLLECTION` · `ABAYAS` · `HIJABS` · `SMART CASUALS` · `ATELIER` · `THE EDIT` · `INSIDE LATHEEVAH` (mimicking `INTO THE FOLD` with 1 text column + 3 tall editorial portrait cards: *The Lookbook*, *Bradford Atelier*, *Our Story*).

### Phase 2 — Unified Hero & Editorial Photo/Video Homepage
4. **Unified Single-Focus Hero:** Pure full-bleed campaign photo/video hero (no engraving behind hero text — engraving stays strictly on the Atelier page), lower-third serif typography + minimal CTA, with native Shopify `<video>` support + demo looping MP4 clip.
5. **Homepage Category & Video Cadence:**
   - **3-Up Category Strip:** `NEW IN` · `ABAYAS` · `HIJABS` (labels above 4:5 portrait frames).
   - **2-Up Editorial Split:** `SMART CASUALS` (editorial photo) paired with `BOOK BRADFORD ATELIER` (autoplaying muted looping `<video>` demo clip).
   - **Signature Pieces Carousel** (keep our upgraded counter + gold progress rail).
   - **Full-Width Offer Banner:** `SMART CASUALS DUO — TWO FOR £80` + `Shop Offer ▸`.
   - **Obsidian `DISCOVER MORE` 5-Tile Gallery** → Clean Monumental Footer.

### Phase 3 — Listing Page (`/collections/*`)
6. **Minimal Top Bar & Better Sort/Filter Drawer:** Centred title + intro, `View [4-col] [2-col]` on left, underlined `Sort/Filter` on right opening a refined Latheevah slide-over drawer (upgraded beyond The Fold's plain checkbox list: visual colour swatches, crisp rectangular size chips, textile pills, clean sort radio options, active filter count badge, and sticky `View Results` / `Reset` footer).
7. **Card Hover Media Swap:** Hovering a product smoothly cross-fades to its 2nd angle image (or plays an embedded muted video preview if attached).
8. **Per-Collection Dynamic In-Grid Ads:** Wired to Shopify Collection Metafields + Metaobjects in Liquid (demonstrated per category in the live preview: Abayas → Atelier Hemming ad; Smart Casuals → Two for £80 Duo ad; Hijabs → Magnetic Pins ad).
9. **True Seamless Infinite Scroll:** `IntersectionObserver` sentinel fetches `?page=2`, `?page=3` seamlessly with zero "Load More" button or count bar.

### Phase 4 — Single Product Page, About, Lookbook, Client Care & The Edit
10. **PDP Gallery Previewer (Image 2 style):** Left vertical thumbnail strip (`1px` active border) + main portrait stage with `<` `>` arrows, bottom pagination dots, hover zoom, and bottom-left expand icon (`⤢`) opening a full-screen lightbox.
11. **Keep Sticky Bottom Add-to-Bag Bar (Image 3)** on scroll, alongside UK Size + Abaya Length (`52"`–`60"`) selectors, Size Guide drawer, and structured details (`Description`, `Fabric & Care`, `Bradford Atelier`, `Delivery & Returns` — vertical accordions or horizontal tabs).
12. **Magazine-Style About Page (`/pages/about`):** 8-band alternating white / warm-stone rhythm tailored to Latheevah's Bradford story, textiles, Atelier craft, and founder quote.
13. **Shoppable Lookbook (`/pages/lookbook`):** Chaptered campaign (`[01]`–`[03]`) with full-bleed imagery, short editorial notes, and direct `Shop Now` links.
14. **Client Care & Ordering Hub (`/pages/client-care`):** Unified delivery, returns, sizing, alterations, and studio FAQ page with clean accordions.
15. **The Edit Magazine (`/blogs/the-edit`):** Styled as a clean editorial journal with category filter tags (*All*, *Latheevah Women*, *Styling Notes*, *Textiles*).

---

## 4. Locked-In Decisions
1. **Video assets:** Native `<video>` support wired throughout Shopify + lightweight demo MP4 clips integrated into the preview so motion can be seen live.
2. **Homepage Hero:** 100% pure full-bleed campaign photo/video (no engraving behind hero text).
3. **Header:** Non-fixed 2-tier header that scrolls away cleanly with the page.
4. **Rollout:** Build **Phases 1 & 2 first**, review together, then build **Phases 3 & 4**.
