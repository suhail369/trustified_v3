import { useRef, useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
const NAV_LINKS = [
  { label: 'How it works', href: '/how-it-works' },
  { label: 'Results', href: '/results' },
  { label: 'For brands', href: '/for-brands' },
  { label: 'About', href: '/about' },
]

export function Header() {
  const navRef = useRef<HTMLElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const location = useLocation()

  /* Scroll-based nav styling */
  useEffect(() => {
    const el = navRef.current
    if (!el) return

    const onScroll = () => {
      const scrolled = window.scrollY > 8
      if (scrolled) {
        el.classList.add('border-b', 'border-line')
        gsap.to(el, { backgroundColor: 'rgba(247,244,238,0.92)', duration: 0.2, ease: 'power2.out' })
      } else {
        el.classList.remove('border-b', 'border-line')
        gsap.to(el, { backgroundColor: 'rgba(247,244,238,1)', duration: 0.2, ease: 'power2.out' })
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Backdrop blur via inline style since Tailwind can't toggle it dynamically */
  useGSAP(() => {
    if (!navRef.current) return
    gsap.set(navRef.current, { backdropFilter: 'saturate(140%) blur(10px)' })
  })

  /* Drawer animation */
  useEffect(() => {
    const el = drawerRef.current
    if (!el) return
    if (drawerOpen) {
      el.style.display = 'flex'
      gsap.fromTo(el, { y: '-100%' }, { y: '0%', duration: 0.28, ease: 'power2.out' })
    } else {
      gsap.to(el, {
        y: '-100%',
        duration: 0.22,
        ease: 'power2.in',
        onComplete: () => {
          el.style.display = 'none'
        },
      })
    }
  }, [drawerOpen])

  /* Close drawer on route change */
  useEffect(() => {
    setDrawerOpen(false)
  }, [location.pathname])

  return (
    <>
      <nav
        ref={navRef}
        className="sticky top-0 z-50 bg-bg transition-colors duration-200"
        style={{ backdropFilter: 'saturate(140%) blur(10px)' }}
      >
        <div className="wrap flex items-center gap-8 h-[72px]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 font-semibold text-[17px] tracking-[-0.015em] text-ink">
            <span className="w-7 h-7 rounded-[6px] bg-accent grid place-items-center text-white font-bold text-[13px]">
              T
            </span>
            <span>Trustified</span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1 ml-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={[
                  'px-3.5 py-2 rounded-[6px] text-[14.5px] font-medium text-ink transition-colors duration-150',
                  location.pathname === link.href
                    ? 'bg-accent-soft'
                    : 'hover:bg-accent-soft',
                ].join(' ')}
                aria-current={location.pathname === link.href ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Utility row */}
          <div className="ml-auto flex items-center gap-1.5">
            <a
              href="https://shop.trustified.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:block px-3.5 py-2 rounded-[6px] text-[14px] font-medium text-ink hover:bg-accent-soft transition-colors duration-150"
            >
              Shop ↗
            </a>
            <Link
              to="/app"
              className="hidden md:block px-3.5 py-2 rounded-[6px] text-[14px] font-medium text-ink hover:bg-accent-soft transition-colors duration-150"
            >
              Get the app
            </Link>

            {/* Search icon */}
            <button
              aria-label="Open search"
              onClick={() => {
                const inp = document.getElementById('searchHero') as HTMLInputElement | null
                if (inp) {
                  inp.focus()
                  inp.scrollIntoView({ behavior: 'smooth', block: 'center' })
                } else {
                  window.location.href = '/results'
                }
              }}
              className="w-10 h-10 rounded-[6px] grid place-items-center text-ink hover:bg-accent-soft transition-colors duration-150"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </button>

            <Link
              to="/for-brands#apply"
              className="hidden md:inline-flex items-center justify-center h-11 px-[22px] rounded-sm bg-accent text-white text-[15px] font-medium hover:bg-accent-hover transition-colors duration-150"
            >
              Get certified
            </Link>

            {/* Burger */}
            <button
              aria-label="Open menu"
              onClick={() => setDrawerOpen(true)}
              className="md:hidden w-10 h-10 rounded-[6px] grid place-items-center text-ink hover:bg-accent-soft transition-colors duration-150"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        ref={drawerRef}
        aria-hidden={!drawerOpen}
        className="fixed inset-0 bg-bg z-[80] flex-col"
        style={{ display: 'none' }}
      >
        <div className="flex items-center h-[72px] px-5 border-b border-line">
          <Link to="/" className="flex items-center gap-2.5 font-semibold text-[17px] tracking-[-0.015em] text-ink flex-1">
            <span className="w-7 h-7 rounded-[6px] bg-accent grid place-items-center text-white font-bold text-[13px]">T</span>
            <span>Trustified</span>
          </Link>
          <button
            aria-label="Close menu"
            onClick={() => setDrawerOpen(false)}
            className="w-10 h-10 rounded-[6px] grid place-items-center text-ink hover:bg-accent-soft"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <ul className="list-none p-5 m-0 flex flex-col gap-1">
          {[...NAV_LINKS, { label: 'Get the app', href: '/app' }, { label: 'Shop ↗', href: 'https://shop.trustified.in' }].map(
            (link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  className="flex items-center justify-between p-3 rounded-lg text-[18px] font-medium text-ink hover:bg-accent-soft transition-colors"
                >
                  {link.label}
                  <span aria-hidden>→</span>
                </Link>
              </li>
            ),
          )}
        </ul>

        <div className="mt-auto p-5 border-t border-line flex gap-2.5">
          <Link to="/results" className="flex-1 flex items-center justify-center h-11 px-[22px] rounded-sm border border-ink text-ink text-[15px] font-medium hover:bg-ink hover:text-white transition-all">
            Browse results
          </Link>
          <Link to="/for-brands#apply" className="flex-1 flex items-center justify-center h-11 px-[22px] rounded-sm bg-accent text-white text-[15px] font-medium hover:bg-accent-hover transition-colors">
            Get certified
          </Link>
        </div>
      </div>
    </>
  )
}
