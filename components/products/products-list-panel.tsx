'use client';

import { Suspense } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { CategoryTabs } from '@/components/products/category-tabs';
import { ProductGridLayout } from '@/components/products/product-grid-layout';
import { ProductCard } from '@/components/product-card';
import { categories, getLocalized } from '@/lib/data';
import type { Locale, Product } from '@/lib/types';

interface ProductsListPanelProps {
  items: Product[];
  locale: Locale;
}

/**
 * 服务端静态兜底网格：在 Suspense 因 useSearchParams 回退到 SSR HTML 时，
 * 直接输出真实的分类标签与完整产品卡片网格，确保搜索引擎抓取全部产品链接且首屏无骨架闪烁。
 */
function StaticProductsFallback({ items, locale }: ProductsListPanelProps) {
  const t = useTranslations('products');

  return (
    <div className="space-y-6">
      <div className="rounded-xl border bg-gradient-to-r from-sky-50/80 to-white p-4 shadow-sm">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {t('filterCategory')}
        </p>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/products"
            className="rounded-full bg-brand-ocean px-4 py-2 text-sm font-medium text-white"
          >
            {t('allCategories')}
          </Link>
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/products?category=${c.slug}`}
              className="rounded-full px-4 py-2 text-sm font-medium text-brand-navy transition-colors hover:bg-secondary"
            >
              {getLocalized(c.name, locale)}
            </Link>
          ))}
        </div>
      </div>

      {items.length === 0 ? (
        <p className="py-20 text-center text-muted-foreground">{t('noResults')}</p>
      ) : (
        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 min-[1400px]:grid-cols-3">
          {items.map((product) => (
            <div key={product.id}>
              <ProductCard product={product} locale={locale} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ProductsListPanelInner({ items, locale }: ProductsListPanelProps) {
  const t = useTranslations('products');

  return (
    <div className="space-y-6">
      <div className="rounded-xl border bg-gradient-to-r from-sky-50/80 to-white p-4 shadow-sm">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {t('filterCategory')}
        </p>
        <CategoryTabs locale={locale} />
      </div>

      {items.length === 0 ? (
        <p className="py-20 text-center text-muted-foreground">{t('noResults')}</p>
      ) : (
        <ProductGridLayout items={items} locale={locale} />
      )}
    </div>
  );
}

export function ProductsListPanel(props: ProductsListPanelProps) {
  return (
    <Suspense fallback={<StaticProductsFallback {...props} />}>
      <ProductsListPanelInner {...props} />
    </Suspense>
  );
}
