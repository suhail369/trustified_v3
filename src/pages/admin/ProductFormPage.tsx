import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'

const CATEGORIES = [
  'Protein', 'Creatine', 'Honey', 'Vitamins',
  'Fish Oil', 'BCAA', 'Nut Butters', 'Other',
]
const STATUSES = ['pass', 'fail', 'gold', 'nmr'] as const
const CERT_LEVELS = ['standard', 'gold', 'nmr'] as const

interface TestParam {
  id: string
  name: string
  result: string
  pass: boolean | null
}

interface BrandOption {
  id: string
  name: string
}

interface FormState {
  name: string
  brand_id: string
  category: string
  batch_number: string
  test_date: string
  status: string
  certification_level: string
  lab_name: string
  youtube_url: string
  purchase_link: string
  is_published: boolean
  product_image_url: string
  lab_report_url: string
}

function generateSlug(name: string, brandName: string): string {
  return `${brandName}-${name}`
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

const inputCls =
  'w-full h-10 px-3 rounded-md border border-line bg-surface text-[14px] text-ink placeholder:text-ink-muted focus:outline-none focus:border-ink transition-colors'

function Field({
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

export function ProductFormPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const isEdit = Boolean(id)

  const [brands, setBrands] = useState<BrandOption[]>([])
  const [params, setParams] = useState<TestParam[]>([])
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState('')
  const [pdfFile, setPdfFile] = useState<File | null>(null)
  const [pdfName, setPdfName] = useState('')
  const [newBrandName, setNewBrandName] = useState('')
  const [creatingBrand, setCreatingBrand] = useState(false)
  const [initLoading, setInitLoading] = useState(true)

  const [form, setForm] = useState<FormState>({
    name: '',
    brand_id: '',
    category: '',
    batch_number: '',
    test_date: '',
    status: '',
    certification_level: 'standard',
    lab_name: 'Eurofins',
    youtube_url: '',
    purchase_link: '',
    is_published: true,
    product_image_url: '',
    lab_report_url: '',
  })

  useEffect(() => {
    async function init() {
      const { data: brandsData } = await supabase
        .from('brands')
        .select('id, name')
        .order('name')
      setBrands((brandsData as BrandOption[]) ?? [])

      if (isEdit && id) {
        const { data } = await supabase
          .from('products')
          .select('*')
          .eq('id', id)
          .single()

        if (data) {
          setForm({
            name: data.name ?? '',
            brand_id: data.brand_id ?? '',
            category: data.category ?? '',
            batch_number: data.batch_number ?? '',
            test_date: data.test_date ?? '',
            status: data.status ?? '',
            certification_level: data.certification_level ?? 'standard',
            lab_name: data.lab_name ?? 'Eurofins',
            youtube_url: data.youtube_url ?? '',
            purchase_link: data.purchase_link ?? '',
            is_published: data.is_published ?? true,
            product_image_url: data.product_image_url ?? '',
            lab_report_url: data.lab_report_url ?? '',
          })

          if (data.product_image_url) setImagePreview(data.product_image_url)
          if (data.lab_report_url) {
            setPdfName(data.lab_report_url.split('/').pop() ?? 'Existing report')
          }

          if (data.test_parameters && typeof data.test_parameters === 'object') {
            const loaded: TestParam[] = Object.entries(
              data.test_parameters as Record<string, { result: string; pass: boolean | null }>,
            ).map(([name, val]) => ({
              id: crypto.randomUUID(),
              name,
              result: val.result ?? '',
              pass: val.pass ?? null,
            }))
            setParams(loaded)
          }
        }
      }

      setInitLoading(false)
    }
    init()
  }, [id, isEdit])

  function showToast(msg: string, type: 'success' | 'error' = 'success') {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  function setField<K extends keyof FormState>(key: K, val: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: val }))
  }

  function addParam() {
    setParams((p) => [...p, { id: crypto.randomUUID(), name: '', result: '', pass: null }])
  }
  function removeParam(pid: string) {
    setParams((p) => p.filter((r) => r.id !== pid))
  }
  function updateParam(
    pid: string,
    field: keyof Omit<TestParam, 'id'>,
    val: string | boolean | null,
  ) {
    setParams((p) => p.map((r) => (r.id === pid ? { ...r, [field]: val } : r)))
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  function handlePdfChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setPdfFile(file)
    setPdfName(file.name)
  }

  async function uploadFile(bucket: string, file: File): Promise<string | null> {
    const ext = file.name.split('.').pop()
    const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
    const { error } = await supabase.storage.from(bucket).upload(path, file)
    if (error) return null
    const { data } = supabase.storage.from(bucket).getPublicUrl(path)
    return data.publicUrl
  }

  async function createNewBrand() {
    if (!newBrandName.trim()) return
    setCreatingBrand(true)
    const slug = newBrandName
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '')
    const { data, error } = await supabase
      .from('brands')
      .insert({ name: newBrandName.trim(), slug })
      .select('id, name')
      .single()

    if (!error && data) {
      const brand = data as BrandOption
      setBrands((prev) =>
        [...prev, brand].sort((a, b) => a.name.localeCompare(b.name)),
      )
      setField('brand_id', brand.id)
      setNewBrandName('')
    }
    setCreatingBrand(false)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name || !form.brand_id || !form.status) {
      showToast('Product name, brand, and status are required.', 'error')
      return
    }

    setSaving(true)

    let imageUrl = form.product_image_url
    let reportUrl = form.lab_report_url

    if (imageFile) {
      const url = await uploadFile('product-images', imageFile)
      if (url) imageUrl = url
    }
    if (pdfFile) {
      const url = await uploadFile('lab-reports', pdfFile)
      if (url) reportUrl = url
    }

    const testParameters = params.reduce<
      Record<string, { result: string; pass: boolean | null }>
    >((acc, p) => {
      if (p.name.trim()) acc[p.name.trim()] = { result: p.result, pass: p.pass }
      return acc
    }, {})

    const brandName = brands.find((b) => b.id === form.brand_id)?.name ?? ''

    const payload = {
      name: form.name,
      brand_id: form.brand_id,
      category: form.category || null,
      batch_number: form.batch_number || null,
      test_date: form.test_date || null,
      status: form.status as 'pass' | 'fail' | 'gold' | 'nmr',
      certification_level: form.certification_level as 'standard' | 'gold' | 'nmr',
      lab_name: form.lab_name || null,
      youtube_url: form.youtube_url || null,
      purchase_link: form.purchase_link || null,
      is_published: form.is_published,
      product_image_url: imageUrl || null,
      lab_report_url: reportUrl || null,
      test_parameters: Object.keys(testParameters).length > 0 ? testParameters : null,
      ...(!isEdit ? { slug: generateSlug(form.name, brandName) } : {}),
    }

    const { error } = isEdit
      ? await supabase.from('products').update(payload).eq('id', id!)
      : await supabase.from('products').insert(payload)

    setSaving(false)

    if (error) {
      showToast(`Error: ${error.message}`, 'error')
    } else {
      showToast(isEdit ? 'Product updated.' : 'Product added.')
      if (!isEdit) navigate('/admin/products')
    }
  }

  if (initLoading) {
    return (
      <div className="flex items-center justify-center h-40">
        <div
          className="w-5 h-5 rounded-full border-2 border-t-transparent animate-spin"
          style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }}
        />
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '760px' }}>
      {/* Breadcrumb */}
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={() => navigate('/admin/products')}
          className="text-[13px] text-ink-muted hover:text-ink transition-colors"
        >
          ← Products
        </button>
        <span className="text-ink-muted text-[13px]">/</span>
        <span className="text-[13px] text-ink">
          {isEdit ? 'Edit product' : 'Add product'}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* Product name */}
        <Field label="Product name" required>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setField('name', e.target.value)}
            placeholder="e.g. MuscleBlaze Biozyme Performance Whey 1 kg"
            required
            className={inputCls}
          />
        </Field>

        {/* Brand */}
        <Field label="Brand" required>
          <select
            value={form.brand_id}
            onChange={(e) => setField('brand_id', e.target.value)}
            required
            className={inputCls}
          >
            <option value="">Select brand…</option>
            {brands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
          {/* Inline brand creation */}
          <div className="flex gap-2 mt-2">
            <input
              type="text"
              value={newBrandName}
              onChange={(e) => setNewBrandName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  createNewBrand()
                }
              }}
              placeholder="Or type a new brand name…"
              className="flex-1 h-9 px-3 rounded-md text-[13.5px] text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent transition-colors"
              style={{
                border: '1px dashed var(--line)',
                background: 'var(--surface)',
              }}
            />
            <button
              type="button"
              onClick={createNewBrand}
              disabled={!newBrandName.trim() || creatingBrand}
              className="h-9 px-4 rounded-md text-[13px] font-medium transition-colors disabled:opacity-50"
              style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              {creatingBrand ? '…' : 'Create'}
            </button>
          </div>
        </Field>

        {/* Category */}
        <Field label="Category">
          <select
            value={form.category}
            onChange={(e) => setField('category', e.target.value)}
            className={inputCls}
          >
            <option value="">Select category…</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>

        {/* Batch + Test date */}
        <div className="grid grid-cols-2 gap-4">
          <Field label="Batch number">
            <input
              type="text"
              value={form.batch_number}
              onChange={(e) => setField('batch_number', e.target.value)}
              placeholder="e.g. BATCH-2025-001"
              className={inputCls}
            />
          </Field>
          <Field label="Test date">
            <input
              type="date"
              value={form.test_date}
              onChange={(e) => setField('test_date', e.target.value)}
              className={inputCls}
            />
          </Field>
        </div>

        {/* Status */}
        <Field label="Status" required>
          <div className="flex gap-2.5 flex-wrap">
            {STATUSES.map((s) => {
              const active = form.status === s
              const activeStyle =
                s === 'pass' || s === 'nmr'
                  ? { background: 'var(--pass-bg)', borderColor: 'rgba(47,125,79,0.4)', color: 'var(--pass)' }
                  : s === 'fail'
                    ? { background: 'var(--fail-bg)', borderColor: 'rgba(181,58,43,0.4)', color: 'var(--fail)' }
                    : { background: 'var(--gold-bg)', borderColor: 'rgba(184,146,58,0.4)', color: 'var(--gold)' }
              return (
                <label
                  key={s}
                  className="flex items-center gap-2 h-10 px-4 rounded-md border cursor-pointer text-[14px] font-medium transition-all select-none"
                  style={
                    active
                      ? activeStyle
                      : { background: 'var(--surface)', borderColor: 'var(--line)', color: 'var(--ink-muted)' }
                  }
                >
                  <input
                    type="radio"
                    name="status"
                    value={s}
                    checked={form.status === s}
                    onChange={() => setField('status', s)}
                    className="sr-only"
                  />
                  {s.toUpperCase()}
                </label>
              )
            })}
          </div>
        </Field>

        {/* Certification level */}
        <Field label="Certification level">
          <div className="flex gap-2.5 flex-wrap">
            {CERT_LEVELS.map((l) => {
              const active = form.certification_level === l
              return (
                <label
                  key={l}
                  className="flex items-center gap-2 h-10 px-4 rounded-md border cursor-pointer text-[14px] font-medium transition-all select-none"
                  style={
                    active
                      ? { background: 'var(--accent-soft)', borderColor: 'rgba(2,87,71,0.4)', color: 'var(--accent)' }
                      : { background: 'var(--surface)', borderColor: 'var(--line)', color: 'var(--ink-muted)' }
                  }
                >
                  <input
                    type="radio"
                    name="cert"
                    value={l}
                    checked={form.certification_level === l}
                    onChange={() => setField('certification_level', l)}
                    className="sr-only"
                  />
                  {l.charAt(0).toUpperCase() + l.slice(1)}
                </label>
              )
            })}
          </div>
        </Field>

        {/* Lab name */}
        <Field label="Lab name">
          <input
            type="text"
            value={form.lab_name}
            onChange={(e) => setField('lab_name', e.target.value)}
            className={inputCls}
          />
        </Field>

        {/* Test parameters */}
        <Field label="Test parameters">
          <div className="flex flex-col gap-2">
            {params.length > 0 && (
              <div className="flex gap-2 text-[11px] font-semibold tracking-[0.08em] uppercase text-ink-muted mb-1">
                <span className="flex-1">Parameter</span>
                <span className="flex-1">Result</span>
                <span style={{ width: '80px' }}>Pass / Fail</span>
                <span style={{ width: '36px' }} />
              </div>
            )}
            {params.map((p) => (
              <div key={p.id} className="flex gap-2 items-center">
                <input
                  type="text"
                  value={p.name}
                  onChange={(e) => updateParam(p.id, 'name', e.target.value)}
                  placeholder="e.g. Protein content"
                  className="flex-1 h-9 px-3 rounded-md border border-line bg-surface text-[13.5px] text-ink placeholder:text-ink-muted focus:outline-none focus:border-ink transition-colors"
                />
                <input
                  type="text"
                  value={p.result}
                  onChange={(e) => updateParam(p.id, 'result', e.target.value)}
                  placeholder="e.g. 80.2%"
                  className="flex-1 h-9 px-3 rounded-md border border-line bg-surface text-[13.5px] text-ink placeholder:text-ink-muted focus:outline-none focus:border-ink transition-colors"
                />
                <select
                  value={p.pass === null ? '' : String(p.pass)}
                  onChange={(e) =>
                    updateParam(
                      p.id,
                      'pass',
                      e.target.value === '' ? null : e.target.value === 'true',
                    )
                  }
                  className="h-9 px-2 rounded-md border border-line bg-surface text-[13.5px] text-ink focus:outline-none focus:border-ink transition-colors"
                  style={{ width: '80px' }}
                >
                  <option value="">—</option>
                  <option value="true">Pass</option>
                  <option value="false">Fail</option>
                </select>
                <button
                  type="button"
                  onClick={() => removeParam(p.id)}
                  className="w-9 h-9 grid place-items-center rounded-md border border-line text-ink-muted hover:text-fail hover:border-fail/40 transition-colors flex-shrink-0 text-[16px]"
                >
                  ×
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addParam}
              className="self-start h-9 px-4 rounded-md text-[13px] text-ink-muted hover:text-ink transition-colors mt-1"
              style={{ border: '1px dashed var(--line)' }}
            >
              + Add parameter
            </button>
          </div>
        </Field>

        {/* Product image */}
        <Field label="Product image">
          <div className="flex items-start gap-4">
            {imagePreview && (
              <img
                src={imagePreview}
                alt="Preview"
                className="w-20 h-20 rounded-md object-cover border border-line flex-shrink-0"
              />
            )}
            <label
              className="flex-1 flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors"
              style={{
                height: '80px',
                border: '1px dashed var(--line)',
                borderRadius: '8px',
                background: 'var(--bg-warm)',
                color: 'var(--ink-muted)',
                fontSize: '13px',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--ink)' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--line)' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              {imageFile ? imageFile.name : 'Click to upload product image'}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="sr-only"
              />
            </label>
          </div>
        </Field>

        {/* Lab report PDF */}
        <Field label="Lab report PDF">
          <label
            className="flex items-center gap-3 cursor-pointer transition-colors"
            style={{
              height: '52px',
              padding: '0 16px',
              border: '1px dashed var(--line)',
              borderRadius: '8px',
              background: 'var(--bg-warm)',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--ink)' }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--line)' }}
          >
            <svg
              className="flex-shrink-0"
              style={{ color: 'var(--ink-muted)' }}
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <span
              className="text-[13px] truncate flex-1"
              style={{ color: 'var(--ink-muted)' }}
            >
              {pdfName || 'Click to upload PDF lab report'}
            </span>
            <input
              type="file"
              accept=".pdf"
              onChange={handlePdfChange}
              className="sr-only"
            />
          </label>
        </Field>

        {/* YouTube + Purchase link */}
        <div className="grid grid-cols-2 gap-4">
          <Field label="YouTube URL">
            <input
              type="url"
              value={form.youtube_url}
              onChange={(e) => setField('youtube_url', e.target.value)}
              placeholder="https://youtube.com/watch?v=…"
              className={inputCls}
            />
          </Field>
          <Field label="Purchase link">
            <input
              type="url"
              value={form.purchase_link}
              onChange={(e) => setField('purchase_link', e.target.value)}
              placeholder="https://amazon.in/…"
              className={inputCls}
            />
          </Field>
        </div>

        {/* Published toggle */}
        <Field label="Published">
          <label className="flex items-center gap-3 cursor-pointer w-fit">
            <button
              type="button"
              onClick={() => setField('is_published', !form.is_published)}
              className="relative flex-shrink-0 transition-colors duration-150"
              style={{
                width: '36px',
                height: '20px',
                borderRadius: '999px',
                background: form.is_published ? 'var(--pass)' : 'var(--line)',
              }}
            >
              <span
                className="absolute top-[2px] w-4 h-4 bg-white rounded-full shadow-sm transition-[left] duration-150"
                style={{ left: form.is_published ? '18px' : '2px' }}
              />
            </button>
            <span className="text-[14px] text-ink-muted">
              {form.is_published ? 'Visible on public site' : 'Hidden from public'}
            </span>
          </label>
        </Field>

        {/* Actions */}
        <div
          className="flex items-center gap-3 pt-4"
          style={{ borderTop: '1px solid var(--line)' }}
        >
          <button
            type="submit"
            disabled={saving}
            className="h-11 px-6 rounded-md text-white font-medium text-[15px] transition-colors disabled:opacity-60"
            style={{ background: 'var(--accent)' }}
            onMouseEnter={(e) => { if (!saving) e.currentTarget.style.background = 'var(--accent-hover)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--accent)' }}
          >
            {saving ? 'Saving…' : isEdit ? 'Save changes' : 'Add product'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/admin/products')}
            className="h-11 px-6 rounded-md border border-line text-ink text-[15px] font-medium hover:bg-bg-warm transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>

      {/* Toast */}
      {toast && (
        <div
          className="fixed bottom-6 right-6 px-5 py-3.5 rounded-md shadow-lg text-[14px] font-medium z-50 transition-all"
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
