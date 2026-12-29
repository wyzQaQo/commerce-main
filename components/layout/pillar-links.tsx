import { Link } from '@/i18n/routing';
import { PILLARS } from '@/lib/pillars';
import type { Locale } from '@/lib/types';

const LABELS: Record<Locale, Record<string, string>> = {
  en: {
    'fire-retardant-thatch-treatment': 'Fire-Retardant Thatch Guide (B1 / Class A)',
    'coastal-hurricane-class-a-hdpe-thatch-guide': 'Coastal 140 mph Hurricane Class-A HDPE Guide',
    'thatch-roofing-price-south-africa': 'Synthetic Thatch Import Pricing Guide'
  },
  ru: {
    'fire-retardant-thatch-treatment': 'Огнезащитная солома (B1 / Class A)',
    'coastal-hurricane-class-a-hdpe-thatch-guide': 'Ураганостойкая HDPE-солома Class A (140 mph)',
    'thatch-roofing-price-south-africa': 'Цены на импорт соломенной кровли'
  },
  es: {
    'fire-retardant-thatch-treatment': 'Guía de paja ignífuga (B1 / Clase A)',
    'coastal-hurricane-class-a-hdpe-thatch-guide': 'Guía HDPE costera antihuracán Clase A (140 mph)',
    'thatch-roofing-price-south-africa': 'Guía de precios de importación de paja'
  },
  it: {
    'fire-retardant-thatch-treatment': 'Guida paglia ignifuga (B1 / Classe A)',
    'coastal-hurricane-class-a-hdpe-thatch-guide': 'Guida HDPE costiera anti-uragano Classe A (140 mph)',
    'thatch-roofing-price-south-africa': 'Prezzi di importazione coperture in paglia'
  },
  id: {
    'fire-retardant-thatch-treatment': 'Panduan Jerami Tahan Api (B1 / Kelas A)',
    'coastal-hurricane-class-a-hdpe-thatch-guide': 'Panduan HDPE Pesisir Tahan Badai Kelas A (140 mph)',
    'thatch-roofing-price-south-africa': 'Panduan Harga Impor Atap Jerami Sintetis'
  },
  ja: {
    'fire-retardant-thatch-treatment': '難燃合成茅葺きガイド（B1 / クラスA）',
    'coastal-hurricane-class-a-hdpe-thatch-guide': '沿岸耐台風クラスA HDPE茅葺き屋根ガイド',
    'thatch-roofing-price-south-africa': '合成茅葺き屋根の輸入価格ガイド'
  },
  fr: {
    'fire-retardant-thatch-treatment': 'Guide chaume ignifugé (B1 / Classe A)',
    'coastal-hurricane-class-a-hdpe-thatch-guide': 'Guide HDPE côtier anti-ouragan Classe A (140 mph)',
    'thatch-roofing-price-south-africa': 'Guide des prix d’importation de chaume'
  },
  de: {
    'fire-retardant-thatch-treatment': 'Leitfaden flammhemmendes Reet (B1 / Klasse A)',
    'coastal-hurricane-class-a-hdpe-thatch-guide': 'Leitfaden Sturm-HDPE-Reet Klasse A (140 mph)',
    'thatch-roofing-price-south-africa': 'Importpreise für synthetische Reetdächer'
  }
};

/**
 * Reusable pillar (conversion-hub) link block. Sits in the homepage hero area
 * and at the bottom of every product page so the two high-opportunity hub pages
 * receive site-wide internal links (blueprint internal-link matrix #2/#11/#29).
 */
export function PillarLinks({ locale }: { locale: Locale }) {
  const loc = locale as Locale;
  return (
    <ul className="flex flex-wrap gap-3" data-geo="pillar-hub-links">
      {PILLARS.map((p) => (
        <li key={p.slug}>
          <Link
            href={`/guides/${p.slug}`}
            className="text-sm font-semibold text-brand-navy hover:text-brand-ocean hover:underline"
          >
            {LABELS[loc][p.slug] ?? p.h1}
          </Link>
        </li>
      ))}
    </ul>
  );
}
