import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PROPERTIES_DATA, findPropertyBySlug, type PropertyItem } from '@/data/saanviProjects';
import { shortDescription, social } from '@/lib/seo';
import { PropertiesPage } from '@/views/PropertiesPage';
import { JsonLd } from '@/components/JsonLd';

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => findPropertyBySlug(slug);

// Pre-build every project page so "View Details" opens instantly instead of
// waiting for a server render (slow first clicks looked like a dead button).
export function generateStaticParams() {
  return PROPERTIES_DATA.flatMap((p) => [p.slug, ...(p.aliases ?? [])]).map((slug) => ({ slug }));
}

/** Unique summary of 155 characters or fewer, ending on a full sentence. */
function projectDescription(item: PropertyItem): string {
  const facts = [item.rooms, item.sqft].filter(Boolean).join(', ');
  const parts = [
    `${item.name} in ${item.location}${facts ? `: ${facts}` : ''}.`,
    `${item.handover}.`,
    item.rera && item.rera.startsWith('TG-RERA') ? `${item.rera.replace(' · ', ', ')}.` : '',
  ].filter(Boolean);
  let out = '';
  for (const p of parts) {
    if ((out + ' ' + p).trim().length > 155) break;
    out = (out + ' ' + p).trim();
  }
  return out || shortDescription(item.overview);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = find(slug);
  if (!item) notFound();
  const description = projectDescription(item);
  const image = item.slides.length ? `/og/${item.slug}.jpg` : '/og/coming-soon.jpg';
  return {
    title: `${item.name} — ${item.location}`,
    description,
    alternates: { canonical: `/property/${item.slug}` },
    ...social(`${item.name} — ${item.location}`, description, image, `/property/${item.slug}`),
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const item = find(slug);
  if (!item) notFound();
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://saanviproperties.com';
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
            { '@type': 'ListItem', position: 2, name: 'Projects', item: `${base}/projects` },
            { '@type': 'ListItem', position: 3, name: item.name, item: `${base}/property/${item.slug}` },
          ],
        }}
      />
      <PropertiesPage />
    </>
  );
}
