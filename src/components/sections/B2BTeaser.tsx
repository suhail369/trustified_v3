import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const METRICS = [
  { value: '6–8 wks', label: 'From application to certificate' },
  { value: '₹85k', label: 'Starting fee, single SKU, 7-Level' },
  { value: '2× / yr', label: 'Surprise surveillance batches' },
  { value: 'QR seal', label: 'Verifiable on every batch' },
]

export function B2BTeaser() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const items = containerRef.current?.querySelectorAll('[data-reveal]')
      if (!items?.length) return
      gsap.from(items, {
        opacity: 0,
        y: 24,
        duration: 0.6,
        stagger: { each: 0.1 },
        ease: 'power2.out',
        scrollTrigger: { trigger: containerRef.current, start: 'top 80%', once: true },
      })
    },
    { scope: containerRef, dependencies: [] },
  )

  return (
    <section ref={containerRef} className="py-20">
      <div className="wrap">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left */}
          <div data-reveal>
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.12em] uppercase text-ink-muted mb-3.5">
              <span className="inline-block w-6 h-px bg-ink-muted" />
              For brands
            </span>
            <h2
              className="font-tight font-medium tracking-[-0.025em] leading-[1.15] mt-3.5 mb-4"
              style={{ fontSize: 'clamp(28px,3vw,36px)' }}
            >
              Already clean? Prove it on the pack.
            </h2>
            <p
              className="text-ink-muted mb-6"
              style={{ fontSize: 'clamp(17px,1.4vw,18px)', lineHeight: '1.65' }}
            >
              Earn the Trustified seal and turn your QC into a marketing asset. Application to
              certification in 6–8 weeks. Annual surveillance keeps the badge live.
            </p>
            <div className="flex gap-3 flex-wrap mt-6 items-center">
              <Link
                to="/for-brands#apply"
                className="inline-flex items-center justify-center h-11 px-[22px] rounded-sm bg-accent text-white text-[15px] font-medium hover:bg-accent-hover transition-colors"
              >
                Apply for certification
              </Link>
              <Link
                to="/for-brands#pricing"
                className="inline-flex items-center justify-center h-11 px-[22px] rounded-sm border border-ink text-ink text-[15px] font-medium hover:bg-ink hover:text-white transition-all"
              >
                View pricing
              </Link>
            </div>
          </div>

          {/* Right — metric cards */}
          <div className="grid grid-cols-2 gap-3">
            {METRICS.map((m, i) => (
              <div
                key={i}
                data-reveal
                className="bg-surface border border-line rounded-md p-6"
              >
                <div
                  className="font-mono font-medium tracking-[-0.02em] leading-none mb-1.5"
                  style={{ fontSize: '32px' }}
                >
                  {m.value}
                </div>
                <div className="text-ink-muted text-[13.5px] mt-1.5">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
