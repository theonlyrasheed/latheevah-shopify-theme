# Latheevah — Modular Shopify OS 2.0 Building-Blocks Plan

> **Status:** Proposal for Review (No code changes implemented yet)
> **Goal:** Turn Latheevah’s editorial layouts into standalone, drag-and-drop **Shopify OS 2.0 sections** and **Metaobjects** so new campaign and brand pages (*Ramadan Edit*, *Eid Campaign*, *Press*, *Events*, *Sustainability*, *Bespoke Bridal*) can be assembled directly in **Shopify Admin** with zero code and without migrating to Hydrogen.

---

## 1. Why Modular OS 2.0 Instead of Hydrogen

| Capability | Modular Shopify OS 2.0 (Recommended) | Shopify Hydrogen (Headless) |
| :--- | :--- | :--- |
| **Build new pages in Shopify Admin** | Native drag-and-drop (*Customize → Pages → Create template → + Add section*) | Lost — requires building/paying for a separate headless CMS (Sanity/Contentful) |
| **Reorder or hide bands (e.g., *Our Founder*, *YouTube Film*)** | One click (drag handle or eye icon) per section | Requires code or custom CMS schema work |
| **Shopify Apps, Checkout, Discounts, Metaobjects** | Works out-of-the-box | Requires manual API/webhook re-integration |
| **Speed & Performance** | Instant server-rendered Liquid + native scroll + lightweight GSAP | High infrastructure & maintenance overhead |
| **Ongoing Cost & Ownership** | £0 extra hosting; team can launch campaigns independently | Ongoing developer dependency + extra stack |

**Bottom line:** Everything you want — launching custom editorial pages, toggling optional bands, injecting per-collection ads, and reusing luxury layouts across the storefront — is natively what Shopify OS 2.0 JSON templates + `presets` were designed for.

---

## 2. Current State vs. Target Modular Architecture

Right now, several pages (`About`, `Lookbook`, `Client Care`, `Atelier`) are built as single multi-band sections (`sections/main-about.liquid`, `sections/main-lookbook.liquid`, `sections/main-client-care.liquid`). That keeps their text editable, **but locks their bands inside one page**.

When we modularize them:
- Every visual band becomes its own standalone `.liquid` file in `sections/` with a `presets` array.
- It immediately appears in Shopify Customizer’s **“+ Add section”** picker on **any** page, collection, product, or blog template.
- Existing pages (`templates/page.about.json`, `templates/page.lookbook.json`, `templates/page.client-care.json`) are refactored to simply **compose** those standalone sections in order.

```mermaid
flowchart LR
  subgraph Shopify["Shopify Admin Theme Customizer"]
    T1["page.about.json"]
    T2["page.lookbook.json"]
    T3["page.eid-campaign.json (New!)"]
  end

  subgraph Blocks["Reusable OS 2.0 Building Blocks (with presets)"]
    B1["editorial-split.liquid"]
    B2["editorial-triptych.liquid"]
    B3["editorial-moments.liquid"]
    B4["youtube-film-band.liquid"]
    B5["centred-statement.liquid"]
    B6["editorial-mosaic-split.liquid"]
    B7["discover-more-light.liquid"]
    B8["faq-accordion-hub.liquid"]
  end

  T1 --> B1 & B2 & B3 & B4 & B5 & B6 & B7
  T2 --> B5 & B1 & B7
  T3 --> B1 & B4 & B2 & B7
```

---

## 3. Inventory of Standalone Building Blocks

### A. 8 New Standalone Sections to Extract

Every section below will include:
- A **`Surface / Background` selector** (`Pure White #FFFFFF`, `Warm Linen #FAF8F3`, `Obsidian #16161A`) so consecutive sections naturally alternate without visual monotony.
- **Top/Bottom spacing controls** (`Compact`, `Standard`, `Editorial`, `None`) to eliminate unwanted whitespace gaps between bands.
- A **`presets` entry** grouped under clear names in the Shopify section picker (e.g., `Latheevah · Editorial Split`).

