import type { Metadata } from 'next';
import { shortDescription, social } from '@/lib/seo';
import { notFound } from 'next/navigation';
import { INSIGHT_ARTICLES } from '@/data/insights';
import { InsightsPage } from '@/views/InsightsPage';

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => INSIGHT_ARTICLES.find((a) => a.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = find(slug);
  if (!article) notFound();
  return {
    title: article.title,
    description: shortDescription(article.summary),
    ...social(article.title, shortDescription(article.summary), `/og/blog-${article.slug}.jpg`, `/blogs/${article.slug}`),
    alternates: { canonical: `/blogs/${article.slug}` },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!find(slug)) notFound();
  return <InsightsPage />;
}
