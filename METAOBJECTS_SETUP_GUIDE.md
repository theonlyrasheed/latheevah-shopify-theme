# Latheevah — Shopify Admin & Metaobjects Setup Guide

This theme is architected as a **modular Shopify OS 2.0 building-block system**. You can build brand-new campaign, editorial, and service pages directly inside **Shopify Admin → Online Store → Themes → Customize** without touching Liquid or migrating to Hydrogen.

---

## 1. How to Create a New Custom Page (Zero Code)

1. In Shopify Admin, go to **Online Store → Themes → Customize**.
2. Open the top page selector → **Pages → Create template**.
3. Give it a name (e.g., `ramadan-edit` or `eid-campaign`) and base it on **`page.campaign-starter`** (or `Default page`).
4. Click **+ Add section** and choose any block under **Latheevah Editorial** or **Latheevah Storefront**:
   - **Latheevah · Editorial Split** (`sections/editorial-split.liquid`) — 50/50 image + copy split, image left/right flip, optional pull-quote & founder signature, full-bleed or contained Lookbook style.
   - **Latheevah · Editorial Triptych** (`sections/editorial-triptych.liquid`) — Asymmetric copy + 3 vertical portraits.
   - **Latheevah · Editorial Moments** (`sections/editorial-moments.liquid`) — Main portrait left + copy & 2 inset portraits right.
   - **Latheevah · Campaign Film** (`sections/youtube-film-band.liquid`) — Supports **Shopify MP4** (zero YouTube branding, cleanest luxury player) OR **YouTube / Vimeo URL** (custom poster facade until clicked).
   - **Latheevah · Centred Statement** (`sections/centred-statement.liquid`) — Centred manifesto or page header with optional breadcrumb & jump-link pills.
   - **Latheevah · Mosaic Split** (`sections/editorial-mosaic-split.liquid`) — 6-photo 3×2 mosaic + editorial copy panel.
   - **Latheevah · Discover Strip** (`sections/discover-more-light.liquid`) — Balanced 4-column light/warm-stone discovery grid.
   - **Latheevah · FAQ & Care Hub** (`sections/faq-accordion-hub.liquid`) — Sticky quick-nav + 4-column tables, FAQ accordions, and policy blocks.
5. Every building block lets you choose its **Background Surface** (`Pure White #FFFFFF`, `Warm Linen #FAF8F3`, `Warm Stone #F5F3EE`, or `Obsidian #16161A`) and **Vertical Padding**, and can be reordered or hidden with the eye icon at any time.
6. Go to **Online Store → Pages → Add page**, set the **Theme template** dropdown to your new template, and click **Save**.

---

## 2. Setting Up Per-Collection In-Grid Editorial Promos (Metaobjects)

Your collection page (`sections/main-collection.liquid`) already reads `collection.metafields.custom.in_grid_promos` so **Abayas**, **Hijabs**, **Smart Casuals**, and **New In** can each have their own tailored editorial ads inside the product grid.

### Step A — Create the Metaobject Definition
Go to **Settings → Custom data → Metaobjects → Add definition**:
- **Name:** `Collection Promo Tile` (type: `collection_promo_tile`)
- **Fields:**
  | Field Name | Key | Type | Notes |
  | :--- | :--- | :--- | :--- |
  | Position | `position` | Integer | Slot index in grid (e.g. `4` or `9`) |
  | Layout | `layout` | Single line text | `card_1col`, `wide_2col`, or `full_banner` |
  | Eyebrow | `eyebrow` | Single line text | e.g. `SMART CASUALS DUO` |
  | Heading | `heading` | Single line text | e.g. `ANY TWO FOR £80` |
  | Subcopy | `subcopy` | Multi-line text | Short 1-line description |
  | CTA Label | `cta_label` | Single line text | e.g. `Shop Offer` |
  | CTA URL | `cta_url` | URL | Destination link |
  | Image | `image` | File (Images) | Campaign portrait or wide photo |
  | Video | `video` | File (Videos) | Optional looping MP4 clip |
  | Theme | `theme` | Single line text | `obsidian` or `warm_stone` |

### Step B — Attach to Collections
Go to **Settings → Custom data → Collections → Add definition**:
- **Name:** `In-Grid Promos`
- **Namespace & key:** `custom.in_grid_promos`
- **Type:** Metaobject → **Collection Promo Tile** → **List of entries**

Now open any Collection in Shopify Admin, scroll to **Metafields → In-Grid Promos**, and pick the exact editorial tiles for that collection.

---

## 3. Recommended Optional Metaobjects (As You Scale)

- **`atelier_tariff_item`** (`category`, `service_name`, `price_from`, `turnaround_note`, `sort_order`) — Manage all Bradford Atelier alteration and bespoke prices from one table in *Content → Metaobjects*.
- **`lookbook_chapter`** (`chapter_number`, `title`, `story`, `portrait_image`, `featured_collection`) — Publish new seasonal lookbooks by adding entries and connecting them as dynamic sources to `editorial-split.liquid`.

---

## 4. Clean Theme Directory Map

```text
latheevah-shopify-theme/
├── assets/                 # Tokens, base/section CSS, GSAP, storefront JS, imagery & MP4 clips
├── config/                 # settings_schema.json & settings_data.json
├── layout/                 # theme.liquid (renders header, footer, cart, welcome modal & pdp-lightbox)
├── sections/
│   ├── # Global Chrome
│   ├── announcement-bar.liquid
│   ├── header.liquid
│   ├── footer-monumental.liquid
│   ├── # Storefront & Commerce
│   ├── hero-engraved.liquid
│   ├── category-trio.liquid
│   ├── editorial-duo-media.liquid
│   ├── editorial-lookbook.liquid
│   ├── offer-banner.liquid
│   ├── discover-more.liquid
│   ├── main-collection.liquid
│   ├── main-product.liquid
│   ├── main-blog.liquid
│   ├── main-article.liquid
│   ├── main-atelier.liquid
│   ├── main-contact.liquid
│   ├── atelier-tariff-dark.liquid
│   ├── bradford-studio.liquid
│   ├── # Modular OS 2.0 Editorial Building Blocks (Reusable on Any Page)
│   ├── editorial-split.liquid
│   ├── editorial-triptych.liquid
│   ├── editorial-moments.liquid
│   ├── youtube-film-band.liquid
│   ├── centred-statement.liquid
│   ├── editorial-mosaic-split.liquid
│   ├── discover-more-light.liquid
│   └── faq-accordion-hub.liquid
├── snippets/               # cart-drawer, filter-drawer, pdp-lightbox, product-card, lth-payment-icons, welcome-modal
└── templates/              # index, collection, product, blog, article, page.about, page.lookbook,
                            # page.client-care, page.atelier, page.contact, page.campaign-starter
```
