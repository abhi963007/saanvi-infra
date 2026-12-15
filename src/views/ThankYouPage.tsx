'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { PageBannerSection } from '../components/PageBannerSection';
import { useWebflowPage } from '../hooks/useWebflowPage';
import { PAGE_META, SAANVI_CONTACT } from '../types/site';

const MESSAGES: Record<string, string> = {
  careers: 'Your application has been received. Our team will contact you if your profile matches an opening.',
  'channel-partner': 'Your channel partner registration has been received. Our team will be in touch shortly.',
};

export function ThankYouPage() {
  useWebflowPage(PAGE_META.contact.wfPage, 'Thank You - Saanvi Infra Properties');
  const form = useSearchParams().get('form') || 'contact';
  const text = MESSAGES[form] || 'Your enquiry has been received. Our advisory team will call you back shortly.';

  return (
    <>
      <Navbar />
      <PageBannerSection title="Thank You" subtitle={text} />
      <section className="section thank-you-section">
        <div className="thank-you-inner">
          <p>
            Need a quicker answer? Call <a href={SAANVI_CONTACT.phoneSecondaryHref}>{SAANVI_CONTACT.phoneSecondary}</a> or{' '}
            <a href={SAANVI_CONTACT.whatsappPrimary} target="_blank" rel="noreferrer">message us on WhatsApp</a>.
          </p>
          <div className="thank-you-actions">
            <Link href="/projects" className="prop-detail__btn-primary">View Projects</Link>
            <Link href="/" className="prop-detail__btn-secondary">Back to Home</Link>
          </div>
        </div>
      </section>
      <Footer variant="base" wfPageId={PAGE_META.contact.wfPage} />
    </>
  );
}
