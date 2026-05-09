import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    num: '01 / Purchase',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M3 6h18l-2 12a2 2 0 0 1-2 1.7H7A2 2 0 0 1 5 18L3 6Z" />
        <path d="M8 6V4a4 4 0 0 1 8 0v2" />
      </svg>
    ),
    title: 'Buy anonymously',
    description:
      'We purchase products from Amazon, Flipkart and retail counters using mystery-shopper accounts. Brands never know.',
  },
  {
    num: '02 / Record',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="3" />
        <rect x="3" y="6" width="18" height="14" rx="2" />
        <path d="M8 6V4h8v2" />
      </svg>
    ),
    title: 'Document the seal',
    description:
      'Every unboxing is filmed. Tamper-seals, batch codes and manufacture dates are recorded on video before the bottle is opened.',
  },
  {
    num: '03 / Lab test',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M9 3h6M10 3v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-10V3" />
      </svg>
    ),
    title: 'Eurofins analysis',
    description:
      'Samples go to Eurofins under a blind code. Protein content, banned substances, heavy metals, micros — all tested to ISO standards.',
  },
  {
    num: '04 / Publish',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M3 7h18M3 12h18M3 17h12" />
      </svg>
    ),
    title: 'Public report',
    description:
      'Pass or fail, every report goes live with the original lab certificate attached. No edits, no take-downs.',
  },
]

export function HowItWorks() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const head = containerRef.current?.querySelector('[data-head]')
      const steps = containerRef.current?.querySelectorAll('[data-step]')

      if (head) {
        gsap.from(head, {
          opacity: 0,
          y: 24,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: head, start: 'top 80%', once: true },
        })
      }

      if (steps?.length) {
        gsap.from(steps, {
          opacity: 0,
          y: 20,
          duration: 0.6,
          stagger: { each: 0.12, from: 'start' },
          ease: 'power2.out',
          scrollTrigger: { trigger: steps[0], start: 'top 80%', once: true },
        })
      }
    },
    { scope: containerRef, dependencies: [] },
  )

  return (
    <section ref={containerRef} className="py-[120px]">
      <div className="wrap">
        {/* Section header */}
        <div data-head className="flex justify-between items-end gap-8 mb-12 flex-wrap">
          <div style={{ maxWidth: '640px' }}>
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.12em] uppercase text-ink-muted mb-3.5">
              <span className="inline-block w-6 h-px bg-ink-muted" />
              Methodology
            </span>
            <h2 className="font-tight font-medium tracking-[-0.025em] leading-[1.15] mt-3.5 text-balance" style={{ fontSize: 'clamp(28px,3vw,36px)' }}>
              Four steps. Zero conflicts of interest.
            </h2>
            <p className="mt-3.5 text-ink-muted" style={{ fontSize: 'clamp(17px,1.4vw,18px)', lineHeight: '1.65' }}>
              Brands don't send us samples. We buy them anonymously off the same shelves you do —
              then test them in a lab they've never heard of.
            </p>
          </div>
          <Link
            to="/how-it-works"
            className="relative inline-flex items-center gap-1.5 font-medium text-ink group"
          >
            Read the full process →
            <span className="absolute bottom-0 left-0 right-0 h-px bg-current origin-left transition-transform duration-300 scale-x-[0.4] group-hover:scale-x-100" />
          </Link>
        </div>

        {/* Steps grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-md overflow-hidden border border-line"
          style={{ background: 'var(--line)' }}
        >
          {STEPS.map((step, i) => (
            <div
              key={i}
              data-step
              className="bg-surface flex flex-col gap-3.5 min-h-[240px] p-8"
            >
              <span className="font-mono text-[12px] text-ink-muted">{step.num}</span>
              <div className="w-11 h-11 rounded-[8px] bg-accent-soft grid place-items-center text-accent">
                {step.icon}
              </div>
              <h3 className="font-tight font-semibold tracking-[-0.018em] leading-[1.25] m-0"
                style={{ fontSize: 'clamp(20px,1.6vw,24px)' }}>
                {step.title}
              </h3>
              <p className="m-0 text-ink-muted text-[14.5px] leading-[1.6]">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
