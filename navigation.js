(() => {
  'use strict';
  const header = document.querySelector('.site-header');
  const nav = header.querySelector('.site-nav');
  const toggle = header.querySelector('.menu-toggle');
  const icon = toggle.querySelector('use');
  const sectorToggle = header.querySelector('.sectors-toggle');
  const sectorMenu = header.querySelector('.sectors-menu');
  const content = [...document.querySelectorAll('main, footer, .discovery-call')];
  const previousInert = new Map();
  function setSectors(open, restoreFocus = false) {
    sectorToggle.setAttribute('aria-expanded', String(open));
    sectorMenu.hidden = !open;
    if (restoreFocus) sectorToggle.focus();
  }
  function setMenu(open) {
    nav.inert = innerWidth <= 900 && !open;
    const wasOpen = header.classList.contains('menu-open');
    header.classList.toggle('menu-open', open);
    document.documentElement.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    icon.setAttribute('href', open ? '#i-close' : '#i-menu');
    if (open && !wasOpen) content.forEach(el => { previousInert.set(el, el.inert); el.inert = true; });
    if (!open && wasOpen) {
      previousInert.forEach((inert, el) => { el.inert = inert; });
      previousInert.clear();
      setSectors(false);
    }
    if (open !== wasOpen) document.dispatchEvent(new CustomEvent('springs:menu', {detail: {open}}));
  }
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  sectorToggle.addEventListener('click', () => setSectors(sectorMenu.hidden));
  sectorToggle.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown') { event.preventDefault(); setSectors(true); sectorMenu.querySelector('a').focus(); }
  });
  header.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { setSectors(false); setMenu(false); }));
  document.addEventListener('click', event => {
    if (!event.target.closest('.nav-sectors')) setSectors(false);
    if (!header.contains(event.target)) setMenu(false);
  });
  header.addEventListener('focusout', () => requestAnimationFrame(() => {
    if (!header.querySelector('.nav-sectors').contains(document.activeElement)) setSectors(false);
  }));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (!sectorMenu.hidden) setSectors(false, true);
      else if (header.classList.contains('menu-open')) { setMenu(false); toggle.focus(); }
    }
    if (event.key === 'Tab' && header.classList.contains('menu-open')) {
      const focusable = [...header.querySelectorAll('a,button')].filter(el => el.getClientRects().length && !el.closest('[hidden]'));
      const first = focusable[0], last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  nav.inert = innerWidth <= 900;
  addEventListener('resize', () => {
    if (innerWidth > 900) setMenu(false);
    nav.inert = innerWidth <= 900 && !header.classList.contains('menu-open');
  });
  window.SpringsNavigation = {setMenu};
})();
