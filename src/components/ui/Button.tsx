import { forwardRef } from 'react'
import { useMagneticHandlers } from '@/hooks/useGSAP'

type Variant = 'primary' | 'secondary' | 'ghost' | 'link'
type Size = 'sm' | 'md'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  magnetic?: boolean
  as?: 'button' | 'a'
  href?: string
  target?: string
  rel?: string
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-accent text-white border border-transparent hover:bg-accent-hover',
  secondary:
    'bg-transparent text-ink border border-ink hover:bg-ink hover:text-white',
  ghost:
    'bg-transparent text-ink border border-transparent hover:bg-accent-soft',
  link:
    'underline-link inline-flex items-center gap-1.5 font-medium text-ink p-1 h-auto border-none bg-transparent',
}

const sizeClasses: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-[22px] text-[15px]',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      magnetic = false,
      className = '',
      children,
      as: Tag = 'button',
      ...props
    },
    ref,
  ) => {
    const magneticHandlers = useMagneticHandlers(0.25)
    const handlers = magnetic ? magneticHandlers : {}

    const base =
      'inline-flex items-center justify-center gap-2 rounded-sm font-medium leading-none tracking-[-0.005em] whitespace-nowrap select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 [transition:all_0.16s_cubic-bezier(.2,.7,.2,1)]'

    const cls = [
      base,
      variant === 'link' ? '' : sizeClasses[size],
      variantClasses[variant],
      className,
    ]
      .filter(Boolean)
      .join(' ')

    if (Tag === 'a') {
      const { href, target, rel, onClick, ...rest } = props as ButtonProps & {
        href?: string
        target?: string
        rel?: string
        onClick?: React.MouseEventHandler
      }
      return (
        <a
          href={href}
          target={target}
          rel={rel}
          className={cls}
          onClick={onClick}
          {...(handlers as object)}
          {...(rest as object)}
        >
          {children}
        </a>
      )
    }

    return (
      <button ref={ref} className={cls} {...handlers} {...(props as object)}>
        {children}
      </button>
    )
  },
)

Button.displayName = 'Button'
