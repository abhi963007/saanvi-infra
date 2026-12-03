# Website Redesign & Modernization Proposal — Saanvi Infra Properties (`saanviproperties.com`)

## 1. Executive Summary
The current `saanviproperties.com` website runs on **WordPress (`7.1.5`)** with the **Avada Theme / Fusion Builder (`3.7.1`)**. While it has served as an initial online presence, a technical and content audit reveals significant performance bottlenecks (`837–842 KB` compiled CSS per page, repeated footer portfolio DOM bloat), placeholder `Lorem ipsum` copy, fake demo team profiles, broken internal CTA links, missing structured SEO data, and exposed configuration details.

**Goal:** Migrate and redesign `saanviproperties.com` onto a modern, high-speed web stack with rewritten, luxury-grade content, full WebP/AVIF image optimization, zero-bloat video loading, and conversion-focused lead capture.

---

## 2. Recommended Tech Stack

| Layer | Recommended Choice | Why It Is Best for Saanvi Properties |
| :--- | :--- | :--- |
| **Framework** | **Next.js (App Router, React, TypeScript)** | Static Site Generation (SSG) & Incremental Static Regeneration (ISR) deliver sub-second page loads, top Core Web Vitals, and strong Google SEO rankings. |
| **Styling** | **Tailwind CSS** | Eliminates Avada's `~840 KB` CSS bloat; ships only the exact CSS used per page (typically `< 15 KB` gzipped). |
| **Icons** | **Lucide React (`lucide-react`) + Custom Brand SVGs** | Replaces heavy FontAwesome 5 & Avada icon fonts with crisp, tree-shaken inline SVGs. |
| **Image Pipeline** | **Next.js `<Image>` (`next/image`)** | Automatic WebP/AVIF conversion, responsive sizing, lazy loading, and layout-shift (`CLS`) prevention. |
| **Data / CMS** | **Structured JSON (`06-structured-data/`)** or **Headless CMS (Sanity / Payload)** | Can launch immediately using the verified `projects.json` & `pages.json` datasets, or connect a lightweight Headless CMS if the client wants self-service project updates. |
| **Hosting & CDN** | **Vercel (or Cloudflare Pages)** | Global edge caching, automatic HTTPS, instant rollbacks, and zero server maintenance/WordPress plugin patching. |

---

## 3. Media Optimization Plan

### A. Image Optimization (WebP / AVIF)
- **Format Conversion:** Serve all 203+ project photos, elevations, floor plans, and partner logos in **AVIF** (first) and **WebP** (fallback) via `next/image`.
- **Responsive Sizing:** Automatically generate device-appropriate resolutions (`srcset`) so mobile users do not download full desktop hero images.
- **Lazy Loading & Priority:** Hero banner images load with `priority` for fast Largest Contentful Paint (LCP), while below-the-fold project galleries lazy-load on scroll.
- **Asset Cleanup:** Remove all **18 live Avada demo stock images** and **48 unused demo leftovers** currently sitting on the server.
- **SEO Alt Tags:** Add descriptive, keyword-relevant `alt` attributes to every image (fixing current empty `alt=""` tags on *Saanvi Altius*, *Avasa*, *Aastha*, *Aurelia*, and other galleries).

### B. Video Optimization (52 Official YouTube Videos & Shorts)
- **Zero-Bloat Facade Pattern:** Embedding standard YouTube `<iframe>` players directly slows down initial page load by loading heavy third-party scripts.
- **How We Will Do It:** Display crisp, locally hosted HD thumbnails (`assets/videos/thumbnails/`) with a lightweight play button overlay. The YouTube player only loads when a visitor clicks play—keeping initial page load fast while showcasing all 52 walkthroughs and shorts smoothly.

---

## 4. Content Rewrite & Brand Alignment

### A. Rewriting & Fixing Existing Copy
- **Eliminate All Placeholder Text:** Replace `Lorem ipsum` on Home (`Latest News`), About (`Meet Our Team`), Services (Tabs 2–5), and Construction Articles with original, persuasive real estate copy.
- **Replace Fake Demo Team:** Remove Avada demo profiles (`George Johnson`, `Elizabeth Berkley`, `Simon Taylor`) and feature real leadership (**Madhu Saddukuti**), engineering team, and architectural partners (*Design G*, *Udbhava*).
- **Fix Factual & Copy-Paste Errors (Pending Client Confirmation):**
  - *Saanvi Antalya Homes:* Replace pasted Arena copy (`2025/2030 Sft`) with Antalya's actual `2540 SFT (East)` & `2556 SFT (North)` specs.
  - *Saanvi Ambience & Ayla:* Align status accurately (`Completed` vs `Under Construction 2027`).
  - *Saanvi Arena:* Confirm and standardize unit count (`20 flats` vs `40 flats`).
  - *Saanvi Aura Homes:* Fix `og:description` mentioning *Saanvi Aurelia Homes*.
  - *Canonical Contact Details:* Standardize phone numbers, email (`info@` vs `sales@`), office hours (`9:30 AM – 7:00 PM` vs `9:00 AM – 6:00 PM`), and Kokapet HQ Google Maps pin.

### B. Visual Brand Refresh
- Upgrade from the legacy royal blue (`#104089`) and `#333333` footer to the **2026 Brand Palette**: Deep Navy (`#183860`), Architectural Brass Gold (`#b88848`), and Warm Alabaster (`#FAF8F4`).
- Convert the 2026 `SΛΛNVI INFRA PROPERTIES` logo into a crisp transparent SVG and update the legacy favicon.
- Increase body font size from `13px` to `16px` (`Plus Jakarta Sans` / `Inter` + display headings) for modern readability.

