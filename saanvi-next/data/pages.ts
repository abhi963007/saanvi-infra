import type { CoreValue, ServicePillar, StatMetric, Testimonial } from "./types";

export const homeData = {
  "heroTitle": "Building Inspiring Spaces",
  "heroSubtitle": "Premium Luxury Standalone Apartments, Gated Communities & Highrise Apartments across West Hyderabad.",
  "heroImage": "/images/pages/saanvi-altius-page-banner-1.jpg",
  "introTitle": "Specialists in Modern Construction",
  "introBody": "With over a decade of experience delivering excellence in the industry, we have been continuously engaged in delivering properties with on-time completion and are committed to creating better-built living spaces one can take pride in.",
  "projectsIntro": "Developing premium residential apartments across Kokapet, Narsingi, Manchirevula, Puppalguda, and Manikonda, Hyderabad—built without compromising on structural quality and timely delivery.",
  "coreValuesIntro": "Defined our Core Values to deliver glorious customer experiences by providing high-quality living spaces at affordable prices.",
  "insightsTodo": "TODO: Legacy site's 'Latest News' / '/construction-articles/' had 0 posts and Lorem ipsum filler. Add real project updates or buyer guides before enabling this section.",
  "stats": [
    {
      "id": "years",
      "value": 13,
      "suffix": "+",
      "label": "Years Experience",
      "todoNote": "TODO: Live site shows 13+; confirm 14+ update for 2026 (est. 2012)."
    },
    {
      "id": "customers",
      "value": 500,
      "suffix": "+",
      "label": "Happy Customers",
      "todoNote": "TODO: Live site shows 500+; confirm updated 2026 homeowner total with client."
    },
    {
      "id": "developed",
      "value": 600000,
      "suffix": "+",
      "label": "Sq. Ft. Area Developed",
      "todoNote": "TODO: Live site shows 600,000+; confirm updated 2026 developed area total with client."
    },
    {
      "id": "pipeline",
      "value": 150000,
      "suffix": "+",
      "label": "Sq. Ft. Area Being Developed",
      "todoNote": "TODO: Confirm updated 2026 under-development total (Saanvi Altius alone adds ~208,000+ sft)."
    }
  ],
  "housingCategories": [
    {
      "title": "Standalone Apartments",
      "subtitle": "High Standard Living",
      "description": "Low-density boutique apartments across Narsingi, Manchirevula, Puppalguda, and Alkapur Township with Vastu-compliant layouts and natural ventilation.",
      "href": "/projects"
    },
    {
      "title": "Gated Communities",
      "subtitle": "Luxurious & Affordable",
      "description": "Elevated community residences like Saanvi Altius in Kokapet with landscaped lawns, swimming pool, and curated amenities.",
      "href": "/projects/ongoing"
    },
    {
      "title": "Highrise Apartments",
      "subtitle": "Elite Living",
      "description": "2 basements + stilt + multi-storey residential towers engineered with branded RCC structural and MEP specifications.",
      "href": "/projects/saanvi-altius"
    },
    {
      "title": "Land Development",
      "subtitle": "Trustworthy Investments",
      "description": "Joint Development (JD) land partnerships across West Hyderabad growth corridors with transparent execution.",
      "href": "/services#joint-development"
    }
  ],
  "coreValues": [
    {
      "title": "Safety & Quality",
      "description": "The safety or our employees will always come first at Saanvi Infra Properties and our prime goal is simply to be the best and to continually improve.",
      "icon": "shield"
    },
    {
      "title": "Integrity & Honesty",
      "description": "We are committed to the highest ethical standards. The strength of our business is the faith of our clients and we never compromise on that.",
      "icon": "handshake"
    },
    {
      "title": "Teamwork",
      "description": "Our culture of teamwork is we have positive attitudes and we follow company standards and systems.",
      "icon": "users"
    },
    {
      "title": "Respect",
      "description": "Respect for oneself and respect for other employees, customers, third parties, and the environment is strictly followed at Saanvi.",
      "icon": "award"
    }
  ],
  "testimonials": [
    {
      "name": "Kokkula Naresh",
      "projectLabel": "Home Owner",
      "quote": "We have purchased a flat from Mr Madhu, Saanvi Properties. The quality is really good and the material used was of high quality. He is a genuine builder. I have referred this to one of my best friends.",
      "photo": "/images/pages/naresh-testimonial.jpeg"
    },
    {
      "name": "Rama Raju",
      "projectLabel": "Property Investor",
      "quote": "I was skeptical to invest in a flat with Saanvi initially, but when I met Mr. Madhu my perception changed and after he showed the completed projects there was no second thought. Invested in a flat and when referred to my friends and relatives they too invested in the same project. Very reliable, transparent and committed builder I have seen in Hyderabad.",
      "photo": "/images/pages/ramaraju-testimonial.jpg"
    },
    {
      "name": "Srimukhi Syamala",
      "projectLabel": "Home Owner",
      "quote": "We have bought a flat in Saanvi Infra Properties. Madhu, the owner is gem of a person. He has handed over our flat on time even there are multiple lockdowns due to covid. The construction quality is so good. We have a happy and lovable home because of Saanvis. 100% Reliable and Trustworthy!!!",
      "photo": null
    },
    {
      "name": "Rama Krishna",
      "projectLabel": "Home Owner",
      "quote": "I am very happy to a have a flat in saanvi. They have maintained a very good quality in building each and every part of the apartment with quality materials.",
      "photo": null
    }
  ]
} as const;

