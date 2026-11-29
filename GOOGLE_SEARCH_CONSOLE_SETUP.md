# Google Search Console Setup & Indexing Guide

## 1. Production Endpoints & Canonical Identity

- **Website**: `https://www.techieguys.in/`
- **Sitemap**: `https://www.techieguys.in/sitemap.xml`
- **Robots.txt**: `https://www.techieguys.in/robots.txt`
- **Preferred Canonical Domain**: `https://www.techieguys.in` (HTTPS, `www`; configurable via `NEXT_PUBLIC_SITE_URL`)

> **Important Note**: Submitting a sitemap or requesting indexing in Google Search Console notifies Google of canonical URLs for crawling, but it does **not** guarantee immediate indexing or search rankings.

---

## 2. Important Indexable Pages vs Non-Indexed Routes

### Indexable Canonical Pages (Included in `sitemap.xml`)
1. `https://www.techieguys.in/` — Homepage (Web Development, E-Commerce, Web Apps & Multilingual AI Voice Solutions)
2. `https://www.techieguys.in/services` — Services Catalog Hub
3. `https://www.techieguys.in/services/business-websites` — Custom Business Website Development
4. `https://www.techieguys.in/services/e-commerce` — Custom E-Commerce Store Development
5. `https://www.techieguys.in/services/web-applications` — Custom Web Application & SaaS Engineering
6. `https://www.techieguys.in/services/landing-pages` — High-Converting Landing Page Design
7. `https://www.techieguys.in/services/booking-systems` — Online Booking & Appointment Systems
8. `https://www.techieguys.in/services/ai-solutions` — AI-Powered Web Solutions & Multilingual Voice Agents

### Intentionally Excluded / Blocked Paths
- `/admin` and `/admin/*` — Disallowed in `robots.txt`, tagged `noindex, nofollow, nocache` in `app/admin/page.tsx`, and served with `X-Robots-Tag: noindex, nofollow, noarchive` HTTP headers.
- `/api/*` — Disallowed in `robots.txt` and served with `X-Robots-Tag: noindex, nofollow`.

---

## 3. Step-by-Step Google Search Console Setup

1. **Open Google Search Console**  
   Sign in at [https://search.google.com/search-console](https://search.google.com/search-console) using an organization Google account.

2. **Add the Property**  
   - **Recommended property type**: **Domain property** (`techieguys.in`), because it consolidates `https://`, `http://`, `www.techieguys.in`, and apex `techieguys.in` URLs under one property.  
   - **Alternative**: **URL-prefix property** (`https://www.techieguys.in/`) if DNS record access is unavailable (can be verified via HTML tag or DNS).

3. **Verify Domain Ownership**  
   - For a **Domain property**, copy the `google-site-verification=...` TXT record provided by Google and add it to your DNS provider (`@` / root domain TXT record). Wait for DNS propagation and click **Verify**.  
   - If using a **URL-prefix property**, verify via DNS TXT, Google Analytics, or Next.js `metadata.verification.google` in `app/layout.tsx` once Google issues your verification token.

4. **Verify Canonical Host Redirect (`techieguys.in` → `www.techieguys.in`)**  
   In your DNS / hosting dashboard (e.g., Vercel Domains), ensure apex `https://techieguys.in/*` permanently redirects (`301`/`308`) to `https://www.techieguys.in/*` so all live responses match the canonical `www` domain.

5. **Verify Live Crawl Endpoints Before Submitting**  
   Confirm that your deployed production domain returns HTTP 200 for:
   - `https://www.techieguys.in/robots.txt`
   - `https://www.techieguys.in/sitemap.xml`
   - `https://www.techieguys.in/opengraph-image`

6. **Open Sitemaps**  
   In the left sidebar under **Indexing**, select **Sitemaps**.

7. **Enter the Sitemap Path**  
   In **Add a new sitemap**, enter:
   `https://www.techieguys.in/sitemap.xml` (or `sitemap.xml` under the `https://www.techieguys.in/` URL-prefix property).

8. **Submit the Sitemap**  
   Click **Submit**. Confirm the status changes to **Success** and verify the discovered URL count matches the 8 indexable canonical URLs.

9. **Use URL Inspection for Priority URLs**  
   Paste `https://www.techieguys.in/` and `https://www.techieguys.in/services` into the top **Inspect any URL** bar. Run **Test Live URL** to verify:
   - Page is available to Google (`200 OK`)
   - User-declared canonical (`https://www.techieguys.in/...`) matches Google-selected canonical
   - Mobile usability passes without viewport or horizontal overflow errors
   - Rich results / JSON-LD structured data (`Organization`, `WebSite`, `FAQPage`, `Service`, `BreadcrumbList`) parse cleanly

10. **Request Indexing When Appropriate**  
    After major launches or content updates on `/` or `/services/*`, click **Request Indexing** in URL Inspection. Avoid repeatedly requesting indexing on unchanged URLs.

11. **Monitor Indexing Status**  
    Regularly review **Indexing → Pages** to confirm the 8 public URLs remain indexed and `/admin`, `/api/*`, or apex `techieguys.in` URLs do not create duplicate indexing issues.

12. **Monitor Core Web Vitals**  
    Check **Experience → Core Web Vitals** (Mobile & Desktop) for real-user **LCP**, **INP**, and **CLS** telemetry once Chrome UX Report (CrUX) traffic thresholds are met—paying close attention to the 3D Spline scene on the homepage hero.

13. **Monitor Enhancement & Schema Reports**  
    Review **Enhancements** (`FAQ`, `Breadcrumbs`) and run Google's **Rich Results Test** (`https://search.google.com/test/rich-results`) on `https://www.techieguys.in/` and `https://www.techieguys.in/services/ai-solutions` after deployment to ensure zero JSON-LD warnings or errors.

14. **Monitor Crawl & Indexing Issues**  
    Review **Settings → Crawl stats** and email alerts for `5xx` server errors, redirect chains, `404` spikes, or accidental `noindex` directives.

---

## 4. Recommended Post-Deployment Configurations (External)

The following items require external account access outside the codebase and were **not** executed automatically:
- DNS TXT verification inside your domain registrar / DNS host (`techieguys.in`)
- Hosting-level `301`/`308` redirect configuration from apex `techieguys.in` to `https://www.techieguys.in`
- Google Search Console property ownership verification and sitemap submission
- Google Analytics 4 (`GA4`) / Google Tag Manager measurement property creation (if desired)
- External business profile / directory verification if a verified physical office address is published later
