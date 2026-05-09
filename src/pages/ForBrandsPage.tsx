import { useRef, useState } from 'react'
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

const BRANDS = ['MUSCLEBLAZE', 'AVVATAR', 'AS-IT-IS', 'NAKPRO', 'DABUR HONITUS', 'HK VITALS', 'SAFFOLA', 'CARBAMIDE FORTE', 'YOGA BAR', 'LABRADA']

const BENEFITS = [
  { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 12l4 4L21 4"/></svg>, title: 'Verified shelf credibility', desc: 'A QR-verifiable seal that consumers can independently audit. No "self-certified" — the certificate is on our domain, not yours.' },
  { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 17l6-6 4 4 8-8"/></svg>, title: 'Brand profile traffic', desc: 'Certified brands get a public profile that ranks for brand-name searches. Average +180% organic uplift on brand+test queries within 6 months.' },
  { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>, title: 'Annual surveillance', desc: 'Surprise batch pulls keep the certification meaningful. Brands at Gold tier get 4 pulls/year. The seal isn\'t a one-time stamp.' },
  { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M21 12c0 5-4 9-9 9s-9-4-9-9 4-9 9-9 9 4 9 9z"/><path d="M9 12l2 2 4-4"/></svg>, title: 'Eurofins-backed methodology', desc: 'Same lab the FDA uses for food testing. ISO 17025, NABL accredited. Your certificate carries that weight.' },
  { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><path d="M14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z"/></svg>, title: 'Per-batch QR', desc: 'Print a unique QR per batch. Consumers scan it; we serve the matching certificate. Counterfeit-resistant out of the box.' },
  { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 12l9 4 9-4"/><path d="M3 17l9 4 9-4"/></svg>, title: 'Channel listing', desc: 'Trustified-certified products are surfaced in our app and on shop.trustified.in. Direct-to-consumer reach without the marketplace fees.' },
]

const PROCESS_STEPS = [
  { week: 'Week 1', title: 'Apply & sign', desc: 'Submit SKU details, FSSAI license, label artwork. Sign the test agreement.' },
  { week: 'Week 2', title: 'We buy your SKU', desc: 'Mystery purchase from 3 retail channels. Sample documented, blind-coded.' },
  { week: 'Wks 3–6', title: 'Lab analysis', desc: '42 parameters at Eurofins. ~21 day turnaround. Results land in your dashboard.' },
  { week: 'Wks 7–8', title: 'Seal & QR delivered', desc: 'Pass: digital seal + per-batch QR pack + public brand profile go live.' },
]

const CHALLENGE_STEPS = [
  { num: '01', title: 'File a dispute within 14 days', desc: <>Email <code className="font-mono text-[13px]">disputes@trustified.in</code> with batch and lot details.</> },
  { num: '02', title: 'Pay re-test fee (₹1.2L per SKU)', desc: 'Same fee as a fresh certification. Refunded if our test was at fault.' },
  { num: '03', title: 'Sample pulled by neutral third party', desc: 'An NABL inspector visits a retail outlet and sources the sample.' },
  { num: '04', title: 'Tested at a different lab', desc: 'Intertek or SGS — never the same Eurofins facility.' },
  { num: '05', title: 'Result appended publicly', desc: 'The original report stays. The re-test outcome is added beneath it.' },
]

export function ForBrandsPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const benefitsRef = useReveal()
  const processRef = useReveal()
  const pricingRef = useReveal()
  const applyRef = useReveal()
  const challengeRef = useReveal()

  const [submitted, setSubmitted] = useState(false)
  const [selectedTier, setSelectedTier] = useState('8-Level Gold')

  useGSAP(() => {
    const els = heroRef.current?.querySelectorAll('[data-r]')
    if (!els?.length) return
    gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.65, stagger: 0.1, ease: 'expo.out' })
  }, { scope: heroRef })

  const duplicated = [...BRANDS, ...BRANDS]

  return (
    <main>
      {/* HERO */}
      <section ref={heroRef} className="py-20 md:py-[80px]">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-16 items-end">
            <div>
              <span data-r className="eyebrow-tag" style={{ opacity: 0 }}>For brands</span>
              <h1 data-r className="mt-6 mb-5 font-tight font-medium tracking-[-0.025em] leading-[1.05] text-balance" style={{ fontSize: 'clamp(34px,4vw,52px)', maxWidth: '14ch', opacity: 0 }}>
                If your batch is clean, prove it on the pack.
              </h1>
              <p data-r className="text-ink-muted leading-[1.65]" style={{ fontSize: 'clamp(17px,1.4vw,20px)', maxWidth: '54ch', opacity: 0 }}>
                Earn India's most rigorous independent supplement certification. Submit your SKU, we buy it anonymously off-shelf, lab-test it, and publish the result. Pass and you get a verifiable seal — and an audience that already trusts it.
              </p>
              <div data-r className="flex flex-wrap gap-3 mt-8" style={{ opacity: 0 }}>
                <a href="#apply" className="inline-flex items-center justify-center h-11 px-6 rounded-[var(--r-md)] bg-accent text-white font-medium text-[15px] hover:bg-accent-hover transition-colors">
                  Apply for certification
                </a>
                <a href="#pricing" className="inline-flex items-center justify-center h-11 px-6 rounded-[var(--r-md)] border border-line-strong text-ink font-medium text-[15px] hover:bg-surface transition-colors">
                  View pricing
                </a>
              </div>
            </div>

            {/* Seal card */}
            <div data-r className="bg-surface border rounded-[var(--r-lg)] p-8" style={{ background: 'linear-gradient(150deg,var(--gold-bg),var(--surface) 80%)', borderColor: 'color-mix(in srgb,var(--gold) 30%,transparent)', opacity: 0 }}>
              <div className="font-mono text-[11px] tracking-[0.12em] uppercase" style={{ color: 'var(--gold)' }}>Certified seal preview</div>
              <div className="my-6 p-8 bg-surface border border-line rounded-[var(--r-md)] text-center">
                <div className="inline-grid place-items-center w-24 h-24 rounded-full mb-3.5" style={{ border: '2px solid var(--accent)' }}>
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.16em]" style={{ color: 'var(--accent)' }}>TRUSTIFIED</div>
                    <div className="font-tight font-semibold tracking-[-0.02em]" style={{ fontSize: '22px', color: 'var(--accent)', marginTop: '2px' }}>7 / L</div>
                  </div>
                </div>
                <div className="font-semibold">Lab-verified</div>
                <div className="font-mono text-[11px] text-ink-muted mt-1">QR · TR-2026-0241</div>
              </div>
              <p className="text-ink-muted text-[13.5px] m-0">Print on every batch. Each QR resolves to its own lab certificate.</p>
            </div>
          </div>
        </div>
      </section>

      {/* LOGO MARQUEE */}
      <div className="py-8 border-t border-b border-line">
        <div className="wrap">
          <div className="text-ink-muted text-center text-[13px] tracking-[0.08em] uppercase mb-6">28 brands certified to date</div>
        </div>
        <div className="overflow-hidden marquee-wrap" style={{ maskImage: 'linear-gradient(90deg, transparent, #000 80px, #000 calc(100% - 80px), transparent)' }}>
          <div className="flex gap-12 marquee-track whitespace-nowrap" style={{ width: 'max-content' }}>
            {duplicated.map((brand, i) => (
              <span key={i} className="font-tight font-semibold tracking-[-0.015em]" style={{ fontSize: '18px' }}>{brand}</span>
            ))}
          </div>
        </div>
      </div>

      {/* BENEFITS */}
      <section ref={benefitsRef} className="py-20 md:py-28 bg-bg-warm">
        <div className="wrap">
          <div data-r className="mb-12" style={{ opacity: 0 }}>
            <span className="eyebrow-tag">Why certify</span>
            <h2 className="mt-3.5 font-tight font-medium tracking-[-0.025em]" style={{ fontSize: 'clamp(28px,3vw,40px)' }}>
              Turn your QC investment into category share.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BENEFITS.map((b) => (
              <div data-r key={b.title} className="bg-surface border border-line rounded-[var(--r-md)] p-8" style={{ opacity: 0 }}>
                <div className="w-11 h-11 rounded-lg flex items-center justify-center mb-[18px]" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
                  {b.icon}
                </div>
                <h3 className="font-semibold mb-2">{b.title}</h3>
                <p className="text-ink-muted text-[14.5px] m-0">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section ref={processRef} className="py-20 md:py-28" id="process">
        <div className="wrap">
          <div data-r className="mb-12" style={{ opacity: 0 }}>
            <span className="eyebrow-tag">From application to seal</span>
            <h2 className="mt-3.5 font-tight font-medium tracking-[-0.025em]" style={{ fontSize: 'clamp(28px,3vw,40px)' }}>
              The 6–8 week process.
            </h2>
          </div>
          <div data-r className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" style={{ opacity: 0 }}>
            {PROCESS_STEPS.map((step, i) => (
              <div key={i} className="bg-surface border border-line rounded-[var(--r-md)] p-6">
                <div className="font-mono text-[11px] text-ink-muted tracking-[0.1em] uppercase mb-3">{step.week}</div>
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-ink-muted text-[14px] m-0">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section ref={pricingRef} className="py-20 md:py-28 bg-bg-warm" id="pricing">
        <div className="wrap">
          <div data-r className="mb-12" style={{ opacity: 0 }}>
            <span className="eyebrow-tag">Pricing · transparent</span>
            <h2 className="mt-3.5 font-tight font-medium tracking-[-0.025em]" style={{ fontSize: 'clamp(28px,3vw,40px)' }}>
              What it costs to be certified.
            </h2>
            <p className="text-ink-muted mt-3 leading-[1.65]" style={{ fontSize: '18px', maxWidth: '56ch' }}>
              Fees cover the lab analysis and surveillance. They do <em>not</em> guarantee a passing result. Failed brands forfeit the fee.
            </p>
          </div>
          <div data-r className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start" style={{ opacity: 0 }}>
            {/* Single SKU */}
            <div className="bg-surface border border-line rounded-[var(--r-lg)] p-9">
              <span className="inline-flex items-center h-7 px-3 rounded-full border border-line text-ink-muted text-[12px] font-medium">Single SKU</span>
              <h3 className="font-tight font-medium tracking-[-0.02em] mt-[18px] mb-1.5" style={{ fontSize: '28px' }}>7-Level Certified</h3>
              <p className="text-ink-muted text-[14.5px] mb-6">For brands testing one product line.</p>
              <div className="font-tight font-medium tracking-[-0.025em] leading-none" style={{ fontSize: '48px' }}>₹85k</div>
              <div className="text-ink-muted text-[13px] mt-1">+ GST · per SKU · 12-mo validity</div>
              <hr className="border-line my-6" />
              <ul className="list-none p-0 flex flex-col gap-2.5 text-[14.5px]">
                {['All 7 standard test levels', '1 surveillance batch / year', 'Public report & brand profile', 'Digital seal artwork', 'Up to 50,000 QR codes'].map((f) => (
                  <li key={f}>✓ {f}</li>
                ))}
              </ul>
            </div>

            {/* Gold — elevated */}
            <div className="border rounded-[var(--r-lg)] p-9 md:-translate-y-2" style={{ background: 'var(--ink)', color: '#F2EFE7', borderColor: 'var(--ink)' }}>
              <span className="inline-flex items-center h-7 px-3 rounded-full text-[12px] font-medium" style={{ background: 'rgba(184,146,58,.18)', color: 'var(--gold)', border: '1px solid color-mix(in srgb,var(--gold) 40%,transparent)' }}>
                Most chosen
              </span>
              <h3 className="font-tight font-medium tracking-[-0.02em] mt-[18px] mb-1.5" style={{ fontSize: '28px', color: '#F4EFDF' }}>8-Level Gold</h3>
              <p style={{ color: '#A8A599', fontSize: '14.5px', marginBottom: '24px' }}>For brands committed to ongoing transparency.</p>
              <div className="font-tight font-medium tracking-[-0.025em] leading-none" style={{ fontSize: '48px', color: '#F4EFDF' }}>₹2.4L</div>
              <div style={{ color: '#A8A599', fontSize: '13px', marginTop: '4px' }}>+ GST · per SKU · 12-mo validity</div>
              <hr style={{ border: '0', height: '1px', background: '#2A2A22', margin: '24px 0' }} />
              <ul className="list-none p-0 flex flex-col gap-2.5 text-[14.5px]" style={{ color: '#C9C5B7' }}>
                {['Everything in 7-Level', 'WADA banned-substance screen', '4 surveillance batches / year', 'Public 18-mo dashboard', 'Gold seal & tier listing', 'Unlimited QR codes'].map((f) => (
                  <li key={f}><span style={{ color: 'var(--gold)' }}>✓</span> {f}</li>
                ))}
              </ul>
            </div>

            {/* Enterprise */}
            <div className="bg-surface border border-line rounded-[var(--r-lg)] p-9">
              <span className="inline-flex items-center h-7 px-3 rounded-full border border-line text-ink-muted text-[12px] font-medium">Portfolio</span>
              <h3 className="font-tight font-medium tracking-[-0.02em] mt-[18px] mb-1.5" style={{ fontSize: '28px' }}>Enterprise</h3>
              <p className="text-ink-muted text-[14.5px] mb-6">5+ SKUs, multi-tier coverage, account manager.</p>
              <div className="font-tight font-medium tracking-[-0.025em] leading-none" style={{ fontSize: '40px' }}>Talk to us</div>
              <div className="text-ink-muted text-[13px] mt-1">Custom pricing · volume discount</div>
              <hr className="border-line my-6" />
              <ul className="list-none p-0 flex flex-col gap-2.5 text-[14.5px]">
                {['Mix of 7-Level and Gold SKUs', 'Co-marketing on Trustified', 'Priority lab turnaround', 'Dedicated certification manager', 'Custom QR analytics dashboard'].map((f) => (
                  <li key={f}>✓ {f}</li>
                ))}
              </ul>
              <a href="mailto:brands@trustified.in" className="mt-6 flex items-center justify-center w-full h-11 rounded-[var(--r-md)] border border-line-strong font-medium text-[15px] hover:bg-bg transition-colors">
                Contact sales
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* APPLICATION FORM */}
      <section ref={applyRef} className="py-20 md:py-28" id="apply">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-20 items-start">
            <div data-r style={{ opacity: 0 }}>
              <span className="eyebrow-tag">Apply</span>
              <h2 className="mt-3.5 font-tight font-medium tracking-[-0.025em]" style={{ fontSize: 'clamp(28px,3vw,40px)' }}>
                Start your application.
              </h2>
              <p className="text-ink-muted mt-3 leading-[1.65]" style={{ fontSize: '18px' }}>
                15 minutes to fill. We respond within 2 business days with a quote, sample-pull schedule and contract.
              </p>
              <hr className="border-line my-8" />
              <div className="flex flex-col gap-[18px]">
                {[
                  { label: 'Email', value: 'brands@trustified.in' },
                  { label: 'Phone', value: '+91 80 4123 9100' },
                  { label: 'Office', value: 'Indiranagar, Bengaluru 560038' },
                ].map((c) => (
                  <div key={c.label}>
                    <div className="font-mono text-[11px] text-ink-muted tracking-[0.12em] uppercase">{c.label}</div>
                    <div className="font-medium mt-1">{c.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <form data-r className="bg-surface border border-line rounded-[var(--r-lg)] p-9 flex flex-col gap-[18px]" style={{ opacity: 0 }}
              onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[18px]">
                <div>
                  <label className="block font-medium text-[13px] mb-1.5">Brand name</label>
                  <input required placeholder="e.g. Avvatar" className="w-full h-11 px-4 rounded-[var(--r-md)] border border-line bg-bg text-[15px] focus:outline-none focus:border-accent transition-colors" />
                </div>
                <div>
                  <label className="block font-medium text-[13px] mb-1.5">Parent company</label>
                  <input placeholder="(if different)" className="w-full h-11 px-4 rounded-[var(--r-md)] border border-line bg-bg text-[15px] focus:outline-none focus:border-accent transition-colors" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[18px]">
                <div>
                  <label className="block font-medium text-[13px] mb-1.5">Your name</label>
                  <input required className="w-full h-11 px-4 rounded-[var(--r-md)] border border-line bg-bg text-[15px] focus:outline-none focus:border-accent transition-colors" />
                </div>
                <div>
                  <label className="block font-medium text-[13px] mb-1.5">Role</label>
                  <input placeholder="QC head, brand manager…" className="w-full h-11 px-4 rounded-[var(--r-md)] border border-line bg-bg text-[15px] focus:outline-none focus:border-accent transition-colors" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[18px]">
                <div>
                  <label className="block font-medium text-[13px] mb-1.5">Work email</label>
                  <input required type="email" className="w-full h-11 px-4 rounded-[var(--r-md)] border border-line bg-bg text-[15px] focus:outline-none focus:border-accent transition-colors" />
                </div>
                <div>
                  <label className="block font-medium text-[13px] mb-1.5">Phone</label>
                  <input type="tel" className="w-full h-11 px-4 rounded-[var(--r-md)] border border-line bg-bg text-[15px] focus:outline-none focus:border-accent transition-colors" />
                </div>
              </div>
              <div>
                <label className="block font-medium text-[13px] mb-1.5">Number of SKUs to certify</label>
                <select className="w-full h-11 px-4 rounded-[var(--r-md)] border border-line bg-bg text-[15px] focus:outline-none focus:border-accent transition-colors">
                  <option>1 SKU</option><option>2–4 SKUs</option><option>5–10 SKUs</option><option>10+ SKUs (enterprise)</option>
                </select>
              </div>
              <div>
                <label className="block font-medium text-[13px] mb-2">Tier of interest</label>
                <div className="flex gap-2.5 flex-wrap">
                  {['7-Level Certified', '8-Level Gold', 'Mixed / unsure'].map((t) => (
                    <button key={t} type="button" onClick={() => setSelectedTier(t)}
                      className="h-9 px-4 rounded-full border text-[13px] font-medium transition-all"
                      style={{
                        background: selectedTier === t ? 'var(--accent)' : 'transparent',
                        color: selectedTier === t ? 'white' : 'var(--ink)',
                        borderColor: selectedTier === t ? 'var(--accent)' : 'var(--line-strong)',
                      }}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block font-medium text-[13px] mb-1.5">Anything else we should know</label>
                <textarea rows={4} placeholder="Categories, target launch date, existing certifications…" className="w-full px-4 py-3.5 rounded-[var(--r-md)] border border-line bg-bg text-[15px] focus:outline-none focus:border-accent transition-colors resize-y" style={{ minHeight: '100px' }} />
              </div>
              <div className="flex gap-2 items-start text-[13px] text-ink-muted mt-2">
                <input required type="checkbox" className="mt-0.5 accent-accent" />
                <span>I understand that fees cover lab analysis and do not guarantee a passing result. Reports — pass or fail — are published.</span>
              </div>
              <button type="submit" className="h-[52px] rounded-[var(--r-md)] bg-accent text-white font-medium text-[15px] hover:bg-accent-hover transition-colors mt-2" disabled={submitted}>
                {submitted ? 'Submitted ✓' : 'Submit application'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* CHALLENGE */}
      <section ref={challengeRef} className="py-20 md:py-28 bg-bg-warm" id="challenge">
        <div className="wrap">
          <div data-r className="mb-12" style={{ opacity: 0 }}>
            <span className="eyebrow-tag">Disagree with a result?</span>
            <h2 className="mt-3.5 font-tight font-medium tracking-[-0.025em]" style={{ fontSize: 'clamp(28px,3vw,40px)' }}>
              How to challenge a Trustified report.
            </h2>
          </div>
          <div data-r className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start" style={{ opacity: 0 }}>
            <div>
              <p className="text-ink-muted leading-[1.65]" style={{ fontSize: '18px' }}>
                If your product was tested and failed, you have a structured path to dispute the finding. Reports are not retracted — but a successful re-test is appended publicly to the original.
              </p>
              <ol className="list-none p-0 mt-6 flex flex-col gap-[18px]">
                {CHALLENGE_STEPS.map((s) => (
                  <li key={s.num} className="flex gap-3.5">
                    <span className="font-mono text-ink-muted min-w-[32px]">{s.num}</span>
                    <div>
                      <div className="font-semibold">{s.title}</div>
                      <div className="text-ink-muted text-[14px] mt-0.5">{s.desc}</div>
                    </div>
                  </li>
                ))}
              </ol>
              <a href="mailto:disputes@trustified.in" className="inline-flex items-center justify-center h-11 px-6 mt-8 rounded-[var(--r-md)] border border-line-strong text-ink font-medium text-[15px] hover:bg-surface transition-colors">
                File a challenge
              </a>
            </div>
            <div className="bg-surface border border-line rounded-[var(--r-md)] p-8">
              <span className="eyebrow-tag">Important</span>
              <ul className="list-none p-0 mt-[18px] flex flex-col gap-3.5 text-[14.5px] text-ink-muted">
                <li>→ Reports are <strong className="text-ink">never deleted</strong>, regardless of dispute outcome.</li>
                <li>→ Threatening legal action does not pause publication.</li>
                <li>→ Brands cannot select the re-test lab.</li>
                <li>→ A second failed result is final. No third attempt.</li>
                <li>→ All dispute outcomes are public.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
