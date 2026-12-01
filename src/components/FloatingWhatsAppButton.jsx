import { motion } from 'framer-motion'
import { MOTION_EASE, useReducedMotion } from '../utils/animations'
import { cn } from '../utils/cn'
import {
  buildDefaultWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  DEFAULT_WHATSAPP_NUMBER,
} from '../utils/whatsapp'
import { WhatsAppIcon } from './BrandIcons'

export function FloatingWhatsAppButton({
  phoneNumber = DEFAULT_WHATSAPP_NUMBER,
  message = DEFAULT_WHATSAPP_MESSAGE,
  tooltip = 'Chat on WhatsApp',
  className,
}) {
  const reduceMotion = useReducedMotion()

  const whatsappUrl = buildDefaultWhatsAppUrl(phoneNumber, message)

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.2, ease: MOTION_EASE }}
      className={cn(
        'fixed right-4 bottom-4 z-30 flex items-center gap-2.5 sm:right-6 sm:bottom-6',
        className,
      )}
    >
      <motion.a
        data-testid="floating-whatsapp-button"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with NovaFlow Industries on WhatsApp"
        whileHover={reduceMotion ? undefined : { scale: 1.06, y: -2 }}
        whileTap={reduceMotion ? undefined : { scale: 0.96 }}
        transition={{ duration: 0.2, ease: MOTION_EASE }}
        className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-[#25D366] text-white shadow-card-elevated transition-colors hover:bg-[#1EBE5D] focus:outline-none focus-visible:ring-2 focus-visible:ring-novaflow-blue focus-visible:ring-offset-2 sm:h-14 sm:w-14"
      >
        {/* Subtle ambient pulse halo (non-intrusive, disabled under reduced motion) */}
        {!reduceMotion && (
          <motion.span
            aria-hidden="true"
            animate={{ scale: [1, 1.24, 1], opacity: [0.4, 0, 0.4] }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
          />
        )}

        <WhatsAppIcon className="relative z-10 h-6 w-6 sm:h-7 sm:w-7" />

        {/* Hover / Focus Label Tooltip on Desktop (zero persistent horizontal footprint) */}
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-xl border border-novaflow-border bg-white px-3 py-1.5 text-xs font-semibold text-novaflow-navy opacity-0 shadow-card-subtle transition-all duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
          {tooltip}
        </span>
      </motion.a>
    </motion.div>
  )
}
