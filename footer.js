/* Single source for the footer on every page. Runs before page enhancements. */
(() => {
  'use strict';
  const footer = document.querySelector('[data-site-footer]');
  if (!footer) return;
  const isHome = location.pathname.endsWith('/') || /(?:^|\/)index\.html$/i.test(location.pathname);
  const homePrefix = isHome ? '' : 'index.html';
  const topAnchor = isHome ? '#home' : '#top';
  footer.innerHTML = `
    <div class="container footer-top">
      <div class="footer-brand"><a href="index.html" aria-label="Springs home"><img src="assets/logo-light.svg" alt="Springs Talent &amp; Operations Ltd" width="240" height="82"></a><p>Dedicated operations talent.<br>Morocco to the UK.</p></div>
      <nav class="footer-nav" aria-label="Footer navigation"><a href="about.html">About Springs</a><a href="${homePrefix}#how-it-works">How it works</a><a href="${homePrefix}#our-talent">Our sectors</a><a href="${homePrefix}#pricing">Pricing</a></nav>
      <div class="footer-contact"><p>Let&rsquo;s build your team.</p><a href="mailto:enquiries@springstalent.co.uk">enquiries@springstalent.co.uk</a><a class="back-top" href="${topAnchor}">Back to top &uarr;</a></div>
    </div>
    <div class="container footer-legal">
      <p><strong>SPRINGS TALENT AND OPERATIONS LTD</strong></p>
      <p>Registered in England and Wales &middot; Company number <a href="https://find-and-update.company-information.service.gov.uk/company/17631002" target="_blank" rel="noopener noreferrer">17631002</a></p>
      <p>ICO registration: ZC328001 &middot; <a href="privacy.html">Privacy &amp; Cookie Policy</a></p>
      <p>Registered office: 167-169 Great Portland Street, 5th Floor, London, United Kingdom, W1W 5PF</p>
    </div>
    <div class="container footer-inner"><p>&copy; <span id="year">${new Date().getFullYear()}</span> SPRINGS TALENT AND OPERATIONS LTD.</p><p>UK-based partner. Moroccan talent.</p></div>
    <div class="container footer-credit"><a href="https://sitehoney.co.uk/">Made with &#10084;&#65039; by Sitehoney</a></div>

  `;
})();
