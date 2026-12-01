import { useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { Badge, Button, Container, SectionHeading } from '../components'
import {
  CONTACT_COLOUR_OPTIONS,
  CONTACT_COPY,
  CONTACT_ENQUIRY_TYPES,
  CONTACT_PRODUCT_OPTIONS,
  CONTACT_SIZE_OPTIONS,
  INITIAL_CONTACT_FORM,
} from '../data/contactData'
import { BRAND_INFO } from '../data/navigation'
import { cn } from '../utils/cn'
import {
  buildContactWhatsAppUrl,
  buildDefaultWhatsAppUrl,
  DEFAULT_WHATSAPP_NUMBER,
} from '../utils/whatsapp'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validateContactForm(values) {
  const nextErrors = {}

  const trimmedName = values.fullName.trim()
  if (!trimmedName) {
    nextErrors.fullName = 'Full Name is required.'
  } else if (trimmedName.length < 2) {
    nextErrors.fullName = 'Please enter at least 2 characters.'
  }

  const trimmedPhone = values.phone.trim()
  const phoneDigits = trimmedPhone.replace(/\D/g, '')
  if (!trimmedPhone) {
    nextErrors.phone = 'Phone Number is required.'
  } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    nextErrors.phone = 'Please enter a valid phone number (7–15 digits).'
  }

  const trimmedEmail = values.email.trim()
  if (trimmedEmail && !EMAIL_PATTERN.test(trimmedEmail)) {
    nextErrors.email = 'Please enter a valid email address.'
  }

  return nextErrors
}

const INPUT_BASE_CLASS =
  'mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-novaflow-text placeholder:text-novaflow-muted/60 shadow-sm transition focus:outline-none focus:ring-2'

