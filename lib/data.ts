import categoriesData from '@/data/categories.json';
import productsData from '@/data/products.json';
import projectsData from '@/data/projects.json';
import blogData from '@/data/blog.json';
import heroData from '@/data/hero.json';
import statsData from '@/data/stats.json';
import faqData from '@/data/faq.json';
import aboutData from '@/data/about.json';
import {
  DEFAULT_PACKAGING,
  PACKAGING_BY_CATEGORY
} from './shipping';
import type {
  BlogPost,
  Category,
  FaqItem,
  AboutContent,
  HeroSlide,
  Locale,
  PackagingSpec,
  Product,
  Project,
  StatItem
} from './types';

export const categories = categoriesData as Category[];
export const products = (productsData as Partial<Product>[]).map((p) =>
  enrichProduct(p as Product)
);
export const projects = projectsData as Project[];
export const blogPosts = blogData as BlogPost[];
export const heroSlides = heroData as HeroSlide[];
export const stats = statsData as StatItem[];
export const faqItems = faqData as FaqItem[];
export const aboutContent = aboutData as AboutContent;

function enrichProduct(p: Partial<Product> & Pick<Product, 'id' | 'slug' | 'sku' | 'name' | 'description' | 'shortDescription' | 'categoryId' | 'brand' | 'priceMin' | 'priceMax' | 'images' | 'specs'>): Product {
  const packaging =
    p.packaging ??
  PACKAGING_BY_CATEGORY[p.categoryId] ??
    DEFAULT_PACKAGING;

  return {
    ...p,
    packaging,
    installationGuide: p.installationGuide ?? defaultInstallationGuide(),
    certifications:
      p.certifications && p.certifications.length > 0
        ? p.certifications
        : defaultCertifications()
  } as Product;
}

function defaultInstallationGuide(): Product['installationGuide'] {
  return {
    en: `## Installation Overview\n\n1. Ensure roof pitch is 25°–45° for optimal drainage.\n2. Install battens at 30 cm centers perpendicular to rafters.\n3. Fix tiles with marine-grade stainless screws; overlap rows by 12 cm.\n4. Seal ridge caps with UV-resistant adhesive and stainless clips.\n\nFull PDF drawings available upon order confirmation.`,
    ru: `## Обзор монтажа\n\n1. Обеспечьте уклон кровли 25°–45° для эффективного водоотвода.\n2. Установите обрешётку с шагом 30 см перпендикулярно стропилам.\n3. Крепите панели саморезами из нержавеющей стали с нахлёстом 12 см.\n4. Герметизируйте коньковые элементы UV-стойким клеем и клипсами.\n\nПолные PDF-чертежи предоставляются после подтверждения заказа.`,
    es: `## Resumen de instalación\n\n1. Asegure una pendiente de cubierta de 25°–45° para un drenaje óptimo.\n2. Instale rastreles cada 30 cm perpendiculares a las vigas.\n3. Fije los paneles con tornillos de acero inoxidable con solape de 12 cm.\n4. Selle las cumbreras con adhesivo resistente a los rayos UV.\n\nPlanos técnicos en PDF disponibles al confirmar el pedido.`,
    it: `## Panoramica dell'installazione\n\n1. Assicurare una pendenza del tetto di 25°–45° per un drenaggio ottimale.\n2. Installare listelli ogni 30 cm perpendicolarmente alle travi.\n3. Fissare i pannelli con viti in acciaio inox e sovrapposizione di 12 cm.\n4. Sigillare i colmi con adesivo resistente ai raggi UV.\n\nDisegni tecnici in PDF disponibili alla conferma d'ordine.`,
    id: `## Ringkasan Pemasangan\n\n1. Pastikan kemiringan atap 25°–45° untuk drainase optimal.\n2. Pasang reng dengan jarak 30 cm tegak lurus terhadap kaso.\n3. Kencangkan panel dengan sekrup baja tahan karat dan tumpang tindih 12 cm.\n4. Rapatkan bubungan dengan perekat tahan UV dan klip baja tahan karat.\n\nGambar kerja PDF lengkap disediakan setelah konfirmasi pesanan.`,
    ja: `## 施工概要\n\n1. 排水性を確保するため、屋根勾配は25°〜45°に設定します。\n2. 垂木に直交する形で30cm間隔に胴縁を設置します。\n3. ステンレス製ビスでパネルを固定し、上下12cm重ねて施工します。\n4. 棟カバーは耐UV接着剤とステンレスクリップで確実に固定します。\n\nご注文確定後、詳細なPDF施工図面をご提供いたします。`,
    fr: `## Aperçu de la pose\n\n1. Prévoir une pente de toiture de 25° à 45° pour un drainage optimal.\n2. Poser des liteaux tous les 30 cm perpendiculairement aux chevrons.\n3. Fixer les panneaux avec des vis en acier inoxydable (recouvrement de 12 cm).\n4. Étanchéifier le faîtage avec une colle résistante aux UV.\n\nPlans PDF complets fournis dès la confirmation de commande.`,
    de: `## Montageübersicht\n\n1. Sorgen Sie für eine Dachneigung von 25°–45° für optimalen Wasserablauf.\n2. Montieren Sie Dachlatten im Abstand von 30 cm quer zu den Sparren.\n3. Befestigen Sie die Paneele mit Edelstahlschrauben bei 12 cm Überlappung.\n4. Dichten Sie Firstelemente mit UV-beständigem Kleber und Edelstahlclips ab.\n\nVollständige PDF-Montagezeichnungen erhalten Sie mit der Auftragsbestätigung.`
  };
}

