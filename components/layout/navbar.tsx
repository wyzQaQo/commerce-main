'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Menu, X } from 'lucide-react';
import { Link, usePathname } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { QuoteButton } from '@/components/rfq/quote-button';
import { SITE_NAME } from '@/lib/constants';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '/', key: 'home' },
  { href: '/products', key: 'products' },
  { href: '/projects', key: 'projects' },
  { href: '/blog', key: 'blog' },
  { href: '/about', key: 'about' },
  { href: '/contact', key: 'contact' }
] as const;

const LOCALE_OPTIONS = [
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
  { code: 'fr', label: 'FR' },
  { code: 'de', label: 'DE' },
  { code: 'it', label: 'IT' },
  { code: 'ja', label: '日本語' },
  { code: 'id', label: 'ID' },
  { code: 'ru', label: 'RU' }
] as const;

export function Navbar() {
  const t = useTranslations('nav');
  const activeLocale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-navy/95 text-white backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-bold">
          <img
            src="/logo.svg"
            alt="100Tiki synthetic thatch logo"
            width={34}
            height={34}
            className="h-8 w-8 shrink-0"
          />
          <span className="text-lg text-brand-ocean">{SITE_NAME}</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-brand-ocean',
                pathname === link.href && 'text-brand-ocean'
              )}
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <nav aria-label="Language switcher" className="flex items-center gap-0.5 rounded-md border border-white/15 bg-white/5 p-0.5 text-xs">
            {LOCALE_OPTIONS.map((loc) => (
              <Link
                key={loc.code}
                href={pathname}
                locale={loc.code}
                hrefLang={loc.code}
                aria-current={activeLocale === loc.code ? 'true' : undefined}
                className={cn(
                  'rounded px-2 py-1 font-medium transition-colors',
                  activeLocale === loc.code
                    ? 'bg-brand-ocean text-white'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                )}
              >
                {loc.label}
              </Link>
            ))}
          </nav>
          <QuoteButton variant="gold" size="sm" label={t('getQuote')} />
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-brand-navy px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  'text-sm font-medium',
                  pathname === link.href && 'text-brand-ocean'
                )}
              >
                {t(link.key)}
              </Link>
            ))}
            <div className="mt-1 flex flex-wrap gap-1.5 border-t border-white/10 pt-3 text-xs">
              {LOCALE_OPTIONS.map((loc) => (
                <Link
                  key={loc.code}
                  href={pathname}
                  locale={loc.code}
                  hrefLang={loc.code}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'rounded border px-2.5 py-1 font-medium',
                    activeLocale === loc.code
                      ? 'border-brand-ocean bg-brand-ocean text-white'
                      : 'border-white/20 text-white/80 hover:bg-white/10'
                  )}
                >
                  {loc.label}
                </Link>
              ))}
            </div>
            <QuoteButton variant="gold" size="sm" label={t('getQuote')} className="mt-2 w-full" />
          </nav>
        </div>
      )}
    </header>
  );
}
