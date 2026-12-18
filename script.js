'use strict';
const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const toggleIcon = toggle.querySelector('use');
const nav = document.querySelector('.site-nav');
const navLinks = [...nav.querySelectorAll('a')];
const scrollThreshold = 24;
function updateHeader() {
  header.classList.toggle('is-scrolled', window.scrollY > scrollThreshold);
}
const setMenu = window.SpringsNavigation.setMenu;
function markActive(hash) {
  navLinks.forEach(link => {
    const active = link.getAttribute('href') === hash;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => { setMenu(false); markActive(link.getAttribute('href')); });
});
const sections = navLinks.filter(link => link.hash && link.pathname === location.pathname).map(link => document.querySelector(link.hash)).filter(Boolean).sort((a, b) => a.offsetTop - b.offsetTop);
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  window.requestAnimationFrame(() => {
    updateHeader();
    const current = sections.filter(section => section.getBoundingClientRect().top <= header.offsetHeight + 65).at(-1);
    if (current) {
      const hash = '#' + current.id;
      markActive(hash);
    }
    ticking = false;
  });
}
updateHeader();
window.addEventListener('scroll', onScroll, {passive:true});
window.addEventListener('pageshow', updateHeader);
document.getElementById('year').textContent = new Date().getFullYear();

// The FFmpeg loop moves only the foreground foliage. Keep the sharp poster as fallback.
const heroVideo = document.querySelector('.hero-video');
const heroSection = document.querySelector('.hero');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
let heroVisible = heroSection.getBoundingClientRect().bottom > 0;
function syncHeroMotion() {
  const play = heroVisible && !document.hidden && !motionPreference.matches &&
    !document.documentElement.classList.contains('is-loading');
  if (!play) {
    heroVideo.pause();
    if (motionPreference.matches) heroVideo.classList.remove('is-playing');
    return;
  }
  if (!heroVideo.getAttribute('src')) heroVideo.src = heroVideo.dataset.src;
  heroVideo.muted = true;
  heroVideo.play().catch(() => heroVideo.classList.remove('is-playing'));
}
heroVideo.addEventListener('playing', () => heroVideo.classList.add('is-playing'));
heroVideo.addEventListener('error', () => heroVideo.classList.remove('is-playing'));
motionPreference.addEventListener('change', syncHeroMotion);
document.addEventListener('visibilitychange', syncHeroMotion);
const heroObserver = new IntersectionObserver(entries => {
  heroVisible = entries[0].isIntersecting;
  syncHeroMotion();
});
heroObserver.observe(heroSection);
const loadingObserver = new MutationObserver(() => {
  if (!document.documentElement.classList.contains('is-loading')) {
    loadingObserver.disconnect();
    syncHeroMotion();
  }
});
loadingObserver.observe(document.documentElement, {attributes:true, attributeFilter:['class']});
syncHeroMotion();

// Fade content each time it enters the viewport; decorative artwork stays fixed.
const revealItems = [...document.querySelectorAll(
  '.hero-copy > *, .solution-visual, .solution-copy > h2, .solution-copy > p, .candidate-features > h2, .candidate-feature, ' +
  '.process-heading-row > *, .process-card, .section-intro > *, .unified-comparison-wrap, ' +
  '.savings-calculator, .role-card, .sector-card, .security-grid article, .price-card, .billing-note, .faq-list details, ' +
  '.closing-cta-inner > *, .footer-top > *, .footer-inner'
)];
let revealObserver;
function syncScrollReveals() {
  revealObserver?.disconnect();
  if (motionPreference.matches || !('IntersectionObserver' in window)) {
    revealItems.forEach(element => element.classList.remove('scroll-reveal', 'is-visible'));
    return;
  }
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('is-visible', entry.isIntersecting));
  }, {rootMargin: '-24px 0px -24px 0px', threshold: 0});
  revealItems.forEach(element => {
    element.classList.add('scroll-reveal');
    revealObserver.observe(element);
  });
}
motionPreference.addEventListener('change', syncScrollReveals);
syncScrollReveals();

// Keep pointer coordinates local to the clipped, decorative pattern layer.
const patternLayer = heroSection.querySelector('.hero-zellige');
let patternFrame = 0;
let patternPointer;
function clearPatternLight() {
  cancelAnimationFrame(patternFrame);
  patternFrame = 0;
  heroSection.classList.remove('is-pattern-active');
}
heroSection.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || motionPreference.matches) return;
  patternPointer = {x: event.clientX, y: event.clientY};
  if (patternFrame) return;
  patternFrame = requestAnimationFrame(() => {
    patternFrame = 0;
    const bounds = patternLayer.getBoundingClientRect();
    patternLayer.style.setProperty('--pattern-x', `${patternPointer.x - bounds.left}px`);
    patternLayer.style.setProperty('--pattern-y', `${patternPointer.y - bounds.top}px`);
    heroSection.classList.add('is-pattern-active');
  });
}, {passive: true});
heroSection.addEventListener('pointerleave', clearPatternLight);
window.addEventListener('blur', clearPatternLight);
motionPreference.addEventListener('change', clearPatternLight);


// Keep the FAQ exclusive, including browsers without named-details support.
const faqItems = [...document.querySelectorAll('.faq-list details')];
faqItems.forEach(item => {
  item.addEventListener('toggle', () => {
    if (item.open) faqItems.forEach(other => { if (other !== item) other.open = false; });
  });
});

// Let the FAQ occupy the screen without a fixed navigation bar over it.
const faqSection = document.getElementById('faqs');
let faqHeaderFrame = 0;
function syncFaqHeader() {
  faqHeaderFrame = 0;
  const bounds = faqSection.getBoundingClientRect();
  const withinFaq = bounds.top <= window.innerHeight * .2 && bounds.bottom >= window.innerHeight * .5;
  header.classList.toggle('is-faq-hidden', withinFaq);
  header.inert = withinFaq;
  if (withinFaq) setMenu(false);
}
function queueFaqHeader() {
  if (!faqHeaderFrame) faqHeaderFrame = requestAnimationFrame(syncFaqHeader);
}
window.addEventListener('scroll', queueFaqHeader, {passive: true});
window.addEventListener('resize', queueFaqHeader);
window.addEventListener('pageshow', queueFaqHeader);
faqItems.forEach(item => item.addEventListener('toggle', queueFaqHeader));
syncFaqHeader();

// Smooth desktop wheel/trackpad scrolling; keep touch and reduced motion native.
const smoothScrollEnabled = true;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
let smoothScroll;
function syncSmoothScroll() {
  smoothScroll?.destroy();
  smoothScroll = undefined;
  if (!smoothScrollEnabled || motionPreference.matches || !finePointer.matches || !window.Lenis) return;
  smoothScroll = new Lenis({
    autoRaf: true,
    smoothWheel: true,
    syncTouch: false,
    lerp: .12,
    anchors: true
  });
}
motionPreference.addEventListener('change', syncSmoothScroll);
finePointer.addEventListener('change', syncSmoothScroll);
syncSmoothScroll();

// Show the fixed invitation after a small scroll from the top.
const discoveryCall = document.querySelector('.discovery-call');
function syncDiscoveryCall() {
  const pastHero = window.scrollY > 60;
  discoveryCall.classList.toggle('is-visible', pastHero);
  discoveryCall.inert = !pastHero;
}
window.addEventListener('scroll', syncDiscoveryCall, {passive: true});
window.addEventListener('pageshow', syncDiscoveryCall);
syncDiscoveryCall();

document.addEventListener('springs:menu', event => { if (event.detail.open) smoothScroll?.stop(); else smoothScroll?.start(); });
