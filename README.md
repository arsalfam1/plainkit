# PlainKit

A fast, static multi-tool website built with plain HTML, CSS, and JavaScript. Everything runs directly in the visitor's browser, so hosting is free and no backend server is needed.

## Tools included
- **Invoice Generator** (`tools/invoice-generator.html`) — Live preview, multi-currency, localStorage drafts, clean Print / Save as PDF.
- **Freelance Rate Calculator** (`tools/freelance-rate-calculator.html`) — Hourly, daily, and weekly rate floor after taxes, expenses, holidays, and billable share.
- **Compound Interest Calculator** (`tools/compound-interest-calculator.html`) — Monthly contributions, optional inflation adjustment, SVG growth chart, yearly table, CSV export.
- **Loan & Mortgage Calculator** (`tools/loan-calculator.html`) — Monthly payment, extra-payment savings, full amortization table, CSV export.
- **Word Counter & Readability** (`tools/word-counter.html`) — Word/char counts, reading & speaking time, Flesch Reading Ease, top repeated words, quick cleanup buttons.
- **Image Compressor & Resizer** (`tools/image-compressor.html`) — Client-side JPG/PNG/WebP resizing and compression with HTML5 Canvas. Nothing gets uploaded.

Plus trust pages needed for SEO and ad approvals:
- `about.html`
- `contact.html`
- `privacy.html`
- `terms.html`
- `sitemap.xml` and `robots.txt`

## Before you go live
1. **Swap the placeholder domain:** Find and replace `https://plainkit.tools` with your real domain across all HTML files, `sitemap.xml`, and `robots.txt`.
2. **Swap the contact email:** Replace `hello@plainkit.tools` in `contact.html` with your own email address (or point the form to a free form endpoint like Formspree / Web3Forms).
3. **Host it for free:** Upload this folder directly to **Cloudflare Pages**, **Netlify**, **Vercel**, or push to a GitHub repo with **GitHub Pages** enabled. No build command is required—the root folder is the site.
4. **Get indexed:** Verify your domain in **Google Search Console** and submit `https://yourdomain.com/sitemap.xml`.
5. **Monetize later:** Keep building useful tools and get real organic traffic first. Once you're ready to apply for Google AdSense, look for the `<!-- Optional ad placement -->` comments in the HTML files (and add your `ads.txt` file at the root).
