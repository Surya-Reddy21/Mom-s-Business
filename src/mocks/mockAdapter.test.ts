import { describe, expect, it } from 'vitest'
import { ApiError } from '@/api/errors'
import { createMockAdapter } from './mockAdapter'

const adapter = () => createMockAdapter({ latencyMs: 0 })

describe('mock adapter', () => {
  it('only returns published products', async () => {
    const { items } = await adapter().listProducts()
    expect(items.length).toBeGreaterThan(0)
    expect(items.every((product) => product.status === 'published')).toBe(true)
    expect(items.find((product) => product.productCode === 'STS-DR-001')).toBeUndefined()
  })

  it('hides unpublished products from the detail endpoint', async () => {
    await expect(adapter().getProduct('p-032')).rejects.toMatchObject({ kind: 'http', status: 404 })
    await expect(adapter().getProduct('p-001')).resolves.toMatchObject({ productCode: 'STS-TR-001' })
  })

  it('supports category, new-arrival, id and limit queries', async () => {
    const api = adapter()
    expect((await api.listProducts({ category: 'kurtis' })).items.every((product) => product.category === 'kurtis')).toBe(true)
    expect((await api.listProducts({ newArrival: true })).items.every((product) => product.isNewArrival)).toBe(true)
    expect((await api.listProducts({ ids: ['p-003', 'p-001'] })).items.map((product) => product.id)).toEqual(['p-003', 'p-001'])
    const limited = await api.listProducts({ limit: 3 })
    expect(limited.items).toHaveLength(3)
    expect(limited.total).toBeGreaterThan(3)
  })

  it('never claims votes are persisted', async () => {
    const api = adapter()
    const before = (await api.getPoll('poll-favourite-saree')).options.find((option) => option.id === 'opt-maroon-silk')!.votes!
    const result = await api.votePoll('poll-favourite-saree', 'opt-maroon-silk')
    expect(result.persisted).toBe(false)
    expect(result.message).toMatch(/not saved|session only/i)
    expect(result.poll.options.find((option) => option.id === 'opt-maroon-silk')!.votes).toBe(before + 1)
  })

  it('keeps vote tallies isolated between adapter instances', async () => {
    const first = adapter()
    await first.votePoll('poll-favourite-saree', 'opt-teal-cotton')
    const fresh = await adapter().getPoll('poll-favourite-saree')
    expect(fresh.options.find((option) => option.id === 'opt-teal-cotton')!.votes).toBe(29)
  })

  it('rejects votes on closed polls and unknown options', async () => {
    const api = adapter()
    await expect(api.votePoll('poll-blouse-colour', 'opt-gold')).rejects.toMatchObject({ status: 409 })
    await expect(api.votePoll('poll-favourite-saree', 'nope')).rejects.toBeInstanceOf(ApiError)
    await expect(api.votePoll('missing', 'x')).rejects.toMatchObject({ status: 404 })
  })

  it('reports suggestions and enquiries as not saved', async () => {
    const api = adapter()
    const suggestion = await api.submitSuggestion({ productType: 'Kurti', preferredColour: 'Blue', preferredDesign: 'Printed', approximateBudget: 'under-500' })
    const enquiry = await api.submitEnquiry({ name: 'Asha', phone: '9876543210', message: 'Hello' })
    expect(suggestion.persisted).toBe(false)
    expect(enquiry.persisted).toBe(false)
    expect(suggestion.message).toMatch(/not/i)
  })

  it('stops waiting when the request is aborted', async () => {
    const controller = new AbortController()
    controller.abort()
    await expect(createMockAdapter({ latencyMs: 50 }).listProducts(undefined, controller.signal)).rejects.toMatchObject({ kind: 'aborted' })
  })

  it('withholds vote counts when results are disabled', async () => {
    const { mockPolls } = await import('./polls')
    mockPolls.push({ ...structuredClone(mockPolls[0]), id: 'hidden', showResults: false })
    try {
      const poll = await adapter().getPoll('hidden')
      expect(poll.options.every((option) => option.votes === undefined)).toBe(true)
    } finally {
      mockPolls.pop()
    }
  })
})
