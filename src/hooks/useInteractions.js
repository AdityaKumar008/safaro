// ============================================
// SITE-WIDE INTERACTIONS
// All effects switch off for people who ask their system for
// reduced motion, and tilt/parallax only run with a real mouse.
// ============================================
import { useEffect } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const hasFinePointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;

// ============================================
// 01. SCROLL REVEAL
// Any element with [data-reveal] fades/slides in the first time
// it scrolls into view. Optional: data-reveal="left|right|zoom"
// and style={{ '--reveal-delay': '120ms' }} for staggering.
// index.html adds `reveal-on` to <html> before first paint so
// nothing flashes; this hook removes it if it can't run.
// ============================================
export function useScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      root.classList.remove('reveal-on');
      return undefined;
    }
    root.classList.add('reveal-on');

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-revealed', '');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0 },
    );

    const watch = (scope) => {
      if (scope.matches?.('[data-reveal]:not([data-revealed])')) io.observe(scope);
      scope.querySelectorAll?.('[data-reveal]:not([data-revealed])').forEach((el) => io.observe(el));
    };
    watch(document);

    // New pages / filtered results add elements later — watch those too
    const mo = new MutationObserver((mutations) => {
      mutations.forEach((m) => m.addedNodes.forEach((node) => {
        if (node.nodeType === 1) watch(node);
      }));
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}

// ============================================
// 02. CARD TILT
// Elements with [data-tilt="<max degrees>"] tilt toward the mouse.
// The handler only sets CSS variables (--tilt-x, --tilt-y,
// --glare-x, --glare-y) and a [data-tilting] flag; each card's CSS
// decides how to use them, so it composes with its own transforms.
// ============================================
export function useCardTilt() {
  useEffect(() => {
    if (prefersReducedMotion() || !hasFinePointer()) return undefined;

    let active = null;
    let lastEvent = null;
    let frame = 0;

    const reset = (el) => {
      el.removeAttribute('data-tilting');
      ['--tilt-x', '--tilt-y', '--glare-x', '--glare-y'].forEach((p) => el.style.removeProperty(p));
    };

    const apply = () => {
      frame = 0;
      if (!active || !lastEvent) return;
      const rect = active.getBoundingClientRect();
      const x = Math.min(Math.max((lastEvent.clientX - rect.left) / rect.width, 0), 1);
      const y = Math.min(Math.max((lastEvent.clientY - rect.top) / rect.height, 0), 1);
      const max = Number(active.dataset.tilt) || 5;
      active.style.setProperty('--tilt-x', `${((0.5 - y) * max * 2).toFixed(2)}deg`);
      active.style.setProperty('--tilt-y', `${((x - 0.5) * max * 2).toFixed(2)}deg`);
      active.style.setProperty('--glare-x', `${(x * 100).toFixed(1)}%`);
      active.style.setProperty('--glare-y', `${(y * 100).toFixed(1)}%`);
    };

    const onMove = (e) => {
      const el = e.target instanceof Element ? e.target.closest('[data-tilt]') : null;
      if (el !== active) {
        if (active) reset(active);
        active = el;
        if (active) active.setAttribute('data-tilting', '');
      }
      if (!active) return;
      lastEvent = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    const onLeaveWindow = () => {
      if (active) reset(active);
      active = null;
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeaveWindow);
    window.addEventListener('blur', onLeaveWindow);

    return () => {
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeaveWindow);
      window.removeEventListener('blur', onLeaveWindow);
      if (frame) cancelAnimationFrame(frame);
      if (active) reset(active);
    };
  }, []);
}

// ============================================
// 03. MOUSE PARALLAX
// Tracks the pointer over `areaRef` and eases --px / --py (-1…1)
// onto `targetRef`. Layers inside use them with their own depth,
// e.g. translate: calc(var(--px) * 14px) calc(var(--py) * 10px).
// ============================================
export function useParallax(areaRef, targetRef) {
  useEffect(() => {
    const area = areaRef.current;
    const target = targetRef.current;
    if (!area || !target || prefersReducedMotion() || !hasFinePointer()) return undefined;

    let goal = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    let frame = 0;

    const tick = () => {
      now.x += (goal.x - now.x) * 0.08;
      now.y += (goal.y - now.y) * 0.08;
      target.style.setProperty('--px', now.x.toFixed(3));
      target.style.setProperty('--py', now.y.toFixed(3));
      const settled = Math.abs(goal.x - now.x) < 0.001 && Math.abs(goal.y - now.y) < 0.001;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      const rect = area.getBoundingClientRect();
      goal = {
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
      };
      start();
    };
    const onLeave = () => {
      goal = { x: 0, y: 0 };
      start();
    };

    area.addEventListener('pointermove', onMove, { passive: true });
    area.addEventListener('pointerleave', onLeave);
    return () => {
      area.removeEventListener('pointermove', onMove);
      area.removeEventListener('pointerleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [areaRef, targetRef]);
}
