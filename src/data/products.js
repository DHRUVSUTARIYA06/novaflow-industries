import blueTubeQuarterImg from '../assets/products/blue-ro-tube-1-4.svg'
import blueTubeThreeEighthImg from '../assets/products/blue-ro-tube-3-8.svg'
import whiteTubeQuarterImg from '../assets/products/white-ro-tube-1-4.svg'
import whiteTubeThreeEighthImg from '../assets/products/white-ro-tube-3-8.svg'

export const PRODUCT_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'white', label: 'White Tubes' },
  { id: 'blue', label: 'Blue Tubes' },
  { id: '1/4', label: '1/4 Inch' },
  { id: '3/8', label: '3/8 Inch' },
]

export const PRODUCTS_SECTION_COPY = {
  eyebrow: 'RO Tubing Catalog',
  title: 'Engineered for Reliable Flow',
  subtitle: 'Explore our RO tubing solutions for water filtration connections.',
}

/**
 * Centralized RO tubing product data.
 * Placeholder vector images can be swapped directly via the imports above
 * without modifying card or modal components.
 */
export const PRODUCTS = [
  {
    id: 'white-ro-tube-1-4',
    name: 'White RO Tube - 1/4 Inch',
    size: '1/4 Inch',
    sizeKey: '1/4',
    colour: 'White',
    colourKey: 'white',
    swatchHex: '#FFFFFF',
    swatchBorder: '#CBD5E1',
    image: whiteTubeQuarterImg,
    imageAlt: 'Placeholder product visual for White RO Tube - 1/4 Inch',
    shortDescription:
      'Clean white RO tubing sized for standard 1/4 inch water filtration connections and dispenser lines.',
    detailsSummary:
      'Designed for dependable 1/4 inch water purifier routing, quick-connect fittings, and clean interior visibility across residential and under-sink filtration setups.',
    applications: [
      'Standard 1/4 inch RO purifier connections',
      'Faucet, storage tank, and filter stage routing',
      'Clean neutral appearance for internal and external lines',
    ],
  },
  {
    id: 'white-ro-tube-3-8',
    name: 'White RO Tube - 3/8 Inch',
    size: '3/8 Inch',
    sizeKey: '3/8',
    colour: 'White',
    colourKey: 'white',
    swatchHex: '#FFFFFF',
    swatchBorder: '#CBD5E1',
    image: whiteTubeThreeEighthImg,
    imageAlt: 'Placeholder product visual for White RO Tube - 3/8 Inch',
    shortDescription:
      'Smooth white RO tubing sized for 3/8 inch main supply feeds and higher-volume filtration lines.',
    detailsSummary:
      'Built for 3/8 inch filtration connections where larger line diameter helps support steady supply flow across multi-stage purifiers and commercial water systems.',
    applications: [
      '3/8 inch inlet supply and distribution connections',
      'Higher-flow purifier manifolds and chiller feeds',
      'Consistent fit with standard 3/8 inch RO fittings',
    ],
  },
  {
    id: 'blue-ro-tube-1-4',
    name: 'Blue RO Tube - 1/4 Inch',
    size: '1/4 Inch',
    sizeKey: '1/4',
    colour: 'Blue',
    colourKey: 'blue',
    swatchHex: '#1769D2',
    swatchBorder: '#1769D2',
    image: blueTubeQuarterImg,
    imageAlt: 'Placeholder product visual for Blue RO Tube - 1/4 Inch',
    shortDescription:
      'Color-coded blue RO tubing sized for clear 1/4 inch line identification in water filtration systems.',
    detailsSummary:
      'Practical blue 1/4 inch RO tubing made for simple visual circuit separation during purifier assembly, servicing, and filter replacement.',
    applications: [
      'Color-coded 1/4 inch feed or purified water lines',
      'Domestic and under-counter RO assembly harnesses',
      'Fast technician identification during maintenance',
    ],
  },
  {
    id: 'blue-ro-tube-3-8',
    name: 'Blue RO Tube - 3/8 Inch',
    size: '3/8 Inch',
    sizeKey: '3/8',
    colour: 'Blue',
    colourKey: 'blue',
    swatchHex: '#1769D2',
    swatchBorder: '#1769D2',
    image: blueTubeThreeEighthImg,
    imageAlt: 'Placeholder product visual for Blue RO Tube - 3/8 Inch',
    shortDescription:
      'Durable blue RO tubing sized for 3/8 inch commercial filtration feeds and main water connections.',
    detailsSummary:
      'Distinctive blue 3/8 inch RO tubing engineered for clear line routing across commercial water purification stations, beverage equipment, and supply headers.',
    applications: [
      'Commercial 3/8 inch feed and distribution lines',
      'Color-differentiated water filtration connections',
      'Clean integration with 3/8 inch quick-connect ports',
    ],
  },
]