| # | New Section File | Visual Pattern | Key Configurable Settings | Replaces / Powers |
| :--- | :--- | :--- | :--- | :--- |
| **1** | `sections/editorial-split.liquid` | 50/50 portrait image + editorial copy split | Image Left/Right toggle, eyebrow, heading, rich text, optional italic pull-quote, optional founder signature/name, underlined CTA link, surface colour | About Hero, **Our Founder** split, Lookbook chapters, Atelier story bands |
| **2** | `sections/editorial-triptych.liquid` | Asymmetric copy left + 3-frame vertical portrait triptych right | Eyebrow, heading, body, CTA, 3 image pickers with optional captions, surface colour | About *“Designed to Dress You”* band, seasonal craft stories |
| **3** | `sections/editorial-moments.liquid` | Large portrait left + copy & 2 inset portraits right | Main portrait, 2 inset portraits, eyebrow, heading, body, optional CTA | About *“The Moments That Matter”* band, Ramadan/Eid look stories |
| **4** | `sections/youtube-film-band.liquid` | Full-width 16:9 campaign film player | YouTube/Vimeo URL **or** Shopify-hosted MP4 video, custom poster image, play button overlay, caption, aspect ratio (`16:9` / `21:9`), click-to-play facade (zero page-load drag) | About film band below *Moments That Matter*, campaign film drops |
| **5** | `sections/centred-statement.liquid` | Centred magazine statement / manifesto | Eyebrow, condensed Cinzel heading, max-width prose, optional italic pull-quote, optional underlined CTA, surface colour | About *“A Brand Built on Quiet Confidence”*, Lookbook intro header, Press intro |
| **6** | `sections/editorial-mosaic-split.liquid` | 6-photo 3×2 mosaic + editorial copy panel | Mosaic Left/Right toggle, 6 image blocks, eyebrow, heading, body, CTA | About *“Crafted in Bradford”* community/atelier mosaic |
| **7** | `sections/discover-more-light.liquid` | Balanced 4-column editorial strip (light/warm-stone) | Section heading, 2–4 image card blocks, title, optional overlay text position (top-left / centre / below), `▸` CTA link, surface colour | About / Lookbook / Article *Discover More* band |
| **8** | `sections/faq-accordion-hub.liquid` | Two-column sticky quick-nav + categorized accordions & optional table | Category blocks, Q&A accordion blocks, optional delivery/sizing table block, contact CTA card | Client Care / Ordering page, Atelier FAQs, International Shipping page |

### B. Existing Reusable Sections (Keep & Standardize `presets`)

These sections are already standalone in `sections/` — we will audit and ensure every one has clean `presets`, consistent spacing controls, and surface toggles:

- `sections/hero-engraved.liquid` — Full-bleed campaign photo or looping MP4 video hero
- `sections/category-trio.liquid` — 3-up portrait category cards (*Abayas*, *Hijabs*, *Smart Casuals*)
- `sections/editorial-duo-media.liquid` — 50/50 campaign photo + looping MP4 video split
- `sections/editorial-lookbook.liquid` — Horizontal signature pieces product carousel
- `sections/offer-banner.liquid` — Full-width promotional banner (*Any Two for £80*, zero extra outer padding)
- `sections/discover-more.liquid` — Obsidian 5-tile dark editorial grid (homepage)
- `sections/atelier-tariff-dark.liquid` — Dark architectural service/tariff table
- `sections/bradford-studio.liquid` — Bradford studio location, hours, and booking band

---

## 4. Shopify Metaobjects Blueprint (Dynamic Structured Data)

For repeating data that shouldn’t be re-typed inside every template, we will document and wire 3 clean Metaobject definitions in **Shopify Admin → Content → Metaobjects**:

1. **`collection_promo_tile`** *(already wired in `sections/main-collection.liquid` via `collection.metafields.custom.in_grid_promos`)*
   - Fields: `position` (integer, e.g. 4 or 9), `layout` (`card_1col` / `wide_2col` / `full_banner`), `eyebrow`, `heading`, `subcopy`, `cta_label`, `cta_url`, `image`, `video` (optional MP4), `theme` (`obsidian` / `warm_stone`).
   - Result: Every collection (*Abayas*, *Hijabs*, *Smart Casuals*, *New In*) has its own tailored in-grid editorial promos managed directly from the Collection editor.

