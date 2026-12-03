# Website Sitemap, URL Architecture & Navigation Audit

## 1. Current WordPress Sitemaps (`https://www.saanviproperties.com/sitemap.xml`)
| Sitemap File | Entity Count | Notes |
| :--- | :--- | :--- |
| `wp-sitemap-posts-page-1.xml` | 10 Pages | Includes legacy `/sample-page/`, `/launch/`, and empty `/construction-articles/` |
| `wp-sitemap-posts-avada_portfolio-1.xml` | 21 Portfolio Items | All 6 ongoing + 15 completed residential projects |
| `wp-sitemap-taxonomies-portfolio_category-1.xml` | 2 Categories | `/portfolio_category/ongoing/`, `/portfolio_category/completed/` |
| `wp-sitemap-users-1.xml` | 2 Author Archives | `/author/saanviproperties_uaxxce/`, `/author/sam-mi/` (expose WP usernames!) |

---

## 2. Navigation Hierarchy & Global Footer Map

### Primary Header Navigation
1. **HOME** -> `/`
2. **ABOUT US** -> `/about/`
3. **PROJECTS** -> `/projects/`
   - Sub-item 1: `⇢ Ongoing Projects` -> `/ongoing-projects-by-saanvi-infra-properties-premium-2bhk-and-3bhk-flats-in-hyderabad/`
   - Sub-item 2: `⇢ Completed Projects` -> `/completed-projects-by-saanvi-infra-properties-premium-2bhk-and-3bhk-flats-in-hyderabad/`
4. **ENQUIRE NOW** -> `/enquire-now/`
5. **CONTACT US** -> `tel:+919000111485` *(Note: Phone dial link instead of a contact page; confusing alongside `ENQUIRE NOW`)*
6. **COMPANY PROFILE** -> `https://www.saanviproperties.com/wp-content/uploads/2026/03/SaanviProperties_Company_Profile_2026.pdf` *(Styled as button)*

### Global Footer & Pre-Footer Pattern (Repeated Across Almost Every Page)
- **Pre-Footer Form Band:** `Get A Quote Today` (Avada Form `fusion-form-1268`, 6 visible fields)
- **Footer Column 1:** Company blurb + `Learn More` (`/about/`) + `COMPANY PROFILE` PDF CTA
- **Footer Column 2 ("RECENT PROJECTS" Portfolio Grid):** Filterable (`All` / `Completed` / `Ongoing`) displaying 8 projects per page with `/page/2/` pagination! *(Note: Embedding an entire 8-card portfolio gallery + pagination inside the global footer causes duplicate H4 headings and 15+ repeated DOM images on EVERY single page!)*
- **Footer Column 3 ("CONTACT US TODAY"):** Kokapet address (`Flat No. 601, Saanvi Srinilayam...`), timings (`9:30 AM – 7:00 PM`), phones (`+91 99084 80222 / +91 90001 11485`), email (`info@saanviproperties.com`)
- **Footer Column 4 ("OUR LOCATION"):** Embedded Google Maps iframe (`Power Welfare Society, Narsingi`)
- **Copyright & Social Icons Bar:** Facebook, Instagram, YouTube, WhatsApp (`wa.link/iqpim7`), Mail, Phone + Floating WhatsApp widget (`wa.link/c321dg`).

---

## 3. Complete URL Inventory & Recommended Redesign Mapping (With 301 Redirects)

### Core Pages
| Current URL | Status | Redesign Recommendation | Proposed Clean URL |
| :--- | :--- | :--- | :--- |
| `/` | Active | Complete luxury redesign | `/` |
| `/about/` | Active (broken team section) | Rebuild with real leadership, story & architects | `/about` |
| `/services/` | Active (4/5 tabs lorem ipsum) | Rebuild using 6 service pillars + JD Land Partnership | `/services` |
| `/projects/` | Active | Interactive filterable portfolio hub | `/projects` |
| `/ongoing-projects-by-saanvi-infra-properties-premium-2bhk-and-3bhk-flats-in-hyderabad/` | Active (91-char slug!) | Shorten URL + **301 Redirect** old URL | `/projects/ongoing` |
| `/completed-projects-by-saanvi-infra-properties-premium-2bhk-and-3bhk-flats-in-hyderabad/` | Active (93-char slug!) | Shorten URL + **301 Redirect** old URL | `/projects/completed` |
| `/enquire-now/` | Active | Rebuild as Contact & Site Visit Booking hub | `/contact` (301 from `/enquire-now/`) |
| `/construction-articles/` | Empty (0 posts, Latin text) | Rebuild as Real Estate Insights blog OR redirect | `/insights` or remove |
| `/launch/` | Legacy holding splash | Remove & **301 Redirect** to `/` | `301 -> /` |
| `/sample-page/` | Default WP junk! | **DELETE immediately** (`410` or `301 -> /`) | Remove |

### Project URL Slugs (21 Portfolio Items)
- Many slugs are excessively keyword-stuffed (80–100 chars), and **Saanvi Altrix Homes** contains a spelling mistake (`machirevula` instead of `manchirevula`):
  - `/portfolio-items/saanvi-altrix-homes-exclusive-3bhk-luxury-apartments-in-machirevula-narsingi-hyderabad/` -> Recommend `/projects/saanvi-altrix-homes` with **permanent 301 redirects** from every existing `/portfolio-items/...` URL so zero search/backlink equity is lost!
- **Author Sitemaps:** Disable `/author/saanviproperties_uaxxce/` and `/author/sam-mi/` in the redesign (security & crawl-budget hygiene).
