import { cn } from '../utils/cn'

const BADGE_VARIANTS = {
  cyan: 'bg-novaflow-cyan-soft text-novaflow-navy border border-novaflow-cyan/40',
  blue: 'bg-novaflow-blue/10 text-novaflow-blue border border-novaflow-blue/25',
  navy: 'bg-novaflow-navy text-white border border-novaflow-navy',
  surface: 'bg-white text-novaflow-navy border border-novaflow-border shadow-sm',
  darkGlass: 'bg-white/10 text-novaflow-cyan border border-white/15 backdrop-blur-sm',
}

export function Badge({
  children,
  variant = 'cyan',
  dot = false,
  icon: Icon,
  className,
  ...props
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide',
        BADGE_VARIANTS[variant] || BADGE_VARIANTS.cyan,
        className,
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            'h-1.5 w-1.5 rounded-full',
            variant === 'navy' || variant === 'darkGlass'
              ? 'bg-novaflow-cyan'
              : 'bg-novaflow-blue',
          )}
          aria-hidden="true"
        />
      )}
      {Icon && <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
    </span>
  )
}
