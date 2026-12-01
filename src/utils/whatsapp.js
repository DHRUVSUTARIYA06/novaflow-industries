import { BRAND_INFO } from '../data/navigation'

export const DEFAULT_WHATSAPP_NUMBER = '7622053480'
export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello NovaFlow Industries, I am interested in your RO tubing products. Please share product details and pricing.'

/**
 * Builds the default floating WhatsApp button URL (`https://wa.me/...`).
 */
export function buildDefaultWhatsAppUrl(
  phoneNumber = DEFAULT_WHATSAPP_NUMBER,
  message = DEFAULT_WHATSAPP_MESSAGE,
) {
  const sanitizedPhone = String(phoneNumber || DEFAULT_WHATSAPP_NUMBER).replace(
    /[^\d]/g,
    '',
  )
  return `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(message)}`
}

/**
 * Builds a product-specific WhatsApp enquiry URL (`https://wa.me/...`).
 */
export function buildProductWhatsAppUrl(
  product,
  phoneNumber = BRAND_INFO.whatsappNumber || DEFAULT_WHATSAPP_NUMBER,
) {
  const sanitizedPhone = String(phoneNumber || DEFAULT_WHATSAPP_NUMBER).replace(
    /[^\d]/g,
    '',
  )
  const productLabel = product?.name || 'RO Tubing'
  const details = [
    product?.size ? `Size: ${product.size}` : null,
    product?.colour ? `Colour: ${product.colour}` : null,
  ]
    .filter(Boolean)
    .join(', ')

  const message = details
    ? `Hello ${BRAND_INFO.name}, I would like to enquire about ${productLabel} (${details}). Please share availability and quote details.`
    : `Hello ${BRAND_INFO.name}, I would like to enquire about ${productLabel}.`

  return `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(message)}`
}

/**
 * Builds an encoded WhatsApp enquiry URL containing all contact form fields.
 */
export function buildContactWhatsAppUrl(
  formValues,
  phoneNumber = DEFAULT_WHATSAPP_NUMBER,
) {
  const sanitizedPhone = String(phoneNumber || DEFAULT_WHATSAPP_NUMBER).replace(
    /[^\d]/g,
    '',
  )

  const val = (input, fallback = 'Not specified') => {
    const trimmed = String(input ?? '').trim()
    return trimmed || fallback
  }

  const lines = [
    `Hello ${BRAND_INFO.name},`,
    '',
    'I would like to discuss an RO tubing requirement:',
    `Name: ${val(formValues.fullName)}`,
    `Company: ${val(formValues.companyName)}`,
    `Phone: ${val(formValues.phone)}`,
    `Email: ${val(formValues.email, 'Not provided')}`,
    `Product: ${val(formValues.product)}`,
    `Size: ${val(formValues.size)}`,
    `Colour: ${val(formValues.colour)}`,
    `Enquiry type: ${val(formValues.enquiryType)}`,
    `Quantity: ${val(formValues.quantity)}`,
    `Message: ${val(formValues.message, 'No additional notes')}`,
  ]

  return `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(lines.join('\n'))}`
}
