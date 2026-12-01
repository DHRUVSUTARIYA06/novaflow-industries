import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Boxes,
  Briefcase,
  Palette,
  SlidersHorizontal,
} from 'lucide-react'
import {
  Badge,
  Button,
  Container,
  FlowPipe,
  ProductImage,
} from '../components'
import {
  OEM_BULK_COPY,
  OEM_BULK_FEATURES,
  OEM_BULK_VISUAL,
} from '../data/oemBulk'
import {
  ensureGsapPlugins,
  MOTION_EASE,
  useReducedMotion,
} from '../utils/animations'
import { cn } from '../utils/cn'
import { scrollToSection } from '../utils/scroll'

const OEM_FEATURE_ICONS = {
  Boxes,
  Palette,
  Briefcase,
  SlidersHorizontal,
}

export function OemBulkSection({
  id = 'oem-supply',
  copy = OEM_BULK_COPY,
  features = OEM_BULK_FEATURES,
  visual = OEM_BULK_VISUAL,
  onRequestBulkPricing,
  className,
}) {
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion || !sectionRef.current) return undefined

    const { gsap } = ensureGsapPlugins()
    const ctx = gsap.context(() => {
      gsap.from('.nf-oem-feature', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      })

      gsap.from('.nf-oem-visual', {
        y: 26,
        opacity: 0,
        duration: 0.68,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reduceMotion])

  const handleBulkPricingScroll = (event) => {
    event.preventDefault()
    onRequestBulkPricing?.()
    const headerHeight = document.querySelector('header')?.getBoundingClientRect().height
    const offset = headerHeight ? Math.round(headerHeight) + 8 : 72
    scrollToSection(copy.ctaHref || '#contact', offset)
  }

  return (
    <section
      id={id}
      ref={sectionRef}
      className={cn(
        'scroll-mt-20 bg-novaflow-bg pt-4 pb-14 sm:pt-6 sm:pb-16 lg:pt-8 lg:pb-20',
        className,
      )}
    >
      <Container>
        <div className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-novaflow-navy via-[#0D3E8A] to-novaflow-blue px-6 py-12 text-white shadow-card-elevated sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          {/* Blueprint grid & cyan radial illumination on blue surface */}
          <div
            className="pointer-events-none absolute inset-0 bg-blueprint-grid-dark bg-grid-48 opacity-65"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-novaflow-cyan/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-novaflow-blue/35 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Title, Subtitle, 4 Features & CTA */}
          <div className="lg:col-span-6">
            <Badge variant="darkGlass" dot>
              <span className="font-mono text-[11px] uppercase tracking-industrial">
                {copy.eyebrow}
              </span>
            </Badge>

            <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
              {copy.title}
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-blue-100/90 sm:text-lg">
              {copy.subtitle}
            </p>

            {/* 4 Bulk & OEM Feature Cards */}
            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {features.map((feature) => {
                const Icon = OEM_FEATURE_ICONS[feature.iconName] || Boxes
                return (
                  <motion.article
                    key={feature.id}
                    data-testid={`oem-feature-${feature.id}`}
                    whileHover={reduceMotion ? undefined : { y: -3 }}
                    transition={{ duration: 0.22, ease: MOTION_EASE }}
                    className="nf-oem-feature rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm transition-colors duration-200 hover:border-novaflow-cyan/60 hover:bg-white/15"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-novaflow-cyan/20 text-novaflow-cyan">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-base font-bold text-white">
                        {feature.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-blue-100/85 sm:text-sm">
                      {feature.description}
                    </p>
                  </motion.article>
                )
              })}
            </div>

            {/* Primary CTA Scrolling to Contact Section */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                variant="secondary"
                size="lg"
                href={copy.ctaHref}
                onClick={handleBulkPricingScroll}
                icon={ArrowRight}
                className="w-full border-transparent bg-novaflow-cyan text-novaflow-navy shadow-cyan-glow hover:bg-white hover:text-novaflow-navy sm:w-auto"
              >
                {copy.ctaLabel}
              </Button>
            </div>
          </div>

          {/* Right Column: Large Product Visual + Integrated FlowPipe */}
          <div className="lg:col-span-6">
            <div className="nf-oem-visual group overflow-hidden rounded-4xl border border-white/25 bg-white shadow-card-elevated">
              {/* Visual Frame Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-novaflow-border bg-novaflow-bg/85 px-4 py-3 sm:px-6">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-industrial text-novaflow-navy">
                  {visual.headerTitle}
                </span>
                <span className="rounded-full border border-novaflow-blue/25 bg-white px-3 py-0.5 font-mono text-[10px] font-semibold text-novaflow-blue">
                  {visual.headerBadge}
                </span>
              </div>

              {/* Large Studio Tubing Visual */}
              <div className="bg-gradient-to-b from-[#FAFDFE] to-[#EAF3FD] px-4 pt-5 pb-2 sm:px-7 sm:pt-6">
                <ProductImage
                  src={visual.src}
                  alt={visual.alt}
                  className="aspect-[4/3] w-full rounded-2xl shadow-card-subtle ring-1 ring-novaflow-border/80"
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                />
              </div>

              {/* Integrated Animated FlowPipe */}
              <div className="border-t border-novaflow-border/70 bg-white pt-1">
                <FlowPipe
                  variant="heroCard"
                  contained
                  showSeam={false}
                  scrollMode="ambient"
                  label="OEM SUPPLY FLOW"
                />
              </div>
            </div>
          </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
