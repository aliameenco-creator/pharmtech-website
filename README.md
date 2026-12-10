# Pharmtech — brand system edition

Static HTML preview of the Pharmtech peptide store, rebuilt on the Pharmtech Brand Guidelines
(Outfit headlines, Inter text, Primary Violet / Ink / White with Soft Violet and Lilac,
Signature / Soft / Deep gradients, dissolve pattern, outline icons, slogan "Powering life, across the globe.").

Same pages and content as the first preview (`redesign/peptides`), kept as a separate project.
Open `index.html` in a browser. `assets/brand.css` holds the brand layer and loads after `site.css` and `v3.css`.
Not for indexing yet: every page is `noindex` and `robots.txt` blocks crawlers.

## Addresses
Links are written without `.html` (`/shop`, `/lab-testing`, `/product?p=…`). On Hostinger the `.htaccess`
file maps them to the `.html` files and 301-redirects any old `.html` address (and `/purity`) to the clean one,
so `.htaccess` must be uploaded with the site. Opened straight from disk, links add `.html` back when clicked.
