// Edit these values. Prices are PLACEHOLDERS: null means "not configured yet".
export const BRAND = {
  name: 'BLACK ROCK K9 KENNELS',
  tagline: 'QUALITY BLOODLINES',
  phone: '9841966778',
  whatsapp: '919841966778'
}

export const BOARDING_PRICES: Record<'AC' | 'Non-AC', number | null> = {
  AC: null,       // e.g. 800  (₹ per dog per day)
  'Non-AC': null  // e.g. 500
}

export const waLink = (text: string) =>
  `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`
