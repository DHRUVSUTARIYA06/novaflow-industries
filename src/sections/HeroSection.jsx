import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown, FileText } from 'lucide-react'
import {
  Badge,
  Button,
  Container,
  FlowPipe,
  ProductImage,
} from '../components'
import { HERO_DATA, HERO_MEDIA } from '../data/homeData'
import {
  fadeUpVariant,
  MOTION_EASE,
  staggerContainerVariant,
  useReducedMotion,
} from '../utils/animations'
import { scrollToSection } from '../utils/scroll'

export function HeroSection({ pageRevealed = true }) {
  const reduceMotion = useReducedMotion()

  const handleAnchorScroll = (event, href) => {
    event.preventDefault()
    const headerHeight = document.querySelector('header')?.getBoundingClientRect().height
    const offset = headerHeight ? Math.round(headerHeight) + 8 : 88
    scrollToSection(href, offset)
  }

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-novaflow-border/80 bg-gradient-to-b from-white via-novaflow-bg/85 to-novaflow-bg pt-24 pb-10 scroll-mt-24 sm:pt-28 sm:pb-12 lg:pt-32 lg:pb-14"
    >
      {/* Subtle blueprint texture in soft blue backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-blueprint-grid bg-grid-48 opacity-45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-novaflow-cyan/15 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Staggered Typography & Actions */}
          <motion.div
            variants={staggerContainerVariant}
            initial={reduceMotion ? false : 'hidden'}
            animate={pageRevealed || reduceMotion ? 'visible' : 'hidden'}
            className="lg:col-span-6"
          >
            <motion.div variants={fadeUpVariant} custom={0}>
              <Badge variant="blue" dot>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-industrial">
                  {HERO_DATA.smallLabel}
                </span>
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeUpVariant}
              custom={0.08}
              className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-novaflow-navy sm:text-5xl lg:text-[3.4rem]"
            >
              {HERO_DATA.headlineStart}{' '}
              <span className="block bg-gradient-to-r from-novaflow-blue via-novaflow-blue to-novaflow-cyan bg-clip-text text-transparent sm:inline">
                {HERO_DATA.headlineHighlight}
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUpVariant}
              custom={0.16}
              className="mt-5 max-w-xl text-base leading-relaxed text-novaflow-muted sm:text-lg"
            >
              {HERO_DATA.subtitle}
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              variants={fadeUpVariant}
              custom={0.24}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <Button
                variant="primary"
                size="lg"
                href={HERO_DATA.primaryCta.href}
                onClick={(event) =>
                  handleAnchorScroll(event, HERO_DATA.primaryCta.href)
                }
                icon={ArrowRight}
                className="w-full sm:w-auto"
              >
                {HERO_DATA.primaryCta.label}
              </Button>

              <Button
                variant="secondary"
                size="lg"
                href={HERO_DATA.secondaryCta.href}
                onClick={(event) =>
                  handleAnchorScroll(event, HERO_DATA.secondaryCta.href)
                }
                icon={FileText}
                iconPosition="left"
                className="w-full sm:w-auto"
              >
                {HERO_DATA.secondaryCta.label}
              </Button>
            </motion.div>

            {/* Compact Industrial Specs Strip */}
            <motion.div
              variants={fadeUpVariant}
              custom={0.32}
              className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3"
            >
              {HERO_DATA.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-novaflow-border bg-white/95 px-4 py-3.5 shadow-card-subtle"
                >
                  <p className="font-mono text-base font-bold text-novaflow-navy sm:text-lg">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-novaflow-muted">
                    {item.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column: Large Studio Tubing Visual + Integrated FlowPipe */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
            animate={
              pageRevealed || reduceMotion
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 20, scale: 0.985 }
            }
            transition={{ duration: 0.6, delay: 0.1, ease: MOTION_EASE }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-4xl border border-novaflow-border bg-white shadow-card-elevated">
              {/* Top product frame bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-novaflow-border bg-novaflow-bg/75 px-4 py-3 sm:px-6">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-white ring-2 ring-novaflow-border" />
                  <span className="h-2.5 w-2.5 rounded-full bg-novaflow-blue" />
                  <span className="ml-1 font-mono text-[11px] font-semibold uppercase tracking-industrial text-novaflow-navy">
                    {HERO_MEDIA.tubingRolls.badgeLeft}
                  </span>
                </div>
                <span className="rounded-full border border-novaflow-cyan/40 bg-novaflow-cyan-soft px-3 py-0.5 font-mono text-[10px] font-semibold text-novaflow-navy">
                  {HERO_MEDIA.tubingRolls.badgeRight}
                </span>
              </div>

              {/* Studio Product Image Stage with Subtle Floating Motion */}
              <div className="relative bg-gradient-to-b from-[#FAFDFE] via-[#F2F7FD] to-[#E9F2FC] px-4 pt-5 pb-2 sm:px-7 sm:pt-7">
                <motion.div
                  data-testid="hero-floating-product"
                  animate={
                    reduceMotion
                      ? undefined
                      : { y: [0, -8, 0] }
                  }
                  transition={
                    reduceMotion
                      ? undefined
                      : {
                          duration: 5.2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                  }
                  className="relative z-10 mx-auto max-w-lg"
                >
                  <ProductImage
                    src={HERO_MEDIA.tubingRolls.src}
                    alt={HERO_MEDIA.tubingRolls.alt}
                    priority
                    className="aspect-[4/3] w-full rounded-2xl shadow-card-subtle ring-1 ring-novaflow-border/80"
                    imgClassName="object-center transition-transform duration-700 hover:scale-[1.02]"
                  />
                </motion.div>

                {/* Soft reactive shadow beneath floating coils */}
                <motion.div
                  aria-hidden="true"
                  animate={
                    reduceMotion
                      ? undefined
                      : { scaleX: [1, 0.93, 1], opacity: [0.22, 0.14, 0.22] }
                  }
                  transition={
                    reduceMotion
                      ? undefined
                      : {
                          duration: 5.2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                  }
                  className="mx-auto mt-2 h-3 w-2/3 rounded-full bg-novaflow-navy/25 blur-md"
                />
              </div>

              {/* Integrated Animated FlowPipe Visual */}
              <div className="relative border-t border-novaflow-border/70 bg-white pt-1">
                <FlowPipe
                  variant="heroCard"
                  contained
                  showSeam={false}
                  scrollMode="ambient"
                  label="ACTIVE FLOW CONDUIT"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Subtle Scroll Indicator */}
        <div className="mt-8 flex justify-center sm:mt-10">
          <a
            href="#products"
            onClick={(event) => handleAnchorScroll(event, '#products')}
            aria-label="Scroll down to explore RO tubing products"
            className="group inline-flex flex-col items-center gap-2 rounded-2xl px-4 py-2 text-novaflow-muted transition-colors hover:text-novaflow-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-novaflow-blue"
          >
            <span className="flex h-7 w-4 items-start justify-center rounded-full border border-novaflow-blue/40 bg-white p-1 shadow-sm">
              <motion.span
                aria-hidden="true"
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, 8, 0], opacity: [0.45, 1, 0.45] }
                }
                transition={
                  reduceMotion
                    ? undefined
                    : {
                        duration: 1.8,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }
                }
                className="h-1.5 w-1.5 rounded-full bg-novaflow-blue"
              />
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-industrial">
              <span>Scroll to explore</span>
              <ChevronDown
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </a>
        </div>
      </Container>
    </section>
  )
}
