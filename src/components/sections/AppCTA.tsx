import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SCAN_RESULT = [
  { label: 'Protein content', value: '80.2% (label 80%)', pass: true },
  { label: 'BCAA', value: '22.4%', pass: true },
  { label: 'Heavy metals', value: 'ND', pass: true },
  { label: 'Banned substances', value: 'ND', pass: true },
  { label: 'Last tested', value: 'Dec 2025', pass: null },
]

export function AppCTA() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const items = containerRef.current?.querySelectorAll('[data-reveal]')
      if (!items?.length) return
      gsap.from(items, {
        opacity: 0,
        y: 24,
        duration: 0.7,
        stagger: { each: 0.12 },
        ease: 'power2.out',
        scrollTrigger: { trigger: containerRef.current, start: 'top 80%', once: true },
      })
    },
    { scope: containerRef, dependencies: [] },
  )

  return (
    <section ref={containerRef} className="py-[120px] bg-ink">
      <div className="wrap">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left */}
          <div data-reveal>
            <span
              className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.12em] uppercase mb-3.5"
              style={{ color: '#D9C68A' }}
            >
              <span className="inline-block w-6 h-px bg-[#D9C68A]" />
              Mobile
            </span>
            <h2
              className="font-tight font-medium tracking-[-0.025em] leading-[1.15] mt-3.5"
              style={{ fontSize: 'clamp(28px,3vw,36px)', color: '#F4EFDF' }}
            >
              Scan a barcode. See the report.
            </h2>
            <p
              className="mt-4 max-w-[48ch]"
              style={{ color: '#A8A599', fontSize: '18px', lineHeight: '1.65' }}
            >
              The Trustified app lets you scan any supplement at the store and see its test
              status — or that we haven't tested it yet, with a one-tap "request testing" option.
            </p>
            <div className="flex gap-3 flex-wrap mt-6">
              <Link
                to="/app"
                className="inline-flex items-center justify-center h-11 px-[22px] rounded-sm border text-[15px] font-medium tracking-[-0.005em] [transition:all_0.16s_cubic-bezier(.2,.7,.2,1)] hover:bg-[#F4EFDF] hover:text-ink hover:border-[#F4EFDF]"
                style={{ color: '#F4EFDF', borderColor: '#F4EFDF' }}
              >
                App Store
              </Link>
              <Link
                to="/app"
                className="inline-flex items-center justify-center h-11 px-[22px] rounded-sm border text-[15px] font-medium tracking-[-0.005em] [transition:all_0.16s_cubic-bezier(.2,.7,.2,1)] hover:bg-[#F4EFDF] hover:text-ink hover:border-[#F4EFDF]"
                style={{ color: '#F4EFDF', borderColor: '#F4EFDF' }}
              >
                Google Play
              </Link>
            </div>
          </div>

          {/* Right — app mock */}
          <div
            data-reveal
            className="rounded-md p-8"
            style={{ border: '1px solid #2A2A22', background: '#1a1b15' }}
          >
            {/* Product header */}
            <div
              className="flex items-center gap-4 pb-5"
              style={{ borderBottom: '1px solid #2A2A22' }}
            >
              <div
                className="w-12 h-12 rounded-[8px] grid place-items-center flex-shrink-0"
                style={{ background: '#2A2A22' }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#D9C68A"
                  strokeWidth="1.6"
                >
                  <rect x="4" y="4" width="6" height="6" />
                  <rect x="14" y="4" width="6" height="6" />
                  <rect x="4" y="14" width="6" height="6" />
                  <path d="M14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="font-mono text-[11px] tracking-[0.1em]" style={{ color: '#7E7B70' }}>
                  8901234 · 567892
                </div>
                <div className="font-semibold mt-0.5" style={{ color: '#F4EFDF' }}>
                  Avvatar Alpha Whey
                </div>
              </div>
              <span className="inline-flex items-center h-7 px-3 rounded-pill text-[12px] font-semibold tracking-[0.04em] uppercase font-mono bg-pass-bg text-pass border border-pass/30">
                Pass
              </span>
            </div>

            {/* Test results */}
            <div
              className="font-mono text-[13px] leading-[1.9] pt-5"
              style={{ color: '#9C9889' }}
            >
              {SCAN_RESULT.map((row, i) => (
                <div key={i} className="flex justify-between">
                  <span>→ {row.label}:</span>
                  <span>
                    {row.value}
                    {row.pass === true && ' ✓'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
