import type { gsap } from 'gsap'

export type GSAPVars = Parameters<typeof gsap.to>[1]

export const DURATION = {
  fast: 0.4,
  base: 0.6,
  slow: 0.8,
} as const

export const EASE = {
  out: 'power2.out',
  outExpo: 'expo.out',
  inOut: 'power2.inOut',
} as const

export const fadeUp: GSAPVars = {
  opacity: 0,
  y: 24,
  duration: DURATION.base,
  ease: EASE.out,
}

export const fadeIn: GSAPVars = {
  opacity: 0,
  duration: DURATION.base,
  ease: EASE.out,
}

export const scaleIn: GSAPVars = {
  opacity: 0,
  scale: 0.92,
  duration: DURATION.fast,
  ease: EASE.out,
}

export const staggerConfig = {
  each: 0.08,
  ease: EASE.out,
} as const

export const scrollTriggerDefault = {
  start: 'top 80%',
  once: true,
} as const

export const navShrink: GSAPVars = {
  backdropFilter: 'saturate(140%) blur(10px)',
  duration: 0.2,
  ease: EASE.out,
}
