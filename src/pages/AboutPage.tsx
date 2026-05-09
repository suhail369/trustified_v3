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

const PRINCIPLES = [
  { num: '01', title: 'Brands never ship samples to us.', desc: 'Every sample is bought off-shelf at retail. Brand "review units" are refused.' },
  { num: '02', title: 'The lab never sees the brand name.', desc: 'Samples are recoded before they leave our office. Eurofins analysts test against label, not brand.' },
  { num: '03', title: 'Reports are published as the lab issues them.', desc: 'No editorial filter, no "PR-friendly" rewrite. The PDF on your screen is the PDF Eurofins emailed us.' },
  { num: '04', title: 'Failed reports cannot be deleted.', desc: 'Brands can challenge with a paid re-test at a different lab. The original stays online forever.' },
  { num: '05', title: 'Certification fees cover labs, not outcomes.', desc: 'A brand pays the same fee whether they pass or fail. Failed brands forfeit the fee and the report goes live anyway. There is no version of this where money buys a certificate.', wide: true },
]

const TEAM = [
  { initials: 'PG', name: 'Pratik Gandhi', role: 'Founder · Head of testing', bio: 'Former food chemist at ITC. Started Trustified after a personal whey protein test failed three Indian top-sellers in 2022.' },
  { initials: 'AR', name: 'Aanya Raj', role: 'Head of operations', bio: 'Owns the chain-of-custody. Builds the mystery-shopper systems. Reads every Eurofins certificate before it goes live.' },
  { initials: 'SK', name: 'Suhail Khan', role: 'Design & product', bio: 'Designed the QR-batch verification flow and the public reports interface. Believes data UX is the actual product.' },
]

const FAQS = [
  { q: 'Are you a government body?', a: 'No. Trustified is a private, independent testing platform. We are not affiliated with FSSAI or any regulator. Our standards are stricter than FSSAI minima — but our reports are not legal verdicts.' },
  { q: 'Can a brand pay you to remove a failing report?', a: 'No. We have refused six-figure offers to retract reports. Reports stay online for the life of the company. The only path is a paid re-test at a different lab; if the re-test passes, the new result is appended below the original.' },
  { q: 'How do you fund operations?', a: 'Three streams: (1) certification fees from brands that voluntarily apply, (2) revenue from shop.trustified.in selling certified products, (3) the Trustified app\'s premium features. We do not run brand-paid advertising on the testing pages.' },
  { q: "What if my brand doesn't agree with a result?", a: 'File a dispute within 14 days. Pay the re-test fee. A neutral NABL inspector pulls a fresh sample. A different lab tests it. Whatever that lab says is appended publicly to the report.' },
  { q: 'How can a consumer request a product be tested?', a: 'Use the "Request testing" button in the Trustified app or email request@trustified.in. We prioritise products with high request volume and category gaps.' },
]

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="bg-surface border border-line rounded-[var(--r-md)] overflow-hidden">
      <button className="w-full flex items-center justify-between px-7 py-6 text-left font-medium text-[17px] hover:bg-bg transition-colors" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span>{q}</span>
        <span className="text-ink-muted ml-4 text-xl leading-none">{open ? '−' : '+'}</span>
      </button>
      {open && <div className="px-7 pb-6 text-ink-muted text-[15px] leading-[1.7]">{a}</div>}
    </div>
  )
}

