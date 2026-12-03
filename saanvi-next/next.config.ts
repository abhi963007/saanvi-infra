import type { NextConfig } from "next";

const legacyProjectRedirects: Array<{ source: string; destination: string }> = [
  {
    source: "/portfolio-items/saanvi-altius-gated-community-3bhk-luxury-apartments-in-kokapet-hyderabad",
    destination: "/projects/saanvi-altius",
  },
  {
    source: "/portfolio-items/saanvi-avigna-homes-exclusive-3bhk-luxury-apartments-in-manchirevula-narsingi-hyderabad",
    destination: "/projects/saanvi-avigna-homes",
  },
  {
    source: "/portfolio-items/saanvi-altrix-homes-exclusive-3bhk-luxury-apartments-in-machirevula-narsingi-hyderabad",
    destination: "/projects/saanvi-altrix-homes",
  },
  {
    source: "/portfolio-items/saanvi-anvaya-homes-exclusive-3bhk-luxury-apartments-in-kokapet-hyderabad",
    destination: "/projects/saanvi-anvaya-homes",
  },
  {
    source: "/portfolio-items/saanvi-antalya-homes-exclusive-3bhk-luxury-apartments-in-kokapet-narsingi-hyderabad",
    destination: "/projects/saanvi-antalya-homes",
  },
  {
    source: "/portfolio-items/saanvi-arena-homes-exclusive-3bhk-luxury-apartments-in-appa-junction-hyderabad",
    destination: "/projects/saanvi-arena-homes",
  },
  {
    source: "/portfolio-items/saanvi-ayla-homes-luxury-3bhk-apartments-in-puppalguda-hyderabad-telangana",
    destination: "/projects/saanvi-ayla-homes",
  },
  {
    source: "/portfolio-items/saanvi-aurora-homes-2bhk-and-3bhk-apartments-in-manchirevula-narsingi-hyderabad",
    destination: "/projects/saanvi-aurora-homes",
  },
  {
    source: "/portfolio-items/saanvi-ambience-homes-exclusive-3bhk-luxury-apartments-in-manikonda-hyderabad",
    destination: "/projects/saanvi-ambience-homes",
  },
  {
    source: "/portfolio-items/saanvi-aranya-homes-3bhk-luxury-apartments-in-alkapur-township-manikonda-hyderabad",
    destination: "/projects/saanvi-aranya-homes",
  },
  {
    source: "/portfolio-items/saanvi-sri-nilayam-3bhk-premium-luxury-apartments-in-kokapet",
    destination: "/projects/saanvi-sri-nilayam",
  },
  {
    source: "/portfolio-items/saanvi-athena-homes-2bhk-3bhk-luxury-apartments-in-alkapur-township-manikonda-hyderabad",
    destination: "/projects/saanvi-athena-homes",
  },
  {
    source: "/portfolio-items/saanvi-auroville-homes",
    destination: "/projects/saanvi-auroville-homes",
  },
  {
    source: "/portfolio-items/saanvi-aura-homes",
    destination: "/projects/saanvi-aura-homes",
  },
  {
    source: "/portfolio-items/saanvi-advaitha",
    destination: "/projects/saanvi-advaitha",
  },
  {
    source: "/portfolio-items/saanvi-aurelia-narsingi-hyderabad",
    destination: "/projects/saanvi-aurelia",
  },
  {
    source: "/portfolio-items/saanvi-aastha",
    destination: "/projects/saanvi-aastha",
  },
  {
    source: "/portfolio-items/saanvi-avasa",
    destination: "/projects/saanvi-avasa",
  },
  {
    source: "/portfolio-items/saanvi-silver-springs",
    destination: "/projects/saanvi-silver-springs",
  },
  {
    source: "/portfolio-items/saanvi-harmony",
    destination: "/projects/saanvi-harmony",
  },
  {
    source: "/portfolio-items/saanvi-sparrow-nest",
    destination: "/projects/saanvi-sparrow-nest",
  },
];

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/ongoing-projects-by-saanvi-infra-properties-premium-2bhk-and-3bhk-flats-in-hyderabad",
        destination: "/projects/ongoing",
        permanent: true,
      },
      {
        source: "/completed-projects-by-saanvi-infra-properties-premium-2bhk-and-3bhk-flats-in-hyderabad",
        destination: "/projects/completed",
        permanent: true,
      },
      {
        source: "/portfolio_category/ongoing",
        destination: "/projects/ongoing",
        permanent: true,
      },
      {
        source: "/portfolio_category/completed",
        destination: "/projects/completed",
        permanent: true,
      },
      {
        source: "/enquire-now",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/contact-us",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/get-quote",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/launch",
        destination: "/",
        permanent: true,
      },
      {
        source: "/sample-page",
        destination: "/",
        permanent: true,
      },
      {
        source: "/construction-articles",
        destination: "/projects",
        permanent: true,
      },
      ...legacyProjectRedirects.map((item) => ({
        ...item,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
