import type { Product } from '@/types'

export const PRODUCTS: Product[] = [
  { brand: 'MuscleBlaze', name: 'Biozyme Performance Whey', category: 'Whey Protein', status: 'pass', date: '2026-02', slug: 'muscleblaze-biozyme-performance' },
  { brand: 'Optimum Nutrition', name: 'Gold Standard 100% Whey', category: 'Whey Protein', status: 'pass', date: '2026-01', slug: 'on-gold-standard' },
  { brand: 'MyProtein', name: 'Impact Whey Protein', category: 'Whey Protein', status: 'fail', date: '2025-12', slug: 'myprotein-impact' },
  { brand: 'Nakpro', name: 'Gold 100% Whey', category: 'Whey Protein', status: 'pass', date: '2025-11', slug: 'nakpro-gold' },
  { brand: 'GNC', name: 'Pro Performance Whey', category: 'Whey Protein', status: 'fail', date: '2025-11', slug: 'gnc-pro-performance' },
  { brand: 'Dabur', name: 'Honitus Pure Honey', category: 'Honey (NMR)', status: 'pass', date: '2026-01', slug: 'dabur-honitus-honey' },
  { brand: 'Patanjali', name: 'Pure Honey', category: 'Honey (NMR)', status: 'fail', date: '2025-10', slug: 'patanjali-honey' },
  { brand: 'Saffola', name: 'FitFoodie Honey', category: 'Honey (NMR)', status: 'pass', date: '2026-02', slug: 'saffola-fitfoodie-honey' },
  { brand: 'HealthKart', name: 'HK Vitals Multivitamin', category: 'Multivitamin', status: 'pass', date: '2026-01', slug: 'hk-vitals-multivitamin' },
  { brand: 'Carbamide Forte', name: 'Vitamin D3 60K', category: 'Vitamin', status: 'pass', date: '2025-12', slug: 'carbamide-d3' },
  { brand: 'Wow Life Science', name: 'Apple Cider Vinegar', category: 'Wellness', status: 'fail', date: '2025-11', slug: 'wow-acv' },
  { brand: 'Bigmuscles', name: 'Real Mass Gainer', category: 'Mass Gainer', status: 'fail', date: '2025-10', slug: 'bigmuscles-real-mass' },
  { brand: 'AS-IT-IS', name: 'Whey Protein Concentrate', category: 'Whey Protein', status: 'pass', date: '2026-02', slug: 'as-it-is-whey' },
  { brand: 'Avvatar', name: 'Alpha Whey Protein', category: 'Whey Protein', status: 'pass', date: '2025-12', slug: 'avvatar-alpha-whey' },
  { brand: 'Yoga Bar', name: 'Protein Bar — Chocolate', category: 'Protein Bar', status: 'pass', date: '2026-01', slug: 'yogabar-protein-bar' },
  { brand: 'RiteBite', name: 'Max Protein Bar', category: 'Protein Bar', status: 'fail', date: '2025-11', slug: 'ritebite-max-protein' },
]

export const RECENT_PRODUCTS: Product[] = [
  { brand: 'MuscleBlaze', name: 'Biozyme Performance Whey · 1 kg', category: 'Whey Protein', status: 'pass', date: 'Feb 2026', slug: 'muscleblaze-biozyme-performance' },
  { brand: 'Optimum Nutrition', name: 'Gold Standard 100% Whey · 2 lb', category: 'Whey Protein', status: 'pass', date: 'Jan 2026', slug: 'on-gold-standard' },
  { brand: 'MyProtein', name: 'Impact Whey Protein · 1 kg', category: 'Whey Protein', status: 'fail', date: 'Dec 2025', slug: 'myprotein-impact' },
  { brand: 'Patanjali', name: 'Pure Honey · 500 g (NMR)', category: 'Honey (NMR)', status: 'fail', date: 'Oct 2025', slug: 'patanjali-honey' },
  { brand: 'HealthKart', name: 'HK Vitals Multivitamin · 60 caps', category: 'Multivitamin', status: 'pass', date: 'Jan 2026', slug: 'hk-vitals-multivitamin' },
  { brand: 'Wow Life Science', name: 'Apple Cider Vinegar · 750 ml', category: 'Wellness', status: 'fail', date: 'Nov 2025', slug: 'wow-acv' },
  { brand: 'Avvatar', name: 'Alpha Whey Protein · 1 kg', category: 'Whey Protein', status: 'pass', date: 'Dec 2025', slug: 'avvatar-alpha-whey' },
  { brand: 'Saffola', name: 'FitFoodie Honey · 250 g (NMR)', category: 'Honey (NMR)', status: 'pass', date: 'Feb 2026', slug: 'saffola-fitfoodie-honey' },
]

export function searchProducts(query: string): Product[] {
  if (!query) return PRODUCTS.slice(0, 6)
  const q = query.toLowerCase()
  return PRODUCTS.filter(
    (p) =>
      p.brand.toLowerCase().includes(q) ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q),
  ).slice(0, 8)
}

export function formatDate(dateStr: string): string {
  if (dateStr.includes(' ')) return dateStr
  const [year, month] = dateStr.split('-')
  const date = new Date(Number(year), Number(month) - 1)
  return date.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })
}