function defaultCertifications(): Product['certifications'] {
  return [
    {
      id: 'cert-b1',
      title: {
        en: 'Fire-Retardant Class B1 / Class A Options',
        ru: 'Огнестойкость класса B1 / опция Class A',
        es: 'Ignífugo Clase B1 / opción Clase A',
        it: 'Ignifugo Classe B1 / opzione Classe A',
        id: 'Tahan Api Kelas B1 / Opsi Kelas A',
        ja: '難燃グレード B1 / クラスA仕様対応',
        fr: 'Ignifugé Classe B1 / option Classe A',
        de: 'Brandschutzklasse B1 / Option Klasse A'
      },
      description: {
        en: 'DIN 4102-1 Class B1 and ASTM E84 Class A / UL 94 V-0 batch test reports available for commercial resort approvals.',
        ru: 'Протоколы испытаний DIN 4102-1 B1 и ASTM E84 Class A / UL 94 V-0 доступны для коммерческих курортных проектов.',
        es: 'Informes de ensayo DIN 4102-1 B1 y ASTM E84 Clase A / UL 94 V-0 disponibles para proyectos hoteleros.',
        it: 'Rapporti di prova DIN 4102-1 Classe B1 e ASTM E84 Classe A / UL 94 V-0 disponibili per resort commerciali.',
        id: 'Laporan uji DIN 4102-1 Kelas B1 serta ASTM E84 Kelas A / UL 94 V-0 tersedia untuk proyek resor komersial.',
        ja: '商業リゾート案件向けに DIN 4102-1 クラスB1 および ASTM E84 クラスA / UL 94 V-0 のバッチ試験報告書をご用意しています。',
        fr: 'Rapports d’essai DIN 4102-1 Classe B1 et ASTM E84 Classe A / UL 94 V-0 disponibles pour les projets hôteliers.',
        de: 'Prüfberichte nach DIN 4102-1 Klasse B1 sowie ASTM E84 Klasse A / UL 94 V-0 stehen für kommerzielle Resortprojekte bereit.'
      }
    },
    {
      id: 'cert-uv',
      title: {
        en: 'UV & Coastal Salt-Spray Testing',
        ru: 'Испытания на УФ и солевой туман',
        es: 'Ensayos UV y niebla salina costera',
        it: 'Test UV e nebbia salina costiera',
        id: 'Uji UV & Semprotan Garam Pesisir',
        ja: '耐UV・沿岸塩水噴霧試験',
        fr: 'Essais UV et brouillard salin côtier',
        de: 'UV- & Salzsprühnebel-Prüfung'
      },
      description: {
        en: 'Accelerated UV aging tested to ASTM G154 (ΔE < 3 after 3,000h) with coastal salt-spray resistance.',
        ru: 'Ускоренное УФ-старение по ASTM G154 (ΔE < 3 после 3 000 ч) и стойкость к морскому солевому туману.',
        es: 'Envejecimiento UV acelerado según ASTM G154 (ΔE < 3 tras 3.000 h) y resistencia a niebla salina.',
        it: 'Invecchiamento UV accelerato secondo ASTM G154 (ΔE < 3 dopo 3.000 h) con resistenza alla salsedine.',
        id: 'Uji penuaan UV dipercepat sesuai ASTM G154 (ΔE < 3 setelah 3.000 jam) dan tahan semprotan garam pesisir.',
        ja: 'ASTM G154 に準拠した促進耐候性試験（3,000時間後 ΔE < 3）および沿岸塩水噴霧耐性を確認しています。',
        fr: 'Vieillissement UV accéléré selon ASTM G154 (ΔE < 3 après 3 000 h) et résistance aux embruns salins.',
        de: 'Beschleunigte UV-Alterung nach ASTM G154 (ΔE < 3 nach 3.000 Std.) und Küsten-Salzsprühnebelbeständigkeit.'
      }
    },
    {
      id: 'cert-iso',
      title: { en: 'ISO 9001:2015', ru: 'ISO 9001:2015', es: 'ISO 9001:2015', it: 'ISO 9001:2015', id: 'ISO 9001:2015', ja: 'ISO 9001:2015', fr: 'ISO 9001:2015', de: 'ISO 9001:2015' },
      description: {
        en: 'Documented factory quality management system covering resin batching, extrusion and export packing.',
        ru: 'Сертифицированная система менеджмента качества: от контроля сырья до экспортной упаковки.',
        es: 'Sistema de gestión de calidad certificado desde la formulación del polímero hasta el embalaje de exportación.',
        it: 'Sistema di gestione qualità certificato dalla formulazione della resina fino all’imballaggio export.',
        id: 'Sistem manajemen mutu pabrik tersertifikasi mulai dari pencampuran resin hingga pengemasan ekspor.',
        ja: '原料配合から押出成形、輸出梱包までを管理する ISO 9001:2015 品質マネジメント体制を採用しています。',
        fr: 'Système de management de la qualité certifié, de la formulation résine à l’emballage export.',
        de: 'Zertifiziertes Qualitätsmanagementsystem von der Rohstoffcharge über die Extrusion bis zur Exportverpackung.'
      }
    }
  ];
}

