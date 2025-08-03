export interface MockProduct {
  name: string
  brand: string
  price: number
  currency: string
  url: string
  imageUrl?: string
  platform: string
  inStock: boolean
  description?: string
  size?: string
  category: string
}

const mockProducts: MockProduct[] = [
  // Foundation products
  {
    name: "Double Wear Stay-in-Place Foundation",
    brand: "Estée Lauder",
    price: 45.00,
    currency: "EUR",
    url: "https://www.sephora.com/search?keyword=estee+lauder+double+wear+foundation",
    imageUrl: "https://picsum.photos/400/400?random=1",
    platform: "Sephora",
    inStock: true,
    description: "24-hour wear foundation with full coverage and natural matte finish",
    size: "30ml",
    category: "Foundation"
  },
  {
    name: "Double Wear Stay-in-Place Foundation",
    brand: "Estée Lauder",
    price: 42.95,
    currency: "EUR",
    url: "https://www.douglas.de/search?brand=&q=estee+lauder+double+wear+foundation",
    imageUrl: "https://picsum.photos/400/400?random=1",
    platform: "Douglas",
    inStock: true,
    description: "24-hour wear foundation with full coverage and natural matte finish",
    size: "30ml",
    category: "Foundation"
  },
  {
    name: "Double Wear Stay-in-Place Foundation",
    brand: "Estée Lauder",
    price: 39.90,
    currency: "EUR",
    url: "https://www.notino.com/search/estee-lauder-double-wear-foundation/",
    imageUrl: "https://picsum.photos/400/400?random=1",
    platform: "Notino",
    inStock: true,
    description: "24-hour wear foundation with full coverage and natural matte finish",
    size: "30ml",
    category: "Foundation"
  },
  {
    name: "Double Wear Stay-in-Place Foundation",
    brand: "Estée Lauder",
    price: 41.20,
    currency: "EUR",
    url: "https://www.primor.eu/en/search/?q=estee+lauder+double+wear+foundation",
    imageUrl: "https://picsum.photos/400/400?random=1",
    platform: "Primor",
    inStock: true,
    description: "24-hour wear foundation with full coverage and natural matte finish",
    size: "30ml",
    category: "Foundation"
  },

  // Different size foundation
  {
    name: "Double Wear Stay-in-Place Foundation",
    brand: "Estée Lauder",
    price: 62.00,
    currency: "EUR",
    url: "https://www.sephora.com/search?keyword=estee+lauder+double+wear+foundation",
    imageUrl: "https://picsum.photos/400/400?random=1",
    platform: "Sephora",
    inStock: true,
    description: "24-hour wear foundation with full coverage and natural matte finish",
    size: "50ml",
    category: "Foundation"
  },

  // Mascara products
  {
    name: "Better Than Sex Mascara",
    brand: "Too Faced",
    price: 27.00,
    currency: "EUR",
    url: "https://www.sephora.com/search?keyword=too+faced+better+than+sex+mascara",
    imageUrl: "https://picsum.photos/400/400?random=2",
    platform: "Sephora",
    inStock: true,
    description: "Volumizing mascara for dramatic lashes with hourglass brush",
    size: "8ml",
    category: "Mascara"
  },
  {
    name: "Better Than Sex Mascara",
    brand: "Too Faced",
    price: 25.50,
    currency: "EUR",
    url: "https://www.douglas.de/search?brand=&q=too+faced+better+than+sex+mascara",
    imageUrl: "https://picsum.photos/400/400?random=2",
    platform: "Douglas",
    inStock: true,
    description: "Volumizing mascara for dramatic lashes with hourglass brush",
    size: "8ml",
    category: "Mascara"
  },
  {
    name: "Better Than Sex Mascara",
    brand: "Too Faced",
    price: 24.90,
    currency: "EUR",
    url: "https://www.primor.eu/en/search/?q=too+faced+better+than+sex+mascara",
    imageUrl: "https://picsum.photos/400/400?random=2",
    platform: "Primor",
    inStock: true,
    description: "Volumizing mascara for dramatic lashes with hourglass brush",
    size: "8ml",
    category: "Mascara"
  },

  // Different mascara
  {
    name: "Lash Sensational Sky High Mascara",
    brand: "Maybelline",
    price: 12.99,
    currency: "EUR",
    url: "https://www.notino.com/search/maybelline-lash-sensational-mascara/",
    imageUrl: "https://picsum.photos/400/400?random=3",
    platform: "Notino",
    inStock: true,
    description: "Lengthening and volumizing mascara with flex tower brush",
    size: "7.2ml",
    category: "Mascara"
  },
  {
    name: "Lash Sensational Sky High Mascara",
    brand: "Maybelline",
    price: 13.50,
    currency: "EUR",
    url: "https://www.douglas.de/search?brand=&q=maybelline+lash+sensational+mascara",
    imageUrl: "https://picsum.photos/400/400?random=3",
    platform: "Douglas",
    inStock: true,
    description: "Lengthening and volumizing mascara with flex tower brush",
    size: "7.2ml",
    category: "Mascara"
  },

  // Lipstick products
  {
    name: "Rouge Dior Lipstick",
    brand: "Dior",
    price: 38.00,
    currency: "EUR",
    url: "https://www.sephora.com/search?keyword=dior+rouge+dior+lipstick",
    imageUrl: "https://picsum.photos/400/400?random=4",
    platform: "Sephora",
    inStock: true,
    description: "Couture color lipstick with 16h comfort and hydration",
    size: "3.5g",
    category: "Lipstick"
  },
  {
    name: "Rouge Dior Lipstick",
    brand: "Dior",
    price: 36.50,
    currency: "EUR",
    url: "https://www.douglas.de/search?brand=&q=dior+rouge+dior+lipstick",
    imageUrl: "https://picsum.photos/400/400?random=4",
    platform: "Douglas",
    inStock: true,
    description: "Couture color lipstick with 16h comfort and hydration",
    size: "3.5g",
    category: "Lipstick"
  },
  {
    name: "Rouge Dior Lipstick",
    brand: "Dior",
    price: 35.80,
    currency: "EUR",
    url: "https://www.primor.eu/en/search/?q=dior+rouge+dior+lipstick",
    imageUrl: "https://picsum.photos/400/400?random=4",
    platform: "Primor",
    inStock: true,
    description: "Couture color lipstick with 16h comfort and hydration",
    size: "3.5g",
    category: "Lipstick"
  },

  // Different lipstick
  {
    name: "Velvet Matte Lip Pencil",
    brand: "NARS",
    price: 29.00,
    currency: "EUR",
    url: "https://www.notino.com/search/nars-velvet-matte-lip-pencil/",
    imageUrl: "https://picsum.photos/400/400?random=5",
    platform: "Notino",
    inStock: true,
    description: "Precision matte lip pencil with intense color payoff",
    size: "2.4g",
    category: "Lip Pencil"
  },
  {
    name: "Velvet Matte Lip Pencil",
    brand: "NARS",
    price: 30.50,
    currency: "EUR",
    url: "https://www.sephora.com/search?keyword=nars+velvet+matte+lip+pencil",
    imageUrl: "https://picsum.photos/400/400?random=5",
    platform: "Sephora",
    inStock: true,
    description: "Precision matte lip pencil with intense color payoff",
    size: "2.4g",
    category: "Lip Pencil"
  },

  // Skincare serums
  {
    name: "Advanced Night Repair Serum",
    brand: "Estée Lauder",
    price: 82.00,
    currency: "EUR",
    url: "https://www.sephora.com/search?keyword=estee+lauder+advanced+night+repair+serum",
    imageUrl: "https://picsum.photos/400/400?random=6",
    platform: "Sephora",
    inStock: true,
    description: "Anti-aging night serum with exclusive ChronoluxCB™ technology",
    size: "30ml",
    category: "Serum"
  },
  {
    name: "Advanced Night Repair Serum",
    brand: "Estée Lauder",
    price: 79.95,
    currency: "EUR",
    url: "https://www.douglas.de/search?brand=&q=estee+lauder+advanced+night+repair+serum",
    imageUrl: "https://picsum.photos/400/400?random=6",
    platform: "Douglas",
    inStock: true,
    description: "Anti-aging night serum with exclusive ChronoluxCB™ technology",
    size: "30ml",
    category: "Serum"
  },
  {
    name: "Advanced Night Repair Serum",
    brand: "Estée Lauder",
    price: 78.50,
    currency: "EUR",
    url: "https://www.primor.eu/en/search/?q=estee+lauder+advanced+night+repair+serum",
    imageUrl: "https://picsum.photos/400/400?random=6",
    platform: "Primor",
    inStock: true,
    description: "Anti-aging night serum with exclusive ChronoluxCB™ technology",
    size: "30ml",
    category: "Serum"
  },

  // Different size serum
  {
    name: "Advanced Night Repair Serum",
    brand: "Estée Lauder",
    price: 135.00,
    currency: "EUR",
    url: "https://www.sephora.com/search?keyword=estee+lauder+advanced+night+repair+serum",
    imageUrl: "https://picsum.photos/400/400?random=6",
    platform: "Sephora",
    inStock: true,
    description: "Anti-aging night serum with exclusive ChronoluxCB™ technology",
    size: "50ml",
    category: "Serum"
  },

  // The Ordinary serum
  {
    name: "Hyaluronic Acid 2% + B5",
    brand: "The Ordinary",
    price: 7.90,
    currency: "EUR",
    url: "https://www.notino.com/search/the-ordinary-hyaluronic-acid/",
    imageUrl: "https://picsum.photos/400/400?random=7",
    platform: "Notino",
    inStock: true,
    description: "Hydrating serum with multiple molecular weights of hyaluronic acid",
    size: "30ml",
    category: "Serum"
  },
  {
    name: "Hyaluronic Acid 2% + B5",
    brand: "The Ordinary",
    price: 8.50,
    currency: "EUR",
    url: "https://www.douglas.de/search?brand=&q=the+ordinary+hyaluronic+acid",
    imageUrl: "https://picsum.photos/400/400?random=7",
    platform: "Douglas",
    inStock: true,
    description: "Hydrating serum with multiple molecular weights of hyaluronic acid",
    size: "30ml",
    category: "Serum"
  },

  // Perfume products
  {
    name: "Black Opium Eau de Parfum",
    brand: "Yves Saint Laurent",
    price: 89.00,
    currency: "EUR",
    url: "https://www.sephora.com/search?keyword=ysl+black+opium+eau+de+parfum",
    imageUrl: "https://picsum.photos/400/400?random=8",
    platform: "Sephora",
    inStock: true,
    description: "Addictive feminine fragrance with coffee, vanilla and white flowers",
    size: "50ml",
    category: "Eau de Parfum"
  },
  {
    name: "Black Opium Eau de Parfum",
    brand: "Yves Saint Laurent",
    price: 84.95,
    currency: "EUR",
    url: "https://www.douglas.de/search?brand=&q=ysl+black+opium+eau+de+parfum",
    imageUrl: "https://picsum.photos/400/400?random=8",
    platform: "Douglas",
    inStock: true,
    description: "Addictive feminine fragrance with coffee, vanilla and white flowers",
    size: "50ml",
    category: "Eau de Parfum"
  },
  {
    name: "Black Opium Eau de Parfum",
    brand: "Yves Saint Laurent",
    price: 79.90,
    currency: "EUR",
    url: "https://www.notino.com/search/ysl-black-opium/",
    imageUrl: "https://picsum.photos/400/400?random=8",
    platform: "Notino",
    inStock: true,
    description: "Addictive feminine fragrance with coffee, vanilla and white flowers",
    size: "50ml",
    category: "Eau de Parfum"
  },
  {
    name: "Black Opium Eau de Parfum",
    brand: "Yves Saint Laurent",
    price: 76.50,
    currency: "EUR",
    url: "https://www.primor.eu/en/search/?q=ysl+black+opium+eau+de+parfum",
    imageUrl: "https://picsum.photos/400/400?random=8",
    platform: "Primor",
    inStock: true,
    description: "Addictive feminine fragrance with coffee, vanilla and white flowers",
    size: "50ml",
    category: "Eau de Parfum"
  },

  // Different size perfume
  {
    name: "Black Opium Eau de Parfum",
    brand: "Yves Saint Laurent",
    price: 125.00,
    currency: "EUR",
    url: "https://www.sephora.com/search?keyword=ysl+black+opium+eau+de+parfum",
    imageUrl: "https://picsum.photos/400/400?random=8",
    platform: "Sephora",
    inStock: true,
    description: "Addictive feminine fragrance with coffee, vanilla and white flowers",
    size: "90ml",
    category: "Eau de Parfum"
  },

  // Concealer
  {
    name: "Radiant Creamy Concealer",
    brand: "NARS",
    price: 32.00,
    currency: "EUR",
    url: "https://www.sephora.com/search?keyword=nars+radiant+creamy+concealer",
    imageUrl: "https://picsum.photos/400/400?random=9",
    platform: "Sephora",
    inStock: true,
    description: "Multi-purpose concealer with medium to full buildable coverage",
    size: "6ml",
    category: "Concealer"
  },
  {
    name: "Radiant Creamy Concealer",
    brand: "NARS",
    price: 30.50,
    currency: "EUR",
    url: "https://www.douglas.de/search?brand=&q=nars+radiant+creamy+concealer",
    imageUrl: "https://picsum.photos/400/400?random=9",
    platform: "Douglas",
    inStock: true,
    description: "Multi-purpose concealer with medium to full buildable coverage",
    size: "6ml",
    category: "Concealer"
  },

  // Cleanser
  {
    name: "Milky Jelly Cleanser",
    brand: "Glossier",
    price: 18.00,
    currency: "EUR",
    url: "https://www.notino.com/search/glossier-milky-jelly-cleanser/",
    imageUrl: "https://picsum.photos/400/400?random=10",
    platform: "Notino",
    inStock: true,
    description: "Gentle face wash that removes makeup and impurities",
    size: "177ml",
    category: "Cleanser"
  },

  // Eyeshadow palette
  {
    name: "Naked3 Eyeshadow Palette",
    brand: "Urban Decay",
    price: 54.00,
    currency: "EUR",
    url: "https://www.sephora.com/search?keyword=urban+decay+naked3+eyeshadow+palette",
    imageUrl: "https://picsum.photos/400/400?random=11",
    platform: "Sephora",
    inStock: true,
    description: "12 rose-hued neutral eyeshadows in matte and shimmer finishes",
    size: "12 x 1.3g",
    category: "Eyeshadow Palette"
  },
  {
    name: "Naked3 Eyeshadow Palette",
    brand: "Urban Decay",
    price: 52.50,
    currency: "EUR",
    url: "https://www.douglas.de/search?brand=&q=urban+decay+naked3+eyeshadow+palette",
    imageUrl: "https://picsum.photos/400/400?random=11",
    platform: "Douglas",
    inStock: true,
    description: "12 rose-hued neutral eyeshadows in matte and shimmer finishes",
    size: "12 x 1.3g",
    category: "Eyeshadow Palette"
  },

  // Additional products for better variety
  {
    name: "Fenty Beauty Foundation",
    brand: "Fenty Beauty",
    price: 36.00,
    currency: "EUR",
    url: "https://www.sephora.com/search?keyword=fenty+beauty+foundation",
    imageUrl: "https://picsum.photos/400/400?random=12",
    platform: "Sephora",
    inStock: true,
    description: "Full coverage foundation with 50 shades for all skin tones",
    size: "32ml",
    category: "Foundation"
  },
  {
    name: "Rare Beauty Blush",
    brand: "Rare Beauty",
    price: 23.00,
    currency: "EUR",
    url: "https://www.sephora.com/search?keyword=rare+beauty+blush",
    imageUrl: "https://picsum.photos/400/400?random=13",
    platform: "Sephora",
    inStock: true,
    description: "Liquid blush that blends seamlessly for a natural flush",
    size: "15ml",
    category: "Blush"
  },
  {
    name: "Charlotte Tilbury Setting Spray",
    brand: "Charlotte Tilbury",
    price: 29.00,
    currency: "EUR",
    url: "https://www.sephora.com/search?keyword=charlotte+tilbury+setting+spray",
    imageUrl: "https://picsum.photos/400/400?random=14",
    platform: "Sephora",
    inStock: true,
    description: "Lightweight setting spray for long-lasting makeup",
    size: "100ml",
    category: "Setting Spray"
  }
]

