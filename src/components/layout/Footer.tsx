import { useState } from 'react'
import { Link } from 'react-router-dom'

export function Footer() {
  const [subscribed, setSubscribed] = useState(false)

  return (
    <footer className="bg-ink text-[#C9C5B7] pt-20 pb-8">
      <div className="wrap">
        <div className="grid gap-8 md:gap-12" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))' }}>
          {/* Brand column */}
          <div style={{ gridColumn: 'span 2' }}>
            <Link to="/" className="flex items-center gap-2.5 font-semibold text-[17px] tracking-[-0.015em] text-[#F2EFE7] mb-4">
              <span className="w-7 h-7 rounded-[6px] bg-accent grid place-items-center text-white font-bold text-[13px]">T</span>
              <span>Trustified</span>
            </Link>
            <p className="text-sm leading-[1.7] text-[#9C9889] max-w-[280px] mb-6">
              India's first 100% blind testing certification platform for supplements and food products.
            </p>
            <div className="flex gap-3">
              {/* YouTube */}
              <a href="#" aria-label="YouTube" className="w-10 h-10 rounded-[6px] grid place-items-center text-[#C9C5B7] bg-[#1f201a] border border-[#2A2A22] hover:text-[#F2EFE7] transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23 7.5s-.2-1.6-.9-2.3c-.8-.9-1.7-.9-2.1-.9C16.7 4 12 4 12 4s-4.7 0-8 .3c-.4 0-1.3.1-2.1.9C1.2 5.9 1 7.5 1 7.5S.8 9.4.8 11.3v1.4c0 1.9.2 3.8.2 3.8s.2 1.6.9 2.3c.8.9 1.9.8 2.4.9 1.7.2 7.7.3 7.7.3s4.7 0 8-.3c.4 0 1.3-.1 2.1-.9.7-.7.9-2.3.9-2.3s.2-1.9.2-3.8v-1.4c0-1.9-.2-3.8-.2-3.8zM9.7 15.1V8.4l6.2 3.4-6.2 3.3z" />
                </svg>
              </a>
              {/* Instagram */}
              <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-[6px] grid place-items-center text-[#C9C5B7] bg-[#1f201a] border border-[#2A2A22] hover:text-[#F2EFE7] transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a href="#" aria-label="LinkedIn" className="w-10 h-10 rounded-[6px] grid place-items-center text-[#C9C5B7] bg-[#1f201a] border border-[#2A2A22] hover:text-[#F2EFE7] transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v14H.22V8zm7.42 0h4.37v1.92h.06c.61-1.16 2.1-2.38 4.32-2.38 4.62 0 5.47 3.04 5.47 6.99V22h-4.56v-6.4c0-1.53-.03-3.5-2.13-3.5-2.13 0-2.46 1.66-2.46 3.39V22H7.64V8z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Consumer */}
          <div>
            <h5 className="text-[#F2EFE7] text-[13px] font-semibold tracking-[0.08em] uppercase mb-4">Consumer</h5>
            <ul className="flex flex-col gap-2.5">
              {[
                ['Results database', '/results'],
                ['Whey protein', '/results?cat=whey'],
                ['Vitamins', '/results?cat=vitamins'],
                ['Honey (NMR)', '/results?cat=honey'],
                ['Pre-workout', '/results?cat=preworkout'],
                ['Mobile app', '/app'],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link to={href} className="text-sm text-[#C9C5B7] hover:text-[#F2EFE7] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For brands */}
          <div>
            <h5 className="text-[#F2EFE7] text-[13px] font-semibold tracking-[0.08em] uppercase mb-4">For brands</h5>
            <ul className="flex flex-col gap-2.5">
              {[
                ['Get certified', '/for-brands'],
                ['Process', '/for-brands#process'],
                ['Pricing', '/for-brands#pricing'],
                ['Challenge a result', '/for-brands#challenge'],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link to={href} className="text-sm text-[#C9C5B7] hover:text-[#F2EFE7] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h5 className="text-[#F2EFE7] text-[13px] font-semibold tracking-[0.08em] uppercase mb-4">About</h5>
            <ul className="flex flex-col gap-2.5">
              {[
                ['Our story', '/about'],
                ['Methodology', '/how-it-works'],
                ['Testing levels', '/how-it-works#levels'],
                ['FAQ', '/about#faq'],
                ['Contact', 'mailto:hello@trustified.in'],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="text-sm text-[#C9C5B7] hover:text-[#F2EFE7] transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h5 className="text-[#F2EFE7] text-[13px] font-semibold tracking-[0.08em] uppercase mb-4">Stay informed</h5>
            <p className="text-sm text-[#9C9889] leading-[1.6] mb-3.5">Monthly digest of new test results.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSubscribed(true)
              }}
              className="flex flex-col gap-2"
            >
              <input
                type="email"
                placeholder="you@email.com"
                required
                disabled={subscribed}
                className="h-11 px-4 rounded-sm text-[15px] text-[#F2EFE7] bg-[#1f201a] border border-[#2A2A22] placeholder:text-[#7E7B70] focus:outline-none focus:border-[#5C5A52] transition-colors"
              />
              <button
                type="submit"
                disabled={subscribed}
                className="h-11 rounded-sm bg-accent text-white text-[15px] font-medium hover:bg-accent-hover transition-colors disabled:opacity-60"
              >
                {subscribed ? 'Subscribed ✓' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-[#2A2A22] flex justify-between flex-wrap gap-4 text-[13px] text-[#7E7B70]">
          <div>© 2026 Trustified Labs Pvt. Ltd. — All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#C9C5B7] transition-colors">Terms</a>
            <a href="#" className="hover:text-[#C9C5B7] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#C9C5B7] transition-colors">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
