/* ==========================================================================
   LATHEEVAH — LOCAL PREVIEW MOCK SPA ENGINE (preview/preview-app.js)
   Preview-only #view-* router, catalog/articles/tariff fixtures, mock bag
   with 2-for-£80 Duo Deal & £50 UK delivery gauge, preview search/filters/
   blog/PDP/article renderers, and preview form toast intercepts.
   NEVER included in Shopify production theme archives.
   ========================================================================== */

(function () {
  'use strict';

  window.__LTH_PREVIEW_MODE__ = true;
  window.LTH = window.LTH || {};

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const fmtGBP = (n) => (window.LTH.fmtGBP ? window.LTH.fmtGBP(n) : '£' + Number(n).toFixed(2));
  const assetUrl = (file) =>
    window.LTH.assetUrl
      ? window.LTH.assetUrl(file)
      : (window.LTH_ASSET_BASE || '../assets/') + file;
  const openOverlay = (id) => window.LTH.openOverlay && window.LTH.openOverlay(id);
  const closeOverlay = (id) => window.LTH.closeOverlay && window.LTH.closeOverlay(id);
  const showToast = (msg, ms) => window.LTH.showToast && window.LTH.showToast(msg, ms);

  const ICONS = {
    bookmark: `<svg class="lth-icon lth-icon--sm" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 15.2l-5.1-4.8a3.4 3.4 0 0 1 4.8-4.8L9 5.9l.3-.3a3.4 3.4 0 0 1 4.8 4.8L9 15.2z"/></svg>`,
    arrowRight: `<svg class="lth-btn__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8h10.5M9 4l4 4-4 4"/></svg>`
  };

  /* ------------------------------------------------------------------------
     STUDIO LOOKBOOK FIXTURE CATALOG, TARIFF & JOURNAL
     ------------------------------------------------------------------------ */
  const PRODUCTS = [
    {
      id: 'LTH-ABY-001',
      handle: 'manaal-nida-abaya',
      name: 'Manaal Nida Abaya',
      subtitle: 'Closed Silhouette',
      category: 'Abayas',
      fabric: 'Nida Crepe',
      price: 95,
      duoDeal: false,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      swatches: [
        { name: 'Obsidian Matte', hex: '#16161A' },
        { name: 'Warm Stone', hex: '#C8BFB0' }
      ],
      activeSwatch: 0,
      asset: 'lth-prod-abaya-manaal.webp',
      desc: 'Cut from high-density Korean matte Nida crepe with subtle champagne-gold inner cuff piping, deep concealed side pockets, and a composed full-length drape.'
    },
    {
      id: 'LTH-HIJ-001',
      handle: 'zaytoon-modal-hijab',
      name: 'Zaytoon Modal Hijab',
      subtitle: 'Micro-Rolled Hem',
      category: 'Hijabs',
      fabric: 'Modal',
      price: 25,
      duoDeal: false,
      sizes: ['One Size'],
      swatches: [
        { name: 'Signature Olive', hex: '#555E47' },
        { name: 'Warm Alabaster', hex: '#DFD6C7' }
      ],
      activeSwatch: 0,
      asset: 'lth-prod-hijab-zaytoon.webp',
      desc: 'Spun from breathable Lenzing beechwood modal in Signature Olive. Lightweight opacity that frames the face softly without slipping or bulk.'
    },
    {
      id: 'LTH-SMC-001',
      handle: 'crimson-dusk-trouser',
      name: 'Crimson Dusk Tailored Trouser',
      subtitle: 'Wide-Leg Cut',
      category: 'Smart Casuals',
      fabric: 'Structured Cotton',
      price: 48,
      duoDeal: true,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      swatches: [
        { name: 'Crimson Dusk', hex: '#5E2730' },
        { name: 'Obsidian', hex: '#1A1917' }
      ],
      activeSwatch: 0,
      asset: 'lth-prod-trouser-crimson.webp',
      desc: 'Architectural front-pleated wide-leg trouser in breathable 100% cotton twill. Eligible for our automatic 2 for £80 Smart Casuals Duo Deal.'
    },
    {
      id: 'LTH-CRP-001',
      handle: 'ponte-roma-tailored-blazer',
      name: 'Darley Double-Breasted Blazer',
      subtitle: 'Longline Tailoring',
      category: 'Tailoring',
      fabric: 'Ponte Roma',
      price: 110,
      duoDeal: false,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      swatches: [
        { name: 'Charcoal Obsidian', hex: '#232326' },
        { name: 'Midnight Navy', hex: '#1D2636' }
      ],
      activeSwatch: 0,
      asset: 'lth-prod-blazer-ponte.webp',
      desc: 'Longline modest blazer engineered in heavy Ponte Roma double-knit to maintain crisp shoulder and lapel structure across ten-hour workdays.'
    },
    {
      id: 'LTH-ABY-002',
      handle: 'fatimah-embroidered-abaya',
      name: 'Fatimah Embroidered Abaya',
      subtitle: 'Occasion Open-Front',
      category: 'Abayas',
      fabric: 'Nida Crepe',
      price: 115,
      duoDeal: false,
      sizes: ['S', 'M', 'L', 'XL'],
      swatches: [
        { name: 'Obsidian / Champagne', hex: '#C6A664' },
        { name: 'Tonal Obsidian', hex: '#16161A' }
      ],
      activeSwatch: 0,
      asset: 'lth-prod-abaya-fatimah.webp',
      desc: 'Front-open occasion abaya finished with intricate tonal champagne-gold botanical embroidery along the placket and wudhu-friendly cuffs.'
    },
    {
      id: 'LTH-SMC-002',
      handle: 'midnight-pleated-trouser',
      name: 'Midnight Slate Trouser',
      subtitle: 'Fluid Tailoring',
      category: 'Smart Casuals',
      fabric: 'Structured Cotton',
      price: 48,
      duoDeal: true,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      swatches: [
        { name: 'Midnight Navy', hex: '#1E2838' },
        { name: 'Obsidian', hex: '#1A1917' }
      ],
      activeSwatch: 0,
      asset: 'lth-prod-trouser-navy.webp',
      desc: 'Full-length relaxed tailored trouser in deep midnight cotton sateen. Mix and match any 2 Smart Casual trousers for £80.'
    },
    {
      id: 'LTH-SMC-003',
      handle: 'zuri-palazzo-trouser',
      name: 'Zuri Sand Palazzo Trouser',
      subtitle: 'High-Waist Pleat',
      category: 'Smart Casuals',
      fabric: 'Structured Cotton',
      price: 48,
      duoDeal: true,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      swatches: [
        { name: 'Champagne Sand', hex: '#D2C3A8' },
        { name: 'Espresso', hex: '#342A24' }
      ],
      activeSwatch: 0,
      asset: 'lth-prod-trouser-palazzo.webp',
      desc: 'Double-pleated palazzo silhouette in warm travertine sand cotton with concealed side zip. Eligible for the automatic 2 for £80 Duo Deal.'
    },
    {
      id: 'LTH-ACC-001',
      handle: 'cloud-clasp-magnetic-pins',
      name: 'Brushed Gold Magnetic Clasps',
      subtitle: 'Set of Six Pairs',
      category: 'Accessories',
      fabric: 'Chiffon Safe',
      price: 28,
      duoDeal: false,
      sizes: ['One Size'],
      swatches: [
        { name: 'Brushed Champagne', hex: '#C6A664' },
        { name: 'Matte Obsidian', hex: '#1A1917' }
      ],
      activeSwatch: 0,
      asset: 'lth-prod-pins-cloud.webp',
      desc: 'Satin-brushed neodymium magnetic clasps engineered to anchor delicate modal, silk, and georgette weaves without pinholes or snagging.'
    },
    {
      id: 'LTH-ACC-002',
      handle: 'sovereign-atelier-clasps',
      name: 'Sovereign Petit Hijab Weights',
      subtitle: 'Set of Four',
      category: 'Accessories',
      fabric: 'Chiffon Safe',
      price: 26,
      duoDeal: false,
      sizes: ['One Size'],
      swatches: [{ name: 'Antique Brass', hex: '#9E8148' }],
      activeSwatch: 0,
      asset: 'lth-prod-clips-sovereign.webp',
      desc: 'Low-profile weighted magnetic discs designed for invisible under-chin security across long days.'
    },
    {
      id: 'LTH-ACC-003',
      handle: 'lumiere-evening-clasps',
      name: 'Lumière Champagne Clasps',
      subtitle: 'Evening Edition',
      category: 'Accessories',
      fabric: 'Chiffon Safe',
      price: 26,
      duoDeal: false,
      sizes: ['One Size'],
      swatches: [{ name: 'Warm Gold', hex: '#D1B374' }],
      activeSwatch: 0,
      asset: 'lth-prod-pins-lumiere.webp',
      desc: 'Warm champagne-gold magnetic evening clasps presented in a linen-lined Bradford studio keepsake box.'
    }
  ];

  const LOOKBOOK_IDS = ['LTH-ABY-001', 'LTH-HIJ-001', 'LTH-SMC-001', 'LTH-CRP-001', 'LTH-ABY-002', 'LTH-SMC-003'];

  const ALT_ASSETS = {
    'LTH-ABY-001': 'lth-editorial-confidence.webp',
    'LTH-ABY-002': 'lth-hero-campaign.webp',
    'LTH-HIJ-001': 'lth-editorial-confidence.webp',
    'LTH-SMC-001': 'lth-prod-trouser-navy.webp',
    'LTH-SMC-002': 'lth-prod-trouser-crimson.webp',
    'LTH-SMC-003': 'lth-editorial-confidence.webp',
    'LTH-CRP-001': 'lth-atelier-workroom.webp',
    'LTH-ACC-001': 'lth-prod-clips-sovereign.webp',
    'LTH-ACC-002': 'lth-prod-pins-lumiere.webp',
    'LTH-ACC-003': 'lth-prod-pins-cloud.webp'
  };

  const COLLECTION_PROMOS = {
    All: [
      {
        slot: 1,
        style: 'cream',
        eyebrow: 'Need a <em>LITTLE HELP?</em>',
        copy: "Whether it's abaya length, sizing or bespoke tailoring, our Bradford Atelier is only a click away.",
        img: 'lth-interior-salon.jpg',
        cta: 'Book an <strong>ATELIER APPOINTMENT</strong>',
        nav: 'ATELIER'
      },
      {
        slot: 4,
        style: 'full',
        heading: 'TWO FOR £80',
        sub: 'THE SMART CASUALS DUO',
        img: 'lth-prod-trouser-crimson.webp',
        cta: 'Shop <strong>NOW</strong>',
        cat: 'Smart Casuals'
      }
    ],
    Abayas: [
      {
        slot: 1,
        style: 'cream',
        eyebrow: 'Custom <em>ABAYA LENGTHS</em>',
        copy: 'Between 52" and 60"? Our Darley Street seamstresses hem your abaya to the exact inch in 5–7 days.',
        img: 'lth-atelier-workroom.webp',
        cta: 'Book <strong>HEMMING</strong>',
        nav: 'ATELIER'
      }
    ],
    'Smart Casuals': [
      {
        slot: 1,
        style: 'full',
        heading: 'TWO FOR £80',
        sub: 'AUTOMATIC DUO RATE IN BAG',
        img: 'lth-prod-trouser-palazzo.webp',
        cta: 'Explore <strong>ALL SEPARATES</strong>',
        nav: 'SHOP'
      }
    ],
    Hijabs: [
      {
        slot: 0,
        style: 'full',
        heading: 'NO-SNAG PINS',
        sub: 'PAIR WITH BEECHWOOD MODAL',
        img: 'lth-prod-pins-cloud.webp',
        cta: 'Shop <strong>ACCESSORIES</strong>',
        cat: 'Accessories'
      }
    ]
  };

  const ATELIER_TARIFF = [
    {
      tab: 'Abayas',
      items: [
        { name: 'Standard Abaya Hemming', price: 'from £25' },
        { name: 'Lined or Piped Hem', price: 'from £32' },
        { name: 'Sleeve Shortening (Original Cuff Preserved)', price: 'from £22' },
        { name: 'Side Seam & Width Adjustment', price: 'from £40' }
      ]
    },
    {
      tab: 'Trousers',
      items: [
        { name: 'Blind Stitch Hem', price: 'from £18' },
        { name: 'Turn-Up or Cuff Hem', price: 'from £24' },
        { name: 'Waistband Take In / Let Out', price: 'from £28' },
        { name: 'Wide-to-Tapered Leg Restructure', price: 'from £42' }
      ]
    },
    {
      tab: 'Blazers & Tops',
      items: [
        { name: 'Blazer Sleeve Shortening from Cuff', price: 'from £38' },
        { name: 'Shoulder & Collar Reshaping', price: 'from £65' },
        { name: 'Side Seam Taking In', price: 'from £32' },
        { name: 'Full Satin Relining', price: 'from £165' }
      ]
    },
    {
      tab: 'Hijabs & Repairs',
      items: [
        { name: 'Modal Hijab Re-Hemming & Rolled Edges', price: 'from £15' },
        { name: 'Concealed Zip Replacement', price: 'from £28' },
        { name: 'Neckline or Sleeve Coverage Panel', price: 'from £45' },
        { name: 'Small Seam & Lining Repair', price: 'from £18' }
      ]
    }
  ];

  const ARTICLES = [
    {
      id: 'a1',
      cat: 'Wardrobe Architecture',
      title: 'Building a Modest Capsule Around Textile Weight',
      asset: 'lth-hero-campaign.webp',
      excerpt: 'Why four enduring fabrics in alabaster, olive, sand, and obsidian outperform seasonal trend buying.',
      body: [
        'An enduring modest wardrobe begins with gram-weight and weave density rather than fleeting seasonal colour palettes. In the British climate, layering is constant: foundational pieces must breathe indoors while holding clean lines beneath wool coats.',
        'Anchor your rotation with one high-density Korean Nida crepe abaya, two pairs of front-pleated cotton trousers hemmed to your exact footwear height, a structured Ponte Roma blazer, and Lenzing beechwood modal hijabs.'
      ]
    },
    {
      id: 'a2',
      cat: 'Material Study',
      title: 'Lenzing Modal vs. Matte Georgette: A Guide to Drape',
      asset: 'lth-prod-hijab-zaytoon.webp',
      excerpt: 'Selecting the right weave and magnetic clasp tension for boardrooms, travel, and evening gatherings.',
      body: [
        'Spun from beechwood cellulose, Lenzing modal offers natural grip and featherlight opacity that stays anchored across long days without undercap tension.',
        'Pair delicate modal and chiffon weaves exclusively with brushed neodymium magnetic clasps to preserve the selvedge over years of wear.'
      ]
    },
    {
      id: 'a3',
      cat: 'Workwear Notes',
      title: 'Quiet Authority: Tailoring for the Ten-Hour Day',
      asset: 'lth-prod-blazer-ponte.webp',
      excerpt: 'How double-knit Ponte Roma and precise trouser breaks remove friction from professional dressing.',
      body: [
        'Professional modest dressing falters when lightweight fabrics crease by midday. Heavyweight Ponte Roma double-knit unites Savile-Row lapel structure with subtle natural recovery.',
        'Every garment purchased through Latheevah can be routed directly through our Bradford Atelier for custom sleeve or hem finishing prior to dispatch.'
      ]
    },
    {
      id: 'a4',
      cat: 'Inside Bradford',
      title: 'Why We Keep an In-House Alterations Atelier',
      asset: 'lth-interior-salon.jpg',
      excerpt: 'True luxury is proportion: behind our 5–7 day tailoring service on Darley Street.',
      body: [
        'Off-the-rack sizing rarely accounts for the exact half-inch where an abaya or wide-leg trouser meets the floor. An eighth of an inch changes posture completely.',
        'Our Darley Street workroom welcomes both Latheevah pieces and treasured garments from your existing wardrobe, quoted transparently before a single thread is cut.'
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     PREVIEW STATE
     ------------------------------------------------------------------------ */
  const state = {
    view: 'HOME',
    filters: { category: 'All', fabric: 'All', size: 'All', sort: 'featured' },
    atelierTab: 0,
    wishlist: ['LTH-ABY-001'],
    cart: [
      {
        key: 'LTH-SMC-001-Crimson Dusk-M',
        id: 'LTH-SMC-001',
        name: 'Crimson Dusk Tailored Trouser',
        variant: 'Crimson Dusk',
        size: 'M',
        price: 48,
        qty: 1,
        duoDeal: true,
        asset: 'lth-prod-trouser-crimson.webp',
        note: ''
      }
    ]
  };

  let shopVisibleCount = 6;
  let shopColourFilter = 'All';
  let shopObserver = null;
  let activeEditTag = 'All';

  function hydrateInlineAssets() {
    if (!window.__LTH_INLINE_ASSETS__) return;
    $$('img[data-asset]').forEach((img) => {
      const key = img.dataset.asset;
      if (window.__LTH_INLINE_ASSETS__[key]) img.src = window.__LTH_INLINE_ASSETS__[key];
    });
  }

  /* ------------------------------------------------------------------------
     #view-* SPA ROUTER
     ------------------------------------------------------------------------ */
  function navigate(viewName, scrollTargetId) {
    const targetView = $('#view-' + viewName);
    if (!targetView) return;

    state.view = viewName;
    $$('.lth-view').forEach((v) => v.classList.toggle('is-active', v.id === 'view-' + viewName));
    $$('.lth-nav__link[data-nav]').forEach((b) => b.classList.toggle('is-active', b.dataset.nav === viewName));

    if ($('#welcomeOverlay.is-open')) closeOverlay('welcomeOverlay');
    if (window.LTH.closeMega) window.LTH.closeMega();
    if (window.LTH.closeMobileDrawer) window.LTH.closeMobileDrawer();
    if ($('#searchPanel')) $('#searchPanel').classList.remove('is-open');

    if (scrollTargetId) {
      requestAnimationFrame(() => {
        if (window.LTH.initMotion) window.LTH.initMotion(targetView);
        const scrollEl = document.getElementById(scrollTargetId);
        if (scrollEl) {
          if (scrollEl.tagName === 'DETAILS') scrollEl.open = true;
          scrollEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
      });
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      if (window.LTH.initMotion) window.LTH.initMotion(targetView);
    });
  }

  /* ------------------------------------------------------------------------
     PREDICTIVE SEARCH RENDERER
     ------------------------------------------------------------------------ */
  function renderSearchHits(query) {
    const box = $('#searchResults');
    if (!box) return;
    const q = (query || '').trim().toLowerCase();
    const matches = q
      ? PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.fabric.toLowerCase().includes(q)
        )
      : PRODUCTS.slice(0, 3);

    if (!matches.length) {
      const msg = document.createElement('p');
      msg.className = 't-serif';
      msg.style.cssText = 'grid-column:1/-1; color:var(--lth-ink-muted); font-size:16px;';
      msg.textContent = `No matching garments found for \u201C${query}\u201D.`;
      box.replaceChildren(msg);
      return;
    }

    box.innerHTML = matches
      .slice(0, 6)
      .map(
        (p) => `
      <div class="lth-search-hit" data-pdp="${p.id}">
        <img src="${assetUrl(p.asset)}" alt="${p.name}" />
        <div>
          <p style="font-family:var(--lth-font-serif); font-size:16px; line-height:1.25;">${p.name}</p>
          <p style="font-size:13px; color:var(--lth-ink-muted); margin-top:2px;">${p.fabric} &middot; ${fmtGBP(p.price)}</p>
        </div>
      </div>`
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     LOOKBOOK, SHOP, JOURNAL & ATELIER RENDERERS
     ------------------------------------------------------------------------ */
  function renderLookbook() {
    const track = $('#lookbookTrack');
    if (!track || track.dataset.hydrated === 'true' || track.children.length > 0) return;

    track.dataset.hydrated = 'true';
    const items = LOOKBOOK_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
    track.innerHTML = items
      .map(
        (p, i) => `
      <article class="lth-lookbook__card ${i % 2 === 0 ? 'lth-lookbook__card--wide' : 'lth-lookbook__card--tall'}" data-pdp="${p.id}">
        <div class="lth-lookbook__frame">
          <img src="${assetUrl(p.asset)}" alt="${p.name}" loading="lazy" />
        </div>
        <div class="lth-lookbook__meta">
          <div>
            <span class="lth-lookbook__cat">${p.category} &middot; ${p.fabric}</span>
            <h3 class="lth-lookbook__name">${p.name}</h3>
          </div>
          <span class="lth-lookbook__price">${fmtGBP(p.price)}</span>
        </div>
      </article>`
      )
      .join('');

    if (window.LTH.bindLookbookRail) window.LTH.bindLookbookRail();
  }

  function getFilteredProducts() {
    let list = PRODUCTS.filter((p) => {
      const c = state.filters.category === 'All' || p.category === state.filters.category;
      const f = state.filters.fabric === 'All' || p.fabric === state.filters.fabric;
      const s = state.filters.size === 'All' || p.sizes.includes(state.filters.size);
      const col =
        shopColourFilter === 'All' ||
        p.swatches.some((sw) => sw.name.toLowerCase().includes(shopColourFilter.toLowerCase()));
      return c && f && s && col;
    });
    if (state.filters.sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (state.filters.sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }

  function updateFilterBadges(count) {
    let active = 0;
    if (state.filters.category !== 'All') active++;
    if (state.filters.fabric !== 'All') active++;
    if (state.filters.size !== 'All') active++;
    if (shopColourFilter !== 'All') active++;
    if (state.filters.sort !== 'featured') active++;

    ['#filterBarCount', '#filterDrawerCount'].forEach((sel) => {
      const el = $(sel);
      if (!el) return;
      el.textContent = String(active);
      el.style.display = active > 0 ? 'inline-flex' : 'none';
    });
    if ($('#applyDrawerLabel')) {
      $('#applyDrawerLabel').textContent = `View ${count} ${count === 1 ? 'Piece' : 'Pieces'}`;
    }
  }

  function renderShopGrid(resetPagination) {
    const grid = $('#shopGrid');
    if (!grid || grid.dataset.serverRendered === 'true') return;
    if (resetPagination) shopVisibleCount = 6;

    const list = getFilteredProducts();
    updateFilterBadges(list.length);

    if ($('#shopPageTitle')) {
      $('#shopPageTitle').textContent = state.filters.category === 'All' ? 'The Collection' : state.filters.category;
    }
    if ($('#shopCrumbCat')) {
      $('#shopCrumbCat').textContent = state.filters.category === 'All' ? 'The Collection' : state.filters.category;
    }

    if (!list.length) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 72px 24px; text-align: center;">
          <p class="t-serif" style="font-size:19px;">No garments match your current filter selection.</p>
        </div>`;
      return;
    }

    const visible = list.slice(0, shopVisibleCount);
    const promos = COLLECTION_PROMOS[state.filters.category] || COLLECTION_PROMOS.All;
    const cards = [];

    visible.forEach((p, idx) => {
      const saved = state.wishlist.includes(p.id);
      const activeSw = p.swatches[p.activeSwatch] || p.swatches[0];
      const altAsset = ALT_ASSETS[p.id] || 'lth-editorial-confidence.webp';

      cards.push(`
        <article class="lth-product-cell lth-product-cell--clean">
          <div class="lth-product-cell__media lth-product-cell__media--swap" data-pdp="${p.id}">
            <img class="lth-card-img lth-card-img--primary" src="${assetUrl(p.asset)}" alt="${p.name}" />
            <img class="lth-card-img lth-card-img--secondary" src="${assetUrl(altAsset)}" alt="${p.name} alternate view" />
            ${p.duoDeal ? '<span class="lth-product-cell__tag">2 for £80</span>' : ''}
            <button type="button" class="lth-product-cell__wish ${saved ? 'is-saved' : ''}" data-wish="${p.id}" aria-label="${saved ? 'Saved' : 'Save piece'}">
              ${ICONS.bookmark}
            </button>
          </div>
          <div class="lth-product-cell__body">
            <div class="lth-product-cell__top">
              <h3 class="lth-product-cell__name" data-pdp="${p.id}">${p.name}</h3>
              <span class="lth-product-cell__price">${fmtGBP(p.price)}</span>
            </div>
            <p class="lth-product-cell__fabric">${p.fabric} &middot; ${activeSw.name}</p>
            <div class="lth-swatch-row">
              ${p.swatches
                .map(
                  (sw, sIdx) => `
                <button type="button" class="lth-swatch-dot ${p.activeSwatch === sIdx ? 'is-active' : ''}"
                        style="background-color:${sw.hex};"
                        title="${sw.name}"
                        aria-label="${sw.name}"
                        data-swatch-prod="${p.id}" data-swatch-idx="${sIdx}"></button>`
                )
                .join('')}
            </div>
          </div>
        </article>`);

      promos.forEach((pr) => {
        if (pr.slot === idx) {
          const actionAttr = pr.cat ? `data-shop-cat="${pr.cat}"` : `data-nav="${pr.nav}"`;
          if (pr.style === 'cream') {
            cards.push(`
              <button type="button" class="lth-grid-promo lth-grid-promo--cream" ${actionAttr}>
                <div class="lth-grid-promo__top">
                  <p class="lth-grid-promo__eyebrow">${pr.eyebrow}</p>
                  <p class="lth-grid-promo__copy">${pr.copy}</p>
                </div>
                <div class="lth-grid-promo__inset">
                  <img src="${assetUrl(pr.img)}" alt="" />
                </div>
                <span class="lth-grid-promo__foot">${pr.cta}</span>
              </button>`);
          } else {
            cards.push(`
              <button type="button" class="lth-grid-promo lth-grid-promo--full" ${actionAttr}>
                <img src="${assetUrl(pr.img)}" alt="" />
                <div class="lth-grid-promo__veil"></div>
                <div class="lth-grid-promo__center">
                  <span class="lth-grid-promo__display">${pr.heading}</span>
                  <span class="lth-grid-promo__sub">${pr.sub}</span>
                </div>
                <span class="lth-grid-promo__bottom-cta">${pr.cta}</span>
              </button>`);
          }
        }
      });
    });

    grid.innerHTML = cards.join('');

    const sentinel = $('#shopInfiniteSentinel');
    if (shopObserver) shopObserver.disconnect();
    if (sentinel && visible.length < list.length) {
      shopObserver = new IntersectionObserver(
        (entries) => {
          if (entries[0] && entries[0].isIntersecting) {
            shopObserver.disconnect();
            shopVisibleCount = Math.min(list.length, shopVisibleCount + 6);
            renderShopGrid(false);
          }
        },
        { rootMargin: '240px 0px' }
      );
      shopObserver.observe(sentinel);
    }
  }

  function renderJournal() {
    const grid = $('#journalGrid');
    if (!grid || grid.dataset.serverRendered === 'true') return;
    const tagMap = {
      'Material Study': 'Textiles',
      'Wardrobe Architecture': 'Styling Notes',
      'Workwear Notes': 'Styling Notes',
      'Inside Bradford': 'Latheevah Women'
    };
    const items = ARTICLES.filter((a) => {
      if (activeEditTag === 'All') return true;
      const mapped = tagMap[a.cat] || a.cat;
      return mapped === activeEditTag || a.cat === activeEditTag;
    });

    grid.innerHTML = items
      .map(
        (a) => `
      <article class="lth-journal-card" data-article="${a.id}">
        <div class="lth-journal-card__img">
          <img src="${assetUrl(a.asset)}" alt="${a.title}" loading="lazy" />
        </div>
        <div class="lth-journal-card__body">
          <span class="t-eyebrow">${tagMap[a.cat] || a.cat}</span>
          <h3 class="t-serif lth-article-card__title">${a.title}</h3>
          <p class="lth-article-card__excerpt">${a.excerpt}</p>
          <span class="lth-about__link">Read More</span>
        </div>
      </article>`
      )
      .join('');
  }

  function renderAtelier() {
    const tabs = $('#atelierTabs');
    const table = $('#atelierTariffTable');
    if (!tabs || !table) return;

    const activeIdx = state.atelierTab >= 0 && state.atelierTab < ATELIER_TARIFF.length ? state.atelierTab : 0;
    tabs.innerHTML = ATELIER_TARIFF.map(
      (t, i) => `
      <button type="button" id="atelierTab-${i}" class="lth-filter-tab ${activeIdx === i ? 'is-active' : ''}" role="tab" tabindex="${activeIdx === i ? '0' : '-1'}" aria-selected="${activeIdx === i ? 'true' : 'false'}" aria-controls="atelierTariffTable" data-at-tab="${i}">${t.tab}</button>`
    ).join('');

    table.setAttribute('aria-labelledby', 'atelierTab-' + activeIdx);
    const grp = ATELIER_TARIFF[activeIdx];
    table.innerHTML = grp.items
      .map(
        (item) => `
      <div class="lth-atelier-tariff__row">
        <span class="t-serif lth-atelier-tariff__name">${item.name}</span>
        <span class="lth-atelier-tariff__price">${item.price}</span>
      </div>`
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     MOCK CART (2-for-£80 Duo Deal + £50 UK Delivery Gauge) & WISHLIST
     ------------------------------------------------------------------------ */
  function addToCart(product, size) {
    const sw = product.swatches[product.activeSwatch] || product.swatches[0];
    const key = `${product.id}-${sw.name}-${size}`;
    const existing = state.cart.find((i) => i.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        key,
        id: product.id,
        name: product.name,
        variant: sw.name,
        size,
        price: product.price,
        qty: 1,
        duoDeal: product.duoDeal,
        asset: product.asset,
        note: ''
      });
    }
    renderCart();
    openOverlay('cartOverlay');
    showToast(`${product.name} (${size}) added to your bag`);
  }

  function renderCart() {
    const cfg = window.LTH_CONFIG || {};
    const shippingThreshold = Number(cfg.freeShippingThreshold || 50);
    const duoEnabled = cfg.enableDuoDeal !== false;

    const bagCount = $('#bagCount');
    const drawerBagCount = $('#drawerBagCount');
    const drawerBagCountWrap = $('#drawerBagCountWrap');
    const shipWrap = $('.lth-drawer__shipping');
    const cartItems = $('#cartItems');
    if (!cartItems) return;

    const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
    if (bagCount) {
      bagCount.textContent = String(totalQty);
      bagCount.classList.toggle('is-zero', totalQty === 0);
    }
    if (drawerBagCount) drawerBagCount.textContent = String(totalQty);
    if (drawerBagCountWrap) drawerBagCountWrap.hidden = totalQty === 0;

    const duoCount = duoEnabled ? state.cart.filter((i) => i.duoDeal).reduce((s, i) => s + i.qty, 0) : 0;
    const duoSavings = Math.floor(duoCount / 2) * 16;
    const rawSub = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const finalTotal = Math.max(0, rawSub - duoSavings);

    const shipLabel = $('#shipLabel');
    const shipBar = $('#shipBar');
    if (shipLabel && shipBar) {
      if (finalTotal >= shippingThreshold) {
        shipLabel.textContent = 'Complimentary UK Tracked Delivery unlocked';
        shipBar.style.width = '100%';
      } else {
        shipLabel.textContent = `Add ${fmtGBP(shippingThreshold - finalTotal)} for complimentary UK Tracked Delivery`;
        shipBar.style.width = `${Math.min(100, (finalTotal / shippingThreshold) * 100)}%`;
      }
    }

    const duoBanner = $('#duoBanner');
    if (duoBanner) {
      if (!duoEnabled) {
        duoBanner.textContent = '';
      } else if (duoCount === 0) {
        duoBanner.textContent = 'Smart Casuals Duo: Mix & match any two trousers for £80.';
      } else if (duoCount % 2 === 1) {
        duoBanner.textContent = 'Add one more Smart Casual trouser to apply the 2 for £80 Duo rate (-£16.00).';
      } else {
        duoBanner.textContent = `Smart Casuals 2 for £80 Duo applied — ${fmtGBP(duoSavings)} saved.`;
      }
    }

    const cartFoot = $('#cartFoot');
    if (!state.cart.length) {
      if (shipWrap) shipWrap.hidden = true;
      cartItems.innerHTML = `
        <div class="lth-drawer__empty">
          <svg class="lth-drawer__empty-icon" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 3.2h2.2l1.6 7.8h8l1.6-5.6H5.1"/>
            <circle cx="7.2" cy="14.2" r="1.1"/>
            <circle cx="13.2" cy="14.2" r="1.1"/>
          </svg>
          <p class="lth-drawer__empty-copy">Your cart is empty.</p>
          <button type="button" class="lth-btn lth-btn--primary" data-close="cartOverlay" data-nav="SHOP">
            <span>Continue Shopping</span>
            ${ICONS.arrowRight}
          </button>
        </div>`;
      if (cartFoot) cartFoot.style.display = 'none';
      return;
    }

    if (shipWrap) shipWrap.hidden = false;
    if (cartFoot) cartFoot.style.display = 'block';
    cartItems.innerHTML = state.cart
      .map(
        (item, idx) => `
      <div class="lth-cart-item">
        <div class="lth-cart-item__thumb">
          <img src="${assetUrl(item.asset || 'lth-interior-salon.jpg')}" alt="${item.name}" />
        </div>
        <div class="lth-cart-item__info">
          <div>
            <div class="lth-cart-item__top">
              <h4 class="lth-cart-item__name">${item.name}</h4>
              <span class="lth-cart-item__price">${fmtGBP(item.price * item.qty)}</span>
            </div>
            <p class="lth-cart-item__meta">${item.variant} &middot; Size ${item.size}</p>
            ${item.note ? `<p class="lth-cart-item__note">${item.note}</p>` : ''}
          </div>
          <div class="lth-cart-item__actions">
            <div class="lth-stepper" role="group" aria-label="Quantity">
              <button type="button" class="lth-stepper__btn" data-qty="${idx}:-1" aria-label="Decrease">&minus;</button>
              <span class="lth-stepper__val">${item.qty}</span>
              <button type="button" class="lth-stepper__btn" data-qty="${idx}:1" aria-label="Increase">+</button>
            </div>
            <button type="button" class="lth-cart-item__remove" data-remove="${idx}">Remove</button>
          </div>
        </div>
      </div>`
      )
      .join('');

    if ($('#cartSubtotal')) $('#cartSubtotal').textContent = fmtGBP(rawSub);
    if ($('#cartTotal')) $('#cartTotal').textContent = fmtGBP(finalTotal);

    const discRow = $('#cartDiscountRow');
    const discEl = $('#cartDiscount');
    if (discRow && discEl) {
      if (duoSavings > 0) {
        discRow.classList.remove('lth-ledger-row--hidden');
        discRow.style.display = 'flex';
        discEl.textContent = '−' + fmtGBP(duoSavings);
      } else {
        discRow.classList.add('lth-ledger-row--hidden');
        discRow.style.display = 'none';
      }
    }
  }

  function renderWishlist() {
    const wishCount = $('#wishCount');
    const container = $('#wishlistItems');
    if (wishCount) {
      wishCount.textContent = String(state.wishlist.length);
      wishCount.classList.toggle('is-zero', state.wishlist.length === 0);
    }
    if (!container) return;

    if (!state.wishlist.length) {
      container.innerHTML = `
        <div class="lth-drawer__empty">
          <svg class="lth-drawer__empty-icon" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M9 15.2l-5.1-4.8a3.4 3.4 0 0 1 4.8-4.8L9 5.9l.3-.3a3.4 3.4 0 0 1 4.8 4.8L9 15.2z"/>
          </svg>
          <p class="lth-drawer__empty-copy">Your wishlist is empty.</p>
          <button type="button" class="lth-btn lth-btn--primary" data-close="wishlistOverlay" data-nav="SHOP">
            <span>Explore Collection</span>
            ${ICONS.arrowRight}
          </button>
        </div>`;
      return;
    }

    container.innerHTML = state.wishlist
      .map((id) => {
        const p = PRODUCTS.find((x) => x.id === id);
        if (!p) return '';
        const sw = p.swatches[p.activeSwatch] || p.swatches[0];
        return `
        <div class="lth-cart-item">
          <div class="lth-cart-item__thumb" style="cursor:pointer;" data-pdp="${p.id}">
            <img src="${assetUrl(p.asset)}" alt="${p.name}" />
          </div>
          <div class="lth-cart-item__info">
            <div>
              <div class="lth-cart-item__top">
                <h4 class="lth-cart-item__name" style="cursor:pointer;" data-pdp="${p.id}">${p.name}</h4>
                <span class="lth-cart-item__price">${fmtGBP(p.price)}</span>
              </div>
              <p class="lth-cart-item__meta">${p.fabric} &middot; ${sw.name}</p>
            </div>
            <div class="lth-cart-item__actions">
              <button type="button" class="lth-filter-tab is-active" style="padding:5px 12px; font-size:12px;" data-quick-add="${p.id}" data-size="${p.sizes[0]}">Move to Bag</button>
              <button type="button" class="lth-cart-item__remove" data-wish="${p.id}">Remove</button>
            </div>
          </div>
        </div>`;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     FULL-PAGE PDP & ARTICLE RENDERERS
     ------------------------------------------------------------------------ */
  let activePdpSize = 'M';
  let activePdpLength = '56"';

  function openPDP(idOrHandle) {
    const p = PRODUCTS.find((x) => x.id === idOrHandle || x.handle === idOrHandle);
    if (!p) return;

    if ($('#searchPanel')) $('#searchPanel').classList.remove('is-open');
    closeOverlay('wishlistOverlay');

    activePdpSize = p.sizes.includes('M') ? 'M' : p.sizes[0];
    activePdpLength = '56"';

    const pageRoot = $('#pdpPageRoot');
    if (pageRoot) {
      const saved = state.wishlist.includes(p.id);
      const activeSw = p.swatches[p.activeSwatch] || p.swatches[0];
      const related = PRODUCTS.filter((x) => x.id !== p.id).slice(0, 4);
      const isAbaya = p.category === 'Abayas';

      pageRoot.innerHTML = `
        <div class="lth-container">
          <nav class="lth-crumb" aria-label="Breadcrumb">
            <button type="button" data-nav="HOME">Home</button>
            <span aria-hidden="true">/</span>
            <button type="button" data-shop-cat="${p.category}">${p.category}</button>
            <span aria-hidden="true">/</span>
            <span>${p.name}</span>
          </nav>

          <div class="lth-pdp-page__grid lth-pdp-page__grid--previewer">
            <div class="lth-pdp-viewer" data-pdp-viewer>
              <div class="lth-pdp-thumbs" id="pdpThumbRail" role="tablist" aria-label="Product gallery thumbnails">
                ${[p.asset, ALT_ASSETS[p.id] || 'lth-editorial-confidence.webp', 'lth-atelier-workroom.webp', 'lth-interior-salon.jpg']
                  .map(
                    (imgFile, idx) => `
                  <button type="button" class="lth-pdp-thumb ${idx === 0 ? 'is-active' : ''}" data-pdp-thumb="${idx}" data-pdp-src="${assetUrl(imgFile)}" aria-label="View image ${idx + 1}">
                    <img src="${assetUrl(imgFile)}" alt="${p.name} view ${idx + 1}" />
                  </button>`
                  )
                  .join('')}
              </div>
              <div class="lth-pdp-stage">
                <div class="lth-pdp-stage__frame">
                  <img id="pdpMainImg" class="lth-pdp-stage__img" src="${assetUrl(p.asset)}" alt="${p.name}" />
                  <button type="button" class="lth-pdp-stage__arrow lth-pdp-stage__arrow--prev" data-pdp-prev aria-label="Previous image">
                    <svg class="lth-icon" viewBox="0 0 18 18" aria-hidden="true"><path d="M11.5 3.5L6 9l5.5 5.5"/></svg>
                  </button>
                  <button type="button" class="lth-pdp-stage__arrow lth-pdp-stage__arrow--next" data-pdp-next aria-label="Next image">
                    <svg class="lth-icon" viewBox="0 0 18 18" aria-hidden="true"><path d="M6.5 3.5L12 9l-5.5 5.5"/></svg>
                  </button>
                  <button type="button" class="lth-pdp-stage__expand" data-pdp-expand aria-label="Expand image">
                    <svg class="lth-icon lth-icon--sm" viewBox="0 0 18 18" aria-hidden="true"><path d="M11 3h4v4M15 3l-5 5M7 15H3v-4M3 15l5-5"/></svg>
                  </button>
                  <div class="lth-pdp-stage__dots" role="tablist" aria-label="Slide indicators">
                    ${[0, 1, 2, 3].map((i) => `<button type="button" class="lth-pdp-dot ${i === 0 ? 'is-active' : ''}" data-pdp-thumb="${i}" aria-label="Slide ${i + 1}"></button>`).join('')}
                  </div>
                </div>
              </div>
            </div>

            <div class="lth-pdp-buy">
              <div class="lth-pdp-buy__sticky">
                <div class="lth-pdp-buy__top">
                  <span class="t-eyebrow">${p.category} &middot; ${p.fabric}</span>
                  <button type="button" class="lth-icon-btn ${saved ? 'is-saved' : ''}" data-wish="${p.id}" aria-label="Save to wardrobe" title="Save to wardrobe">
                    ${ICONS.bookmark}
                  </button>
                </div>

                <h1 class="lth-pdp-buy__title">${p.name}</h1>

                <div class="lth-pdp-buy__price-row">
                  <span class="lth-pdp-buy__price">${fmtGBP(p.price)}</span>
                  <span class="lth-pdp-buy__tax">UK VAT included &middot; Free UK delivery &pound;50+</span>
                </div>

                ${
                  p.duoDeal
                    ? `<div class="lth-pdp-offer"><strong>Smart Casuals Duo:</strong> Mix &amp; match any two eligible pieces for <strong>&pound;80</strong> (applied automatically in your bag).</div>`
                    : ''
                }

                <div class="lth-pdp-selector">
                  <span class="t-label" style="display:block; margin-bottom:10px; color:var(--lth-ink-muted);">
                    Colour: <strong id="pdpColourName" style="color:var(--lth-ink-primary); font-weight:500;">${activeSw.name}</strong>
                  </span>
                  <div class="lth-swatch-row" id="pdpSwatches">
                    ${p.swatches
                      .map(
                        (sw, idx) => `
                      <button type="button" class="lth-swatch-dot ${p.activeSwatch === idx ? 'is-active' : ''}"
                              style="background-color:${sw.hex}; width:24px; height:24px;"
                              title="${sw.name}" aria-label="${sw.name}" data-pdp-sw="${idx}"></button>`
                      )
                      .join('')}
                  </div>
                </div>

                <div class="lth-pdp-selector">
                  <div class="lth-pdp-selector__head">
                    <span class="t-label" style="color:var(--lth-ink-muted);">Select Size</span>
                    <button type="button" class="lth-pdp-sizeguide-btn" id="openSizeGuideBtn">Size &amp; Length Guide</button>
                  </div>
                  <div class="lth-pdp__sizes" id="pdpSizes">
                    ${p.sizes.map((sz) => `<button type="button" class="lth-size-box ${sz === activePdpSize ? 'is-active' : ''}" data-pdp-sz="${sz}">${sz}</button>`).join('')}
                  </div>
                </div>

                ${
                  isAbaya
                    ? `
                  <div class="lth-pdp-selector">
                    <div class="lth-pdp-selector__head">
                      <span class="t-label" style="color:var(--lth-ink-muted);">Abaya Length (in)</span>
                      <span style="font-size:12.5px; color:var(--lth-gold-ink);">Custom hemming available</span>
                    </div>
                    <div class="lth-pdp__sizes" id="pdpLengths">
                      ${['52"', '54"', '56"', '58"', '60"']
                        .map((ln) => `<button type="button" class="lth-size-box ${ln === activePdpLength ? 'is-active' : ''}" data-pdp-len="${ln}">${ln}</button>`)
                        .join('')}
                    </div>
                  </div>`
                    : ''
                }

                <button type="button" class="lth-btn lth-btn--primary lth-pdp-buy__cta" id="mainPdpAddBtn">
                  <span>Add to Bag &mdash; ${fmtGBP(p.price)}</span>
                  ${ICONS.arrowRight}
                </button>

                <ul class="lth-pdp-specs">
                  <li><strong>Fit &amp; Modesty:</strong> ${p.subtitle}. Full opacity tested in daylight; cut for composed coverage without cling.</li>
                  <li><strong>Model Notes:</strong> Model is 5&prime;8&Prime; (173cm) wearing UK S (8&ndash;10)${isAbaya ? ' · Length 56&Prime;' : ''}.</li>
                  <li><strong>Bradford Atelier:</strong> Need a custom hem or sleeve adjustment? Finished in-house in 5&ndash;7 working days.</li>
                </ul>

                <div class="lth-accordion">
                  <details open>
                    <summary><span>Description</span><svg class="lth-icon lth-icon--sm" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M8 3v10"/></svg></summary>
                    <div class="lth-accordion__body"><p>${p.desc}</p></div>
                  </details>
                  <details>
                    <summary><span>Fabric &amp; Care</span><svg class="lth-icon lth-icon--sm" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M8 3v10"/></svg></summary>
                    <div class="lth-accordion__body">
                      <ul>
                        <li>Textile: ${p.fabric} (${p.subtitle}).</li>
                        <li>Cool gentle wash at 30&deg;C; do not wring; steam lightly on reverse.</li>
                        <li>Engineered for crease recovery across travel and full workdays.</li>
                      </ul>
                    </div>
                  </details>
                  <details>
                    <summary><span>Bradford Atelier &amp; Studio</span><svg class="lth-icon lth-icon--sm" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M8 3v10"/></svg></summary>
                    <div class="lth-accordion__body">
                      <p>54 Darley Street, Suite E, Bradford, BD1 3HN &middot; Mon&ndash;Fri, 09:00&ndash;17:00 GMT.</p>
                      <button type="button" class="lth-pdp-sizeguide-btn" data-nav="ATELIER" style="margin-top:6px;">Book bespoke hemming or alterations &rarr;</button>
                    </div>
                  </details>
                  <details>
                    <summary><span>Delivery &amp; Returns</span><svg class="lth-icon lth-icon--sm" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M8 3v10"/></svg></summary>
                    <div class="lth-accordion__body">
                      <p>Complimentary UK Tracked Royal Mail on orders &pound;50+ (&pound;3.95 standard). 30-day returns on unworn pieces.</p>
                    </div>
                  </details>
                </div>
              </div>
            </div>
          </div>

          <div class="lth-pdp-related">
            <h2 class="lth-pdp-related__title t-display">You Might Also Like</h2>
            <div class="lth-product-grid lth-product-grid--4">
              ${related
                .map(
                  (r) => `
                <article class="lth-product-cell">
                  <div class="lth-product-cell__media" data-pdp="${r.id}">
                    <img src="${assetUrl(r.asset)}" alt="${r.name}" />
                    ${r.duoDeal ? '<span class="lth-product-cell__tag">2 for £80</span>' : ''}
                  </div>
                  <div class="lth-product-cell__body">
                    <div class="lth-product-cell__top">
                      <h3 class="lth-product-cell__name" data-pdp="${r.id}">${r.name}</h3>
                      <span class="lth-product-cell__price">${fmtGBP(r.price)}</span>
                    </div>
                    <p class="lth-product-cell__fabric">${r.fabric}</p>
                  </div>
                </article>`
                )
                .join('')}
            </div>
          </div>
        </div>`;

      const bind = (sel, evt, fn) => {
        const el = $(sel);
        if (el) el.addEventListener(evt, fn);
      };
      bind('#pdpSwatches', 'click', (e) => {
        const b = e.target.closest('[data-pdp-sw]');
        if (!b) return;
        p.activeSwatch = Number(b.dataset.pdpSw);
        $$('#pdpSwatches .lth-swatch-dot').forEach((x) => x.classList.toggle('is-active', x === b));
        if ($('#pdpColourName')) $('#pdpColourName').textContent = p.swatches[p.activeSwatch].name;
      });
      bind('#pdpSizes', 'click', (e) => {
        const b = e.target.closest('[data-pdp-sz]');
        if (!b) return;
        activePdpSize = b.dataset.pdpSz;
        $$('#pdpSizes .lth-size-box').forEach((x) => x.classList.toggle('is-active', x === b));
      });
      bind('#pdpLengths', 'click', (e) => {
        const b = e.target.closest('[data-pdp-len]');
        if (!b) return;
        activePdpLength = b.dataset.pdpLen;
        $$('#pdpLengths .lth-size-box').forEach((x) => x.classList.toggle('is-active', x === b));
      });
      bind('#mainPdpAddBtn', 'click', () => {
        const szLabel = isAbaya ? `${activePdpSize} / ${activePdpLength}` : activePdpSize;
        addToCart(p, szLabel);
      });

      if ($('#stickyPdpTitle')) $('#stickyPdpTitle').textContent = p.name;
      if ($('#stickyPdpPrice')) $('#stickyPdpPrice').textContent = fmtGBP(p.price);

      navigate('PRODUCT');
      return;
    }

    const box = $('#pdpContent');
    if (!box) return;
    box.innerHTML = `<div class="lth-pdp"><div class="lth-pdp__media"><img src="${assetUrl(p.asset)}" alt="${p.name}" /></div><div class="lth-pdp__info"><h2 class="t-serif">${p.name}</h2><p>${fmtGBP(p.price)}</p><p>${p.desc}</p></div></div>`;
    openOverlay('pdpOverlay');
  }

  function openArticle(id) {
    const a = ARTICLES.find((x) => x.id === id);
    if (!a) return;

    const pageRoot = $('#articlePageRoot');
    if (pageRoot) {
      const more = ARTICLES.filter((x) => x.id !== a.id).slice(0, 3);
      const featured = PRODUCTS.slice(0, 3);
      pageRoot.innerHTML = `
        <section class="lth-article-page__head">
          <div class="lth-container">
            <nav class="lth-crumb lth-crumb--center" aria-label="Breadcrumb">
              <button type="button" data-nav="HOME">Home</button>
              <span aria-hidden="true">/</span>
              <button type="button" data-nav="EDIT">The Edit</button>
              <span aria-hidden="true">/</span>
              <span>${a.title}</span>
            </nav>
            <p class="t-eyebrow">${a.cat}</p>
            <h1 class="lth-article-page__title">${a.title}</h1>
            <p class="lth-article-page__lede t-serif">${a.excerpt}</p>
          </div>
        </section>

        <div class="lth-container">
          <div class="lth-article-page__hero">
            <img src="${assetUrl(a.asset)}" alt="${a.title}" />
          </div>
        </div>

        <section class="lth-article-page__body">
          <div class="lth-article-page__prose">
            ${a.body.map((para) => `<p>${para}</p>`).join('')}
          </div>
          <div class="lth-article-page__back">
            <button type="button" class="lth-about__link" data-nav="EDIT">&larr; Back to The Edit</button>
          </div>
        </section>

        <section class="lth-about__band lth-about__band--tint">
          <div class="lth-container">
            <h2 class="lth-about__discover-title t-display">Shop the Story</h2>
            <div class="lth-product-grid lth-product-grid--4 lth-product-grid--3">
              ${featured
                .map(
                  (p) => `
                <article class="lth-product-cell lth-product-cell--clean">
                  <div class="lth-product-cell__media lth-product-cell__media--swap" data-pdp="${p.id}">
                    <img class="lth-card-img lth-card-img--primary" src="${assetUrl(p.asset)}" alt="${p.name}" />
                    <img class="lth-card-img lth-card-img--secondary" src="${assetUrl(ALT_ASSETS[p.id] || 'lth-editorial-confidence.webp')}" alt="${p.name}" />
                  </div>
                  <div class="lth-product-cell__body">
                    <div class="lth-product-cell__top">
                      <h3 class="lth-product-cell__name" data-pdp="${p.id}">${p.name}</h3>
                      <span class="lth-product-cell__price">${fmtGBP(p.price)}</span>
                    </div>
                  </div>
                </article>`
                )
                .join('')}
            </div>
          </div>
        </section>

        <section class="lth-about__band">
          <div class="lth-container">
            <h2 class="lth-about__discover-title t-display">More from The Edit</h2>
            <div class="lth-journal-grid">
              ${more
                .map(
                  (m) => `
                <article class="lth-journal-card" data-article="${m.id}">
                  <div class="lth-journal-card__img"><img src="${assetUrl(m.asset)}" alt="${m.title}" loading="lazy" /></div>
                  <div class="lth-journal-card__body">
                    <span class="t-eyebrow">${m.cat}</span>
                    <h3 class="t-serif lth-article-card__title">${m.title}</h3>
                    <span class="lth-about__link">Read More</span>
                  </div>
                </article>`
                )
                .join('')}
            </div>
          </div>
        </section>`;
      navigate('ARTICLE');
      return;
    }

    const box = $('#articleContent');
    if (!box) return;
    box.innerHTML = `<span class="t-eyebrow">${a.cat}</span><h2 class="t-serif">${a.title}</h2>${a.body.map((para) => `<p class="t-serif">${para}</p>`).join('')}`;
    openOverlay('articleOverlay');
  }

  window.LTH.openPDP = openPDP;

  /* ------------------------------------------------------------------------
     EVENT DELEGATION & PREVIEW BINDINGS
     ------------------------------------------------------------------------ */
  function bindPreview() {
    const on = (sel, evt, fn) => {
      const el = $(sel);
      if (el) el.addEventListener(evt, fn);
    };

    // Sort/Filter Drawer Chips
    const filterOverlay = $('#filterOverlay');
    const catChipsBox = $('#filterCatChips');
    if (catChipsBox) {
      const cats = ['All', 'Abayas', 'Hijabs', 'Smart Casuals', 'Tailoring', 'Accessories'];
      catChipsBox.innerHTML = cats
        .map((c) => `<button type="button" class="lth-chip ${c === 'All' ? 'is-active' : ''}" data-filter-cat="${c}">${c}</button>`)
        .join('');
    }

    if (filterOverlay) {
      filterOverlay.addEventListener('click', (e) => {
        const sortBtn = e.target.closest('[data-filter-sort]');
        if (sortBtn) {
          $$('[data-filter-sort]', filterOverlay).forEach((b) => b.classList.toggle('is-active', b === sortBtn));
          state.filters.sort = sortBtn.dataset.filterSort;
          renderShopGrid(true);
          return;
        }
        const catBtn = e.target.closest('[data-filter-cat]');
        if (catBtn) {
          $$('[data-filter-cat]', filterOverlay).forEach((b) => b.classList.toggle('is-active', b === catBtn));
          state.filters.category = catBtn.dataset.filterCat;
          renderShopGrid(true);
          return;
        }
        const colBtn = e.target.closest('[data-filter-colour]');
        if (colBtn) {
          $$('[data-filter-colour]', filterOverlay).forEach((b) => b.classList.toggle('is-active', b === colBtn));
          shopColourFilter = colBtn.dataset.filterColour;
          renderShopGrid(true);
          return;
        }
        const szBtn = e.target.closest('[data-filter-size]');
        if (szBtn) {
          $$('[data-filter-size]', filterOverlay).forEach((b) => b.classList.toggle('is-active', b === szBtn));
          state.filters.size = szBtn.dataset.filterSize;
          renderShopGrid(true);
          return;
        }
        const fabBtn = e.target.closest('[data-filter-fabric]');
        if (fabBtn) {
          $$('[data-filter-fabric]', filterOverlay).forEach((b) => b.classList.toggle('is-active', b === fabBtn));
          state.filters.fabric = fabBtn.dataset.filterFabric;
          renderShopGrid(true);
          return;
        }
        if (e.target.closest('#resetDrawerFiltersBtn')) {
          $$('.is-active', filterOverlay).forEach((b) => b.classList.remove('is-active'));
          $$('[data-filter-sort="featured"],[data-filter-cat="All"],[data-filter-colour="All"],[data-filter-size="All"],[data-filter-fabric="All"]', filterOverlay).forEach((b) =>
            b.classList.add('is-active')
          );
          state.filters = { category: 'All', fabric: 'All', size: 'All', sort: 'featured' };
          shopColourFilter = 'All';
          renderShopGrid(true);
        }
      });
    }

    // Blog Tag Bar
    const editTagBar = $('#editTagBar');
    if (editTagBar) {
      editTagBar.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-edit-tag]');
        if (!btn) return;
        $$('[data-edit-tag]', editTagBar).forEach((b) => b.classList.toggle('is-active', b === btn));
        activeEditTag = btn.dataset.editTag || 'All';
        renderJournal();
      });
    }

    // Search Input & Panel Open
    on('#searchInput', 'input', (e) => renderSearchHits(e.target.value));
    window.addEventListener('lth:search-open', (e) => renderSearchHits((e.detail && e.detail.query) || ''));

    // Account & Mobile Utility Triggers
    on('#openAccountBtn', 'click', () => openOverlay('accountOverlay'));
    on('#mobileAccountBtn', 'click', () => {
      if (window.LTH.closeMega) window.LTH.closeMega();
      if (window.LTH.closeMobileDrawer) window.LTH.closeMobileDrawer();
      openOverlay('accountOverlay');
    });
    on('#mobileWishBtn', 'click', () => {
      if (window.LTH.closeMega) window.LTH.closeMega();
      if (window.LTH.closeMobileDrawer) window.LTH.closeMobileDrawer();
      openOverlay('wishlistOverlay');
    });

    on('#atelierTabs', 'keydown', (e) => {
      const btn = e.target.closest('[data-at-tab]');
      if (!btn) return;
      const count = ATELIER_TARIFF.length;
      const idx = Number(btn.dataset.atTab);
      let nextIdx = -1;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % count;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + count) % count;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = count - 1;
      else return;

      e.preventDefault();
      state.atelierTab = nextIdx;
      renderAtelier();
      const nextBtn = $(`#atelierTab-${nextIdx}`);
      if (nextBtn && typeof nextBtn.focus === 'function') nextBtn.focus();
    });

    on('#tabSignIn', 'click', () => {
      $('#tabSignIn').classList.add('is-active');
      $('#tabRegister').classList.remove('is-active');
      $('#authNameWrap').style.display = 'none';
      $('#authSubmitLabel').textContent = 'Sign In';
    });
    on('#tabRegister', 'click', () => {
      $('#tabRegister').classList.add('is-active');
      $('#tabSignIn').classList.remove('is-active');
      $('#authNameWrap').style.display = 'block';
      $('#authSubmitLabel').textContent = 'Create Account';
    });

    // Preview-only Mock Form Intercepts
    on('#contactForm', 'submit', (e) => {
      e.preventDefault();
      $('#contactForm').style.display = 'none';
      if ($('#contactConfirm')) $('#contactConfirm').style.display = 'block';
      showToast('Note received by Bradford Studio');
    });

    on('#newsletterForm', 'submit', (e) => {
      e.preventDefault();
      const email = $('#nlEmail') ? $('#nlEmail').value : '';
      showToast('Private dispatch list confirmed for ' + email);
      if ($('#nlEmail')) $('#nlEmail').value = '';
    });

    on('#welcomeForm', 'submit', (e) => {
      e.preventDefault();
      if (window.LTH.dismissWelcome) window.LTH.dismissWelcome();
      showToast('Welcome to Latheevah — use code LATHEEVAH10 for 10% off your first order.', 4200);
    });

    on('#authForm', 'submit', (e) => {
      e.preventDefault();
      closeOverlay('accountOverlay');
      showToast('Signed in to Latheevah Client Account');
    });

    // Delegated Preview Clicks
    document.addEventListener('click', (e) => {
      const navBtn = e.target.closest('[data-nav]');
      if (navBtn && $('#view-' + navBtn.dataset.nav)) {
        e.preventDefault();
        navigate(navBtn.dataset.nav, navBtn.dataset.scrollTarget);
        return;
      }

      const shopCatBtn = e.target.closest('[data-shop-cat]');
      if (shopCatBtn && $('#view-SHOP')) {
        e.preventDefault();
        state.filters.category = shopCatBtn.dataset.shopCat;
        renderShopGrid(true);
        navigate('SHOP');
        return;
      }

      const quickAdd = e.target.closest('[data-quick-add]');
      if (quickAdd) {
        e.stopPropagation();
        const p = PRODUCTS.find((x) => x.id === quickAdd.dataset.quickAdd);
        if (p) {
          closeOverlay('wishlistOverlay');
          addToCart(p, quickAdd.dataset.size);
        }
        return;
      }

      const wishBtn = e.target.closest('[data-wish]');
      if (wishBtn) {
        e.stopPropagation();
        const id = wishBtn.dataset.wish;
        const idx = state.wishlist.indexOf(id);
        if (idx >= 0) {
          state.wishlist.splice(idx, 1);
          showToast('Removed from saved pieces');
        } else {
          state.wishlist.push(id);
          showToast('Saved to your wardrobe list');
        }
        renderWishlist();
        renderShopGrid(false);
        return;
      }

      const swatchBtn = e.target.closest('[data-swatch-prod]');
      if (swatchBtn) {
        e.stopPropagation();
        const p = PRODUCTS.find((x) => x.id === swatchBtn.dataset.swatchProd);
        if (p) {
          p.activeSwatch = Number(swatchBtn.dataset.swatchIdx);
          renderShopGrid(false);
        }
        return;
      }

      const pdpTrigger = e.target.closest('[data-pdp]');
      if (pdpTrigger) {
        openPDP(pdpTrigger.dataset.pdp);
        return;
      }

      const artTrigger = e.target.closest('[data-article]');
      if (artTrigger) {
        openArticle(artTrigger.dataset.article);
        return;
      }

      const atTab = e.target.closest('[data-at-tab]');
      if (atTab) {
        state.atelierTab = Number(atTab.dataset.atTab);
        renderAtelier();
        return;
      }

      const qtyBtn = e.target.closest('[data-qty]');
      if (qtyBtn) {
        const [idx, delta] = qtyBtn.dataset.qty.split(':').map(Number);
        state.cart[idx].qty += delta;
        if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
        renderCart();
        return;
      }

      const remBtn = e.target.closest('[data-remove]');
      if (remBtn) {
        state.cart.splice(Number(remBtn.dataset.remove), 1);
        renderCart();
      }
    });
  }

  function bootPreview() {
    hydrateInlineAssets();
    renderLookbook();
    renderShopGrid(true);
    renderJournal();
    renderAtelier();
    renderCart();
    renderWishlist();
    bindPreview();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootPreview);
  } else {
    bootPreview();
  }
})();
