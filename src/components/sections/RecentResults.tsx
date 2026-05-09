import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { Badge } from '@/components/ui/Badge'
import { RECENT_PRODUCTS } from '@/utils/products'

gsap.registerPlugin(ScrollTrigger)

export function RecentResults() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const head = containerRef.current?.querySelector('[data-head]')
      const cards = containerRef.current?.querySelectorAll('[data-card]')

      if (head) {
        gsap.from(head, {
          opacity: 0,
          y: 24,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: head, start: 'top 80%', once: true },
        })
      }

      if (cards?.length) {
        gsap.from(cards, {
          opacity: 0,
          y: 24,
          duration: 0.6,
          stagger: { each: 0.08, from: 'start' },
          ease: 'power2.out',
          scrollTrigger: { trigger: cards[0], start: 'top 80%', once: true },
        })
      }
    },
    { scope: containerRef, dependencies: [] },
  )

  return (
    <section ref={containerRef} className="py-[120px] bg-bg-warm">
      <div className="wrap">
        {/* Section header */}
        <div data-head className="flex justify-between items-end gap-8 mb-12 flex-wrap">
          <div style={{ maxWidth: '640px' }}>
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.12em] uppercase text-ink-muted mb-3.5">
              <span className="inline-block w-6 h-px bg-ink-muted" />
              Latest reports
            </span>
            <h2 className="font-tight font-medium tracking-[-0.025em] leading-[1.15] mt-3.5" style={{ fontSize: 'clamp(28px,3vw,36px)' }}>
              Recently tested products
            </h2>
            <p className="mt-3.5 text-ink-muted" style={{ fontSize: 'clamp(17px,1.4vw,18px)', lineHeight: '1.65' }}>
              Fresh lab data, updated weekly. Click any product to see the full Eurofins report.
            </p>
          </div>
          <Link
            to="/results"
            className="relative inline-flex items-center gap-1.5 font-medium text-ink group"
          >
            View all 217 results →
            <span className="absolute bottom-0 left-0 right-0 h-px bg-current origin-left transition-transform duration-300 scale-x-[0.4] group-hover:scale-x-100" />
          </Link>
        </div>

        {/* Product cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {RECENT_PRODUCTS.map((product) => (
            <Link
              key={product.slug}
              to={`/results/${product.slug}`}
              data-card
              className="group flex flex-col gap-3.5 bg-surface border border-line rounded-md p-5 transition-all duration-200 hover:-translate-y-px hover:border-ink"
            >
              {/* Product image placeholder */}
              <div className="aspect-square bg-bg-warm rounded-lg relative overflow-hidden flex items-center justify-center">
                {/* Diagonal stripe pattern — design decision: visual texture for image placeholder */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'repeating-linear-gradient(135deg, transparent 0 14px, rgba(19,20,15,0.025) 14px 15px)',
                  }}
                />
                <div className="relative font-mono text-[11px] text-ink-muted text-center p-2 leading-[1.5]">
                  {/* Replace: product-{product.slug}.jpg — product shot on white background */}
                  PRODUCT SHOT
                  <br />
                  {product.brand} · {product.name.split('·')[0].trim()}
                </div>
              </div>

              {/* Meta */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-ink-muted">
                  {product.brand}
                </span>
                <span className="text-[16px] font-semibold tracking-[-0.01em] leading-[1.3] text-ink">
                  {product.name}
                </span>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between mt-auto pt-2">
                <Badge status={product.status} />
                <span className="font-mono text-[12px] text-ink-muted">{product.date}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
