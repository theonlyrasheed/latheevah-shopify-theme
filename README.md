# Latheevah — Shopify OS 2.0 Theme

Architectural luxury Shopify Online Store 2.0 theme and synced local browser preview sharing `assets/` styles, JavaScript controllers, GSAP 3 motion, and Bradford studio media.

## Layout
```text
assets/      # Modular CSS, production JS, GSAP 3 + ScrollTrigger, WebPs, SVGs, MP4s
config/      # settings_schema.json & settings_data.json
layout/      # theme.liquid
locales/     # en.default.json
sections/    # 34 OS 2.0 .liquid sections (incl. static overlay drawers & modal)
snippets/    # 4 reusable snippets (filter-drawer, lth-payment-icons, pdp-lightbox, product-card)
templates/   # 15 OS 2.0 JSON templates
preview/     # Local browser preview (excluded from Shopify ZIP)
scripts/     # package_shopify_zip.py, compile_artifact.py, generate_engravings.py
dist/        # Packaged Shopify upload ZIP
```

## Commands
- **Local preview:** `python3 -m http.server 8000` then open `http://localhost:8000/preview/`
- **Package Shopify ZIP:** `python3 scripts/package_shopify_zip.py`
- **Compile standalone docs preview:** `python3 scripts/compile_artifact.py`
- **Shopify CLI:** `shopify theme dev --store your-store.myshopify.com` / `shopify theme check`

## Remaining Phase 2 Live-Store Work
- **Cart Drawer AJAX:** Wire `sections/cart-drawer.liquid` to `/cart.js`, `/cart/add.js`, `/cart/change.js`, and `name="note"` for live add-to-bag, quantity steppers, order notes, and the 2-for-£80 Duo Deal discount.
- **Predictive Search:** Connect `#searchInput` in `assets/lth-nav.js` to `/search/suggest.json` to populate `#searchResults` live (Enter currently redirects to `/search?q=...`).
- **Atelier Booking & Tariff:** Bind `sections/main-atelier.liquid` tariff tabs and intake form to live Metaobjects / booking product or contact submission.

See [`guides/METAOBJECTS_SETUP_GUIDE.md`](guides/METAOBJECTS_SETUP_GUIDE.md) for Shopify Admin custom data and Metaobject setup.
