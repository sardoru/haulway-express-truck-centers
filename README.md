# Haulway Express Truck Centers

Static, multi-page heavy-duty commercial truck and trailer repair website built for the **I-40 and I-55 Mid-South / Memphis freight corridor** — engineered as a fast, accessible, SEO- and GEO-optimized (Generative Engine Optimization) replacement architecture modeled on the service catalog of `express80.com`, with original copy, custom photography, multilingual driver support, and zero framework runtime overhead.

### Live Deployments
- **Standalone Site (Vercel):** https://haulway-express-truck-centers.vercel.app
- **Portfolio Route (`sardoru.com`):** https://sardoru.com/haulway/express
- **GitHub Repository:** https://github.com/sardoru/haulway-express-truck-centers

> **Demo Placeholder Notice:** Street addresses (`4200 Interstate Blvd, West Memphis, AR 72301` and `6150 Airways Logistics Pkwy, Memphis, TN 38116`), phone lines (`(901) 555-0140` / `(901) 555-0155`), emails (`@haulwayexpress.example`), bay/stall counts, and `$22/$115/$340` parking rates are clearly labeled placeholders ready to swap with live production details prior to launch.

---

## Screenshots

### Desktop Hero & Live Hub Selector (`1440×900`)
![Haulway Express Truck Centers desktop hero](docs/screenshots/home-hero-desktop.png)

### Services Catalog — 5×3 System-Coded Ledger (`1440×900`)
![Haulway Express 15-service catalog ledger](docs/screenshots/services-catalog-desktop.png)

### Mobile First Viewport (`390×844`)
<img src="docs/screenshots/home-hero-mobile.png" alt="Haulway Express mobile hero at 390px" width="320" />

### Full Desktop Page Overview
![Haulway Express full desktop landing page](docs/screenshots/home-full-desktop.jpg)

---

## Key Features

- **Dual Mid-South Hub Switcher (`HUB A` / `HUB B`):** Instant toggle between **I-40 / Memphis West (West Memphis, AR)** and **I-55 / Memphis South (Memphis, TN)** that dynamically updates dispatch phone links, street address, header call button, and default booking form hub (persisted via `localStorage`).
- **Multilingual Driver Quick-Switch (`EN / ES / RU / UZ`):** Live client-side translation covering navigation, hero copy, CTAs, service filters, search placeholders, and dispatch banner (desktop top bar + mobile drawer).
- **15-Service Filterable & Searchable Ledger:** All Class 8 heavy-duty repair and preventive maintenance capabilities indexed by technical system code (`SYS-AC` through `SYS-TRN`) with subsystem filtering (`Engine & Exhaust`, `Drivetrain & Axles`, `Brakes & Chassis`, `HVAC & Tires`, `Lube & PM`) and instant keyword search.
- **Validated Bay Booking & Parking Hold Forms:** Client-side validation for name, phone, email, hub, issue description, and SMS consent with inline errors, loading feedback, and generated `HW-######` demo ticket confirmations ready to connect to any CRM or webhook.
- **Zero Build Step & Self-Hosted Assets:** Self-hosted `Barlow Condensed`, `Barlow`, and `JetBrains Mono` WOFF2 fonts, 4 bespoke WebP photographs (with documented provenance in `assets/images/provenance.json`), and 20 official inlined Phosphor SVG icons. All links are relative so every page works over HTTP or `file://`.
- **Responsive & Accessible:** WCAG AA contrast (`>= 4.5:1`), `0px` sharp industrial design tokens, single-line `68px` desktop header, accessible mobile drawer (`Escape` close, focus management), keyboard focus rings, skip link, semantic landmarks, and full `prefers-reduced-motion` support.

---

## SEO & GEO (Generative Engine Optimization) Comparison vs. `express80.com`

