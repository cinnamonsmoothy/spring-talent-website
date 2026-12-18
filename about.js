(() => {
  'use strict';
  const header = document.querySelector('.site-header');
  const call = document.querySelector('.discovery-call');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  let frame = 0;
  function render() {
    frame = 0;
    header.classList.toggle('is-scrolled', scrollY > 24);
    call.classList.toggle('is-visible', scrollY > 60);
    call.inert = scrollY <= 60;
  }
  function queueRender() { if (!frame) frame = requestAnimationFrame(render); }
  addEventListener('scroll', queueRender, {passive: true});
  addEventListener('resize', queueRender);
  addEventListener('pageshow', queueRender);
  motion.addEventListener('change', queueRender);
  render();
  document.getElementById('year').textContent = new Date().getFullYear();
  const revealItems = [...document.querySelectorAll('.about-hero-copy > *, .about-hero-image, .about-purpose h2, .about-purpose p, .about-morocco-visual, .about-morocco-copy > *, .about-academy-heading > *, .about-academy-subjects article, .about-partnership-copy > *, .about-working-relationship > div, .closing-cta-inner > *, .footer-top > *, .footer-legal, .footer-inner')];
  let observer;
  function syncReveals() {
    observer?.disconnect();
    if (motion.matches || !window.IntersectionObserver) {
      revealItems.forEach(el => el.classList.remove('scroll-reveal', 'is-visible'));
      return;
    }
    observer = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle('is-visible', entry.isIntersecting)), {rootMargin: '-18px 0px', threshold: 0});
    revealItems.forEach(el => { el.classList.add('scroll-reveal'); observer.observe(el); });
  }
  motion.addEventListener('change', syncReveals);
  syncReveals();
  const hero = document.querySelector('.about-hero');
  const pattern = hero.querySelector('.about-hero-pattern');
  let patternFrame = 0;
  let pointer;
  function clearPatternLight() {
    cancelAnimationFrame(patternFrame);
    patternFrame = 0;
    hero.classList.remove('is-pattern-active');
  }
  hero.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || motion.matches || !finePointer.matches) return;
    const imageBounds = hero.querySelector('.about-hero-image').getBoundingClientRect();
    if (event.clientX >= imageBounds.left && event.clientY >= imageBounds.top && event.clientY <= imageBounds.bottom) {
      clearPatternLight();
      return;
    }
    pointer = {x: event.clientX, y: event.clientY};
    if (patternFrame) return;
    patternFrame = requestAnimationFrame(() => {
      patternFrame = 0;
      const bounds = pattern.getBoundingClientRect();
      pattern.style.setProperty('--pattern-x', `${pointer.x - bounds.left}px`);
      pattern.style.setProperty('--pattern-y', `${pointer.y - bounds.top}px`);
      hero.classList.add('is-pattern-active');
    });
  }, {passive: true});
  hero.addEventListener('pointerleave', clearPatternLight);
  addEventListener('blur', clearPatternLight);
  motion.addEventListener('change', clearPatternLight);
  finePointer.addEventListener('change', clearPatternLight);
  let lenis;
  function syncSmoothScroll() {
    lenis?.destroy();
    lenis = undefined;
    if (motion.matches || !finePointer.matches || !window.Lenis) return;
    lenis = new Lenis({autoRaf: true, smoothWheel: true, syncTouch: false, lerp: .12, anchors: true});
    if (document.documentElement.classList.contains('nav-open')) lenis.stop();
  }
  motion.addEventListener('change', syncSmoothScroll);
  finePointer.addEventListener('change', syncSmoothScroll);
  document.addEventListener('springs:menu', event => { if (event.detail.open) lenis?.stop(); else lenis?.start(); });
  syncSmoothScroll();
})();
