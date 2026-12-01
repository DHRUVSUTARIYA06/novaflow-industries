import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import novaFlowEmblem from '../assets/novaflow-emblem.webp'
import { BRAND_INFO, NAV_LINKS } from '../data/navigation'
import { MOTION_EASE, useReducedMotion } from '../utils/animations'
import { cn } from '../utils/cn'
import { scrollToSection } from '../utils/scroll'
import { Container } from './Container'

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

  // Compact header state on scroll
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
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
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
    return headerHeight ? Math.round(headerHeight) + 8 : 72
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
      transition={{ duration: 0.4, ease: MOTION_EASE }}
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-300',
        scrolled
          ? 'border-b border-novaflow-border bg-white/95 shadow-nav-glass backdrop-blur-md'
          : 'border-b border-novaflow-border/70 bg-white',
        className,
      )}
    >
      <Container>
        <nav
          className={cn(
            'flex items-center justify-between gap-4 transition-[height] duration-300 ease-out',
            scrolled ? 'h-16' : 'h-20',
          )}
          aria-label="Primary Navigation"
        >
          {/* Left Company Logo Emblem + Brand Name */}
          <a
            href={links[0]?.href ?? '#home'}
            onClick={(event) => handleLinkAction(event, links[0]?.href ?? '#home')}
            className="group flex shrink-0 items-center gap-2.5 rounded-xl py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-novaflow-blue"
          >
            <span
              className={cn(
                'inline-flex items-center justify-center overflow-hidden rounded-xl border border-novaflow-border bg-white px-1.5 shadow-sm transition-all duration-300 group-hover:border-novaflow-blue/50 group-hover:shadow-card-subtle',
                scrolled ? 'h-9' : 'h-11',
              )}
            >
              <img
                src={novaFlowEmblem}
                alt="NovaFlow Industries NF company emblem"
                className={cn(
                  'w-auto object-contain transition-transform duration-300 group-hover:scale-105',
                  scrolled ? 'h-6' : 'h-7',
                )}
              />
            </span>

            <span className="flex flex-col">
              <span
                className={cn(
                  'font-display font-extrabold leading-none tracking-tight text-novaflow-navy transition-all duration-300',
                  scrolled ? 'text-lg' : 'text-xl',
                )}
              >
                {brandName}
              </span>
              {brandSubtext && (
                <span className="mt-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-industrial text-novaflow-blue">
                  {brandSubtext}
                </span>
              )}
            </span>
          </a>

          {/* Center / Right Navigation + Get a Quote CTA (Desktop & Tablet) */}
          <div className="hidden items-center gap-3 md:flex lg:gap-7">
            <ul className="flex items-center gap-0.5 lg:gap-1.5">
              {links.map((item) => {
                const isActive = activeHref === item.href
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(event) => handleLinkAction(event, item.href)}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'relative inline-flex items-center rounded-xl px-2.5 py-2 text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-novaflow-blue lg:px-3.5',
                        isActive
                          ? 'text-novaflow-navy'
                          : 'text-novaflow-text/75 hover:bg-novaflow-bg hover:text-novaflow-blue',
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="nf-nav-active-bar"
                          transition={{ duration: 0.25, ease: MOTION_EASE }}
                          className="absolute right-2.5 bottom-1 left-2.5 h-0.5 rounded-full bg-novaflow-blue lg:right-3.5 lg:left-3.5"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>

            <a
              href={ctaHref}
              onClick={handleQuoteAction}
              className={cn(
                'group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-novaflow-blue font-semibold text-white shadow-cta-blue transition-all duration-200 hover:bg-novaflow-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-novaflow-blue focus-visible:ring-offset-2',
                scrolled ? 'px-3.5 py-2 text-xs sm:text-sm lg:px-4' : 'px-3.5 py-2.5 text-sm lg:px-5',
              )}
            >
              <span>{ctaLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Mobile Hamburger Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="novaflow-mobile-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={cn(
              'inline-flex items-center justify-center rounded-xl border border-novaflow-border bg-white text-novaflow-navy shadow-sm transition-colors duration-200 hover:border-novaflow-blue/50 hover:bg-novaflow-bg focus:outline-none focus-visible:ring-2 focus-visible:ring-novaflow-blue md:hidden cursor-pointer',
              scrolled ? 'h-9 w-9' : 'h-10 w-10',
            )}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </nav>
      </Container>

      {/* Mobile Dropdown Drawer & Outside-Tap Backdrop */}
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
              className={cn(
                'fixed inset-x-0 bottom-0 z-30 bg-novaflow-navy/20 backdrop-blur-[1px] md:hidden',
                scrolled ? 'top-16' : 'top-20',
              )}
            />
            <motion.div
              id="novaflow-mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: MOTION_EASE }}
              className="absolute inset-x-0 top-full z-40 border-b border-novaflow-border bg-white shadow-card-elevated md:hidden"
            >
              <Container className="py-4">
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
                            'flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors',
                            isActive
                              ? 'bg-novaflow-bg text-novaflow-navy'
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
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-novaflow-blue px-5 py-3 text-sm font-semibold text-white shadow-cta-blue transition-colors hover:bg-novaflow-navy"
                  >
                    <span>{ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </Container>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
