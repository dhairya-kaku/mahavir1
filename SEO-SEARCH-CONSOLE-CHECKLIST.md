# Mahavir Khakhra Gruh Udhyog — SEO, AEO, GEO & Search Console Setup Guide

`index.html` and `googlee483a0c4afc5aba0.html` were **NOT modified**. Jamnagar location metadata is already present inside `index.html`.

## Files Included in This Pack (Upload to Your Vercel Project Root)

| File | Purpose | Action |
| --- | --- | --- |
| `googlee483a0c4afc5aba0.html` | Google Search Console HTML file verification | Exact untouched copy of your original file — keep in site root |
| `robots.txt` | Updated crawler rules welcoming search engines + AI answer crawlers (OAI-SearchBot, GPTBot, PerplexityBot, ClaudeBot, Google-Extended, Applebot-Extended) | Replace old `robots.txt` |
| `sitemap.xml` | Fixed XML sitemap (removed non-existent `/khakhra.html`, added `en-IN` hreflang and Google Image Sitemap for `logo.png`) | Replace old `sitemap.xml` |
| `vercel.json` | CDN HTTP headers (`X-Robots-Tag`, canonical + `llms.txt` `Link` header, MIME types, security headers, cache rules) and `cleanUrls: false` to protect `googlee483a0c4afc5aba0.html` | Add to project root |
| `llms.txt` | Concise AI/GEO/AEO summary following the `llmstxt.org` Markdown format | Add to project root |
| `llms-full.txt` | Extended fact sheet, complete pricing table, 6-step process, and AEO Q&A bank | Add to project root |
| `site.webmanifest` | Upgraded PWA manifest with `id`, `lang`, `description`, and separate `any` / `maskable` icons | Replace old `site.webmanifest` |
| `icon-192.png` & `icon-512.png` | Properly resized PNG icons generated from your `logo.png` (1254x1254) | Add to project root |
| `browserconfig.xml` | Windows / Bing tile configuration | Add to project root |
| `humans.txt` | Brand, developer, and Jamnagar origin credits | Add to project root |
| `.well-known/security.txt` | RFC 9116 security contact file (uses public phone/URL, no personal email exposed) | Keep inside `.well-known/` folder |
| `schema-extended.json` | Reference copy of corrected JSON-LD `@graph` with INR menu prices and fixed BreadcrumbList numbering | Optional reference (does NOT edit `index.html`) |

## Step-by-Step Search Console & Local GEO Launch

1. **Deploy to Vercel** (keep your untouched `index.html` and original `logo.png` in the project root alongside these files).
2. **Verify Live URLs After Deployment:**
   - `https://mahavirkhakhra.vercel.app/googlee483a0c4afc5aba0.html` (must return `200 OK` with exact string `google-site-verification: googlee483a0c4afc5aba0.html`)
   - `https://mahavirkhakhra.vercel.app/robots.txt`
   - `https://mahavirkhakhra.vercel.app/sitemap.xml`
   - `https://mahavirkhakhra.vercel.app/llms.txt`
   - `https://mahavirkhakhra.vercel.app/llms-full.txt`
3. **Google Search Console:**
   - Confirm ownership using the **HTML file** method (`googlee483a0c4afc5aba0.html`).
   - Go to **Sitemaps** and submit `sitemap.xml` (`https://mahavirkhakhra.vercel.app/sitemap.xml`).
   - Go to **URL Inspection**, enter `https://mahavirkhakhra.vercel.app/`, and click **Request Indexing**.
4. **Bing Webmaster Tools (powers Bing + Copilot / ChatGPT search visibility):**
   - Sign in to Bing Webmaster Tools and use **Import from Google Search Console** so you don't need an extra verification file.
   - Verify `sitemap.xml` is listed and indexed.
5. **Google Business Profile (Biggest Local Jamnagar SEO & GEO Lever):**
   - Create/verify a Google Business Profile for **Mahavir Khakhra Gruh Udhyog** with the exact same name, address (`1st Floor, Bhuva Ni Deli, Near Ratan Bai Masjid, Behind the Kamal Jeweller Showroom, Jamnagar, Gujarat 361001`), phone numbers, hours, and website URL (`https://mahavirkhakhra.vercel.app/`).
   - Keeping Name, Address, and Phone (NAP) identical across the website and Google Business Profile is essential for local map pack and AI local recommendations.

## Audit Findings Inside Untouched `index.html` (For Future Optional Fixes)

Since you asked not to change `index.html`, none of these were edited:

1. **Jamnagar location is already present** in `<title>`, meta description, `geo.region` (`IN-GJ`), `geo.placename`, `geo.position` (`22.4707;70.0577`), `ICBM`, Open Graph, Twitter Card, JSON-LD `PostalAddress` & `GeoCoordinates`, header, hero, About, Menu, Contact, and footer.
2. **Exact Pin Coordinates:** `22.4707, 70.0577` is the general center of Jamnagar. If you want exact building-level pinning later, copy the exact coordinates of Bhuva Ni Deli / Near Ratan Bai Masjid from Google Maps.
3. **3 Stray `</div>` Tags:** Lines 612–614 contain three extra closing `</div>` tags right after the 6-card flavor grid closes.
4. **BreadcrumbList Skips Position 5:** Line 242 has `"position": 4`, then line 244 jumps to `"position": 6`. (Fixed in `schema-extended.json`.)
5. **Menu Schema Missing Prices:** The inline `Menu` JSON-LD lists the 6 flavor names without INR prices/pack sizes. (Full `Offer` prices included in `schema-extended.json`.)
6. **Meta Verification Tag Token:** Line 19 sets `content="googlee483a0c4afc5aba0"`, which looks like the HTML filename without `.html`. Google Search Console usually assigns a different token for the `<meta>` tag method; the HTML file method (`googlee483a0c4afc5aba0.html`) works independently.
7. **Single-Page Hash Routing (`#menu`, `#about`, etc.):** All 5 sections live in one `index.html` with 5 separate `<h1>` tags. Creating real static pages later (e.g., `/menu.html`, `/about.html`, `/contact.html`) allows each page to rank individually in search.
8. **Email Privacy Tip:** The contact section exposes a personal Gmail (`dhairya23012009@gmail.com`). This personal email was intentionally kept out of the new public files (`llms.txt`, `llms-full.txt`, `humans.txt`, `.well-known/security.txt`). Consider switching to a dedicated business email for better privacy and trust.
9. **Unused JS References:** `escapeHTML` and `formFeedback` are declared in `index.html` script without being used.
