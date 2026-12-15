import type { Metadata } from 'next';
import { social } from '@/lib/seo';
import { ChannelPartnerPage } from '@/views/ChannelPartnerPage';

export const metadata: Metadata = {
  description: 'Register as a Saanvi Infra Properties channel partner and earn on Saanvi Altius and our other West Hyderabad projects.',
  ...social('Channel Partner Registration | Saanvi Infra Properties', 'Register as a Saanvi Infra Properties channel partner and earn on Saanvi Altius and our other West Hyderabad projects.', '/og/contact.jpg', '/channel-partner'),
  title: 'Channel Partner Registration',
  alternates: { canonical: '/channel-partner' },
};

export default function Page() {
  return <ChannelPartnerPage />;
}
