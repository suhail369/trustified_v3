import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { Badge } from '@/components/ui/Badge'

gsap.registerPlugin(ScrollTrigger)

const TABS = [
  {
    label: 'For consumers',
    headline: 'Stop paying for protein that isn\'t there.',
    body: 'Independent random tests in 2024 found 70% of supplements sold in India under-deliver on label claims. Some were spiked with cheap amino acids to fake the protein number.',
    primaryCta: { label: 'Browse all reports', href: '/results' },
    secondaryCta: { label: 'How we test', href: '/how-it-works' },
    card: {
      eyebrow: 'Real failure',
      title: 'Wow ACV — Nov 2025',
      body: 'Label claimed 5% acidity & "with mother". Eurofins NMR found 1.8% acidity, no detectable mother culture, and acetic acid synthesised from non-fruit source.',
      link: { label: 'Read full report →', href: '/results/wow-acv' },
    },
  },
  {
    label: 'For brands',
    headline: 'Earn the badge consumers actually look for.',
    body: 'Trustified-certified brands carry a verifiable QR seal on every batch. Pass once, prove it forever — annual surveillance keeps it honest.',
    primaryCta: { label: 'Get certified', href: '/for-brands#apply' },
    secondaryCta: { label: 'View pricing', href: '/for-brands#pricing' },
    card: {
      eyebrow: 'Gold-tier brand',
      title: 'Avvatar — 14 consecutive passes',
      body: 'Random batch testing across 18 months. Zero label deviations on protein, BCAAs or banned substances. Earned 8-Level Gold in Q4 2025.',
      link: { label: 'View brand profile →', href: '/results/avvatar' },
    },
  },
  {
    label: 'Our independence',
    headline: 'No brand pays for a passing result.',
    body: 'Certification fees cover the lab cost — they don\'t buy the outcome. Failed brands cannot remove their report. Period.',
    primaryCta: { label: 'Read the principles →', href: '/about' },
    secondaryCta: { label: '', href: '' },
    card: {
      eyebrow: 'Operating rules',
      title: '',
      body: '',
      link: { label: '', href: '' },
    },
  },
  {
    label: 'The Gold tier',
    headline: 'The strictest tier in Indian supplement testing.',
    body: '7 consecutive passes across surprise batches. WADA-banned substance screening. Heavy-metal limits 2× tighter than FSSAI. Earned by 6 brands so far.',
    primaryCta: { label: 'See all 8 levels →', href: '/how-it-works#levels' },
    secondaryCta: { label: '', href: '' },
    card: {
      eyebrow: 'Brands at Gold',
      title: '',
      body: '',
      link: { label: '', href: '' },
    },
  },
]

const GOLD_BRANDS = ['AVVATAR', 'AS-IT-IS', 'MUSCLEBLAZE (Biozyme line)', 'NAKPRO', 'DABUR HONITUS', 'HK VITALS']
const OPERATING_RULES = [
  'Samples bought from public retail. Never accepted from brands.',
  'Lab receives blind-coded samples. No brand identity attached.',
  'Reports published as-is. No takedown requests honored.',
  'Re-test on dispute, paid by the brand, at a different lab.',
]