| Area | Baseline (`express80.com`) | Haulway Express Truck Centers |
| --- | --- | --- |
| `<title>` & Meta | Generic `"Express 80"`; missing `meta description`, OG, and Twitter tags | Unique keyword + corridor `<title>`, `description`, `canonical`, Open Graph & Twitter Card tags on all 9 pages |
| Schema.org JSON-LD | `0` structured data blocks | Complete `@graph` across all pages: `Organization`, `WebSite`, 2× `AutoRepair` (`PostalAddress`, `GeoCoordinates`, 24/7 `OpeningHoursSpecification`, `areaServed`, `knowsLanguage`), `ItemList` of 15 `Service` records, `FAQPage`, and `BreadcrumbList` |
| AI Answer Engine Index (GEO) | `/llms.txt` returned `404`; no FAQ or citable summary blocks | Full [`/llms.txt`](llms.txt), [`/robots.txt`](robots.txt) welcoming Googlebot, Bingbot, OAI-SearchBot, GPTBot, PerplexityBot, ClaudeBot, and Google-Extended, plus [`/sitemap.xml`](sitemap.xml) |
| Copy & Technical Hygiene | `11/20` homepage images missing `alt`; Cyrillic `"а"` typo; Russian Maps embed; 404 `/privacy-policy/` and `/terms-and-conditions/` | `0` missing `alt`, `0` broken links, `0` em-dashes, `0` localization bugs, real Privacy/SMS and Terms pages |

---

## Site Structure

```text
haulway-express-truck-centers/
├── index.html                  # Flagship landing page (hub toggle, 15 services, parking, FAQ)
├── services/index.html         # Full 15-service catalog + symptom triage matrix
├── locations/index.html        # I-40 West Memphis AR & I-55 Memphis TN hubs + corridor cities table
├── parking/index.html          # Secure overnight parking yard specs, rates, and hold form
├── about/index.html            # Shop standards, approval workflow, supported makes/engines
├── faq/index.html              # 10 direct-answer FAQs with FAQPage JSON-LD
├── contact/index.html          # 24/7 dispatch phone lines + in-shop bay booking form
├── privacy-policy/index.html   # Privacy & SMS dispatch consent notice (template)
├── terms/index.html            # Terms of service & demo disclaimer (template)
├── llms.txt                    # AI search / GEO structured brand manifest
├── robots.txt                  # Search & AI retrieval crawler rules
├── sitemap.xml                 # Canonical XML sitemap (9 pages)
├── vercel.json                 # Static caching & security headers
├── PRODUCT.md                  # Product truth & placeholder boundaries
├── DESIGN.md                   # Design tokens & visual system documentation
├── assets/
│   ├── styles.css              # Complete design system & responsive layouts
│   ├── app.js                  # EN/ES/RU/UZ i18n, hub toggle, filters, forms, drawer
│   ├── fonts/                  # Self-hosted Barlow Condensed, Barlow, JetBrains Mono (WOFF2)
│   ├── icons/                  # Official Phosphor regular SVGs
│   └── images/                 # Optimized WebP photography + provenance.json
└── docs/screenshots/           # Desktop & mobile verification screenshots
```

---

## Local Preview & Deployment

### Preview Locally
No dependencies or build step required:

```bash
python3 -m http.server 8000
# Open http://localhost:8000
```

### Deploy to Vercel
```bash
vercel --prod
```

### Pre-Launch Checklist
1. Replace demo street addresses, GPS coordinates, emails, `(901) 555-01xx` phone numbers, bay/stall counts, and sample `$22/$115/$340` parking rates across HTML, `assets/app.js`, JSON-LD, `llms.txt`, and `sitemap.xml`.
2. Update `https://haulwayexpress.example` canonical URLs to your production domain.
3. Wire `form[data-demo-form]` inside `assets/app.js` to your live dispatch CRM, email API, or webhook endpoint.
4. Review `privacy-policy/index.html` and `terms/index.html` with counsel for live SMS opt-in compliance.
5. Verify imagery rights / replace illustrative facility renders in `assets/images/` with real hub photography when ready.

---

## Verification Summary
- **`impeccable first-viewport`:** Passed all checks at both `1440×900` desktop and `390×844` mobile (headline, primary CTA, sample labels, overflow, and vertical rhythm).
- **Automated Hygiene:** `0` broken internal links, `0` missing image `alt` attributes, `0` JSON-LD parse errors across all 9 pages.
- **`impeccable detect --json`:** `0` issues across all 9 HTML files (`styles.css` lines 896 & 1191 emit 2 static-parser warnings on `border-top: 4px solid` despite explicit `border-radius: 0`).
