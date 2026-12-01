import type { EnquiryInput, SuggestionInput } from '@/types'

export type FieldErrors<T> = Partial<Record<keyof T, string>>

export const SUGGESTION_PRODUCT_TYPES = [
  'Traditional saree',
  'Fancy saree',
  'Cotton saree',
  'Silk saree',
  'Dress material',
  'Kurti',
  'Blouse',
  'Jewellery',
  'Bangles and accessories',
  'Something else',
] as const

export const SUGGESTION_BUDGETS = [
  { value: 'under-500', label: 'Under \u20B9500' },
  { value: '500-1000', label: '\u20B9500 \u2013 \u20B91,000' },
  { value: '1000-2000', label: '\u20B91,000 \u2013 \u20B92,000' },
  { value: '2000-5000', label: '\u20B92,000 \u2013 \u20B95,000' },
  { value: 'above-5000', label: '\u20B95,000 and above' },
] as const

const PHONE_PATTERN = /^(?:\+?91)?[6-9]\d{9}$/

export function isValidPhone(value: string): boolean {
  return PHONE_PATTERN.test(value.replace(/[\s-]+/g, ''))
}

/** Frontend validation only improves the experience; the backend must validate again. */
export function validateSuggestion(input: SuggestionInput): FieldErrors<SuggestionInput> {
  const errors: FieldErrors<SuggestionInput> = {}
  if (!input.productType) errors.productType = 'Please choose a product type.'
  const colour = input.preferredColour.trim()
  if (!colour) errors.preferredColour = 'Please tell us a preferred colour.'
  else if (colour.length > 40) errors.preferredColour = 'Please keep the colour under 40 characters.'
  const design = input.preferredDesign.trim()
  if (!design) errors.preferredDesign = 'Please describe the design you would like.'
  else if (design.length < 3) errors.preferredDesign = 'Please add a little more detail about the design.'
  else if (design.length > 120) errors.preferredDesign = 'Please keep the design under 120 characters.'
  if (!input.approximateBudget) errors.approximateBudget = 'Please choose an approximate budget.'
  if ((input.message ?? '').length > 500) errors.message = 'Please keep your message under 500 characters.'
  return errors
}

export function validateEnquiry(input: EnquiryInput): FieldErrors<EnquiryInput> {
  const errors: FieldErrors<EnquiryInput> = {}
  const name = input.name.trim()
  if (!name) errors.name = 'Please enter your name.'
  else if (name.length > 80) errors.name = 'Please keep your name under 80 characters.'
  if (!input.phone.trim()) errors.phone = 'Please enter a phone number so we can reach you.'
  else if (!isValidPhone(input.phone)) errors.phone = 'Please enter a valid 10-digit mobile number.'
  const message = input.message.trim()
  if (!message) errors.message = 'Please write your enquiry.'
  else if (message.length < 5) errors.message = 'Please add a little more detail.'
  else if (message.length > 500) errors.message = 'Please keep your message under 500 characters.'
  return errors
}
