# Data Gaps, Conflicts & Client Verification Ledger (`DATA_TODO.md`)

All items below were identified across `./website/content/*.json`, `./website/report.md`, and `./research/` without fabricating any facts, prices, RERA numbers, or testimonials.

---

## 1. Missing Data (Rendered with `TODO` or Omitted Until Provided)

1. **Unit-Wise Pricing (`projects.ts`):**
   - None of the 21 website pages publish official rupee pricing. All projects currently show `"Price on Request"` + a `TODO` note.
2. **TG-RERA Registration Numbers (Hidden Until Client Confirmation):**
   - Zero TG-RERA IDs appear in text on `./website/content/*.json` (only two brochures — *Arena* and *Altrix* — display TS-RERA IDs visually). The remaining IDs compiled from external TG-RERA records (`research/05-global-and-external-research/rera-and-portal-listings.md`) plus pre-RERA projects (*Avasa*, *Silver Springs*, *Harmony*, *Sparrow Nest*) are gated behind `clientConfirmation.reraNumbersConfirmed = false` in `data/site.ts` and hidden from the Trust Strip, `ProjectCard`, and project pages until signed off by the client.
3. **Construction Progress Percentages (Hidden in Build Tracker):**
   - No stage-by-stage completion percentages exist in `./website/content`. The Build Tracker preview (`BuildTrackerPreview.tsx`) shows only official YouTube walkthrough videos and hides numerical progress bars (`clientConfirmation.buildProgressConfirmed = false`) until client-supplied stage updates are provided.
4. **Corridor Distances & Drive Times (Hidden in Corridor Map):**
   - No verified km distances or travel-time figures exist in `./website/content`. The West Hyderabad Corridor Map (`CorridorMap.tsx`) renders a schematic micro-market map without drive times or km distances (`clientConfirmation.corridorDistancesConfirmed = false`) until approved by the client.
5. **Project Statuses & Possession Timelines (Hidden Until Reconciled):**
   - Disputed statuses/timelines across *Ambience*, *Ayla*, *Arena*, *Altrix*, *Avigna*, and *Antalya* are gated behind `clientConfirmation.projectStatusConfirmed = false` and hidden from cards/Trust Strip/detail badges until reconciled by the client.
6. **Total Unit Counts Missing (2 Completed Projects):**
   - *Saanvi Harmony* and *Saanvi Sparrow Nest* do not list `totalUnits` on the website or brochures.
7. **Leadership & Engineering Team Bios / Portraits (`/about`):**
   - The legacy `/about/` page displayed fake Avada demo profiles (*George Johnson*, *Elizabeth Berkley*, *Simon Taylor*) with `Lorem ipsum`. Those were removed; only verified leadership names (**Madhu Saddukuti** — Founder & Managing Partner, **Madhavi Saddikuti** — Partner) and architectural firms (**Design G architects**, **Udbhava Architects & Interior Designers**) are shown.
8. **Articles / Construction Updates (`/construction-articles/`):**
   - Live site has `0` blog posts and `Lorem ipsum` filler text; excluded from primary navigation until real articles are supplied.
9. **Enquiry Form CRM / Email Backend (`/api/enquiry`):**
   - Legacy WordPress `fusion-form-1268` (`admin-ajax.php`) cannot run statically. `/api/enquiry` validates submissions server-side and returns structured payloads, with a server code hook to wire Resend/SMTP/CRM webhook credentials.
10. **Post-Sale Handover SLA / Warranty Copy (`/services`):**
   - Pillar 06 reflects verified post-sale services from the 2026 Company Profile PDF; detailed warranty/maintenance SLA terms remain `TODO`.

---

## 2. Conflicting Data Requiring Client Confirmation

1. **Legal Entity Suffix:**
   - Website `/about/` says *"Saanvi Infra Properties Pvt. Ltd."*, `/services/` says *"Saanvi Infra Pvt. Ltd."*, while TG-RERA filings register **Saanvi Infra Properties** (Partnership).
2. **Canonical Office Address & Map Pin:**
   - Website & 2026 Company Profile PDF list *Flat No. 601, Saanvi Srinilayam, Beside Allu Studios, Kokapet, Ranga Reddy, Telangana – 500075*.
   - Legacy Google Maps iframe points to *Power Welfare Society, Narsingi, Hyderabad 500075* (with an exposed API key that was removed).
   - 2024–2025 brochures (and a stale duplicate PDF) list *Flat #103, Anuhar Classic, Road No. 21, Alkapur Township, Puppalaguda, Hyderabad – 500089*.
