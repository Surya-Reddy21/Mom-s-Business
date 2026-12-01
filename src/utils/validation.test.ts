import { describe, expect, it } from 'vitest'
import { isValidPhone, validateEnquiry, validateSuggestion } from './validation'

const valid = { productType: 'Silk saree', preferredColour: 'Emerald', preferredDesign: 'Wide gold border', approximateBudget: '2000-5000' }

describe('validateSuggestion', () => {
  it('accepts a complete suggestion', () => {
    expect(validateSuggestion(valid)).toEqual({})
  })

  it('requires every mandatory field', () => {
    const errors = validateSuggestion({ productType: '', preferredColour: ' ', preferredDesign: '', approximateBudget: '' })
    expect(Object.keys(errors).sort()).toEqual(['approximateBudget', 'preferredColour', 'preferredDesign', 'productType'])
  })

  it('limits length of the design and message', () => {
    expect(validateSuggestion({ ...valid, preferredDesign: 'x'.repeat(121) }).preferredDesign).toBeDefined()
    expect(validateSuggestion({ ...valid, message: 'x'.repeat(501) }).message).toBeDefined()
    expect(validateSuggestion({ ...valid, message: '' }).message).toBeUndefined()
  })
})

describe('validateEnquiry', () => {
  it('accepts a valid enquiry', () => {
    expect(validateEnquiry({ name: 'Asha', phone: '98765 43210', message: 'Is this available?' })).toEqual({})
  })

  it('rejects bad phone numbers', () => {
    expect(isValidPhone('12345')).toBe(false)
    expect(isValidPhone('+91 98765-43210')).toBe(true)
    expect(isValidPhone('5876543210')).toBe(false)
    expect(validateEnquiry({ name: 'A', phone: '123', message: 'Hello there' }).phone).toBeDefined()
  })

  it('requires name and message', () => {
    const errors = validateEnquiry({ name: '', phone: '9876543210', message: '' })
    expect(errors.name).toBeDefined()
    expect(errors.message).toBeDefined()
  })
})
