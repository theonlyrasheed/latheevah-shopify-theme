/* ==========================================================================
   LATHEEVAH — SHOPIFY OS 2.0 & ARTIFACT PREVIEW ENGINE (assets/lth-storefront.js)
   - Cohesive Local Studio Lookbook Assets (100% CSP-safe & Shopify asset_url ready)
   - GSAP 3 + Native Fallback Critically-Damped Spring (OMEGA = 9) & Cursor Trail
   - Predictive Search Bar, Thumbnail Bag/Wishlist Drawers, Duo Deal Engine
   ========================================================================== */

(function () {
  'use strict';

  const IS_SHOPIFY_LIVE = Boolean(window.Shopify && window.Shopify.routes);
  const ASSET_BASE = window.LTH_ASSET_BASE || '../assets/';

  function assetUrl(filename) {
    if (window.__LTH_INLINE_ASSETS__ && window.__LTH_INLINE_ASSETS__[filename]) {
      return window.__LTH_INLINE_ASSETS__[filename];
    }
    return ASSET_BASE + filename;
  }

  const ICONS = {
    bookmark: `<svg class="lth-icon lth-icon--sm" viewBox="0 0 18 18" aria-hidden="true"><path d="M4.5 2.5h9v13L9 12.2 4.5 15.5v-13z"/></svg>`,
    arrowRight: `<svg class="lth-btn__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8h10.5M9 4l4 4-4 4"/></svg>`,
    lock: `<svg class="lth-icon lth-icon--sm" viewBox="0 0 18 18" aria-hidden="true"><rect x="3.5" y="8" width="11" height="7.5"/><path d="M6 8V5.5a3 3 0 0 1 6 0V8"/></svg>`,
    close: `<svg class="lth-icon" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 4l10 10M14 4L4 14"/></svg>`
  };

  /* ------------------------------------------------------------------------
     COHESIVE STUDIO LOOKBOOK CATALOG, TARIFF & JOURNAL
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
      category: 'Corporate',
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

  const HOME_TARIFF = [
    { cat: 'Length & Hems', title: 'Abaya Hemming', price: 'from £25', asset: 'lth-prod-abaya-manaal.webp' },
    { cat: 'Smart Casuals', title: 'Trouser Tailoring', price: 'from £18', asset: 'lth-prod-trouser-crimson.webp' },
    { cat: 'Contour Fit', title: 'Bespoke Fittings', price: 'from £35', asset: 'lth-prod-blazer-ponte.webp' },
    { cat: 'Bradford Salon', title: 'Garment Refinement', price: 'from £22', asset: 'lth-interior-salon.jpg' },
    { cat: 'Coverage', title: 'Custom Modesty', price: 'from £45', asset: 'lth-prod-abaya-fatimah.webp' }
  ];

  const ATELIER_TARIFF = [
    {
      tab: 'Abayas & Dresses',
      items: [
        { name: 'Abaya Shortened — Unlined Hem', price: 25 },
        { name: 'Abaya Shortened — Lined or Piped Hem', price: 32 },
        { name: 'Side Seam Contour Refinement', price: 40 },
        { name: 'Sleeve Shortening (Original Cuff Preserved)', price: 22 }
      ]
    },
    {
      tab: 'Trousers',
      items: [
        { name: 'Trousers Shortened — Blind Stitch Hem', price: 18 },
        { name: 'Trousers Shortened — Turn-Up / Cuff Hem', price: 24 },
        { name: 'Waistband Take In / Let Out', price: 28 },
        { name: 'Full Wide-to-Tapered Leg Restructure', price: 42 }
      ]
    },
    {
      tab: 'Tailored Outerwear',
      items: [
        { name: 'Blazer Sleeves Shortened from Cuff', price: 38 },
        { name: 'Shoulder & Collar Reshaping', price: 65 },
        { name: 'Full Coat Satin Relining', price: 165 }
      ]
    },
    {
      tab: 'Custom Modesty',
      items: [
        { name: 'Concealed Zip Replacement', price: 28 },
        { name: 'Neckline & Sleeve Coverage Paneling', price: 45 },
        { name: 'Occasion Dress Full-Opacity Lining', price: 60 }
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
     STATE & HELPERS
     ------------------------------------------------------------------------ */
  const state = {
    view: 'HOME',
    filters: { category: 'All', fabric: 'All', size: 'All', sort: 'featured' },
    atelierTab: 0,
    wishlist: ['LTH-ABY-001'],
    orderNoteOpen: false,
    orderNote: '',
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

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const fmtGBP = (n) => '£' + Number(n).toFixed(2);

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2800);
  }

  /* ------------------------------------------------------------------------
     HYDRATE INLINE ASSETS WHEN RUNNING IN SELF-CONTAINED ARTIFACT MODE
     ------------------------------------------------------------------------ */
  function hydrateStaticAssetImages() {
    if (!window.__LTH_INLINE_ASSETS__) return;
    $$('img[data-asset]').forEach((img) => {
      const key = img.dataset.asset;
      if (window.__LTH_INLINE_ASSETS__[key]) {
        img.src = window.__LTH_INLINE_ASSETS__[key];
      }
    });
  }

  /* ------------------------------------------------------------------------
     MOTION ENGINE (GSAP OMEGA=9 Spring + Native Fallback when Offline/CSP)
     ------------------------------------------------------------------------ */
  const OMEGA = 9;
  const settle = (t) => 1 - (1 + OMEGA * t) * Math.exp(-OMEGA * t);
  const SETTLED = settle(1);
  const houseSpring = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : settle(t) / SETTLED);

  function initMotion() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const scope = $('.lth-view.is-active') || document.body;

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.getAll().forEach((st) => st.kill());

      const heroEls = scope.querySelectorAll('[data-hero]');
      if (heroEls.length) {
        gsap.fromTo(
          heroEls,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.85, stagger: 0.07, ease: houseSpring, clearProps: 'transform' }
        );
      }

      const heroEngraving = scope.querySelector('[data-hero-engraving]');
      if (heroEngraving) {
        gsap.fromTo(
          heroEngraving,
          { yPercent: -4, scale: 1.02 },
          {
            yPercent: 6,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: heroEngraving.closest('.lth-hero__stage') || heroEngraving,
              start: 'top top',
              end: 'bottom top',
              scrub: true
            }
          }
        );
      }

      const plate = scope.querySelector('#heroPlate');
      if (plate) {
        gsap.fromTo(
          plate,
          { scale: 1.04 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: plate, start: 'top bottom', end: 'bottom top', scrub: true }
          }
        );
      }

      const reveals = scope.querySelectorAll('[data-reveal]');
      if (reveals.length) {
        gsap.set(reveals, { opacity: 0, y: 20 });
        ScrollTrigger.batch(reveals, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.85,
              stagger: 0.07,
              ease: houseSpring,
              clearProps: 'transform'
            });
          }
        });
      }

      ScrollTrigger.refresh();
      return;
    }

    // Native IntersectionObserver Spring Fallback (for strict-CSP preview iframes)
    const targets = scope.querySelectorAll('[data-hero], [data-reveal]');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.transition = 'opacity 720ms cubic-bezier(0.22, 1, 0.36, 1), transform 720ms cubic-bezier(0.22, 1, 0.36, 1)';
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    targets.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(16px)';
      el.style.transitionDelay = `${Math.min(i * 45, 220)}ms`;
      io.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     ROUTER
     ------------------------------------------------------------------------ */
  function navigate(viewName) {
    const targetView = $('#view-' + viewName);
    if (!targetView && IS_SHOPIFY_LIVE) return;
    if (!targetView) return;

    state.view = viewName;
    $$('.lth-view').forEach((v) => v.classList.toggle('is-active', v.id === 'view-' + viewName));
    $$('.lth-nav__link[data-nav]').forEach((b) => b.classList.toggle('is-active', b.dataset.nav === viewName));
    if (window.__LTH_CLOSE_MOB__) window.__LTH_CLOSE_MOB__();
    else if ($('#mobileMenu')) $('#mobileMenu').classList.remove('is-open');
    if ($('#searchPanel')) $('#searchPanel').classList.remove('is-open');
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      initMotion();
    });
  }

  /* ------------------------------------------------------------------------
     PREDICTIVE SEARCH BAR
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
      box.innerHTML = `<p class="t-serif" style="grid-column:1/-1; color:var(--lth-ink-muted); font-size:16px;">No matching garments found for &ldquo;${query}&rdquo;.</p>`;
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
      </div>
    `
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     SECTION RENDERERS
     ------------------------------------------------------------------------ */
  function renderLookbook() {
    const track = $('#lookbookTrack');
    if (!track || track.dataset.hydrated === 'true') return;
    if (track.children.length > 0) return;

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
      </article>
    `
      )
      .join('');

    track.addEventListener('scroll', () => {
      const max = track.scrollWidth - track.clientWidth;
      const ratio = max > 0 ? track.scrollLeft / max : 0;
      const idx = Math.min(items.length, Math.max(1, Math.round(ratio * (items.length - 1)) + 1));
      if ($('#lookbookCounter')) {
        $('#lookbookCounter').innerHTML = `<b>${String(idx).padStart(2, '0')}</b><i>/ ${String(items.length).padStart(2, '0')}</i>`;
      }
      if ($('#lookbookFill')) {
        $('#lookbookFill').style.width = `${Math.max(16.6, ratio * 100)}%`;
      }
    });
  }

  function initTariffCursorTrail() {
    const band = $('#homeTariffBand');
    const list = $('#homeTariffList');
    const floatEl = $('#tariffFloat');
    const floatImg = $('#tariffFloatImg');
    if (!band || !list) return;

    if (!list.children.length) {
      list.innerHTML = HOME_TARIFF.map(
        (row) => `
        <div class="lth-tariff-row" data-tariff-asset="${row.asset}" data-nav="ATELIER">
          <div class="lth-tariff-row__left">
            <span>${row.cat}</span>
            <span class="lth-tariff-row__rule"></span>
          </div>
          <div class="lth-tariff-row__title">${row.title}</div>
          <div class="lth-tariff-row__right">
            <span class="lth-tariff-row__rule"></span>
            <span>${row.price}</span>
          </div>
        </div>
      `
      ).join('');
    }

    if (!floatEl || !floatImg) return;

    let xTo = null;
    let yTo = null;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = null;

    function tickLerp() {
      curX += (targetX - curX) * 0.16;
      curY += (targetY - curY) * 0.16;
      floatEl.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;
      if (floatEl.classList.contains('is-visible')) {
        rafId = requestAnimationFrame(tickLerp);
      } else {
        rafId = null;
      }
    }

    band.addEventListener('mousemove', (e) => {
      if (typeof gsap !== 'undefined') {
        if (!xTo) {
          xTo = gsap.quickTo(floatEl, 'x', { duration: 0.45, ease: 'power3.out' });
          yTo = gsap.quickTo(floatEl, 'y', { duration: 0.45, ease: 'power3.out' });
        }
        xTo(e.clientX - 115);
        yTo(e.clientY - 145);
      } else {
        targetX = e.clientX - 115;
        targetY = e.clientY - 145;
        if (!rafId) rafId = requestAnimationFrame(tickLerp);
      }
    });

    list.querySelectorAll('.lth-tariff-row').forEach((rowEl) => {
      rowEl.addEventListener('mouseenter', (e) => {
        const src = rowEl.dataset.tariffImg || (rowEl.dataset.tariffAsset ? assetUrl(rowEl.dataset.tariffAsset) : '');
        if (src) {
          floatImg.src = src;
          curX = targetX = e.clientX - 115;
          curY = targetY = e.clientY - 145;
          floatEl.classList.add('is-visible');
          if (typeof gsap === 'undefined' && !rafId) rafId = requestAnimationFrame(tickLerp);
        }
      });
    });

    band.addEventListener('mouseleave', () => {
      floatEl.classList.remove('is-visible');
    });
  }

  function renderShopCategories() {
    const wrap = $('#categoryTabs');
    if (!wrap) return;
    const cats = ['All', 'Abayas', 'Hijabs', 'Smart Casuals', 'Corporate', 'Accessories'];
    wrap.innerHTML = cats
      .map(
        (c) => `<button type="button" class="lth-filter-tab ${state.filters.category === c ? 'is-active' : ''}" data-cat="${c}">${c}</button>`
      )
      .join('');
  }

  let shopVisibleCount = 6;
  let shopColourFilter = 'All';
  let shopObserver = null;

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

  // Per-Collection Dynamic In-Grid Editorial / Promo Tiles (mirrors Shopify Collection Metafield custom.in_grid_promos)
  const COLLECTION_PROMOS = {
    All: [
      { slot: 1, style: 'cream', eyebrow: 'Need a <em>LITTLE HELP?</em>', copy: "Whether it's abaya length, sizing or bespoke tailoring, our Bradford Atelier is only a click away.", img: 'lth-interior-salon.jpg', cta: 'Book an <strong>ATELIER APPOINTMENT</strong>', nav: 'ATELIER' },
      { slot: 4, style: 'full', heading: 'TWO FOR £80', sub: 'THE SMART CASUALS DUO', img: 'lth-prod-trouser-crimson.webp', cta: 'Shop <strong>NOW</strong>', cat: 'Smart Casuals' }
    ],
    Abayas: [
      { slot: 1, style: 'cream', eyebrow: 'Custom <em>ABAYA LENGTHS</em>', copy: 'Between 52" and 60"? Our Darley Street seamstresses hem your abaya to the exact inch in 5–7 days.', img: 'lth-atelier-workroom.webp', cta: 'Book <strong>HEMMING</strong>', nav: 'ATELIER' }
    ],
    'Smart Casuals': [
      { slot: 1, style: 'full', heading: 'TWO FOR £80', sub: 'AUTOMATIC DUO RATE IN BAG', img: 'lth-prod-trouser-palazzo.webp', cta: 'Explore <strong>ALL SEPARATES</strong>', nav: 'SHOP' }
    ],
    Hijabs: [
      { slot: 0, style: 'full', heading: 'NO-SNAG PINS', sub: 'PAIR WITH BEECHWOOD MODAL', img: 'lth-prod-pins-cloud.webp', cta: 'Shop <strong>ACCESSORIES</strong>', cat: 'Accessories' }
    ]
  };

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

  function renderShopGrid(resetPagination = false) {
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
                        data-swatch-prod="${p.id}" data-swatch-idx="${sIdx}"></button>
              `
                )
                .join('')}
            </div>
          </div>
        </article>
      `);

      // Inject collection-specific editorial/promo tile at configured slot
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
              </button>
            `);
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
              </button>
            `);
          }
        }
      });
    });

    grid.innerHTML = cards.join('');

    // True Seamless Infinite Scroll via IntersectionObserver (zero Load More button)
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

  let activeEditTag = 'All';

  function renderJournal() {
    const grid = $('#journalGrid');
    if (!grid) return;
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
      <article class="lth-journal-card" data-article="${a.id}" style="cursor:pointer;">
        <div class="lth-journal-card__img">
          <img src="${assetUrl(a.asset)}" alt="${a.title}" loading="lazy" />
        </div>
        <div class="lth-journal-card__body">
          <span class="t-eyebrow">${tagMap[a.cat] || a.cat}</span>
          <h3 class="t-serif" style="font-size: 24px; line-height: 1.28;">${a.title}</h3>
          <p style="font-size: 15.5px; color: var(--lth-ink-muted); line-height: 1.75;">${a.excerpt}</p>
          <span class="lth-about__link" style="margin-top: 6px;">Read More</span>
        </div>
      </article>
    `
      )
      .join('');
  }

  function renderAtelier() {
    const tabs = $('#atelierTabs');
    const table = $('#atelierTariffTable');
    if (!tabs || !table) return;

    tabs.innerHTML = ATELIER_TARIFF.map(
      (t, i) => `
      <button type="button" class="lth-filter-tab ${state.atelierTab === i ? 'is-active' : ''}" data-at-tab="${i}">${t.tab}</button>
    `
    ).join('');

    const grp = ATELIER_TARIFF[state.atelierTab];
    table.innerHTML = grp.items
      .map(
        (item, idx) => `
      <div style="display:flex; align-items:center; justify-content:space-between; padding:18px 0; border-bottom:var(--lth-hairline) solid var(--lth-border-light); gap:16px;">
        <span class="t-serif" style="font-size:19px;">${item.name}</span>
        <div style="display:flex; align-items:center; gap:18px; flex-shrink:0;">
          <span style="font-size:14.5px; font-weight:500; font-variant-numeric:tabular-nums;">${fmtGBP(item.price)}</span>
          <button type="button" class="lth-filter-tab" style="border-color:var(--lth-border-light);" data-at-pick="${state.atelierTab}:${idx}">Select</button>
        </div>
      </div>
    `
      )
      .join('');

    const catSel = $('#atCat');
    if (catSel) {
      if (!catSel.options.length) {
        catSel.innerHTML = ATELIER_TARIFF.map((g, i) => `<option value="${i}">${g.tab}</option>`).join('');
      }
      catSel.value = String(state.atelierTab);
      syncAtelierServices();
    }
  }

  function syncAtelierServices(selectedIdx = 0) {
    const catSel = $('#atCat');
    const svcSel = $('#atSvc');
    if (!catSel || !svcSel) return;
    const gIdx = Number(catSel.value || 0);
    svcSel.innerHTML = ATELIER_TARIFF[gIdx].items
      .map((it, i) => `<option value="${i}">${it.name} — ${fmtGBP(it.price)}</option>`)
      .join('');
    svcSel.value = String(selectedIdx);
  }

  /* ------------------------------------------------------------------------
     TAILORED SHOPPING BAG & SAVED DRAWERS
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
    const bagCount = $('#bagCount');
    const drawerBagCount = $('#drawerBagCount');
    const cartItems = $('#cartItems');
    if (!cartItems) return;

    const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
    if (bagCount) {
      bagCount.textContent = totalQty;
      bagCount.classList.toggle('is-zero', totalQty === 0);
    }
    if (drawerBagCount) drawerBagCount.textContent = totalQty;

    const duoCount = state.cart.filter((i) => i.duoDeal).reduce((s, i) => s + i.qty, 0);
    const duoSavings = Math.floor(duoCount / 2) * 16;
    const rawSub = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const finalTotal = Math.max(0, rawSub - duoSavings);

    const shipLabel = $('#shipLabel');
    const shipBar = $('#shipBar');
    if (shipLabel && shipBar) {
      if (finalTotal >= 50) {
        shipLabel.textContent = 'Complimentary UK Tracked Delivery unlocked';
        shipBar.style.width = '100%';
      } else {
        shipLabel.textContent = `Add ${fmtGBP(50 - finalTotal)} for complimentary UK Tracked Delivery`;
        shipBar.style.width = `${Math.min(100, (finalTotal / 50) * 100)}%`;
      }
    }

    const duoBanner = $('#duoBanner');
    if (duoBanner) {
      if (duoCount === 0) {
        duoBanner.textContent = 'Smart Casuals Duo: Mix & match any two trousers for £80.';
      } else if (duoCount % 2 === 1) {
        duoBanner.textContent = 'Add one more Smart Casual trouser to apply the 2 for £80 Duo rate (-£16.00).';
      } else {
        duoBanner.textContent = `Smart Casuals 2 for £80 Duo applied — ${fmtGBP(duoSavings)} saved.`;
      }
    }

    const cartFoot = $('#cartFoot');
    if (!state.cart.length) {
      cartItems.innerHTML = `
        <div style="padding: 64px 0; text-align:center;">
          <p class="t-serif" style="font-size:20px; color: var(--lth-ink-primary); margin-bottom:8px;">Your shopping bag is empty</p>
          <p style="font-size:14.5px; color: var(--lth-ink-muted); margin-bottom:24px;">Explore our Bradford studio collection and bespoke tailoring.</p>
          <button type="button" class="lth-btn lth-btn--secondary" data-close="cartOverlay" data-nav="SHOP">Explore Collection</button>
        </div>`;
      if (cartFoot) cartFoot.style.display = 'none';
      return;
    }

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
      </div>
    `
      )
      .join('');

    if ($('#cartSubtotal')) $('#cartSubtotal').textContent = fmtGBP(rawSub);
    if ($('#cartShippingVal')) $('#cartShippingVal').textContent = finalTotal >= 50 ? 'Complimentary' : '£3.95';
    if ($('#cartTotal')) $('#cartTotal').textContent = fmtGBP(finalTotal);
    const discRow = $('#cartDiscountRow');
    const discEl = $('#cartDiscount');
    if (discRow && discEl) {
      if (duoSavings > 0) {
        discRow.style.display = 'flex';
        discEl.textContent = '−' + fmtGBP(duoSavings);
      } else {
        discRow.style.display = 'none';
      }
    }
  }

  function renderWishlist() {
    const wishCount = $('#wishCount');
    const container = $('#wishlistItems');
    if (wishCount) {
      wishCount.textContent = state.wishlist.length;
      wishCount.classList.toggle('is-zero', state.wishlist.length === 0);
    }
    if (!container) return;

    if (!state.wishlist.length) {
      container.innerHTML =
        '<p class="t-serif" style="padding: 56px 0; text-align:center; color: var(--lth-ink-muted);">No saved pieces in your wardrobe list yet.</p>';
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
        </div>
      `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     OVERLAYS & TAILORED PRODUCT MODAL
     ------------------------------------------------------------------------ */
  function openOverlay(id) {
    const el = $('#' + id);
    if (!el) return;
    el.classList.add('is-open');
    document.body.classList.add('is-locked');
  }

  function closeOverlay(id) {
    const el = $('#' + id);
    if (!el) return;
    el.classList.remove('is-open');
    if (!$$('.lth-overlay.is-open').length) {
      document.body.classList.remove('is-locked');
    }
  }

  let activePdpProduct = null;
  let activePdpSize = 'M';
  let activePdpLength = '56"';

  function openPDP(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;

    if ($('#searchPanel')) $('#searchPanel').classList.remove('is-open');
    closeOverlay('wishlistOverlay');

    activePdpProduct = p;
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
        </div>
      `;

      // Bind PDP page interactions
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
      bind('#openSizeGuideBtn', 'click', () => openOverlay('sizeGuideOverlay'));
      bind('#mainPdpAddBtn', 'click', () => {
        const szLabel = isAbaya ? `${activePdpSize} / ${activePdpLength}` : activePdpSize;
        addToCart(p, szLabel);
      });

      if ($('#stickyPdpTitle')) $('#stickyPdpTitle').textContent = p.name;
      if ($('#stickyPdpPrice')) $('#stickyPdpPrice').textContent = fmtGBP(p.price);

      navigate('PRODUCT');
      return;
    }

    // Fallback modal if no full-page root
    const box = $('#pdpContent');
    if (!box) return;
    box.innerHTML = `<div class="lth-pdp"><div class="lth-pdp__media"><img src="${assetUrl(p.asset)}" alt="${p.name}" /></div><div class="lth-pdp__info"><h2 class="t-serif">${p.name}</h2><p>${fmtGBP(p.price)}</p><p>${p.desc}</p></div></div>`;
    openOverlay('pdpOverlay');
  }

  window.__LTH_OPEN_PDP__ = openPDP;
  window.addEventListener('lth:filter', (e) => {
    const d = e.detail || {};
    if (d.reset) {
      state.filters = { category: 'All', fabric: 'All', size: 'All', sort: 'featured' };
      shopColourFilter = 'All';
    } else {
      if (d.category !== undefined) state.filters.category = d.category;
      if (d.fabric !== undefined) state.filters.fabric = d.fabric;
      if (d.size !== undefined) state.filters.size = d.size;
      if (d.sort !== undefined) state.filters.sort = d.sort;
      if (d.colour !== undefined) shopColourFilter = d.colour;
    }
    renderShopGrid(true);
  });
  window.addEventListener('lth:edit-tag', (e) => {
    activeEditTag = e.detail || 'All';
    renderJournal();
  });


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
            ${a.body.map((p) => `<p>${p}</p>`).join('')}
          </div>
          <div class="lth-article-page__back">
            <button type="button" class="lth-about__link" data-nav="EDIT">&larr; Back to The Edit</button>
          </div>
        </section>

        <section class="lth-about__band lth-about__band--tint">
          <div class="lth-container">
            <h2 class="lth-about__discover-title t-display">Shop the Story</h2>
            <div class="lth-product-grid lth-product-grid--4" style="grid-template-columns: repeat(3, minmax(0, 1fr));">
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
                <article class="lth-journal-card" data-article="${m.id}" style="cursor:pointer;">
                  <div class="lth-journal-card__img"><img src="${assetUrl(m.asset)}" alt="${m.title}" loading="lazy" /></div>
                  <div class="lth-journal-card__body">
                    <span class="t-eyebrow">${m.cat}</span>
                    <h3 class="t-serif" style="font-size:22px; line-height:1.28;">${m.title}</h3>
                    <span class="lth-about__link">Read More</span>
                  </div>
                </article>`
                )
                .join('')}
            </div>
          </div>
        </section>
      `;
      navigate('ARTICLE');
      return;
    }

    const box = $('#articleContent');
    if (!box) return;
    box.innerHTML = `<span class="t-eyebrow">${a.cat}</span><h2 class="t-serif">${a.title}</h2>${a.body.map((p) => `<p class="t-serif">${p}</p>`).join('')}`;
    openOverlay('articleOverlay');
  }

  /* ------------------------------------------------------------------------
     GLOBAL EVENT DELEGATION & KEYBOARD ESCAPE
     ------------------------------------------------------------------------ */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      $$('.lth-overlay.is-open').forEach((ov) => closeOverlay(ov.id));
      if ($('#searchPanel')) $('#searchPanel').classList.remove('is-open');
    }
  });

  document.addEventListener('click', (e) => {
    const closeBtn = e.target.closest('[data-close]');
    if (closeBtn) {
      closeOverlay(closeBtn.dataset.close);
      // Do not return early if button also has data-nav
    }

    const navBtn = e.target.closest('[data-nav]');
    if (navBtn && $('#view-' + navBtn.dataset.nav)) {
      e.preventDefault();
      navigate(navBtn.dataset.nav);
      return;
    }

    const shopCatBtn = e.target.closest('[data-shop-cat]');
    if (shopCatBtn && $('#view-SHOP')) {
      e.preventDefault();
      state.filters.category = shopCatBtn.dataset.shopCat;
      renderShopCategories();
      renderShopGrid();
      navigate('SHOP');
      return;
    }

    const catTab = e.target.closest('[data-cat]');
    if (catTab) {
      state.filters.category = catTab.dataset.cat;
      renderShopCategories();
      renderShopGrid();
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
      renderShopGrid();
      return;
    }

    const swatchBtn = e.target.closest('[data-swatch-prod]');
    if (swatchBtn) {
      e.stopPropagation();
      const p = PRODUCTS.find((x) => x.id === swatchBtn.dataset.swatchProd);
      if (p) {
        p.activeSwatch = Number(swatchBtn.dataset.swatchIdx);
        renderShopGrid();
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

    const atPick = e.target.closest('[data-at-pick]');
    if (atPick) {
      const [g, s] = atPick.dataset.atPick.split(':').map(Number);
      if ($('#atCat')) $('#atCat').value = String(g);
      syncAtelierServices(s);
      showToast('Tailoring service selected in intake ledger');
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
      return;
    }

    const toastBtn = e.target.closest('[data-toast]');
    if (toastBtn) {
      showToast(toastBtn.dataset.toast);
      return;
    }

    if (e.target.classList.contains('lth-overlay')) {
      closeOverlay(e.target.id);
    }
  });

  /* ------------------------------------------------------------------------
     BINDINGS & BOOT
     ------------------------------------------------------------------------ */
  function bindControls() {
    const on = (sel, evt, fn) => {
      const el = $(sel);
      if (el) el.addEventListener(evt, fn);
    };

    const mobDrawer = $('#mobileMenu');
    const mobBackdrop = $('#mobileMenuBackdrop');
    const setMobPanel = (name) => {
      if (!mobDrawer) return;
      mobDrawer.querySelectorAll('[data-mob-panel]').forEach((p) => {
        const active = p.dataset.mobPanel === name;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-hidden', active ? 'false' : 'true');
        if (active) p.scrollTop = 0;
      });
    };
    const openMobileDrawer = () => {
      if (!mobDrawer) return;
      setMobPanel('root');
      mobDrawer.classList.add('is-open');
      mobDrawer.setAttribute('aria-hidden', 'false');
      if (mobBackdrop) {
        mobBackdrop.classList.add('is-open');
        mobBackdrop.setAttribute('aria-hidden', 'false');
      }
      document.body.classList.add('lth-mob-open');
    };
    const closeMobileDrawer = () => {
      if (!mobDrawer) return;
      mobDrawer.classList.remove('is-open');
      mobDrawer.setAttribute('aria-hidden', 'true');
      if (mobBackdrop) {
        mobBackdrop.classList.remove('is-open');
        mobBackdrop.setAttribute('aria-hidden', 'true');
      }
      document.body.classList.remove('lth-mob-open');
    };
    window.__LTH_CLOSE_MOB__ = closeMobileDrawer;

    on('#mobileMenuBtn', 'click', openMobileDrawer);
    on('#mobileMenuClose', 'click', closeMobileDrawer);
    on('#mobileMenuBackdrop', 'click', closeMobileDrawer);

    if (mobDrawer) {
      mobDrawer.addEventListener('click', (e) => {
        const subBtn = e.target.closest('[data-mob-sub]');
        if (subBtn) {
          setMobPanel(subBtn.dataset.mobSub);
          return;
        }
        if (e.target.closest('[data-mob-back]')) {
          setMobPanel('root');
          return;
        }
        const accBtn = e.target.closest('[data-mob-acc]');
        if (accBtn) {
          const wrap = accBtn.closest('.lth-mob-acc');
          if (wrap) {
            const open = wrap.classList.toggle('is-open');
            accBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
          }
          return;
        }
        const regBtn = e.target.closest('[data-region]');
        if (regBtn) {
          const lbl = $('#regionLabel');
          const mobLbl = $('#mobileRegionLabel');
          if (lbl) lbl.textContent = regBtn.dataset.region;
          if (mobLbl) mobLbl.textContent = regBtn.dataset.regionFull || regBtn.dataset.region;
          const wrap = regBtn.closest('.lth-mob-acc');
          if (wrap) {
            wrap.classList.remove('is-open');
            const t = wrap.querySelector('[data-mob-acc]');
            if (t) t.setAttribute('aria-expanded', 'false');
          }
          showToast('Currency updated to ' + (regBtn.dataset.regionFull || regBtn.dataset.region));
          return;
        }
        if (e.target.closest('[data-nav], [data-shop-cat], [data-open-pdp]')) {
          closeMobileDrawer();
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobDrawer && mobDrawer.classList.contains('is-open')) {
        closeMobileDrawer();
      }
    });

    on('#openSearchBtn', 'click', () => {
      const panel = $('#searchPanel');
      if (!panel) return;
      const open = panel.classList.toggle('is-open');
      if (open) {
        renderSearchHits($('#searchInput') ? $('#searchInput').value : '');
        setTimeout(() => $('#searchInput') && $('#searchInput').focus(), 60);
      }
    });
    on('#closeSearchBtn', 'click', () => $('#searchPanel').classList.remove('is-open'));
    on('#searchInput', 'input', (e) => renderSearchHits(e.target.value));

    on('#openCartBtn', 'click', () => openOverlay('cartOverlay'));
    on('#openAccountBtn', 'click', () => openOverlay('accountOverlay'));
    on('#mobileAccountBtn', 'click', () => {
      closeMobileDrawer();
      openOverlay('accountOverlay');
    });
    on('#openWishlistBtn', 'click', () => openOverlay('wishlistOverlay'));
    on('#mobileWishBtn', 'click', () => {
      closeMobileDrawer();
      openOverlay('wishlistOverlay');
    });

    on('#lookbookPrev', 'click', () => $('#lookbookTrack').scrollBy({ left: -380, behavior: 'smooth' }));
    on('#lookbookNext', 'click', () => $('#lookbookTrack').scrollBy({ left: 380, behavior: 'smooth' }));

    on('#fabricFilter', 'change', (e) => {
      state.filters.fabric = e.target.value;
      renderShopGrid();
    });
    on('#sizeFilter', 'change', (e) => {
      state.filters.size = e.target.value;
      renderShopGrid();
    });
    on('#shopSort', 'change', (e) => {
      state.filters.sort = e.target.value;
      renderShopGrid();
    });
    on('#clearFiltersBtn', 'click', () => {
      state.filters = { category: 'All', fabric: 'All', size: 'All', sort: 'featured' };
      if ($('#fabricFilter')) $('#fabricFilter').value = 'All';
      if ($('#sizeFilter')) $('#sizeFilter').value = 'All';
      if ($('#shopSort')) $('#shopSort').value = 'featured';
      renderShopCategories();
      renderShopGrid();
    });

    on('#toggleOrderNoteBtn', 'click', () => {
      const wrap = $('#orderNoteWrap');
      if (!wrap) return;
      state.orderNoteOpen = !state.orderNoteOpen;
      wrap.style.display = state.orderNoteOpen ? 'block' : 'none';
    });

    on('#atCat', 'change', () => syncAtelierServices(0));
    on('#atelierForm', 'submit', (e) => {
      e.preventDefault();
      const gIdx = Number($('#atCat').value);
      const sIdx = Number($('#atSvc').value);
      const svc = ATELIER_TARIFF[gIdx].items[sIdx];
      const note = $('#atNotes').value.trim() || '5–7 working day Bradford Darley Street Studio turnaround';
      state.cart.push({
        key: 'ATELIER-' + Date.now(),
        id: 'ATELIER',
        name: svc.name,
        variant: 'Atelier · ' + ATELIER_TARIFF[gIdx].tab,
        size: 'Bespoke',
        price: svc.price,
        qty: 1,
        duoDeal: false,
        asset: 'lth-interior-salon.jpg',
        note
      });
      $('#atNotes').value = '';
      renderCart();
      openOverlay('cartOverlay');
      showToast('Tailoring service added to your bag');
    });

    on('#contactForm', 'submit', (e) => {
      e.preventDefault();
      $('#contactForm').style.display = 'none';
      $('#contactConfirm').style.display = 'block';
      showToast('Note received by Bradford Studio');
    });

    on('#newsletterForm', 'submit', (e) => {
      e.preventDefault();
      showToast('Private dispatch list confirmed for ' + $('#nlEmail').value);
      $('#nlEmail').value = '';
    });

    on('#checkoutBtn', 'click', () => {
      closeOverlay('cartOverlay');
      if (IS_SHOPIFY_LIVE) {
        window.location.href = '/checkout';
      } else {
        showToast('Routing to encrypted Shopify Checkout');
      }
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
    on('#authForm', 'submit', (e) => {
      e.preventDefault();
      closeOverlay('accountOverlay');
      showToast('Signed in to Latheevah Client Account');
    });
  }

  window.addEventListener('DOMContentLoaded', () => {
    hydrateStaticAssetImages();
    document.documentElement.style.setProperty(
      '--lth-obsidian-engraving-url',
      `url('${assetUrl('lth-salon-engraving-gold.webp')}')`
    );
    renderLookbook();
    initTariffCursorTrail();
    renderShopCategories();
    renderShopGrid();
    renderJournal();
    renderAtelier();
    renderCart();
    renderWishlist();
    bindControls();
    setTimeout(initMotion, 100);
  });

  document.addEventListener('shopify:section:load', () => {
    renderLookbook();
    initTariffCursorTrail();
    setTimeout(initMotion, 60);
  });
})();

/* ==========================================================================
   MOTION FLOURISHES — scroll progress, split-text, clip reveals, counters,
   parallax, rail progress. Pure IntersectionObserver/rAF (no GSAP needed).
   ========================================================================== */
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  function splitWords(el) {
    let n = 0;
    (function walk(node) {
      Array.from(node.childNodes).forEach((c) => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span'); w.className = 'w';
            const i = document.createElement('span'); i.textContent = p; i.style.setProperty('--wi', n++);
            w.appendChild(i); frag.appendChild(w);
          });
          c.replaceWith(frag);
        } else if (c.nodeType === 1) walk(c);
      });
    })(el);
  }
  function init() {
    if (reduce) { $$('[data-count]').forEach((e) => (e.textContent = e.dataset.count)); return; }

    document.documentElement.classList.add('has-motion');
    $$('[data-split]').forEach(splitWords);
    const countUp = (el) => {
      const to = parseFloat(el.dataset.count), t0 = performance.now(), dur = 1400;
      (function f(t) {
        const p = Math.min(1, (t - t0) / dur);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 4)));
        if (p < 1) requestAnimationFrame(f);
      })(t0);
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      if (e.target.dataset.count) countUp(e.target);
      io.unobserve(e.target);
    }), { threshold: 0.14 });
    $$('[data-split],[data-clip],[data-count],[data-wordmark]').forEach((el) => io.observe(el));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* ==========================================================================
   v8 CONTROLLERS — Fast Mega-Menu · Region · Grid Density · Sticky PDP Bar ·
                    Welcome Modal (100% Native Browser Scrolling — Zero Lag)
   ========================================================================== */
(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  function initV7() {
    // 1. Fast Editorial Mega-Menu with active underline
    const nav = $('.lth-nav--tiered');
    const mega = $('#megaMenu');
    if (nav && mega) {
      let closeTimer = null;
      const triggers = $$('[data-mega-trigger]', nav);
      const openPanel = (key) => {
        clearTimeout(closeTimer);
        triggers.forEach((t) => t.classList.toggle('is-mega-active', t.dataset.megaTrigger === key));
        $$('.lth-mega__panel', mega).forEach((p) => p.classList.toggle('is-active', p.dataset.megaPanel === key));
        mega.classList.add('is-open');
        mega.setAttribute('aria-hidden', 'false');
      };
      const closeMega = () => {
        triggers.forEach((t) => t.classList.remove('is-mega-active'));
        mega.classList.remove('is-open');
        mega.setAttribute('aria-hidden', 'true');
      };

      triggers.forEach((item) => {
        item.addEventListener('mouseenter', () => openPanel(item.dataset.megaTrigger));
        item.addEventListener('focusin', () => openPanel(item.dataset.megaTrigger));
      });
      // Non-mega nav items close any open mega panel immediately for crisp feel
      $$('.lth-nav__item:not([data-mega-trigger])', nav).forEach((item) => {
        item.addEventListener('mouseenter', closeMega);
      });
      mega.addEventListener('mouseenter', () => clearTimeout(closeTimer));
      nav.addEventListener('mouseleave', () => {
        closeTimer = setTimeout(closeMega, 90);
      });
      mega.addEventListener('click', (e) => {
        const pdpBtn = e.target.closest('[data-open-pdp]');
        if (pdpBtn) {
          closeMega();
          if (typeof window.__LTH_OPEN_PDP__ === "function") window.__LTH_OPEN_PDP__(pdpBtn.dataset.openPdp);
          return;
        }
        if (e.target.closest('button, a')) closeMega();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMega();
      });
    }

    // 2. Region Selector
    const regionWrap = $('#regionWrap');
    const regionBtn = $('#regionBtn');
    const regionMenu = $('#regionMenu');
    const regionLabel = $('#regionLabel');
    if (regionWrap && regionBtn && regionMenu) {
      regionBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = regionWrap.classList.toggle('is-open');
        regionBtn.setAttribute('aria-expanded', String(open));
      });
      regionMenu.addEventListener('click', (e) => {
        const b = e.target.closest('[data-region]');
        if (!b) return;
        if (regionLabel) regionLabel.textContent = b.dataset.region;
        regionWrap.classList.remove('is-open');
        regionBtn.setAttribute('aria-expanded', 'false');
      });
      document.addEventListener('click', () => {
        regionWrap.classList.remove('is-open');
        regionBtn.setAttribute('aria-expanded', 'false');
      });
    }

    // 3. Listing Grid Density Toggle (2-col vs 4-col)
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.lth-density__btn[data-grid-cols]');
      if (!btn) return;
      const cols = btn.dataset.gridCols;
      const grid = $('#shopGrid');
      if (!grid) return;
      grid.classList.toggle('lth-product-grid--2', cols === '2');
      $$('.lth-density__btn').forEach((b) => b.classList.toggle('is-active', b === btn));
    });

    // 4. Sticky Bottom Add-to-Bag Bar on Single Product Page
    const stickyBar = $('#stickyPdpBar');
    const stickyBtn = $('#stickyPdpAddBtn');
    if (stickyBar) {
      let ticking = false;
      const updateSticky = () => {
        ticking = false;
        const pdpView = $('#view-PRODUCT');
        const onPdp = !pdpView || pdpView.classList.contains('is-active');
        const mainBtn = $('#mainPdpAddBtn');
        if (!onPdp || !mainBtn) {
          stickyBar.classList.remove('is-visible');
          stickyBar.setAttribute('aria-hidden', 'true');
          return;
        }
        const rect = mainBtn.getBoundingClientRect();
        const show = rect.bottom < 80;
        stickyBar.classList.toggle('is-visible', show);
        stickyBar.setAttribute('aria-hidden', String(!show));
      };
      window.addEventListener('scroll', () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateSticky);
        }
      }, { passive: true });
      document.addEventListener('click', () => setTimeout(updateSticky, 80));
      if (stickyBtn) {
        stickyBtn.addEventListener('click', () => {
          const mainBtn = $('#mainPdpAddBtn');
          if (mainBtn) mainBtn.click();
        });
      }
    }

    // 5. Split-Screen Welcome 10% Off Modal (Delayed, Dismissible & Minimizable)
    const welcomeOverlay = $('#welcomeOverlay');
    const welcomeTab = $('#welcomeTab');
    const welcomeMin = $('#welcomeMinBtn');
    const welcomeClose = $('#welcomeCloseBtn');
    const welcomeForm = $('#welcomeForm');

    if (welcomeOverlay) {
      const STORAGE_KEY = 'lth_welcome_state_v1';
      const stateVal = sessionStorage.getItem(STORAGE_KEY);

      const openWelcome = () => {
        if ($('.lth-overlay.is-open')) return;
        welcomeOverlay.classList.add('is-open');
        welcomeOverlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('is-locked');
        if (welcomeTab) welcomeTab.classList.remove('is-visible');
      };
      const minimizeWelcome = () => {
        welcomeOverlay.classList.remove('is-open');
        welcomeOverlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('is-locked');
        sessionStorage.setItem(STORAGE_KEY, 'min');
        if (welcomeTab) welcomeTab.classList.add('is-visible');
      };
      const dismissWelcome = () => {
        welcomeOverlay.classList.remove('is-open');
        welcomeOverlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('is-locked');
        sessionStorage.setItem(STORAGE_KEY, 'closed');
        if (welcomeTab) welcomeTab.classList.remove('is-visible');
      };

      if (stateVal === 'min' && welcomeTab) {
        welcomeTab.classList.add('is-visible');
      } else if (!stateVal) {
        setTimeout(openWelcome, 9000);
      }

      if (welcomeMin) welcomeMin.addEventListener('click', minimizeWelcome);
      if (welcomeClose) welcomeClose.addEventListener('click', dismissWelcome);
      if (welcomeTab) welcomeTab.addEventListener('click', openWelcome);
      welcomeOverlay.addEventListener('click', (e) => {
        if (e.target === welcomeOverlay) minimizeWelcome();
      });
      if (welcomeForm) {
        welcomeForm.addEventListener('submit', (e) => {
          e.preventDefault();
          dismissWelcome();
          const toast = $('#toast');
          if (toast) {
            toast.textContent = 'Welcome to Latheevah — use code LATHEEVAH10 for 10% off your first order.';
            toast.classList.add('is-visible');
            setTimeout(() => toast.classList.remove('is-visible'), 4200);
          }
        });
      }
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initV7);
  else initV7();
})();

/* ==========================================================================
   v9 CONTROLLERS — Sort/Filter Drawer · PDP Gallery Previewer & Lightbox ·
                    The Edit Category Filter Tags · Live Shopify Infinite Scroll
   ========================================================================== */
(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  function initV9() {
    // 1. Sort & Filter Slide-Over Drawer
    const openFilterBtn = $('#openFilterDrawerBtn');
    const filterOverlay = $('#filterOverlay');
    const catChipsBox = $('#filterCatChips');

    if (catChipsBox) {
      const cats = ['All', 'Abayas', 'Hijabs', 'Smart Casuals', 'Tailoring', 'Accessories'];
      catChipsBox.innerHTML = cats
        .map((c) => `<button type="button" class="lth-chip ${c === 'All' ? 'is-active' : ''}" data-filter-cat="${c}">${c}</button>`)
        .join('');
    }

    if (openFilterBtn && filterOverlay) {
      openFilterBtn.addEventListener('click', () => {
        filterOverlay.classList.add('is-open');
        filterOverlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('is-locked');
      });
    }

    // Delegated clicks inside Sort/Filter Drawer
    if (filterOverlay) {
      filterOverlay.addEventListener('click', (e) => {
        const sortBtn = e.target.closest('[data-filter-sort]');
        if (sortBtn) {
          $$('[data-filter-sort]', filterOverlay).forEach((b) => b.classList.toggle('is-active', b === sortBtn));
          window.dispatchEvent(new CustomEvent('lth:filter', { detail: { sort: sortBtn.dataset.filterSort } }));
          return;
        }
        const catBtn = e.target.closest('[data-filter-cat]');
        if (catBtn) {
          $$('[data-filter-cat]', filterOverlay).forEach((b) => b.classList.toggle('is-active', b === catBtn));
          window.dispatchEvent(new CustomEvent('lth:filter', { detail: { category: catBtn.dataset.filterCat } }));
          return;
        }
        const colBtn = e.target.closest('[data-filter-colour]');
        if (colBtn) {
          $$('[data-filter-colour]', filterOverlay).forEach((b) => b.classList.toggle('is-active', b === colBtn));
          window.dispatchEvent(new CustomEvent('lth:filter', { detail: { colour: colBtn.dataset.filterColour } }));
          return;
        }
        const szBtn = e.target.closest('[data-filter-size]');
        if (szBtn) {
          $$('[data-filter-size]', filterOverlay).forEach((b) => b.classList.toggle('is-active', b === szBtn));
          window.dispatchEvent(new CustomEvent('lth:filter', { detail: { size: szBtn.dataset.filterSize } }));
          return;
        }
        const fabBtn = e.target.closest('[data-filter-fabric]');
        if (fabBtn) {
          $$('[data-filter-fabric]', filterOverlay).forEach((b) => b.classList.toggle('is-active', b === fabBtn));
          window.dispatchEvent(new CustomEvent('lth:filter', { detail: { fabric: fabBtn.dataset.filterFabric } }));
          return;
        }
        if (e.target.closest('#resetDrawerFiltersBtn')) {
          $$('.is-active', filterOverlay).forEach((b) => b.classList.remove('is-active'));
          $$('[data-filter-sort="featured"],[data-filter-cat="All"],[data-filter-colour="All"],[data-filter-size="All"],[data-filter-fabric="All"]', filterOverlay).forEach((b) => b.classList.add('is-active'));
          window.dispatchEvent(new CustomEvent('lth:filter', { detail: { reset: true } }));
        }
      });
    }

    // 2. PDP Left-Thumbnail Gallery Previewer + Arrows + Dots + Lightbox
    document.addEventListener('click', (e) => {
      const viewer = e.target.closest('[data-pdp-viewer]');
      if (!viewer) return;

      const thumbs = $$('.lth-pdp-thumb', viewer);
      const dots = $$('.lth-pdp-dot', viewer);
      const mainImg = $('.lth-pdp-stage__img', viewer);
      if (!mainImg || !thumbs.length) return;

      const setSlide = (index) => {
        const len = thumbs.length;
        const safe = ((index % len) + len) % len;
        const t = thumbs[safe];
        const src = t.dataset.pdpSrc || (t.querySelector('img') && t.querySelector('img').src);
        if (src) mainImg.src = src;
        thumbs.forEach((b, i) => b.classList.toggle('is-active', i === safe));
        dots.forEach((d, i) => d.classList.toggle('is-active', i === safe));
      };

      const thumbBtn = e.target.closest('[data-pdp-thumb]');
      if (thumbBtn) {
        setSlide(Number(thumbBtn.dataset.pdpThumb));
        return;
      }
      if (e.target.closest('[data-pdp-prev]')) {
        const cur = thumbs.findIndex((b) => b.classList.contains('is-active'));
        setSlide((cur >= 0 ? cur : 0) - 1);
        return;
      }
      if (e.target.closest('[data-pdp-next]')) {
        const cur = thumbs.findIndex((b) => b.classList.contains('is-active'));
        setSlide((cur >= 0 ? cur : 0) + 1);
        return;
      }
      if (e.target.closest('[data-pdp-expand]') || e.target === mainImg) {
        const lb = $('#lightboxOverlay');
        const lbImg = $('#lightboxImg');
        const lbCount = $('#lightboxCount');
        const lbThumbs = $('#lightboxThumbs');
        const lbStage = $('#lightboxStage');
        if (lb && lbImg) {
          const srcs = thumbs.map((b) => b.dataset.pdpSrc || (b.querySelector('img') && b.querySelector('img').src)).filter(Boolean);
          let cur = Math.max(0, thumbs.findIndex((b) => b.classList.contains('is-active')));
          const renderLb = (idx) => {
            cur = ((idx % srcs.length) + srcs.length) % srcs.length;
            lbImg.src = srcs[cur];
            if (lbCount) lbCount.textContent = `${cur + 1} / ${srcs.length}`;
            if (lbStage) lbStage.classList.remove('is-zoomed');
            if (lbThumbs) {
              lbThumbs.innerHTML = srcs.map((u, i) => `<button type="button" class="lth-lightbox__thumb ${i === cur ? 'is-active' : ''}" data-lb-idx="${i}"><img src="${u}" alt="" /></button>`).join('');
            }
          };
          renderLb(cur);
          lb.dataset.lbTotal = String(srcs.length);
          lb._renderLb = renderLb;
          lb._getCur = () => cur;
          lb.classList.add('is-open');
          lb.setAttribute('aria-hidden', 'false');
          document.body.classList.add('is-locked');
        }
      }
    });

    // 3. The Edit Magazine Category Filter Tags
    const editTagBar = $('#editTagBar');
    if (editTagBar) {
      editTagBar.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-edit-tag]');
        if (!btn) return;
        $$('[data-edit-tag]', editTagBar).forEach((b) => b.classList.toggle('is-active', b === btn));
        window.dispatchEvent(new CustomEvent('lth:edit-tag', { detail: btn.dataset.editTag }));
      });
    }

    // 4. Live Shopify Infinite Scroll (fetches paginate.next.url seamlessly)
    const serverGrid = $('#shopGrid[data-server-rendered="true"]');
    const sentinel = $('#shopInfiniteSentinel');
    if (serverGrid && sentinel && serverGrid.dataset.nextUrl) {
      let loading = false;
      const io = new IntersectionObserver(
        async (entries) => {
          const nextUrl = serverGrid.dataset.nextUrl;
          if (!entries[0].isIntersecting || loading || !nextUrl) return;
          loading = true;
          try {
            const res = await fetch(nextUrl);
            const html = await res.text();
            const doc = new DOMParser().parseFromString(html, 'text/html');
            const newGrid = doc.querySelector('#shopGrid');
            if (newGrid) {
              Array.from(newGrid.children).forEach((child) => serverGrid.appendChild(child));
              serverGrid.dataset.nextUrl = newGrid.dataset.nextUrl || '';
            } else {
              serverGrid.dataset.nextUrl = '';
            }
          } catch (_) {
            serverGrid.dataset.nextUrl = '';
          }
          loading = false;
          if (!serverGrid.dataset.nextUrl) io.disconnect();
        },
        { rootMargin: '280px 0px' }
      );
      io.observe(sentinel);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initV9);
  else initV9();
})();

/* Campaign Film / YouTube & Vimeo Facade click-to-play (Zero initial iframe weight) */
function activateFilmFacade(triggerEl) {
  if (!triggerEl) return;
  const wrap = triggerEl.closest('[data-yt-wrap]') || document.getElementById('aboutYtWrap');
  if (!wrap) return;
  const videoId = (wrap.dataset.ytId || '').trim();
  const provider = (wrap.dataset.ytProvider || 'youtube').toLowerCase();
  if (videoId) {
    const src = provider === 'vimeo'
      ? 'https://player.vimeo.com/video/' + encodeURIComponent(videoId) + '?autoplay=1&title=0&byline=0&portrait=0'
      : 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(videoId) + '?autoplay=1&rel=0&modestbranding=1';
    wrap.innerHTML = '<iframe src="' + src + '" title="Latheevah Campaign Film" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="width:100%;height:100%;border:0;display:block;"></iframe>';
    return;
  }
  wrap.innerHTML = '<video autoplay controls playsinline style="width:100%;height:100%;object-fit:cover;display:block;"><source src="' + (window.__LTH_INLINE_ASSETS__ ? 'assets/lth-hero-demo.mp4' : '../assets/lth-hero-demo.mp4') + '" type="video/mp4"></video>';
}

document.addEventListener('click', (e) => {
  const play = e.target.closest('#aboutYtPlay, [data-yt-wrap] .lth-yt-facade');
  if (play) activateFilmFacade(play);
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const play = e.target.closest('#aboutYtPlay, [data-yt-wrap] .lth-yt-facade');
  if (play) {
    e.preventDefault();
    activateFilmFacade(play);
  }
});

/* Full-Screen Lightbox Controls (Prev/Next, Thumbs, Zoom, Arrow Keys) */
(function () {
  const lb = document.getElementById('lightboxOverlay');
  if (!lb) return;
  lb.addEventListener('click', (e) => {
    if (!lb._renderLb) return;
    if (e.target.closest('#lightboxPrev')) { lb._renderLb(lb._getCur() - 1); return; }
    if (e.target.closest('#lightboxNext')) { lb._renderLb(lb._getCur() + 1); return; }
    const th = e.target.closest('[data-lb-idx]');
    if (th) { lb._renderLb(Number(th.dataset.lbIdx)); return; }
    if (e.target.closest('#lightboxZoomBtn') || e.target.id === 'lightboxImg') {
      const st = document.getElementById('lightboxStage');
      if (st) st.classList.toggle('is-zoomed');
    }
  });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open') || !lb._renderLb) return;
    if (e.key === 'ArrowLeft') lb._renderLb(lb._getCur() - 1);
    if (e.key === 'ArrowRight') lb._renderLb(lb._getCur() + 1);
  });
})();
