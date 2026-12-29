'use client';

import { useTranslations } from 'next-intl';
import { Mail, MessageCircle, Send, X } from 'lucide-react';
import { Link } from '@/i18n/routing';
import {
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
  getWhatsAppUrl
} from '@/lib/constants';

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/**
 * Floating bottom-right quick inquiry control backed by the native HTML Popover API
 * (`popover="auto"`), giving light-dismiss and Escape handling with zero modal state library.
 */
export function WhatsAppFloat() {
  const t = useTranslations('whatsapp');
  const popoverId = 'quick-inquiry-popover';

  return (
    <>
      <button
        type="button"
        popoverTarget={popoverId}
        popoverTargetAction="toggle"
        className="fixed bottom-6 right-6 z-[9998] flex items-center gap-2.5 rounded-full bg-brand-navy pl-4 pr-5 py-3 text-white shadow-xl ring-2 ring-[#25D366]/80 transition-transform duration-200 hover:scale-105 hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ocean"
        aria-label={t('tooltip')}
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-white">
          <WhatsAppIcon className="h-4 w-4" />
        </span>
        <span className="text-sm font-semibold">{t('quickTitle')}</span>
      </button>

      <div
        id={popoverId}
        popover="auto"
        role="dialog"
        aria-label={t('quickTitle')}
        className="mwg-inquiry-popover w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-sky-200/80 bg-white p-5 text-brand-navy shadow-2xl"
      >
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-ocean">
              100Tiki · PalmGrass Pro
            </p>
            <p className="text-base font-bold text-brand-navy">{t('quickTitle')}</p>
          </div>
          <button
            type="button"
            popoverTarget={popoverId}
            popoverTargetAction="hide"
            aria-label={t('closeLabel')}
            className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-brand-navy"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mb-4 text-xs leading-relaxed text-muted-foreground">
          {t('quickSubtitle')}
        </p>

        <div className="space-y-2.5">
          <a
            href={getWhatsAppUrl(t('defaultMessage'))}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1fb857]"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            <span className="min-w-0 flex-1">
              <span className="block leading-tight">WhatsApp</span>
              <span className="block text-xs font-normal text-white/90">
                {WHATSAPP_DISPLAY}
              </span>
            </span>
          </a>

          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Synthetic%20Thatch%20FOB%20Inquiry`}
            className="flex items-center gap-3 rounded-xl border border-sky-200 bg-sky-50/70 px-4 py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-sky-100/80"
          >
            <Mail className="h-5 w-5 shrink-0 text-brand-ocean" />
            <span className="min-w-0 flex-1 truncate">
              <span className="block leading-tight">{t('emailDirect')}</span>
              <span className="block truncate text-xs font-normal text-muted-foreground">
                {CONTACT_EMAIL}
              </span>
            </span>
          </a>

          <Link
            href="/contact"
            className="flex items-center justify-center gap-2 rounded-xl bg-brand-navy px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
          >
            <Send className="h-3.5 w-3.5" />
            <span>{t('openRfq')}</span>
          </Link>
        </div>

        <p className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <MessageCircle className="h-3.5 w-3.5 shrink-0 text-brand-ocean" />
          <span>{t('responseSla')}</span>
        </p>
      </div>
    </>
  );
}
