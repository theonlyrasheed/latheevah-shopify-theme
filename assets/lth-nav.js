/* ==========================================================================
   LATHEEVAH — NAVIGATION CONTROLLER (assets/lth-nav.js)
   Mega-menu, region selector, search panel toggle, mobile drill-down drawer
   ========================================================================== */

(function () {
  'use strict';

  window.LTH = window.LTH || {};

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function showToast(msg) {
    if (window.LTH && typeof window.LTH.showToast === 'function') {
      window.LTH.showToast(msg);
    }
  }

  function initNav() {
    /* 1. Editorial Mega-Menu */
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

      window.LTH.closeMega = closeMega;

      triggers.forEach((item) => {
        item.addEventListener('mouseenter', () => openPanel(item.dataset.megaTrigger));
        item.addEventListener('focusin', () => openPanel(item.dataset.megaTrigger));
      });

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
          if (typeof window.LTH.openPDP === 'function') {
            window.LTH.openPDP(pdpBtn.dataset.openPdp);
          }
          return;
        }
        if (e.target.closest('button, a')) closeMega();
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMega();
      });
    }

    /* 2. Region & Currency Selector */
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
        const btn = e.target.closest('[data-region]');
        if (!btn) return;
        if (regionLabel) regionLabel.textContent = btn.dataset.region;
        const mobLbl = $('#mobileRegionLabel');
        if (mobLbl) mobLbl.textContent = btn.dataset.regionFull || btn.textContent.trim();
        regionWrap.classList.remove('is-open');
        regionBtn.setAttribute('aria-expanded', 'false');
        showToast('Region updated to ' + btn.dataset.region);
      });

      document.addEventListener('click', () => {
        regionWrap.classList.remove('is-open');
        regionBtn.setAttribute('aria-expanded', 'false');
      });
    }

    /* 3. Slide-Down Search Panel Toggle */
    const searchPanel = $('#searchPanel');
    const searchInput = $('#searchInput');
    const openSearchBtn = $('#openSearchBtn');
    const closeSearchBtn = $('#closeSearchBtn');

    if (openSearchBtn && searchPanel) {
      openSearchBtn.addEventListener('click', () => {
        const open = searchPanel.classList.toggle('is-open');
        if (open) {
          window.dispatchEvent(new CustomEvent('lth:search-open', { detail: { query: searchInput ? searchInput.value : '' } }));
          setTimeout(() => searchInput && searchInput.focus(), 60);
        }
      });
    }

    if (closeSearchBtn && searchPanel) {
      closeSearchBtn.addEventListener('click', () => {
        searchPanel.classList.remove('is-open');
      });
    }

    if (searchInput) {
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !window.__LTH_PREVIEW_MODE__) {
          const q = searchInput.value.trim();
          if (q) {
            const root = (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) || '/';
            window.location.href = root + 'search?q=' + encodeURIComponent(q);
          }
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && searchPanel && searchPanel.classList.contains('is-open')) {
        searchPanel.classList.remove('is-open');
      }
    });

    /* 4. Mobile Drill-Down Slide-In Drawer & Accordions */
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

    window.LTH.openMobileDrawer = openMobileDrawer;
    window.LTH.closeMobileDrawer = closeMobileDrawer;

    const mobBtn = $('#mobileMenuBtn');
    const mobClose = $('#mobileMenuClose');
    if (mobBtn) mobBtn.addEventListener('click', openMobileDrawer);
    if (mobClose) mobClose.addEventListener('click', closeMobileDrawer);
    if (mobBackdrop) mobBackdrop.addEventListener('click', closeMobileDrawer);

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
        const pdpBtn = e.target.closest('[data-open-pdp]');
        if (pdpBtn) {
          closeMobileDrawer();
          if (typeof window.LTH.openPDP === 'function') {
            window.LTH.openPDP(pdpBtn.dataset.openPdp);
          }
          return;
        }
        if (e.target.closest('[data-nav], [data-shop-cat]')) {
          closeMobileDrawer();
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobDrawer && mobDrawer.classList.contains('is-open')) {
        closeMobileDrawer();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNav);
  } else {
    initNav();
  }
})();
