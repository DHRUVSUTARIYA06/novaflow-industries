import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import novaFlowEmblem from '../assets/novaflow-emblem.webp'
import { BRAND_INFO, NAV_LINKS } from '../data/navigation'
import { MOTION_EASE, useReducedMotion } from '../utils/animations'
import { cn } from '../utils/cn'
import { scrollToSection } from '../utils/scroll'

const PRODUCT_QUICK_LINKS = [
  {
    title: 'RO Tubing Catalog',
    subtitle: '1/4 Inch & 3/8 Inch White & Blue Tubes',
    href: '#products',
  },
  {
    title: 'OEM & Bulk Supply',
    subtitle: 'Wholesale & custom colour enquiries',
    href: '#oem-bulk',
  },
]

export function Navbar({
  links = NAV_LINKS,
  brandName = BRAND_INFO.shortName,
  brandSubtext = 'Industries',
  ctaLabel = 'Get a Quote',
  ctaHref = '#contact',
  onNavigate,
  onCtaClick,
  className,
}) {
  const headerRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState(links[0]?.href ?? '#home')
  const reduceMotion = useReducedMotion()

  // Transition floating glass shadow subtly on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Highlight active section while scrolling
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return undefined
    }

    const sectionIds = links
      .map((item) => item.href)
      .filter((href) => href.startsWith('#'))
      .map((href) => href.slice(1))

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!elements.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visibleEntry?.target?.id) {
          setActiveHref(`#${visibleEntry.target.id}`)
        }
      },
      {
        rootMargin: '-32% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [links])

  // Close mobile drawer on Escape key or desktop resize
  useEffect(() => {
    if (!mobileMenuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
      }
    }

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [mobileMenuOpen])

  const getHeaderOffset = () => {
    const headerHeight = headerRef.current?.getBoundingClientRect().height
    return headerHeight ? Math.round(headerHeight) + 8 : 88
  }

  const handleLinkAction = (event, href) => {
    if (href.startsWith('#')) {
      event.preventDefault()
      scrollToSection(href, getHeaderOffset())
      setActiveHref(href)
    }
    setMobileMenuOpen(false)
    onNavigate?.(href)
  }

  const handleQuoteAction = (event) => {
    if (onCtaClick) {
      event.preventDefault()
      setMobileMenuOpen(false)
      onCtaClick(ctaHref)
      return
    }
    handleLinkAction(event, ctaHref)
  }

  return (
    <motion.header
      ref={headerRef}
      initial={reduceMotion ? false : { opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: MOTION_EASE }}
      className={cn(
        'pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4',
        className,
      )}
    >
      {/* Floating Rounded Translucent Glass Pill Container */}
      <nav
        aria-label="Primary Navigation"
        className={cn(
          'pointer-events-auto relative z-40 mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 rounded-full border-2 pl-3.5 pr-2 backdrop-blur-xl transition-all duration-500 sm:h-[66px] sm:pl-5 sm:pr-2.5',
          scrolled
            ? 'border-novaflow-blue/35 bg-white/95 shadow-nav-glass'
            : 'border-novaflow-blue/25 bg-white/80 shadow-sm',
        )}
      >
        {/* Left Circular Brand Emblem + Wordmark */}
        <a
          href={links[0]?.href ?? '#home'}
          onClick={(event) => handleLinkAction(event, links[0]?.href ?? '#home')}
          className="group flex shrink-0 items-center gap-2.5 rounded-full py-1 pr-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-novaflow-blue"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-novaflow-border bg-white p-1.5 shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:border-novaflow-blue/50 sm:h-10 sm:w-10">
            <img
              src={novaFlowEmblem}
              alt="NovaFlow Industries NF company emblem"
              className="h-full w-full object-contain"
            />
          </span>

          <span className="flex flex-col">
            <span className="font-display text-base font-extrabold leading-none tracking-tight text-novaflow-navy sm:text-lg">
              {brandName}
            </span>
            {brandSubtext && (
              <span className="mt-0.5 font-mono text-[8.5px] font-semibold uppercase tracking-industrial text-novaflow-blue sm:text-[9px]">
                {brandSubtext}
              </span>
            )}
          </span>
        </a>

        {/* Centered Pill Navigation Links (Desktop & Tablet) */}
        <ul className="hidden items-center gap-0.5 md:flex lg:gap-1">
          {links.map((item) => {
            const isActive = activeHref === item.href
            const hasSubmenu = item.href === '#products'

            return (
              <li
                key={item.href}
                className={cn('relative', hasSubmenu && 'group/products')}
              >
                <a
                  href={item.href}
                  onClick={(event) => handleLinkAction(event, item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'relative inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-novaflow-blue lg:px-4 lg:py-2 lg:text-sm',
                    isActive
                      ? 'font-semibold text-novaflow-navy'
                      : 'text-novaflow-text/75 hover:bg-novaflow-bg/90 hover:text-novaflow-blue',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nf-nav-active-pill"
                      transition={{ duration: 0.26, ease: MOTION_EASE }}
                      className="absolute inset-0 rounded-full bg-novaflow-cyan-soft/85 ring-1 ring-novaflow-blue/15"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                  {hasSubmenu && (
                    <ChevronDown
                      className="relative z-10 hidden h-3.5 w-3.5 opacity-45 transition-transform duration-200 group-hover/products:rotate-180 lg:inline-block"
                      aria-hidden="true"
                    />
                  )}
                </a>

                {/* Desktop Frosted Preview Submenu for Products */}
                {hasSubmenu && (
                  <div className="pointer-events-none invisible absolute top-full left-1/2 hidden w-64 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover/products:pointer-events-auto group-hover/products:visible group-hover/products:opacity-100 group-focus-within/products:pointer-events-auto group-focus-within/products:visible group-focus-within/products:opacity-100 lg:block">
                    <div className="rounded-2xl border border-novaflow-border bg-white/95 p-2 shadow-card-elevated backdrop-blur-xl">
                      {PRODUCT_QUICK_LINKS.map((sub) => (
                        <a
                          key={sub.href}
                          href={sub.href}
                          onClick={(event) => handleLinkAction(event, sub.href)}
                          className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-novaflow-bg"
                        >
                          <p className="font-display text-xs font-bold text-novaflow-navy">
                            {sub.title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-novaflow-muted">
                            {sub.subtitle}
                          </p>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            )
          })}
        </ul>

        {/* Right Primary Pill CTA with Circular Icon Badge */}
        <div className="flex items-center gap-2">
          <a
            href={ctaHref}
            onClick={handleQuoteAction}
            className="group hidden shrink-0 items-center gap-2 rounded-full bg-novaflow-blue pl-3.5 pr-1.5 py-1.5 text-xs font-semibold text-white shadow-cta-blue transition-all duration-200 hover:scale-[1.03] hover:bg-novaflow-blue-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-novaflow-blue focus-visible:ring-offset-2 md:inline-flex lg:gap-2.5 lg:pl-5 lg:pr-2 lg:py-2 lg:text-sm"
          >
            <span>{ctaLabel}</span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/20 transition-transform duration-200 group-hover:rotate-12 lg:h-7 lg:w-7">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>

          {/* Mobile Circular Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="novaflow-mobile-menu"
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-novaflow-border bg-white/90 text-novaflow-navy shadow-sm transition-colors duration-200 hover:border-novaflow-blue/50 hover:bg-novaflow-bg focus:outline-none focus-visible:ring-2 focus-visible:ring-novaflow-blue md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Floating Glass Menu Card */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileMenuOpen(false)}
              className="pointer-events-auto fixed inset-0 z-30 bg-novaflow-navy/20 backdrop-blur-[1px] md:hidden"
            />
            <motion.div
              id="novaflow-mobile-menu"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: MOTION_EASE }}
              className="pointer-events-auto relative z-40 mx-auto mt-2.5 max-w-6xl rounded-3xl border-2 border-novaflow-blue/25 bg-white/95 p-4 shadow-card-elevated backdrop-blur-xl md:hidden"
            >
              <ul className="space-y-1">
                {links.map((item) => {
                  const isActive = activeHref === item.href
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={(event) => handleLinkAction(event, item.href)}
                        aria-current={isActive ? 'page' : undefined}
                        className={cn(
                          'flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition-colors',
                          isActive
                            ? 'bg-novaflow-cyan-soft/80 text-novaflow-navy'
                            : 'text-novaflow-text/85 hover:bg-novaflow-bg hover:text-novaflow-blue',
                        )}
                      >
                        <span>{item.label}</span>
                        <span
                          className={cn(
                            'h-1.5 w-1.5 rounded-full transition-opacity',
                            isActive
                              ? 'bg-novaflow-blue opacity-100'
                              : 'bg-novaflow-cyan opacity-0',
                          )}
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-4 border-t border-novaflow-border pt-4">
                <a
                  href={ctaHref}
                  onClick={handleQuoteAction}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-novaflow-blue px-5 py-3 text-sm font-semibold text-white shadow-cta-blue transition-colors hover:bg-novaflow-blue-hover"
                >
                  <span>{ctaLabel}</span>
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
