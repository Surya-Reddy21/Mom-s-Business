import { describe, expect, it } from 'vitest'
import { mockProducts } from '@/mocks/products'
import type { Product } from '@/types'
import { filterProducts, matchesPriceBand, matchesQuery, parseFilters, sortProducts, toSearchParams, uniqueColours } from './catalogue'

const published: Product[] = mockProducts.filter((product) => product.status === 'published')
const byCode = (code: string) => published.find((product) => product.productCode === code)!

describe('search', () => {
  it('finds products by name, ignoring case', () => {
    const results = filterProducts(published, { query: 'ORGANZA floral' })
    expect(results.map((product) => product.productCode)).toEqual(['STS-FN-002'])
  })

  it('finds products by exact product code', () => {
    expect(filterProducts(published, { query: 'STS-JW-001' }).map((product) => product.productCode)).toEqual(['STS-JW-001'])
  })

  it('finds products by code typed without dashes or in lower case', () => {
    expect(matchesQuery(byCode('STS-JW-001'), 'stsjw001')).toBe(true)
    expect(matchesQuery(byCode('STS-JW-001'), 'sts-jw-001')).toBe(true)
  })

  it('requires every word to match', () => {
    expect(filterProducts(published, { query: 'silk kurti' })).toEqual([])
  })

  it('returns everything for a blank query', () => {
    expect(filterProducts(published, { query: '   ' })).toHaveLength(published.length)
  })
})

describe('filtering', () => {
  it('filters by category and subcategory', () => {
    const silk = filterProducts(published, { category: 'silk-sarees' })
    expect(silk).toHaveLength(3)
    expect(filterProducts(published, { category: 'silk-sarees', subcategory: 'Soft silk' }).map((product) => product.productCode)).toEqual(['STS-SK-002'])
  })

  it('filters by colour', () => {
    const results = filterProducts(published, { colour: 'Mustard' })
    expect(results.length).toBeGreaterThan(0)
    expect(results.every((product) => product.colour === 'Mustard')).toBe(true)
  })

  it('treats a price band as overlapping the approximate range', () => {
    const under500 = filterProducts(published, { priceBand: 'under-500' })
    expect(under500.every((product) => product.approximatePriceMin < 500)).toBe(true)
    expect(under500.map((product) => product.productCode)).toContain('STS-LG-001')
    expect(matchesPriceBand(byCode('STS-TR-001'), '2000-5000')).toBe(true)
    expect(matchesPriceBand(byCode('STS-TR-001'), 'under-500')).toBe(false)
  })

  it('ignores unknown price bands', () => {
    expect(matchesPriceBand(byCode('STS-TR-001'), 'nonsense')).toBe(true)
  })

  it('combines filters', () => {
    const results = filterProducts(published, { category: 'kurtis', priceBand: '1000-2000', query: 'anarkali' })
    expect(results.map((product) => product.productCode)).toEqual(['STS-KU-002'])
  })
})

describe('sorting', () => {
  it('sorts latest arrivals first by published date', () => {
    const sorted = sortProducts(published, 'latest')
    const times = sorted.map((product) => new Date(product.publishedAt!).getTime())
    expect([...times].sort((a, b) => b - a)).toEqual(times)
    expect(sorted[0].productCode).toBe('STS-JW-003')
  })

  it('sorts by price', () => {
    expect(sortProducts(published, 'price-asc')[0].approximatePriceMin).toBe(100)
    expect(sortProducts(published, 'price-desc')[0].productCode).toBe('STS-TR-003')
  })

  it('puts featured products first', () => {
    const sorted = sortProducts(published, 'featured')
    const firstNonFeatured = sorted.findIndex((product) => !product.isFeatured)
    expect(sorted.slice(firstNonFeatured).some((product) => product.isFeatured)).toBe(false)
  })

  it('does not mutate its input', () => {
    const before = published.map((product) => product.id)
    sortProducts(published, 'price-desc')
    expect(published.map((product) => product.id)).toEqual(before)
  })
})

describe('URL parameters', () => {
  it('round-trips filters', () => {
    const filters = { category: 'kurtis', subcategory: 'Anarkali', query: 'festive', colour: 'Magenta', priceBand: '1000-2000', sort: 'price-asc' as const }
    expect(parseFilters(toSearchParams(filters))).toEqual(filters)
  })

  it('falls back to safe defaults for invalid values', () => {
    const parsed = parseFilters(new URLSearchParams('sort=bogus&price=bogus'))
    expect(parsed.sort).toBe('latest')
    expect(parsed.priceBand).toBeUndefined()
  })
})

it('lists unique colours alphabetically', () => {
  const colours = uniqueColours(published)
  expect(colours).toEqual([...colours].sort((a, b) => a.localeCompare(b)))
  expect(new Set(colours).size).toBe(colours.length)
})

describe('sample data', () => {
  it('contains an unpublished draft so the mock adapter filtering is exercised', () => {
    expect(mockProducts.some((product) => product.status !== 'published')).toBe(true)
  })

  it('only references related products that exist', () => {
    const ids = new Set(mockProducts.map((product) => product.id))
    for (const product of mockProducts) for (const related of product.relatedProductIds) expect(ids.has(related)).toBe(true)
  })
})
