import { motion } from 'framer-motion'
import { cn } from '../utils/cn'

const BUTTON_VARIANTS = {
  primary:
    'bg-novaflow-blue text-white shadow-cta-blue hover:bg-novaflow-navy hover:shadow-card-elevated focus-visible:ring-novaflow-blue',
  navy:
    'bg-novaflow-navy text-white shadow-card-subtle hover:bg-novaflow-navy-deep focus-visible:ring-novaflow-navy',
  secondary:
    'bg-white text-novaflow-navy border border-novaflow-border shadow-card-subtle hover:border-novaflow-blue/50 hover:bg-novaflow-bg focus-visible:ring-novaflow-blue',
  outlineLight:
    'bg-transparent text-white border border-white/30 hover:bg-white/10 hover:border-novaflow-cyan focus-visible:ring-novaflow-cyan',
  ghost:
    'bg-transparent text-novaflow-navy hover:bg-novaflow-blue/8 focus-visible:ring-novaflow-blue',
}

const BUTTON_SIZES = {
  sm: 'px-4 py-2 text-xs sm:text-sm rounded-xl gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-6 py-3.5 text-sm sm:text-base rounded-2xl gap-2.5',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  icon: Icon,
  iconPosition = 'right',
  className,
  type = 'button',
  ...props
}) {
  const classes = cn(
    'group inline-flex items-center justify-center font-semibold tracking-tight transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none select-none cursor-pointer',
    BUTTON_VARIANTS[variant] || BUTTON_VARIANTS.primary,
    BUTTON_SIZES[size] || BUTTON_SIZES.md,
    className,
  )

  const content = (
    <>
      {Icon && iconPosition === 'left' && (
        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && (
        <Icon
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </>
  )

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.985 }}
        className={classes}
        {...props}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.985 }}
      className={classes}
      {...props}
    >
      {content}
    </motion.button>
  )
}
