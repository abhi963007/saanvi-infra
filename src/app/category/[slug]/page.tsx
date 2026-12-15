import type { Metadata } from 'next';
import { social } from '@/lib/seo';
import { notFound } from 'next/navigation';
import { PropertiesPage } from '@/views/PropertiesPage';

type Props = { params: Promise<{ slug: string }> };

const CATEGORIES: Record<string, string> = {
  ongoing: 'Ongoing',
  upcoming: 'Upcoming',
  completed: 'Completed',
  'villas-ongoing': 'Ongoing',
  apartments: 'Ongoing',
  'villas-upcoming': 'Upcoming',
  'plots-coming-soon': 'Upcoming',
  'villas-completed': 'Completed',
};

const find = (slug: string) => (Object.hasOwn(CATEGORIES, slug) ? CATEGORIES[slug] : undefined);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const label = find(slug);
  if (!label) notFound();
  return {
    title: `${label} Projects`,
    description: `${label} gated apartment projects by Saanvi Infra Properties in Kokapet, Narsingi and Manchirevula, Hyderabad.`,
    ...social(`${label} Projects | Saanvi Infra Properties`, `${label} gated apartment projects by Saanvi Infra Properties in Kokapet, Narsingi and Manchirevula, Hyderabad.`, '/og/projects.jpg', `/category/${label.toLowerCase()}`),
    alternates: { canonical: `/category/${label.toLowerCase()}` },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!find(slug)) notFound();
  return <PropertiesPage />;
}
