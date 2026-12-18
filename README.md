# Springs Talent website

Responsive static website for Springs Talent and Operations Ltd, with Home, About and three sector pages.

## Preview

Open `index.html` directly, or serve the folder with a local static server. There is no build step or package installation.

## Structure

- `index.html`, `about.html`, `property.html`, `ecommerce.html`, `logistics.html`: pages.
- `style.css`, page stylesheets and `mobile.css`: shared and responsive styling.
- `footer.js`: shared footer; keep it before navigation and page scripts.
- `navigation.js`, `pattern-effects.js`: shared navigation and desktop/touch pattern lighting.
- `discovery-call.js`: shared invitation visibility; shows after scrolling down past 60px and hides when scrolling up.
- `savings-calculator.js` / `.css`: interactive illustrative hiring-cost comparison.
- `assets/`: local fonts, images, icons and animation files. Bundled library/font notices are included.

Client documents, local backups, development tools and unused intermediate artwork are excluded from the repository.

## Publishing

GitHub Pages serves the `main` branch from the repository root. `.nojekyll` keeps this a plain static site. All assets and page links use relative paths for project-site hosting.

## Content handover

Discovery and pilot enquiries currently use email links. A booking calendar, approved Privacy/Cookie policies, verified ICO registration number and coordinator introduction videos still need to be supplied or connected.

The homepage background trial is isolated in `hero-background-preview.css`. Removing its stylesheet link restores the previous background; the original scene poster and video remain unchanged.

## Mobile hero asset

`assets/hero-morocco-mobile.webp` is a transparent mobile variation of the original scene, edited to complete the upper arch and foliage. It is selected through `<picture>` at widths up to 760px. The original desktop poster/video are preserved, and the 4K video is not requested on mobile.
