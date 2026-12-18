/* Shared scroll direction, with compact upward-scroll controls on phones. */
(() => {
  'use strict';
  const call = document.querySelector('.discovery-call');
  const header = document.querySelector('.site-header');
  const hero = document.querySelector('main > section');
  const mobile = matchMedia('(max-width:900px)');
  let lastY = Math.max(0, scrollY);
  let direction = 0;
  let frame = 0;
  function paint() {
    frame = 0;
    const current = Math.max(0, scrollY);
    const change = current - lastY;
    if (Math.abs(change) >= 2) {
      direction = change > 0 ? 1 : -1;
      lastY = current;
    }
    const menuOpen = document.documentElement.classList.contains('nav-open');
    const visible = !menuOpen;
    const pastHero = hero ? hero.getBoundingClientRect().bottom <= 0 : current > 60;
    if (call) {
      call.classList.toggle('is-visible', visible);
      call.inert = !visible;
    }
    header?.classList.toggle('is-scroll-hidden', mobile.matches && direction === 1 && pastHero && !menuOpen);
  }
  function queue() { if (!frame) frame = requestAnimationFrame(paint); }
  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastY = Math.max(0, scrollY);
    direction = 0;
    paint();
  }
  addEventListener('scroll', queue, {passive:true});
  addEventListener('pageshow', reset);
  mobile.addEventListener('change', reset);
  document.addEventListener('springs:menu', reset);
  reset();
})();
