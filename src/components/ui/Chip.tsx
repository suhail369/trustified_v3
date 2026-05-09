interface ChipProps {
  children: React.ReactNode
  href?: string
  active?: boolean
  onClick?: () => void
}

export function Chip({ children, href, active = false, onClick }: ChipProps) {
  const cls = [
    'inline-flex items-center gap-1.5 h-8 px-3.5 rounded-pill text-[13px] font-medium',
    'border transition-all duration-150 cursor-pointer select-none',
    active
      ? 'bg-ink text-white border-ink'
      : 'bg-surface border-line text-ink hover:border-ink',
  ].join(' ')

  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    )
  }

  return (
    <button className={cls} onClick={onClick} aria-pressed={active}>
      {children}
    </button>
  )
}
