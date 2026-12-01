import { FloatingWhatsAppButton } from './FloatingWhatsAppButton'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

export function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-novaflow-bg text-novaflow-text">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-novaflow-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />

      <FloatingWhatsAppButton />
    </div>
  )
}
