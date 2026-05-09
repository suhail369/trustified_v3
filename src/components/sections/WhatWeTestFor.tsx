import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const TESTS = [
  'Protein content (Kjeldahl)',
  'BCAA & EAA profile',
  'Banned anabolic agents',
  'Heavy metals — Pb, As, Cd, Hg',
  'Pesticide residues',
  'Microbial load',
  'Added sugars & spiking agents',
  'NMR sugar profile (honey)',
  'Vitamin assays — D3, B12',
  'Aflatoxin & mycotoxins',
]

const STANDARDS = [
  'ISO 17025 lab',
  'Blind-coded samples',
  'Original PDF certificates',
  'Video-documented unboxing',
  'Brand-funded? No.',
  'Public methodology',
  'Re-test on dispute',
  'Consumer-funded reports',
]

function MarqueeTrack({
  items,
  prefix,
  reverse = false,
}: {
  items: string[]
  prefix: string
  reverse?: boolean
}) {
  const doubled = [...items, ...items]

  return (
    <div className="overflow-hidden flex py-2 marquee-wrap" style={{ maskImage: 'linear-gradient(90deg, transparent, #000 80px, #000 calc(100% - 80px), transparent)' }}>
      <div className={reverse ? 'marquee-track-rev flex gap-12 flex-shrink-0' : 'marquee-track flex gap-12 flex-shrink-0'}>
        {doubled.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-2 h-12 px-[18px] border border-line rounded-pill text-[14px] font-medium text-ink bg-surface whitespace-nowrap"
          >
            <span aria-hidden className="opacity-50">{prefix}</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export function WhatWeTestFor() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const head = containerRef.current?.querySelector('[data-head]')
      if (head) {
        gsap.from(head, {
          opacity: 0,
          y: 16,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: { trigger: head, start: 'top 85%', once: true },
        })
      }
    },
    { scope: containerRef, dependencies: [] },
  )

  return (
    <section ref={containerRef} className="py-14">
      <div className="wrap mb-6">
        <span data-head className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.12em] uppercase text-ink-muted">
          <span className="inline-block w-6 h-px bg-ink-muted" />
          Every sample is screened for
        </span>
      </div>
      <MarqueeTrack items={TESTS} prefix="⬢" />
      <div className="mt-3.5">
        <MarqueeTrack items={STANDARDS} prefix="◆" reverse />
      </div>
    </section>
  )
}
