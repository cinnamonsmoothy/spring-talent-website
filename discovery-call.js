/* Shared scroll direction, with compact upward-scroll controls on phones. */
(() => {
  'use strict';
  const call = document.querySelector('.discovery-call');
  const header = document.querySelector('.site-header');
  const hero = document.querySelector('main > section');
  const mobile = matchMedia('(max-width:900px)');
  let anchorY = Math.max(0, scrollY);
  let lastCallY = anchorY;
  let scrollingDown = false;
  let hidden = false;
  let frame = 0;
  function paint() {
    frame = 0;
    const current = Math.max(0, Math.min(scrollY, document.documentElement.scrollHeight - innerHeight));
    const menuOpen = document.documentElement.classList.contains('nav-open');
    const change = current - lastCallY;
    if (Math.abs(change) >= 3) {
      scrollingDown = change > 0;
      lastCallY = current;
    }
    const visible = !menuOpen && (mobile.matches || (scrollingDown && current > 60));
    const pastHero = hero ? hero.getBoundingClientRect().bottom <= 0 : current > 60;
    if (call) {
      call.classList.toggle('is-visible', visible);
      call.inert = !visible;
    }
    if (!mobile.matches || !pastHero || menuOpen) {
      hidden = false;
      anchorY = current;
    } else if (hidden) {
      // Measure from the furthest downward point, ignoring small reversals.
      anchorY = Math.max(anchorY, current);
      if (anchorY - current >= 64) { hidden = false; anchorY = current; }
    } else {
      anchorY = Math.min(anchorY, current);
      if (current - anchorY >= 24) { hidden = true; anchorY = current; }
    }
    header?.classList.toggle('is-scroll-hidden', hidden);
  }
  function queue() { if (!frame) frame = requestAnimationFrame(paint); }
  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    anchorY = Math.max(0, scrollY);
    hidden = false;
    lastCallY = anchorY;
    scrollingDown = false;
    paint();
  }
  addEventListener('scroll', queue, {passive:true});
  addEventListener('pageshow', reset);
  mobile.addEventListener('change', reset);
  document.addEventListener('springs:menu', reset);
  reset();
})();
