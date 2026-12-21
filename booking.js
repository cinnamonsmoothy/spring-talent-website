/* Load Calendly automatically and show progress until its iframe is ready. */
(() => {
  'use strict';
  const calendar = document.getElementById('booking-calendar');
  const panel = document.getElementById('booking-panel');
  const loading = document.getElementById('booking-loading');
  function ready() {
    loading.hidden = true;
    panel.classList.remove('is-loading');
    panel.setAttribute('aria-busy', 'false');
  }
  function failed() {
    ready();
    const message = document.createElement('p');
    message.className = 'booking-error';
    message.setAttribute('role', 'status');
    message.textContent = 'The calendar could not load. Please use the Calendly link below to choose a time.';
    calendar.replaceChildren(message);
  }
  // Calendly also signals readiness after rendering its scheduling screen.
  addEventListener('message', event => {
    const iframe = calendar.querySelector('iframe');
    if (event.origin !== 'https://calendly.com' || !iframe || event.source !== iframe.contentWindow) return;
    if (event.data?.event === 'calendly.event_type_viewed') ready();
  });
  const frames = new MutationObserver(() => {
    const iframe = calendar.querySelector('iframe');
    if (!iframe) return;
    iframe.addEventListener('load', () => {
      if (iframe.src.startsWith('https://calendly.com/')) ready();
    }, {once: true});
    frames.disconnect();
  });
  frames.observe(calendar, {childList: true, subtree: true});
  const script = document.createElement('script');
  script.src = 'https://assets.calendly.com/assets/external/widget.js';
  script.async = true;
  script.onload = () => {
    try {
      window.Calendly.initInlineWidget({url: calendar.dataset.url, parentElement: calendar, resize: false});
    } catch {
      frames.disconnect();
      failed();
    }
  };
  script.onerror = () => { frames.disconnect(); failed(); };
  document.body.append(script);
})();
