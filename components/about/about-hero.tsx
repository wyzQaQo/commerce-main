'use client';

import { CoastalHorizon } from '@/components/effects/coastal-horizon';
import { ProductLinkSentence } from '@/components/seo/product-link-sentence';
import { PAGE_P1_LINK, PAGE_P2_LINK } from '@/lib/internal-links';
import type { Locale } from '@/lib/types';

interface AboutHeroProps {
  founded: string;
  legalName: string;
  title: string;
  description: string;
  locale: Locale;
}

export function AboutHero({ founded, legalName, title, description, locale }: AboutHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-navy via-[#0c3d5c] to-sky-900 py-16 md:py-24">
      <CoastalHorizon />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(56,189,248,0.18),transparent_55%)]" />
      <div className="container relative z-10 max-w-screen-2xl">
        <div className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-sky-300/90">
          {founded}
        </div>
        <h1 className="mb-3 max-w-3xl text-3xl font-bold text-white md:text-5xl">{title}</h1>
        <p className="mb-3 max-w-2xl text-base text-white/75 md:text-lg">
          {description}
          {" "}
          <ProductLinkSentence
            slugs={PAGE_P1_LINK.about}
            locale={locale}
            lead="See also"
            linkClassName="font-medium text-sky-300 underline hover:text-white"
          />
        </p>
        <p className="mb-4 max-w-2xl text-base text-white/70 md:text-lg">
          <ProductLinkSentence
            slugs={PAGE_P2_LINK.about}
            locale={locale}
            lead="Related products:"
            linkClassName="font-medium text-sky-300 underline hover:text-white"
          />
        </p>
        <p className="text-sm font-medium text-sky-200/80">{legalName}</p>
      </div>
    </section>
  );
}
