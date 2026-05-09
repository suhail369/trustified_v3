import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CATEGORIES = [
  {
    slug: 'whey',
    label: 'Whey Protein',
    description: 'Protein content, BCAA profile, heavy metals',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M9 3h6M10 3v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-10V3" />
      </svg>
    ),
  },
  {
    slug: 'honey',
    label: 'Honey (NMR)',
    description: 'NMR sugar profiling, origin verification, C4 sugars',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z" />
        <path d="M12 8v8M8 12h8" />
      </svg>
    ),
  },
  {
    slug: 'vitamins',
    label: 'Vitamins',
    description: 'Assay potency, dissolution, label claims',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    slug: 'mass-gainer',
    label: 'Mass Gainer',
    description: 'Calorie accuracy, sugar spiking, protein quality',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="6" width="18" height="14" rx="2" />
        <path d="M8 6V4a4 4 0 0 1 8 0v2" />
      </svg>
    ),
  },
  {
    slug: 'protein-bar',
    label: 'Protein Bars',
    description: 'Actual protein content vs. label, sugar profile',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="2" y="8" width="20" height="8" rx="2" />
        <path d="M6 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" />
        <path d="M6 16v2a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-2" />
      </svg>
    ),
  },
  {
    slug: 'preworkout',
    label: 'Pre-Workout',
    description: 'Stimulant levels, banned substances, prop blend check',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
]

export function CategoryQuickLinks() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const head = containerRef.current?.querySelector('[data-head]')
      const cards = containerRef.current?.querySelectorAll('[data-card]')

      if (head) {
        gsap.from(head, {
          opacity: 0,
          y: 20,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: { trigger: head, start: 'top 85%', once: true },
        })
      }

      if (cards?.length) {
        gsap.from(cards, {
          opacity: 0,
          y: 24,
          duration: 0.5,
          stagger: { each: 0.07, from: 'start' },
          ease: 'power2.out',
          scrollTrigger: { trigger: cards[0], start: 'top 80%', once: true },
        })
      }
    },
    { scope: containerRef, dependencies: [] },
  )

  return (
    <section ref={containerRef} className="py-20">
      <div className="wrap">
        {/* Section header */}
        <div data-head className="flex justify-between items-end gap-8 mb-10 flex-wrap">
          <div>
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.12em] uppercase text-ink-muted mb-3.5">
              <span className="inline-block w-6 h-px bg-ink-muted" />
              Browse by category
            </span>
            <h2
              className="font-tight font-medium leading-[1.15] mt-3.5"
              style={{ fontSize: 'clamp(28px,3vw,36px)', letterSpacing: '-0.025em' }}
            >
              What do you want to check?
            </h2>
          </div>
          <Link
            to="/results"
            className="relative inline-flex items-center gap-1.5 font-medium text-ink group"
          >
            See all categories →
            <span className="absolute bottom-0 left-0 right-0 h-px bg-current origin-left transition-transform duration-300 scale-x-[0.4] group-hover:scale-x-100" />
          </Link>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/results?cat=${cat.slug}`}
              data-card
              className="group flex flex-col gap-4 bg-surface border border-line rounded-md p-6 transition-all duration-200 hover:-translate-y-px hover:border-ink"
            >
              {/* Icon */}
              <div
                className="w-11 h-11 rounded-[8px] grid place-items-center text-accent flex-shrink-0 transition-colors duration-150 group-hover:bg-accent group-hover:text-white"
                style={{ background: 'var(--accent-soft)' }}
              >
                {cat.icon}
              </div>

              {/* Text */}
              <div className="flex flex-col gap-1 flex-1">
                <span className="font-tight font-semibold text-ink leading-[1.3]" style={{ fontSize: '17px', letterSpacing: '-0.015em' }}>
                  {cat.label}
                </span>
                <span className="text-[13px] text-ink-muted leading-[1.5]">
                  {cat.description}
                </span>
              </div>

              {/* Arrow */}
              <span
                className="self-end font-mono text-[12px] text-ink-muted transition-all duration-150 group-hover:text-ink group-hover:translate-x-0.5"
                aria-hidden
              >
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
