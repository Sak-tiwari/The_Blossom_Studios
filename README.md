# The Blossom Studios

Website for The Blossom Studios, a beauty salon in Nehru Nagar, Ghaziabad. Built by Technolites.

Live demo: https://sak-tiwari.github.io/The_Blossom_Studios/

Single-page site: services, 7 combo packages with WhatsApp booking, live open/closed status, Google Maps location. HTML + Tailwind CSS.

## SEO / build notes
- Styles: Tailwind is compiled, not loaded from the CDN. After changing classes in any HTML file run:
  `npx tailwindcss@3 -i assets/css/input.css -o assets/css/styles.css --minify`
- Pages: `/` (home), `/bridal-makeup-ghaziabad/`, `/party-makeup-ghaziabad/`, `/keratin-treatment-ghaziabad/`, `/hair-spa-ghaziabad/`, `/hair-colour-highlights-ghaziabad/`, `/haircut-ghaziabad/`, `/facial-ghaziabad/`, `/waxing-threading-ghaziabad/`, `/manicure-pedicure-ghaziabad/`, `/salon-packages-ghaziabad/`, `/faq/`
- Images live in `/images` (WebP). `robots.txt` and `sitemap.xml` are at the root; add any new page to `sitemap.xml`.
