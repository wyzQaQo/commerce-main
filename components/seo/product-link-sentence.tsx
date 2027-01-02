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
}

/**
 * "See also <localized product name>, <localized product name>." — appended
 * inside a paragraph. Anchors are the product's own localized name; slugs are
 * resolved against the product catalog so only real product pages are linked.
 */
export function ProductLinkSentence({
  slugs,
  locale,
  lead,
  linkClassName = 'font-medium text-brand-ocean hover:underline'
}: ProductLinkSentenceProps) {
  const targets = (slugs ?? [])
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  if (targets.length === 0) return null;

  return (
    <>
      {lead}{' '}
      {targets.map((p, i) => (
        <span key={p.id}>
          <Link href={`/products/${p.slug}`} className={linkClassName}>
            {getLocalized(p.name, locale)}
          </Link>
          {i < targets.length - 1 ? ', ' : '.'}
        </span>
      ))}
    </>
  );
}
