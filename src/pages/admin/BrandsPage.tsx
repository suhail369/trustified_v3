import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

interface Brand {
  id: string
  name: string
  slug: string | null
  website_url: string | null
  certification_status: string | null
  logo_url: string | null
}

interface BrandForm {
  name: string
  slug: string
  website_url: string
  certification_status: string
}

const inputCls =
  'w-full h-10 px-3 rounded-md border border-line bg-surface text-[14px] text-ink placeholder:text-ink-muted focus:outline-none focus:border-ink transition-colors'

function ModalField({
  label,
  children,
  required,
}: {
  label: string
  children: React.ReactNode
  required?: boolean
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[13px] font-medium text-ink">
        {label}
        {required && <span style={{ color: 'var(--fail)' }}> *</span>}
      </label>
      {children}
    </div>
  )
}

const STATUS_LABELS: Record<string, string> = {
  certified: 'Certified',
  not_certified: 'Not certified',
  gold_certified: 'Gold certified',
}

export function BrandsPage() {
  const [brands, setBrands] = useState<Brand[]>([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState<{ open: boolean; id?: string }>({ open: false })
  const [form, setForm] = useState<BrandForm>({
    name: '',
    slug: '',
    website_url: '',
    certification_status: '',
  })
  const [saving, setSaving] = useState(false)
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null)
  const [deleting, setDeleting] = useState<string | null>(null)

  async function fetchBrands() {
    const { data } = await supabase.from('brands').select('*').order('name')
    setBrands((data as Brand[]) ?? [])
    setLoading(false)
  }

  useEffect(() => {
    fetchBrands()
  }, [])

  function showToast(msg: string, type: 'success' | 'error' = 'success') {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  function setField<K extends keyof BrandForm>(key: K, val: BrandForm[K]) {
    setForm((prev) => ({ ...prev, [key]: val }))
  }

  function autoSlug(name: string) {
    return name
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '')
  }

  function openAdd() {
    setForm({ name: '', slug: '', website_url: '', certification_status: '' })
    setLogoFile(null)
    setModal({ open: true })
  }

  function openEdit(brand: Brand) {
    setForm({
      name: brand.name,
      slug: brand.slug ?? '',
      website_url: brand.website_url ?? '',
      certification_status: brand.certification_status ?? '',
    })
    setLogoFile(null)
    setModal({ open: true, id: brand.id })
  }

  async function handleSave() {
    if (!form.name.trim()) {
      showToast('Brand name is required.', 'error')
      return
    }
    setSaving(true)

    let logoUrl: string | undefined
    if (logoFile) {
      const ext = logoFile.name.split('.').pop()
      const path = `logos/${Date.now()}.${ext}`
      await supabase.storage.from('product-images').upload(path, logoFile)
      const { data } = supabase.storage.from('product-images').getPublicUrl(path)
      logoUrl = data.publicUrl
    }

    const payload = {
      name: form.name.trim(),
      slug: form.slug || autoSlug(form.name),
      website_url: form.website_url || null,
      certification_status: (form.certification_status || null) as Brand['certification_status'],
      ...(logoUrl ? { logo_url: logoUrl } : {}),
    }

    const { error } = modal.id
      ? await supabase.from('brands').update(payload).eq('id', modal.id)
      : await supabase.from('brands').insert(payload)

    setSaving(false)

    if (error) {
      showToast(`Error: ${error.message}`, 'error')
    } else {
      showToast(modal.id ? 'Brand updated.' : 'Brand added.')
      setModal({ open: false })
      fetchBrands()
    }
  }

  async function deleteBrand(id: string) {
    if (
      !confirm(
        'Delete this brand? Products linked to it will lose their brand reference.',
      )
    )
      return
    setDeleting(id)
    await supabase.from('brands').delete().eq('id', id)
    await fetchBrands()
    setDeleting(null)
  }

  return (
    <div className="flex flex-col gap-5" style={{ maxWidth: '800px' }}>
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <span className="text-[13px] text-ink-muted">{brands.length} brands</span>
        <button
          onClick={openAdd}
          className="inline-flex items-center h-9 px-4 rounded-md text-white text-[13px] font-medium transition-colors"
          style={{ background: 'var(--accent)' }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent-hover)' }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--accent)' }}
        >
          + Add brand
        </button>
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
        ) : brands.length === 0 ? (
          <div className="px-6 py-16 text-center text-ink-muted text-[14px]">
            No brands yet.
          </div>
        ) : (
          <table className="w-full text-[14px]">
            <thead>
              <tr className="border-b border-line bg-bg-warm">
                <th className="text-left px-5 py-3 text-[12px] font-semibold tracking-[0.08em] uppercase text-ink-muted">
                  Name
                </th>
                <th className="text-left px-4 py-3 text-[12px] font-semibold tracking-[0.08em] uppercase text-ink-muted">
                  Slug
                </th>
                <th className="text-left px-4 py-3 text-[12px] font-semibold tracking-[0.08em] uppercase text-ink-muted">
                  Certification
                </th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {brands.map((b) => (
                <tr key={b.id} className="hover:bg-bg-warm transition-colors group">
                  <td className="px-5 py-3.5 font-medium text-ink">
                    <div className="flex items-center gap-3">
                      {b.logo_url ? (
                        <img
                          src={b.logo_url}
                          alt={b.name}
                          className="w-7 h-7 rounded object-contain border border-line flex-shrink-0"
                        />
                      ) : (
                        <div
                          className="w-7 h-7 rounded grid place-items-center text-[11px] font-bold text-ink-muted flex-shrink-0"
                          style={{ background: 'var(--bg-warm)', border: '1px solid var(--line)' }}
                        >
                          {b.name.charAt(0).toUpperCase()}
                        </div>
                      )}
                      {b.name}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-[12px] text-ink-muted">
                    {b.slug ?? '—'}
                  </td>
                  <td className="px-4 py-3.5 text-ink-muted">
                    {b.certification_status
                      ? STATUS_LABELS[b.certification_status] ?? b.certification_status
                      : '—'}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="flex items-center gap-3 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => openEdit(b)}
                        className="text-[13px] text-ink-muted hover:text-ink transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteBrand(b.id)}
                        disabled={deleting === b.id}
                        className="text-[13px] transition-colors disabled:opacity-40"
                        style={{ color: 'var(--fail)' }}
                      >
                        {deleting === b.id ? '…' : 'Delete'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Add / Edit modal */}
      {modal.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(19,20,15,0.5)' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setModal({ open: false })
          }}
        >
          <div className="bg-surface rounded-md shadow-lg w-full" style={{ maxWidth: '480px' }}>
            {/* Modal header */}
            <div
              className="flex items-center justify-between px-6 py-4"
              style={{ borderBottom: '1px solid var(--line)' }}
            >
              <h2 className="font-medium text-ink" style={{ fontSize: '16px' }}>
                {modal.id ? 'Edit brand' : 'Add brand'}
              </h2>
              <button
                onClick={() => setModal({ open: false })}
                className="w-8 h-8 grid place-items-center text-ink-muted hover:text-ink rounded-md hover:bg-bg-warm transition-colors text-[18px]"
              >
                ×
              </button>
            </div>

            <div className="p-6 flex flex-col gap-4">
              <ModalField label="Brand name" required>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setField('name', e.target.value)
                    if (!modal.id) setField('slug', autoSlug(e.target.value))
                  }}
                  placeholder="e.g. MuscleBlaze"
                  required
                  autoFocus
                  className={inputCls}
                />
              </ModalField>

              <ModalField label="Slug">
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => setField('slug', e.target.value)}
                  placeholder="e.g. muscleblaze"
                  className={inputCls}
                />
              </ModalField>

              <ModalField label="Website URL">
                <input
                  type="url"
                  value={form.website_url}
                  onChange={(e) => setField('website_url', e.target.value)}
                  placeholder="https://…"
                  className={inputCls}
                />
              </ModalField>

              <ModalField label="Certification status">
                <select
                  value={form.certification_status}
                  onChange={(e) => setField('certification_status', e.target.value)}
                  className={inputCls}
                >
                  <option value="">Not set</option>
                  <option value="certified">Certified</option>
                  <option value="gold_certified">Gold certified</option>
                  <option value="not_certified">Not certified</option>
                </select>
              </ModalField>

              <ModalField label="Logo">
                <label
                  className="flex items-center gap-3 cursor-pointer transition-colors"
                  style={{
                    height: '40px',
                    padding: '0 12px',
                    border: '1px dashed var(--line)',
                    borderRadius: '8px',
                    background: 'var(--bg-warm)',
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--ink)' }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--line)' }}
                >
                  <svg
                    style={{ color: 'var(--ink-muted)', flexShrink: 0 }}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                  <span
                    className="text-[13px] truncate flex-1"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {logoFile ? logoFile.name : 'Upload logo image'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setLogoFile(e.target.files?.[0] ?? null)}
                    className="sr-only"
                  />
                </label>
              </ModalField>
            </div>

            {/* Modal footer */}
            <div
              className="flex items-center gap-3 px-6 py-4"
              style={{ borderTop: '1px solid var(--line)' }}
            >
              <button
                onClick={handleSave}
                disabled={saving}
                className="h-10 px-5 rounded-md text-white font-medium text-[14px] transition-colors disabled:opacity-60"
                style={{ background: 'var(--accent)' }}
                onMouseEnter={(e) => { if (!saving) e.currentTarget.style.background = 'var(--accent-hover)' }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--accent)' }}
              >
                {saving ? 'Saving…' : modal.id ? 'Save changes' : 'Add brand'}
              </button>
              <button
                onClick={() => setModal({ open: false })}
                className="h-10 px-5 rounded-md border border-line text-ink text-[14px] font-medium hover:bg-bg-warm transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          className="fixed bottom-6 right-6 px-5 py-3.5 rounded-md shadow-lg text-[14px] font-medium z-50"
          style={{
            background: toast.type === 'error' ? 'var(--fail)' : '#13140F',
            color: '#F4EFDF',
          }}
        >
          {toast.msg}
        </div>
      )}
    </div>
  )
}
