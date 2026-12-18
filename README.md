# Springs Talent website

Responsive static website for Springs Talent and Operations Ltd, with Home, About and three sector pages.

## Preview

Open `index.html` directly, or serve the folder with a local static server. There is no build step or package installation.

## Structure

- `index.html`, `about.html`, `property.html`, `ecommerce.html`, `logistics.html`: pages.
- `style.css`, page stylesheets and `mobile.css`: shared and responsive styling.
- `footer.js`: shared footer; keep it before navigation and page scripts.
- `navigation.js`, `pattern-effects.js`: shared navigation and desktop/touch pattern lighting.
- `savings-calculator.js` / `.css`: interactive illustrative hiring-cost comparison.
- `assets/`: local fonts, images, icons and animation files. Bundled library/font notices are included.

Client documents, local backups, development tools and unused intermediate artwork are excluded from the repository.

## Publishing

GitHub Pages serves the `main` branch from the repository root. `.nojekyll` keeps this a plain static site. All assets and page links use relative paths for project-site hosting.

## Content handover

Discovery and pilot enquiries currently use email links. A booking calendar, approved Privacy/Cookie policies, verified ICO registration number and coordinator introduction videos still need to be supplied or connected.

The homepage background trial is isolated in `hero-background-preview.css`. Removing its stylesheet link restores the previous background; the original scene poster and video remain unchanged.
