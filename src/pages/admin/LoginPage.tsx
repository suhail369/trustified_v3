import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'

export function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      navigate('/admin/dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="w-full" style={{ maxWidth: '400px' }}>
        {/* Logo */}
        <div className="flex items-center gap-2.5 mb-10">
          <span
            className="w-9 h-9 rounded-[8px] grid place-items-center text-white font-bold text-[15px] flex-shrink-0"
            style={{ background: 'var(--accent)' }}
          >
            T
          </span>
          <span className="font-semibold text-[18px] tracking-[-0.015em] text-ink">Trustified</span>
          <span
            className="ml-1 text-[11px] font-semibold tracking-[0.08em] uppercase px-2 py-0.5 rounded"
            style={{ background: 'var(--bg-warm)', border: '1px solid var(--line)', color: 'var(--ink-muted)' }}
          >
            Admin
          </span>
        </div>

        <h1
          className="font-tight font-medium tracking-[-0.025em] leading-[1.15] mb-1"
          style={{ fontSize: '28px' }}
        >
          Sign in
        </h1>
        <p className="text-ink-muted mb-8" style={{ fontSize: '15px' }}>
          Admin access only. Contact your administrator to create an account.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-[13px] font-medium text-ink">
              Email address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              placeholder="admin@trustified.in"
              className="h-11 px-4 rounded-md border border-line bg-surface text-ink text-[15px] placeholder:text-ink-muted focus:outline-none focus:border-ink transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-[13px] font-medium text-ink">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="h-11 px-4 rounded-md border border-line bg-surface text-ink text-[15px] placeholder:text-ink-muted focus:outline-none focus:border-ink transition-colors"
            />
          </div>

          {error && (
            <div
              className="px-4 py-3 rounded-md text-[13.5px]"
              style={{ background: 'var(--fail-bg)', border: '1px solid rgba(181,58,43,0.2)', color: 'var(--fail)' }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="h-11 rounded-md text-white font-medium text-[15px] transition-colors disabled:opacity-60 mt-1"
            style={{ background: loading ? 'var(--accent)' : 'var(--accent)' }}
            onMouseEnter={(e) => { if (!loading) e.currentTarget.style.background = 'var(--accent-hover)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--accent)' }}
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  )
}
