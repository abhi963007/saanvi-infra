import type { PartnerBrand, SiteConfig } from "./types";

export const siteConfig: SiteConfig = {
  "brandName": "Saanvi Infra Properties",
  "websiteDisplayName": "Saanvi Properties",
  "tagline": "building inspiring spaces",
  "profileTagline": "TRUST, IT'S WHAT WE BUILD",
  "establishedYear": 2012,
  "legalEntityNote": "TODO: Confirm official legal entity suffix — website About page lists 'Saanvi Infra Properties Pvt. Ltd.', Services lists 'Saanvi Infra Pvt. Ltd.', while TG-RERA records register 'Saanvi Infra Properties' (Partnership).",
  "address": {
    "hq": "Flat No. 601, Saanvi Srinilayam, Beside Allu Studios, Kokapet, Ranga Reddy, Telangana – 500075",
    "legacyMapAddress": "Saanvi Infra Properties, 98RV+58J, Power Welfare Society, Narsingi, Hyderabad, Telangana 500075",
    "mapSearchUrl": "https://www.google.com/maps/search/?api=1&query=Saanvi+Srinilayam+Beside+Allu+Studios+Kokapet+Hyderabad+500075",
    "addressTodo": "TODO: Confirm canonical Google Maps coordinates (Kokapet HQ Beside Allu Studios vs legacy Narsingi embed pin)."
  },
  "contacts": {
    "phones": [
      "+91 99084 80222",
      "+91 90001 11485"
    ],
    "profilePhoneTodo": "TODO: Confirm whether +91 99591 56093 (from 2026 Company Profile PDF) should also be listed.",
    "emails": [
      "info@saanviproperties.com",
      "sales@saanviproperties.com"
    ],
    "timingsFooter": "9:30 AM – 7:00 PM",
    "timingsTodo": "TODO: Confirm canonical office hours (Footer: 9:30 AM – 7:00 PM vs Enquire page: 9:00 AM – 6:00 PM).",
    "whatsappPrimary": {
      "phone": "+91 99084 80222",
      "e164": "919908480222",
      "defaultText": "Hello, I want more information about a property from Saanvi Infra Properties."
    },
    "whatsappSecondary": {
      "phone": "+91 90001 11485",
      "e164": "919000111485"
    }
  },
  "companyProfilePdf": "/documents/SaanviProperties_Company_Profile_2026.pdf",
  "ogImage": "/images/brand/saanvi-properties-web-logo.jpg",
  "favicon": "/images/brand/cropped-fav-icon.png",
  "social": {
    "facebook": "https://www.facebook.com/people/Saanvi-Infra/pfbid02LKiiYLbG4uASHJ6c5X26UaHRAayUQxBDXCJx9k2Mdzmm3b3M77dxeD6wEwUN1FUtl/",
    "instagram": "https://www.instagram.com/saanviinfraproperties/",
    "youtube": "https://www.youtube.com/channel/UC7qLePssN3XKv4-Jhn8nVWA",
    "youtubeHandle": "@saanviinfraproperties"
  },
  "leadership": {
    "founderName": "Madhu Saddukuti",
    "founderRole": "Founder & Managing Partner (listed as Madhu Saddikuti on TG-RERA)",
    "partnerName": "Madhavi Saddikuti",
    "partnerRole": "Partner (per TG-RERA records)",
    "architectPartners": [
      {
        "name": "Design G architects",
        "location": "Kondapur, Hyderabad",
        "projects": [
          "Saanvi Altius",
          "Saanvi Arena Homes",
          "Saanvi Ambience Homes"
        ]
      },
      {
        "name": "Udbhava Architects & Interior Designers",
        "location": "Habsiguda, Hyderabad",
        "projects": [
          "Saanvi Anvaya Homes",
          "Saanvi Altrix Homes",
          "Saanvi Avigna Homes"
        ]
      }
    ],
    "teamTodo": "TODO: Replace legacy Avada demo team profiles with client-approved leadership/engineering portraits and bios."
  },
  "navigation": [
    {
      "label": "Home",
      "href": "/"
    },
    {
      "label": "About",
      "href": "/about"
    },
    {
      "label": "Services",
      "href": "/services"
    },
    {
      "label": "Projects",
      "href": "/projects",
      "children": [
        {
          "label": "All Projects",
          "href": "/projects"
        },
        {
          "label": "Ongoing Projects",
          "href": "/projects/ongoing"
        },
        {
          "label": "Completed Projects",
          "href": "/projects/completed"
        }
      ]
    },
    {
      "label": "Walkthroughs",
      "href": "/walkthroughs"
    },
    {
      "label": "Contact",
      "href": "/contact"
    }
  ]
};

export const clientConfirmation = {
  reraNumbersConfirmed: false,
  projectStatusConfirmed: false,
  buildProgressConfirmed: false,
  corridorDistancesConfirmed: false,
} as const;

export const partnerBrands: PartnerBrand[] = [
  {
    "name": "Asian Paints",
    "category": "Wall Finishes",
    "logo": "/images/partners/asian-paints-saanvi-properties.jpg"
  },
  {
    "name": "UltraTech Cement",
    "category": "Structural Cement",
    "logo": "/images/partners/ultratech-cement-saanvi-properties.jpg"
  },
  {
    "name": "Bharathi Cement",
    "category": "Structural Cement",
    "logo": "/images/partners/bharathi-cement-saanvi-properties.jpg"
  },
  {
    "name": "Penna Cement",
    "category": "Structural Cement",
    "logo": "/images/partners/penna-cement-saanvi-properties.jpg"
  },
  {
    "name": "Birla White",
    "category": "Wall Putty & Finishes",
    "logo": "/images/partners/birla-white-saanvi-properties.jpg"
  },
  {
    "name": "Radha TMT Steel",
    "category": "Reinforcement Steel",
    "logo": "/images/partners/radha-tmt-steel-saanvi-properties.jpg"
  },
  {
    "name": "Shree TMT Steel",
    "category": "Reinforcement Steel",
    "logo": "/images/partners/shree-tmt-steel-saanvi-properties.jpg"
  },
  {
    "name": "Jaquar",
    "category": "Bath & Sanitary Fittings",
    "logo": "/images/partners/jaquar-saanvi-properties.jpg"
  },
  {
    "name": "Grohe",
    "category": "Bath & Sanitary Fittings",
    "logo": "/images/partners/grohe-saanvi-properties.jpg"
  },
  {
    "name": "Cera",
    "category": "Sanitaryware",
    "logo": "/images/partners/cera-saanvi-properties.jpg"
  },
  {
    "name": "Qutone",
    "category": "Ceramic & Vitrified Tiles",
    "logo": "/images/partners/qutone-saanvi-properties.jpg"
  },
  {
    "name": "Varmora",
    "category": "Tiles & Surfaces",
    "logo": "/images/partners/varmora-saanvi-properties.jpg"
  },
  {
    "name": "Legrand",
    "category": "Electrical Switches & Gear",
    "logo": "/images/partners/legrand-saanvi-properties.jpg"
  },
  {
    "name": "Finolex",
    "category": "Electrical Cables & Pipes",
    "logo": "/images/partners/finolex-saanvi-properties.jpg"
  },
  {
    "name": "Schindler",
    "category": "Elevators & Mobility",
    "logo": "/images/partners/schindler-saanvi-properties.jpg"
  }
];
