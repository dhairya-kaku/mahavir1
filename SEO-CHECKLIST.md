# Mahavir Khakhra Gruh Udhyog — Advanced SEO & Favicon Checklist (Dec 2026)

## 1. Why Your Logo/Favicon Isn't Showing Yet in Google Search
1. **Google still has your old site indexed** (`Gujarati goodness, made to share`). Upload this ZIP to your Vercel project root while keeping your existing `logo.png` and any `google*.html` verification file intact.
2. **Verify `logo.png` itself** (run `python generate-favicons.py` next to `logo.png`):
   - Format must be a real **PNG** (not a JPEG/WebP renamed to `.png`), **BMP, GIF, ICO, JPEG, PPM, or TIFF** (SVG is not supported by Google Search favicons).
   - Dimensions must be **square (1:1)**, at least `8x8px`, recommended **larger than `48x48px`**.
   - Check that `https://mahavirkhakhra.vercel.app/logo.png` opens cleanly in an incognito window (HTTP 200) and isn't blocked (`robots.txt` now explicitly allows `Googlebot` and `Googlebot-Image`).
3. **Do not rename the favicon URL frequently** — keep `https://mahavirkhakhra.vercel.app/logo.png` stable.
4. *(Optional)* Run `python generate-favicons.py` to produce crisp `favicon.ico`, `favicon-48x48.png`, `favicon-96x96.png`, `apple-touch-icon.png` (180×180), `icon-192.png`, and `icon-512.png`, upload them, and replace the `<link rel="icon">` block using the printed snippet.

## 2. Force Google to Recrawl Your New Pages & Favicon
1. Open **Google Search Console** (`googlee483a0c4afc5aba0` verification tag is preserved on `index.html`).
2. Submit **`sitemap.xml`** under **Sitemaps**.
3. Run **URL Inspection → Test Live URL → Request Indexing** once for each of:
   - `https://mahavirkhakhra.vercel.app/` (critical for both favicon and site name updates!)
   - `https://mahavirkhakhra.vercel.app/about`
   - `https://mahavirkhakhra.vercel.app/menu`
   - `https://mahavirkhakhra.vercel.app/process`
   - `https://mahavirkhakhra.vercel.app/contact`
4. Allow **several days to a few weeks** for Google to update both the site name (`Mahavir Khakhra Gruh Udhyog`) and favicon in search results.

## 3. Advanced Local SEO & Structured Data Fine-Tuning
- **Exact map pin coordinates:** Right-click your exact shop pin in Google Maps, copy the **5+ decimal place** latitude and longitude, and replace `22.4707` / `70.0577` inside the `GeoCoordinates` JSON-LD block across the HTML files and `hasMap` link on `contact.html`.
- **Validate live markup:** Run `/` and `/menu` in both **Google Rich Results Test** (`LocalBusiness` & `BreadcrumbList`) and **Schema Markup Validator** (`validator.schema.org` for `WebSite` site name, `Menu`, `Person`, and `ItemList`).
- **Google Business Profile** (`business.google.com`): This is typically the strongest ranking factor for local Jamnagar searches. Keep NAP identical (`Mahavir Khakhra Gruh Udhyog`, exact address, `+91 94281 25019`, Mon–Sat 9 AM–8 PM), upload real photos, list your 6 flavors with INR prices, and request honest customer reviews.
- **Bing Webmaster Tools:** Verify your site on Bing, optionally uncomment the `msvalidate.01` tag in `index.html`, submit `sitemap.xml`, and claim **Bing Places** / **Apple Maps** if eligible.
- **Real Flavor Photos & Social Banner:** Compress photos under `150 KB` into `/images/`, uncomment their 6 `<image:image>` entries in `sitemap.xml`, and optionally create a `1200×630` `og-image.jpg` for landscape WhatsApp/Facebook/LinkedIn/X previews.
- **Note on FAQ & `llms.txt`:** Google deprecated FAQ rich result dropdowns in May 2026 (removed docs in June 2026) and ignores `llms.txt`, though keeping visible FAQs + valid `FAQPage` schema remains accurate for readers and other AI assistants.
