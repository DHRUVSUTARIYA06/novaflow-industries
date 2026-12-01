import { PRODUCTS } from './products'

export const CONTACT_COPY = {
  eyebrow: 'Contact & Quotation',
  title: "Let's Discuss Your Requirements",
  subtitle:
    'Share your RO tubing size, colour, and enquiry details below to continue directly with our team on WhatsApp.',
  submitLabel: 'Continue Enquiry on WhatsApp',
  staticNotice:
    'Frontend-only WhatsApp enquiry form: submissions are not stored on any server or database.',
}

export const CONTACT_PRODUCT_OPTIONS = [
  ...PRODUCTS.map((item) => item.name),
  'White & Blue RO Tube Assortment',
  'Custom RO Tubing Requirement',
]

export const CONTACT_SIZE_OPTIONS = [
  '1/4 Inch',
  '3/8 Inch',
  '1/4 Inch & 3/8 Inch',
  'Custom / To Discuss',
]

export const CONTACT_COLOUR_OPTIONS = [
  'White',
  'Blue',
  'White & Blue',
  'OEM Custom Colour',
]

export const CONTACT_ENQUIRY_TYPES = [
  'Product Quote',
  'Bulk Orders',
  'OEM Colour Enquiry',
  'Wholesale Enquiries',
  'Custom Requirements',
  'Product Availability',
]

export const INITIAL_CONTACT_FORM = {
  fullName: '',
  companyName: '',
  phone: '',
  email: '',
  product: CONTACT_PRODUCT_OPTIONS[0],
  size: CONTACT_SIZE_OPTIONS[0],
  colour: CONTACT_COLOUR_OPTIONS[0],
  enquiryType: CONTACT_ENQUIRY_TYPES[0],
  quantity: '',
  message: '',
}
