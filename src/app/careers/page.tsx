import type { Metadata } from 'next';
import { CareersPage } from '@/views/CareersPage';

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Join Saanvi Infra Properties in Kokapet, Hyderabad. Apply for roles in sales, site engineering, design, accounts and more.',
  alternates: { canonical: '/careers' },
};

export default function Page() {
  return <CareersPage />;
}
