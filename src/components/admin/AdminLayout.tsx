import { useState, useEffect } from 'react'
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'

const NAV = [
  {
    label: 'Dashboard',
    href: '/admin/dashboard',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    label: 'Products',
    href: '/admin/products',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M9 3h6M10 3v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-10V3" />
      </svg>
    ),
  },
  {
    label: 'Brands',
    href: '/admin/brands',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
        <circle cx="7" cy="7" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: 'Settings',
    href: '/admin/settings',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    ),
  },
]

export function AdminLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(
    () => localStorage.getItem('admin-sidebar-collapsed') === 'true',
  )
  const [userEmail, setUserEmail] = useState('')

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) setUserEmail(data.user.email ?? '')
    })
  }, [])

  function toggleCollapse() {
    const next = !collapsed
    setCollapsed(next)
    localStorage.setItem('admin-sidebar-collapsed', String(next))
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/admin/login')
  }

  const currentPage = NAV.find((n) => location.pathname.startsWith(n.href))?.label ?? 'Admin'

  return (
    <div className="min-h-screen flex" style={{ background: '#F0EDE6' }}>
      {/* Sidebar */}
      <aside
        className="flex-shrink-0 flex flex-col transition-[width] duration-200 overflow-hidden"
        style={{
          width: collapsed ? '64px' : '240px',
          background: '#13140F',
          borderRight: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {/* Logo */}
        <div
          className="flex items-center gap-3 flex-shrink-0 overflow-hidden"
          style={{ height: '64px', padding: '0 18px' }}
        >
          <span
            className="flex-shrink-0 w-8 h-8 rounded-[7px] grid place-items-center text-white font-bold text-[14px]"
            style={{ background: 'var(--accent)' }}
          >
            T
          </span>
          {!collapsed && (
            <span
              className="text-[15px] font-semibold tracking-[-0.015em] whitespace-nowrap overflow-hidden"
              style={{ color: '#F4EFDF' }}
            >
              Trustified
            </span>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 px-2.5 py-3 flex flex-col gap-0.5 overflow-hidden">
          {NAV.map((item) => {
            const active = location.pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                to={item.href}
                title={collapsed ? item.label : undefined}
                className="flex items-center gap-3 px-3 py-2.5 rounded-[7px] transition-colors duration-150 whitespace-nowrap overflow-hidden"
                style={{
                  background: active ? 'rgba(255,255,255,0.10)' : undefined,
                  color: active ? '#F4EFDF' : '#9C9889',
                  fontSize: '14px',
                  fontWeight: active ? 500 : 400,
                }}
                onMouseEnter={(e) => { if (!active) e.currentTarget.style.color = '#F4EFDF' }}
                onMouseLeave={(e) => { if (!active) e.currentTarget.style.color = '#9C9889' }}
              >
                <span className="flex-shrink-0">{item.icon}</span>
                {!collapsed && <span>{item.label}</span>}
              </Link>
            )
          })}
        </nav>

        {/* Bottom: logout + collapse */}
        <div
          className="px-2.5 pb-4 flex flex-col gap-1 flex-shrink-0"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '12px', marginTop: '8px' }}
        >
          {!collapsed && userEmail && (
            <div
              className="px-3 py-2 rounded-[7px] truncate overflow-hidden"
              style={{ color: '#5C5A52', fontSize: '12px' }}
            >
              {userEmail}
            </div>
          )}

          <button
            onClick={handleLogout}
            title="Log out"
            className="flex items-center gap-3 px-3 py-2.5 rounded-[7px] transition-colors duration-150 whitespace-nowrap overflow-hidden w-full text-left"
            style={{ color: '#9C9889', fontSize: '14px' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#F4EFDF'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = '#9C9889'; e.currentTarget.style.background = 'transparent' }}
          >
            <svg className="flex-shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            {!collapsed && <span>Log out</span>}
          </button>

          <button
            onClick={toggleCollapse}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="flex items-center gap-3 px-3 py-2.5 rounded-[7px] transition-colors duration-150 w-full"
            style={{ color: '#5C5A52', fontSize: '14px' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#9C9889' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = '#5C5A52' }}
          >
            <svg className="flex-shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              {collapsed ? (
                <>
                  <path d="M13 5l7 7-7 7" />
                  <path d="M4 5l7 7-7 7" />
                </>
              ) : (
                <>
                  <path d="M11 5l-7 7 7 7" />
                  <path d="M20 5l-7 7 7 7" />
                </>
              )}
            </svg>
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header
          className="flex-shrink-0 flex items-center justify-between gap-4 px-8"
          style={{
            height: '64px',
            background: '#F0EDE6',
            borderBottom: '1px solid var(--line)',
          }}
        >
          <h1
            className="font-tight font-medium text-ink tracking-[-0.015em]"
            style={{ fontSize: '17px' }}
          >
            {currentPage}
          </h1>

          <div className="flex items-center gap-3">
            <span className="text-[12px] text-ink-muted hidden sm:block truncate" style={{ maxWidth: '200px' }}>
              {userEmail}
            </span>
            <Link
              to="/admin/products/new"
              className="inline-flex items-center justify-center h-9 px-4 rounded-md text-white text-[13px] font-medium transition-colors"
              style={{ background: 'var(--accent)' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent-hover)' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--accent)' }}
            >
              + Add product
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
