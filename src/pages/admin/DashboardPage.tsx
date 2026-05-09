import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { Badge } from '@/components/ui/Badge'

interface Stats {
  total: number
  passed: number
  failed: number
  gold: number
}

interface RecentProduct {
  id: string
  name: string
  slug: string
  status: string | null
  created_at: string
  brand: { name: string } | null
}

export function DashboardPage() {
  const [stats, setStats] = useState<Stats>({ total: 0, passed: 0, failed: 0, gold: 0 })
  const [recent, setRecent] = useState<RecentProduct[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      const [
        { count: total },
        { count: passed },
        { count: failed },
        { count: gold },
        { data: recentData },
      ] = await Promise.all([
        supabase.from('products').select('id', { count: 'exact', head: true }),
        supabase.from('products').select('id', { count: 'exact', head: true }).eq('status', 'pass'),
        supabase.from('products').select('id', { count: 'exact', head: true }).eq('status', 'fail'),
        supabase.from('products').select('id', { count: 'exact', head: true }).eq('status', 'gold'),
        supabase
          .from('products')
          .select('id, name, slug, status, created_at, brand:brands(name)')
          .order('created_at', { ascending: false })
          .limit(10),
      ])

      setStats({ total: total ?? 0, passed: passed ?? 0, failed: failed ?? 0, gold: gold ?? 0 })
      setRecent((recentData as unknown as RecentProduct[]) ?? [])
      setLoading(false)
    }
    fetchData()
  }, [])

  const STAT_CARDS = [
    { label: 'Total products', value: stats.total, color: 'var(--ink)' },
    { label: 'Passed', value: stats.passed, color: 'var(--pass)' },
    { label: 'Failed', value: stats.failed, color: 'var(--fail)' },
    { label: 'Gold certified', value: stats.gold, color: 'var(--gold)' },
  ]

  function formatDate(d: string) {
    return new Date(d).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <div className="flex flex-col gap-8" style={{ maxWidth: '1100px' }}>
      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STAT_CARDS.map((c) => (
          <div key={c.label} className="bg-surface border border-line rounded-md p-6">
            <div className="text-[13px] text-ink-muted mb-3">{c.label}</div>
            <div
              className="font-tight font-medium tracking-[-0.03em] leading-none"
              style={{ fontSize: '40px', color: c.color }}
            >
              {loading ? '—' : c.value}
            </div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="flex gap-3 flex-wrap">
        <Link
          to="/admin/products/new"
          className="inline-flex items-center gap-2 h-10 px-4 rounded-md text-white text-[14px] font-medium transition-colors"
          style={{ background: 'var(--accent)' }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent-hover)' }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--accent)' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add product
        </Link>
        <Link
          to="/admin/brands"
          className="inline-flex items-center gap-2 h-10 px-4 rounded-md text-ink text-[14px] font-medium border border-line bg-surface hover:bg-bg-warm transition-colors"
        >
          Manage brands
        </Link>
      </div>

      {/* Recent additions */}
      <div className="bg-surface border border-line rounded-md overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-line">
          <h2 className="font-medium text-ink" style={{ fontSize: '15px' }}>
            Recent additions
          </h2>
          <Link
            to="/admin/products"
            className="text-[13px] text-ink-muted hover:text-ink transition-colors"
          >
            View all →
          </Link>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-40">
            <div
              className="w-5 h-5 rounded-full border-2 border-t-transparent animate-spin"
              style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }}
            />
          </div>
        ) : recent.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="text-ink-muted text-[14px] mb-3">No products yet.</p>
            <Link
              to="/admin/products/new"
              className="text-accent text-[14px] font-medium hover:underline"
            >
              Add the first one →
            </Link>
          </div>
        ) : (
          <table className="w-full text-[14px]">
            <thead>
              <tr className="border-b border-line bg-bg-warm">
                <th className="text-left px-6 py-3 text-[12px] font-semibold tracking-[0.08em] uppercase text-ink-muted">
                  Product
                </th>
                <th className="text-left px-4 py-3 text-[12px] font-semibold tracking-[0.08em] uppercase text-ink-muted">
                  Brand
                </th>
                <th className="text-left px-4 py-3 text-[12px] font-semibold tracking-[0.08em] uppercase text-ink-muted">
                  Status
                </th>
                <th className="text-left px-4 py-3 text-[12px] font-semibold tracking-[0.08em] uppercase text-ink-muted">
                  Added
                </th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {recent.map((p) => (
                <tr key={p.id} className="hover:bg-bg-warm transition-colors">
                  <td className="px-6 py-3.5 font-medium text-ink max-w-[240px] truncate">
                    <span title={p.name}>{p.name}</span>
                  </td>
                  <td className="px-4 py-3.5 text-ink-muted">{p.brand?.name ?? '—'}</td>
                  <td className="px-4 py-3.5">
                    {p.status ? (
                      <Badge status={p.status as 'pass' | 'fail' | 'gold' | 'nmr'} />
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-[12px] text-ink-muted whitespace-nowrap">
                    {formatDate(p.created_at)}
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <Link
                      to={`/admin/products/${p.id}/edit`}
                      className="text-[13px] text-ink-muted hover:text-ink transition-colors"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
