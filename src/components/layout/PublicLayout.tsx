import { useRef, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export function PublicLayout() {
  const overlayRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

  useEffect(() => {
    const overlay = overlayRef.current
    if (!overlay) return
    gsap
      .timeline()
      .set(overlay, { opacity: 1, pointerEvents: 'auto' })
      .to(overlay, { opacity: 0, duration: 0.35, ease: 'power2.out', pointerEvents: 'none' })
    window.scrollTo({ top: 0, behavior: 'instant' })
    ScrollTrigger.refresh()
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <div
        ref={overlayRef}
        aria-hidden
        className="fixed inset-0 bg-bg z-[200] pointer-events-none opacity-0"
      />
      <Header />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}
