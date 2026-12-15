import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ThankYouPage } from '@/views/ThankYouPage';

export const metadata: Metadata = {
  title: 'Thank You',
  description: 'Thank you for contacting Saanvi Infra Properties. Our team will get back to you shortly.',
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <Suspense>
      <ThankYouPage />
    </Suspense>
  );
}
