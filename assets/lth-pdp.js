/* ==========================================================================
   LATHEEVAH — PDP, LIGHTBOX, GRID DENSITY, INFINITE SCROLL & FILM FACADE
   (assets/lth-pdp.js)
   ========================================================================== */

(function () {
  'use strict';

  window.LTH = window.LTH || {};

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function getFilmAssetUrl(filename) {
    if (window.__LTH_INLINE_ASSETS__) {
      return 'assets/' + filename;
    }
    const base = window.LTH_ASSET_BASE || '../assets/';
    return base + filename;
  }

  /* 1. Campaign Film / YouTube & Vimeo Facade click-to-play */
  function activateFilmFacade(triggerEl) {
    if (!triggerEl) return;
    const wrap = triggerEl.closest('[data-yt-wrap]') || $('#aboutYtWrap');
    if (!wrap) return;
    const videoId = (wrap.dataset.ytId || '').trim();
    const provider = (wrap.dataset.ytProvider || 'youtube').toLowerCase();
    if (videoId) {
      const src =
        provider === 'vimeo'
          ? 'https://player.vimeo.com/video/' + encodeURIComponent(videoId) + '?autoplay=1&title=0&byline=0&portrait=0'
          : 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(videoId) + '?autoplay=1&rel=0&modestbranding=1';
      wrap.innerHTML =
        '<iframe src="' +
        src +
        '" title="Latheevah Campaign Film" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen class="lth-yt-native"></iframe>';
      return;
    }
    const videoSrc = getFilmAssetUrl('lth-hero-demo.mp4');
    wrap.innerHTML =
      '<video autoplay controls playsinline class="lth-yt-native"><source src="' +
      videoSrc +
      '" type="video/mp4"></video>';
  }

  window.LTH.activateFilmFacade = activateFilmFacade;

  function initPdpControllers() {
    /* 2. Listing Grid Density Toggle (2-col vs 4-col) */
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.lth-density__btn[data-grid-cols]');
      if (!btn) return;
      const cols = btn.dataset.gridCols;
      const grid = $('#shopGrid');
      if (!grid) return;
      grid.classList.toggle('lth-product-grid--2', cols === '2');
      $$('.lth-density__btn').forEach((b) => b.classList.toggle('is-active', b === btn));
    });

    /* 3. PDP Left-Thumbnail Gallery Previewer + Arrows + Dots + Lightbox Launch */
    document.addEventListener('click', (e) => {
      const sizeGuideTrigger = e.target.closest('#openSizeGuideBtn');
      if (sizeGuideTrigger && window.LTH.openOverlay) {
        window.LTH.openOverlay('sizeGuideOverlay');
        return;
      }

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
          const srcs = thumbs
            .map((b) => b.dataset.pdpSrc || (b.querySelector('img') && b.querySelector('img').src))
            .filter(Boolean);
          let cur = Math.max(0, thumbs.findIndex((b) => b.classList.contains('is-active')));

          const renderLb = (idx) => {
            cur = ((idx % srcs.length) + srcs.length) % srcs.length;
            lbImg.src = srcs[cur];
            if (lbCount) lbCount.textContent = `${cur + 1} / ${srcs.length}`;
            if (lbStage) lbStage.classList.remove('is-zoomed');
            if (lbThumbs) {
              const frag = document.createDocumentFragment();
              srcs.forEach((u, i) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'lth-lightbox__thumb' + (i === cur ? ' is-active' : '');
                btn.dataset.lbIdx = String(i);
                const img = document.createElement('img');
                img.src = u;
                img.alt = '';
                btn.appendChild(img);
                frag.appendChild(btn);
              });
              lbThumbs.replaceChildren(frag);
            }
          };

          renderLb(cur);
          lb.dataset.lbTotal = String(srcs.length);
          lb._renderLb = renderLb;
          lb._getCur = () => cur;

          if (window.LTH.openOverlay) {
            window.LTH.openOverlay('lightboxOverlay');
          } else {
            lb.classList.add('is-open');
            lb.setAttribute('aria-hidden', 'false');
            document.body.classList.add('is-locked');
          }
        }
      }
    });

    /* 4. Full-Screen Lightbox Controls (Prev/Next, Thumbs, Zoom, Arrow Keys) */
    const lb = $('#lightboxOverlay');
    if (lb) {
      lb.addEventListener('click', (e) => {
        if (!lb._renderLb) return;
        if (e.target.closest('#lightboxPrev')) {
          lb._renderLb(lb._getCur() - 1);
          return;
        }
        if (e.target.closest('#lightboxNext')) {
          lb._renderLb(lb._getCur() + 1);
          return;
        }
        const th = e.target.closest('[data-lb-idx]');
        if (th) {
          lb._renderLb(Number(th.dataset.lbIdx));
          return;
        }
        if (e.target.closest('#lightboxZoomBtn') || e.target.id === 'lightboxImg') {
          const st = $('#lightboxStage');
          if (st) st.classList.toggle('is-zoomed');
        }
      });

      document.addEventListener('keydown', (e) => {
        if (!lb.classList.contains('is-open') || !lb._renderLb) return;
        if (e.key === 'ArrowLeft') lb._renderLb(lb._getCur() - 1);
        if (e.key === 'ArrowRight') lb._renderLb(lb._getCur() + 1);
      });
    }

    /* 5. Sticky Bottom Add-to-Bag Bar on Single Product Page */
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

      window.addEventListener(
        'scroll',
        () => {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateSticky);
          }
        },
        { passive: true }
      );
      document.addEventListener('click', () => setTimeout(updateSticky, 80));

      if (stickyBtn) {
        stickyBtn.addEventListener('click', () => {
          const mainBtn = $('#mainPdpAddBtn');
          if (mainBtn) mainBtn.click();
        });
      }
    }

    /* 6. Live Shopify Infinite Scroll (fetches paginate.next.url seamlessly) */
    const serverGrid = $('#shopGrid[data-server-rendered="true"]');
    const sentinel = $('#shopInfiniteSentinel');
    if (serverGrid && sentinel && serverGrid.dataset.nextUrl) {
      let loading = false;
      const io = new IntersectionObserver(
        async (entries) => {
          const nextUrl = serverGrid.dataset.nextUrl;
          if (!entries[0] || !entries[0].isIntersecting || loading || !nextUrl) return;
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

    /* 7. Campaign Film Facade Delegation */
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
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPdpControllers);
  } else {
    initPdpControllers();
  }
})();
