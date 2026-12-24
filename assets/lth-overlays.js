/* ==========================================================================
   LATHEEVAH — OVERLAYS, TOAST, WELCOME MODAL, ORDER NOTE & WISHLIST DRAWER
   (assets/lth-overlays.js)
   Production-safe: NEVER calls preventDefault() on live Shopify {% form %}
   ========================================================================== */

(function () {
  'use strict';

  window.LTH = window.LTH || {};

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const WISHLIST_STORAGE_KEY = 'lth_saved_wardrobe_v1';
  const WELCOME_STORAGE_KEY = 'lth_welcome_state_v1';

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(u) {
    const s = String(u == null ? '' : u).trim();
    if (!s) return '';
    if (s.startsWith('/')) return s.startsWith('//') ? '' : s;
    return /^https?:\/\//i.test(s) ? s : '';
  }

  function fmtGBP(n) {
    return '£' + Number(n).toFixed(2);
  }

  function assetUrl(filename) {
    if (window.__LTH_INLINE_ASSETS__ && window.__LTH_INLINE_ASSETS__[filename]) {
      return window.__LTH_INLINE_ASSETS__[filename];
    }
    return (window.LTH_ASSET_BASE || '../assets/') + filename;
  }

  let toastTimer = null;
  function showToast(msg, durationMs) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), durationMs || 2800);
  }

  function openOverlay(id) {
    const el = $('#' + id);
    if (!el) return;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
  }

  function closeOverlay(id) {
    const el = $('#' + id);
    if (!el) return;
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    if (!$$('.lth-overlay.is-open').length) {
      document.body.classList.remove('is-locked');
    }
  }

  /* ------------------------------------------------------------------------
     localStorage-Backed Wishlist Store (Production Shopify + Preview Compatible)
     ------------------------------------------------------------------------ */
  function readWishlistStore() {
    try {
      const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function writeWishlistStore(items) {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(items));
    } catch (_) {
      /* Ignore storage quota or private mode restrictions */
    }
  }

  function renderLiveWishlist() {
    if (window.__LTH_PREVIEW_MODE__) return;
    const items = readWishlistStore();
    const wishCount = $('#wishCount');
    const container = $('#wishlistItems');

    if (wishCount) {
      wishCount.textContent = String(items.length);
      wishCount.classList.toggle('is-zero', items.length === 0);
    }

    const pdpBtn = $('#pdpSaveBtn');
    if (pdpBtn && pdpBtn.dataset.wishHandle) {
      const saved = items.some((x) => x.handle === pdpBtn.dataset.wishHandle);
      pdpBtn.classList.toggle('is-saved', saved);
      pdpBtn.setAttribute('aria-pressed', String(saved));
    }

    if (!container) return;

    const emptyText = container.dataset.emptyText || 'No saved pieces in your wardrobe list yet.';
    const viewLabel = container.dataset.viewLabel || 'View Piece';
    const removeLabel = container.dataset.removeLabel || 'Remove';

    if (!items.length) {
      container.innerHTML =
        `<p class="t-serif lth-drawer__body--padded" style="text-align:center; color: var(--lth-ink-muted);">${escapeHtml(emptyText)}</p>`;
      return;
    }

    container.innerHTML = items
      .map((item) => {
        const fallbackUrl = '/products/' + encodeURIComponent(item.handle || '');
        const itemUrl = safeUrl(item.url) || fallbackUrl;
        const imgUrl = safeUrl(item.image);
        return `
      <div class="lth-cart-item">
        <a href="${escapeHtml(itemUrl)}" class="lth-cart-item__thumb">
          ${imgUrl ? `<img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(item.title || '')}" loading="lazy" />` : ''}
        </a>
        <div class="lth-cart-item__info">
          <div>
            <div class="lth-cart-item__top">
              <a href="${escapeHtml(itemUrl)}" class="lth-cart-item__name">${escapeHtml(item.title || item.handle)}</a>
              ${item.price ? `<span class="lth-cart-item__price">${escapeHtml(item.price)}</span>` : ''}
            </div>
            ${item.type ? `<p class="lth-cart-item__meta">${escapeHtml(item.type)}</p>` : ''}
          </div>
          <div class="lth-cart-item__actions">
            <a href="${escapeHtml(itemUrl)}" class="lth-filter-tab is-active">${escapeHtml(viewLabel)}</a>
            <button type="button" class="lth-cart-item__remove" data-wish-remove="${escapeHtml(item.handle)}">${escapeHtml(removeLabel)}</button>
          </div>
        </div>
      </div>`;
      })
      .join('');
  }

  function toggleLiveWishlistItem(item) {
    if (!item || !item.handle) return;
    const items = readWishlistStore();
    const idx = items.findIndex((x) => x.handle === item.handle);
    if (idx >= 0) {
      items.splice(idx, 1);
      showToast('Removed from saved pieces');
    } else {
      items.push(item);
      showToast('Saved to your wardrobe list');
    }
    writeWishlistStore(items);
    renderLiveWishlist();
  }

  window.LTH.fmtGBP = fmtGBP;
  window.LTH.assetUrl = assetUrl;
  window.LTH.showToast = showToast;
  window.LTH.openOverlay = openOverlay;
  window.LTH.closeOverlay = closeOverlay;
  window.LTH.renderLiveWishlist = renderLiveWishlist;

  function initOverlays() {
    /* 1. Escape key closes active overlays */
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        $$('.lth-overlay.is-open').forEach((ov) => closeOverlay(ov.id));
      }
    });

    /* 2. Delegated Close, Backdrop, Toast, Order Note & Live Wishlist Actions */
    document.addEventListener('click', (e) => {
      const closeBtn = e.target.closest('[data-close]');
      if (closeBtn) {
        closeOverlay(closeBtn.dataset.close);
      }

      if (e.target.classList.contains('lth-overlay')) {
        if (e.target.id === 'welcomeOverlay') {
          const minBtn = $('#welcomeMinBtn');
          if (minBtn) {
            minBtn.click();
            return;
          }
        }
        closeOverlay(e.target.id);
        return;
      }

      const toastBtn = e.target.closest('[data-toast]');
      if (toastBtn) {
        showToast(toastBtn.dataset.toast);
        return;
      }

      if (!window.__LTH_PREVIEW_MODE__) {
        const pdpSave = e.target.closest('#pdpSaveBtn');
        if (pdpSave && pdpSave.dataset.wishHandle) {
          toggleLiveWishlistItem({
            handle: pdpSave.dataset.wishHandle,
            title: pdpSave.dataset.wishTitle || document.title,
            price: pdpSave.dataset.wishPrice || '',
            image: pdpSave.dataset.wishImage || '',
            type: pdpSave.dataset.wishType || '',
            url: pdpSave.dataset.wishUrl || window.location.pathname
          });
          return;
        }

        const remBtn = e.target.closest('[data-wish-remove]');
        if (remBtn) {
          toggleLiveWishlistItem({ handle: remBtn.dataset.wishRemove });
          return;
        }
      }
    });

    /* 3. Standard Drawer Triggers */
    const bindClick = (sel, fn) => {
      const el = $(sel);
      if (el) el.addEventListener('click', fn);
    };

    bindClick('#openCartBtn', () => openOverlay('cartOverlay'));
    bindClick('#openWishlistBtn', () => {
      renderLiveWishlist();
      openOverlay('wishlistOverlay');
    });
    bindClick('#openFilterDrawerBtn', () => openOverlay('filterOverlay'));

    bindClick('#toggleOrderNoteBtn', () => {
      const wrap = $('#orderNoteWrap');
      if (!wrap) return;
      const isOpen = wrap.classList.toggle('is-open');
      if (wrap.style.display) {
        wrap.style.display = isOpen ? 'block' : 'none';
      }
    });

    bindClick('#checkoutBtn', () => {
      closeOverlay('cartOverlay');
      if (window.Shopify && window.Shopify.routes) {
        window.location.href = '/checkout';
      } else {
        showToast('Routing to encrypted Shopify Checkout');
      }
    });

    /* 4. Welcome 10% Off Modal + Vertical Tab (Never calls preventDefault on live Shopify {% form %}) */
    const welcomeOverlay = $('#welcomeOverlay');
    const welcomeTab = $('#welcomeTab');
    const welcomeMin = $('#welcomeMinBtn');
    const welcomeClose = $('#welcomeCloseBtn');
    const welcomeForm = $('#welcomeForm');

    if (welcomeOverlay) {
      let welcomeTimer = null;
      const getWelcomeState = () => {
        try {
          return sessionStorage.getItem(WELCOME_STORAGE_KEY);
        } catch (_) {
          return null;
        }
      };
      const setWelcomeState = (val) => {
        try {
          sessionStorage.setItem(WELCOME_STORAGE_KEY, val);
        } catch (_) {
          /* ignore */
        }
      };

      const clearWelcomeTimer = () => {
        if (welcomeTimer) {
          clearTimeout(welcomeTimer);
          welcomeTimer = null;
        }
      };

      const openWelcome = (fromTimer) => {
        clearWelcomeTimer();
        if (fromTimer) {
          const cur = getWelcomeState();
          if (cur === 'closed' || cur === 'min') return;
        }
        if ($('.lth-overlay.is-open')) return;
        openOverlay('welcomeOverlay');
        if (welcomeTab) welcomeTab.classList.remove('is-visible');
      };

      const minimizeWelcome = () => {
        clearWelcomeTimer();
        closeOverlay('welcomeOverlay');
        setWelcomeState('min');
        if (welcomeTab) welcomeTab.classList.add('is-visible');
      };

      const dismissWelcome = () => {
        clearWelcomeTimer();
        closeOverlay('welcomeOverlay');
        setWelcomeState('closed');
        if (welcomeTab) welcomeTab.classList.remove('is-visible');
      };

      window.LTH.dismissWelcome = dismissWelcome;

      let stateVal = getWelcomeState();
      if (!window.__LTH_PREVIEW_MODE__ && welcomeOverlay.querySelector('[data-welcome-posted]')) {
        setWelcomeState('closed');
        stateVal = 'closed';
      } else if (!window.__LTH_PREVIEW_MODE__ && welcomeOverlay.querySelector('[data-welcome-error]')) {
        openWelcome(false);
      } else if (stateVal === 'min' && welcomeTab) {
        welcomeTab.classList.add('is-visible');
      } else if (!stateVal) {
        const welcomeDelay = Number(welcomeOverlay.dataset.welcomeDelay) || 9000;
        welcomeTimer = setTimeout(() => openWelcome(true), welcomeDelay);
      }

      if (welcomeMin) welcomeMin.addEventListener('click', minimizeWelcome);
      if (welcomeClose) welcomeClose.addEventListener('click', dismissWelcome);
      if (welcomeTab) welcomeTab.addEventListener('click', () => openWelcome(false));

      // On live Shopify {% form 'customer' %}, allow native form POST; state is finalized via [data-welcome-posted]/[data-welcome-error]
      if (welcomeForm) {
        welcomeForm.addEventListener('submit', () => {
          if (window.__LTH_PREVIEW_MODE__) return;
          clearWelcomeTimer();
        });
      }
    }

    renderLiveWishlist();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOverlays);
  } else {
    initOverlays();
  }
})();
