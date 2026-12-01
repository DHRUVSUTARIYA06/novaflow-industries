import aboutNovaFlowVisualImg from '../assets/about-novaflow-visual.svg'

/**
 * Editable configuration for the "About NovaFlow Industries" section.
 * Update company introduction, pillars, and visual image here without
 * changing section layout markup.
 */
export const ABOUT_COPY = {
  eyebrow: 'About NovaFlow Industries',
  title: 'Connecting Quality with Reliability',
  introduction:
    'NovaFlow Industries is dedicated to supplying practical, dependable RO water purifier tubing for clean filtration connections. We focus on clear communication, consistent product presentation, and straightforward support for water purification businesses.',
  secondaryNote:
    'Editable company profile copy — customize this overview with your background, regional presence, and supply preferences anytime.',
  primaryCta: {
    label: 'View RO Tubing Products',
    href: '#products',
  },
  secondaryCta: {
    label: 'Enquire Now',
    href: '#contact',
  },
}

export const ABOUT_VISUAL = {
  src: aboutNovaFlowVisualImg,
  alt: 'Placeholder visual illustrating NovaFlow Industries white and blue RO tubing products',
  headerTitle: 'NovaFlow Industries Overview',
  headerBadge: 'RO Tubing Focus',
}

export const ABOUT_PILLARS = [
  {
    id: 'ro-tubing-products',
    title: 'RO Tubing Products',
    description:
      'Focused lineup of white and blue RO tubing in 1/4 inch and 3/8 inch sizes for water filtration connections.',
    iconName: 'Droplets',
  },
  {
    id: 'product-availability',
    title: 'Product Availability',
    description:
      'Standard colours and sizes organized clearly so customers can check current stock availability with ease.',
    iconName: 'PackageCheck',
  },
  {
    id: 'oem-bulk-enquiry',
    title: 'OEM & Bulk Enquiries',
    description:
      'Dedicated handling for bulk orders, wholesale enquiries, and OEM colour or project-specific requests.',
    iconName: 'Boxes',
  },
  {
    id: 'product-quality-focus',
    title: 'Product Quality Focus',
    description:
      'Consistent attention to smooth tube finish, flexible routing, and clean form for everyday filtration setups.',
    iconName: 'CheckCircle2',
  },
]