export const aboutData = {
  "heroTitle": "Construction With a Difference",
  "heroSubtitle": "With Quality and On-Time Commitment — Serving West Hyderabad Since 2012.",
  "heroImage": "/images/pages/saanvi-infra-properties-best-real-estate-company-hyderabad.jpg",
  "storyTitle": "About Saanvi Infra Properties",
  "storyParagraphs": [
    "At Saanvi Infra Properties we deliver quality living spaces with elegance and state-of-the-art architecture. Every project we plan and deliver adheres to HMDA and RERA norms with quality craftsmanship and timely project delivery.",
    "Incorporated in 2012, Saanvi Infra Properties has established a strong reputation across Hyderabad's western residential corridors—delivering boutique and gated HMDA communities across Kokapet, Narsingi, Manchirevula, Puppalguda, Manikonda, and Alkapur Township."
  ],
  "vision": "To be a reputed property developer recognised for delivering sustainable and affordable living spaces with high standards of construction.",
  "mission": "To deliver living spaces on time with quality construction at competitive prices."
} as const;

export const servicesData = {
  "heroTitle": "Construction & Development Services",
  "heroSubtitle": "End-to-end residential development from land acquisition and architectural planning to handover.",
  "heroImage": "/images/pages/construction_hat_materials.jpg",
  "overviewLead": "At Saanvi Infra Properties, we deliver quality living spaces across Hyderabad—combining sound craftsmanship, transparent execution, and on-time completion. (Note: Legacy Services Tabs 2–5 contained Avada demo placeholder text and were replaced with the 6 verified pillars from the 2026 Company Profile.)",
  "pillars": [
    {
      "number": "01",
      "title": "Land Acquisition & Joint Development",
      "summary": "Identifying prime HMDA-zoned residential plots across Kokapet, Narsingi, Manchirevula, and Manikonda with clear title due diligence.",
      "highlights": [
        "Joint Development (JD) partnerships",
        "HMDA & TG-RERA compliance",
        "Prime West Hyderabad corridors"
      ]
    },
    {
      "number": "02",
      "title": "Planning & Architectural Design",
      "summary": "Collaborating with specialist Hyderabad architects for Vastu-compliant layouts, abundant ventilation, and natural light.",
      "highlights": [
        "Design G architects (Kondapur)",
        "Udbhava Architects (Habsiguda)",
        "Zero-common-wall / spacious floor plates"
      ]
    },
    {
      "number": "03",
      "title": "Construction & Project Management",
      "summary": "RCC framed structures built with red brick masonry and trusted national material partners for long-term durability.",
      "highlights": [
        "UltraTech / Bharathi / Penna Cement",
        "Radha & Shree TMT Steel",
        "Legrand, Finolex, Grohe, Jaquar & Schindler"
      ]
    },
    {
      "number": "04",
      "title": "Amenities & Facilities",
      "summary": "Thoughtful lifestyle and safety infrastructure tailored to both boutique enclaves and gated communities.",
      "highlights": [
        "Solar fencing, CCTV & intercom",
        "Power backup & water softeners",
        "Swimming pool & party lawn (Saanvi Altius)"
      ]
    },
    {
      "number": "05",
      "title": "Marketing & Sales Advisory",
      "summary": "Direct, transparent customer consultations, site visits, digital walkthroughs, and home-loan processing assistance.",
      "highlights": [
        "On-site engineer & sales guidance",
        "Downloadable floor plans & brochures",
        "WhatsApp & direct site-visit scheduling"
      ]
    },
    {
      "number": "06",
      "title": "Post-Sale & Handover Support",
      "summary": "Structured resident handover and ongoing support. TODO: Client to provide formal SLA/warranty documentation copy.",
      "highlights": [
        "On-time possession commitment",
        "Handover walkthroughs",
        "TODO: Add post-handover maintenance SLA details"
      ]
    }
  ],
  "jointDevTitle": "Do You Have Land for Development We Can Help With?",
  "jointDevDescription": "We partner with landowners across West Hyderabad for Joint Development (JD) residential projects—combining HMDA/TG-RERA expertise, trusted architectural partners, and over a decade of execution track record."
} as const;

export const contactData = {
  "heroTitle": "Have an Enquiry or Question?",
  "heroSubtitle": "Our construction and sales teams in Kokapet are on hand to schedule site visits, share floor plans, or discuss Joint Development."
} as const;

export type HomeData = typeof homeData & {
  stats: readonly StatMetric[];
  coreValues: readonly CoreValue[];
  testimonials: readonly Testimonial[];
};

export type ServicesData = typeof servicesData & {
  pillars: readonly ServicePillar[];
};
