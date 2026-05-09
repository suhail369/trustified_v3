import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

type Status = 'pass' | 'fail' | 'pending'
type Tier = 'Gold' | 'Certified' | ''

interface Product {
  brand: string
  name: string
  status: Status
  date: string
  tier: Tier
  category: string
}

const ALL_PRODUCTS: Product[] = [
  { brand: 'MuscleBlaze', name: 'Biozyme Performance Whey · 1kg', status: 'pass', date: 'Feb 2026', tier: 'Gold', category: 'Whey Protein' },
  { brand: 'Optimum Nutrition', name: 'Gold Standard 100% Whey · 2lb', status: 'pass', date: 'Jan 2026', tier: '', category: 'Whey Protein' },
  { brand: 'MyProtein', name: 'Impact Whey Protein · 1kg', status: 'fail', date: 'Dec 2025', tier: '', category: 'Whey Protein' },
  { brand: 'Nakpro', name: 'Gold 100% Whey · 1kg', status: 'pass', date: 'Nov 2025', tier: 'Certified', category: 'Whey Protein' },
  { brand: 'GNC', name: 'Pro Performance Whey · 2lb', status: 'fail', date: 'Nov 2025', tier: '', category: 'Whey Protein' },
  { brand: 'Avvatar', name: 'Alpha Whey Protein · 1kg', status: 'pass', date: 'Dec 2025', tier: 'Gold', category: 'Whey Protein' },
  { brand: 'AS-IT-IS', name: 'Whey Protein Concentrate · 1kg', status: 'pass', date: 'Feb 2026', tier: 'Certified', category: 'Whey Protein' },
  { brand: 'Bigmuscles', name: 'Real Mass Gainer · 3kg', status: 'fail', date: 'Oct 2025', tier: '', category: 'Mass Gainer' },
  { brand: 'Dymatize', name: 'ISO 100 Hydrolyzed · 1.6lb', status: 'pass', date: 'Jan 2026', tier: '', category: 'Whey Protein' },
  { brand: 'Isopure', name: 'Low Carb Whey · 3lb', status: 'pass', date: 'Dec 2025', tier: '', category: 'Whey Protein' },
  { brand: 'BSN', name: 'Syntha-6 Whey · 5lb', status: 'fail', date: 'Sep 2025', tier: '', category: 'Whey Protein' },
  { brand: 'Labrada', name: 'Lean Pro 8 Whey · 5lb', status: 'pass', date: 'Jan 2026', tier: 'Certified', category: 'Whey Protein' },
  { brand: 'HK Vitals', name: 'Vitamin D3 K2 · 60 caps', status: 'pass', date: 'Feb 2026', tier: 'Certified', category: 'Vitamins' },
  { brand: 'Dabur Honitus', name: 'Raw Honey · 500g', status: 'pass', date: 'Jan 2026', tier: 'Gold', category: 'Honey' },
  { brand: 'Patanjali', name: 'Wild Forest Honey · 500g', status: 'fail', date: 'Nov 2025', tier: '', category: 'Honey' },
  { brand: 'Yoga Bar', name: 'Protein Bar · 60g', status: 'pass', date: 'Dec 2025', tier: 'Certified', category: 'Protein Bar' },
]

const CATEGORIES = ['Whey Protein', 'Mass Gainer', 'Vitamins', 'Honey', 'Pre-workout', 'Protein Bar', 'ACV & Wellness']
const BRANDS = ['MuscleBlaze', 'Optimum Nutrition', 'Avvatar', 'HealthKart', 'Patanjali']
const SORT_OPTIONS = ['Most recent', 'Brand A→Z', 'Pass first', 'Fail first']

function StatusPill({ status }: { status: Status }) {
  const styles: Record<Status, { bg: string; color: string }> = {
    pass: { bg: 'var(--pass-bg)', color: 'var(--pass)' },
    fail: { bg: 'var(--fail-bg)', color: 'var(--fail)' },
    pending: { bg: 'var(--gold-bg)', color: 'var(--gold)' },
  }
  const labels: Record<Status, string> = { pass: 'Pass', fail: 'Fail', pending: 'Pending re-test' }
  return (
    <span className="inline-flex items-center h-6 px-3 rounded-full font-medium text-[12px]"
      style={{ background: styles[status].bg, color: styles[status].color }}>
      {labels[status]}
    </span>
  )
}

