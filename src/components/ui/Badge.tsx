import type { TestStatus } from '@/types'

interface BadgeProps {
  status: TestStatus | 'gold' | 'nmr' | 'neutral'
  className?: string
}

const statusConfig = {
  pass: {
    label: 'Pass',
    className: 'bg-pass-bg text-pass border border-pass/30',
  },
  fail: {
    label: 'Fail',
    className: 'bg-fail-bg text-fail border border-fail/30',
  },
  gold: {
    label: '8-Level Gold',
    className: 'bg-gold-bg text-gold border border-gold/35',
  },
  nmr: {
    label: 'NMR Pass',
    className: 'bg-pass-bg text-pass border border-pass/30',
  },
  neutral: {
    label: 'Neutral',
    className: 'bg-bg-warm text-ink border border-line',
  },
}

export function Badge({ status, className = '' }: BadgeProps) {
  const config = statusConfig[status]

  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 h-7 px-3 rounded-pill',
        'text-[12px] font-semibold tracking-[0.04em] uppercase font-mono',
        config.className,
        className,
      ].join(' ')}
    >
      {config.label}
    </span>
  )
}
