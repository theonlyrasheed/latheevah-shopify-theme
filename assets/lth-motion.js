/* ==========================================================================
   LATHEEVAH — MOTION ENGINE (assets/lth-motion.js)
   GSAP 3 + ScrollTrigger OMEGA=9 critically-damped spring + IO fallback,
   [data-split], [data-count], [data-clip], [data-wordmark], shopify:section:load
   ========================================================================== */

(function () {
  'use strict';

  window.LTH = window.LTH || {};

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const OMEGA = 9;
  const settle = (t) => 1 - (1 + OMEGA * t) * Math.exp(-OMEGA * t);
  const SETTLED = settle(1);
  const houseSpring = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : settle(t) / SETTLED);

  function resolveAssetUrl(filename) {
    if (window.__LTH_INLINE_ASSETS__ && window.__LTH_INLINE_ASSETS__[filename]) {
      return window.__LTH_INLINE_ASSETS__[filename];
    }
    return (window.LTH_ASSET_BASE || '../assets/') + filename;
  }

  function splitWords(el) {
    if (el.dataset.lthSplitDone === 'true') return;
    el.dataset.lthSplitDone = 'true';
    let n = 0;
    (function walk(node) {
      Array.from(node.childNodes).forEach((c) => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) {
              frag.appendChild(document.createTextNode(' '));
              return;
            }
            const w = document.createElement('span');
            w.className = 'w';
            const inner = document.createElement('span');
            inner.textContent = p;
            inner.style.setProperty('--wi', n++);
            w.appendChild(inner);
            frag.appendChild(w);
          });
          c.replaceWith(frag);
        } else if (c.nodeType === 1) {
          walk(c);
        }
      });
    })(el);
  }

  function countUp(el) {
    if (el.dataset.lthCounted === 'true') return;
    el.dataset.lthCounted = 'true';
    const to = parseFloat(el.dataset.count);
    if (Number.isNaN(to)) return;
    const t0 = performance.now();
    const dur = 1400;
    (function frame(t) {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 4))));
      if (p < 1) requestAnimationFrame(frame);
    })(t0);
  }

  let flourishObserver = null;

  function initFlourishes(root) {
    const scope = root || document;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce) {
      $$('[data-count]', scope).forEach((e) => {
        e.textContent = e.dataset.count;
      });
      return;
    }

    document.documentElement.classList.add('has-motion');
    $$('[data-split]', scope).forEach(splitWords);

    if (!flourishObserver) {
      flourishObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-in');
            if (entry.target.dataset.count) countUp(entry.target);
            flourishObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.14 }
      );
    }

    $$('[data-split],[data-clip],[data-count],[data-wordmark]', scope).forEach((el) => {
      if (!el.classList.contains('is-in')) {
        flourishObserver.observe(el);
      }
    });
  }

  function initMotion(root) {
    const scope = root || $('.lth-view.is-active') || document.body;
    initFlourishes(scope);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
      const gsap = window.gsap;
      const ScrollTrigger = window.ScrollTrigger;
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

    // Native IntersectionObserver Spring Fallback
    const targets = scope.querySelectorAll('[data-hero], [data-reveal]');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.transition =
              'opacity 720ms cubic-bezier(0.22, 1, 0.36, 1), transform 720ms cubic-bezier(0.22, 1, 0.36, 1)';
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

  function bindLookbookRail() {
    const track = $('#lookbookTrack');
    const prev = $('#lookbookPrev');
    const next = $('#lookbookNext');
    if (prev && track && !prev.dataset.lthBound) {
      prev.dataset.lthBound = 'true';
      prev.addEventListener('click', () => track.scrollBy({ left: -380, behavior: 'smooth' }));
    }
    if (next && track && !next.dataset.lthBound) {
      next.dataset.lthBound = 'true';
      next.addEventListener('click', () => track.scrollBy({ left: 380, behavior: 'smooth' }));
    }
    if (track && !track.dataset.lthRailBound) {
      track.dataset.lthRailBound = 'true';
      track.addEventListener('scroll', () => {
        const count = track.children.length || 1;
        const max = track.scrollWidth - track.clientWidth;
        const ratio = max > 0 ? track.scrollLeft / max : 0;
        const idx = Math.min(count, Math.max(1, Math.round(ratio * (count - 1)) + 1));
        const counter = $('#lookbookCounter');
        const fill = $('#lookbookFill');
        if (counter) {
          counter.innerHTML = `<b>${String(idx).padStart(2, '0')}</b><i>/ ${String(count).padStart(2, '0')}</i>`;
        }
        if (fill) {
          fill.style.width = `${Math.max(100 / count, ratio * 100)}%`;
        }
      });
    }
  }

  function initTariffCursorTrail() {
    const band = $('#homeTariffBand');
    const list = $('#homeTariffList');
    const floatEl = $('#tariffFloat');
    const floatImg = $('#tariffFloatImg');
    if (!band || !list || !floatEl || !floatImg || band.dataset.lthTrailBound) return;
    band.dataset.lthTrailBound = 'true';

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
      if (typeof window.gsap !== 'undefined') {
        if (!xTo) {
          xTo = window.gsap.quickTo(floatEl, 'x', { duration: 0.45, ease: 'power3.out' });
          yTo = window.gsap.quickTo(floatEl, 'y', { duration: 0.45, ease: 'power3.out' });
        }
        xTo(e.clientX - 115);
        yTo(e.clientY - 145);
      } else {
        targetX = e.clientX - 115;
        targetY = e.clientY - 145;
        if (!rafId) rafId = requestAnimationFrame(tickLerp);
      }
    });

    list.addEventListener('mouseover', (e) => {
      const rowEl = e.target.closest('.lth-tariff-row');
      if (!rowEl) return;
      const src = rowEl.dataset.tariffImg || (rowEl.dataset.tariffAsset ? resolveAssetUrl(rowEl.dataset.tariffAsset) : '');
      if (src) {
        floatImg.src = src;
        curX = targetX = e.clientX - 115;
        curY = targetY = e.clientY - 145;
        floatEl.classList.add('is-visible');
        if (typeof window.gsap === 'undefined' && !rafId) rafId = requestAnimationFrame(tickLerp);
      }
    });

    band.addEventListener('mouseleave', () => {
      floatEl.classList.remove('is-visible');
    });
  }

  window.LTH.initMotion = initMotion;
  window.LTH.bindLookbookRail = bindLookbookRail;
  window.LTH.initTariffCursorTrail = initTariffCursorTrail;

  function boot() {
    if (!getComputedStyle(document.documentElement).getPropertyValue('--lth-obsidian-engraving-url').trim()) {
      document.documentElement.style.setProperty(
        '--lth-obsidian-engraving-url',
        `url('${resolveAssetUrl('lth-salon-engraving-gold.webp')}')`
      );
    }
    bindLookbookRail();
    initTariffCursorTrail();
    initFlourishes(document);
    setTimeout(() => initMotion(), 100);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  document.addEventListener('shopify:section:load', (e) => {
    bindLookbookRail();
    initTariffCursorTrail();
    setTimeout(() => initMotion(e.target || document.body), 60);
  });
})();
