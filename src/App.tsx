import { useRef, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { HomePage } from '@/pages/HomePage'
import { ResultsPage } from '@/pages/ResultsPage'
import { HowItWorksPage } from '@/pages/HowItWorksPage'
import { ForBrandsPage } from '@/pages/ForBrandsPage'
import { AboutPage } from '@/pages/AboutPage'
import { AppPage } from '@/pages/AppPage'

/* Register all GSAP plugins at the app entry point */
gsap.registerPlugin(ScrollTrigger, useGSAP)

/* GSDevTools is a GSAP Club plugin — enable locally by importing 'gsap/GSDevTools'
   and calling gsap.registerPlugin(GSDevTools) if you have a Club license. */

export function App() {
  const overlayRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

  /* Page transition fade on route change */
  useEffect(() => {
    const overlay = overlayRef.current
    if (!overlay) return

    gsap
      .timeline()
      .set(overlay, { opacity: 1, pointerEvents: 'auto' })
      .to(overlay, { opacity: 0, duration: 0.35, ease: 'power2.out', pointerEvents: 'none' })

    /* Scroll to top on navigation */
    window.scrollTo({ top: 0, behavior: 'instant' })

    /* Refresh ScrollTrigger positions for new page layout.
       useGSAP context handles cleanup of each page's triggers on unmount — no manual kill needed. */
    ScrollTrigger.refresh()
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Page transition overlay */}
      <div
        ref={overlayRef}
        aria-hidden
        className="fixed inset-0 bg-bg z-[200] pointer-events-none opacity-0"
      />

      <Header />

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/results/:slug" element={<ResultsPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/for-brands" element={<ForBrandsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/app" element={<AppPage />} />
        </Routes>
      </div>

      <Footer />
    </div>
  )
}