export function searchMockProducts(query: string): MockProduct[] {
  const searchTerm = query.toLowerCase().trim()
  
  if (!searchTerm) return []
  
  return mockProducts.filter(product => 
    product.name.toLowerCase().includes(searchTerm) ||
    product.brand.toLowerCase().includes(searchTerm) ||
    product.category.toLowerCase().includes(searchTerm) ||
    product.description?.toLowerCase().includes(searchTerm) ||
    // Category-based searches
    (searchTerm === 'foundation' && product.category.toLowerCase().includes('foundation')) ||
    (searchTerm === 'mascara' && product.category.toLowerCase().includes('mascara')) ||
    (searchTerm === 'lipstick' && (product.category.toLowerCase().includes('lipstick') || product.category.toLowerCase().includes('lip'))) ||
    (searchTerm === 'serum' && product.category.toLowerCase().includes('serum')) ||
    (searchTerm === 'perfume' && (product.category.toLowerCase().includes('parfum') || product.category.toLowerCase().includes('perfume'))) ||
    (searchTerm === 'skincare' && (product.category.toLowerCase().includes('serum') || product.category.toLowerCase().includes('cleanser'))) ||
    (searchTerm === 'makeup' && (product.category.toLowerCase().includes('foundation') || product.category.toLowerCase().includes('mascara') || product.category.toLowerCase().includes('lipstick') || product.category.toLowerCase().includes('concealer') || product.category.toLowerCase().includes('eyeshadow') || product.category.toLowerCase().includes('blush')))
  ).sort((a, b) => a.price - b.price)
}

export function getRandomProducts(count: number = 6): MockProduct[] {
  const shuffled = [...mockProducts].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, count)
}