import { useRef, type RefObject } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { EASE, DURATION } from '@/animations/variants'

gsap.registerPlugin(ScrollTrigger)

interface ScrollRevealOptions {
  y?: number
  duration?: number
  stagger?: number
  start?: string
  delay?: number
}

/**
 * Attach a scroll-triggered fade-up reveal to each matching selector within scope.
 * Returns a ref to use as the scope container.
 */
export function useScrollReveal<T extends HTMLElement = HTMLElement>(
  selector: string,
  options: ScrollRevealOptions = {},
): RefObject<T | null> {
  const containerRef = useRef<T>(null)

  const {
    y = 28,
    duration = DURATION.base,
    stagger = 0,
    start = 'top 80%',
    delay = 0,
  } = options

  useGSAP(
    () => {
      const els = containerRef.current?.querySelectorAll(selector)
      if (!els?.length) return

      gsap.from(els, {
        opacity: 0,
        y,
        duration,
        stagger,
        delay,
        ease: EASE.out,
        scrollTrigger: {
          trigger: containerRef.current,
          start,
          once: true,
        },
      })
    },
    { scope: containerRef, dependencies: [] },
  )

  return containerRef
}

/**
 * Stagger-reveal a grid of items as they enter the viewport.
 */
export function useStaggerReveal<T extends HTMLElement = HTMLElement>(
  selector = '[data-reveal]',
): RefObject<T | null> {
  const ref = useRef<T>(null)

  useGSAP(
    () => {
      const items = ref.current?.querySelectorAll(selector)
      if (!items?.length) return

      gsap.from(items, {
        opacity: 0,
        y: 20,
        duration: DURATION.base,
        stagger: { each: 0.09, from: 'start', ease: EASE.out },
        ease: EASE.out,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
          once: true,
        },
      })
    },
    { scope: ref, dependencies: [] },
  )

  return ref
}
