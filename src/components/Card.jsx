import { cn } from '../utils/cn'

export function Card({
  children,
  className,
  hoverable = false,
  padding = 'md',
  ...props
}) {
  const paddingMap = {
    none: '',
    sm: 'p-5',
    md: 'p-6 sm:p-7',
    lg: 'p-7 sm:p-9',
  }

  return (
    <div
      className={cn(
        'rounded-3xl bg-white border border-novaflow-border shadow-card-subtle',
        hoverable &&
          'transition-all duration-300 hover:-translate-y-1 hover:shadow-card-elevated hover:border-novaflow-blue/35',
        paddingMap[padding] ?? paddingMap.md,
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
