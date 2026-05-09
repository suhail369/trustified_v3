import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { value: '217', label: 'Products lab-tested' },
  { value: '42', suffix: '%', label: 'Failure rate to date' },
  { value: '28', label: 'Brands certified' },
  { value: 'Eurofins', label: 'Independent lab partner' },
]

/* Border rules for 2-col mobile / 4-col desktop */
const CELL_BORDER = [
  'border-r border-b md:border-b-0',         // 0: right + bottom-on-mobile
  'border-b md:border-b-0 md:border-r',       // 1: bottom-on-mobile, right-on-desktop
  'border-r',                                  // 2: right always
  '',                                          // 3: no border
]

export function Stats() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const cells = containerRef.current?.querySelectorAll('[data-stat]')
      if (!cells?.length) return
      gsap.from(cells, {
        opacity: 0,
        y: 16,
        duration: 0.5,
        stagger: { each: 0.1 },
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          once: true,
        },
      })
    },
    { scope: containerRef, dependencies: [] },
  )

  return (
    <section ref={containerRef}>
      <div className="wrap">
        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-b border-line">
          {STATS.map((stat, i) => (
            <div
              key={i}
              data-stat
              className={`py-8 px-6 border-line ${CELL_BORDER[i]}`}
            >
              <div
                className="font-tight font-medium tracking-[-0.025em] leading-none mb-2"
                style={{ fontSize: 'clamp(36px,4vw,48px)' }}
              >
                {stat.value}
                {stat.suffix && (
                  <span className="text-[0.6em] text-ink-muted font-normal">{stat.suffix}</span>
                )}
              </div>
              <div className="text-[13px] text-ink-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
