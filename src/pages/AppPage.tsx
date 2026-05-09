import { useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    const els = ref.current?.querySelectorAll('[data-r]')
    if (!els?.length) return
    gsap.fromTo(els, { opacity: 0, y: 24 }, {
      opacity: 1, y: 0, duration: 0.65, stagger: 0.08, ease: 'power2.out',
      scrollTrigger: { trigger: ref.current, start: 'top 82%', once: true },
    })
  }, { scope: ref })
  return ref
}

const APP_FEATURES = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/>
        <path d="M14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z"/>
      </svg>
    ),
    title: 'Scan any barcode',
    desc: 'EAN-13 and UPC. Resolves to the matching Trustified report in <1 second.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>
      </svg>
    ),
    title: 'Search by ingredient',
    desc: '"D3 5000 IU", "whey isolate", "raw honey" — find every tested product matching.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M5 4h12l-3 8 3 8H5V4z"/>
      </svg>
    ),
    title: 'Request testing',
    desc: 'Untested product? Tap to add it to the queue. Most-requested SKUs are tested first.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M3 8h18M3 12h18M3 16h12"/>
      </svg>
    ),
    title: 'Compare two products',
    desc: 'Side-by-side macro & safety comparison from two lab reports.',
  },
]

export function AppPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const featuresRef = useReveal()
  const ctaRef = useReveal()

  useGSAP(() => {
    const els = heroRef.current?.querySelectorAll('[data-r]')
    if (!els?.length) return
    gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.65, stagger: 0.1, ease: 'expo.out' })
  }, { scope: heroRef })

  return (
    <main>
      {/* HERO */}
      <section ref={heroRef} className="py-20 md:py-[80px]">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
            <div>
              <span data-r className="eyebrow-tag" style={{ opacity: 0 }}>Trustified app</span>
              <h1 data-r className="mt-6 mb-5 font-tight font-medium tracking-[-0.025em] leading-[1.05]" style={{ fontSize: 'clamp(34px,4vw,52px)', opacity: 0 }}>
                Scan a barcode. See the report.
              </h1>
              <p data-r className="text-ink-muted leading-[1.65]" style={{ fontSize: 'clamp(17px,1.4vw,20px)', maxWidth: '54ch', opacity: 0 }}>
                Walk into any store, scan any supplement, and see if it's been tested — pass, fail or pending. Free. No account required. iOS and Android.
              </p>
              <div data-r className="flex flex-wrap gap-3 mt-8" style={{ opacity: 0 }}>
                <a href="#" className="inline-flex items-center gap-2.5 h-12 px-6 rounded-[var(--r-md)] bg-ink text-[#F4EFDF] font-medium text-[15px] hover:opacity-90 transition-opacity">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.5 12.5c0-2.4 2-3.5 2.1-3.6-1.1-1.6-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.2.9-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.7 2.5 2.9 2.5 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.2 2.9-2.4 1-1.4 1.3-2.7 1.4-2.8-.1 0-2.6-1-2.6-3.9zM15.2 5.4c.7-.8 1.1-1.9 1-3-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.7-1.3z"/>
                  </svg>
                  Download for iOS
                </a>
                <a href="#" className="inline-flex items-center gap-2.5 h-12 px-6 rounded-[var(--r-md)] border border-line-strong text-ink font-medium text-[15px] hover:bg-surface transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 20.5V3.5c0-.5.3-1 .8-1.2L13.5 12l-9.7 9.7c-.5-.2-.8-.7-.8-1.2zM14.7 13.2l2.5 2.5-12.4 7.1c-.1 0-.2.1-.3.1l10.2-9.7zM18.7 9.6l-2.7 1.6-2.5-2.4-1.7 1.7 2.5 2.4-1.7 1.7 2.7 1.6c.7.4 1.5-.1 1.5-.9V10.5c0-.7-.8-1.3-1.5-.9zM4.4 1.7l12.4 7.1-2.6 2.6L4.7 1.7c-.1 0-.2 0-.3 0z"/>
                  </svg>
                  Download for Android
                </a>
              </div>
              <div data-r className="flex flex-wrap gap-6 mt-6 text-ink-muted text-[13px]" style={{ opacity: 0 }}>
                <span>★ 4.7 · 12k iOS ratings</span>
                <span>★ 4.6 · 38k Android ratings</span>
                <span>180k+ scans this month</span>
              </div>
            </div>

            {/* Phone mock */}
            <div data-r className="flex justify-center" style={{ opacity: 0 }}>
              <div style={{ width: '300px', height: '600px', background: 'var(--ink)', borderRadius: '42px', padding: '14px', boxShadow: 'var(--shadow-lg)' }}>
                <div style={{ width: '100%', height: '100%', background: 'var(--bg)', borderRadius: '30px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ height: '36px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 24px', fontSize: '11px', fontWeight: 600 }}>
                    <span>9:41</span><span style={{ display: 'flex', gap: '4px' }}>●●●</span>
                  </div>
                  <div style={{ padding: '16px 20px 12px', borderBottom: '1px solid var(--line)' }}>
                    <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>Scan result</div>
                  </div>
                  <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px', flex: 1 }}>
                    <div style={{ aspectRatio: '1/1', background: 'var(--bg-warm)', borderRadius: '12px', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <div style={{ position: 'absolute', inset: '14px', border: '2px solid var(--accent)', borderRadius: '8px', clipPath: 'polygon(0 0,30px 0,30px 4px,4px 4px,4px 30px,0 30px,0 0,100% 0,100% 30px,calc(100% - 4px) 30px,calc(100% - 4px) 4px,calc(100% - 30px) 4px,calc(100% - 30px) 0,100% 0,100% 100%,calc(100% - 30px) 100%,calc(100% - 30px) calc(100% - 4px),calc(100% - 4px) calc(100% - 4px),calc(100% - 4px) calc(100% - 30px),100% calc(100% - 30px),100% 100%,0 100%,0 calc(100% - 30px),4px calc(100% - 30px),4px calc(100% - 4px),30px calc(100% - 4px),30px 100%)' }} />
                    </div>
                    <div>
                      <div style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>MuscleBlaze</div>
                      <div style={{ fontWeight: 600, fontSize: '15px', marginTop: '4px', lineHeight: 1.3 }}>Biozyme Performance Whey 1kg</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '8px', borderTop: '1px solid var(--line)' }}>
                      <span className="inline-flex items-center h-6 px-3 rounded-full font-medium text-[12px]" style={{ background: 'var(--pass-bg)', color: 'var(--pass)' }}>Pass · Gold</span>
                      <span className="font-mono text-[11px] text-ink-muted">Feb '26</span>
                    </div>
                    <button className="w-full h-10 rounded-[var(--r-md)] bg-accent text-white font-medium text-[13px]">Read full report</button>
                  </div>
                  <div style={{ height: '60px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', justifyContent: 'space-around', alignItems: 'center', fontSize: '10px', color: 'var(--ink-muted)' }}>
                    <span>Scan</span><span>Search</span><span>Saved</span><span>Profile</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section ref={featuresRef} className="py-16 bg-bg-warm">
        <div className="wrap">
          <div data-r className="mb-12" style={{ opacity: 0 }}>
            <span className="eyebrow-tag">Built for the supplement aisle</span>
            <h2 className="mt-3.5 font-tight font-medium tracking-[-0.025em]" style={{ fontSize: 'clamp(28px,3vw,40px)' }}>
              What it does.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {APP_FEATURES.map((f) => (
              <div data-r key={f.title} className="bg-surface border border-line rounded-[var(--r-md)] p-7" style={{ opacity: 0 }}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
                  {f.icon}
                </div>
                <h4 className="font-semibold mb-2">{f.title}</h4>
                <p className="text-ink-muted text-[14px] m-0">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section ref={ctaRef} className="py-20 md:py-28">
        <div className="wrap">
          <div data-r className="rounded-[var(--r-lg)] p-10 md:p-16 text-center" style={{ background: 'linear-gradient(135deg,#1F3D2B 0%,#16301F 60%,#0E1E14 100%)', opacity: 0 }}>
            <span className="eyebrow-tag" style={{ color: '#D9C68A' }}>Free · forever</span>
            <h2 className="font-tight font-medium tracking-[-0.025em] mt-3.5 mx-auto" style={{ fontSize: 'clamp(24px,2.8vw,38px)', color: '#F4EFDF', maxWidth: '18ch' }}>
              Make every supplement aisle a little less mysterious.
            </h2>
            <div className="flex flex-wrap gap-3 justify-center mt-8">
              <a href="#" className="inline-flex items-center justify-center h-11 px-6 rounded-[var(--r-md)] font-medium text-[15px] hover:opacity-90 transition-opacity" style={{ background: '#F2EFE7', color: '#13140F' }}>
                App Store
              </a>
              <a href="#" className="inline-flex items-center justify-center h-11 px-6 rounded-[var(--r-md)] border font-medium text-[15px] hover:bg-white/10 transition-colors" style={{ color: '#F4EFDF', borderColor: '#F4EFDF' }}>
                Google Play
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
