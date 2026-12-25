# Latheevah — Shopify Admin & Metaobjects Setup Guide

This theme is a modular Shopify OS 2.0 building-block system. Build campaign, editorial, and service pages directly inside **Shopify Admin → Online Store → Themes → Customize** without editing Liquid.

---

## 1. Create a New Custom Page (Zero Code)

1. Go to **Online Store → Themes → Customize**.
2. Open the top page selector → **Pages → Create template**.
3. Name it (e.g., `ramadan-edit` or `eid-campaign`) and base it on **`page.campaign-starter`** (or `Default page`).
4. Click **+ Add section** and pick any reusable editorial section:
   - **Editorial Split** (`sections/editorial-split.liquid`) — 50/50 image + copy split, flip left/right, optional pull-quote & founder signature.
   - **Editorial Triptych** (`sections/editorial-triptych.liquid`) — Asymmetric copy + 3 vertical portraits.
   - **Editorial Moments** (`sections/editorial-moments.liquid`) — Main portrait left + copy & 2 inset portraits right.
   - **Latheevah · Campaign Film** (`sections/youtube-film-band.liquid`) — Shopify MP4 (zero YouTube branding) or YouTube/Vimeo URL with poster facade.
   - **Centred Statement** (`sections/centred-statement.liquid`) — Centred manifesto or page header with optional breadcrumb & jump-link pills.
   - **Latheevah · Mosaic Split** (`sections/editorial-mosaic-split.liquid`) — 6-photo 3×2 mosaic + editorial copy panel.
   - **Discover Strip** (`sections/discover-more-light.liquid`) — Balanced 4-column light/warm-stone discovery grid.
   - **FAQ & Care Hub** (`sections/faq-accordion-hub.liquid`) — Sticky quick-nav + sizing tables, FAQ accordions, and policy blocks.
5. Configure **Background Surface** (`Pure White #FFFFFF`, `Warm Linen #FAF8F3`, `Warm Stone #F5F3EE`, or `Obsidian #16161A`) and **Vertical Padding** per section.
6. Under **Online Store → Pages → Add page**, assign the new **Theme template** and click **Save**.

---

## 2. Per-Collection In-Grid Editorial Promos (`custom.in_grid_promos`)

`sections/main-collection.liquid` reads `collection.metafields.custom.in_grid_promos` first. If no Metaobject entries are assigned to a collection, it falls back to the Theme Editor **In-Grid Promo Card** blocks (and then to the 2 built-in default promos at slots `2` and `6`).

### Step A — Create the Metaobject Definition
Go to **Settings → Custom data → Metaobjects → Add definition**:
- **Name:** `Collection Promo Tile` (type: `collection_promo_tile`)
- **Fields:**
  | Field Name | Key | Type | Notes |
  | :--- | :--- | :--- | :--- |
  | Grid Slot | `grid_slot` | Integer | Insert after product # (e.g., `2` or `6`) |
  | Style | `style` | Single line text | `cream` or `full` |
  | Eyebrow | `eyebrow` | Single line text | Used in `cream` style (e.g., `Need a LITTLE HELP?`) |
  | Heading | `heading` | Single line text | Used in `full` style (e.g., `TWO FOR £80`) |
  | Subtext | `subtext` | Multi-line text | Short supporting copy |
  | Image | `image` | File (Images) | Campaign portrait or salon photo |
  | Video | `video` | File (Videos) | Optional looping MP4 clip (takes priority over image) |
  | CTA Label | `cta_label` | Single line text | e.g., `Explore` or `Shop Now` |
  | CTA Link | `cta_link` | URL | Destination link |

### Step B — Attach to Collections
Go to **Settings → Custom data → Collections → Add definition**:
- **Name:** `In-Grid Promos`
- **Namespace & key:** `custom.in_grid_promos`
- **Type:** Metaobject → **Collection Promo Tile** → **List of entries**

Open any Collection in Shopify Admin, scroll to **Metafields → In-Grid Promos**, and select its tiles.

---

## 3. Product Metafields (`sections/main-product.liquid`)

Go to **Settings → Custom data → Products → Add definition** to override the PDP defaults per garment:
- **`custom.opacity_note`** (Single line text / Multi-line text) — Overrides the **Fit & Modesty** spec bullet.
- **`custom.model_notes`** (Single line text) — Overrides the **Model Notes** spec bullet.
- **`custom.fabric_care`** (Rich text / Multi-line text) — Overrides the **Fabric & Care** accordion content.

---

## 4. Navigation, Mega-Menu Cards & Footer

- **Header Nav & Sub-Navs (`sections/header.liquid`):**
  - Build up to 3-level nested menus in **Content → Menus** (Top Link → Column Heading → Sub-links), then select it under **Customize → Header Navigation → Main Navigation Menu**. It automatically drives the desktop bar, hover mega-menus, and mobile drill-down drawer.
  - **Mega Menu Cards:** Once a custom **Main Navigation Menu** is assigned, add **Mega Menu Card** blocks inside **Header Navigation** to show portrait photo cards beside your sub-nav columns. Set **Parent Menu Link Title** to the matching top-level link name (matched case-insensitively, e.g., `Abayas` or `abayas`). Built-in fallback cards only render when **Main Navigation Menu** is left blank.
  - Optional: assign **Mobile Utility Menu** for the mobile drawer's bottom links, and configure **Shopify Markets** for live country/currency options.
- **Footer (`sections/footer-monumental.liquid`):**
  - Create menus in **Content → Menus** and add up to 4 **Link Column** blocks in **Customize → Monumental Footer**.
  - Set **Bottom Legal Menu**, newsletter copy, Bradford Studio contact details, and social links directly in **Monumental Footer** settings.

### Policies & Legal Pages Pre-Launch Checklist
- Fill in **Settings → Policies** for Privacy Policy, Refund Policy, Shipping Policy, and Terms of Service so `/policies/*` links resolve cleanly.
- Create `/pages/cookie-policy` under **Online Store → Pages** using the `Default page` template.
- Enable the customer cookie banner under **Settings → Customer privacy**.
- Optionally assign custom **Client Care** and **Legal** menus under **Customize → Monumental Footer** to override the built-in fallback links.

---

## 5. Recommended Optional Metaobjects (As You Scale)

- **`atelier_tariff_item`** (`category`, `service_name`, `price_from`, `turnaround_note`, `sort_order`) — Manage Bradford Atelier pricing from one table in *Content → Metaobjects*.
- **`lookbook_chapter`** (`chapter_number`, `title`, `story`, `portrait_image`, `featured_collection`) — Publish seasonal lookbooks connected as dynamic sources to `editorial-split.liquid`.
