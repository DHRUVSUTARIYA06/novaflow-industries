import { cn } from '../utils/cn'
import { Badge } from './Badge'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  className,
}) {
  const isCentered = align === 'center'

  return (
    <div
      className={cn(
        'max-w-3xl',
        isCentered && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && (
        <div className={cn('mb-4', isCentered && 'flex justify-center')}>
          <Badge variant={dark ? 'darkGlass' : 'blue'} dot>
            <span className="font-mono text-[11px] uppercase tracking-industrial">
              {eyebrow}
            </span>
          </Badge>
        </div>
      )}

      <h2
        className={cn(
          'font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.625rem] lg:leading-[1.15]',
          dark ? 'text-white' : 'text-novaflow-navy',
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed sm:text-lg',
            dark ? 'text-blue-100/85' : 'text-novaflow-muted',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
