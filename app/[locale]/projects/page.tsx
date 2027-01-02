import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ProjectCard } from '@/components/projects/project-card';
import { projects } from '@/lib/data';
import { IndexGuide } from '@/components/sections/index-guide';
import { ProductLinkSentence } from '@/components/seo/product-link-sentence';
import { PAGE_P1_LINK, PAGE_P2_LINK } from '@/lib/internal-links';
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
  const t = await getTranslations({ locale, namespace: 'projects' });
  return buildMetadata({
    title: t('title'),
    description: t('description'),
    path: '/projects',
    locale
  });
}

export default async function ProjectsPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('projects');
  const loc = locale as Locale;

  return (
    <div className="section-padding">
      <div className="container">
        <div className="mb-10">
          <h1 className="mb-3 text-3xl font-bold md:text-4xl">{t('h1')}</h1>
          <p className="mb-3 text-muted-foreground">
            {t('description')}
            {' '}
            <ProductLinkSentence slugs={PAGE_P1_LINK.projects} locale={loc} lead="See also" />
          </p>
          <p className="text-muted-foreground">
            <ProductLinkSentence slugs={PAGE_P2_LINK.projects} locale={loc} lead="Related products:" />
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              locale={loc}
              regionLabel={t('region')}
            />
          ))}
        </div>
      </div>
      <IndexGuide namespace="projects" />
      <IndexGuide namespace="projects" slot="guide2" />
    </div>
  );
}
