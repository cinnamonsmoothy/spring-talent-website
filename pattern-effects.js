(() => {
  'use strict';
  const pointer = matchMedia('(hover: hover) and (pointer: fine)');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const backdrops = [...document.querySelectorAll('.geometric-backdrop, .site-nav')];
  let active;
  let position;
  let frame = 0;
  backdrops.forEach(backdrop => {
    const light = document.createElement('span');
    light.className = 'pattern-illumination';
    light.setAttribute('aria-hidden', 'true');
    backdrop.append(light);
    backdrop.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || !pointer.matches || motion.matches) return;
      if (active && active !== backdrop) active.classList.remove('is-backdrop-lit');
      active = backdrop;
      position = {x: event.clientX, y: event.clientY};
      paint();
    }, {passive: true});
    backdrop.addEventListener('pointerleave', clear);
  });
  function paint() {
    if (frame || !active) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (!active) return;
      const hovered = document.elementFromPoint(position.x, position.y);
      if (!hovered || !active.contains(hovered)) { clear(); return; }
      const bounds = active.getBoundingClientRect();
      active.style.setProperty('--backdrop-x', `${position.x - bounds.left}px`);
      active.style.setProperty('--backdrop-y', `${position.y - bounds.top}px`);
      active.classList.add('is-backdrop-lit');
    });
  }
  function clear() {
    cancelAnimationFrame(frame);
    frame = 0;
    active?.classList.remove('is-backdrop-lit');
    active = undefined;
  }
  addEventListener('blur', clear);
  addEventListener('scroll', paint, {passive: true});
  document.addEventListener('springs:menu', clear);
  pointer.addEventListener('change', clear);
  motion.addEventListener('change', clear);

  // Touch devices have no hover: softly illuminate random visible pattern areas.
  const touch = matchMedia('(max-width:1024px) and (hover:none), (max-width:1024px) and (pointer:coarse)');
  const ambient = backdrops.map(element => ({element, layer: element, kind: 'backdrop', strength: .65}));
  for (const element of document.querySelectorAll('.hero, .about-hero, .property-hero')) {
    const layer = element.querySelector('.hero-zellige, .about-hero-pattern, .property-pattern');
    if (layer) ambient.push({element, layer, kind: 'hero', strength: element.classList.contains('about-hero') ? .8 : 1});
  }
  const visible = new Set();
  let ambientFrame = 0;
  let lastPaint = 0;
  const visibility = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) visible.add(entry.target);
      else {
        visible.delete(entry.target);
        entry.target.style.setProperty('--ambient-strength', '0');
      }
    });
    startAmbient();
  });
  ambient.forEach(state => visibility.observe(state.element));
  function ambientAllowed() { return touch.matches && !motion.matches && !document.hidden; }
  function chooseLight(state, now) {
    const bounds = state.layer.getBoundingClientRect();
    let bottom = Math.min(innerHeight, bounds.bottom);
    if (state.element.classList.contains('about-hero')) {
      bottom = Math.min(bottom, state.element.querySelector('.about-hero-image').getBoundingClientRect().top);
    }
    const top = Math.max(0, bounds.top);
    if (bottom <= top) return false;
    const x = bounds.width * (.12 + Math.random() * .76);
    const y = top - bounds.top + (bottom - top) * (.15 + Math.random() * .7);
    state.layer.style.setProperty(state.kind === 'hero' ? '--pattern-x' : '--backdrop-x', x + 'px');
    state.layer.style.setProperty(state.kind === 'hero' ? '--pattern-y' : '--backdrop-y', y + 'px');
    state.started = now;
    state.duration = 2400 + Math.random() * 1400;
    return true;
  }
  function animatePatterns(now) {
    ambientFrame = 0;
    if (!ambientAllowed()) { stopAmbient(); return; }
    if (now - lastPaint >= 80) {
      lastPaint = now;
      const menuOpen = document.documentElement.classList.contains('nav-open');
      const loading = document.documentElement.classList.contains('is-loading');
      for (const state of ambient) {
        const element = state.element;
        const blocked = !visible.has(element) || (menuOpen && !element.classList.contains('site-nav')) || (loading && !element.classList.contains('page-loader'));
        if (blocked || getComputedStyle(element).visibility === 'hidden') {
          element.style.setProperty('--ambient-strength', '0');
          continue;
        }
        element.classList.add('has-ambient-pattern');
        if (state.started === undefined || now - state.started >= state.duration) {
          if (!chooseLight(state, now)) continue;
        }
        const progress = Math.max(0, Math.min(1, (now - state.started) / state.duration));
        const intensity = Math.pow(Math.sin(progress * Math.PI), 2) * state.strength;
        element.style.setProperty('--ambient-strength', intensity.toFixed(3));
      }
    }
    if (visible.size) ambientFrame = requestAnimationFrame(animatePatterns);
  }
  function stopAmbient() {
    cancelAnimationFrame(ambientFrame);
    ambientFrame = 0;
    ambient.forEach(state => {
      state.element.classList.remove('has-ambient-pattern');
      state.element.style.removeProperty('--ambient-strength');
      state.started = undefined;
    });
  }
  function startAmbient() {
    if (!ambientAllowed()) { stopAmbient(); return; }
    if (!ambientFrame && visible.size) ambientFrame = requestAnimationFrame(animatePatterns);
  }
  touch.addEventListener('change', startAmbient);
  motion.addEventListener('change', startAmbient);
  document.addEventListener('visibilitychange', startAmbient);
  document.addEventListener('springs:menu', startAmbient);
})();
