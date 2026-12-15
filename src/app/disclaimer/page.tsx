import type { Metadata } from 'next';
import { social } from '@/lib/seo';
import { DisclaimerPage } from '@/views/LegalPage';

export const metadata: Metadata = {
  description: 'How to read the images, areas, prices and RERA details shown on the Saanvi Infra Properties website.',
  ...social('Disclaimer | Saanvi Infra Properties', 'How to read the images, areas, prices and RERA details shown on the Saanvi Infra Properties website.', '/og/about.jpg', '/disclaimer'),
  title: 'Disclaimer',
  alternates: { canonical: '/disclaimer' },
};

export default function Page() {
  return <DisclaimerPage />;
}
