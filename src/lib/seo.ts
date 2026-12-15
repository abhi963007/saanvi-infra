import type { Metadata } from 'next';

/** Page-specific social tags (og:* and twitter:*) with a 1200x630 image. */
export function social(title: string, description: string, image: string, path: string): Pick<Metadata, 'openGraph' | 'twitter'> {
  const images = [{ url: image, width: 1200, height: 630, alt: title }];
  return {
    openGraph: { title, description, url: path, siteName: 'Saanvi Infra Properties', images, type: 'website', locale: 'en_IN' },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

/** Trim to at most `max` characters, ending on a full sentence where possible. */
export function shortDescription(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const sentences = clean.match(/[^.!?]+[.!?]+/g) || [];
  let out = '';
  for (const s of sentences) {
    if ((out + s).trim().length > max) break;
    out += s;
  }
  if (out.trim()) return out.trim();
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:\s—-]+$/, '') + '.';
}
