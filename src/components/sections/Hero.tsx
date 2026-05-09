import { useRef, useState, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Link } from 'react-router-dom'
import { Chip } from '@/components/ui/Chip'
import { buildHeroTimeline } from '@/animations/sequences'
import { searchProducts } from '@/utils/products'
import type { Product } from '@/types'

/* Word list for stagger animation. "before" gets the accent colour. */
const HEADLINE = [
  { word: 'Check', accent: false },
  { word: 'any', accent: false },
  { word: 'supplement', accent: false },
  { word: 'before', accent: true },
  { word: 'you', accent: false },
  { word: 'buy.', accent: false },
]

const POPULAR = [
  { label: 'Whey protein', cat: 'whey' },
  { label: 'Mass gainer', cat: 'mass-gainer' },
  { label: 'Vitamins', cat: 'vitamins' },
  { label: 'Honey (NMR)', cat: 'honey' },
  { label: 'Pre-workout', cat: 'preworkout' },
  { label: 'Protein bars', cat: 'protein-bar' },
]

export function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const wordRefs = useRef<HTMLSpanElement[]>([])
  const subRef = useRef<HTMLParagraphElement>(null)
  const badgeColRef = useRef<HTMLDivElement>(null)
  const eyebrowRef = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)

  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState<Product[]>([])
  const [open, setOpen] = useState(false)

  /* Ambient parallax drift — loop allowed for this element only */
  useGSAP(
    () => {
      if (!bgRef.current) return
      gsap.to(bgRef.current, {
        y: -40,
        duration: 8,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })
    },
    { scope: containerRef },
  )

  /* Hero entrance: all elements start at opacity 0 via CSS, fromTo brings them visible */
  useGSAP(
    () => {
      const words = wordRefs.current.filter(Boolean)
      buildHeroTimeline(words, subRef.current, badgeColRef.current, eyebrowRef.current)
    },
    { scope: containerRef },
  )

  /* Autocomplete */
  useEffect(() => {
    setSuggestions(searchProducts(query))
  }, [query])

  const cats = [...new Set(suggestions.map((p) => p.category))].slice(0, 3)

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden"
      style={{ padding: '88px 0 96px' }}
    >
      {/* Ambient radial gradient — slow parallax loop */}
      <div
        ref={bgRef}
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          top: '-128px',
          right: '-128px',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          opacity: 0.07,
          background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)',
        }}
      />

      <div className="wrap">
        {/* Two-column hero row — stacks to single col on mobile */}
        <div className="grid md:grid-cols-[1.15fr_0.85fr] gap-8 md:gap-14 items-end">
          {/* Left: eyebrow + headline + subtext */}
          <div>
            {/* Eyebrow — starts opacity:0, animated in via buildHeroTimeline (badgeEl slot) */}
            <div
              ref={eyebrowRef}
              style={{ opacity: 0 }}
              className="mb-6"
            >
              <span
                className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.12em] uppercase text-ink-muted"
              >
                <span className="inline-block w-6 h-px bg-ink-muted" />
                India's blind-test certification authority
              </span>
            </div>

            {/* Headline — words are opacity:0 individually, stagger-revealed by GSAP */}
            <h1
              className="font-tight font-medium leading-[1.02] tracking-[-0.03em] mb-5 text-balance"
              style={{ fontSize: 'clamp(52px,7.5vw,88px)', maxWidth: '14ch', margin: '24px 0 20px' }}
            >
              {HEADLINE.map(({ word, accent }, i) => (
                <span
                  key={i}
                  ref={(el) => { if (el) wordRefs.current[i] = el }}
                  className="inline-block mr-[0.22em]"
                  style={{
                    opacity: 0,
                    color: accent ? 'var(--accent)' : undefined,
                    willChange: 'transform, opacity',
                  }}
                >
                  {word}
                </span>
              ))}
            </h1>

            {/* Subtext */}
            <p
              ref={subRef}
              className="text-ink-muted max-w-[48ch]"
              style={{
                fontSize: 'clamp(17px,1.4vw,18px)',
                lineHeight: '1.65',
                opacity: 0,
                willChange: 'transform, opacity',
              }}
            >
              Search 200+ products tested anonymously at{' '}
              <span className="font-mono" style={{ fontSize: '0.95em' }}>Eurofins Labs</span>. See
              exactly what's inside before it ends up in your body.
            </p>
          </div>

          {/* Right: latest result badge — hidden on mobile */}
          <div
            ref={badgeColRef}
            className="hidden md:block text-right"
            style={{ opacity: 0, willChange: 'transform, opacity' }}
          >
            <div
              className="inline-flex items-center gap-2.5 text-[13px] font-medium text-accent"
              style={{
                padding: '8px 14px',
                background: 'var(--accent-soft)',
                borderRadius: 'var(--r-pill)',
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: 'var(--pass)',
                  boxShadow: '0 0 0 4px color-mix(in srgb, var(--pass) 25%, transparent)',
                  display: 'inline-block',
                }}
              />
              Latest result · 2 hours ago
            </div>
          </div>
        </div>

        {/* Search bar */}
        <div
          className="relative mt-12"
          style={{ maxWidth: '980px' }}
        >
          <div
            className="flex items-center bg-surface border border-line gap-3 transition-all duration-200 focus-within:border-ink focus-within:shadow-lg"
            style={{
              borderRadius: 'var(--r-lg)',
              boxShadow: 'var(--shadow-md)',
              padding: '8px 8px 8px 24px',
            }}
          >
            <svg
              className="flex-shrink-0 text-ink-muted"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>

            <input
              id="searchHero"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setOpen(true)}
              placeholder="Search any supplement, brand or ingredient — e.g. MuscleBlaze, whey, Patanjali honey"
              autoComplete="off"
              className="flex-1 bg-transparent border-none outline-none text-ink placeholder:text-ink-muted"
              style={{
                fontSize: 'clamp(16px,1.4vw,18px)',
                letterSpacing: '-0.012em',
                height: '64px',
              }}
            />

            <Link
              to={`/results${query ? `?q=${encodeURIComponent(query)}` : ''}`}
              onClick={() => setOpen(false)}
              className="flex-shrink-0 inline-flex items-center justify-center bg-accent text-white font-medium hover:bg-accent-hover transition-colors"
              style={{ height: '56px', padding: '0 24px', fontSize: '15px', borderRadius: 'var(--r-sm)' }}
            >
              Search
            </Link>
          </div>

          {/* Suggestions dropdown */}
          {open && suggestions.length > 0 && (
            <div
              className="absolute left-0 right-0 bg-surface border border-line overflow-auto z-[60]"
              style={{
                top: 'calc(100% + 8px)',
                borderRadius: 'var(--r-md)',
                boxShadow: 'var(--shadow-lg)',
                padding: '8px',
                maxHeight: '380px',
              }}
              onMouseDown={(e) => e.preventDefault()}
            >
              <div className="text-[11px] font-semibold tracking-[0.12em] uppercase text-ink-muted px-3 py-2.5">
                Products
              </div>
              {suggestions.map((p) => (
                <Link
                  key={p.slug}
                  to={`/results/${p.slug}`}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-[6px] hover:bg-bg-warm cursor-pointer"
                  onClick={() => setOpen(false)}
                >
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-[14px] text-ink truncate">{p.name}</div>
                    <div className="text-[11px] font-semibold tracking-[0.1em] uppercase text-ink-muted mt-0.5">
                      {p.brand}
                    </div>
                  </div>
                  <span className="font-mono text-[12px] text-ink-muted flex-shrink-0">
                    {p.status.toUpperCase()}
                  </span>
                </Link>
              ))}
              {cats.length > 0 && (
                <>
                  <div className="text-[11px] font-semibold tracking-[0.12em] uppercase text-ink-muted px-3 py-2.5 mt-1">
                    Categories
                  </div>
                  {cats.map((cat) => (
                    <Link
                      key={cat}
                      to={`/results?cat=${encodeURIComponent(cat)}`}
                      className="flex items-center justify-between px-3 py-2.5 rounded-[6px] hover:bg-bg-warm cursor-pointer"
                      onClick={() => setOpen(false)}
                    >
                      <span className="font-medium text-[14px] text-ink">{cat}</span>
                      <span className="font-mono text-[12px] text-ink-muted">→</span>
                    </Link>
                  ))}
                </>
              )}
            </div>
          )}
        </div>

        {/* Popular category chips */}
        <div className="flex flex-wrap gap-2 mt-5 items-center">
          <span className="text-[13px] text-ink-muted mr-1.5">Popular:</span>
          {POPULAR.map((item) => (
            <Chip key={item.cat} href={`/results?cat=${item.cat}`}>
              {item.label}
            </Chip>
          ))}
        </div>
      </div>

      {/* Click-outside to close suggestions */}
      {open && (
        <div className="fixed inset-0 z-[55]" onClick={() => setOpen(false)} />
      )}
    </section>
  )
}
