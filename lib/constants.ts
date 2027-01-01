export const SITE_NAME = 'PalmGrass Pro';
export const SITE_TAGLINE = 'Coastal Hurricane-Rated & Fire-Retardant Synthetic Thatch B2B Manufacturer';
// Production origin. NEXT_PUBLIC_SITE_URL is not set in the Cloudflare build,
// so the deployed domain is the fallback; without it canonical/hreflang/JSON-LD
// urls would point at localhost. Local dev sets it in .env.local.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.NODE_ENV === 'production' ? 'https://100tiki.com' : 'http://localhost:3000');
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '17864082951';
export const WHATSAPP_DISPLAY = '+1 (786) 408-2951';
// Keep production 100tiki.com sales email as the canonical fallback so builds
// without explicit env vars still match footer, contact page and JSON-LD.
export const CONTACT_EMAIL = process.env.CONTACT_EMAIL || 'sales@100tiki.com';
export const CONTACT_PHONE = '+1 (786) 408-2951';
export const CONTACT_ADDRESS = 'Guangzhou, Guangdong, China — Global OEM & Export Dispatch';
export const PRODUCTS_PER_PAGE = 12;

export function getWhatsAppUrl(message?: string) {
  const text =
    message ??
    'Hello 100Tiki / PalmGrass Pro team, I would like a factory-direct quote for synthetic thatch roofing.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
