# Brand Identity & Current Design System Audit

## 1. Visual Brand Evolution (Observed Across Assets)
Saanvi Infra Properties has undergone a clear **logo and brand refresh in March 2026**, though older logos still persist inside downloadable brochures:
1. **Current 2026 Logo (`assets/brand/saanvi-properties-web-logo.jpg`, `623x156` & `saanvi-properties-logo.jpg`):**
   - Geometric roof/shelter icon combining **Deep Navy (`#183860`)** and **Warm Architectural Gold/Bronze (`#b88848`)** beside stylized `SAANVI INFRA PROPERTIES` wordmark (distinctive `A` without horizontal crossbar: `SΛΛNVI`).
   - Company Profile 2026 adds tagline beneath: `TRUST, IT'S WHAT WE BUILD`.
2. **Legacy 2022–2024 Logos (`assets/brand/saanvi-properties.png`, `saanvi-properties-footer-logo.png`, `saanvi-properties_logo_retina.png`):**
   - Isometric folded blue ribbon `S` icon in royal blue (`#203878` / `#104089`) without gold accent. Still appears in older PDFs (*Antalya*, *Ayla*, *Arena*, *Ambience*, *Sri Nilayam*).
3. **Favicon (`assets/brand/fav-icon.png` & `cropped-fav-icon.png`):**
   - Still uses an older blue-cyan emblem (`#80b8d8` / `#103040`) rather than the 2026 navy-and-gold roof icon! Should be refreshed to the 2026 monogram in the redesign.

### Brand Assets Inventory (`assets/brand/`)
| File | Dimensions | Usage | Status |
| :--- | :--- | :--- | :--- |
| `assets/brand/saanvi-properties-web-logo.jpg` | `623x156` | OG Image / 2026 primary logo | Active (needs transparent SVG/PNG version!) |
| `assets/brand/saanvi-properties-logo.jpg` | — | Active header logo | Active |
| `assets/brand/saanvi-properties-web-logo-150x66-1.jpg` | — | Small header variant | Active |
| `assets/brand/saanvi-properties.png` | `453x154` | Legacy 2022 transparent PNG logo | Legacy |
| `assets/brand/saanvi-properties_logo_retina.png` | — | Legacy 2022 retina logo | Legacy |
| `assets/brand/saanvi-properties_mobile_logo.png` | — | Legacy mobile logo (still on `/launch/`) | Legacy |
| `assets/brand/saanvi-properties_mobile_logo_retina.png` | — | Legacy mobile retina logo | Legacy |
| `assets/brand/saanvi-properties-footer-logo.png` | — | Legacy footer logo | Legacy |
| `assets/brand/fav-icon.png` & `cropped-fav-icon.png` | `64x64` / `270x270` | Site favicon & tile icon | Needs 2026 refresh |
| `assets/brand/saanvi-properties-whatsapp.png` | — | Floating WhatsApp CTA badge | Active |

---

## 2. Current CSS Design Tokens (Extracted from Avada Stylesheet)

### Color Palette (CSS `--awb-color*` + Logo PIL Sample)
| Token / Source | Hex Code | Role in Current Site | Redesign Assessment |
| :--- | :--- | :--- | :--- |
| **Logo Primary Navy (2026 PIL)** | **`#183860`** | Dominant logo mark & headings in 2026 PDF | **Keep as Core Brand Navy** (deepen to `#0F2744` for high-luxury hero/footer surfaces) |
| **Logo Accent Gold (2026 PIL)** | **`#b88848`** | Geometric roof highlight & tagline | **Elevate to Primary Luxury Accent** (`#B88848` / `#C99A5B`) — currently missing from website CSS! |
| `--awb-color5` (Avada Primary) | `#104089` | Buttons, accents, active nav, borders | Legacy royal blue — clashes slightly with the refined `#183860` + `#b88848` 2026 logo palette |
| `--awb-color1` | `#ffffff` | Page background & inverse text | Keep (add warm stone surface `#FAF8F5` for luxury warmth) |
| `--awb-color2` | `#f5f5f5` | Alternating section gray surface | Neutral |
| `--awb-color3` | `#eae8e8` | Subtle divider / card background | Neutral |
| `--awb-color4` | `#dddddd` | Borders & rules | Neutral |
| `--awb-color6` | `#747474` | Muted text & metadata | Check WCAG AA contrast on `#f5f5f5` (tight) |
| `--awb-color7` | `#444444` | Body copy | Solid readable charcoal |
| `--awb-color8` | `#333333` | Dark headings / footer surface | Replace generic `#333333` footer with brand navy `#10243E` |

### Typography Scale (`--awb-typography*`)
- **Single Font Used Across Entire Site:** `Raleway, Arial, Helvetica, sans-serif` (self-hosted `.woff2` via `fusion-gfonts`).
- `--awb-typography1` (H1): `60px`, weight `400`, line-height `1.4`, letter-spacing `2px`, `uppercase`
- `--awb-typography2` (H2): `24px`, weight `400`, line-height `1.5`, letter-spacing `1px`, `capitalize`
- `--awb-typography3` (H3): `16px`, weight `500`, line-height `1.2`, letter-spacing `1em` *(Notice `1em` tracking in CSS token — excessively wide if triggered!)*
- `--awb-typography4` (H4 / Body lead): `15px`, weight `500`, line-height `2.27`
- `--awb-typography5` (Body / Meta): `13px`, weight `400`, line-height `1.72` *(13px body copy is too small by modern luxury UX standards; upgrade to `16px` body!)*

---

## 3. Iconography & Graphic System Audit
- **Current Stack:** FontAwesome 5 (`fas` solid icons), Avada icon font (`awb-icon-*`), legacy `avada-construction.svg` icon font, and 4 inline Avada `fusion-big-half-circle-candy` SVG section wave dividers (`assets/icons/svg-01..04*.svg`).
- **Payload Problem:** Loading all Avada icon fonts + 840 KB compiled stylesheet slows First Contentful Paint.
- **Complete Icon Catalog:** See `03-pages-content/all-pages-icons-inventory.md` and `06-structured-data/icons-manifest.json`.

---

## 4. Recommended Elevated Design Direction (For the Redesign)
1. **Color Harmonization (Navy + Architectural Gold + Warm Ivory):**
   - Primary Surface: Crisp Alabaster `#FAF8F4` & White `#FFFFFF`
   - Brand Dark / Header / Footer: Deep Saanvi Navy `#142D4C` / `#183860`
   - Accent / CTAs / RERA Badges: Architectural Brass Gold `#B88848` (hover `#9E7136`)
2. **Typography Pairing:**
   - Display / Architectural Headings: **Cormorant Garamond** or **Plus Jakarta Sans / Sora** (editorial luxury feel while keeping strong legibility for `3 BHK` / `2440 SFT` specs)
   - UI / Body / Numerical Tables: **Inter** or **Plus Jakarta Sans** (`16px` base, `tabular-nums` for sq.ft and pricing tables)
3. **Vector Brand Logo:** Recreate the 2026 `SΛΛNVI INFRA PROPERTIES` mark as a crisp transparent SVG (eliminating the white-box JPEG header artifact) with dark-background and light-background variants.
