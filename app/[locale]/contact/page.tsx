import { getTranslations, setRequestLocale } from 'next-intl/server';
import { InquiryForm } from '@/components/inquiry-form';
import {
  CONTACT_ADDRESS,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  getWhatsAppUrl
} from '@/lib/constants';
import { buildMetadata } from '@/lib/metadata';
import { IndexGuide } from '@/components/sections/index-guide';
import { ProductLinkSentence } from '@/components/seo/product-link-sentence';
import { PAGE_P1_LINK, PAGE_P2_LINK } from '@/lib/internal-links';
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
  const t = await getTranslations({ locale, namespace: 'contact' });
  return buildMetadata({
    title: t('title'),
    description: t('description'),
    path: '/contact',
    locale
  });
}

export default async function ContactPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('contact');
  const loc = locale as Locale;

  return (
    <div className="section-padding">
      <div className="container grid gap-12 lg:grid-cols-2">
        <div>
          <h1 className="mb-3 text-3xl font-bold md:text-4xl">{t('h1')}</h1>
          <p className="mb-3 text-muted-foreground">
            {t('description')}
            {' '}
            <ProductLinkSentence slugs={PAGE_P1_LINK.contact} locale={loc} lead="See also" />
          </p>
          <p className="mb-8 text-muted-foreground">
            <ProductLinkSentence slugs={PAGE_P2_LINK.contact} locale={loc} lead="Related products:" />
          </p>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li>{CONTACT_ADDRESS}</li>
            <li>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-brand-ocean hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </li>
            <li>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-brand-ocean hover:underline"
              >
                WhatsApp: {CONTACT_PHONE}
              </a>
            </li>
          </ul>
        </div>
        <div className="rounded-xl border bg-white p-6 shadow-card">
          <InquiryForm />
        </div>
      </div>
      <IndexGuide namespace="contact" />
      <IndexGuide namespace="contact" slot="guide2" />
    </div>
  );
}
