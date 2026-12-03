export type ProjectStatus = "ongoing" | "completed";

export interface ProjectVideo {
  videoId: string;
  title: string;
  url: string;
  embedUrl: string;
  isShort: boolean;
  published?: string | null;
  views?: number | null;
  thumbnailPath: string;
  mappedProjectSlug?: string | null;
}

export interface Project {
  slug: string;
  legacyUrl: string;
  name: string;
  status: ProjectStatus;
  websiteBodyStatus: string | null;
  portalReraStatus: string;
  statusDiscrepancyNote: string | null;
  reraNumbers: string[];
  reraTodo: string | null;
  location: string;
  microMarket: string;
  propertyType: string;
  configurations: string[];
  configurationsText: string;
  unitSizesSqft: number[];
  blocksTowers: number | null;
  floors: string | null;
  totalUnits: number | null;
  plotArea: string | null;
  facing: string[];
  priceDisplay: string;
  priceTodo: string;
  possessionTimeline: string | null;
  possessionTodo: string | null;
  architect: string | null;
  heroSubtitle: string;
  description: string[];
  highlightsAmenities: string[];
  extraBrochureAmenities: string[];
  heroImage: string;
  images: string[];
  brochures: { label: string; path: string }[];
  relatedVideos: ProjectVideo[];
  todoNotes: string[];
}

export interface StatMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  todoNote?: string;
}

export interface CoreValue {
  title: string;
  description: string;
  icon: "shield" | "handshake" | "users" | "award";
}

export interface Testimonial {
  name: string;
  projectLabel: string;
  quote: string;
  photo: string | null;
}

export interface ServicePillar {
  number: string;
  title: string;
  summary: string;
  highlights: string[];
}

export interface PartnerBrand {
  name: string;
  category: string;
  logo: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export interface SiteConfig {
  brandName: string;
  websiteDisplayName: string;
  tagline: string;
  profileTagline: string;
  establishedYear: number;
  legalEntityNote: string;
  address: {
    hq: string;
    legacyMapAddress: string;
    mapSearchUrl: string;
    addressTodo: string;
  };
  contacts: {
    phones: string[];
    profilePhoneTodo: string;
    emails: string[];
    timingsFooter: string;
    timingsTodo: string;
    whatsappPrimary: {
      phone: string;
      e164: string;
      defaultText: string;
    };
    whatsappSecondary: {
      phone: string;
      e164: string;
    };
  };
  companyProfilePdf: string;
  ogImage: string;
  favicon: string;
  social: {
    facebook: string;
    instagram: string;
    youtube: string;
    youtubeHandle: string;
  };
  leadership: {
    founderName: string;
    founderRole: string;
    partnerName: string;
    partnerRole: string;
    architectPartners: {
      name: string;
      location: string;
      projects: string[];
    }[];
    teamTodo: string;
  };
  navigation: NavItem[];
}
