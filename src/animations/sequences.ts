import gsap from 'gsap'
import { DURATION, EASE } from './variants'

export function buildHeroTimeline(
  wordEls: Element[],
  subEl: Element | null,
  ctaEl: Element | null,
  badgeEl: Element | null,
): gsap.core.Timeline {
  /* Use fromTo() so start AND end values are explicit — prevents opacity:0→0 bug
     when elements carry an opacity-0 CSS class for pre-JS state. */
  const tl = gsap.timeline({ defaults: { ease: EASE.outExpo } })

  if (badgeEl) {
    tl.fromTo(badgeEl, { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: DURATION.fast }, 0)
  }

  if (wordEls.length > 0) {
    tl.fromTo(
      wordEls,
      { opacity: 0, y: 32 },
      {
        opacity: 1,
        y: 0,
        duration: DURATION.slow,
        stagger: { each: 0.07, ease: EASE.out },
      },
      0.1,
    )
  }

  if (subEl) {
    tl.fromTo(subEl, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: DURATION.base }, 0.4)
  }

  if (ctaEl) {
    tl.fromTo(
      ctaEl,
      { opacity: 0, scale: 0.94 },
      { opacity: 1, scale: 1, duration: DURATION.fast, ease: EASE.out },
      0.55,
    )
  }

  return tl
}

export function buildPageExitTimeline(overlayEl: Element): gsap.core.Timeline {
  return gsap.timeline().to(overlayEl, {
    opacity: 1,
    duration: 0.3,
    ease: EASE.out,
  })
}

export function buildPageEnterTimeline(overlayEl: Element): gsap.core.Timeline {
  return gsap.timeline().to(overlayEl, {
    opacity: 0,
    duration: 0.3,
    ease: EASE.out,
    delay: 0.05,
  })
}
