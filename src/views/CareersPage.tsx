'use client';

import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { PageBannerSection } from '../components/PageBannerSection';
import { useWebflowPage } from '../hooks/useWebflowPage';
import { CareersFormSection } from '../sections/careers/CareersFormSection';
import { PAGE_META } from '../types/site';

export function CareersPage() {
  useWebflowPage(PAGE_META.contact.wfPage, 'Careers - Saanvi Infra Properties');

  return (
    <>
      <Navbar />
      <PageBannerSection title="Careers" />
      <CareersFormSection />
      <Footer variant="base" wfPageId={PAGE_META.contact.wfPage} />
    </>
  );
}
