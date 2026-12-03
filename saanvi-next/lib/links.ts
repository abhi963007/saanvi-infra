import { siteConfig } from "@/data/site";

export function buildWhatsAppUrl(projectName?: string): string {
  const base = `https://wa.me/${siteConfig.contacts.whatsappPrimary.e164}`;
  const text = projectName
    ? `Hello Saanvi Properties, I would like floor plans, RERA details, and availability for ${projectName}.`
    : siteConfig.contacts.whatsappPrimary.defaultText;
  return `${base}?text=${encodeURIComponent(text)}`;
}

export function formatSqftRange(sizes: number[]): string {
  if (!sizes.length) return "TODO: Size TBD";
  const sorted = [...sizes].sort((a, b) => a - b);
  if (sorted.length === 1) return `${sorted[0].toLocaleString("en-IN")} Sq.Ft.`;
  return `${sorted[0].toLocaleString("en-IN")} – ${sorted[sorted.length - 1].toLocaleString("en-IN")} Sq.Ft.`;
}
