import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { Badge } from '@/components/ui/Badge'

const PAGE_SIZE = 20

interface ProductRow {
  id: string
  name: string
  category: string | null
  status: string | null
  test_date: string | null
  is_published: boolean
  brand: { name: string } | null
}

type SortCol = 'name' | 'test_date' | 'status'
type SortDir = 'asc' | 'desc'

export function ProductsPage() {
  const [rows, setRows] = useState<ProductRow[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [sortCol, setSortCol] = useState<SortCol>('test_date')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState<string | null>(null)

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    const from = (page - 1) * PAGE_SIZE
    const to = from + PAGE_SIZE - 1

    let query = supabase
      .from('products')
      .select(
        'id, name, category, status, test_date, is_published, brand:brands(name)',
        { count: 'exact' },
      )
      .order(sortCol, { ascending: sortDir === 'asc' })
      .range(from, to)

    if (statusFilter) query = query.eq('status', statusFilter)
    if (search) query = query.ilike('name', `%${search}%`)

    const { data, count } = await query
    setRows((data as unknown as ProductRow[]) ?? [])
    setTotal(count ?? 0)
    setLoading(false)
  }, [page, search, statusFilter, sortCol, sortDir])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  async function togglePublished(id: string, current: boolean) {
    await supabase.from('products').update({ is_published: !current }).eq('id', id)
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, is_published: !current } : r)),
    )
  }

  async function deleteProduct(id: string) {
    if (!confirm('Delete this product? This cannot be undone.')) return
    setDeleting(id)
    await supabase.from('products').delete().eq('id', id)
    await fetchProducts()
    setDeleting(null)
  }

  function handleSort(col: SortCol) {
    if (sortCol === col) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortCol(col)
      setSortDir('asc')
    }
    setPage(1)
  }

  function SortIcon({ col }: { col: SortCol }) {
    if (sortCol !== col) return <span style={{ opacity: 0.3 }}>↕</span>
    return <span>{sortDir === 'asc' ? '↑' : '↓'}</span>
  }

  function formatDate(d: string | null) {
    if (!d) return '—'
    return new Date(d).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  const totalPages = Math.ceil(total / PAGE_SIZE)

  return (
    <div className="flex flex-col gap-5" style={{ maxWidth: '1200px' }}>
      {/* Toolbar */}
      <div className="flex items-center gap-3 flex-wrap">
        <input
          type="search"
          placeholder="Search products…"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value)
            setPage(1)
          }}
          className="h-9 px-3.5 rounded-md border border-line bg-surface text-[14px] text-ink placeholder:text-ink-muted focus:outline-none focus:border-ink transition-colors"
          style={{ width: '260px' }}
        />

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value)
            setPage(1)
          }}
          className="h-9 px-3 rounded-md border border-line bg-surface text-[14px] text-ink focus:outline-none focus:border-ink transition-colors"
        >
          <option value="">All statuses</option>
          <option value="pass">Pass</option>
          <option value="fail">Fail</option>
          <option value="gold">Gold</option>
          <option value="nmr">NMR</option>
        </select>

        <div className="ml-auto flex items-center gap-3">
          <span className="text-[13px] text-ink-muted">{total} products</span>
          <Link
            to="/admin/products/new"
            className="inline-flex items-center h-9 px-4 rounded-md text-white text-[13px] font-medium transition-colors"
            style={{ background: 'var(--accent)' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent-hover)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--accent)' }}
          >
            + Add product
          </Link>
        </div>
      </div>

      {/* Table */}
      <div className="bg-surface border border-line rounded-md overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-40">
            <div
              className="w-5 h-5 rounded-full border-2 border-t-transparent animate-spin"
              style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }}
            />
          </div>
        ) : rows.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="text-ink-muted text-[14px]">No products found.</p>
            <Link
              to="/admin/products/new"
              className="text-accent font-medium text-[14px] mt-2 inline-block hover:underline"
            >
              Add the first one →
            </Link>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-[14px]">
                <thead>
                  <tr className="border-b border-line bg-bg-warm">
                    <th
                      className="text-left px-5 py-3 text-[12px] font-semibold tracking-[0.08em] uppercase text-ink-muted cursor-pointer select-none whitespace-nowrap hover:text-ink transition-colors"
                      onClick={() => handleSort('name')}
                    >
                      Product <SortIcon col="name" />
                    </th>
                    <th className="text-left px-4 py-3 text-[12px] font-semibold tracking-[0.08em] uppercase text-ink-muted whitespace-nowrap">
                      Brand
                    </th>
                    <th className="text-left px-4 py-3 text-[12px] font-semibold tracking-[0.08em] uppercase text-ink-muted whitespace-nowrap">
                      Category
                    </th>
                    <th
                      className="text-left px-4 py-3 text-[12px] font-semibold tracking-[0.08em] uppercase text-ink-muted cursor-pointer select-none whitespace-nowrap hover:text-ink transition-colors"
                      onClick={() => handleSort('status')}
                    >
                      Status <SortIcon col="status" />
                    </th>
                    <th
                      className="text-left px-4 py-3 text-[12px] font-semibold tracking-[0.08em] uppercase text-ink-muted cursor-pointer select-none whitespace-nowrap hover:text-ink transition-colors"
                      onClick={() => handleSort('test_date')}
                    >
                      Test date <SortIcon col="test_date" />
                    </th>
                    <th className="text-left px-4 py-3 text-[12px] font-semibold tracking-[0.08em] uppercase text-ink-muted whitespace-nowrap">
                      Published
                    </th>
                    <th className="px-5 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {rows.map((row) => (
                    <tr key={row.id} className="hover:bg-bg-warm transition-colors group">
                      <td className="px-5 py-3.5 font-medium text-ink" style={{ maxWidth: '220px' }}>
                        <span
                          className="block truncate"
                          title={row.name}
                        >
                          {row.name}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-ink-muted whitespace-nowrap">
                        {row.brand?.name ?? '—'}
                      </td>
                      <td className="px-4 py-3.5 text-ink-muted whitespace-nowrap">
                        {row.category ?? '—'}
                      </td>
                      <td className="px-4 py-3.5">
                        {row.status ? (
                          <Badge status={row.status as 'pass' | 'fail' | 'gold' | 'nmr'} />
                        ) : (
                          '—'
                        )}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-[12px] text-ink-muted whitespace-nowrap">
                        {formatDate(row.test_date)}
                      </td>
                      <td className="px-4 py-3.5">
                        <button
                          onClick={() => togglePublished(row.id, row.is_published)}
                          className="relative flex-shrink-0 transition-colors duration-150"
                          style={{
                            width: '36px',
                            height: '20px',
                            borderRadius: '999px',
                            background: row.is_published ? 'var(--pass)' : 'var(--line)',
                          }}
                          aria-label={row.is_published ? 'Unpublish' : 'Publish'}
                        >
                          <span
                            className="absolute top-[2px] w-4 h-4 bg-white rounded-full shadow-sm transition-[left] duration-150"
                            style={{ left: row.is_published ? '18px' : '2px' }}
                          />
                        </button>
                      </td>
                      <td className="px-5 py-3.5 text-right whitespace-nowrap">
                        <div className="flex items-center gap-3 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                          <Link
                            to={`/admin/products/${row.id}/edit`}
                            className="text-[13px] text-ink-muted hover:text-ink transition-colors"
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => deleteProduct(row.id)}
                            disabled={deleting === row.id}
                            className="text-[13px] transition-colors disabled:opacity-40"
                            style={{ color: 'var(--fail)' }}
                          >
                            {deleting === row.id ? '…' : 'Delete'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div
                className="flex items-center justify-between px-5 py-4 border-t border-line bg-bg-warm"
              >
                <span className="text-[13px] text-ink-muted">
                  Page {page} of {totalPages} — {total} results
                </span>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="h-8 w-8 rounded-md border border-line bg-surface text-[13px] text-ink hover:bg-bg-warm disabled:opacity-40 transition-colors"
                  >
                    ←
                  </button>
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="h-8 w-8 rounded-md border border-line bg-surface text-[13px] text-ink hover:bg-bg-warm disabled:opacity-40 transition-colors"
                  >
                    →
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
