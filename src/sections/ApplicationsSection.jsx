import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Building2, Droplets, Home, Workflow } from 'lucide-react'
import { Container, ProductImage, SectionHeading } from '../components'
import { APPLICATIONS, APPLICATIONS_COPY } from '../data/applications'
import {
  ensureGsapPlugins,
  MOTION_EASE,
  useReducedMotion,
} from '../utils/animations'
import { cn } from '../utils/cn'

const APPLICATION_ICONS = {
  Home,
  Building2,
  Workflow,
  Droplets,
}

export function ApplicationsSection({
  id = 'applications',
  copy = APPLICATIONS_COPY,
  items = APPLICATIONS,
  className,
}) {
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion || !sectionRef.current) return undefined

    const { gsap } = ensureGsapPlugins()
    const ctx = gsap.context(() => {
      gsap.from('.nf-app-card', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.nf-app-grid',
          start: 'top 82%',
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
        'scroll-mt-20 bg-novaflow-bg py-16 sm:py-20 lg:py-24',
        className,
      )}
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={copy.eyebrow}
            title={copy.title}
            description={copy.subtitle}
          />
          <p className="font-mono text-xs font-semibold uppercase tracking-industrial text-novaflow-blue lg:pb-2">
            RO FILTRATION ROUTING
          </p>
        </div>

        <div className="nf-app-grid mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon || APPLICATION_ICONS[item.iconName] || Droplets

            return (
              <motion.article
                key={item.id}
                data-testid={`application-card-${item.id}`}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.25, ease: MOTION_EASE }}
                className="nf-app-card group flex h-full flex-col justify-between rounded-3xl border border-novaflow-border bg-white p-4 shadow-card-subtle transition-all duration-300 hover:border-novaflow-blue/45 hover:shadow-card-elevated"
              >
                <div>
                  {/* Application Image Stage */}
                  <div className="relative overflow-hidden rounded-2xl border border-novaflow-border bg-novaflow-bg">
                    <ProductImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="aspect-[3/2] w-full"
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100"
                    />
                  </div>

                  {/* Icon + Category Row */}
                  <div className="mt-4 flex items-center justify-between gap-2 px-1">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-novaflow-navy text-novaflow-cyan shadow-sm transition-colors duration-300 group-hover:bg-novaflow-blue group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    {item.tag && (
                      <span className="rounded-full border border-novaflow-border bg-novaflow-bg px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-novaflow-muted">
                        {item.tag}
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <div className="mt-4 px-1">
                    <h3 className="font-display text-lg font-bold leading-snug text-novaflow-navy transition-colors duration-200 group-hover:text-novaflow-blue">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-novaflow-muted">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Subtle Bottom Accent Bar */}
                <div className="mt-5 px-1 pt-2">
                  <div
                    className="h-1 w-10 rounded-full bg-gradient-to-r from-novaflow-blue to-novaflow-cyan transition-all duration-300 group-hover:w-16"
                    aria-hidden="true"
                  />
                </div>
              </motion.article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
