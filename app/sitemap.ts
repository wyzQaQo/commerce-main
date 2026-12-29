import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/constants';
import { getAllProductSlugs, getAllBlogSlugs, blogPosts } from '@/lib/data';
import { getAllPillarSlugs } from '@/lib/pillars';

const locales = ['en', 'ru', 'es', 'it', 'id', 'ja', 'fr', 'de'] as const;

const staticPages = ['', '/products', '/projects', '/guides', '/blog', '/about', '/contact'];

/**
 * Build the `alternates.languages` map for one path including `x-default`.
 *
 * Next renders this as xhtml:link hreflang pairs in sitemap.xml, mirroring the
 * HTML <link rel="alternate" hreflang="..."> tags 1:1 with absolute HTTPS URLs.
 */
function languageAlternates(path: string) {
  return {
    languages: Object.fromEntries([
      ...locales.map((locale) => [locale, `${SITE_URL}/${locale}${path}`]),
      ['x-default', `${SITE_URL}/en${path}`]
    ]) as Record<(typeof locales)[number] | 'x-default', string>
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const page of staticPages) {
      entries.push({
        url: `${SITE_URL}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: page === '' ? 'weekly' : 'monthly',
        priority: page === '' ? 1 : 0.8,
        alternates: languageAlternates(page)
      });
    }

    for (const slug of getAllProductSlugs()) {
      const path = `/products/${slug}`;
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.9,
        alternates: languageAlternates(path)
      });
    }

    for (const slug of getAllPillarSlugs()) {
      const path = `/guides/${slug}`;
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.85,
        alternates: languageAlternates(path)
      });
    }

    for (const slug of getAllBlogSlugs()) {
      const post = blogPosts.find((p) => p.slug === slug);
      const path = `/blog/${slug}`;
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: post?.updatedAt
          ? new Date(post.updatedAt)
          : post?.publishedAt
            ? new Date(post.publishedAt)
            : new Date(),
        changeFrequency: 'weekly',
        priority: 0.7,
        alternates: languageAlternates(path)
      });
    }
  }

  return entries;
}
