/* Shared scroll-direction behaviour for the floating discovery invitation. */
(() => {
  'use strict';
  const call = document.querySelector('.discovery-call');
  if (!call) return;
  let lastY = Math.max(0, scrollY);
  let down = false;
  let frame = 0;
  function paint() {
    frame = 0;
    const current = Math.max(0, scrollY);
    const change = current - lastY;
    if (Math.abs(change) >= 2) {
      down = change > 0;
      lastY = current;
    }
    const visible = down && current > 60 && !document.documentElement.classList.contains('nav-open');
    call.classList.toggle('is-visible', visible);
    call.inert = !visible;
  }
  function queue() { if (!frame) frame = requestAnimationFrame(paint); }
  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastY = Math.max(0, scrollY);
    down = false;
    call.classList.remove('is-visible');
    call.inert = true;
  }
  addEventListener('scroll', queue, {passive: true});
  addEventListener('pageshow', reset);
  addEventListener('resize', reset);
  document.addEventListener('springs:menu', reset);
  reset();
})();
