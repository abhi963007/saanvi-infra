import type { Metadata } from 'next';
import { social } from '@/lib/seo';
import { ContactPage } from '@/views/ContactPage';

export const metadata: Metadata = {
  description: 'Call, WhatsApp or visit Saanvi Infra Properties in Kokapet to ask about our apartments or book a site visit.',
  ...social('Contact Us | Saanvi Infra Properties', 'Call, WhatsApp or visit Saanvi Infra Properties in Kokapet to ask about our apartments or book a site visit.', '/og/contact.jpg', '/contact-us'),
  title: 'Contact Us',
  alternates: { canonical: '/contact-us' },
};

export default function Page() {
  return <ContactPage />;
}
