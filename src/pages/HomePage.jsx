import { useState } from 'react'
import { FlowPipe } from '../components'
import { INITIAL_CONTACT_FORM } from '../data/contactData'
import {
  AboutSection,
  ApplicationsSection,
  ContactSection,
  HeroSection,
  OemBulkSection,
  ProductsSection,
  WhyNovaFlowSection,
} from '../sections'

export function HomePage({ pageRevealed = true }) {
  const [contactValues, setContactValues] = useState(INITIAL_CONTACT_FORM)

  const handleProductQuotePrefill = (product) => {
    if (!product) return
    setContactValues((prev) => ({
      ...prev,
      product: product.name,
      size: product.size,
      colour: product.colour,
      enquiryType: 'Product Quote',
    }))
  }

  const handleBulkPricingPrefill = () => {
    setContactValues((prev) => ({
      ...prev,
      product: 'White & Blue RO Tube Assortment',
      size: '1/4 Inch & 3/8 Inch',
      colour: 'White & Blue',
      enquiryType: 'Bulk Orders',
    }))
  }

  return (
    <>
      <HeroSection pageRevealed={pageRevealed} />

      <FlowPipe
        variant="heroToProducts"
        label="FLOW PATH 01 • PERMEATE FEED"
        topBg="bg-novaflow-bg"
        bottomBg="bg-white"
      />

      <ProductsSection onRequestQuote={handleProductQuotePrefill} />

      <FlowPipe
        variant="productsToApps"
        label="FLOW PATH 02 • FILTRATION NETWORK"
        topBg="bg-white"
        bottomBg="bg-novaflow-bg"
      />

      <ApplicationsSection />

      <AboutSection />

      <WhyNovaFlowSection />

      <FlowPipe
        variant="aboutToContact"
        label="FLOW PATH 03 • OEM PRODUCTION LINE"
        topBg="bg-novaflow-bg"
        bottomBg="bg-novaflow-bg"
      />

      <OemBulkSection onRequestBulkPricing={handleBulkPricingPrefill} />

      <ContactSection
        values={contactValues}
        onValuesChange={setContactValues}
      />
    </>
  )
}
