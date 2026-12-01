import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, MessageCircle, X } from 'lucide-react'
import { PRODUCTS } from '../data/products'
import { MOTION_EASE, useReducedMotion } from '../utils/animations'
import {
  lockPageScroll,
  scrollToSection,
  unlockPageScroll,
} from '../utils/scroll'
import { buildProductWhatsAppUrl } from '../utils/whatsapp'
import { Badge } from './Badge'
import { Button } from './Button'
import { ProductImage } from './ProductImage'

export function ProductDetailsModal({
  product,
  productId,
  onClose,
  onRequestQuote,
  whatsappNumber,
}) {
  const closeBtnRef = useRef(null)
  const reduceMotion = useReducedMotion()

  const resolvedProduct =
    product ||
    (productId ? PRODUCTS.find((item) => item.id === productId) : null)

  // Prevent background page scrolling while modal is open
  useEffect(() => {
    if (!resolvedProduct) return undefined

    lockPageScroll()
    return () => unlockPageScroll()
  }, [resolvedProduct])

  // Escape key dismissal and initial focus
  useEffect(() => {
    if (!resolvedProduct) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus()
    }, 20)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.clearTimeout(focusTimer)
    }
  }, [resolvedProduct, onClose])

  const handleQuoteClick = () => {
    unlockPageScroll()

    if (onRequestQuote) {
      onRequestQuote(resolvedProduct)
      return
    }

    onClose?.()
    window.requestAnimationFrame(() => {
      const headerHeight = document.querySelector('header')?.getBoundingClientRect().height
      const offset = headerHeight ? Math.round(headerHeight) + 8 : 72
      scrollToSection('#contact', offset)
    })
  }

  const whatsappUrl = resolvedProduct
    ? buildProductWhatsAppUrl(resolvedProduct, whatsappNumber)
    : '#'

  return (
    <AnimatePresence>
      {resolvedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-details-title"
        >
          {/* Backdrop */}
          <motion.div
            data-testid="modal-backdrop"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-novaflow-navy/55 backdrop-blur-sm"
          />

          {/* Modal Panel */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: MOTION_EASE }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-novaflow-border bg-white shadow-card-elevated"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-novaflow-border bg-white/95 px-5 py-4 backdrop-blur-md sm:px-6">
              <div>
                <Badge variant="blue">RO Tubing Details</Badge>
                <h3
                  id="product-details-title"
                  className="mt-2 font-display text-xl font-extrabold text-novaflow-navy sm:text-2xl"
                >
                  {resolvedProduct.name}
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close product details modal"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-novaflow-border bg-white text-novaflow-muted transition-colors hover:border-novaflow-blue/50 hover:bg-novaflow-bg hover:text-novaflow-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-novaflow-blue cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 md:grid-cols-12">
              {/* Left Column: Image + Size & Colour */}
              <div className="md:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-novaflow-border bg-novaflow-bg">
                  <ProductImage
                    src={resolvedProduct.image}
                    alt={resolvedProduct.imageAlt}
                    className="aspect-[4/3] w-full"
                  />
                </div>

                <dl className="mt-3.5 grid grid-cols-2 gap-2.5 rounded-2xl border border-novaflow-border bg-novaflow-bg/75 p-3.5 text-xs">
                  <div>
                    <dt className="font-mono text-[10px] uppercase text-novaflow-muted">
                      Size
                    </dt>
                    <dd className="mt-0.5 font-semibold text-novaflow-navy">
                      {resolvedProduct.size}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase text-novaflow-muted">
                      Colour
                    </dt>
                    <dd className="mt-0.5 flex items-center gap-1.5 font-semibold text-novaflow-navy">
                      <span
                        className="h-3 w-3 shrink-0 rounded-full border"
                        style={{
                          backgroundColor: resolvedProduct.swatchHex,
                          borderColor: resolvedProduct.swatchBorder,
                        }}
                        aria-hidden="true"
                      />
                      <span>{resolvedProduct.colour}</span>
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Right Column: Description, Applications & Actions */}
              <div className="flex flex-col justify-between md:col-span-7">
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-industrial text-novaflow-blue">
                    Product Description
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-novaflow-muted">
                    {resolvedProduct.detailsSummary || resolvedProduct.shortDescription}
                  </p>

                  <h4 className="mt-5 font-mono text-xs font-semibold uppercase tracking-industrial text-novaflow-blue">
                    Applications
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {resolvedProduct.applications.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-novaflow-text"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-novaflow-blue"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 space-y-3 border-t border-novaflow-border pt-4">
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <Button
                      variant="primary"
                      size="md"
                      icon={ArrowRight}
                      onClick={handleQuoteClick}
                      className="w-full"
                    >
                      Request Quote
                    </Button>

                    <Button
                      variant="secondary"
                      size="md"
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      icon={MessageCircle}
                      iconPosition="left"
                      className="w-full border-novaflow-blue/35 bg-novaflow-cyan-soft/55 text-novaflow-navy hover:border-novaflow-blue hover:bg-novaflow-cyan-soft"
                    >
                      WhatsApp Enquiry
                    </Button>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full rounded-xl py-2 text-center text-xs font-semibold text-novaflow-muted transition-colors hover:bg-novaflow-bg hover:text-novaflow-navy cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
