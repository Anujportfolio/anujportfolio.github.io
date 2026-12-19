/* Sphere hover ripple only. (The sphere itself, Selected Works data and project opening now live in main.js / works.js,
   driven by js/projects-data.js — this file no longer rebuilds or patches any of them.) */
(function () {
  'use strict';
  const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const sp = document.querySelector('#sp');
  if (!sp || RM) return;
  sp.addEventListener('pointerenter', e => {
    const tile = e.target.closest && e.target.closest('.tl2');
    if (!tile || tile.querySelector('.sp-ripple')) return;
    const r = document.createElement('div');
    r.className = 'sp-ripple';
    tile.appendChild(r);
    setTimeout(() => r.remove(), 650);
  }, true);
})();
