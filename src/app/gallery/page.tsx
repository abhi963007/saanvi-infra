import type { Metadata } from 'next';
import { social } from '@/lib/seo';
import { GalleryPage } from '@/views/GalleryPage';

export const metadata: Metadata = {
  description: 'Elevations, amenities and completed homes by Saanvi Infra Properties across Kokapet, Narsingi and Manchirevula.',
  ...social('Gallery | Saanvi Infra Properties', 'Elevations, amenities and completed homes by Saanvi Infra Properties across Kokapet, Narsingi and Manchirevula.', '/og/gallery.jpg', '/gallery'),
  title: 'Gallery',
  alternates: { canonical: '/gallery' },
};

export default function Page() {
  return <GalleryPage />;
}
