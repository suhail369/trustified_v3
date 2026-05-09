import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const TRUST_ITEMS = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M9 12l2 2 4-4" />
        <path d="M21 12c0 5-4 9-9 9s-9-4-9-9 4-9 9-9c2.5 0 4.7 1 6.4 2.6" />
      </svg>
    ),
    title: 'ISO 17025 lab partner',
    description:
      "Eurofins is the world's largest food & supplement testing network. Their certificates carry NABL accreditation in India.",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="6" width="18" height="14" rx="2" />
        <path d="M8 6V4a4 4 0 0 1 8 0v2" />
      </svg>
    ),
    title: 'Blind sample chain',
    description:
      'Each sample is recoded before it leaves our office. The lab analyst never sees the brand name.',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
    title: 'Public methodology',
    description:
      "Our 7-Level test matrix is published. Anyone can replicate it. No proprietary 'secret sauce'.",
  },
]

export function TrustBand() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const band = containerRef.current?.querySelector('[data-band]')
      const cells = containerRef.current?.querySelectorAll('[data-cell]')

      if (band) {
        gsap.from(band, {
          opacity: 0,
          y: 24,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: { trigger: band, start: 'top 80%', once: true },
        })
      }

      if (cells?.length) {
        gsap.from(cells, {
          opacity: 0,
          y: 16,
          duration: 0.6,
          stagger: { each: 0.12 },
          ease: 'power2.out',
          scrollTrigger: { trigger: cells[0], start: 'top 85%', once: true },
        })
      }
    },
    { scope: containerRef, dependencies: [] },
  )

  return (
    <section ref={containerRef} className="py-[120px]">
      <div className="wrap">
        <div
          data-band
          className="relative rounded-md overflow-hidden text-[#F4EFDF] p-[80px_56px]"
          style={{
            background: 'linear-gradient(135deg, #1F3D2B 0%, #16301F 60%, #0E1E14 100%)',
          }}
        >
          {/* Radial gradient accents */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 80% 20%, rgba(184,146,58,.15), transparent 40%), radial-gradient(circle at 10% 90%, rgba(255,255,255,.08), transparent 40%)',
            }}
          />

          <div className="relative">
            <span
              className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.12em] uppercase"
              style={{ color: '#D9C68A' }}
            >
              <span className="inline-block w-6 h-px bg-[#D9C68A]" />
              Built for accountability
            </span>

            <h2
              className="font-tight font-medium tracking-[-0.025em] leading-[1.15] mt-3.5 text-balance"
              style={{ fontSize: 'clamp(28px,3vw,36px)', color: '#F4EFDF', maxWidth: '18ch' }}
            >
              Every report is the report. No edits, no takedowns.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-12">
              {TRUST_ITEMS.map((item, i) => (
                <div key={i} data-cell>
                  <div
                    className="w-9 h-9 rounded-[8px] grid place-items-center mb-3.5"
                    style={{
                      border: '1px solid rgba(244,239,223,0.2)',
                      color: '#D9C68A',
                    }}
                  >
                    {item.icon}
                  </div>
                  <h4
                    className="font-tight font-semibold leading-[1.3] mb-1.5"
                    style={{ color: '#F4EFDF', fontSize: '18px' }}
                  >
                    {item.title}
                  </h4>
                  <p className="text-[14px] m-0" style={{ color: '#C9C2A8' }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
