import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PROPERTIES_DATA, findPropertyBySlug } from '@/data/saanviProjects';
import { PropertiesPage } from '@/views/PropertiesPage';

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => findPropertyBySlug(slug);

// Pre-build every project page so "View Details" opens instantly instead of
// waiting for a server render (slow first clicks looked like a dead button).
export function generateStaticParams() {
  return PROPERTIES_DATA.flatMap((p) => [p.slug, ...(p.aliases ?? [])]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = find(slug);
  if (!item) notFound();
  return {
    title: `${item.name} — ${item.location}`,
    description: item.overview.slice(0, 160),
    alternates: { canonical: `/property/${item.slug}` },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!find(slug)) notFound();
  return <PropertiesPage />;
}
