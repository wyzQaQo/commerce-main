import { Link } from '@/i18n/routing';
import { getLocalized, getProductBySlug } from '@/lib/data';
import type { Locale } from '@/lib/types';

interface ProductLinkSentenceProps {
  /** Slugs from lib/internal-links (PAGE_P1_LINK / PAGE_P2_LINK). */
  slugs: string[] | undefined;
  locale: Locale;
  /** Leading words: "See also", "Compare with", "Related products:". */
  lead: string;
  /** Overrides the link colour for dark hero backgrounds. */
  linkClassName?: string;
  /** Visual presentation style matching light or dark surfaces. */
  variant?: 'light' | 'dark' | 'inline';
}

/**
 * 渲染产品内链（保持在 <p> 段落内的合法行内元素结构，兼顾 SEO 爬虫权重与精致胶囊标签视觉）。
 */
export function ProductLinkSentence({
  slugs,
  locale,
  lead,
  linkClassName,
  variant
}: ProductLinkSentenceProps) {
  const targets = (slugs ?? [])
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  if (targets.length === 0) return null;

  // 若调用方传入了暗底浅色类名，自动识别为 dark 胶囊样式
  const resolvedVariant =
    variant ??
    (linkClassName && (linkClassName.includes('text-sky-300') || linkClassName.includes('text-white'))
      ? 'dark'
      : 'light');

  if (resolvedVariant === 'inline') {
    const cls = linkClassName ?? 'font-medium text-brand-ocean hover:underline';
    return (
      <>
        {lead}{' '}
        {targets.map((p, i) => (
          <span key={p.id}>
            <Link href={`/products/${p.slug}`} className={cls}>
              {getLocalized(p.name, locale)}
            </Link>
            {i < targets.length - 1 ? ', ' : '.'}
          </span>
        ))}
      </>
    );
  }

  const isDark = resolvedVariant === 'dark';
  const leadCls = isDark
    ? 'text-[11px] font-semibold uppercase tracking-wider text-sky-200/80'
    : 'text-[11px] font-semibold uppercase tracking-wider text-slate-500';
  const pillCls = isDark
    ? 'inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-sky-100 backdrop-blur-sm transition-colors hover:border-sky-300/60 hover:bg-white/20 hover:text-white'
    : 'inline-flex items-center rounded-full border border-sky-200/80 bg-sky-50/80 px-3 py-1 text-xs font-medium text-brand-navy transition-colors hover:border-brand-ocean/50 hover:bg-sky-100 hover:text-brand-ocean';

  return (
    <span className="mt-3 flex flex-wrap items-center gap-2">
      <span className={leadCls}>{lead}</span>
      {targets.map((p) => (
        <Link key={p.id} href={`/products/${p.slug}`} className={pillCls}>
          {getLocalized(p.name, locale)}
        </Link>
      ))}
    </span>
  );
}
