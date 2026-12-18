'use strict';
const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const toggleIcon = toggle.querySelector('use');
const navLinks = [...document.querySelectorAll('.site-nav a')];
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const faq = document.getElementById('faqs');
const call = document.querySelector('.discovery-call');
const sections = navLinks.filter(link => link.hash && link.pathname === location.pathname).map(link => document.querySelector(link.hash)).filter(Boolean);
const setMenu = window.SpringsNavigation.setMenu;
document.getElementById('year').textContent = new Date().getFullYear();
let frame = 0;
function syncPage() {
  frame = 0;
  header.classList.toggle('is-scrolled', scrollY > 24);
  const rect = faq.getBoundingClientRect();
  const inFaq = rect.top <= innerHeight * .2 && rect.bottom >= innerHeight * .5;
  header.classList.toggle('is-faq-hidden', inFaq);
  header.inert = inFaq;
  if (inFaq) setMenu(false);
  call.classList.toggle('is-visible', scrollY > 60);
  call.inert = scrollY <= 60;
  const current = sections.filter(section => section.getBoundingClientRect().top <= header.offsetHeight + 65).at(-1);
  navLinks.forEach(link => {
    const active = !!current && link.hash === '#' + current.id;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
function queuePage() { if (!frame) frame = requestAnimationFrame(syncPage); }
addEventListener('scroll', queuePage, {passive: true});
addEventListener('resize', () => { if (innerWidth > 900) setMenu(false); queuePage(); });
addEventListener('pageshow', queuePage);
syncPage();
const revealItems = [...document.querySelectorAll('.property-hero-copy > *, .property-hero-visual, .property-intro-layout > *, .section-intro > *, .property-task, .property-systems, .security-grid article, .process-heading-row > *, .process-card, .candidate-features > h2, .candidate-feature, .property-day article, .price-card, .billing-note, .faq-list details, .closing-cta-inner > *, .footer-top > *, .footer-legal, .footer-inner')];
let observer;
function syncReveals() {
  observer?.disconnect();
  if (motionPreference.matches || !window.IntersectionObserver) {
    revealItems.forEach(el => el.classList.remove('scroll-reveal', 'is-visible'));
    return;
  }
  observer = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle('is-visible', entry.isIntersecting)), {rootMargin: '-24px 0px', threshold: 0});
  revealItems.forEach(el => { el.classList.add('scroll-reveal'); observer.observe(el); });
}
motionPreference.addEventListener('change', syncReveals);
syncReveals();
const faqItems = [...faq.querySelectorAll('details')];
faqItems.forEach(item => item.addEventListener('toggle', () => {
  if (item.open) faqItems.forEach(other => { if (other !== item) other.open = false; });
  queuePage();
}));
let smoothScroll;
function syncSmoothScroll() {
  smoothScroll?.destroy();
  smoothScroll = undefined;
  if (motionPreference.matches || !finePointer.matches || !window.Lenis) return;
  smoothScroll = new Lenis({autoRaf: true, smoothWheel: true, syncTouch: false, lerp: .12, anchors: true});
}
motionPreference.addEventListener('change', syncSmoothScroll);
finePointer.addEventListener('change', syncSmoothScroll);
syncSmoothScroll();

// Illuminate only the moving pattern lines immediately beneath the mouse.
const propertyHero = document.querySelector('.property-hero');
const propertyPattern = propertyHero.querySelector('.property-pattern');
let patternFrame = 0;
let pointer;
function clearPatternLight() {
  cancelAnimationFrame(patternFrame);
  patternFrame = 0;
  propertyHero.classList.remove('is-pattern-active');
}
propertyHero.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || motionPreference.matches) return;
  pointer = {x: event.clientX, y: event.clientY};
  if (patternFrame) return;
  patternFrame = requestAnimationFrame(() => {
    patternFrame = 0;
    const bounds = propertyPattern.getBoundingClientRect();
    propertyPattern.style.setProperty('--pattern-x', `${pointer.x - bounds.left}px`);
    propertyPattern.style.setProperty('--pattern-y', `${pointer.y - bounds.top}px`);
    propertyHero.classList.add('is-pattern-active');
  });
}, {passive: true});
propertyHero.addEventListener('pointerleave', clearPatternLight);
addEventListener('blur', clearPatternLight);
motionPreference.addEventListener('change', clearPatternLight);

document.addEventListener('springs:menu', event => { if (event.detail.open) smoothScroll?.stop(); else smoothScroll?.start(); });