function ProductCard({ product }: { product: Product }) {
  return (
    <Link to="/results/product" className="group bg-surface border border-line rounded-[var(--r-md)] overflow-hidden flex flex-col hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      {/* Placeholder image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '4/3', background: 'var(--bg-warm)' }}>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'repeating-linear-gradient(45deg, var(--ink) 0, var(--ink) 1px, transparent 0, transparent 50%)', backgroundSize: '8px 8px' }} />
          <div className="relative text-center px-4">
            <div className="font-mono text-[10px] text-ink-muted tracking-[0.1em] uppercase">PRODUCT SHOT</div>
            <div className="font-mono text-[11px] text-ink-muted mt-1">{product.brand} · {product.name.split('·')[0].trim()}</div>
          </div>
        </div>
        {product.tier && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center h-[22px] px-2.5 rounded-full text-[11px] font-medium"
              style={{ background: product.tier === 'Gold' ? 'var(--gold-bg)' : 'var(--accent-soft)', color: product.tier === 'Gold' ? 'var(--gold)' : 'var(--accent)' }}>
              {product.tier}
            </span>
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col gap-2.5 flex-1">
        <div>
          <div className="text-[11px] font-semibold tracking-[0.06em] text-ink-muted">{product.brand}</div>
          <div className="font-medium text-[14.5px] mt-0.5 leading-[1.35]">{product.name}</div>
        </div>
        <div className="flex items-center justify-between mt-auto pt-2.5 border-t border-line">
          <StatusPill status={product.status} />
          <span className="font-mono text-[11px] text-ink-muted">{product.date}</span>
        </div>
      </div>
    </Link>
  )
}

type FilterGroup = { statuses: Status[]; categories: string[]; sort: string }

export function ResultsPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState<FilterGroup>({ statuses: ['pass', 'fail'], categories: [], sort: 'Most recent' })
  const [page, setPage] = useState(1)
  const PER_PAGE = 12

  useGSAP(() => {
    const els = heroRef.current?.querySelectorAll('[data-r]')
    if (!els?.length) return
    gsap.fromTo(els, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power2.out' })
  }, { scope: heroRef })

  const toggleStatus = (s: Status) => {
    setFilters(f => ({
      ...f,
      statuses: f.statuses.includes(s) ? f.statuses.filter(x => x !== s) : [...f.statuses, s],
    }))
    setPage(1)
  }

  const toggleCategory = (cat: string) => {
    setFilters(f => ({
      ...f,
      categories: f.categories.includes(cat) ? f.categories.filter(x => x !== cat) : [...f.categories, cat],
    }))
    setPage(1)
  }

  const clearAll = () => {
    setFilters({ statuses: ['pass', 'fail'], categories: [], sort: 'Most recent' })
    setSearch('')
    setPage(1)
  }

  let filtered = ALL_PRODUCTS.filter(p => {
    if (filters.statuses.length && !filters.statuses.includes(p.status)) return false
    if (filters.categories.length && !filters.categories.includes(p.category)) return false
    if (search && !`${p.brand} ${p.name}`.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  if (filters.sort === 'Brand A→Z') filtered = [...filtered].sort((a, b) => a.brand.localeCompare(b.brand))
  else if (filters.sort === 'Pass first') filtered = [...filtered].sort((a) => a.status === 'pass' ? -1 : 1)
  else if (filters.sort === 'Fail first') filtered = [...filtered].sort((a) => a.status === 'fail' ? -1 : 1)

  const shown = filtered.slice(0, page * PER_PAGE)
  const hasMore = shown.length < filtered.length

  const activeChips = [
    ...filters.categories.map(c => ({ label: c, remove: () => toggleCategory(c) })),
    ...(search ? [{ label: `"${search}"`, remove: () => setSearch('') }] : []),
  ]

  return (
    <main>
      {/* HERO */}
      <section ref={heroRef} className="py-16">
        <div className="wrap">
          <span data-r className="eyebrow-tag" style={{ opacity: 0 }}>Results database</span>
          <h1 data-r className="mt-[18px] mb-4 font-tight font-medium tracking-[-0.025em] leading-[1.05]" style={{ fontSize: 'clamp(32px,4vw,48px)', maxWidth: '18ch', opacity: 0 }}>
            Every product. Every report. One database.
          </h1>
          <p data-r className="text-ink-muted leading-[1.65] mb-8" style={{ fontSize: 'clamp(16px,1.3vw,19px)', maxWidth: '60ch', opacity: 0 }}>
            Search by brand, product, ingredient or category. Filter by pass/fail, tier or recency. Click any product for the full Eurofins report.
          </p>

          {/* Search bar */}
          <div data-r className="relative max-w-[960px]" style={{ opacity: 0 }}>
            <div className="flex items-center gap-3 bg-surface border border-line rounded-[var(--r-md)] h-14 px-5 shadow-sm focus-within:border-accent transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="text-ink-muted flex-shrink-0">
                <circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>
              </svg>
              <input
                type="text"
                value={search}
                onChange={e => { setSearch(e.target.value); setPage(1) }}
                placeholder="Search 217 reports — brand, product or ingredient"
                className="flex-1 bg-transparent outline-none text-[16px]"
              />
              <button className="h-9 px-5 rounded-[var(--r-sm)] bg-accent text-white font-medium text-[14px] hover:bg-accent-hover transition-colors">
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVE FILTERS + SORT */}
      <div className="border-t border-b border-line bg-surface py-4">
        <div className="wrap flex flex-wrap gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-2 items-center">
            <span className="eyebrow-tag mr-1.5">Active</span>
            {activeChips.map(chip => (
              <button key={chip.label} onClick={chip.remove}
                className="inline-flex items-center h-7 px-3 rounded-full border border-accent text-accent text-[12px] font-medium gap-1.5 hover:bg-accent-soft transition-colors">
                {chip.label} <span>×</span>
              </button>
            ))}
            {activeChips.length > 0 && (
              <button onClick={clearAll} className="text-[13px] text-ink-muted hover:text-ink font-medium">Clear all</button>
            )}
          </div>
          <div className="flex items-center gap-3.5">
            <span className="eyebrow-tag">Sort</span>
            <select value={filters.sort} onChange={e => setFilters(f => ({ ...f, sort: e.target.value }))}
              className="h-10 px-3.5 rounded-[var(--r-md)] border border-line bg-bg text-[14px] focus:outline-none focus:border-accent">
              {SORT_OPTIONS.map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* FILTER + GRID */}
      <section className="py-12 pb-20">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 items-start">
            {/* Filter rail */}
            <aside className="lg:sticky lg:top-24">
              <div className="font-mono text-[11px] tracking-[0.16em] text-ink-muted uppercase mb-1.5">Filters</div>

              {/* Status */}
              <details className="group py-3 border-b border-line" open>
                <summary className="flex items-center justify-between cursor-pointer font-medium text-[14px] list-none">
                  Status
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="transition-transform group-open:rotate-180">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </summary>
                <ul className="mt-2.5 flex flex-col gap-1.5 list-none p-0">
                  {(['pass', 'fail', 'pending'] as Status[]).map(s => (
                    <li key={s}>
                      <label className="flex items-center gap-2.5 text-[14px] cursor-pointer">
                        <input type="checkbox" checked={filters.statuses.includes(s)} onChange={() => toggleStatus(s)} className="accent-accent" />
                        <span className="capitalize">{s === 'pending' ? 'Pending re-test' : s}</span>
                        <span className="ml-auto font-mono text-[12px] text-ink-muted">
                          {ALL_PRODUCTS.filter(p => p.status === s).length}
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              </details>

              {/* Tier */}
              <details className="group py-3 border-b border-line" open>
                <summary className="flex items-center justify-between cursor-pointer font-medium text-[14px] list-none">
                  Tier
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="transition-transform group-open:rotate-180">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </summary>
                <ul className="mt-2.5 flex flex-col gap-1.5 list-none p-0">
                  {[{ label: 'Trustified Certified', count: 22 }, { label: 'Trustified Gold', count: 6 }, { label: 'Tested only', count: 189 }].map(t => (
                    <li key={t.label}>
                      <label className="flex items-center gap-2.5 text-[14px] cursor-pointer">
                        <input type="checkbox" className="accent-accent" />
                        {t.label}
                        <span className="ml-auto font-mono text-[12px] text-ink-muted">{t.count}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </details>

              {/* Category */}
              <details className="group py-3 border-b border-line" open>
                <summary className="flex items-center justify-between cursor-pointer font-medium text-[14px] list-none">
                  Category
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="transition-transform group-open:rotate-180">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </summary>
                <ul className="mt-2.5 flex flex-col gap-1.5 list-none p-0">
                  {CATEGORIES.map(cat => (
                    <li key={cat}>
                      <label className="flex items-center gap-2.5 text-[14px] cursor-pointer">
                        <input type="checkbox" checked={filters.categories.includes(cat)} onChange={() => toggleCategory(cat)} className="accent-accent" />
                        {cat}
                        <span className="ml-auto font-mono text-[12px] text-ink-muted">{ALL_PRODUCTS.filter(p => p.category === cat).length}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </details>

              {/* Brand */}
              <details className="group py-3 border-b border-line">
                <summary className="flex items-center justify-between cursor-pointer font-medium text-[14px] list-none">
                  Brand
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="transition-transform group-open:rotate-180">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </summary>
                <ul className="mt-2.5 flex flex-col gap-1.5 list-none p-0">
                  {BRANDS.map(brand => (
                    <li key={brand}>
                      <label className="flex items-center gap-2.5 text-[14px] cursor-pointer">
                        <input type="checkbox" className="accent-accent" />
                        {brand}
                        <span className="ml-auto font-mono text-[12px] text-ink-muted">{ALL_PRODUCTS.filter(p => p.brand === brand).length}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </details>

              {/* Date */}
              <details className="group py-3">
                <summary className="flex items-center justify-between cursor-pointer font-medium text-[14px] list-none">
                  Tested in
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="transition-transform group-open:rotate-180">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </summary>
                <ul className="mt-2.5 flex flex-col gap-1.5 list-none p-0">
                  {['Last 30 days', 'Last 6 months', 'Last 12 months', 'All time'].map(t => (
                    <li key={t}>
                      <label className="flex items-center gap-2.5 text-[14px] cursor-pointer">
                        <input type="radio" name="date-filter" defaultChecked={t === 'All time'} className="accent-accent" />
                        {t}
                      </label>
                    </li>
                  ))}
                </ul>
              </details>
            </aside>

            {/* Product grid */}
            <div>
              <div className="flex items-end justify-between mb-6">
                <div>
                  <div className="font-tight font-medium tracking-[-0.02em]" style={{ fontSize: '28px' }}>{filtered.length} results</div>
                  <div className="text-ink-muted text-[14px] mt-1">
                    {filters.categories.length ? filters.categories.join(', ') : 'All categories'} · {filters.statuses.join('+') || 'all statuses'}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {shown.map((p, i) => <ProductCard key={i} product={p} />)}
                {shown.length === 0 && (
                  <div className="col-span-3 py-20 text-center text-ink-muted">
                    No results match your filters.{' '}
                    <button onClick={clearAll} className="text-accent hover:underline">Clear filters</button>
                  </div>
                )}
              </div>

              {hasMore && (
                <div className="text-center mt-12">
                  <button onClick={() => setPage(p => p + 1)}
                    className="h-11 px-8 rounded-[var(--r-md)] border border-line-strong font-medium text-[15px] hover:bg-surface transition-colors">
                    Load {Math.min(PER_PAGE, filtered.length - shown.length)} more
                  </button>
                  <div className="font-mono text-[12px] text-ink-muted mt-3.5">
                    Showing {shown.length} of {filtered.length} — page {page} of {Math.ceil(filtered.length / PER_PAGE)}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
