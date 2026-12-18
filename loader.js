'use strict';

(() => {
  const root = document.documentElement;
  const loader = document.querySelector('.page-loader');
  if (!loader) return;
  if (!root.classList.contains('is-loading')) {
    loader.hidden = true;
    return;
  }
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const content = [...document.querySelectorAll('.skip-link, .site-header, main, .footer')];
  let closing = false;

  content.forEach(element => {
    if (!element.inert) {
      element.inert = true;
      element.setAttribute('data-loader-inert', '');
    }
  });

  function finish() {
    if (closing) return;
    closing = true;
    window.clearTimeout(deadline);
    root.classList.remove('is-loading');
    content.forEach(element => {
      if (element.hasAttribute('data-loader-inert')) {
        element.inert = false;
        element.removeAttribute('data-loader-inert');
      }
    });
    loader.setAttribute('aria-hidden', 'true');
    window.setTimeout(() => { loader.hidden = true; }, reducedMotion.matches ? 150 : 500);
  }

  // A failed or slow asset must never leave the page locked behind the loader.
  const deadline = window.setTimeout(finish, 5500);
  const hero = new Image();
  hero.src = matchMedia('(max-width:760px)').matches ? 'assets/hero-morocco-mobile.webp' : 'assets/hero-morocco-restored-poster.webp';
  const ready = Promise.allSettled([hero.decode(), document.fonts.ready]);
  const formation = Promise.allSettled(
    [...loader.querySelectorAll('.loader-flow')].flatMap(element =>
      element.getAnimations().map(animation => animation.finished)
    )
  );
  // Reveal the name just before the ribbons finish forming.
  Promise.race([
    formation,
    new Promise(resolve => window.setTimeout(resolve, reducedMotion.matches ? 0 : 1350))
  ]).then(() => {
    loader.classList.add('is-complete');
  });
  const brandReveal = formation.then(() => {
    // Hold the completed logo briefly before the page fades in.
    return new Promise(resolve => window.setTimeout(resolve, reducedMotion.matches ? 0 : 320));
  });
  Promise.allSettled([ready, brandReveal]).then(finish);

  window.addEventListener('pageshow', event => {
    if (event.persisted) finish();
  });
})();
