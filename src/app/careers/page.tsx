import type { Metadata } from 'next';
import { social } from '@/lib/seo';
import { CareersPage } from '@/views/CareersPage';

export const metadata: Metadata = {
  description: 'Join Saanvi Infra Properties in Kokapet, Hyderabad. Apply for roles in sales, site engineering, design, accounts and more.',
  ...social('Careers | Saanvi Infra Properties', 'Join Saanvi Infra Properties in Kokapet, Hyderabad. Apply for roles in sales, site engineering, design, accounts and more.', '/og/about.jpg', '/careers'),
  title: 'Careers',
  alternates: { canonical: '/careers' },
};

export default function Page() {
  return <CareersPage />;
}
