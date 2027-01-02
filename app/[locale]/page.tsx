import { getTranslations, setRequestLocale } from 'next-intl/server';
import { HeroCarousel } from '@/components/home/hero-carousel';
import { CompareScrollNarrative } from '@/components/home/compare-scroll-narrative';
import { CategoryGrid } from '@/components/home/category-grid';
import { StatsSection } from '@/components/home/stats-section';
import { FeaturedProducts } from '@/components/home/featured-products';
import { ProjectsSection } from '@/components/home/projects-section';
import { AboutSectionClient } from '@/components/home/about-section-client';
import { FaqSectionServer } from '@/components/faq/faq-section-server';
import { PillarLinks } from '@/components/layout/pillar-links';
import { buildMetadata } from '@/lib/metadata';
import type { Locale } from '@/lib/types';
import { routing } from '@/i18n/routing';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata' });
  return buildMetadata({
    title: t('title'),
    description: t('description'),
    path: '',
    locale,
    keywords: t('keywords')
  });
}

export default async function HomePage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const tProducts = await getTranslations('products');

  return (
    <>
      <HeroCarousel locale={loc} />
      <CompareScrollNarrative locale={loc} />
      <div className="cv-section">
        <CategoryGrid locale={loc} />
      </div>
      <div className="cv-section">
        <StatsSection locale={loc} />
      </div>
      <div className="cv-section">
        <FeaturedProducts locale={loc} />
      </div>
      <div className="cv-section">
        <ProjectsSection locale={loc} />
      </div>
      <div className="cv-section">
        <AboutSectionClient />
      </div>
      <div className="cv-section">
        <FaqSectionServer locale={loc} />
      </div>
      <section className="cv-section container my-16">
        <h2 className="mb-4 text-2xl font-bold">{tProducts('buyerGuides')}</h2>
        <PillarLinks locale={loc} />
      </section>
    </>
  );
}
