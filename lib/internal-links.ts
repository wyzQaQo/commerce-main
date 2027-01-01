/**
 * Internal-link matrix for 100tiki.com (seo/internal-links-fix-20270102).
 *
 * Every entry names a real product slug that resolves to a live product page.
 * The anchor text is the product's own localized name (rendered at runtime via
 * getLocalized), so it always carries product words — never a generic
 * "Featured" / "Related" label.
 *
 * Why an explicit table instead of getRelatedProducts(): the audit found 32
 * weak pages (coconut-makuti, thatch-strip, tropical-palm-overlay, cadjan …)
 * with 0–1 deep inlinks. Same-category "related" modules cannot reach them,
 * so the matrix is authored to route traffic at the weak products from the
 * first two paragraphs of every page that can legitimately mention them.
 *
 * Paragraph placement:
 *  - p1 = first <p> after the H1 (answer_lead / guide description / blog P1)
 *  - p2 = second <p> (SKU line on product pages, guide body[0], blog P2)
 */

/** product slug -> slug to link in paragraph 1 */
export const P1_LINK: Record<string, string> = {
  'coastal-hurricane-class-a-hdpe-palm-thatch-roof-system':
    'overwater-villa-salt-spray-ul94-v0-hdpe-tiki-thatch-shingle',
  'overwater-villa-salt-spray-ul94-v0-hdpe-tiki-thatch-shingle':
    'coastal-hurricane-class-a-hdpe-palm-thatch-roof-system',
  'commercial-resort-hurricane-lock-ridge-hip-hdpe-thatch-system':
    'coastal-hurricane-class-a-hdpe-palm-thatch-roof-system',
  'island-country-tropical-artificial-thatch-roofing-material':
    'thatch-strip-panel-for-hut-and-pavilion-roofs',
  'overwater-villa-artificial-kajan-thatch-roof':
    'cadjan-thatch-roofing-for-indonesian-style-pavilions',
  'palm-thatch-roof-covering-manufacturer':
    'artificial-palm-leaf-thatch-panels',
  'plastic-thatch-roof-tiles-gazebo-construction-png':
    'thatch-strip-panel-for-hut-and-pavilion-roofs',
  'customizable-imitation-nipa-thatch-roof-panels':
    'zoo-park-artificial-nipa-hut-thatch-roof-manufacturer',
  'artificial-palm-leaf-thatch-panels':
    'palm-thatch-roof-covering-manufacturer',
  'custom-plastic-coconut-thatch-roof-resort-seaview-villa':
    'coconut-makuti-thatch-overlap-tile',
  'resort-hotel-tiki-hut-fire-retardant-palm-thatch-panels':
    'coastal-hurricane-class-a-hdpe-palm-thatch-roof-system',
  'zoo-park-artificial-nipa-hut-thatch-roof-manufacturer':
    'customizable-imitation-nipa-thatch-roof-panels',
  'fireproof-synthetic-safari-thatched-roof-covering-for-shed':
    'reed-thatch-for-makuti-and-alang-alang-roofs',
  'modern-looking-garden-gazebo-thatch-roofing':
    'plastic-thatch-roof-tiles-gazebo-construction-png',
  'long-lifespan-synthetic-patio-thatch-roof-designs':
    'modern-looking-garden-gazebo-thatch-roofing',
  'tropical-palm-thatch-roof-tile-overlay':
    'resort-hotel-tiki-hut-fire-retardant-palm-thatch-panels',
  'thatch-strip-panel-for-hut-and-pavilion-roofs':
    'island-country-tropical-artificial-thatch-roofing-material',
  'woven-thatch-mat-roll-for-ceiling-and-canopy':
    'zoo-park-artificial-nipa-hut-thatch-roof-manufacturer',
  'reed-thatch-for-makuti-and-alang-alang-roofs':
    'coconut-makuti-thatch-overlap-tile',
  'cadjan-thatch-roofing-for-indonesian-style-pavilions':
    'overwater-villa-artificial-kajan-thatch-roof',
  'coconut-makuti-thatch-overlap-tile':
    'reed-thatch-for-makuti-and-alang-alang-roofs'
};

