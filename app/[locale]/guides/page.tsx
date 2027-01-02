import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { getPillarBySlug, getAllPillarSlugs } from '@/lib/pillars';
import { buildMetadata } from '@/lib/metadata';
import { ProductLinkSentence } from '@/components/seo/product-link-sentence';
import { PAGE_P1_LINK, PAGE_P2_LINK } from '@/lib/internal-links';
import type { Locale } from '@/lib/types';

export function generateStaticParams() {
  return (['en', 'ru', 'es', 'it', 'id', 'ja', 'fr', 'de'] as Locale[]).map((locale) => ({ locale }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'products' });
  return buildMetadata({
    title: `${t('buyerGuides')} | PalmGrass Pro`,
    description:
      'Engineering buyer guides for synthetic thatch: coastal 140 mph hurricane Class-A HDPE systems, DIN 4102 B1 fire ratings and container import pricing.',
    path: '/guides',
    locale
  });
}

export default async function GuidesIndex({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('products');
  const loc = locale as Locale;
  const slugs = getAllPillarSlugs();

  return (
    <div className="section-padding">
      <div className="container max-w-screen-lg">
        <h1 className="mb-4 text-3xl font-bold md:text-4xl">{t('buyerGuides')}</h1>
        <p className="mb-3 text-lg text-muted-foreground">
          Technical buyer guides for commercial synthetic thatch roofing — coastal hurricane-rated Class-A HDPE systems, fire-retardant certifications and container import pricing.
          {' '}
          <ProductLinkSentence slugs={PAGE_P1_LINK.guides} locale={loc} lead="See also" />
        </p>
        <p className="mb-8 text-lg text-muted-foreground">
          <ProductLinkSentence slugs={PAGE_P2_LINK.guides} locale={loc} lead="Related products:" />
        </p>
        <ul className="space-y-4">
          {slugs.map((slug) => {
            const p = getPillarBySlug(slug)!;
            return (
              <li key={slug} className="rounded-xl border border-sky-100 bg-white p-5 shadow-card">
                <Link
                  href={`/guides/${slug}`}
                  className="text-lg font-semibold text-brand-navy hover:text-brand-ocean hover:underline"
                >
                  {p.h1}
                </Link>
                <p className="mt-1.5 text-sm text-muted-foreground">{p.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
