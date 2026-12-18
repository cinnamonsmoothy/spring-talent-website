/* Fit each mobile headline line independently, preserving its colour and italics. */
(() => {
  const heading = document.querySelector('.hero h1, .about-hero h1, .property-hero h1');
  if (!heading || heading.hasAttribute('data-fixed-lines')) return;
  const original = heading.innerHTML;
  const mobile = matchMedia('(max-width:760px)');
  let timer;
  let lastWidth = -1;
  function fit() {
    heading.innerHTML = original;
    if (!mobile.matches) return;
    const width = heading.clientWidth;
    if (!width) return;
    const baseSize = parseFloat(getComputedStyle(heading).fontSize);
    const fragment = document.createDocumentFragment();
    for (const markup of original.split(/<br\s*\/?\s*>/i)) {
      const source = document.createElement('span');
      source.innerHTML = markup;
      const words = source.textContent.trim().split(/\s+/);
      const template = source.firstElementChild;
      const line = document.createElement('span');
      line.className = 'hero-fit-line';
      line.style.fontSize = baseSize + 'px';
      line.style.color = getComputedStyle(heading).color;
      const text = template ? template.cloneNode(false) : document.createElement('b');
      text.style.fontWeight = 'inherit';
      line.append(text);
      heading.append(line);
      function measure(value) {
        text.textContent = value;
        const range = document.createRange();
        range.selectNodeContents(text);
        return range.getBoundingClientRect().width;
      }
      const lines = [];
      let current = '';
      for (const word of words) {
        const next = current ? current + ' ' + word : word;
        if (current && measure(next) > width - 2) { lines.push(current); current = word; }
        else current = next;
      }
      if (current) lines.push(current);
      for (const value of lines) {
        let low = 8, high = 600;
        for (let i = 0; i < 14; i++) {
          const size = (low + high) / 2;
          line.style.fontSize = size + 'px';
          if (measure(value) <= width - 2) low = size;
          else high = size;
        }
        line.style.fontSize = low + 'px';
        measure(value);
        fragment.append(line.cloneNode(true));
      }
      line.remove();
    }
    heading.replaceChildren(fragment);
    lastWidth = innerWidth;
  }
  document.fonts.ready.then(fit);
  addEventListener('resize', () => {
    if (innerWidth === lastWidth) return;
    clearTimeout(timer);
    timer = setTimeout(fit, 100);
  });
})();
