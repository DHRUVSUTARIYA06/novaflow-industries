import { useState } from 'react'
import { cn } from '../utils/cn'

/**
 * Reusable product visual wrapper with built-in aspect containment
 * and a clean vector fallback so photography assets can be swapped easily.
 */
export function ProductImage({
  src,
  alt,
  className,
  imgClassName,
  priority = false,
}) {
  const [hasError, setHasError] = useState(false)

  if (!src || hasError) {
    return (
      <div
        className={cn(
          'flex aspect-[4/3] w-full flex-col items-center justify-center rounded-2xl border border-novaflow-border bg-novaflow-bg p-6 text-center',
          className,
        )}
        role="img"
        aria-label={alt}
      >
        <svg viewBox="0 0 220 120" className="h-28 w-auto" aria-hidden="true">
          <ellipse cx="78" cy="60" rx="44" ry="32" fill="none" stroke="#FFFFFF" strokeWidth="14" />
          <ellipse cx="78" cy="60" rx="44" ry="32" fill="none" stroke="#CBD5E1" strokeWidth="2" />
          <ellipse cx="140" cy="60" rx="44" ry="32" fill="none" stroke="#1769D2" strokeWidth="14" />
          <ellipse cx="140" cy="58" rx="44" ry="32" fill="none" stroke="#52B8FF" strokeWidth="2.5" strokeOpacity="0.65" />
        </svg>
        <p className="mt-2 font-mono text-[11px] font-semibold uppercase tracking-industrial text-novaflow-muted">
          White &amp; Blue RO Tubing Rolls
        </p>
      </div>
    )
  }

  return (
    <div className={cn('relative overflow-hidden', className)}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        onError={() => setHasError(true)}
        className={cn('block h-full w-full object-cover', imgClassName)}
      />
    </div>
  )
}
