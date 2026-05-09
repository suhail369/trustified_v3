import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  { num: '01', label: 'Anonymous purchase' },
  { num: '02', label: 'Documentation & coding' },
  { num: '03', label: 'Lab analysis at Eurofins' },
  { num: '04', label: 'Publication & archive' },
]

const LEVELS_STANDARD = [
  { code: 'L1', title: 'Identity verification', desc: 'Confirms ingredient identity matches label claim.' },
  { code: 'L2', title: 'Active content', desc: 'Quantitative protein, vitamin or active assay vs. label.' },
  { code: 'L3', title: 'Heavy metals', desc: 'Pb, As, Cd, Hg within FSSAI limits.' },
  { code: 'L4', title: 'Microbial safety', desc: 'TPC, yeast, mould, E. coli, Salmonella.' },
  { code: 'L5', title: 'Spiking detection', desc: 'Free amino acids, melamine, urea — added to fake protein numbers.' },
  { code: 'L6', title: 'Allergen integrity', desc: 'Cross-contamination of soy, gluten, dairy where claimed-free.' },
  { code: 'L7', title: 'Label compliance', desc: 'Nutrition panel, claims, FSSAI numbering.' },
]

const LEVELS_GOLD = [
  { code: 'L1–7', title: 'All standard tests', desc: 'Same protocol as 7-Level certification.', gold: true },
  { code: 'L8', title: 'WADA-banned screening', desc: '280+ prohibited substances — anabolic agents, stimulants, masking agents.', gold: true },
  { code: '+', title: 'Quarterly surveillance', desc: '4 surprise batch pulls per year. Any single fail = suspension.', gold: true },
  { code: '+', title: 'Tighter limits', desc: 'Heavy metal thresholds 2× stricter than FSSAI minima.', gold: true },
  { code: '+', title: 'Public dashboard', desc: 'Brand profile shows rolling 18-month test history publicly.', gold: true },
  { code: '+', title: 'Gold seal & QR', desc: 'Distinct gold-tier badge with batch-level QR verification.', gold: true },
]

const COMPARE_ROWS = [
  { param: 'Active content (protein/vitamin/etc.)', standard: '✓', gold: '✓' },
  { param: 'Heavy metals (Pb, As, Cd, Hg)', standard: 'FSSAI limits', gold: '2× stricter', goldBold: true },
  { param: 'Microbial & pesticide safety', standard: '✓', gold: '✓' },
  { param: 'Spiking detection', standard: '✓', gold: '✓' },
  { param: 'WADA-banned substances', standard: '—', gold: '280+ compounds' },
  { param: 'Surveillance batches per year', standard: '1', gold: '4', mono: true },
  { param: 'Public test history dashboard', standard: '—', gold: 'Rolling 18 months' },
  { param: 'Certificate validity', standard: '12 months', gold: '12 months, suspension on fail' },
]

const CATEGORIES = [
  { label: 'Sports nutrition', items: 'Whey, casein, mass gainers, BCAA, pre-workout', desc: 'Most-tested category. Tested for label-claim accuracy, spiking and banned substances.' },
  { label: 'Vitamins & minerals', items: 'Multivitamins, vitamin D3, B12, omega-3', desc: 'Active content vs. label, plus stability over shelf life.' },
  { label: 'Honey', items: 'Branded raw & processed honey (NMR)', desc: 'NMR profiling detects rice/corn syrup adulteration that older C4 tests miss.' },
  { label: 'Apple cider vinegar', items: '"With mother", organic, flavoured', desc: 'Tests acidity, fermentation source and acetic acid origin.' },
  { label: 'Protein bars', items: 'Whey, plant, milk-protein bars', desc: 'Macros, label compliance, hidden sugars.' },
  { label: 'Wellness', items: 'Ashwagandha, collagen, probiotics', desc: 'Active compound concentration and microbial integrity.' },
]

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

