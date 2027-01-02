import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ProductsHero } from '@/components/products/products-hero';
import { ProductsListPanel } from '@/components/products/products-list-panel';
import { ProductsSidebar } from '@/components/products/products-sidebar';
import { IndexGuide } from '@/components/sections/index-guide';
import { ProductLinkSentence } from '@/components/seo/product-link-sentence';
import { PAGE_P1_LINK, PAGE_P2_LINK } from '@/lib/internal-links';
import { products } from '@/lib/data';
import { SITE_URL } from '@/lib/constants';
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
  const t = await getTranslations({ locale, namespace: 'products' });
  return buildMetadata({
    title: t('title'),
    description: t('description'),
    path: '/products',
    locale
  });
}

export default async function ProductsPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('products');
  const loc = locale as Locale;

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-sky-50/40 to-white">
      {/* NOTE: 产品链接已通过 ProductsListPanel 的 SSR 静态产品网格直出，不再在 Hero 顶部堆砌破坏视觉的纯文字链接墙；
          同时保留 ItemList 与 BreadcrumbList JSON-LD 结构化数据，确保搜索引擎完整索引全部 SKU。 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: t('h1'),
            description: t('description'),
            numberOfItems: products.length,
            itemListElement: products.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: p.name[loc] ?? p.name.en,
              url: `${SITE_URL}/${locale}/products/${p.slug}`
            }))
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: t('breadcrumbHome'), item: `${SITE_URL}/${locale}` },
              { '@type': 'ListItem', position: 2, name: t('h1'), item: `${SITE_URL}/${locale}/products` }
            ]
          })
        }}
      />

      {/* The H1 used to be the bare nav label "Products" ("Productos",
              "Продукция"), which gives a crawler no category signal at all. */}
      <ProductsHero
        title={t('h1')}
        description={t('description')}
        lead={<ProductLinkSentence slugs={PAGE_P2_LINK.products} locale={loc} lead="Related products:" variant="dark" />}
      >
        <ProductLinkSentence slugs={PAGE_P1_LINK.products} locale={loc} lead="Featured systems:" variant="dark" />
      </ProductsHero>

      <div className="container w-full max-w-screen-2xl py-10 md:py-14">
        <div className="flex w-full flex-col gap-8 xl:flex-row xl:items-start">
          <div className="min-w-0 flex-1">
            <ProductsListPanel items={products} locale={loc} />
          </div>
          <ProductsSidebar />
        </div>
      </div>
      <div className="pb-16">
        <IndexGuide namespace="products" />
        <IndexGuide namespace="products" slot="guide2" />
      </div>
    </div>
  );
}
