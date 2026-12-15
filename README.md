# Latheevah — Architectural Luxury Storefront (Shopify OS 2.0 + Synced Preview)

An Online Store 2.0 Shopify theme and live local preview sharing a single source of truth across `assets/` CSS, GSAP 3 spring motion JS, and bespoke architectural intaglio WebP engravings.

## Typography & Palette
- **Display Uppercase (`--lth-font-display`):** `Cinzel`
- **Editorial Serif & Italics (`--lth-font-serif`):** `Sorts Mill Goudy`
- **UI & Body Sans (`--lth-font-sans`):** `Montserrat` (`300`, `400`, `500`, `600`)
- **Surfaces & Accents:** `#FAF8F3` Palace Alabaster · `#FFFFFF` Raised Surface · `#1A1917` Primary Ink · `#C6A664` Warm Champagne Gold (`#B59452` hover) · `#16161A` Obsidian Dark · `#040404` Announcement Bar

## Engraving Assets (`assets/`)
| File | Role |
| --- | --- |
| `lth-hero-engraving.webp` | Grand Palace Chandelier intaglio recolored to Latheevah Champagne Gold & Charcoal Ink |
| `lth-hero-engraving-gold.webp` | Luminous Champagne Gold variant for `#16161A` Obsidian Dark bands |
| `lth-salon-engraving.webp` | Custom horizontal intaglio line-engraving generated from `interior-salon.jpg` |
| `lth-salon-engraving-gold.webp` | Woven Champagne Gold salon engraving texture for `#16161A` Obsidian Atelier |
| `lth-footer-engraving.webp` + `lth-footer-engraving-matte.webp` | 3-Layer Bridge Matte depth occlusion on `#FAF8F3` (`monumental-nameband.liquid`) |
| `lth-footer-engraving-dark.webp` + `lth-footer-engraving-matte-dark.webp` | 3-Layer Bridge Matte depth occlusion over the pure-white `LATHEEVAH` monument on `#16161A` (`footer-monumental.liquid`) |

## Folder Structure
```text
latheevah-shopify-theme/
├── assets/         # Shared CSS, GSAP JS, and WebP engravings
├── config/         # Shopify Theme Editor settings_schema.json & settings_data.json
├── layout/         # Master theme.liquid
├── locales/        # en.default.json (UK English)
├── sections/       # 11 modular .liquid sections with {% schema %} JSON blocks
├── snippets/       # lth-divider.liquid, product-card.liquid, cart-drawer.liquid
├── templates/      # 7 OS 2.0 JSON templates (index, collection, product, blog, about, atelier, contact)
├── preview/        # Live local preview (preview/index.html) sharing ../assets/ directly
├── scripts/        # generate_engravings.py & package_shopify_zip.py
└── dist/           # Ready-to-upload latheevah-shopify-os2-theme.zip
```

## Deploying to Shopify
### Option 1: Direct ZIP Upload (Fastest — Zero CLI needed)
Upload `dist/latheevah-shopify-os2-theme.zip` directly in **Shopify Admin → Online Store → Themes → Add theme → Upload zip file**.
*(Re-build the ZIP anytime after editing files with `python3 scripts/package_shopify_zip.py`.)*

### Option 2: Shopify CLI Live Sync
Run from inside `latheevah-shopify-theme/`:
```bash
shopify theme dev --store your-store.myshopify.com
```
*(Shopify CLI ignores `preview/`, `scripts/`, and `dist/` automatically, or you can add them to `.shopifyignore`.)*

## Generating Custom Engravings from New Photos
Run `python3 scripts/generate_engravings.py` (or call `generate_intaglio_from_photo()`) to convert any high-resolution studio photograph into a Latheevah Gold & Ink horizontal intaglio WebP.
