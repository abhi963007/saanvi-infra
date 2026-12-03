# Complete Website Iconography & SVG Inventory

Comprehensive catalog of every icon class, icon font, and inline SVG extracted from `saanviproperties.com`, along with recommended modern `lucide-react` replacements for the redesigned website.

## 1. Icon Fonts & CSS Classes (`FontAwesome 5 Solid` + `Avada AWB Icons`)
| Icon Class | Library | Pages Count | Semantic Meaning | Sample Context / Usage | Recommended Redesign Icon (`lucide-react`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `awb-icon-facebook` | Avada Icon Font (awb-icon) | 30 | Social link: Facebook | /, /about/, /completed-projects-by-saanvi-infra-properties-premium-2bhk-and-3bhk-flats-in-hyderabad/ | `Facebook` |
| `awb-icon-instagram` | Avada Icon Font (awb-icon) | 30 | Social link: Instagram | /, /about/, /completed-projects-by-saanvi-infra-properties-premium-2bhk-and-3bhk-flats-in-hyderabad/ | `Instagram` |
| `awb-icon-mail` | Avada Icon Font (awb-icon) | 30 | Footer email icon | /, /about/, /completed-projects-by-saanvi-infra-properties-premium-2bhk-and-3bhk-flats-in-hyderabad/ | `Mail` |
| `awb-icon-phone` | Avada Icon Font (awb-icon) | 30 | Footer phone icon | /, /about/, /completed-projects-by-saanvi-infra-properties-premium-2bhk-and-3bhk-flats-in-hyderabad/ | `Phone` |
| `awb-icon-twitter` | Avada Icon Font (awb-icon) | 1 | Legacy Twitter/X placeholder on About page | /about/ | `Twitter` |
| `awb-icon-whatsapp` | Avada Icon Font (awb-icon) | 30 | Floating/Footer WhatsApp chat | /, /about/, /completed-projects-by-saanvi-infra-properties-premium-2bhk-and-3bhk-flats-in-hyderabad/ | `MessageCircle` |
| `awb-icon-youtube` | Avada Icon Font (awb-icon) | 30 | Social link: YouTube | /, /about/, /completed-projects-by-saanvi-infra-properties-premium-2bhk-and-3bhk-flats-in-hyderabad/ | `Youtube` |
| `fa-bars` | FontAwesome 5 Solid (fas) | 30 | Mobile navigation toggle | /, /about/, /completed-projects-by-saanvi-infra-properties-premium-2bhk-and-3bhk-flats-in-hyderabad/ | `Menu` |
| `fa-building` | FontAwesome 5 Solid (fas) | 1 | Standalone / Highrise architecture | / | `Building2` |
| `fa-city` | FontAwesome 5 Solid (fas) | 30 | Address / Gated Communities / Projects | /, /about/, /completed-projects-by-saanvi-infra-properties-premium-2bhk-and-3bhk-flats-in-hyderabad/ | `Building` |
| `fa-download` | FontAwesome 5 Solid (fas) | 18 | Project brochure / floor plan download | /portfolio-items/saanvi-aastha/, /portfolio-items/saanvi-advaitha/, /portfolio-items/saanvi-altius-gated-community-3bhk-luxury-apartments-in-kokapet-hyderabad/ | `Download` |
| `fa-envelope` | FontAwesome 5 Solid (fas) | 30 | Footer email contact | /, /about/, /completed-projects-by-saanvi-infra-properties-premium-2bhk-and-3bhk-flats-in-hyderabad/ | `Mail` |
| `fa-file-download` | FontAwesome 5 Solid (fas) | 30 | Company Profile PDF download | /, /about/, /completed-projects-by-saanvi-infra-properties-premium-2bhk-and-3bhk-flats-in-hyderabad/ | `FileDown` |
| `fa-handshake` | FontAwesome 5 Solid (fas) | 1 | Core Value: Integrity & Honesty | / | `Handshake` |
| `fa-hard-hat` | FontAwesome 5 Solid (fas) | 1 | Years Experience / Land Development / Safety & Quality | / | `HardHat` |
| `fa-phone-alt` | FontAwesome 5 Solid (fas) | 30 | Header/footer phone call action | /, /about/, /completed-projects-by-saanvi-infra-properties-premium-2bhk-and-3bhk-flats-in-hyderabad/ | `Phone` |
| `fa-praying-hands` | FontAwesome 5 Solid (fas) | 1 | Core Value: Respect / Vaastu | / | `HeartHandshake` |
| `fa-star` | FontAwesome 5 Solid (fas) | 1 | Happy Customers & Developed Area counters | / | `Star` |
| `fa-times` | FontAwesome 5 Solid (fas) | 30 | Close mobile navigation | /, /about/, /completed-projects-by-saanvi-infra-properties-premium-2bhk-and-3bhk-flats-in-hyderabad/ | `X` |
| `fa-users` | FontAwesome 5 Solid (fas) | 1 | Core Value: Teamwork | / | `Users` |

## 2. SVG Assets Saved Locally (`assets/icons/`)
- **Theme Icon Font SVG:** `assets/icons/avada-construction.svg` (Avada Construction custom icon font bundle)

| Local SVG File | ID | Classes | Context |
| :--- | :--- | :--- | :--- |
| `assets/icons/svg-01-fusion-big-half-circle-candy.svg` | `—` | `fusion-big-half-circle-candy` | Avada section big-half-circle divider |
| `assets/icons/svg-02-fusion-big-half-circle-candy.svg` | `—` | `fusion-big-half-circle-candy` | Avada section big-half-circle divider |
| `assets/icons/svg-03-fusion-big-half-circle-candy.svg` | `—` | `fusion-big-half-circle-candy` | Avada section big-half-circle divider |
| `assets/icons/svg-04-fusion-big-half-circle-candy.svg` | `—` | `fusion-big-half-circle-candy` | Avada section big-half-circle divider |

## 3. Redesign Iconography Strategy
- Eliminate the entire 840KB Avada CSS + FontAwesome 5 + `awb-icons` + `avada-construction.svg` icon font payload.
- Standardize on tree-shakeable **`lucide-react`** SVGs (`Menu`, `X`, `Phone`, `Mail`, `MapPin`, `Building2`, `ShieldCheck`, `Download`, `ArrowRight`, `CheckCircle2`, `MessageCircle`, `Calendar`, `Ruler`, `Compass`, `Car`, `Trees`, `Dumbbell`, `Waves`, `Video`).
- Replace the 4 heavy inline Avada section wave SVGs (`svg-01..04`) with crisp CSS/geometric section dividers or subtle architectural grid lines.
