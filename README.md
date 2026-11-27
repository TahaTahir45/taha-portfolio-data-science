# Taha Tahir — Portfolio

A futuristic portfolio for a Data Scientist & AI Automation Engineer. It is a static site (HTML, CSS and vanilla JS) with no build step and no dependencies.

## Structure

```
taha-portfolio/
├── index.html        # all content lives here
├── 404.html
├── css/styles.css
├── js/main.js        # nav, typing, filters, tilt, cursor glow, neural-network canvas
├── assets/            # favicon, photos (WebP + JPEG fallback), og-image.jpg (social preview)
├── robots.txt
├── sitemap.xml
├── site.webmanifest
└── vercel.json       # security headers + caching
```

## Before you deploy

Search the project for `TODO`. These items remain:

1. **Experience**: the start date for Metro Petroleum.
2. **Experience bullets**: these are a draft, so make sure they match your actual responsibilities.
3. **Your domain (SEO)**: once the site is live, replace `YOUR-DOMAIN` and uncomment the lines in
   `index.html` (canonical URL + social preview image), `robots.txt` and `sitemap.xml`.
   Then submit `https://YOUR-DOMAIN/sitemap.xml` in Google Search Console.

## SEO

- Keyword-focused `<title>`, meta description and a single `<h1>` ("Data Scientist & AI Automation Engineer").
- JSON-LD structured data (`Person` + `ProfessionalService`) in the `<head>`. It is a data block, not a script, so the strict CSP still applies.
- Open Graph / Twitter tags with a 1200×630 preview image (`assets/og-image.jpg`).
- Hero image is preloaded for a fast Largest Contentful Paint; below-the-fold images are lazy-loaded.
- `sitemap.xml`, `robots.txt` and `site.webmanifest`.

## WhatsApp

All WhatsApp buttons link to `https://wa.me/923308450888` with a pre-filled greeting.
To change the number, search for `923308450888` and `8450888`.

## Preview locally

```bash
cd taha-portfolio
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy to Vercel

**Option A: Vercel CLI**
```bash
npm i -g vercel
cd taha-portfolio
vercel          # preview deployment
vercel --prod   # production
```

**Option B: GitHub**
Push this folder to a GitHub repo, then go to vercel.com → *Add New Project* → import the repo.
Framework preset: **Other**. Leave the build command empty and set the output directory to `./`.

## Security

`vercel.json` sends these headers on every response:

| Header | Purpose |
|---|---|
| `Content-Security-Policy` | Only same-origin scripts are allowed (no inline JS or `eval`). Styles may come only from this site and Google Fonts. No framing, no plugins, no form posts. |
| `Strict-Transport-Security` | Forces HTTPS for 2 years. |
| `X-Frame-Options: DENY` / `frame-ancestors 'none'` | Prevents clickjacking. |
| `X-Content-Type-Options: nosniff` | Prevents MIME sniffing. |
| `Referrer-Policy` | Limits referrer leakage. |
| `Permissions-Policy` | Disables camera, microphone, geolocation, payment, USB and Topics. |
| `Cross-Origin-Opener-Policy` / `-Resource-Policy` | Isolates the browsing context. |

Other safeguards:
- All external links use `rel="noopener noreferrer"`.
- The JS never uses `innerHTML` or `eval`, and the HTML has no inline `<script>` or `style=""`.
- There is no backend, form or third-party tracking, so there is no attack surface for injected data.

After deploying, you can verify the headers at <https://securityheaders.com>.

> If you later add inline scripts, analytics or embeds, update the CSP in `vercel.json` to allow them.
