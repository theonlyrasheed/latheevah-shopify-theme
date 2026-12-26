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

    const emptyText = container.dataset.emptyText || 'Your wishlist is empty.';
    const emptyCtaLabel = container.dataset.emptyCtaLabel || 'Explore Collection';
    const emptyUrl = safeUrl(container.dataset.emptyCtaUrl) || '/collections/all';
    const viewLabel = container.dataset.viewLabel || 'View Piece';
    const removeLabel = container.dataset.removeLabel || 'Remove';

    if (!items.length) {
      container.innerHTML = `
      <div class="lth-drawer__empty">
        <svg class="lth-drawer__empty-icon" viewBox="0 0 18 18" aria-hidden="true">
          <path d="M9 15.2l-5.1-4.8a3.4 3.4 0 0 1 4.8-4.8L9 5.9l.3-.3a3.4 3.4 0 0 1 4.8 4.8L9 15.2z"/>
        </svg>
        <p class="lth-drawer__empty-copy">${escapeHtml(emptyText)}</p>
        <a href="${escapeHtml(emptyUrl)}" class="lth-btn lth-btn--primary" data-close="wishlistOverlay">
          <span>${escapeHtml(emptyCtaLabel)}</span>
          <svg class="lth-btn__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8h10.5M9 4l4 4-4 4"/></svg>
        </a>
      </div>`;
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

  function safeHttpsUrl(raw) {
    const s = String(raw == null ? '' : raw).trim();
    if (!s) return '';
    try {
      const parsed = new URL(s);
      return parsed.protocol === 'https:' ? parsed.href : '';
    } catch (_) {
      return '';
    }
  }

  let atelierBookingClickBound = false;

  function initAtelierBookingDialog() {
    const dialog = $('#atelierBookingDialog');
    if (dialog) {
      if (!dialog.dataset.lthCloseBound) {
        dialog.dataset.lthCloseBound = '1';
        dialog.addEventListener('close', () => {
          dialog.returnValue = '';
        });
      }

      if (
        typeof HTMLDialogElement !== 'undefined' &&
        !('closedBy' in HTMLDialogElement.prototype) &&
        !dialog.dataset.lthLightDismissBound
      ) {
        dialog.dataset.lthLightDismissBound = '1';
        let pressedOutside = false;
        const isOutside = (ev) => {
          const r = dialog.getBoundingClientRect();
          return (
            ev.clientX < r.left ||
            ev.clientX > r.right ||
            ev.clientY < r.top ||
            ev.clientY > r.bottom
          );
        };
        dialog.addEventListener('pointerdown', (ev) => {
          if (ev.button !== 0) return;
          pressedOutside = ev.target === dialog && isOutside(ev);
        });
        dialog.addEventListener('pointerup', (ev) => {
          if (ev.button !== 0) return;
          if (pressedOutside && ev.target === dialog && isOutside(ev)) {
            dialog.close();
          }
          pressedOutside = false;
        });
        dialog.addEventListener('pointercancel', () => {
          pressedOutside = false;
        });
      }
    }

    if (atelierBookingClickBound) return;
    atelierBookingClickBound = true;

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-booking]');
      if (!trigger) return;
      const activeDialog = $('#atelierBookingDialog');
      if (!activeDialog || typeof activeDialog.showModal !== 'function') return;

      const validUrl = safeHttpsUrl(activeDialog.dataset.bookingUrl);
      const frameWrap = activeDialog.querySelector('[data-booking-frame-wrap]');
      const fallback = activeDialog.querySelector('[data-booking-fallback]');
      const extLink = activeDialog.querySelector('[data-booking-ext]');

      if (validUrl) {
        const titleEl = $('#atelierBookingTitle');
        const dialogTitle = (titleEl && titleEl.textContent.trim()) || 'Book an Alteration Fitting';
        if (fallback) fallback.hidden = true;
        if (frameWrap) {
          frameWrap.hidden = false;
          let iframe = frameWrap.querySelector('iframe.lth-booking-dialog__iframe');
          if (!iframe) {
            iframe = document.createElement('iframe');
            iframe.className = 'lth-booking-dialog__iframe';
            iframe.title = dialogTitle;
            iframe.loading = 'lazy';
            iframe.src = validUrl;
            frameWrap.appendChild(iframe);
          } else {
            if (iframe.title !== dialogTitle) iframe.title = dialogTitle;
            if (iframe.dataset.loadedUrl !== validUrl) {
              iframe.src = validUrl;
            }
          }
          iframe.dataset.loadedUrl = validUrl;
        }
        if (extLink) {
          extLink.href = validUrl;
          extLink.hidden = false;
        }
      } else {
        if (frameWrap) {
          frameWrap.hidden = true;
          const oldIframe = frameWrap.querySelector('iframe.lth-booking-dialog__iframe');
          if (oldIframe) oldIframe.remove();
        }
        if (extLink) {
          extLink.hidden = true;
          extLink.removeAttribute('href');
        }
        if (fallback) fallback.hidden = false;
      }

      if (!activeDialog.open) {
        activeDialog.showModal();
      }
    });
  }

  function initAtelierTariffTabs() {
    if (window.__LTH_PREVIEW_MODE__) return;
    const tabs = $('#atelierTabs');
    const table = $('#atelierTariffTable');
    if (!tabs || !table || tabs.dataset.lthTabsBound) return;
    tabs.dataset.lthTabsBound = '1';

    const activateTab = (btn, shouldFocus) => {
      const cat = btn.dataset.tariffTab;
      $$('[data-tariff-tab]', tabs).forEach((t) => {
        const active = t === btn;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
        t.setAttribute('tabindex', active ? '0' : '-1');
      });
      if (btn.id) {
        table.setAttribute('aria-labelledby', btn.id);
      }
      $$('[data-tariff-cat]', table).forEach((row) => {
        row.hidden = row.dataset.tariffCat !== cat;
      });
      if (shouldFocus && typeof btn.focus === 'function') {
        btn.focus();
      }
    };

    tabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tariff-tab]');
      if (!btn) return;
      activateTab(btn, false);
    });

    tabs.addEventListener('keydown', (e) => {
      const btn = e.target.closest('[data-tariff-tab]');
      if (!btn) return;
      const allTabs = $$('[data-tariff-tab]', tabs);
      if (!allTabs.length) return;
      const idx = allTabs.indexOf(btn);
      if (idx < 0) return;

      let nextIdx = -1;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % allTabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + allTabs.length) % allTabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = allTabs.length - 1;
      else return;

      e.preventDefault();
      activateTab(allTabs[nextIdx], true);
    });
  }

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

      const sizeGuideBtn = e.target.closest('[data-open-size-guide]');
      if (sizeGuideBtn) {
        openOverlay('sizeGuideOverlay');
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
      if (window.__LTH_PREVIEW_MODE__) {
        closeOverlay('cartOverlay');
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
        if ($('.lth-overlay.is-open, dialog[open]')) return;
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

    initAtelierBookingDialog();
    initAtelierTariffTabs();
    renderLiveWishlist();
  }

  document.addEventListener('shopify:section:load', () => {
    initAtelierBookingDialog();
    initAtelierTariffTabs();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOverlays);
  } else {
    initOverlays();
  }
})();
