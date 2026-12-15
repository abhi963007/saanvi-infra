import type { Metadata } from 'next';
import { social } from '@/lib/seo';
import { PrivacyPolicyPage } from '@/views/LegalPage';

export const metadata: Metadata = {
  description: 'How Saanvi Infra Properties collects, uses and protects the details you share through our website forms.',
  ...social('Privacy Policy | Saanvi Infra Properties', 'How Saanvi Infra Properties collects, uses and protects the details you share through our website forms.', '/og/contact.jpg', '/privacy-policy'),
  title: 'Privacy Policy',
  alternates: { canonical: '/privacy-policy' },
};

export default function Page() {
  return <PrivacyPolicyPage />;
}