export function getLocalized<T extends Partial<Record<Locale, string>>>(
  obj: T,
  locale: Locale
): string {
  return obj[locale] || obj.en || '';
}

/** Return the active locale's string only (no English fallback for locale-specific SEO copy). */
export function pickLocalized<T extends Partial<Record<Locale, string>>>(
  obj: T | undefined,
  locale: Locale
): string | undefined {
  const val = obj?.[locale];
  return val && val.trim().length > 0 ? val : undefined;
}

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getCategoryById(id: string) {
  return categories.find((c) => c.id === id);
}

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categoryId: string) {
  return products.filter((p) => p.categoryId === categoryId);
}

export function getFeaturedProducts(limit = 12) {
  return products.filter((p) => p.featured).slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4) {
  const sameCategory = products.filter(
    (p) => p.categoryId === product.categoryId && p.id !== product.id
  );
  const pool =
    sameCategory.length > 0
      ? sameCategory
      : products.filter((p) => p.id !== product.id);
  return pool.slice(0, limit);
}

export function getSiblingProducts(
  product: Product,
  limit = 3,
  excludeIds: string[] = []
) {
  const skip = new Set([product.id, ...excludeIds]);
  const sameCategory = products.filter(
    (p) => p.categoryId === product.categoryId && !skip.has(p.id)
  );
  const others = products.filter(
    (p) => p.categoryId !== product.categoryId && !skip.has(p.id)
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getFeaturedProjects(limit = 4) {
  return projects.filter((p) => p.featured).slice(0, limit);
}

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export function getFaqItems(limit?: number) {
  const items = [...faqItems];
  return limit ? items.slice(0, limit) : items;
}

export function buildFaqItems(items: FaqItem[], locale: Locale) {
  return items.map((item) => ({
    id: item.id,
    question: item.question[locale] || item.question.en,
    answer: item.answer[locale] || item.answer.en
  }));
}

export interface ProductFilters {
  category?: string;
  brand?: string;
  priceMin?: number;
  priceMax?: number;
  page?: number;
  perPage?: number;
}

export function filterProducts(filters: ProductFilters) {
  let result = [...products];

  if (filters.category) {
    const cat = getCategoryBySlug(filters.category);
    if (cat) {
      result = result.filter((p) => p.categoryId === cat.id);
    }
  }

  if (filters.brand) {
    result = result.filter(
      (p) => p.brand.toLowerCase() === filters.brand!.toLowerCase()
    );
  }

  if (filters.priceMin !== undefined) {
    result = result.filter((p) => p.priceMax >= filters.priceMin!);
  }

  if (filters.priceMax !== undefined) {
    result = result.filter((p) => p.priceMin <= filters.priceMax!);
  }

  const perPage = filters.perPage || 12;
  const page = filters.page || 1;
  const total = result.length;
  const totalPages = Math.ceil(total / perPage);
  const start = (page - 1) * perPage;
  const items = result.slice(start, start + perPage);

  return { items, total, totalPages, page, perPage };
}

export function getAllBrands() {
  return [...new Set(products.map((p) => p.brand))].sort();
}

export function getAllProductSlugs() {
  return products.map((p) => p.slug);
}

export function getAllBlogSlugs() {
  return blogPosts.map((p) => p.slug);
}

export function getProductPackaging(product: Product): PackagingSpec {
  return product.packaging;
}
