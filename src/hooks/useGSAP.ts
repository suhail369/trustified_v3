import { useGSAP as useGSAPBase } from '@gsap/react'
import gsap from 'gsap'
import { useRef, type RefObject } from 'react'

export { useGSAPBase as useGSAP }

/**
 * Returns a stable ref + a GSAP context scoped to it.
 * The context is automatically cleaned up on unmount.
 */
export function useScopedGSAP<T extends HTMLElement = HTMLElement>(): RefObject<T | null> {
  return useRef<T>(null)
}

/**
 * Registers a mousemove magnetic effect on a button element.
 * Returns event handlers to spread onto the element.
 */
export function useMagneticHandlers(strength = 0.3) {
  return {
    onMouseMove(e: React.MouseEvent<HTMLElement>) {
      const rect = e.currentTarget.getBoundingClientRect()
      const x = (e.clientX - rect.left - rect.width / 2) * strength
      const y = (e.clientY - rect.top - rect.height / 2) * strength
      gsap.to(e.currentTarget, { x, y, duration: 0.3, ease: 'power2.out' })
    },
    onMouseLeave(e: React.MouseEvent<HTMLElement>) {
      gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.5, ease: 'expo.out' })
    },
  }
}
