# PlainKit

A fast, static multi-tool website built with plain HTML, CSS, and JavaScript. Everything runs directly in the visitor's browser, so hosting is free on GitHub Pages with no backend server required.

Live site: https://arsalfam1.github.io/plainkit/

## Tools included (12)
- **Invoice Generator** (`tools/invoice-generator.html`) — Live preview, multi-currency, localStorage drafts, clean Print / Save as PDF.
- **Freelance Rate Calculator** (`tools/freelance-rate-calculator.html`) — Hourly, daily, and weekly rate floor after taxes, expenses, holidays, and billable share.
- **Profit Margin & Markup Calculator** (`tools/profit-margin-calculator.html`) — Gross profit, margin %, markup %, and pricing ladder table.
- **Compound Interest Calculator** (`tools/compound-interest-calculator.html`) — Monthly contributions, optional inflation adjustment, SVG growth chart, yearly table, CSV export.
- **Loan & Mortgage Calculator** (`tools/loan-calculator.html`) — Monthly payment, extra-payment savings, full amortization table, CSV export.
- **Percentage & Discount Calculator** (`tools/percentage-calculator.html`) — Four quick percentage, change, and sale discount calculators.
- **Age & Date Difference Calculator** (`tools/age-calculator.html`) — Exact age with leap years plus days/weekdays between two dates.
- **QR Code Generator** (`tools/qr-code-generator.html`) — Static QR codes for links, Wi-Fi, email, and phone (PNG & SVG), powered by self-hosted `assets/qrcode.js` (MIT).
- **Password Generator** (`tools/password-generator.html`) — Random characters and memorable word passphrases using `crypto.getRandomValues()`.
- **Word Counter & Readability** (`tools/word-counter.html`) — Word/char counts, reading & speaking time, Flesch Reading Ease, repeated words, quick cleanup buttons.
- **Case Converter** (`tools/case-converter.html`) — Sentence case, Title Case, UPPER, lower, `camelCase`, `snake_case`, `kebab-case`, and URL slugs.
- **Image Compressor & Resizer** (`tools/image-compressor.html`) — Client-side JPG/PNG/WebP resizing and compression with HTML5 Canvas.

Trust & SEO pages:
- `about.html`, `contact.html`, `privacy.html`, `terms.html`
- `sitemap.xml` (17 URLs) and `robots.txt`

## Next steps before applying for AdSense
1. Replace `hello@plainkit.tools` in `contact.html` with your real email address.
2. Add a custom domain (e.g., `.com` or `.tools`) to GitHub Pages via a `CNAME` file, and update canonical URLs, `sitemap.xml`, and `robots.txt`.
3. Once approved for AdSense, add `ads.txt` at the root and paste your ad snippet where the `<!-- Optional ad placement -->` comments sit.
