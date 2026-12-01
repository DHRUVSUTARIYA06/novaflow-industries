import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  Droplets,
  PackageCheck,
} from 'lucide-react'
import {
  Button,
  Container,
  FlowPipe,
  ProductImage,
  SectionHeading,
} from '../components'
import { ABOUT_COPY, ABOUT_PILLARS, ABOUT_VISUAL } from '../data/aboutData'
import {
  ensureGsapPlugins,
  MOTION_EASE,
  useReducedMotion,
} from '../utils/animations'
import { cn } from '../utils/cn'
import { scrollToSection } from '../utils/scroll'

const ABOUT_PILLAR_ICONS = {
  Droplets,
  PackageCheck,
  Boxes,
  CheckCircle2,
}

export function AboutSection({
  id = 'about',
  copy = ABOUT_COPY,
  pillars = ABOUT_PILLARS,
  visual = ABOUT_VISUAL,
  className,
}) {
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion || !sectionRef.current) return undefined

    const { gsap } = ensureGsapPlugins()
    const ctx = gsap.context(() => {
      gsap.from('.nf-about-visual', {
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

      gsap.from('.nf-about-pillar', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.nf-about-pillars',
          start: 'top 84%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reduceMotion])

  const handleAnchorScroll = (event, href) => {
    event.preventDefault()
    const headerHeight = document.querySelector('header')?.getBoundingClientRect().height
    const offset = headerHeight ? Math.round(headerHeight) + 8 : 72
    scrollToSection(href, offset)
  }

  return (
    <section
      id={id}
      ref={sectionRef}
      className={cn(
        'scroll-mt-20 border-t border-novaflow-border bg-white py-16 sm:py-20 lg:py-24',
        className,
      )}
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Product/Manufacturing Visual + Integrated FlowPipe */}
          <div className="lg:col-span-6">
            <div className="nf-about-visual group overflow-hidden rounded-4xl border border-novaflow-border bg-novaflow-bg shadow-card-elevated">
              {/* Visual Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-novaflow-border bg-white/85 px-4 py-3 sm:px-6">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-industrial text-novaflow-navy">
                  {visual.headerTitle}
                </span>
                <span className="rounded-full border border-novaflow-cyan/40 bg-novaflow-cyan-soft px-3 py-0.5 font-mono text-[10px] font-semibold text-novaflow-navy">
                  {visual.headerBadge}
                </span>
              </div>

              {/* Studio / Placeholder Image */}
              <div className="bg-gradient-to-b from-[#FAFDFE] to-[#EAF3FD] px-4 pt-5 pb-2 sm:px-6 sm:pt-6">
                <ProductImage
                  src={visual.src}
                  alt={visual.alt}
                  className="aspect-[640/420] w-full rounded-2xl border border-novaflow-border bg-white shadow-card-subtle"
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
                  label="NOVAFLOW SUPPLY LINE"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Company Introduction + 4 Content Pillars */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={copy.eyebrow}
              title={copy.title}
              description={copy.introduction}
            />

            {copy.secondaryNote && (
              <p className="mt-4 rounded-2xl border border-novaflow-border bg-novaflow-bg/75 px-4 py-3 text-xs leading-relaxed text-novaflow-muted">
                {copy.secondaryNote}
              </p>
            )}

            {/* 4 Key Company Pillars */}
            <div className="nf-about-pillars mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {pillars.map((pillar) => {
                const Icon =
                  pillar.icon || ABOUT_PILLAR_ICONS[pillar.iconName] || Droplets
                return (
                  <motion.article
                    key={pillar.id}
                    data-testid={`about-pillar-${pillar.id}`}
                    whileHover={reduceMotion ? undefined : { y: -3 }}
                    transition={{ duration: 0.22, ease: MOTION_EASE }}
                    className="nf-about-pillar rounded-2xl border border-novaflow-border bg-novaflow-bg/55 p-4 shadow-card-subtle transition-colors duration-200 hover:border-novaflow-blue/45 hover:bg-white"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-novaflow-navy text-novaflow-cyan shadow-sm">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-base font-bold text-novaflow-navy">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-novaflow-muted sm:text-sm">
                      {pillar.description}
                    </p>
                  </motion.article>
                )
              })}
            </div>

            {/* Navigation Actions */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                variant="primary"
                size="md"
                href={copy.primaryCta.href}
                onClick={(event) => handleAnchorScroll(event, copy.primaryCta.href)}
                icon={ArrowRight}
                className="w-full sm:w-auto"
              >
                {copy.primaryCta.label}
              </Button>
              <Button
                variant="secondary"
                size="md"
                href={copy.secondaryCta.href}
                onClick={(event) =>
                  handleAnchorScroll(event, copy.secondaryCta.href)
                }
                className="w-full sm:w-auto"
              >
                {copy.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