export function WhyItMatters() {
  const [activeTab, setActiveTab] = useState(0)
  const containerRef = useRef<HTMLElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const head = containerRef.current?.querySelector('[data-head]')
      if (head) {
        gsap.from(head, {
          opacity: 0,
          y: 24,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: head, start: 'top 80%', once: true },
        })
      }
    },
    { scope: containerRef, dependencies: [] },
  )

  const switchTab = (index: number) => {
    if (index === activeTab) return
    if (panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' },
      )
    }
    setActiveTab(index)
  }

  const tab = TABS[activeTab]

  return (
    <section ref={containerRef} className="py-[120px] bg-bg-warm">
      <div className="wrap">
        {/* Head */}
        <div data-head className="mb-8" style={{ maxWidth: '640px' }}>
          <span className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.12em] uppercase text-ink-muted mb-3.5">
            <span className="inline-block w-6 h-px bg-ink-muted" />
            Why this exists
          </span>
          <h2 className="font-tight font-medium tracking-[-0.025em] leading-[1.15] mt-3.5" style={{ fontSize: 'clamp(28px,3vw,36px)' }}>
            The Indian supplement market is unregulated. We're the audit.
          </h2>
        </div>

        {/* Tab list */}
        <div
          role="tablist"
          className="flex gap-1 border-b border-line mb-8 flex-wrap"
        >
          {TABS.map((t, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={activeTab === i}
              onClick={() => switchTab(i)}
              className={[
                'px-[18px] py-3.5 text-[14.5px] font-medium border-b-2 -mb-px transition-colors duration-150',
                activeTab === i
                  ? 'text-ink border-ink'
                  : 'text-ink-muted border-transparent hover:text-ink',
              ].join(' ')}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Panel */}
        <div ref={panelRef} role="tabpanel">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              {activeTab === 3 && <Badge status="gold" className="mb-4" />}
              <h3
                className="font-tight font-medium tracking-[-0.02em] leading-[1.2] mb-3.5"
                style={{ fontSize: '32px' }}
              >
                {tab.headline}
              </h3>
              <p className="text-ink-muted mb-7" style={{ fontSize: 'clamp(17px,1.4vw,18px)', lineHeight: '1.65' }}>
                {tab.body}
              </p>
              <div className="flex gap-3 flex-wrap items-center">
                {tab.primaryCta.label && (
                  <Link
                    to={tab.primaryCta.href}
                    className="inline-flex items-center justify-center h-11 px-[22px] rounded-sm bg-accent text-white text-[15px] font-medium hover:bg-accent-hover transition-colors"
                  >
                    {tab.primaryCta.label}
                  </Link>
                )}
                {tab.secondaryCta.label && (
                  <Link
                    to={tab.secondaryCta.href}
                    className="inline-flex items-center justify-center h-11 px-[22px] rounded-sm border border-ink text-ink text-[15px] font-medium hover:bg-ink hover:text-white transition-all"
                  >
                    {tab.secondaryCta.label}
                  </Link>
                )}
              </div>
            </div>

            {/* Card */}
            {activeTab === 0 && (
              <div className="bg-surface border border-line rounded-md p-8">
                <span className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.12em] uppercase text-ink-muted">
                  <span className="inline-block w-6 h-px bg-ink-muted" />
                  {tab.card.eyebrow}
                </span>
                <h4 className="font-tight font-semibold mt-3.5 mb-2" style={{ fontSize: '22px' }}>
                  {tab.card.title}
                </h4>
                <p className="text-ink-muted text-[14.5px]">{tab.card.body}</p>
                <Link
                  to={tab.card.link.href}
                  className="relative inline-flex items-center gap-1.5 font-medium text-ink group mt-3"
                >
                  {tab.card.link.label}
                  <span className="absolute bottom-0 left-0 right-0 h-px bg-current origin-left transition-transform duration-300 scale-x-[0.4] group-hover:scale-x-100" />
                </Link>
              </div>
            )}

            {activeTab === 1 && (
              <div className="bg-surface border border-line rounded-md p-8">
                <span className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.12em] uppercase text-ink-muted">
                  <span className="inline-block w-6 h-px bg-ink-muted" />
                  {tab.card.eyebrow}
                </span>
                <h4 className="font-tight font-semibold mt-3.5 mb-2" style={{ fontSize: '22px' }}>
                  {tab.card.title}
                </h4>
                <p className="text-ink-muted text-[14.5px]">{tab.card.body}</p>
                <Link
                  to={tab.card.link.href}
                  className="relative inline-flex items-center gap-1.5 font-medium text-ink group mt-3"
                >
                  {tab.card.link.label}
                  <span className="absolute bottom-0 left-0 right-0 h-px bg-current origin-left transition-transform duration-300 scale-x-[0.4] group-hover:scale-x-100" />
                </Link>
              </div>
            )}

            {activeTab === 2 && (
              <div className="bg-surface border border-line rounded-md p-8">
                <span className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.12em] uppercase text-ink-muted">
                  <span className="inline-block w-6 h-px bg-ink-muted" />
                  Operating rules
                </span>
                <ul className="list-none p-0 m-0 mt-3.5 flex flex-col gap-3.5 text-[14.5px]">
                  {OPERATING_RULES.map((rule, i) => (
                    <li key={i} className="text-ink-muted">→ {rule}</li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 3 && (
              <div
                className="rounded-md p-8 border"
                style={{
                  background: 'linear-gradient(135deg, var(--gold-bg) 0%, var(--bg) 100%)',
                  borderColor: 'color-mix(in srgb, var(--gold) 30%, transparent)',
                }}
              >
                <span
                  className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.12em] uppercase"
                  style={{ color: 'var(--gold)' }}
                >
                  <span className="inline-block w-6 h-px bg-gold" />
                  Brands at Gold
                </span>
                <ul className="font-mono list-none p-0 m-0 mt-3.5 flex flex-col gap-2 text-[14px] text-ink">
                  {GOLD_BRANDS.map((brand) => (
                    <li key={brand}>→ {brand}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