export function HowItWorksPage() {
  const [activeStep, setActiveStep] = useState(0)
  const heroRef = useRef<HTMLDivElement>(null)
  const statsRef = useReveal()
  const processRef = useRef<HTMLDivElement>(null)
  const levelsRef = useReveal()
  const compareRef = useReveal()
  const categoriesRef = useReveal()
  const ctaRef = useReveal()

  useGSAP(() => {
    const els = heroRef.current?.querySelectorAll('[data-r]')
    if (!els?.length) return
    gsap.fromTo(els, { opacity: 0, y: 24 }, {
      opacity: 1, y: 0, duration: 0.65, stagger: 0.1, ease: 'expo.out',
    })
  }, { scope: heroRef })

  useGSAP(() => {
    const articles = processRef.current?.querySelectorAll('article')
    if (!articles?.length) return
    articles.forEach((article, i) => {
      ScrollTrigger.create({
        trigger: article,
        start: 'top 50%',
        end: 'bottom 50%',
        onEnter: () => setActiveStep(i),
        onEnterBack: () => setActiveStep(i),
      })
      gsap.fromTo(article, { opacity: 0, y: 32 }, {
        opacity: 1, y: 0, duration: 0.7, ease: 'power2.out',
        scrollTrigger: { trigger: article, start: 'top 80%', once: true },
      })
    })
  }, { scope: processRef })

  return (
    <main>
      {/* HERO */}
      <section ref={heroRef} className="py-[72px] pb-14">
        <div className="wrap">
          <span data-r className="eyebrow-tag" style={{ opacity: 0 }}>Methodology · Updated Feb 2026</span>
          <h1 data-r className="mt-6 mb-5 font-tight font-medium tracking-[-0.025em] leading-[1.05] text-balance" style={{ fontSize: 'clamp(36px,4.5vw,56px)', maxWidth: '18ch', opacity: 0 }}>
            How we test supplements without ever telling the brand.
          </h1>
          <p data-r className="text-ink-muted leading-[1.65] mb-8" style={{ fontSize: 'clamp(17px,1.4vw,20px)', maxWidth: '60ch', opacity: 0 }}>
            A complete walkthrough of the four-step Trustified protocol — from anonymous purchase to public report. Plus the 7-Level certification standard and the 8-Level Gold tier reserved for repeat passers.
          </p>
          <div data-r className="flex flex-wrap gap-3" style={{ opacity: 0 }}>
            <a href="#process" className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-[var(--r-md)] bg-accent text-white font-medium text-[15px] hover:bg-accent-hover transition-colors">
              Read the process
            </a>
            <a href="#levels" className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-[var(--r-md)] border border-line-strong text-ink font-medium text-[15px] hover:bg-surface transition-colors">
              Compare testing tiers
            </a>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div ref={statsRef} className="border-t border-b border-line">
        <div className="wrap py-0">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {[
              { num: '42', lbl: 'Lab parameters per sample' },
              { num: '21 days', lbl: 'Avg. turnaround per report' },
              { num: '100%', lbl: 'Brand-blind sampling' },
              { num: '0', lbl: 'Reports retracted to date' },
            ].map((s, i) => (
              <div data-r key={i} className={`py-10 px-8 ${[
                'border-r border-b md:border-b-0 border-line',
                'border-b md:border-b-0 md:border-r md:border-line',
                'border-r border-line',
                '',
              ][i]}`} style={{ opacity: 0 }}>
                <div className="font-tight font-medium tracking-[-0.025em]" style={{ fontSize: 'clamp(36px,3.5vw,52px)' }}>{s.num}</div>
                <div className="text-ink-muted text-[13.5px] mt-2">{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PROCESS */}
      <section className="py-20 md:py-28" id="process">
        <div className="wrap">
          <div className="mb-14">
            <span className="eyebrow-tag">The four steps</span>
            <h2 className="mt-3.5 font-tight font-medium tracking-[-0.025em]" style={{ fontSize: 'clamp(28px,3vw,40px)' }}>
              From shelf to public report.
            </h2>
            <p className="text-ink-muted mt-3 leading-[1.65]" style={{ fontSize: '18px', maxWidth: '54ch' }}>
              Every report you read on Trustified follows this exact sequence. No shortcuts, no exceptions, no brand-supplied samples.
            </p>
          </div>

          <div ref={processRef} className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-16 items-start">
            {/* Sticky step rail */}
            <aside className="hidden lg:block sticky top-24">
              <div className="font-mono text-[11px] tracking-[0.16em] text-ink-muted uppercase mb-4">Sequence</div>
              <ol className="border-l border-line flex flex-col">
                {STEPS.map((s, i) => (
                  <li
                    key={i}
                    className="py-4 px-5 -ml-px transition-all"
                    style={{
                      borderLeft: activeStep === i ? '2px solid var(--accent)' : '1px solid transparent',
                    }}
                  >
                    <span className="font-mono text-[11px] text-ink-muted">{s.num}</span>
                    <div className={`mt-1 text-[15px] ${activeStep === i ? 'font-semibold text-ink' : 'font-medium text-ink-muted'}`}>{s.label}</div>
                  </li>
                ))}
              </ol>
            </aside>

            {/* Articles */}
            <div className="flex flex-col gap-20">
              <article>
                <div className="font-mono text-[13px] text-ink-muted mb-2">Step 01</div>
                <h3 className="font-tight font-medium tracking-[-0.02em] mb-4" style={{ fontSize: '32px' }}>We buy. Brands never ship.</h3>
                <p className="text-ink-muted leading-[1.65] mb-7" style={{ fontSize: '18px', maxWidth: '58ch' }}>
                  Mystery-shopper accounts on Amazon, Flipkart, Healthkart, Tata 1mg and physical retail. The same SKUs you would buy. No bulk samples couriered by the brand, no "media kits", no review units.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {[
                    { label: 'Source', value: '3 separate channels' },
                    { label: 'Identity', value: 'Mystery accounts' },
                    { label: 'Funded by', value: 'Trustified, never brand' },
                  ].map((c) => (
                    <div key={c.label} className="bg-surface border border-line rounded-[var(--r-md)] p-[18px]" style={{ padding: '18px' }}>
                      <div className="font-mono text-[11px] text-ink-muted">{c.label}</div>
                      <div className="font-semibold mt-1.5 text-[14.5px]">{c.value}</div>
                    </div>
                  ))}
                </div>
              </article>

              <article>
                <div className="font-mono text-[13px] text-ink-muted mb-2">Step 02</div>
                <h3 className="font-tight font-medium tracking-[-0.02em] mb-4" style={{ fontSize: '32px' }}>Sealed, filmed, recoded.</h3>
                <p className="text-ink-muted leading-[1.65] mb-7" style={{ fontSize: '18px', maxWidth: '58ch' }}>
                  Every product is unboxed on camera. Tamper-seal, batch number, manufacture and expiry dates are documented before any container is opened. The bottle is then assigned a blind code (e.g. <code className="font-mono text-[14px] bg-surface border border-line px-1.5 py-0.5 rounded-md">TR-2026-0241</code>) and the brand label is masked before the sample leaves our office.
                </p>
                <div className="bg-bg-warm border border-line rounded-[var(--r-md)] p-6">
                  <span className="eyebrow-tag">Sample envelope</span>
                  <div className="font-mono text-[13.5px] leading-[2] mt-3.5 text-ink">
                    SAMPLE_ID&nbsp;&nbsp;&nbsp;&nbsp;TR-2026-0241<br />
                    CATEGORY&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Whey · 1kg<br />
                    BATCH&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[redacted to lab]<br />
                    MFG&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[redacted to lab]<br />
                    VIDEO_REF&nbsp;&nbsp;&nbsp;&nbsp;UNB-241.mp4 · sha256: 4f0a…
                  </div>
                </div>
              </article>

              <article>
                <div className="font-mono text-[13px] text-ink-muted mb-2">Step 03</div>
                <h3 className="font-tight font-medium tracking-[-0.02em] mb-4" style={{ fontSize: '32px' }}>Eurofins runs 42 parameters.</h3>
                <p className="text-ink-muted leading-[1.65] mb-7" style={{ fontSize: '18px', maxWidth: '58ch' }}>
                  Samples go to Eurofins Analytical Services — ISO 17025 accredited, NABL certified — under the blind code only. The lab analyst tests against label claims and Indian regulatory limits, not against any brand specification.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-surface border border-line rounded-[var(--r-md)] p-5">
                    <span className="eyebrow-tag">Macros & assays</span>
                    <ul className="font-mono text-[13.5px] leading-[2] mt-3.5 text-ink-muted list-none p-0">
                      <li>→ Total protein (Kjeldahl)</li>
                      <li>→ BCAA · EAA · glutamine</li>
                      <li>→ Vitamin assays (D3, B12, C…)</li>
                      <li>→ NMR sugar profile (honey)</li>
                      <li>→ Acidity & pH (vinegar)</li>
                    </ul>
                  </div>
                  <div className="bg-surface border border-line rounded-[var(--r-md)] p-5">
                    <span className="eyebrow-tag">Safety screen</span>
                    <ul className="font-mono text-[13.5px] leading-[2] mt-3.5 text-ink-muted list-none p-0">
                      <li>→ Heavy metals (Pb, As, Cd, Hg)</li>
                      <li>→ Pesticide residues</li>
                      <li>→ Microbial & yeast count</li>
                      <li>→ Aflatoxin & mycotoxins</li>
                      <li>→ WADA-banned anabolics (Gold)</li>
                    </ul>
                  </div>
                </div>
              </article>

              <article>
                <div className="font-mono text-[13px] text-ink-muted mb-2">Step 04</div>
                <h3 className="font-tight font-medium tracking-[-0.02em] mb-4" style={{ fontSize: '32px' }}>Published. Archived. Final.</h3>
                <p className="text-ink-muted leading-[1.65] mb-7" style={{ fontSize: '18px', maxWidth: '58ch' }}>
                  Pass or fail, the lab certificate is uploaded to Trustified <em>as the lab issued it</em>. No marketing summary, no spin layer. Brands cannot edit, retract or pay to remove a report — they can only request a re-test at a different lab, at their own cost.
                </p>
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-start gap-4 bg-pass-bg border border-[color-mix(in_srgb,var(--pass)_20%,transparent)] rounded-[var(--r-md)] p-5">
                    <div className="flex-shrink-0 w-9 h-9 rounded-full bg-[color-mix(in_srgb,var(--pass)_15%,transparent)] text-pass flex items-center justify-center">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12l4 4L19 6"/></svg>
                    </div>
                    <div>
                      <div className="font-mono text-[11px] text-pass tracking-[0.1em] uppercase">Pass scenario</div>
                      <h3 className="mt-1 font-semibold text-[17px]">Report goes live, brand may apply for the certified seal.</h3>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 bg-fail-bg border border-[color-mix(in_srgb,var(--fail)_20%,transparent)] rounded-[var(--r-md)] p-5">
                    <div className="flex-shrink-0 w-9 h-9 rounded-full bg-[color-mix(in_srgb,var(--fail)_15%,transparent)] text-fail flex items-center justify-center">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18"/></svg>
                    </div>
                    <div>
                      <div className="font-mono text-[11px] text-fail tracking-[0.1em] uppercase">Fail scenario</div>
                      <h3 className="mt-1 font-semibold text-[17px]">Report goes live, brand notified, can challenge with paid re-test.</h3>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* LEVELS */}
      <section ref={levelsRef} className="py-20 md:py-28 bg-bg-warm" id="levels">
        <div className="wrap">
          <div data-r className="mb-12" style={{ opacity: 0 }}>
            <span className="eyebrow-tag">Certification tiers</span>
            <h2 className="mt-3.5 font-tight font-medium tracking-[-0.025em]" style={{ fontSize: 'clamp(28px,3vw,40px)' }}>
              7-Level standard. 8-Level Gold.
            </h2>
            <p className="text-ink-muted mt-3 leading-[1.65]" style={{ fontSize: '18px', maxWidth: '58ch' }}>
              Two tiers, one philosophy. Standard certification covers what every consumer needs to know. Gold adds longitudinal surveillance and WADA-banned-substance screening for elite brands.
            </p>
          </div>
          <div data-r className="grid grid-cols-1 lg:grid-cols-2 gap-6" style={{ opacity: 0 }}>
            {/* 7-Level */}
            <div className="bg-surface border border-line rounded-[var(--r-lg)] p-10">
              <span className="inline-flex items-center h-7 px-3 rounded-full border border-line text-ink-muted text-[12px] font-medium tracking-[0.04em]">7-Level standard</span>
              <h3 className="font-tight font-medium tracking-[-0.02em] mt-[18px] mb-3" style={{ fontSize: '28px' }}>Trustified Certified</h3>
              <p className="text-ink-muted text-[15px] mb-6 leading-[1.65]">
                The baseline tier. Single-batch lab analysis. Award lasts 12 months, with 1 surveillance pull during that window.
              </p>
              <hr className="border-line my-6" />
              <ol className="flex flex-col gap-3.5 list-none p-0">
                {LEVELS_STANDARD.map((l) => (
                  <li key={l.code} className="flex gap-3.5 items-start">
                    <span className="font-mono text-[13px] text-ink-muted min-w-[26px]">{l.code}</span>
                    <div>
                      <div className="font-semibold">{l.title}</div>
                      <div className="text-ink-muted text-[14px] mt-0.5">{l.desc}</div>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link to="/for-brands#apply" className="inline-flex items-center justify-center h-11 px-6 rounded-[var(--r-md)] bg-accent text-white font-medium text-[15px] hover:bg-accent-hover transition-colors">
                  Apply for 7-Level
                </Link>
                <Link to="/for-brands#pricing" className="inline-flex items-center h-11 px-2 text-accent font-medium text-[15px] hover:underline">
                  Pricing →
                </Link>
              </div>
            </div>

            {/* 8-Level Gold */}
            <div className="border rounded-[var(--r-lg)] p-10"
              style={{ background: 'linear-gradient(150deg,var(--gold-bg) 0%,var(--surface) 70%)', borderColor: 'color-mix(in srgb,var(--gold) 35%,transparent)' }}>
              <span className="inline-flex items-center h-7 px-3 rounded-full text-gold text-[12px] font-medium tracking-[0.04em]"
                style={{ background: 'rgba(184,146,58,.15)', border: '1px solid color-mix(in srgb,var(--gold) 30%,transparent)' }}>
                8-Level gold
              </span>
              <h3 className="font-tight font-medium tracking-[-0.02em] mt-[18px] mb-3" style={{ fontSize: '28px' }}>Trustified Gold</h3>
              <p className="text-ink-muted text-[15px] mb-6 leading-[1.65]">
                For brands committed to ongoing transparency. Everything in 7-Level, plus surveillance batches every quarter and WADA banned-substance screening.
              </p>
              <hr className="my-6" style={{ borderColor: 'color-mix(in srgb,var(--gold) 30%,transparent)' }} />
              <ol className="flex flex-col gap-3.5 list-none p-0">
                {LEVELS_GOLD.map((l) => (
                  <li key={l.code} className="flex gap-3.5 items-start">
                    <span className="font-mono text-[13px] min-w-[26px]" style={{ color: 'var(--gold)' }}>{l.code}</span>
                    <div>
                      <div className="font-semibold">{l.title}</div>
                      <div className="text-ink-muted text-[14px] mt-0.5">{l.desc}</div>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link to="/for-brands#apply" className="inline-flex items-center justify-center h-11 px-6 rounded-[var(--r-md)] bg-accent text-white font-medium text-[15px] hover:bg-accent-hover transition-colors">
                  Apply for Gold
                </Link>
                <Link to="/results" className="inline-flex items-center h-11 px-2 text-accent font-medium text-[15px] hover:underline">
                  View Gold brands →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section ref={compareRef} className="py-20 md:py-28">
        <div className="wrap">
          <div data-r className="mb-10" style={{ opacity: 0 }}>
            <span className="eyebrow-tag">At a glance</span>
            <h2 className="mt-3.5 font-tight font-medium tracking-[-0.025em]" style={{ fontSize: 'clamp(28px,3vw,40px)' }}>
              Standard vs. Gold
            </h2>
          </div>
          <div data-r className="bg-surface border border-line rounded-[var(--r-lg)] overflow-hidden" style={{ opacity: 0 }}>
            <table className="w-full">
              <thead>
                <tr className="border-b border-line">
                  <th className="text-left px-6 py-4 text-[13px] font-semibold tracking-[0.04em] uppercase text-ink-muted">Parameter</th>
                  <th className="text-left px-6 py-4 text-[13px] font-semibold tracking-[0.04em] uppercase text-ink-muted">7-Level</th>
                  <th className="text-left px-6 py-4 text-[13px] font-semibold tracking-[0.04em] uppercase text-ink-muted">8-Level Gold</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row, i) => (
                  <tr key={i} className="border-b border-line last:border-0 hover:bg-bg transition-colors">
                    <td className="px-6 py-4 text-[14.5px]">{row.param}</td>
                    <td className="px-6 py-4 text-[14.5px] font-mono">{row.standard}</td>
                    <td className="px-6 py-4 text-[14.5px]">
                      {row.goldBold ? <strong>{row.gold}</strong> : <span className={row.mono ? 'font-mono font-semibold' : ''}>{row.gold}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section ref={categoriesRef} className="py-20 md:py-28 bg-bg-warm">
        <div className="wrap">
          <div data-r className="mb-12" style={{ opacity: 0 }}>
            <span className="eyebrow-tag">Product categories</span>
            <h2 className="mt-3.5 font-tight font-medium tracking-[-0.025em]" style={{ fontSize: 'clamp(28px,3vw,40px)' }}>
              What we currently test.
            </h2>
            <p className="text-ink-muted mt-3 leading-[1.65]" style={{ fontSize: '18px' }}>
              Categories grow as consumer requests come in. Don't see yours?{' '}
              <button className="text-accent font-medium hover:underline">Request a test →</button>
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {CATEGORIES.map((cat, i) => (
              <div data-r key={i} className="bg-surface border border-line rounded-[var(--r-md)] p-6" style={{ opacity: 0 }}>
                <span className="eyebrow-tag">{cat.label}</span>
                <h4 className="font-semibold mt-3.5 mb-1.5">{cat.items}</h4>
                <p className="text-ink-muted text-[14px] m-0">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section ref={ctaRef} className="py-20 md:py-28">
        <div className="wrap">
          <div data-r className="rounded-[var(--r-lg)] p-10 md:p-16 text-center" style={{ background: 'linear-gradient(135deg,#1F3D2B 0%,#16301F 60%,#0E1E14 100%)', opacity: 0 }}>
            <span className="eyebrow-tag" style={{ color: '#D9C68A' }}>Next</span>
            <h2 className="font-tight font-medium tracking-[-0.025em] mt-3.5 mx-auto" style={{ fontSize: 'clamp(26px,3vw,40px)', color: '#F4EFDF', maxWidth: '18ch' }}>
              Read the reports. Or apply for the seal.
            </h2>
            <p className="mt-4 leading-[1.65]" style={{ color: '#C9C2A8', fontSize: '18px', maxWidth: '48ch', margin: '18px auto 0' }}>
              Whether you're checking a product before checkout or a brand earning the badge — the data lives at the same address.
            </p>
            <div className="flex flex-wrap gap-3 justify-center mt-8">
              <Link to="/results" className="inline-flex items-center justify-center h-11 px-6 rounded-[var(--r-md)] font-medium text-[15px] transition-colors hover:opacity-90"
                style={{ background: '#F2EFE7', color: '#13140F' }}>
                Browse the database
              </Link>
              <Link to="/for-brands#apply" className="inline-flex items-center justify-center h-11 px-6 rounded-[var(--r-md)] border font-medium text-[15px] transition-colors hover:bg-white/10"
                style={{ color: '#F4EFDF', borderColor: '#F4EFDF' }}>
                Get certified
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
