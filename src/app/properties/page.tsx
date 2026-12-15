import type { Metadata } from 'next';
import { social } from '@/lib/seo';
import { PropertiesPage } from '@/views/PropertiesPage';

export const metadata: Metadata = {
  description: 'Ongoing, upcoming and completed gated apartment projects by Saanvi Infra Properties in Kokapet, Narsingi and Manchirevula.',
  ...social('Projects | Saanvi Infra Properties', 'Ongoing, upcoming and completed gated apartment projects by Saanvi Infra Properties in Kokapet, Narsingi and Manchirevula.', '/og/projects.jpg', '/projects'),
  title: 'Projects',
  alternates: { canonical: '/properties' },
};

export default function Page() {
  return <PropertiesPage />;
}
