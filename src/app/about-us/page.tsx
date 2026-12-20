import type { Metadata } from 'next';
import { social } from '@/lib/seo';
import { AboutPage } from '@/views/AboutPage';

export const metadata: Metadata = {
  description: 'Saanvi Infra Properties has built gated apartment communities in Kokapet, Narsingi and Manchirevula since 2012, with 20+ projects delivered.',
  ...social('About Us | Saanvi Infra Properties', 'Saanvi Infra Properties has built gated apartment communities in Kokapet, Narsingi and Manchirevula since 2012, with 20+ projects delivered.', '/og/about.jpg', '/about-us'),
  title: 'About Us',
  alternates: { canonical: '/about-us' },
};

export default function Page() {
  return <AboutPage />;
}
