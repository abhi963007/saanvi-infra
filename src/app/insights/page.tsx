import type { Metadata } from 'next';
import { social } from '@/lib/seo';
import { InsightsPage } from '@/views/InsightsPage';

export const metadata: Metadata = {
  description: 'Guides on Kokapet and Narsingi real estate, TG-RERA checks for homebuyers, and updates on Saanvi Infra Properties projects.',
  ...social('Blogs & Real Estate Articles | Saanvi Infra Properties', 'Guides on Kokapet and Narsingi real estate, TG-RERA checks for homebuyers, and updates on Saanvi Infra Properties projects.', '/og/blogs.jpg', '/blogs'),
  title: 'Blogs & Real Estate Articles',
  alternates: { canonical: '/blogs' },
};

export default function Page() {
  return <InsightsPage />;
}