2. **`atelier_tariff_item`** *(for `sections/atelier-tariff-dark.liquid` and Atelier page)*
   - Fields: `category` (*Alterations*, *Bespoke Abayas*, *Bridal & Occasion*), `service_name`, `price_from`, `turnaround_note`, `sort_order`.
   - Result: Update pricing once in Metaobjects and it updates everywhere on the storefront.

3. **`lookbook_chapter`** *(optional dynamic source for `editorial-split.liquid`)*
   - Fields: `chapter_number` (`[01]`), `title`, `story`, `portrait_image`, `featured_collection`.
   - Result: Publish new seasonal lookbooks by adding entries without touching templates.

---

## 5. Refactored JSON Page Templates

Once the 8 standalone sections are extracted, the existing pages become clean, lightweight JSON compositions:

- **`templates/page.about.json`** → Composes:
  1. `editorial-split` *(About Hero)*
  2. `editorial-triptych` *(Designed to Dress You)*
  3. `editorial-moments` *(The Moments That Matter)*
  4. `youtube-film-band` *(Optional — hide with 1 click in Customizer)*
  5. `centred-statement` *(Quiet Confidence)*
  6. `editorial-split` *(Our Founder — Optional — hide with 1 click in Customizer)*
  7. `editorial-mosaic-split` *(Crafted in Bradford)*
  8. `discover-more-light` *(4-column Discover More)*
- **`templates/page.lookbook.json`** → Composes `centred-statement` + `editorial-split` chapters (`[01]`–`[03]`) + `discover-more-light`.
- **`templates/page.client-care.json`** → Composes `centred-statement` + `faq-accordion-hub` + `discover-more-light`.
- **Any future custom page** (e.g. *Ramadan Edit*): In Shopify Admin, click **Pages → Create template**, pick any combination of the 16 reusable Latheevah sections, add copy/photos/videos, and publish.

---

## 6. Live Shopify Parity Polish (Included in Implementation)

While modularizing, we will also include two small parity upgrades so the live Shopify `.zip` matches the interactive preview 1:1:

1. **Extract `snippets/pdp-lightbox.liquid`** and render it inside `layout/theme.liquid` (wired to `[data-pdp-expand]` in `sections/main-product.liquid`) so live Shopify product pages get the exact same full-viewport white editorial lightbox gallery (zoom toggle, prev/next arrows, keyboard navigation, image counter, and thumbnail strip).
2. **Keep `main-about.liquid`, `main-lookbook.liquid`, and `main-client-care.liquid` deprecated cleanly** (or archived/removed once templates point to the new modular sections) so the Shopify section picker stays uncluttered and never shows duplicate sections.

---

## 7. Proposed Implementation Order

| Step | Scope | Deliverable |
| :--- | :--- | :--- |
| **Step 1** | Create the 8 standalone OS 2.0 `.liquid` sections with full schemas, `presets`, surface selectors, and spacing controls | 8 new files in `sections/` |
| **Step 2** | Standardize `presets` + spacing/surface controls on the existing 8 reusable sections + add `snippets/pdp-lightbox.liquid` to `layout/theme.liquid` | Updated `sections/*.liquid`, `snippets/pdp-lightbox.liquid`, `layout/theme.liquid` |
| **Step 3** | Refactor `templates/page.about.json`, `page.lookbook.json`, and `page.client-care.json` to compose the modular sections; add a `METAOBJECTS_SETUP_GUIDE.md` for Shopify Admin | Refactored `templates/*.json` + guide |
| **Step 4** | Verify visual parity in preview + repackage `dist/latheevah-shopify-os2-theme.zip` + push to GitHub (`theonlyrasheed`) | Updated ZIP & GitHub repo |

---

## 8. Quick Questions Before We Build

1. **Remove old monolith sections?** Once `page.about.json`, `page.lookbook.json`, and `page.client-care.json` use the new modular sections, should we delete the old `main-about.liquid`, `main-lookbook.liquid`, and `main-client-care.liquid` files so your Shopify section list stays clean? *(Recommended: Yes)*
2. **Any extra building block you want included now?** For example, a **Press / As Seen In logo bar**, a **Bespoke Appointment Form** standalone section, or a **Featured Article / Journal Strip**?