---

## 5. Complete Page-by-Page Breakdown (10 Core Pages + 21 Project Pages)

| Current Page / URL | Current State & Issues | Redesign Plan & Proposed URL |
| :--- | :--- | :--- |
| **Home** (`/`) | Good counters (`13+`, `500+`, `600,000+`, `150,000+`), 4 Core Values, 4 Testimonials, 15 Brand Partners; `Latest News` has `Lorem ipsum`. | **Rebuild (`/`)**: Modern luxury hero, verified 2026 stats, featured Ongoing/Completed projects with RERA IDs, Video Walkthroughs, Testimonials, Brand Partners, and clean News/Insights. |
| **About Us** (`/about/`) | Company narrative & Vision/Mission present, but `Meet Our Team` shows 3 fake Avada demo profiles with `Lorem ipsum`. | **Rebuild (`/about`)**: Authentic story since 2012, Founder & Leadership section, Architect credits, Core Values, and Milestones. |
| **Services** (`/services/`) | Only Tab 1 is real (with typos); Tabs 2–5 have Avada demo text (`Complete Renovation Services`, etc.) & 9 demo images; dead `/contact-us/` CTA. | **Rebuild (`/services`)**: Clean 6-pillar service showcase from the 2026 Company Profile + dedicated Joint Development (JD) Land Partnership section. |
| **Projects Hub** (`/projects/`) | Basic portfolio listing; dead `/contact-us/` CTA; heavy footer gallery duplicated below. | **Rebuild (`/projects`)**: Interactive filterable hub (All / Ongoing / Ready-to-Move / Completed, BHK & Location filters) with TG-RERA badges. |
| **Ongoing Projects** (`/ongoing-projects-by-saanvi-infra-properties-premium-2bhk-and-3bhk-flats-in-hyderabad/`) | 91-char keyword-stuffed slug; dead `/contact-us/` CTA. | **Rebuild (`/projects/ongoing`)** + **301 Redirect** from old URL. Highlights *Altius, Avigna, Altrix, Anvaya, Antalya, Arena*. |
| **Completed Projects** (`/completed-projects-by-saanvi-infra-properties-premium-2bhk-and-3bhk-flats-in-hyderabad/`) | 93-char keyword-stuffed slug; status discrepancies on *Ambience* & *Ayla*. | **Rebuild (`/projects/completed`)** + **301 Redirect** from old URL. Showcases all verified delivered projects. |
| **Enquire Now** (`/enquire-now/`) | 6-field Avada form; conflicting address/Map pin (Kokapet vs Narsingi); header `CONTACT US` is a `tel:` link. | **Rebuild (`/contact`)** + **301 Redirect** from `/enquire-now/`. Streamlined 3-field Enquiry + Site Visit scheduler, accurate Kokapet map pin, and WhatsApp CTA. |
| **Construction Articles** (`/construction-articles/`) | Empty (0 posts), Latin placeholder text, dead `/get-quote/` link. | **Rebuild (`/insights`)** with real buyer guides/construction updates, OR **301 Redirect** to `/` if blog is not needed at launch. |
| **Launch** (`/launch/`) | Legacy holding splash page with old mobile logo. | **Remove** + **301 Redirect** to `/`. |
| **Sample Page** (`/sample-page/`) | Default WordPress sample page (*"bike messenger by day..."*) indexed in sitemap. | **Delete immediately** (`410 Gone` or `301 -> /`). |
| **21 Project Detail Pages** (`/portfolio-items/...`) | Long slugs (incl. `machirevula` typo on Altrix), missing `alt` tags, no structured floor-plan selector, copy-paste bugs. | **Rebuild (`/projects/<clean-slug>`)** + **301 Redirects** from all 21 legacy URLs. Interactive Floor Plans (Facing, SFT), Spec Matrix, Brochure Download, and Project-aware WhatsApp/Enquiry drawer. |

*(Note: 2 sister-entity TG-RERA projects — **Saanvi The Niravana** and **Saanvis Humming Bird** — are flagged for client confirmation on whether to include on `saanviproperties.com`.)*

---

## 6. Live UX & Mobile Responsiveness Findings (Observed on `saanviproperties.com`)
- **Broken Mobile Header (`375×812`):** No collapsible hamburger menu—navigation items stack vertically (~400px tall), wrapping labels and causing the floating WhatsApp widget to overlap hero text.
- **Tablet Header Wrapping (`1100px`):** `COMPANY PROFILE` wraps onto a second row and flip-box titles overflow card edges.
- **Unusable Touch Project Cards:** Project cards display only raw images with no visible title, location, RERA ID, or configuration until hovered.
- **Broken PDF & Copy Typos:** *Saanvi Avigna Homes* "Download Brochure" links to `saanvi-avigna-car-parking.pdf`; homepage contains typos (*"Afforability"*, *"The safety or our employees"*, *"across the Hyderabad"*).

---

## 7. Technical SEO, Security & Lead Conversion Upgrades
1. **301 Redirect Map:** Preserve 100% of existing Google search rankings and external portal backlinks when shortening URLs.
2. **Structured Data (`JSON-LD`):** Add `RealEstateAgent` / `Organization`, `ApartmentComplex` / `Residence`, `BreadcrumbList`, and `FAQPage` schemas (currently `0` schemas exist).
3. **Security & Privacy Hygiene:** Remove exposed Google Maps Embed API key from client HTML and eliminate WordPress `/author/` sitemaps that leak admin usernames.
4. **Conversion-Focused Lead Capture:** Sticky WhatsApp & Enquiry Drawer pre-filled with the exact project the visitor is viewing, plus clean brochure download flows.