/** product slug -> slug to link in paragraph 2 */
export const P2_LINK: Record<string, string> = {
  'coastal-hurricane-class-a-hdpe-palm-thatch-roof-system':
    'resort-hotel-tiki-hut-fire-retardant-palm-thatch-panels',
  'overwater-villa-salt-spray-ul94-v0-hdpe-tiki-thatch-shingle':
    'overwater-villa-artificial-kajan-thatch-roof',
  'commercial-resort-hurricane-lock-ridge-hip-hdpe-thatch-system':
    'resort-hotel-tiki-hut-fire-retardant-palm-thatch-panels',
  'island-country-tropical-artificial-thatch-roofing-material':
    'palm-thatch-roof-covering-manufacturer',
  'overwater-villa-artificial-kajan-thatch-roof':
    'coastal-hurricane-class-a-hdpe-palm-thatch-roof-system',
  'palm-thatch-roof-covering-manufacturer':
    'tropical-palm-thatch-roof-tile-overlay',
  'plastic-thatch-roof-tiles-gazebo-construction-png':
    'modern-looking-garden-gazebo-thatch-roofing',
  'customizable-imitation-nipa-thatch-roof-panels':
    'woven-thatch-mat-roll-for-ceiling-and-canopy',
  'artificial-palm-leaf-thatch-panels':
    'tropical-palm-thatch-roof-tile-overlay',
  'custom-plastic-coconut-thatch-roof-resort-seaview-villa':
    'island-country-tropical-artificial-thatch-roofing-material',
  'resort-hotel-tiki-hut-fire-retardant-palm-thatch-panels':
    'tropical-palm-thatch-roof-tile-overlay',
  'zoo-park-artificial-nipa-hut-thatch-roof-manufacturer':
    'woven-thatch-mat-roll-for-ceiling-and-canopy',
  'fireproof-synthetic-safari-thatched-roof-covering-for-shed':
    'resort-hotel-tiki-hut-fire-retardant-palm-thatch-panels',
  'modern-looking-garden-gazebo-thatch-roofing':
    'thatch-strip-panel-for-hut-and-pavilion-roofs',
  'long-lifespan-synthetic-patio-thatch-roof-designs':
    'tropical-palm-thatch-roof-tile-overlay',
  'tropical-palm-thatch-roof-tile-overlay':
    'thatch-strip-panel-for-hut-and-pavilion-roofs',
  'thatch-strip-panel-for-hut-and-pavilion-roofs':
    'modern-looking-garden-gazebo-thatch-roofing',
  'woven-thatch-mat-roll-for-ceiling-and-canopy':
    'customizable-imitation-nipa-thatch-roof-panels',
  'reed-thatch-for-makuti-and-alang-alang-roofs':
    'fireproof-synthetic-safari-thatched-roof-covering-for-shed',
  'cadjan-thatch-roofing-for-indonesian-style-pavilions':
    'coconut-makuti-thatch-overlap-tile',
  'coconut-makuti-thatch-overlap-tile':
    'custom-plastic-coconut-thatch-roof-resort-seaview-villa'
};

/** guide slug -> slugs to link in the description (paragraph 1) */
export const GUIDE_P1_LINK: Record<string, string[]> = {
  'fire-retardant-thatch-treatment': [
    'coastal-hurricane-class-a-hdpe-palm-thatch-roof-system',
    'resort-hotel-tiki-hut-fire-retardant-palm-thatch-panels'
  ],
  'coastal-hurricane-class-a-hdpe-thatch-guide': [
    'coastal-hurricane-class-a-hdpe-palm-thatch-roof-system',
    'overwater-villa-salt-spray-ul94-v0-hdpe-tiki-thatch-shingle'
  ],
  'thatch-roofing-price-south-africa': [
    'reed-thatch-for-makuti-and-alang-alang-roofs',
    'coconut-makuti-thatch-overlap-tile'
  ]
};

/** guide slug -> slugs to link in body[0] (paragraph 2) */
export const GUIDE_P2_LINK: Record<string, string[]> = {
  'fire-retardant-thatch-treatment': [
    'fireproof-synthetic-safari-thatched-roof-covering-for-shed',
    'commercial-resort-hurricane-lock-ridge-hip-hdpe-thatch-system'
  ],
  'coastal-hurricane-class-a-hdpe-thatch-guide': [
    'commercial-resort-hurricane-lock-ridge-hip-hdpe-thatch-system',
    'overwater-villa-artificial-kajan-thatch-roof'
  ],
  'thatch-roofing-price-south-africa': [
    'cadjan-thatch-roofing-for-indonesian-style-pavilions',
    'thatch-strip-panel-for-hut-and-pavilion-roofs'
  ]
};

/** blog slug -> { p1: slug, p2: slug } per locale prefix handled in content files */
export const BLOG_LINK: Record<string, Record<string, { p1: string; p2: string }>> = {
  'uv-resistant-materials-guide': {
    en: {
      p1: 'coastal-hurricane-class-a-hdpe-palm-thatch-roof-system',
      p2: 'cadjan-thatch-roofing-for-indonesian-style-pavilions'
    },
    ru: {
      p1: 'coastal-hurricane-class-a-hdpe-palm-thatch-roof-system',
      p2: 'cadjan-thatch-roofing-for-indonesian-style-pavilions'
    },
    es: {
      p1: 'coastal-hurricane-class-a-hdpe-palm-thatch-roof-system',
      p2: 'cadjan-thatch-roofing-for-indonesian-style-pavilions'
    }
  },
  'wholesale-ordering-tips': {
    en: {
      p1: 'thatch-strip-panel-for-hut-and-pavilion-roofs',
      p2: 'island-country-tropical-artificial-thatch-roofing-material'
    },
    ru: {
      p1: 'thatch-strip-panel-for-hut-and-pavilion-roofs',
      p2: 'island-country-tropical-artificial-thatch-roofing-material'
    },
    es: {
      p1: 'thatch-strip-panel-for-hut-and-pavilion-roofs',
      p2: 'island-country-tropical-artificial-thatch-roofing-material'
    }
  },
  'why-artificial-palms-for-hotels': {
    en: {
      p1: 'resort-hotel-tiki-hut-fire-retardant-palm-thatch-panels',
      p2: 'coconut-makuti-thatch-overlap-tile'
    },
    ru: {
      p1: 'resort-hotel-tiki-hut-fire-retardant-palm-thatch-panels',
      p2: 'coconut-makuti-thatch-overlap-tile'
    },
    es: {
      p1: 'resort-hotel-tiki-hut-fire-retardant-palm-thatch-panels',
      p2: 'coconut-makuti-thatch-overlap-tile'
    }
  }
};