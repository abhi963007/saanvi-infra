# Technical, SEO, Content & UX Audit + Redesign Blueprint

## 1. Current Tech Stack & Performance Baseline
- **Platform:** WordPress `7.1.5` + **Avada Theme / Fusion Builder** (`ver=3.7.1`)
- **Compiled CSS Bloat:** Each page loads a ~`837 KB – 842 KB` minified Fusion stylesheet (`wp-content/uploads/fusion-styles/*.min.css`), plus jQuery/Avada JS scripts and `woff2` Raleway fonts.
- **Render & DOM Bloat:** Every page injects the 8-project "Recent Projects" portfolio grid (plus `/page/2/` pagination) inside the global footer, creating duplicate `<h4>` rollover headings, redundant images, and unnecessary DOM weight on project and contact pages.

---

## 2. Critical Bugs, Content Debt & Security Findings (Observed Directly)

### A. Placeholder Text, Broken Links & Dummy Demo Assets (High Severity)
1. **Homepage (`/`):** `Latest News` section displays **`Lorem ipsum dolor sit amet...`** and links to `/construction-articles/`.
2. **About Us (`/about/`):** `Meet Our Team` displays **3 fake Avada demo profiles** (`George Johnson`, `Elizabeth Berkley`, `Simon Taylor` — `avada-team1..3.jpg`) with **`Lorem ipsum dolor sit amet...`** and dead `#` social links.
3. **Services (`/services/`):** Only Tab 1 (`Services Overview`) is real (with typos `consturcted and deliivered`). Tabs 2–5 (`Standalone Apartments`, `Gated Communities`, `Highrise Apartments`, `Land Development`) contain **`Tomorrow's Homes Today` / `Complete Renovation Services` / `Building Commercial Success` / `A Tradesman For Any Size Job`**, Latin filler (`At vero eos et accusamus...`), and **9 Avada stock images**.
4. **Dead Internal CTA Links:** Buttons on Services, Projects, Ongoing, and Completed pages link to **`/contact-us/#contact-saanvi-constructions`** (non-existent slug; actual page is `/enquire-now/`). `/construction-articles/` links to **`/get-quote/`** (non-existent slug).
5. **WordPress Junk Pages Indexed:** `/sample-page/` (*"bike messenger by day... XYZ Doohickey Company"*) and `/launch/` (*"You Dream We Build"*) are live in XML sitemaps.
6. **48 Unused Avada Demo Leftovers + 18 Live Demo Images:** Including two `avada-construction-v3.0*.zip` archives sitting publicly inside `/wp-content/uploads/2021/04/`.

### B. Factual & Status Discrepancies (Verify With Client!)
1. **Saanvi Antalya Homes Copy-Paste Error:** Page body prints Saanvi Arena's specs (`40 apartments`, `3 BHK: 2025 Sft & 2030 Sft`, `Sep 2025`) while Antalya's own floor plans show **`2540 SFT (East)` & `2556 SFT (North)`**.
2. **Ambience & Ayla Status Contradictions:** WP category is `Completed`, website body says `Ongoing / Sep 2025`, while TG-RERA & portals show **July 2027** (Ambience) and **Early 2027** (Ayla).
3. **Arena Unit Count Contradiction:** Website text says `40 apartments`; Arena's March 2025 brochure & 2026 Company Profile state **`20 flats`**.
4. **Saanvi Aura Homes SEO Copy Error:** `<meta property="og:description">` mentions **`Saanvi Aurelia Homes`**.
5. **Address & Timing Contradictions:** Footer/Enquire page show **Kokapet HQ** (`Saanvi Srinilayam`), Google Maps iframe points to **Power Welfare Society, Narsingi**, 2024–25 brochures show **Alkapur Township** (`Anuhar Classic`), and office hours differ (`9:30 AM – 7:00 PM` vs `9.00 am – 6.00 pm`).
6. **Stale 2026 Company Profile Duplicate:** `Saanvi_Properties_Company_Profile_2026.pdf` still displays `2025` on page 1 and the old Alkapur address on page 23; `SaanviProperties_Company_Profile_2026.pdf` fixes the cover/address (`2026` + Kokapet) but omits the 4 newest ongoing projects (*Altius*, *Avigna*, *Altrix*, *Antalya*).

### C. SEO & Technical Hygiene Gaps
- **Zero Structured Data (`JSON-LD`):** `0` schema scripts across all pages! Missing `RealEstateAgent` / `Organization`, `ApartmentComplex` / `Residence`, `FAQPage`, and `BreadcrumbList` schemas.
- **Missing Meta Descriptions:** Standard `<meta name="description">` tags are absent (only `og:description` generated from truncated Fusion builder text, capturing raw button labels like `ONGOING PROJECTS COMPLETED PROJECTS`).
- **Missing Image Alt Attributes:** Many project gallery images (including *Saanvi Altius*, *Avasa*, *Aastha*, *Aurelia*, *Silver Springs*, *Harmony*, *Sparrow Nest*, *Advaitha*, *Auroville*) have empty `alt=""` attributes.
- **Exposed Client API Key & Usernames:** Google Maps Embed API key (`AIzaSyBhqSMB...`) sits bare in page HTML, and `wp-sitemap-users-1.xml` exposes admin usernames (`saanviproperties_uaxxce`, `sam-mi`).

---

## 3. Prioritized Redesign Blueprint (Next.js / Modern Web Stack)

### P0 — Must-Have Foundations
1. **Clean Information Architecture & 301 Redirect Map:** Clean slugs (`/projects/saanvi-altius`, `/projects/ongoing`, `/contact`) + full 301 rules for every legacy `/portfolio-items/...` URL so existing Google rankings and portal links never 404.
2. **RERA Transparency & Verified Project Cards:** Display verified **TG-RERA IDs** directly on project cards & detail headers, separating *Ongoing*, *Ready-to-Move*, and *Delivered* accurately.
3. **Interactive Floor Plans, Unit Mix & Spec Matrix:** Replace flat gallery slides with interactive unit selectors (Facing, SFT, Room Dimensions from our extracted PDFs) and expandable Construction Specifications (TMT steel, Varmora 800x1600mm tiles, Grohe/Jaquar, Kone lifts).
4. **Real Leadership, Architect Credits & Customer Proof:** Replace Avada demo team with Madhu Saddukuti's story, architectural partners (*Design G*, *Udbhava*), 15 Material Brand Partners, and real homeowner testimonials + embedded YouTube walkthroughs.

### P1 — High-Impact Conversion Upgrades
5. **Sticky Multi-Channel Lead Drawer:** Project-aware Enquiry Modal, Brochure Download Gate (optional phone capture or instant download + WhatsApp follow-up), and direct `wa.me` links prefilled with the exact project name the user is viewing.
6. **Micro-Market Landing Pages & Interactive Map:** Highlight West Hyderabad proximity (ORR Exits, Financial District, Wipro Circle, Rockwell/Oakridge Schools) with accurate Kokapet HQ pin and per-project site pins.
7. **Complete JSON-LD Schema + Performance (<1s LCP):** Next.js `Image` optimization (WebP/AVIF from original `assets/projects/`), zero 840 KB theme CSS bloat, full `RealEstateAgent` + `ApartmentComplex` structured data.
