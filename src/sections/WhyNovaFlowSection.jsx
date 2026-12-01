import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Droplets, Factory, Layers, Link2, Spline } from 'lucide-react'
import { Container, ProductImage, SectionHeading } from '../components'
import {
  WHY_NOVAFLOW_COPY,
  WHY_NOVAFLOW_FEATURES,
  WHY_NOVAFLOW_VISUAL,
} from '../data/whyNovaFlow'
import {
  ensureGsapPlugins,
  MOTION_EASE,
  useReducedMotion,
} from '../utils/animations'
import { cn } from '../utils/cn'

const FEATURE_ICON_MAP = {
  Layers,
  Spline,
  Link2,
  Droplets,
}

export function WhyNovaFlowSection({
  id = 'why-novaflow',
  copy = WHY_NOVAFLOW_COPY,
  features = WHY_NOVAFLOW_FEATURES,
  visual = WHY_NOVAFLOW_VISUAL,
  className,
}) {
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion || !sectionRef.current) return undefined

    const { gsap } = ensureGsapPlugins()
    const ctx = gsap.context(() => {
      gsap.from('.nf-why-visual', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      })

      gsap.from('.nf-why-card', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.nf-why-grid',
          start: 'top 84%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reduceMotion])

  return (
    <section
      id={id}
      ref={sectionRef}
      className={cn(
        'relative scroll-mt-20 overflow-hidden border-t border-novaflow-border bg-novaflow-bg py-16 sm:py-20 lg:py-24',
        className,
      )}
    >
      {/* Subtle light-blue radial accent behind section */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-novaflow-cyan-soft/45 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Heading + Manufacturing Visual Placeholder */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={copy.eyebrow}
              title={copy.title}
              description={copy.subtitle}
            />

            <div className="nf-why-visual group mt-8 overflow-hidden rounded-3xl border border-novaflow-border bg-white p-3.5 shadow-card-subtle transition-shadow duration-300 hover:shadow-card-elevated sm:p-4">
              <div className="mb-3 flex items-center justify-between gap-2 px-1">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-industrial text-novaflow-navy">
                  <Factory className="h-4 w-4 text-novaflow-blue" aria-hidden="true" />
                  <span>{visual.badge}</span>
                </span>
                <span className="h-2 w-2 rounded-full bg-novaflow-blue" aria-hidden="true" />
              </div>

              <div className="overflow-hidden rounded-2xl border border-novaflow-border bg-white">
                <ProductImage
                  src={visual.src}
                  alt={visual.alt}
                  className="aspect-[640/420] w-full"
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                />
              </div>

              {visual.caption && (
                <p className="mt-3 px-1 text-xs leading-relaxed text-novaflow-muted">
                  {visual.caption}
                </p>
              )}
            </div>
          </div>

          {/* Right Column: 4 Premium Feature Cards */}
          <div className="nf-why-grid grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {features.map((feature, index) => {
              const Icon =
                feature.icon || FEATURE_ICON_MAP[feature.iconName] || Layers
              const isLightBlue = feature.surface === 'lightBlue'

              return (
                <motion.article
                  key={feature.id}
                  data-testid={`why-card-${feature.id}`}
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.25, ease: MOTION_EASE }}
                  className={cn(
                    'nf-why-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 shadow-card-subtle transition-all duration-300 hover:border-novaflow-blue/50 hover:shadow-card-elevated sm:p-7',
                    isLightBlue
                      ? 'border-novaflow-blue/20 bg-gradient-to-br from-white via-novaflow-cyan-soft/45 to-novaflow-cyan-soft/85'
                      : 'border-novaflow-border bg-white',
                  )}
                >
                  {/* Subtle top-right blue accent line */}
                  <div
                    className="mb-5 flex items-center justify-between gap-3"
                  >
                    <span
                      className={cn(
                        'inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105',
                        isLightBlue
                          ? 'bg-novaflow-blue text-white shadow-cta-blue'
                          : 'bg-novaflow-navy text-novaflow-cyan shadow-sm',
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <span className="font-mono text-xs font-semibold text-novaflow-blue/75">
                      0{index + 1}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold text-novaflow-navy transition-colors duration-200 group-hover:text-novaflow-blue">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-novaflow-muted">
                      {feature.description}
                    </p>
                  </div>

                  <div
                    className="mt-5 h-1 w-12 rounded-full bg-gradient-to-r from-novaflow-blue to-novaflow-cyan transition-all duration-300 group-hover:w-20"
                    aria-hidden="true"
                  />
                </motion.article>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