export function ContactSection({ values, onValuesChange }) {
  const [internalValues, setInternalValues] = useState(INITIAL_CONTACT_FORM)
  const [errors, setErrors] = useState({})
  const [whatsAppResult, setWhatsAppResult] = useState(null)

  const formValues = values ?? internalValues
  const setFormValues = onValuesChange ?? setInternalValues
  const activeConfirmation =
    whatsAppResult &&
    whatsAppResult.product === formValues.product &&
    whatsAppResult.enquiryType === formValues.enquiryType
      ? whatsAppResult
      : null
  const directWhatsAppUrl = buildDefaultWhatsAppUrl(
    BRAND_INFO.whatsappNumber || DEFAULT_WHATSAPP_NUMBER,
  )

  const handleFieldChange = (field) => (event) => {
    const value = event.target.value
    setFormValues((prev) => ({ ...prev, [field]: value }))

    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev }
        delete updated[field]
        return updated
      })
    }
    if (whatsAppResult) {
      setWhatsAppResult(null)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const validationErrors = validateContactForm(formValues)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setWhatsAppResult(null)

      const firstErrorField = ['fullName', 'phone', 'email'].find(
        (key) => validationErrors[key],
      )
      const idMap = {
        fullName: 'contact-full-name',
        phone: 'contact-phone',
        email: 'contact-email',
      }
      if (firstErrorField) {
        document.getElementById(idMap[firstErrorField])?.focus()
      }
      return
    }

    setErrors({})
    const whatsappUrl = buildContactWhatsAppUrl(
      formValues,
      BRAND_INFO.whatsappNumber || DEFAULT_WHATSAPP_NUMBER,
    )

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setWhatsAppResult({
      url: whatsappUrl,
      name: formValues.fullName.trim(),
      product: formValues.product,
      enquiryType: formValues.enquiryType,
    })
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-novaflow-border bg-white py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow={CONTACT_COPY.eyebrow}
            title={CONTACT_COPY.title}
            description={CONTACT_COPY.subtitle}
          />
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Industrial Contact Info Card */}
          <aside className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-novaflow-navy via-[#0D3E8A] to-novaflow-blue p-6 text-white shadow-card-elevated sm:p-8">
              <div
                className="pointer-events-none absolute inset-0 bg-blueprint-grid-dark bg-grid-48 opacity-55"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <Badge variant="darkGlass" dot>
                  <span className="font-mono text-[11px] uppercase tracking-industrial">
                    Direct WhatsApp Desk
                  </span>
                </Badge>

                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  {BRAND_INFO.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-blue-100/85">
                  Submit the form to prepare your complete product or OEM
                  enquiry and continue directly with our team on WhatsApp.
                </p>

                <div className="mt-6 space-y-4">
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-sm transition hover:border-novaflow-cyan/60 hover:bg-white/15"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-novaflow-cyan/20 text-novaflow-cyan">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-industrial text-novaflow-cyan">
                        WhatsApp Number
                      </p>
                      <p className="mt-0.5 font-mono text-sm font-semibold text-white">
                        {DEFAULT_WHATSAPP_NUMBER}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`tel:${BRAND_INFO.phone}`}
                    className="flex items-start gap-3.5 rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-sm transition hover:border-novaflow-cyan/60 hover:bg-white/15"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-novaflow-cyan/20 text-novaflow-cyan">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-industrial text-novaflow-cyan">
                        Phone
                      </p>
                      <p className="mt-0.5 font-mono text-sm font-semibold text-white">
                        {BRAND_INFO.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    className="flex items-start gap-3.5 rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-sm transition hover:border-novaflow-cyan/60 hover:bg-white/15"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-novaflow-cyan/20 text-novaflow-cyan">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-industrial text-novaflow-cyan">
                        Email
                      </p>
                      <p className="mt-0.5 break-all font-mono text-sm font-semibold text-white">
                        {BRAND_INFO.email}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-sm">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-novaflow-cyan/20 text-novaflow-cyan">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-industrial text-novaflow-cyan">
                        Location
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-white">
                        {BRAND_INFO.location}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Honest Static Frontend Notice */}
                <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-novaflow-cyan/30 bg-novaflow-navy/55 p-3.5 text-xs leading-relaxed text-blue-100/90">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-novaflow-cyan"
                    aria-hidden="true"
                  />
                  <span>{CONTACT_COPY.staticNotice}</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Column: Frontend WhatsApp Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-novaflow-border bg-novaflow-bg/55 p-6 shadow-card-subtle sm:p-8">
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="NovaFlow WhatsApp quotation and enquiry form"
                className="space-y-5"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Full Name (Required) */}
                  <div>
                    <label
                      htmlFor="contact-full-name"
                      className="block text-xs font-semibold uppercase tracking-wide text-novaflow-navy"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-full-name"
                      name="fullName"
                      type="text"
                      required
                      value={formValues.fullName}
                      onChange={handleFieldChange('fullName')}
                      placeholder="Enter your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? 'contact-full-name-error' : undefined
                      }
                      className={cn(
                        INPUT_BASE_CLASS,
                        errors.fullName
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                          : 'border-novaflow-border focus:border-novaflow-blue focus:ring-novaflow-blue/20',
                      )}
                    />
                    {errors.fullName && (
                      <p
                        id="contact-full-name-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Company Name */}
                  <div>
                    <label
                      htmlFor="contact-company-name"
                      className="block text-xs font-semibold uppercase tracking-wide text-novaflow-navy"
                    >
                      Company Name
                    </label>
                    <input
                      id="contact-company-name"
                      name="companyName"
                      type="text"
                      value={formValues.companyName}
                      onChange={handleFieldChange('companyName')}
                      placeholder="Company or business name"
                      className={cn(
                        INPUT_BASE_CLASS,
                        'border-novaflow-border focus:border-novaflow-blue focus:ring-novaflow-blue/20',
                      )}
                    />
                  </div>

                  {/* Phone Number (Required) */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wide text-novaflow-navy"
                    >
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formValues.phone}
                      onChange={handleFieldChange('phone')}
                      placeholder="e.g. 9876543210"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={
                        errors.phone ? 'contact-phone-error' : undefined
                      }
                      className={cn(
                        INPUT_BASE_CLASS,
                        errors.phone
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                          : 'border-novaflow-border focus:border-novaflow-blue focus:ring-novaflow-blue/20',
                      )}
                    />
                    {errors.phone && (
                      <p
                        id="contact-phone-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  {/* Email (Optional, Validated if Provided) */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wide text-novaflow-navy"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formValues.email}
                      onChange={handleFieldChange('email')}
                      placeholder="you@company.com (optional)"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'contact-email-error' : undefined
                      }
                      className={cn(
                        INPUT_BASE_CLASS,
                        errors.email
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                          : 'border-novaflow-border focus:border-novaflow-blue focus:ring-novaflow-blue/20',
                      )}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Product Dropdown */}
                  <div>
                    <label
                      htmlFor="contact-product"
                      className="block text-xs font-semibold uppercase tracking-wide text-novaflow-navy"
                    >
                      Product
                    </label>
                    <select
                      id="contact-product"
                      name="product"
                      value={formValues.product}
                      onChange={handleFieldChange('product')}
                      className={cn(
                        INPUT_BASE_CLASS,
                        'border-novaflow-border focus:border-novaflow-blue focus:ring-novaflow-blue/20',
                      )}
                    >
                      {CONTACT_PRODUCT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Size Dropdown */}
                  <div>
                    <label
                      htmlFor="contact-size"
                      className="block text-xs font-semibold uppercase tracking-wide text-novaflow-navy"
                    >
                      Size
                    </label>
                    <select
                      id="contact-size"
                      name="size"
                      value={formValues.size}
                      onChange={handleFieldChange('size')}
                      className={cn(
                        INPUT_BASE_CLASS,
                        'border-novaflow-border focus:border-novaflow-blue focus:ring-novaflow-blue/20',
                      )}
                    >
                      {CONTACT_SIZE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Colour Dropdown */}
                  <div>
                    <label
                      htmlFor="contact-colour"
                      className="block text-xs font-semibold uppercase tracking-wide text-novaflow-navy"
                    >
                      Colour
                    </label>
                    <select
                      id="contact-colour"
                      name="colour"
                      value={formValues.colour}
                      onChange={handleFieldChange('colour')}
                      className={cn(
                        INPUT_BASE_CLASS,
                        'border-novaflow-border focus:border-novaflow-blue focus:ring-novaflow-blue/20',
                      )}
                    >
                      {CONTACT_COLOUR_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Enquiry Type Dropdown */}
                  <div>
                    <label
                      htmlFor="contact-enquiry-type"
                      className="block text-xs font-semibold uppercase tracking-wide text-novaflow-navy"
                    >
                      Enquiry Type
                    </label>
                    <select
                      id="contact-enquiry-type"
                      name="enquiryType"
                      value={formValues.enquiryType}
                      onChange={handleFieldChange('enquiryType')}
                      className={cn(
                        INPUT_BASE_CLASS,
                        'border-novaflow-border focus:border-novaflow-blue focus:ring-novaflow-blue/20',
                      )}
                    >
                      {CONTACT_ENQUIRY_TYPES.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Quantity */}
                <div>
                  <label
                    htmlFor="contact-quantity"
                    className="block text-xs font-semibold uppercase tracking-wide text-novaflow-navy"
                  >
                    Quantity
                  </label>
                  <input
                    id="contact-quantity"
                    name="quantity"
                    type="text"
                    value={formValues.quantity}
                    onChange={handleFieldChange('quantity')}
                    placeholder="Enter your required quantity or supply preference"
                    className={cn(
                      INPUT_BASE_CLASS,
                      'border-novaflow-border focus:border-novaflow-blue focus:ring-novaflow-blue/20',
                    )}
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wide text-novaflow-navy"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formValues.message}
                    onChange={handleFieldChange('message')}
                    placeholder="Share any additional tubing, colour, or delivery details..."
                    className={cn(
                      INPUT_BASE_CLASS,
                      'resize-y border-novaflow-border focus:border-novaflow-blue focus:ring-novaflow-blue/20',
                    )}
                  />
                </div>

                {/* Submit Button */}
                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-novaflow-muted">
                    Fields marked with <span className="font-semibold text-red-600">*</span> are required.
                  </p>
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    icon={Send}
                    className="w-full sm:w-auto"
                  >
                    {CONTACT_COPY.submitLabel}
                  </Button>
                </div>

                {/* WhatsApp Continuation Feedback Banner */}
                {activeConfirmation && (
                  <div
                    data-testid="whatsapp-confirmation"
                    role="status"
                    className="rounded-2xl border border-novaflow-blue/30 bg-novaflow-cyan-soft/65 p-4 text-sm text-novaflow-navy shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-novaflow-blue"
                        aria-hidden="true"
                      />
                      <div className="flex-1">
                        <p className="font-display font-bold text-novaflow-navy">
                          Continue Your Enquiry on WhatsApp
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-novaflow-text/85">
                          Thank you, {activeConfirmation.name}. Your enquiry for{' '}
                          <span className="font-semibold">{activeConfirmation.product}</span>{' '}
                          has been formatted into a WhatsApp message for{' '}
                          <span className="font-mono font-semibold">
                            {DEFAULT_WHATSAPP_NUMBER}
                          </span>
                          . Nothing is stored on a server—please send the message
                          in the WhatsApp window to continue.
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-3">
                          <a
                            data-testid="whatsapp-redirect-link"
                            href={activeConfirmation.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-novaflow-navy px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-novaflow-blue"
                          >
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Open WhatsApp ({DEFAULT_WHATSAPP_NUMBER})</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            onClick={() => setWhatsAppResult(null)}
                            className="text-xs font-semibold text-novaflow-blue hover:underline cursor-pointer"
                          >
                            Modify Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
