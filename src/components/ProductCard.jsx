import { motion } from 'framer-motion'
import { ArrowRight, Eye } from 'lucide-react'
import { MOTION_EASE } from '../utils/animations'
import { ProductImage } from './ProductImage'

export function ProductCard({
  product,
  onViewDetails,
  onRequestQuote,
  reduceMotion = false,
}) {
  return (
    <motion.article
      layout={!reduceMotion}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.3, ease: MOTION_EASE }}
      data-testid={`product-card-${product.id}`}
      className="group flex h-full flex-col justify-between rounded-3xl border border-novaflow-border bg-white p-4 shadow-card-subtle transition-shadow duration-300 hover:border-novaflow-blue/40 hover:shadow-card-elevated"
    >
      <div>
        {/* Product Image Stage with Smooth Hover Zoom */}
        <div className="relative overflow-hidden rounded-2xl border border-novaflow-border bg-novaflow-bg">
          <ProductImage
            src={product.image}
            alt={product.imageAlt}
            className="aspect-[4/3] w-full"
            imgClassName="transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100"
          />
        </div>

        {/* Product Info */}
        <div className="mt-4 px-1">
          <h3 className="font-display text-lg font-bold leading-snug text-novaflow-navy">
            {product.name}
          </h3>

          {/* Size & Colour Row */}
          <dl className="mt-3 grid grid-cols-2 gap-2 rounded-2xl border border-novaflow-border bg-novaflow-bg/70 px-3 py-2.5 text-xs">
            <div>
              <dt className="font-mono text-[10px] uppercase text-novaflow-muted">
                Size
              </dt>
              <dd className="mt-0.5 font-semibold text-novaflow-navy">
                {product.size}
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
                    backgroundColor: product.swatchHex,
                    borderColor: product.swatchBorder,
                  }}
                  aria-hidden="true"
                />
                <span>{product.colour}</span>
              </dd>
            </div>
          </dl>

          <p className="mt-3 text-sm leading-relaxed text-novaflow-muted">
            {product.shortDescription}
          </p>
        </div>
      </div>

      {/* Card Actions */}
      <div className="mt-5 grid grid-cols-2 gap-2 border-t border-novaflow-border pt-4">
        <button
          type="button"
          onClick={() => onViewDetails(product)}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-novaflow-border bg-white px-2.5 py-2.5 text-xs font-semibold text-novaflow-navy shadow-sm transition-all duration-200 hover:border-novaflow-blue/50 hover:bg-novaflow-bg active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-novaflow-blue cursor-pointer"
        >
          <Eye className="h-3.5 w-3.5 shrink-0 text-novaflow-blue" aria-hidden="true" />
          <span>View Details</span>
        </button>

        <button
          type="button"
          onClick={() => onRequestQuote(product)}
          className="group/btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-novaflow-blue px-2.5 py-2.5 text-xs font-semibold text-white shadow-cta-blue transition-all duration-200 hover:bg-novaflow-navy active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-novaflow-blue cursor-pointer"
        >
          <span>Request Quote</span>
          <ArrowRight
            className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </motion.article>
  )
}
