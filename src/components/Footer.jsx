import { Mail, Phone, ShieldCheck } from 'lucide-react'
import novaFlowCompanyLogo from '../assets/novaflow-company-logo.webp'
import {
  BRAND_INFO,
  FOOTER_NAV_LINKS,
  FOOTER_PRODUCT_LINKS,
} from '../data/navigation'
import { scrollToSection } from '../utils/scroll'
import { buildDefaultWhatsAppUrl } from '../utils/whatsapp'
import { InstagramIcon, WhatsAppIcon } from './BrandIcons'
import { Container } from './Container'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const whatsappUrl = buildDefaultWhatsAppUrl(BRAND_INFO.whatsappNumber)

  const handleSmoothNav = (event, href) => {
    if (!href?.startsWith('#')) return
    event.preventDefault()
    const headerHeight = document.querySelector('header')?.getBoundingClientRect().height
    const offset = headerHeight ? Math.round(headerHeight) + 8 : 72
    scrollToSection(href, offset)
  }

  return (
    <footer className="relative overflow-hidden bg-novaflow-navy text-white">
      {/* Subtle dark blueprint grid & soft cyan glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-blueprint-grid-dark bg-grid-48 opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-novaflow-cyan/15 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative z-10 pt-14 pb-6 sm:pt-16 sm:pb-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Official NovaFlow Logo + Company Description */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(event) => handleSmoothNav(event, '#home')}
              className="group inline-block rounded-2xl bg-white px-4 py-3 shadow-card-subtle ring-1 ring-white/25 transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-novaflow-cyan"
            >
              <img
                src={novaFlowCompanyLogo}
                alt="NovaFlow Industries — Manufacturing of RO Pipe"
                className="h-20 w-auto object-contain sm:h-24"
              />
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-blue-100/85">
              {BRAND_INFO.description}
            </p>

            {/* Quick Social Icon Badges */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                data-testid="footer-whatsapp-badge"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-novaflow-cyan transition hover:border-novaflow-cyan hover:bg-novaflow-blue hover:text-white"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow ${BRAND_INFO.instagramHandle} on Instagram`}
                data-testid="footer-instagram-badge"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-novaflow-cyan transition hover:border-novaflow-cyan hover:bg-novaflow-blue hover:text-white"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-industrial text-novaflow-cyan">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(event) => handleSmoothNav(event, link.href)}
                    className="inline-block text-sm text-blue-100/85 transition-colors hover:text-novaflow-cyan"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Product Links */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-industrial text-novaflow-cyan">
              RO Tubing Products
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_PRODUCT_LINKS.map((product) => (
                <li key={product.label}>
                  <a
                    href={product.href}
                    onClick={(event) => handleSmoothNav(event, product.href)}
                    className="inline-block text-sm text-blue-100/85 transition-colors hover:text-novaflow-cyan"
                  >
                    {product.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact & Social Links */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-industrial text-novaflow-cyan">
              Connect With Us
            </h3>

            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${BRAND_INFO.phone}`}
                  data-testid="footer-phone-link"
                  className="group flex items-center gap-3 text-blue-100/90 transition-colors hover:text-white"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-novaflow-cyan transition-colors group-hover:bg-novaflow-blue group-hover:text-white">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono">{BRAND_INFO.phone}</span>
                </a>
              </li>

              <li>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  data-testid="footer-email-link"
                  className="group flex items-center gap-3 text-blue-100/90 transition-colors hover:text-white"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-novaflow-cyan transition-colors group-hover:bg-novaflow-blue group-hover:text-white">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="break-all">{BRAND_INFO.email}</span>
                </a>
              </li>

              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="footer-whatsapp-link"
                  className="group flex items-center gap-3 text-blue-100/90 transition-colors hover:text-white"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-novaflow-cyan transition-colors group-hover:bg-novaflow-blue group-hover:text-white">
                    <WhatsAppIcon className="h-4 w-4" />
                  </span>
                  <span>WhatsApp ({BRAND_INFO.whatsappNumber})</span>
                </a>
              </li>

              <li>
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="footer-instagram-link"
                  className="group flex items-center gap-3 text-blue-100/90 transition-colors hover:text-white"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-novaflow-cyan transition-colors group-hover:bg-novaflow-blue group-hover:text-white">
                    <InstagramIcon className="h-4 w-4" />
                  </span>
                  <span>@{BRAND_INFO.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Demo Notice */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-7 text-xs text-blue-100/75 sm:flex-row sm:items-center">
          <p>
            © {CURRENT_YEAR} {BRAND_INFO.name}. All rights reserved.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] text-novaflow-cyan">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{BRAND_INFO.demoNotice}</span>
          </div>
        </div>
      </Container>

      {/* Architectural Full-Width NOVA FLOW Display Wordmark */}
      <div
        aria-hidden="true"
        data-testid="footer-brand-watermark"
        className="pointer-events-none relative mt-6 w-full select-none overflow-hidden px-3 pb-7 sm:mt-10 sm:pb-9"
      >
        <div className="absolute bottom-0 left-1/2 h-24 w-4/5 -translate-x-1/2 rounded-full bg-gradient-to-r from-novaflow-blue/20 via-novaflow-cyan/25 to-novaflow-blue/20 opacity-65 blur-3xl" />
        <p className="relative mr-[-0.14em] whitespace-nowrap bg-gradient-to-t from-novaflow-cyan/55 via-blue-200/20 to-transparent bg-clip-text text-center font-display text-[11.2vw] font-black uppercase leading-none tracking-[0.14em] text-transparent">
          NOVA FLOW
        </p>
      </div>
    </footer>
  )
}
