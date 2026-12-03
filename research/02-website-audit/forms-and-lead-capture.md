# Forms, Lead Capture & Conversion Funnel Audit

## 1. Current Website Form (`fusion-form-1268`)
Every non-home page (`About`, `Services`, `Projects`, `Ongoing`, `Completed`, `Enquire Now`, and all 21 Project Detail pages) embeds the exact same Avada form (`class="fusion-form fusion-form-1268"`).

### Exact Field Inventory
| Order | Field Name (`name` / `id`) | Visible Label | HTML Type | Required | UX Critique |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `first_name` | `FIRST NAME *` | `text` | Yes | Splitting First/Last Name adds unnecessary friction for real estate enquiries (`Full Name` converts better). |
| 2 | `email_address` | `EMAIL ADDRESS *` | `email` | Yes | Mandatory email while **Phone Number is optional** — major leak for Hyderabad residential sales where 80%+ buyers prefer WhatsApp/Phone callbacks! |
| 3 | `last_name` | `LAST NAME` | `text` | No | Redundant field. |
| 4 | `phone_number` | `PHONE NUMBER` | `phone-number` (non-standard `type`) | **No** | Should be **required** with `+91` Indian mobile validation (`[6-9]\d{9}`), and standard `type="tel"`. |
| 5 | `subject` | `SUBJECT` | `text` | No | Free-text subject loses attribution! Should be a **pre-selected Project Dropdown** (`Saanvi Altius`, `Saanvi Avigna`, `Saanvi Altrix`, `Saanvi Anvaya`, `Land / JD Enquiry`, etc.). |
| 6 | `message` | `HOW CAN WE HELP? *` | `textarea` | Yes | Mandatory message creates friction when a user simply wants a floor plan or price sheet. |
| 7 | Submit Button | `Submit` | `button` | — | Generic label; replace with `Request Callback & Brochure` / `Book Site Visit`. |

- **Hidden Privacy Fields:** `fusion_privacy_store_ip_ua=false`, `fusion_privacy_expiration_interval=48`, `privacy_expiration_action=anonymize`.
- **Missing Form on Homepage:** The Homepage (`/`) does **NOT** contain the embedded form at all — users must click through to `/enquire-now/`!

---

## 2. Current Off-Form Conversion Paths
1. **Header Phone CTA:** `CONTACT US` -> `tel:+919000111485`
2. **Header Company Profile CTA:** Direct un-gated download of `SaanviProperties_Company_Profile_2026.pdf`
3. **Hero/Banner CTAs:** `Get a free quote` -> `/enquire-now/#contact-saanvi-constructions` (or broken `/contact-us/#contact-saanvi-constructions` on Services/Projects pages!)
4. **WhatsApp Floating & Footer Buttons:** `wa.link/c321dg` (`+91 99084 80222`) and `wa.link/iqpim7` (`+91 90001 11485`) with generic text `"Hello, I want more information about a property."`
5. **Project Brochure / Floor Plan Buttons:** Un-gated direct PDF links (`Download Brochure`, `Download Floor Plan`).

---

## 3. Recommended Redesign Lead-Capture Architecture
1. **3-Field High-Converting Quick Enquiry Form (Hero + Project Pages + Sticky Mobile Bar):**
   - `Full Name` (required)
   - `Phone / WhatsApp Number` (required, `+91` default)
   - `Interested Project` (auto-filled on project pages; dropdown on Home/Contact)
   - Optional: `Preferred Configuration` (`3 BHK` / `2 BHK` / `Land JD`) + `Email` (optional)
2. **Dedicated "Land / Joint Development (JD)" Tab:** Since the current site repeatedly asks *"Do you have a Land for development we can help with?"* across all 30+ pages, create a clean JD Partner inquiry option (`Location`, `Extent in Sq.Yds/Acres`, `Phone`) instead of repeating a dark CTA banner on every page.
3. **Dynamic WhatsApp Contextual Links:** Replace `wa.link` shorteners with `https://wa.me/919908480222?text=Hi%2C%20I%20am%20interested%20in%20<ProjectName>%20...` so sales immediately know which property the lead is asking about.
4. **Brochure Lead Capture UX:** Keep instant one-click download accessible OR offer a soft "Send Brochure + Price Sheet on WhatsApp" flow without annoying forced gates.