export function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const numbersRef = useReveal()
  const principlesRef = useReveal()
  const faqRef = useReveal()

  useGSAP(() => {
    const els = heroRef.current?.querySelectorAll('[data-r]')
    if (!els?.length) return
    gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.65, stagger: 0.1, ease: 'expo.out' })
  }, { scope: heroRef })

  return (
    <main>
      <section ref={heroRef} className="py-20">
        <div className="wrap">
          <span data-r className="eyebrow-tag" style={{ opacity: 0 }}>About Trustified</span>
          <h1 data-r className="mt-6 mb-6 font-tight font-medium tracking-[-0.025em] leading-[1.05] text-balance" style={{ fontSize: 'clamp(34px,4vw,52px)', maxWidth: '18ch', opacity: 0 }}>
            Independent lab data, in front of the people who actually buy the bottle.
          </h1>
          <p data-r className="text-ink-muted leading-[1.65]" style={{ fontSize: 'clamp(17px,1.4vw,21px)', maxWidth: '62ch', opacity: 0 }}>
            Trustified started in 2022 because the Indian supplement market had no consumer-facing audit. Brands self-certified. Influencers monetised the trust gap. We decided to be the auditor that nobody invites — and to publish every report regardless of who pays.
          </p>
        </div>
      </section>

      <section ref={numbersRef} className="py-16 bg-bg-warm">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div data-r style={{ opacity: 0 }}>
              <span className="eyebrow-tag">By the numbers</span>
              <h2 className="mt-3.5 font-tight font-medium tracking-[-0.025em]" style={{ fontSize: 'clamp(24px,2.8vw,38px)' }}>
                3 years. 217 reports. Zero retractions.
              </h2>
              <p className="text-ink-muted mt-3 leading-[1.65]" style={{ fontSize: '18px' }}>
                Started with one whey protein SKU and a YouTube channel. Today: a national database, an iOS/Android app, 28 certified brands, and a lab pipeline that processes ~20 samples per month.
              </p>
            </div>
            <div data-r className="grid grid-cols-2 gap-3" style={{ opacity: 0 }}>
              {[{ num: '217', lbl: 'Products tested' }, { num: '28', lbl: 'Brands certified' }, { num: '42%', lbl: 'Failure rate' }, { num: '2.1M', lbl: 'YouTube subs' }].map((s) => (
                <div key={s.lbl} className="bg-surface border border-line rounded-[var(--r-md)] p-6">
                  <div className="font-mono font-medium tracking-[-0.02em]" style={{ fontSize: '36px' }}>{s.num}</div>
                  <div className="text-ink-muted text-[13px] mt-1.5">{s.lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section ref={principlesRef} className="py-20 md:py-28">
        <div className="wrap">
          <div data-r className="mb-12" style={{ opacity: 0 }}>
            <span className="eyebrow-tag">Operating principles</span>
            <h2 className="mt-3.5 font-tight font-medium tracking-[-0.025em]" style={{ fontSize: 'clamp(28px,3vw,40px)' }}>
              Five rules. They override everything else.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {PRINCIPLES.map((p) => (
              <div data-r key={p.num} className={`bg-surface border border-line rounded-[var(--r-md)] p-8 ${p.wide ? 'md:col-span-2' : ''}`} style={{ opacity: 0 }}>
                <span className="font-mono text-[12px] text-ink-muted">{p.num}</span>
                <h3 className="font-semibold mt-2.5 mb-2">{p.title}</h3>
                <p className="text-ink-muted text-[14.5px] m-0" style={{ maxWidth: p.wide ? '60ch' : undefined }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28" style={{ background: '#13140F' }}>
        <div className="wrap">
          <div className="mb-12">
            <span className="eyebrow-tag" style={{ color: '#D9C68A' }}>Who runs this</span>
            <h2 className="mt-3.5 font-tight font-medium tracking-[-0.025em]" style={{ fontSize: 'clamp(28px,3vw,40px)', color: '#F4EFDF' }}>
              A small team. Deliberately.
            </h2>
            <p className="mt-3 leading-[1.65]" style={{ color: '#A8A599', fontSize: '18px', maxWidth: '54ch' }}>
              Smaller team = harder for a brand to lobby, easier for us to keep methodology consistent. We've turned down growth capital twice to stay this size.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TEAM.map((member) => (
              <div key={member.name} className="p-6 rounded-[var(--r-md)]" style={{ background: '#1a1b15', border: '1px solid #2A2A22' }}>
                <div className="w-16 h-16 rounded-full flex items-center justify-center font-tight font-semibold mb-4" style={{ background: '#2A2A22', color: '#D9C68A' }}>
                  {member.initials}
                </div>
                <h4 className="font-semibold mb-1" style={{ color: '#F4EFDF' }}>{member.name}</h4>
                <div className="font-mono text-[12px] tracking-[0.06em]" style={{ color: '#7E7B70' }}>{member.role}</div>
                <p className="text-[14px] leading-[1.6] mt-3.5 m-0" style={{ color: '#A8A599' }}>{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={faqRef} className="py-20 md:py-28" id="faq">
        <div className="wrap">
          <div data-r className="mb-12" style={{ opacity: 0 }}>
            <span className="eyebrow-tag">FAQ</span>
            <h2 className="mt-3.5 font-tight font-medium tracking-[-0.025em]" style={{ fontSize: 'clamp(28px,3vw,40px)' }}>
              Questions consumers and brands ask us most.
            </h2>
          </div>
          <div data-r className="flex flex-col gap-2 max-w-[880px]" style={{ opacity: 0 }}>
            {FAQS.map((faq) => <FaqItem key={faq.q} {...faq} />)}
          </div>
        </div>
      </section>
    </main>
  )
}
