import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { SlidersHorizontal } from 'lucide-react'
import {
  Container,
  ProductCard,
  ProductDetailsModal,
  SectionHeading,
} from '../components'
import {
  PRODUCTS,
  PRODUCTS_SECTION_COPY,
  PRODUCT_FILTERS,
} from '../data/products'
import { ensureGsapPlugins, useReducedMotion } from '../utils/animations'
import { cn } from '../utils/cn'
import { scrollToSection, unlockPageScroll } from '../utils/scroll'

export function ProductsSection({ onRequestQuote }) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const reduceMotion = useReducedMotion()

  // Recalibrate downstream GSAP ScrollTrigger positions when grid height changes
  useEffect(() => {
    const timer = window.setTimeout(() => {
      ensureGsapPlugins().ScrollTrigger.refresh()
    }, 340)
    return () => window.clearTimeout(timer)
  }, [activeFilter])

  const filteredProducts = PRODUCTS.filter((product) => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'white' || activeFilter === 'blue') {
      return product.colourKey === activeFilter
    }
    return product.sizeKey === activeFilter
  })

  const handleRequestQuote = (product) => {
    unlockPageScroll()
    setSelectedProduct(null)
    onRequestQuote?.(product)

    window.requestAnimationFrame(() => {
      const headerHeight = document.querySelector('header')?.getBoundingClientRect().height
      const offset = headerHeight ? Math.round(headerHeight) + 8 : 72
      scrollToSection('#contact', offset)
    })
  }

  return (
    <section
      id="products"
      className="scroll-mt-20 border-b border-novaflow-border bg-white py-16 sm:py-20 lg:py-24"
    >
      <Container>
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={PRODUCTS_SECTION_COPY.eyebrow}
            title={PRODUCTS_SECTION_COPY.title}
            description={PRODUCTS_SECTION_COPY.subtitle}
          />

          <p
            aria-live="polite"
            className="font-mono text-xs font-semibold text-novaflow-muted lg:pb-1"
          >
            Showing {filteredProducts.length} of {PRODUCTS.length} products
          </p>
        </div>

        {/* Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center gap-2 rounded-2xl border border-novaflow-border bg-novaflow-bg/75 p-2 sm:inline-flex">
          <span className="hidden items-center gap-1.5 px-2.5 font-mono text-[11px] font-semibold uppercase tracking-industrial text-novaflow-muted sm:inline-flex">
            <SlidersHorizontal className="h-3.5 w-3.5 text-novaflow-blue" aria-hidden="true" />
            <span>Filter</span>
          </span>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filter RO tubing products"
          >
            {PRODUCT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={cn(
                    'rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-novaflow-blue sm:text-sm cursor-pointer',
                    isActive
                      ? 'bg-novaflow-navy text-white shadow-sm'
                      : 'bg-white/75 text-novaflow-text/80 hover:bg-white hover:text-novaflow-blue',
                  )}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Responsive Product Grid */}
        <div
          data-testid="products-grid"
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                reduceMotion={reduceMotion}
                onViewDetails={setSelectedProduct}
                onRequestQuote={handleRequestQuote}
              />
            ))}
          </AnimatePresence>
        </div>
      </Container>

      {/* Product Details Modal */}
      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestQuote={handleRequestQuote}
      />
    </section>
  )
}