3. **Phones, Emails & Office Timings:**
   - Phones: Website lists `+91 99084 80222` & `+91 90001 11485`; 2026 Company Profile PDF lists `+91 99591 56093`.
   - Emails: Website lists `info@saanviproperties.com`; brochures/2026 PDF list `sales@saanviproperties.com`.
   - Timings: Footer lists `9:30 AM – 7:00 PM`; `/enquire-now/` lists `9:00 AM – 6:00 PM`.
4. **Homepage Counters & Numeric Claims vs 2026 Portfolio:**
   - **"15+ Delivered Enclaves" (Removed from Hero):** Originated from `research/05-global-and-external-research/reviews-reputation-and-competitors.md` (lines 19, 31, 38) and the 15-item WordPress `Completed` category count in `research/02-website-audit/sitemap-and-architecture.md` (line 7). Not confirmed on `./website/content/home.json`, and disputed by `research/04-projects/projects-master-comparison.md` because *Ambience* and *Ayla* remain under construction (2027). Replaced in `Hero.tsx` with number-free wording (`"Our Delivered Communities"`) until confirmed by the client.
   - **Live Site Counters (Hidden Until Confirmed — `./website/content/home.json`):** The 4 homepage/about counters (`13+` Years Experience vs est. 2012 → ~14 years in 2026; `500+` Happy Customers vs `~375+` documented units in `research/01-company-and-brand/company-overview.md`; `600,000+` Sq. Ft. Area Developed; and `150,000+` Sq. Ft. Area Being Developed while *Saanvi Altius* alone spans ~208,000+ sft across 80 units) are hidden on public pages until confirmed by the client.
   - **BHK Configurations (`2BHK, 3BHK, 4BHK` in `home.json`):** Legacy homepage text mentions `4BHK`, whereas documented projects in `projects.ts` span `2 BHK`, `2.5 BHK`, and `3 BHK` only. Copy uses `2 & 3 BHK` until any 4 BHK inventory is confirmed.
   - **Blanket Vaastu Claim (Hidden Until Confirmed):** Individual project pages state `100% Vaastu`, while older completed projects (*Avasa*, *Silver Springs*, *Harmony*) do not document it. The blanket Vaastu claim has been hidden from the hero, housing categories, and service summaries until confirmed across all properties.
   - **Project & Video Totals (`21` / `52`):** Removed hardcoded `21` and `52` from marketing CTAs (`Hero.tsx`, `app/page.tsx`, `Footer.tsx`, `app/walkthroughs/page.tsx`) in case sister-entity projects or new walkthroughs are added/removed.
5. **Saanvi Antalya Homes (Copy-Paste Bug):**
   - Live site body text duplicates *Saanvi Arena Homes* (`40 apartments`, `2025 & 2030 Sft`, `Sep 2025`). Replaced with floor-plan-verified `2540 Sft (East)` & `2556 Sft (North)` across 2 blocks and marked `TODO` for client-approved copy, unit count, and possession date.
6. **Saanvi Ambience Homes & Saanvi Ayla Homes (Status Conflict):**
   - Categorized as `Completed` in WordPress taxonomy, body says `Ongoing (Sep 2025)`, while TG-RERA / property portals list `Under Construction` (`July 2027` for Ambience, `Early 2027` for Ayla).
7. **Saanvi Arena Homes (Unit Count & Status Conflict):**
   - Live site says `40 apartments` and `Ongoing`, whereas its brochure & 2026 Company Profile state `20 flats` (2 blocks) and portals list `Ready to Move`.
8. **Saanvi Altrix Homes & Saanvi Avigna Homes (Possession Timeline & Broken Brochure Link):**
   - Website possession dates (`Sep 2026` / `Aug 2027`) differ from TG-RERA validity (`late 2028 – Mar 2029`).
   - *Avigna* "Download Brochure" link on live site points to `saanvi-avigna-car-parking-1.pdf`.
   - *Altrix* legacy URL contains `machirevula` spelling typo.
9. **Sister-Entity Launches Excluded Pending Confirmation:**
   - *Saanvi The Niravana* (`P02400010797`) and *Saanvis Humming Bird* (`P02400002675`) are registered under *M/s Saanvi Infra Developers* (not listed on `saanviproperties.com`). Excluded from `projects.ts` pending client confirmation.

---

## 3. Security & Broken-Link Fixes Applied in Migration

- **Removed exposed Google Maps Embed API key** (`report.md` Section 5); replaced with a keyless Kokapet location card + external Google Maps search link.
- **Replaced dead CTA links** (`/contact-us/` and `/get-quote/`, which returned HTTP 404 on the live site) with `/contact` and the global Enquiry Drawer.
- **Excluded legacy Avada stock assets** (`assets/_legacy-avada-demo/`) and default WordPress `/sample-page/` and `/author/` pages; configured `301` redirects in `next.config.ts` from legacy URLs.
